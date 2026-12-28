// Invoice drafts, through the real Worker against a fake Sheets (Dec 28 2026). Brett: save the text, change no status, bill nothing, finish on another device.
import './_midday-clock.mjs';
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const wsrc = fs.readFileSync(root + 'worker.js', 'utf8');
let pass = 0, fail = 0;
const t = (name, cond, extra) => { if (cond) pass++; else { fail++; console.log('FAIL:', name, extra === undefined ? '' : JSON.stringify(extra)); } };
const tick = (ms) => new Promise(r => setTimeout(r, ms));

function makeStore() {
  const tabs = new Map();           // name -> array of row arrays
  const calls = [];
  const st = { tabs, calls, latency: () => 0, failNext: null, failWhen: null };
  const missing = (name) => ({ error: { code: 400, message: `Unable to parse range: ${name}` } });
  st.handle = async (method, path, body) => {   // path relative to /spreadsheets/{id}
    calls.push(method + ' ' + path);
    const lat = st.latency(); if (lat) await tick(lat);
    if (st.failWhen && st.failWhen(method, path, body)) return { error: { code: 500, message: 'injected sheets failure' } };
    let m;
    if (method === 'GET' && (m = /^\/values\/([^!:?]+)$/.exec(path))) {
      const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name);
      return { range: name, values: tabs.get(name).map(r => r.slice()) };
    }
    if (method === 'GET' && (m = /^\/values:batchGet\?(.*)$/.exec(path))) {
      const names = m[1].split('&').map(x => decodeURIComponent(x.replace(/^ranges=/, '')));
      const valueRanges = [];
      for (const name of names) { if (!tabs.has(name)) return missing(name); valueRanges.push({ range: name, values: tabs.get(name).map(r => r.slice()) }); }
      return { valueRanges };
    }
    if (method === 'GET' && path.startsWith('?fields=')) return { sheets: [...tabs.keys()].map((title, i) => ({ properties: { sheetId: i + 1, title, gridProperties: { columnCount: 60, rowCount: 1000 } } })) };
    if (method === 'POST' && (m = /^\/values\/([^!:?]+):append/.exec(path))) {
      const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name);
      for (const r of body.values) tabs.get(name).push(r.slice());
      return { updates: { updatedRows: body.values.length } };
    }
    if (method === 'POST' && path === '/values:batchUpdate') {
      for (const d of body.data) {
        const [tab, cell] = d.range.split('!'); const mm = /^([A-Z]+)(\d+)$/.exec(cell);
        const col = mm[1].split('').reduce((a, c) => a * 26 + c.charCodeAt(0) - 64, 0) - 1, row = +mm[2] - 1;
        const rows = tabs.get(tab); if (!rows) return missing(tab);
        while (rows.length <= row) rows.push([]);
        while (rows[row].length <= col) rows[row].push('');
        rows[row][col] = d.values[0][0];
      }
      return { totalUpdatedCells: body.data.length };
    }
    if (method === 'POST' && path === ':batchUpdate') {
      for (const r of body.requests || []) if (r.addSheet) tabs.set(r.addSheet.properties.title, []);
      return {};
    }
    return { error: { code: 400, message: 'fake sheets: unsupported ' + method + ' ' + path } };
  };
  st.cfg = () => Object.fromEntries((tabs.get('Config') || []).filter(r => r[0]).map(r => [r[0], r[1] || '']));
  st.setCfg = (k, v) => { const rows = tabs.get('Config'); const i = rows.findIndex(r => r[0] === k); if (i >= 0) rows[i][1] = v; else rows.push([k, v]); };
  tabs.set('Config', [['Key', 'Value']]);
  return st;
}

