// Dec 16 2026 - ledger F-1796261441932-jev7 ("wo_scope_denied role=vendor session=2 wo=WO-1303"). WO-1303 moved from Oscar to Alex on Dec 16
// 00:59Z; at 17:19Z Oscar opened it again (his old text link) and his portal just failed to load. The refusal was right; the screen said nothing.
// Forces that exact case on the REAL Worker (fake Sheets) and the REAL vendor.html code:
//   A. a vendor asking about a job assigned to ANOTHER vendor gets 404 + code wo_not_yours + Spanish (never who has it); the refusal is still
//      logged as wo_scope_denied (the row that feeds the failure ledger), now saying it is an old link / moved job. A job that does not exist
//      still gets the bare 404. The assigned vendor still reads normally.
//   B. vendor.html turns wo_not_yours into a plain notice (once per job) and reloads the list; a text link to a job not in the list says so.
// Run: node test/wo-moved-vendor.test.mjs
import './_midday-clock.mjs';
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (name, cond, extra) => { if (cond) pass++; else { fail++; console.log('FAIL:', name, extra === undefined ? '' : JSON.stringify(extra)); } };
const _realSetTimeout = globalThis.setTimeout;
globalThis.setTimeout = (f, ms, ...a) => _realSetTimeout(f, Math.min(ms || 0, 5), ...a);   // the Sheets retry back-offs (~15 s for a 429 read) run instantly here
const tick = (ms) => new Promise(r => _realSetTimeout(r, ms));

