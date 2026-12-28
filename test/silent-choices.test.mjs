// Silent jobs ask who to tell at each status change, and Brett is not texted about his own changes (Dec 28 2026). Real Worker, fake Sheets, fake Twilio.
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
  outbound.push(method + ' ' + url + ' ' + String((init && init.body) || ''));
  if (/api\.twilio\.com/.test(url)) return new Response(JSON.stringify({ sid: 'SM' + outbound.length, status: 'queued', num_segments: '1' }), { status: 201 });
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
const S = { Notify_Mode: 'silent', Tenant_Notify_Updates: 'FALSE' };
tab('Work_Orders', WOH.concat(['Notify_Mode', 'Notify_Mute', 'Owner_Notified']), [W('N1', 'V1', { Tenant_Notify_Updates: '' }), W('N2', 'V1', { Tenant_Notify_Updates: '' }), W('N3', 'B', { Tenant_Notify_Updates: '' }), W('S1', 'V1', S), W('S2', 'V1', S), W('S3', 'V1', Object.assign({ Notify_Mute: 'owner' }, S)), W('S4', 'V1', S), W('S5', 'V1', S), W('S6', 'V1', S)]);
tab('Properties', ['ID', 'Owner_ID', 'Address', 'Active'], [{ ID: 'P1', Owner_ID: 'O1', Address: '1 Main', Active: 'TRUE' }]);
tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Tenant_ID'], [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '1A', Tenant_ID: 'T1' }]);
tab('Tenants', ['ID', 'Property_ID', 'Unit_ID', 'Active', 'First_Name', 'Last_Name', 'Phone', 'Move_In_Date'], [{ ID: 'T1', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: 'Tess', Phone: '4105550111', Move_In_Date: '2020-01-01' }]);
tab('Owners', ['ID', 'First_Name', 'Last_Name', 'Notify_Method', 'Phone'], [{ ID: 'O1', First_Name: 'Olly', Notify_Method: 'sms', Phone: '4105550122' }]);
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
store.setCfg('TWILIO_ENABLED', 'TRUE'); store.setCfg('TWILIO_TEST_MODE', 'FALSE'); store.setCfg('admin_phone', '4105550199');
Object.assign(env, { TWILIO_SID: 'AC1', TWILIO_API_SID: 'SK1', TWILIO_API_KEY: 'k', TWILIO_FROM: '+14105550000', TWILIO_PHONE: '+14105550000', TWILIO_PHONE_NUMBER: '+14105550000' });
const sentTo = () => outbound.filter(x => /twilio\.com/.test(x)).map(x => ({ '%2B14105550199': 'brett', '%2B14105550111': 'tenant', '%2B14105550122': 'owner' }[(/To=([^&]*)/.exec(x) || [])[1]] || x)).sort().join();
const go = async (tok, body) => { outbound.length = 0; const r = await call('POST', '/status', tok, body); return { r, to: sentTo() }; };
const done = (id, o) => Object.assign({ wo_id: id, status: 'Complete', updated_by: 'admin' }, o);

// ── normal jobs: Brett is never texted about his own change; a vendor's change still reaches him ──
let g = await go(SECRET, done('N1'));
t('Brett completes a job in the Hub: tenant and owner as before, no text to Brett', g.r.json.success && g.to === 'owner,tenant', g);
g = await go(V1, done('N2', { updated_by_role: 'vendor', vendor_id: 'V1' }));
t('a vendor completes a job: Brett still gets his text', /brett/.test(g.to), g);
g = await go(BR, done('N3', { updated_by_role: 'vendor', vendor_id: 'B' }));
t('Brett completes his own job from the vendor portal: no text to Brett', g.r.json.success && !/brett/.test(g.to) && /owner/.test(g.to), g);

// ── Silent jobs ──
let r = await call('POST', '/status/preview', SECRET, { wo_id: 'S1', status: 'Complete' });
t('the pop-up lists the tenant and the owner, marked Silent', r.json.silent === true && r.json.items.map(i => i.id).join() === 'tenant_completed:T1,owner_complete', r.json);
g = await go(SECRET, done('S1'));
t('Silent, nobody ticked: nobody is told, status changes', g.to === '' && wo('S1').Status === 'Complete', g);
g = await go(SECRET, done('S2', { notify_anyway: ['owner_complete'] }));
t('Silent, owner ticked: only the owner is told', g.to === 'owner', g);
t('the job stays Silent afterwards', wo('S2').Notify_Mode === 'silent');
g = await go(SECRET, done('S3', { notify_anyway: ['owner_complete', 'tenant_completed:T1'] }));
t('"never message the owner" beats a tick', g.to === 'tenant', g);
g = await go(V1, done('S4', { updated_by_role: 'vendor', vendor_id: 'V1', notify_anyway: ['owner_complete', 'tenant_completed:T1'] }));
t('a vendor session cannot un-silence a job', g.r.json.success && g.to === '', g);

// ── held overnight: the choice survives until the morning release ──
const night = skew; skew += (23 - Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', hourCycle: 'h23' }).format(new Date()))) * 3600e3;
g = await go(SECRET, done('S5', { notify_anyway: ['owner_complete'] }));
const row = rowsOf('Message_Queue').find(m => m.WO_ID === 'S5');
t('at night the ticked text is held, not sent and not dropped', g.to === '' && row && row.Status === 'pending' && row.Send_After, { g, row });
skew += 11 * 3600e3; outbound.length = 0;
{ const slow = globalThis.setTimeout; globalThis.setTimeout = (f, ms, ...a) => slow(f, (ms || 0) / 5000, ...a); }   // the sweep's other steps wait and retry against the fake world
r = await call('POST', '/cron/sweep', SECRET, {});
t('and goes out in the morning', /owner/.test(sentTo()), { to: sentTo(), row: rowsOf('Message_Queue').find(m => m.WO_ID === 'S5'), r: r.json });

console.log(`silent-choices: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);   // the sweep leaves a timer running