const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const store = makeStore();
const outbound = [];
globalThis.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url;
  const method = (init && init.method) || 'GET';
  if (url.startsWith('https://oauth2.googleapis.com/token')) return new Response(JSON.stringify({ access_token: 'fake-access', expires_in: 3600 }), { status: 200 });
  const m = /^https:\/\/sheets\.googleapis\.com\/v4\/spreadsheets\/TESTSHEET(.*)$/.exec(url);
  if (m) {
    const b = init && init.body ? JSON.parse(init.body) : undefined;
    const r = await store.handle(method, decodeURIComponent(m[1]).replace(/%3A/gi, ':'), b);
    return new Response(JSON.stringify(r), { status: r && r.error ? r.error.code : 200 });
  }
  outbound.push(method + ' ' + url);
  if (url.startsWith('https://www.googleapis.com/drive/v3/files/')) return new Response('FILE-BYTES', { status: 200, headers: { 'content-type': 'image/jpeg' } });
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
const worker = (await import(root + 'worker.js')).default;
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev';
const SECRET = 'admin-secret-for-tests-0123456789';
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: privateKey, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: SECRET };
let skew = 0; const RealDate = Date;   // the whole clock moves forward between calls (defeats the 6s tab cache) so Submitted_At and Date.now agree
globalThis.Date = class extends RealDate { constructor(...a) { if (a.length) super(...a); else super(RealDate.now() + skew); } static now() { return RealDate.now() + skew; } };
const call = async (method, path, token, body) => {
  skew += 10000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { 'X-Auth-Token': token } : {}), body: body === undefined ? undefined : JSON.stringify(body) }), env, { waitUntil() {} });
  let j = null, text = ''; try { text = await res.clone().text(); j = JSON.parse(text); } catch (_) {}
  return { status: res.status, json: j, text };
};
const b64u = (buf) => Buffer.from(buf).toString('base64url');
const mint = (role, id) => { const now = Math.floor(Date.now() / 1000); const body = b64u(JSON.stringify({ role, id, iat: now, exp: now + 3600 })); return body + '.' + crypto.createHmac('sha256', SECRET).update(body).digest('base64url'); };
const tab = (name, headers, rows) => store.tabs.set(name, [headers, ...rows.map(r => headers.map(h => r[h] ?? ''))]);