function makeStore() {
  const tabs = new Map();           // name -> array of row arrays
  const calls = [];
  const st = { tabs, calls, latency: () => 0, failNext: null, failWhen: null };
  const missing = (name) => ({ error: { code: 400, message: `Unable to parse range: ${name}` } });
  st.handle = async (method, path, body) => {   // path relative to /spreadsheets/{id}
    calls.push(method + ' ' + path);
    const lat = st.latency(); if (lat) await tick(lat);
    if (st.failWhen && st.failWhen(method, path, body)) return st.failError || { error: { code: 500, message: 'injected sheets failure' } };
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

// ── world ──
const WOH = ['ID', 'Property_ID', 'Unit_ID', 'Vendor_ID', 'Tenant_ID', 'Status', 'Voided', 'Type', 'Created_Date', 'Trade', 'Description', 'Notes', 'Checklist', 'Completed_Date', 'Max_Price', 'After_Photo_Skip', 'Tenant_Notify_Updates', 'Tenant_Visible', 'Managed_By'];
tab('Work_Orders', WOH, [{ ID: 'WO-1', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Complete', Created_Date: '2026-11-01', Trade: 'Plumbing', Description: 'mine', Tenant_Notify_Updates: 'FALSE', Checklist: '[]' },
  { ID: 'WO-2', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Complete', Created_Date: '2026-11-02', Trade: 'Plumbing', Description: 'flat job', Tenant_Notify_Updates: 'FALSE', Checklist: '[]', Max_Price: '400' },
  { ID: 'WO-3', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Accepted', Created_Date: '2026-12-12', Trade: 'Electrical', Description: 'about to move', Tenant_Notify_Updates: 'FALSE', Checklist: '[]' }]);
tab('Properties', ['ID', 'Owner_ID', 'Address', 'Active'], [{ ID: 'P1', Owner_ID: 'O1', Address: '1 Main', Active: 'TRUE' }]);
tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Tenant_ID'], [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '1A', Tenant_ID: '' }]);
tab('Tenants', ['ID', 'Property_ID', 'Unit_ID', 'Active', 'First_Name', 'Last_Name', 'Phone', 'Move_In_Date'], []);
tab('Owners', ['ID', 'First_Name', 'Last_Name', 'Notify_Method', 'Phone'], [{ ID: 'O1', First_Name: 'Olly', Notify_Method: 'none' }]);
tab('Vendors', ['ID', 'Name', 'Phone', 'Email', 'Company', 'Active', 'Language', 'Hourly_Rate'], [{ ID: 'V1', Name: 'Vee One', Phone: '4105550001', Active: 'TRUE', Language: 'en', Hourly_Rate: '50' }, { ID: 'V2', Name: 'Vee Two', Phone: '4105550002', Active: 'TRUE', Hourly_Rate: '50' }]);
tab('Attachments', ['ID', 'WO_ID', 'File_Type', 'File_Name', 'Active', 'Created_Date'], [{ ID: 'A1', WO_ID: 'WO-1', File_Type: 'before', Active: 'TRUE' }, { ID: 'A2', WO_ID: 'WO-1', File_Type: 'after', Active: 'TRUE' }, { ID: 'A3', WO_ID: 'WO-2', File_Type: 'before', Active: 'TRUE' }, { ID: 'A4', WO_ID: 'WO-2', File_Type: 'after', Active: 'TRUE' }]);
const VBH = ['ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Bill_Type', 'Hours', 'Rate', 'Labor_Total', 'Receipts_JSON', 'Receipts_Total', 'Flat_Rate', 'Total', 'Status', 'Created_Date', 'Notes', 'Active', 'Submitted_At', 'Truck_Stock', 'Truck_Desc'];
tab('Vendor_Bills', VBH, []);
tab('Receipts', ['ID', 'WO_ID', 'Role', 'Added_By_ID', 'Active', 'Amount', 'Description', 'Store', 'Payment_Source', 'Source_File_ID', 'Source_File_URL'], [
  { ID: 'R1', WO_ID: 'WO-1', Role: 'vendor', Added_By_ID: 'V1', Active: 'TRUE', Amount: '20', Store: 'HD', Payment_Source: 'vendor_reimburse', Source_File_ID: 'F1' },
  { ID: 'R2', WO_ID: 'WO-1', Role: 'vendor', Added_By_ID: 'V1', Active: 'TRUE', Amount: '15', Store: 'HD', Payment_Source: 'company_card', Source_File_ID: 'F2' }]);
tab('Time_Entries', ['ID', 'WO_ID', 'Role', 'Entered_By_ID', 'Active', 'Duration_Minutes', 'Hourly_Rate', 'Start_DateTime', 'Created_Date', 'Bill_ID', 'Billable'], [
  { ID: 'T1', WO_ID: 'WO-1', Role: 'vendor', Entered_By_ID: 'V1', Active: 'TRUE', Duration_Minutes: '60', Hourly_Rate: '50', Start_DateTime: '2026-11-20T14:00:00Z', Bill_ID: '', Billable: 'TRUE' },
  { ID: 'T2', WO_ID: 'WO-1', Role: 'vendor', Entered_By_ID: 'V1', Active: 'TRUE', Duration_Minutes: '90', Hourly_Rate: '50', Start_DateTime: '2026-11-21T14:00:00Z', Bill_ID: '', Billable: 'TRUE' }]);
tab('Estimates', ['ID', 'WO_ID', 'Version', 'Line_Items', 'Subtotal', 'Status', 'Active', 'Vendor_ID'], [{ ID: 'E1', WO_ID: 'WO-2', Version: '1', Line_Items: JSON.stringify([{ desc: 'Item A', amount: 150 }, { desc: 'Item B', amount: 150 }]), Subtotal: '300', Status: 'approved', Active: 'TRUE', Vendor_ID: 'V1' }]);
for (const n of ['WO_Audit', 'SMS_Logs', 'Invoice_Review', 'Ops_Telemetry', 'Failure_Ledger']) if (!store.tabs.has(n)) tab(n, ['ID'], []);
store.setCfg('vendor_invoice_v2', 'V1');
const V1 = mint('vendor', 'V1');
const rowsOf = (name) => { const all = store.tabs.get(name); const h = all[0]; return all.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };

const telem = () => rowsOf('Ops_Telemetry');
const V2 = mint('vendor', 'V2');
{ // A1: V2 asks about WO-1 (assigned to V1)
  const before = telem().length;
  const r = await call('GET', '/vendor-bills?wo_id=WO-1&vendor_id=V2', V2);
  t('A1 a job moved to another vendor: 404 with code wo_not_yours', r.status === 404 && r.json && r.json.code === 'wo_not_yours', r);
  t('A1 ... plain English + Spanish, and never names the other vendor', /no longer assigned to you/.test(r.json.error) && /ya no está asignado/.test(r.json.error_es) && !/V1|Vee One/.test(r.text), r.json);
  const rows = telem().slice(before).filter(x => x.Job_Type === 'wo_scope_denied');
  t('A1 ... still logged as wo_scope_denied (Success FALSE, the row the failure ledger picks up), saying it is a moved job / old link',
    rows.length === 1 && rows[0].Success === 'FALSE' && /role=vendor session=V2 wo=WO-1 \(job is assigned to vendor V1 on a fresh read/.test(rows[0].Notes), rows);
}
{ // A2: same path for the other WO-keyed reads the card opens
  for (const p of ['/time-entries?wo_id=WO-2&vendor_id=V2', '/estimates?wo_id=WO-2', '/receipts?wo_id=WO-2&vendor_id=V2']) {
    const r = await call('GET', p, V2);
    t('A2 ' + p.split('?')[0] + ' answers wo_not_yours too', r.status === 404 && r.json && r.json.code === 'wo_not_yours', r);
  }
}
{ // A3: controls
  let r = await call('GET', '/vendor-bills?wo_id=WO-9999&vendor_id=V2', V2);
  t('A3 a job that does not exist is still the bare 404 (no code)', r.status === 404 && r.json && r.json.error === 'Not found' && !r.json.code, r);
  r = await call('GET', '/vendor-bills?wo_id=WO-1&vendor_id=V1', V1);
  t('A3 the assigned vendor still reads normally', r.status === 200 && Array.isArray(r.json), r);
}

{ // C (the real WO-1303 case): the job was just moved V1 -> V2 and this Worker still holds the old copy of Work_Orders. The new vendor must NOT be refused.
  let r = await call('GET', '/vendor-bills?wo_id=WO-3&vendor_id=V1', V1);          // warms the tab cache with WO-3 on V1
  t('C0 setup: V1 reads WO-3 while it is his', r.status === 200, r);
  const rows = store.tabs.get('Work_Orders'); const vi = rows[0].indexOf('Vendor_ID'); rows.find(x => x[0] === 'WO-3')[vi] = 'V2';   // another isolate moved it
  const before = telem().length;
  skew -= 10000;                                                                   // same moment: the cached copy is still "fresh"
  r = await call('GET', '/vendor-bills?wo_id=WO-3&vendor_id=V2', V2);
  t('C1 the newly assigned vendor reads his job even though this Worker had the old copy', r.status === 200 && Array.isArray(r.json), r);
  const tl = telem().slice(before);
  t('C2 no wo_scope_denied row is filed (nothing for the failure ledger)', !tl.some(x => x.Job_Type === 'wo_scope_denied'), tl);
  t('C3 the re-check is logged as a success with both vendor ids', tl.some(x => x.Job_Type === 'wo_scope_recheck_allowed' && x.Success === 'TRUE' && /first read had vendor V1, fresh read had V2/.test(x.Notes)), tl);
  skew -= 10000;
  r = await call('GET', '/vendor-bills?wo_id=WO-3&vendor_id=V1', V1);
  t('C4 the old vendor is now told it moved (fresh copy), not served', r.status === 404 && r.json && r.json.code === 'wo_not_yours', r);
}

// ── B. vendor.html ──
const vh = fs.readFileSync(root + 'vendor.html', 'utf8');
const i18n = fs.readFileSync(root + 'vendor-i18n.js', 'utf8');
function fnSrc(src, name) {
  const i = src.indexOf('function ' + name + '('); if (i < 0) throw new Error('missing ' + name);
  let d = 0; for (let k = src.indexOf('{', i); k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}' && --d === 0) return src.slice(i, k + 1); }
}
{
  const notices = [], loads = [];
  const list = { id: 'woList', parentNode: { insertBefore(el) { notices.push(el); } } };
  const document = { getElementById: (id) => id === 'woList' ? list : (notices.find(n => n.id === id) || null), createElement: () => ({ style: {}, setAttribute() {} }) };
  const run = new Function('document', 't', 'toast', 'loadWorkOrders', 'console', 'var _movedShown = {};\n' + fnSrc(vh, 'vendorNotice') + '\n' + fnSrc(vh, 'vendorJobMoved') + '\nreturn vendorJobMoved;');
  const moved = run(document, (s) => s, () => {}, () => loads.push(1), { error() {} });
  moved('/vendor-bills?wo_id=WO-1303&vendor_id=2'); moved('/time-entries?wo_id=WO-1303&vendor_id=2'); moved('/estimates?wo_id=WO-1303');
  t('B1 wo_not_yours shows ONE plain notice naming the job, and reloads the list once', notices.length === 1 && /^WO-1303: This job is no longer assigned to you/.test(notices[0].textContent) && notices[0].className === 'msg warn' && loads.length === 1, { notices: notices.map(n => n.textContent), loads });
  t('B2 the portal api() hands every answer with code wo_not_yours to vendorJobMoved', /\.then\(function\(d\)\{ if \(d && d\.code === 'wo_not_yours'\) vendorJobMoved\(path\); return d; \}\)/.test(vh));
  t('B3 a text link to a job not in the list clears the empty search and explains', /window\._wos\.length === 0\) \{\s*searchBox\.value = ''; filterVendorWOs\(\);\s*vendorNotice\(_deepLinkWoId \+ ': ' \+ t\('This job is not in your current list/.test(vh));
  t('B4 both sentences have Spanish', i18n.includes('"This job is no longer assigned to you, so it was taken off your list. If you think that is a mistake, contact Ridge Co.": "Este trabajo') && i18n.includes('"This job is not in your current list. It may be finished (look under ALL JOBS) or it may have been moved to another vendor.": "Este trabajo'));
  t('B5 no money or other-vendor words in the notices', !/price|cost|markup|paid to|assigned to (Alex|Oscar)/i.test(fnSrc(vh, 'vendorJobMoved')));
}

console.log(`wo-moved-vendor: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
