// Dec 16 2026 - Needs Attention noise from the Dec 15 staging check of vendor invoice v2 (ledger rows F-1797373852406-mkuu, F-1797374627550-thgu,
// F-1797374755041-xttn, F-1797374620878-mgu2, F-1797374630553-w3sk, F-1797374795807-0138).
// Forces each exact failure and proves where it lands:
//   A. Google's shared read quota running out on GET /time-entries and GET /vendor-bills: used to answer HTTP 500 (the browser then filed
//      "HTTP 500 from /time-entries"); now the typed 429 busy answer plus one calm sheets_quota_busy row. A real read failure is still a 500.
//   B. The browser reporter (the REAL failure-reporter.js in a fake browser) on a page pointed at STAGING by ?api=staging (remembered): the
//      report goes to the staging Worker's /failure/report, never production's; a production failure still reaches production's ledger, and
//      the captured report is fed to the real Worker's POST /failure/report and lands as a Failure_Events row (the ledger's event log).
//   C. "Unauthorized" (a refused token) is a sign-in state, not a failure; failures.html follows the same staging choice and files nothing for a refused token.
// Run: node test/staging-ledger-noise.test.mjs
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
  { ID: 'WO-2', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Complete', Created_Date: '2026-11-02', Trade: 'Plumbing', Description: 'flat job', Tenant_Notify_Updates: 'FALSE', Checklist: '[]', Max_Price: '400' }]);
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

tab('Failures', ['ID', 'Fingerprint', 'Severity', 'System', 'Where', 'Message', 'Source', 'First_Seen', 'Last_Seen', 'Count', 'Status', 'Notified_At', 'Notified_Count', 'Last_Event_ID', 'Fixed_In', 'Notes'], []);
const QUOTA = { error: { code: 429, message: "Quota exceeded for quota metric 'Read requests' and limit 'Read requests per minute per user' of service 'sheets.googleapis.com' for consumer 'project_number:664428332384'." } };
const telem = () => rowsOf('Ops_Telemetry');

// ── A. read quota on the two lists the Dec 15 run hit ──
{
  store.failError = QUOTA; store.failWhen = (m, p) => m === 'GET' && /Time_Entries/.test(p);
  const before = telem().length;
  let r = await call('GET', '/time-entries?wo_id=WO-1&vendor_id=V1', V1);
  store.failWhen = null; store.failError = null;
  t('A1 quota on /time-entries is the typed 429 busy answer, not a 500', r.status === 429 && r.json && r.json.busy === true && /busy/i.test(r.json.error), r);
  const busy = telem().slice(before).filter(x => x.Job_Type === 'sheets_quota_busy' && x.Skill_Or_Endpoint === '/time-entries');
  t('A1 ... and files exactly one calm sheets_quota_busy row for /time-entries', busy.length === 1 && /Quota exceeded/.test(busy[0].Notes), telem().slice(before));
  t('A1 ... and no unhandled_500 row', !telem().slice(before).some(x => x.Job_Type === 'unhandled_500'));
}
{
  store.failError = QUOTA; store.failWhen = (m, p) => m === 'GET' && /Vendor_Bills/.test(p);
  const before = telem().length;
  let r = await call('GET', '/vendor-bills?wo_id=WO-1&vendor_id=V1', V1);
  store.failWhen = null; store.failError = null;
  t('A2 quota on /vendor-bills is the typed 429 busy answer, not a 500', r.status === 429 && r.json && r.json.busy === true, r);
  t('A2 ... with one sheets_quota_busy row', telem().slice(before).filter(x => x.Job_Type === 'sheets_quota_busy' && x.Skill_Or_Endpoint === '/vendor-bills').length === 1, telem().slice(before));
}
{ // controls: a real (non-quota) read failure is still loud and still a 500 the page shows
  store.failWhen = (m, p) => m === 'GET' && /Time_Entries/.test(p);
  let r = await call('GET', '/time-entries?wo_id=WO-1&vendor_id=V1', V1);
  store.failWhen = (m, p) => m === 'GET' && /Vendor_Bills/.test(p);
  let r2 = await call('GET', '/vendor-bills?wo_id=WO-1&vendor_id=V1', V1);
  store.failWhen = null;
  t('A3 control: a real Time_Entries read failure is still a 500 with error_es', r.status === 500 && r.json.code === 'time_entries_unreadable' && r.json.error_es, r);
  t('A3 control: a real Vendor_Bills read failure is still a 500 with error_es', r2.status === 500 && r2.json.code === 'vendor_bills_unreadable' && r2.json.error_es, r2);
  r = await call('GET', '/time-entries?wo_id=WO-1&vendor_id=V1', V1);
  t('A3 the next read works again', r.status === 200 && Array.isArray(r.json), r);
}

// ── B. the real failure-reporter.js in a fake browser ──
const rcode = fs.readFileSync(root + 'failure-reporter.js', 'utf8');
const PROD = 'https://maintenance-hub.brett-2f8.workers.dev', STG = 'https://maintenance-hub-staging.brett-2f8.workers.dev';
function browser(opts) {
  const posted = [], listeners = {};
  const doc = { visibilityState: 'visible', readyState: 'complete', body: { appendChild() {} }, head: { appendChild() {} }, documentElement: { appendChild() {} }, createElement: () => ({ style: {}, setAttribute() {}, remove() {} }), getElementById: () => null,
    addEventListener: (n, f) => { (listeners['d:' + n] = listeners['d:' + n] || []).push(f); } };
  const win = { location: { search: opts.search || '', pathname: '/RidgeCo/' + (opts.page || 'index.html') }, addEventListener: (n, f) => { (listeners['w:' + n] = listeners['w:' + n] || []).push(f); } };
  win.fetch = async (url, init) => {
    url = String(url);
    if (/\/failure\/report$/.test(url)) { posted.push({ url, body: JSON.parse(init.body) }); return { ok: true, status: 200 }; }
    if (/\/version$/.test(url)) return { ok: true, status: 200 };
    return { ok: false, status: opts.status || 500 };
  };
  const run = new Function('window', 'document', 'navigator', 'location', 'localStorage', 'sessionStorage', 'setTimeout', 'setInterval', 'clearTimeout', 'console', 'URLSearchParams', rcode);
  run(win, doc, { language: 'en', onLine: true }, win.location, { getItem: () => '' }, { getItem: () => null, setItem() {} }, (f) => 0, () => 0, () => {}, { error() {}, warn() {}, log() {} }, URLSearchParams);
  if (opts.pageWorker) win.WORKER = opts.pageWorker;   // the page's own script runs after the reporter (it is loaded in <head>) and sets its WORKER
  return { win, posted, listeners, settle: async () => { for (let i = 0; i < 4; i++) await new Promise(r => setImmediate(r)); } };
}
{ // B1: index.html remembered ?api=staging (no query string now): a staging 500 must go to STAGING's ledger
  const b = browser({ page: 'index.html', pageWorker: STG });
  await b.win.fetch(STG + '/time-entries?wo_id=TEST-1&vendor_id=V7').catch(() => {});
  await b.settle();
  t('B1 a 500 from the STAGING Worker is reported', b.posted.length === 1 && b.posted[0].body.message === 'HTTP 500 from /time-entries', b.posted);
  t('B1 ... to the staging Worker, never to production', b.posted.length === 1 && b.posted[0].url === STG + '/failure/report', b.posted.map(p => p.url));
}
{ // B2: vendor.html staging tab (sessionStorage), page-level error: goes to the page's Worker
  const b = browser({ page: 'vendor.html', pageWorker: STG });
  for (const f of b.listeners['w:unhandledrejection'] || []) f({ reason: new Error('boom in the invoice sheet') });
  await b.settle();
  t('B2 a page error on a staging tab is reported to staging', b.posted.length === 1 && b.posted[0].url === STG + '/failure/report' && /boom/.test(b.posted[0].body.message), b.posted);
}
{ // B3: ?api=staging in the query string itself, before the page script has set WORKER
  const b = browser({ page: 'failures.html', search: '?api=staging' });
  b.win.hubReportFailure('failures.html load', 'something broke');
  await b.settle();
  t('B3 ?api=staging alone already routes reports to staging', b.posted.length === 1 && b.posted[0].url === STG + '/failure/report', b.posted);
}
let prodReport = null;
{ // B4: production stays loud
  const b = browser({ page: 'index.html', pageWorker: PROD });
  await b.win.fetch(PROD + '/vendor-bills?wo_id=WO-1').catch(() => {});
  await b.settle();
  t('B4 a production 500 still reaches production\'s /failure/report', b.posted.length === 1 && b.posted[0].url === PROD + '/failure/report' && b.posted[0].body.where === 'page:index.html api /vendor-bills', b.posted);
  prodReport = b.posted[0] && b.posted[0].body;
}
{ // B5: a 429 busy answer is not a failure (the pages retry it)
  const b = browser({ page: 'vendor.html', pageWorker: PROD, status: 429 });
  await b.win.fetch(PROD + '/time-entries?wo_id=WO-1').catch(() => {});
  await b.settle();
  t('B5 a 429 busy answer is not reported', b.posted.length === 0, b.posted);
}
{ // B6: the captured production report, sent to the REAL Worker, lands in the failure ledger
  const r = await call('POST', '/failure/report', null, prodReport);
  await tick(20);
  // reportFailure appends the event to Failure_Events (the ledger's event log); the rollup turns events into the Failures rows Needs Attention lists.
  const evs = store.tabs.get('Failure_Events') || [];
  const hit = evs.slice(1).filter(row => row.some(c => c === 'page:index.html api /vendor-bills') && row.some(c => /HTTP 500 from \/vendor-bills/.test(String(c))));
  t('B6 POST /failure/report accepts the browser report', r.status === 200 && r.json && r.json.ok === true, r);
  t('B6 ... and it appears in the failure ledger (one Failure_Events row, where + message intact)', hit.length === 1, evs);
}

// ── C. refused tokens ──
{
  const b = browser({ page: 'index.html', pageWorker: PROD });
  for (const f of b.listeners['w:unhandledrejection'] || []) f({ reason: new Error('Unauthorized') });
  for (const f of b.listeners['w:unhandledrejection'] || []) f({ reason: new Error('Unauthorized access to thing') });
  await b.settle();
  t('C1 an "Unauthorized" rejection (refused token, the login box shows) is NOT filed', !b.posted.some(p => p.body.message === 'Unauthorized'), b.posted);
  t('C1 ... while any other rejection text still is', b.posted.length === 1 && /Unauthorized access to thing/.test(b.posted[0].body.message), b.posted);
}
{
  const fh = fs.readFileSync(root + 'failures.html', 'utf8');
  const fn = /function _stagingChoice\(\)\{[\s\S]*?\n\}/.exec(fh);
  t('C2 failures.html has one staging choice function', !!fn);
  const choose = (search, sess, local) => new Function('_params', 'sessionStorage', 'localStorage', fn[0] + '; return _stagingChoice();')(new URLSearchParams(search), { getItem: (k) => k === 'mh_api_staging' ? sess : null }, { getItem: (k) => k === 'mh_api_staging' ? local : null });
  t('C2 failures.html follows ?api=staging, the tab flag and the Hub\'s remembered flag; ?api=prod and nothing set mean production',
    choose('?api=staging') && choose('', '1') && choose('', null, '1') && choose('?staging=1') && !choose('?api=prod', '1', '1') && !choose(''));
  t('C2 failures.html exposes WORKER as a var so the reporter reports to the same Worker', /\nvar WORKER=STAGING\?/.test(fh));
  t('C3 a refused token on failures.html shows the token box and files nothing', /if\(e&&e\.refused\)\{[\s\S]*?tokbar[\s\S]*?return;\s*\}/.test(fh) && /e\.refused=true/.test(fh));
}

console.log(`staging-ledger-noise: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