// ── world: V1 = a normal vendor, V2 = another vendor, B = Brett (In_House) ──
const WOH = ['ID', 'Property_ID', 'Unit_ID', 'Vendor_ID', 'Tenant_ID', 'Status', 'Voided', 'Type', 'Created_Date', 'Trade', 'Description', 'Notes', 'Checklist', 'Completed_Date', 'Max_Price', 'After_Photo_Skip', 'Tenant_Notify_Updates', 'Tenant_Visible', 'Managed_By'];
const W = (ID, Vendor_ID, o) => Object.assign({ ID, Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID, Status: 'In Progress', Created_Date: '2026-12-01', Trade: 'Plumbing', Description: 'shower', Tenant_Notify_Updates: 'FALSE', Checklist: '[]' }, o);
tab('Work_Orders', WOH, [W('WO-1', 'V1'), W('WO-2', 'B'), W('WO-3', 'V2')]);
tab('Properties', ['ID', 'Owner_ID', 'Address', 'Active'], [{ ID: 'P1', Owner_ID: 'O1', Address: '1 Main', Active: 'TRUE' }]);
tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Tenant_ID'], [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '1A', Tenant_ID: 'T1' }]);
tab('Tenants', ['ID', 'Property_ID', 'Unit_ID', 'Active', 'First_Name', 'Last_Name', 'Phone', 'Move_In_Date'], [{ ID: 'T1', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: 'Tess' }]);
tab('Owners', ['ID', 'First_Name', 'Last_Name', 'Notify_Method', 'Phone'], [{ ID: 'O1', First_Name: 'Olly', Notify_Method: 'none' }]);
tab('Vendors', ['ID', 'Name', 'Phone', 'Email', 'Company', 'Active', 'Language', 'Hourly_Rate', 'In_House'], [{ ID: 'V1', Name: 'Vee One', Active: 'TRUE', Hourly_Rate: '50' }, { ID: 'V2', Name: 'Vee Two', Active: 'TRUE' }, { ID: 'B', Name: 'Brett', Active: 'TRUE', In_House: 'TRUE' }]);
tab('Vendor_Bills', ['ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Bill_Type', 'Hours', 'Rate', 'Labor_Total', 'Receipts_JSON', 'Receipts_Total', 'Flat_Rate', 'Total', 'Status', 'Created_Date', 'Notes', 'Active', 'Submitted_At', 'Truck_Stock', 'Truck_Desc', 'Invoice_Description'], []);
tab('Time_Entries', ['ID', 'WO_ID', 'Role', 'Entered_By_ID', 'Active', 'Bill_ID'], [{ ID: 'E1', WO_ID: 'WO-1', Role: 'vendor', Entered_By_ID: 'V1', Active: 'TRUE' }]);
for (const n of ['WO_Audit', 'SMS_Logs', 'Invoice_Review', 'Ops_Telemetry', 'Failure_Ledger', 'Attachments', 'Receipts', 'Estimates', 'Keys', 'Master_Keys', 'Master_Key_Holders', 'Message_Queue']) if (!store.tabs.has(n)) tab(n, ['ID'], []);
const V1 = mint('vendor', 'V1'), V2 = mint('vendor', 'V2'), BR = mint('vendor', 'B'), OWN = mint('owner', 'O1'), TEN = mint('tenant', 'T1');
const rowsOf = (name) => { const all = store.tabs.get(name) || [[]]; const h = all[0]; return all.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const wo = (id) => rowsOf('Work_Orders').find(w => w.ID === id);
const save = (tok, w, v, draft, o) => call('POST', '/vendor-bill/draft', tok, Object.assign({ WO_ID: w, Vendor_ID: v, draft }, o));
const get = (tok, w, v) => call('GET', '/vendor-bill/draft?wo_id=' + w + '&vendor_id=' + v, tok);
const D = { type: 'hourly', hours: '2', desc: 'Replaced the shower cartridge', notes: 'my private note', receipts: [{ amount: '12.50', desc: 'cartridge', pay: 'account' }], time_ids: ['E1'] };

// ── the ask: save the text, bill nothing, move nothing, tell nobody ──
let r = await save(SECRET, 'WO-2', 'B', D);
t('Brett\'s draft saves on a job that is not Complete and has no photos', r.status === 200 && r.json.success && r.json.saved_at, r.json);
const at1 = r.json.saved_at;
t('no bill was created', rowsOf('Vendor_Bills').length === 0);
t('the status did not change', wo('WO-2').Status === 'In Progress' && wo('WO-2').Completed_Date === '', wo('WO-2'));
t('nobody was texted or emailed', rowsOf('SMS_Logs').length === 0 && rowsOf('Message_Queue').length === 0 && !outbound.some(u => /twilio|gmail|intuit/.test(u)), outbound);
r = await get(SECRET, 'WO-2', 'B');
t('the draft comes back whole on another device', Object.keys(r.json.draft).length === Object.keys(D).length && Object.keys(D).every(k => JSON.stringify(r.json.draft[k]) === JSON.stringify(D[k])) && r.json.saved_at === at1, r.json);
r = await call('GET', '/workorders', SECRET);
t('the Hub list says a draft exists', (r.json.find(w => w.ID === 'WO-2') || {}).Bill_Drafts === 'B:shared@' + at1, r.json.find(w => w.ID === 'WO-2'));
r = await get(BR, 'WO-2', 'B');
t('Brett signed in to the vendor portal on his phone sees the same draft', r.json.draft && r.json.draft.desc === D.desc, r.json);

// ── two devices ──
r = await save(SECRET, 'WO-2', 'B', { desc: 'typed on a stale screen' }, { seen_at: '' });
t('an older screen cannot wipe a newer draft', r.status === 409 && r.json.conflict === true && (await get(SECRET, 'WO-2', 'B')).json.draft.desc === D.desc, r.json);
r = await save(SECRET, 'WO-2', 'B', { desc: 'second version of it' }, { seen_at: at1 });
t('the screen that loaded it can update it (same row)', r.status === 200 && rowsOf('Bill_Drafts').length === 1, r.json);
r = await save(SECRET, 'WO-2', 'B', { desc: 'replaced on purpose' }, { force: true });
t('replace on purpose works', r.status === 200 && (await get(SECRET, 'WO-2', 'B')).json.draft.desc === 'replaced on purpose');

// ── vendors ──
r = await save(V1, 'WO-1', 'V1', { type: 'flat', flat: '200', desc: 'vendor words' });
t('a vendor can save a draft before Complete', r.status === 200, r.json);
r = await call('GET', '/vendor-workorders?vendor_id=V1', V1);
const vj = (r.json || []).find(w => w.ID === 'WO-1');
t('the vendor\'s job list carries only their own draft date', vj && !!vj.bill_draft_at && !('Bill_Drafts' in vj), vj);
r = await save(SECRET, 'WO-1', 'V1', { flat: '150', notes: 'Brett only: he overcharges' });
t('what Brett types for a vendor is a separate draft', r.status === 200 && rowsOf('Bill_Drafts').filter(x => x.WO_ID === 'WO-1').length === 2, r.json);
r = await get(V1, 'WO-1', 'V1');
t('the vendor never sees Brett\'s draft', r.json.draft.flat === '200' && !/overcharges/.test(r.text), r.json);
r = await get(V2, 'WO-1', 'V1'); t('another vendor cannot read it', r.status >= 400 && !/vendor words/.test(r.text), r);
r = await save(V2, 'WO-1', 'V2', { desc: 'not my job' }); t('another vendor cannot write to the job', r.status === 403, r.json);
for (const [n, tok, p] of [['owner', OWN, '/owner-workorders?owner_id=O1'], ['tenant', TEN, '/tenant-workorders?tenant_id=T1']]) {
  r = await get(tok, 'WO-1', 'V1'); t(n + ' cannot read a draft', r.status >= 400 && !/vendor words|overcharges/.test(r.text), r);
  r = await call('GET', p, tok); t(n + ' job list never mentions drafts', !/draft/i.test(r.text), r.text.slice(0, 300));
}

// ── sending the real invoice retires the draft ──
const BILL = { WO_ID: 'WO-1', Vendor_ID: 'V1', Vendor_Name: 'Vee One', Bill_Type: 'flat', Hours: '0', Flat_Rate: '200.00', Total: '200.00', Status: 'submitted', Invoice_Description: 'vendor words here', Active: 'TRUE', Receipts_JSON: '[]' };
r = await call('POST', '/vendor-bill/add', V1, BILL);
t('the vendor sends the invoice', r.status === 200 && rowsOf('Vendor_Bills').length === 1, r.json);
t('their draft is gone, Brett\'s own is not', (await get(V1, 'WO-1', 'V1')).json.draft === null && (await get(SECRET, 'WO-1', 'V1')).json.draft.flat === '150' && /^V1:hub@/.test(wo('WO-1').Bill_Drafts), wo('WO-1').Bill_Drafts);
r = await call('POST', '/vendor-bill/draft/delete', SECRET, { WO_ID: 'WO-1', Vendor_ID: 'V1' });
t('delete draft clears it and the marker', r.json.success && wo('WO-1').Bill_Drafts === '' && (await get(SECRET, 'WO-1', 'V1')).json.draft === null, wo('WO-1').Bill_Drafts);
r = await save(SECRET, 'WO-1', 'V1', { desc: 'a new one later' }); t('a new draft reuses the row', r.status === 200 && rowsOf('Bill_Drafts').filter(x => x.WO_ID === 'WO-1').length === 2, r.json);

// ── bad input ──
r = await save(SECRET, 'WO-3', 'V2', { type: 'hourly', rate: '50' }); t('an empty form is not a draft', r.status === 400, r.json);
r = await save(SECRET, 'WO-3', 'V2', { desc: 'x'.repeat(21000) }); t('too long is refused, not cut', r.status === 400 && /too long/.test(r.json.error), r.json);
r = await save(SECRET, 'WO-999', 'V2', { desc: 'abc' }); t('unknown job is 404', r.status === 404, r.json);
r = await save(SECRET, 'WO-3', 'V2', { desc: 'ok', evil: 'x' }); t('unknown fields are dropped', (await get(SECRET, 'WO-3', 'V2')).json.draft.evil === undefined);

// ── FORCED FAILURES: never "saved" when it was not ──
const ledger = () => JSON.stringify([...store.tabs.entries()].filter(([n]) => /Fail|Telemetry/i.test(n)));
store.failWhen = (m, p, b) => (m === 'POST' && (/^\/values\/Bill_Drafts:append/.test(p) || (p === '/values:batchUpdate' && JSON.stringify(b).includes('Bill_Drafts!'))));
r = await save(SECRET, 'WO-3', 'V2', { desc: 'will not write' }, { force: true });
t('a refused write says NOT saved', r.status === 500 && /NOT saved/.test(r.json.error) && r.json.error_es, r.json);
store.failWhen = (m, p, b) => p === '/values:batchUpdate' && JSON.stringify(b).includes('Work_Orders!');
r = await save(BR, 'WO-2', 'B', { desc: 'marker fails' }, { force: true });
t('a draft whose marker did not save says NOT saved', r.status === 500 && /NOT saved/.test(r.json.error), r.json);
store.failWhen = null;
t('the failures reached the ledger', /billDraftSave/.test(ledger()), ledger().slice(0, 300));
store.tabs.get('Bill_Drafts').forEach((row, i) => { if (i && row[1] === 'WO-2') row[4] = '{broken'; });
r = await get(SECRET, 'WO-2', 'B'); t('an unreadable draft is an error, never "no draft"', r.status === 500 && /could not be read/.test(r.json.error), r.json);
r = await save(SECRET, 'WO-3', 'V2', { desc: 'draft before a bill' }, { force: true });
store.failWhen = (m, p, b) => p === '/values:batchUpdate' && JSON.stringify(b).includes('Bill_Drafts!');
r = await call('POST', '/vendor-bill/add', SECRET, Object.assign({}, BILL, { WO_ID: 'WO-3', Vendor_ID: 'V2', Entered_By: 'hub' }));
store.failWhen = null;
t('a draft that cannot be retired never fails the real bill, and is reported', r.status === 200 && (r.json.id || r.json.success) && /billDraftDone/.test(ledger()), r.json);

console.log(`invoice-drafts: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
