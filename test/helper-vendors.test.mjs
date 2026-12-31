// HELPER VENDORS ON A WORK ORDER (Dec 18 2026) - end to end.
// Drives the REAL worker.js default export (router and all) over a fake Google Sheets, a fake Twilio and a fake QuickBooks, with real
// signed session tokens (same harness as test/vendor-write-scope.test.mjs). One check (or more) per Done line 1-16 of the brief
// (Continuous Improvement doc claude/helper-vendor-on-work-order-brief-dec18.md): the helper column and admin routes, the ONE text,
// the allow-listed portal copy, helper write / refuse / lock rules on every route, reads, the helper bill rules, the combined
// max-price warning, owner / tenant views, a stranger vendor, the kill switch, and primary + helper bills through invoice review and
// a mocked QuickBooks send (one customer invoice, one QuickBooks bill per vendor, VendorRef from each bill's own vendor).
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

// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// HELPER VENDORS ON A WORK ORDER (Dec 18 2026). Drives the REAL worker.js (router and all) over fake Sheets, fake Twilio and a
// fake QuickBooks. Brief: Continuous Improvement doc claude/helper-vendor-on-work-order-brief-dec18.md, Done lines 1-16.
// ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const store = makeStore();
const outbound = [];
const qb = { posts: [], n: 0 };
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
  const bodyText = init && init.body && typeof init.body === 'string' ? init.body : '';
  outbound.push({ method, url, body: bodyText });
  if (/api\.twilio\.com\/.*Messages\.json$/.test(url) && method === 'POST') return new Response(JSON.stringify({ sid: 'SM' + outbound.length, num_segments: '1', status: 'queued' }), { status: 201 });
  if (/oauth\.platform\.intuit\.com/.test(url)) return new Response(JSON.stringify({ access_token: 'qbtok', refresh_token: 'qbrefresh', expires_in: 3600, x_refresh_token_expires_in: 8640000 }), { status: 200 });
  if (/intuit\.com\//.test(url)) {
    if (method === 'GET') return new Response(JSON.stringify({ QueryResponse: {} }), { status: 200 });
    let j = {}; try { j = JSON.parse(bodyText || '{}'); } catch (_) {}
    qb.posts.push({ url, body: j }); qb.n++;
    if (/\/bill(\?|$)/i.test(url)) return new Response(JSON.stringify({ Bill: Object.assign({ Id: 'QBB' + qb.n, SyncToken: '0' }, j) }), { status: 200 });
    if (/\/invoice(\?|$)/i.test(url)) return new Response(JSON.stringify({ Invoice: Object.assign({ Id: 'QBI' + qb.n, DocNumber: '9' + qb.n, SyncToken: '0', TotalAmt: 0 }, j) }), { status: 200 });
    if (/\/vendor(\?|$)/i.test(url)) return new Response(JSON.stringify({ Vendor: { Id: 'QBV' + qb.n } }), { status: 200 });
    if (/\/customer(\?|$)/i.test(url)) return new Response(JSON.stringify({ Customer: { Id: 'QBC' + qb.n } }), { status: 200 });
    return new Response(JSON.stringify({}), { status: 200 });
  }
  if (url.startsWith('https://www.googleapis.com/drive/v3/files/')) return new Response('FILE-BYTES', { status: 200, headers: { 'content-type': 'image/jpeg' } });
  return new Response(JSON.stringify({ ok: true, id: 'DRIVEFILE', webViewLink: 'x' }), { status: 200 });
};
const worker = (await import(root + 'worker.js')).default;
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev';
const SECRET = crypto.randomBytes(24).toString('hex');   // a fresh test-only signing value each run
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: privateKey, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: SECRET, TWILIO_SID: 'ACtest', TWILIO_API_SID: 'SKtest', TWILIO_API_KEY: 'fake-' + 'twilio', TWILIO_FROM: '+14105550100',
  QB_CLIENT_ID: 'qid', QB_CLIENT_SECRET: 'fake-' + 'qb', QB_REALM_ID: '999', QB_REFRESH_TOKEN: 'fake-' + 'refresh' };
let skew = 0; const _realNow = Date.now.bind(Date); Date.now = () => _realNow() + skew;   // defeat the tab cache between calls
const call = async (method, path, token, body) => {
  skew += 10000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { 'X-Auth-Token': token } : {}), body: body === undefined ? undefined : JSON.stringify(body) }), env, { waitUntil() {} });
  let j = null, text = ''; try { text = await res.clone().text(); j = JSON.parse(text); } catch (_) {}
  return { status: res.status, json: j, text };
};
const admin = (method, path, body) => call(method, path, SECRET, body);
const b64u = (buf) => Buffer.from(buf).toString('base64url');
const mint = (role, id) => { const now = Math.floor(Date.now() / 1000); const body = b64u(JSON.stringify({ role, id, iat: now, exp: now + 3600 })); return body + '.' + crypto.createHmac('sha256', SECRET).update(body).digest('base64url'); };
const tab = (name, headers, rows) => store.tabs.set(name, [headers, ...rows.map(r => headers.map(h => r[h] ?? ''))]);
const rowsOf = (name) => { const all = store.tabs.get(name); const h = all[0]; return all.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const woRow = (id) => rowsOf('Work_Orders').find(w => w.ID === id);
const setWo = (id, fields) => { const all = store.tabs.get('Work_Orders'), h = all[0]; const r = all.find((x, i) => i > 0 && x[0] === id); for (const [k, v] of Object.entries(fields)) { let c = h.indexOf(k); if (c < 0) { h.push(k); c = h.length - 1; } while (r.length <= c) r.push(''); r[c] = v; } };
const teleRows = (job) => { const all = store.tabs.get('Ops_Telemetry') || [[]]; const h = all[0] || []; return all.slice(1).filter(r => r[h.indexOf('Job_Type')] === job).map(r => Object.fromEntries(h.map((k, i) => [k, r[i]]))); };
const twilio = () => outbound.filter(o => /api\.twilio\.com\/.*Messages\.json$/.test(o.url) && o.method === 'POST').map(o => Object.fromEntries(new URLSearchParams(o.body)));
const snap = (names) => JSON.stringify(names.map(n => store.tabs.get(n)));
const DATA = ['Work_Orders', 'Estimates', 'Vendor_Bills', 'Receipts', 'Time_Entries', 'Attachments'];

// ── the world ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
// V1 = Brett's own in-house vendor record (the PRIMARY on WO-1). V2 = the helper (Spanish, has a rate). V3 = inactive vendor.
// V4 = a vendor with nothing to do with WO-1. Owner O1 and tenant T1 have phones, so any text to them would be caught.
const WOH = ['ID', 'Property_ID', 'Unit_ID', 'Vendor_ID', 'Tenant_ID', 'Status', 'Voided', 'Tenant_Visible', 'Tenant_Notify_Updates', 'Type', 'Created_Date', 'Trade', 'Description', 'Notes', 'Admin_Notes', 'Owner_Notes', 'Entry_Notes',
  'Priority', 'Parent_WO_ID', 'Checklist', 'Scheduled_Date', 'Scheduled_Window', 'Completed_Date', 'Max_Price', 'Customer_Charge', 'Invoice_Memo', 'QBO_Invoice_Number', 'WO_Contact_Name', 'WO_Contact_Phone',
  'Vendor_Paid_Date', 'Drive_Folder_URL', 'Drive_Folder_ID', 'Managed_By', 'Room', 'Notify_Mode', 'After_Photo_Skip', 'Vendor_Needs_Access', 'Owner_WO_Ref', 'Approval_Stage'];
const CL = JSON.stringify([{ t: 'Replace kitchen faucet', done: false }, { t: 'Test for leaks', done: false }]);
tab('Work_Orders', WOH, [
  { ID: 'WO-1', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Tenant_ID: 'T1', Status: 'In Progress', Trade: 'Plumbing', Created_Date: '2026-12-10', Description: 'Kitchen faucet leaking under the sink',
    Notes: 'Brett note for vendors', Admin_Notes: 'secret admin', Owner_Notes: 'owner note', Entry_Notes: 'knock twice', Checklist: CL, Max_Price: '300', Customer_Charge: '999', Invoice_Memo: 'memo', WO_Contact_Name: 'Tina Tenant', WO_Contact_Phone: '4105550191',
    Tenant_Notify_Updates: 'TRUE', Priority: 'normal' },
  { ID: 'WO-2', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Invoiced', Trade: 'Plumbing', Created_Date: '2026-12-01', Description: 'already invoiced job' },
  { ID: 'WO-3', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Assigned', Voided: 'TRUE', Trade: 'Plumbing', Created_Date: '2026-12-02', Description: 'voided job' },
  { ID: 'WO-4', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V4', Status: 'Assigned', Trade: 'HVAC', Created_Date: '2026-12-03', Description: 'V4 job' },
]);
tab('Properties', ['ID', 'Owner_ID', 'Address', 'City', 'Active', 'Access_Notes', 'Lockbox_Code'], [{ ID: 'P1', Owner_ID: 'O1', Address: '10 Helper Way', City: 'Baltimore', Active: 'TRUE', Access_Notes: 'Side door' }]);
tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Tenant_ID'], [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '2B', Tenant_ID: 'T1' }]);
tab('Tenants', ['ID', 'Property_ID', 'Unit_ID', 'Active', 'First_Name', 'Last_Name', 'Phone', 'Email', 'Move_In_Date', 'SMS_Opt_In'], [{ ID: 'T1', Property_ID: 'P1', Unit_ID: 'U1', Active: 'TRUE', First_Name: 'Tina', Last_Name: 'Tenant', Phone: '4105550191', Email: 't@x.example', Move_In_Date: '2025-01-01' }]);
tab('Keys', ['ID', 'Property_ID', 'Unit_ID', 'Active', 'Key_Type', 'Key_Code', 'Visibility', 'Shared'], [
  { ID: 'K1', Property_ID: 'P1', Unit_ID: '', Active: 'TRUE', Key_Type: 'Lockbox', Key_Code: '1111', Visibility: '' },
  { ID: 'K2', Property_ID: 'P1', Unit_ID: '', Active: 'TRUE', Key_Type: 'Lockbox', Key_Code: '9999', Visibility: 'Brett Only' }]);
tab('Vendors', ['ID', 'Name', 'Phone', 'Email', 'Company', 'Active', 'Language', 'Hourly_Rate', 'In_House', 'Trade', 'QBO_Vendor_ID'], [
  { ID: 'V1', Name: 'Brett Lambert', Phone: '4105550101', Active: 'TRUE', In_House: 'TRUE', Hourly_Rate: '75', QBO_Vendor_ID: 'QBV-BRETT' },
  { ID: 'V2', Name: 'Hector Helper', Phone: '4105550102', Active: 'TRUE', Language: 'es', Hourly_Rate: '40', QBO_Vendor_ID: 'QBV-HECTOR' },
  { ID: 'V3', Name: 'Ivy Inactive', Phone: '4105550103', Active: 'FALSE', Hourly_Rate: '40' },
  { ID: 'V4', Name: 'Otto Other', Phone: '4105550104', Active: 'TRUE', Hourly_Rate: '50' },
  { ID: 'V5', Name: 'Nora NoRate', Phone: '4105550105', Active: 'TRUE' }]);
tab('Owners', ['ID', 'First_Name', 'Last_Name', 'Phone', 'Email', 'Notify_Method', 'Active', 'QBO_Customer_ID', 'Hourly_Rate'], [{ ID: 'O1', First_Name: 'Olly', Last_Name: 'Owner', Phone: '4105550190', Email: 'o@x.example', Notify_Method: 'sms', Active: 'TRUE', QBO_Customer_ID: 'QBC-OLLY' }]);
tab('Master_Keys', ['ID'], []); tab('Master_Key_Holders', ['ID'], []);
tab('Attachments', ['ID', 'WO_ID', 'File_Type', 'File_Name', 'Drive_File_ID', 'Drive_URL', 'Active', 'Mime_Type', 'Created_Date', 'Addon_Item'], [
  { ID: 'A1', WO_ID: 'WO-1', File_Type: 'before', File_Name: 'before.jpg', Drive_File_ID: 'F-BEFORE', Drive_URL: 'https://d/F-BEFORE', Active: 'TRUE' },
  { ID: 'A2', WO_ID: 'WO-1', File_Type: 'receipt', File_Name: 'brett-receipt.jpg', Drive_File_ID: 'F-BRETT-RCPT', Drive_URL: 'https://d/F-BRETT-RCPT', Active: 'TRUE' },
  { ID: 'A3', WO_ID: 'WO-1', File_Type: 'receipt', File_Name: 'hector-receipt.jpg', Drive_File_ID: 'F-HECTOR-RCPT', Drive_URL: 'https://d/F-HECTOR-RCPT', Active: 'TRUE' }]);
tab('Vendor_Bills', ['ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Bill_Type', 'Hours', 'Rate', 'Labor_Total', 'Receipts_JSON', 'Receipts_Total', 'Flat_Rate', 'Truck_Stock', 'Total', 'Status', 'Created_Date', 'Notes', 'Active', 'Entered_By', 'Invoice_Description', 'Invoice_File_ID'], []);
tab('Receipts', ['ID', 'WO_ID', 'Property_ID', 'Role', 'Added_By', 'Added_By_ID', 'Active', 'Amount', 'Description', 'Store', 'Date', 'Created_Date', 'Payment_Source', 'Category', 'Source_File_ID', 'Source_File_URL'], [
  { ID: 'R-HEC', WO_ID: 'WO-1', Role: 'vendor', Added_By_ID: 'V2', Active: 'TRUE', Amount: '12', Source_File_ID: 'F-HECTOR-RCPT' }]);
tab('Time_Entries', ['ID', 'WO_ID', 'Entered_By', 'Entered_By_ID', 'Role', 'Entry_Type', 'Start_DateTime', 'End_DateTime', 'Duration_Minutes', 'Notes', 'Invoice_Description', 'Billable', 'Hourly_Rate', 'Billable_Amount', 'Created_Date', 'Active', 'Bill_ID'], [
  { ID: 'TE-BRETT', WO_ID: 'WO-1', Entered_By: 'Brett', Entered_By_ID: 'ADMIN', Role: 'hub', Duration_Minutes: '60', Billable: 'TRUE', Hourly_Rate: '85', Billable_Amount: '85.00', Active: 'TRUE' }]);
tab('Estimates', ['ID', 'WO_ID', 'Version', 'Line_Items', 'Subtotal', 'Status', 'Created_Date', 'Active', 'Vendor_ID'], [{ ID: 'E1', WO_ID: 'WO-1', Version: '1', Line_Items: '[{"desc":"faucet","amount":250}]', Subtotal: '250', Status: 'Approved', Active: 'TRUE', Vendor_ID: 'V1' }]);
tab('WO_Audit', ['ID', 'WO_ID', 'Changed_By', 'Changed_By_Role', 'Field', 'Old_Value', 'New_Value', 'Timestamp', 'Notes'], []);
tab('SMS_Logs', ['ID', 'WO_ID', 'Recipient_Type', 'Phone', 'Message', 'Status', 'Created_Date', 'Message_Type'], []);
tab('Invoice_Review', ['ID', 'Bill_ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Job_Type', 'Vendor_Cost', 'Brett_Time', 'Own_Materials', 'Own_Material_IDs', 'Travel', 'Markup', 'Processing_Fee', 'Customer_Total', 'Brett_Net', 'Own_Wage', 'Profit',
  'QB_Invoice_Status', 'QB_Invoice_ID', 'QB_Bill_ID', 'Approved_By', 'Approved_Date', 'Active'], []);
store.setCfg('TWILIO_ENABLED', 'TRUE'); store.setCfg('TWILIO_TEST_MODE', 'FALSE'); store.setCfg('SMS_TEST_MODE', 'FALSE'); store.setCfg('vendor_sms_enabled', 'TRUE'); store.setCfg('ADMIN_SMS_PHONE', '+14105550111');

const V2 = mint('vendor', 'V2'), V4 = mint('vendor', 'V4'), V3 = mint('vendor', 'V3'), V5 = mint('vendor', 'V5');
const OWNER = mint('owner', 'O1'), TENANT = mint('tenant', 'T1');
const PHONES = { owner: '+14105550190', tenant: '+14105550191', primary: '+14105550101', helper: '+14105550102' };
const sentTo = (from) => twilio().slice(from).map(m => m.To);

// ── Done #1: column, add / remove, refusals ──────────────────────────────────────────────────────────────────────────────────
{
  const before = woRow('WO-1');
  let n0 = twilio().length;
  const r = await admin('POST', '/wo/helper/add', { wo_id: 'WO-1', vendor_id: 'V2' });
  t('#1 add helper V2 to WO-1 succeeds', r.status === 200 && r.json && r.json.success === true, r);
  const after = woRow('WO-1');
  t('#1 Helper_Vendor_IDs column was created and holds V2 (read back)', store.tabs.get('Work_Orders')[0].includes('Helper_Vendor_IDs') && after.Helper_Vendor_IDs === 'V2', after.Helper_Vendor_IDs);
  t('#1 adding a helper never changes Vendor_ID, Status, schedule or owner / tenant fields', ['Vendor_ID', 'Status', 'Scheduled_Date', 'Scheduled_Window', 'Tenant_ID', 'WO_Contact_Name', 'WO_Contact_Phone', 'Tenant_Notify_Updates', 'Managed_By'].every(k => after[k] === before[k]));
  // Done #2: exactly one text, to the helper only
  const to = sentTo(n0);
  t('#2 adding a helper sends exactly ONE text', to.length === 1, to);
  t('#2 ...to the helper, never to the owner, tenant or primary vendor', to[0] === PHONES.helper && !to.includes(PHONES.owner) && !to.includes(PHONES.tenant) && !to.includes(PHONES.primary), to);
  const body = (twilio()[n0] || {}).Body || '';
  t('#2 the text carries the vendor portal link and no dollar amount', /vendor\.html\?wo=WO-1/.test(body) && !/\$\s?\d/.test(body), body);
  t('#2 the add response reports the text went out', r.json && r.json.sms_sent === true && !r.json.warning, r.json);
  const audit = rowsOf('WO_Audit').filter(a => a.WO_ID === 'WO-1' && a.Field === 'Helper_Vendor_IDs');
  t('#1 the add is written to the job history', audit.length === 1 && /Hector Helper/.test(audit[0].Notes), audit);
  // twice = no-op
  n0 = twilio().length; const s0 = snap(DATA);
  const r2 = await admin('POST', '/wo/helper/add', { wo_id: 'WO-1', vendor_id: 'V2' });
  t('#1 adding the same helper twice is a no-op (nothing written, nothing sent)', r2.json && r2.json.unchanged === true && snap(DATA) === s0 && twilio().length === n0, r2);
  // refusals
  for (const [wo, vid, re, why] of [['WO-1', 'V1', /already the main vendor/, 'the primary vendor'], ['WO-1', 'V3', /inactive/, 'an inactive vendor'], ['WO-2', 'V2', /closed/, 'a closed (Invoiced) job'],
    ['WO-3', 'V2', /voided/, 'a voided job'], ['WO-1', 'V99', /not found/, 'a vendor that does not exist']]) {
    const s1 = snap(DATA), n1 = twilio().length;
    const rr = await admin('POST', '/wo/helper/add', { wo_id: wo, vendor_id: vid });
    t('#1 adding ' + why + ' is refused with a plain reason, nothing written or sent', rr.status >= 400 && rr.json && re.test(rr.json.error) && snap(DATA) === s1 && twilio().length === n1, rr);
  }
  setWo('WO-4', { QBO_Invoice_Number: '1801' });
  const ri = await admin('POST', '/wo/helper/add', { wo_id: 'WO-4', vendor_id: 'V2' });
  t('#1 adding a helper to an already-invoiced job (QBO_Invoice_Number) is refused', ri.status === 409 && /customer invoice/.test(ri.json.error), ri);
  setWo('WO-4', { QBO_Invoice_Number: '' });
  // a vendor session can never call the admin routes
  const rv = await call('POST', '/wo/helper/add', V2, { wo_id: 'WO-4', vendor_id: 'V2' });
  t('#1 a vendor session cannot add helpers (admin only)', rv.status === 401, rv.status);
  const rg = await call('GET', '/wo/helpers?wo_id=WO-1', V2);
  t('#1 a vendor session cannot read the helper panel (admin only, it carries money)', rg.status === 401, rg.status);
  // a vendor can be primary on one job and a helper on another
  const ra = await admin('POST', '/wo/helper/add', { wo_id: 'WO-4', vendor_id: 'V1' });
  t('#1 a vendor can be primary on one job and a helper on another', ra.json && ra.json.success === true && woRow('WO-4').Helper_Vendor_IDs === 'V1' && woRow('WO-1').Vendor_ID === 'V1', ra);
}
// text failure: the helper is still added, the Hub says so, a failure-ledger row is written
{
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (input, init) => { const url = typeof input === 'string' ? input : input.url; if (/api\.twilio\.com/.test(url)) return new Response(JSON.stringify({ message: 'twilio down (test)', code: 20500 }), { status: 500 }); return realFetch(input, init); };
  const r = await admin('POST', '/wo/helper/add', { wo_id: 'WO-1', vendor_id: 'V4' });
  globalThis.fetch = realFetch;
  t('#2 a failed text still adds the helper', r.json && r.json.success === true && woRow('WO-1').Helper_Vendor_IDs === 'V2,V4', r);
  t('#2 ...and the Hub is told "Helper added, but the text did not send"', r.json && r.json.sms_failed === true && /Helper added, but the text did not send/.test(r.json.warning || ''), r.json);
  const anywhere = [...store.tabs.entries()].filter(([n]) => n !== 'Work_Orders').flatMap(([n, rs]) => rs.map(x => n + ': ' + x.join(' ')));
  t('#2 ...and a failure-ledger row is written (no silent failure)', anywhere.some(l => /woHelperAdd:sms/.test(l)), [...store.tabs.keys()]);
  // removing sends nothing
  const n1 = twilio().length;
  const rr = await admin('POST', '/wo/helper/remove', { wo_id: 'WO-1', vendor_id: 'V4' });
  t('#2 removing a helper sends nothing', rr.json && rr.json.success === true && twilio().length === n1 && woRow('WO-1').Helper_Vendor_IDs === 'V2' && woRow('WO-1').Helper_Vendor_IDs_Removed === 'V4', rr);
}

// ── Done #3: what the helper's portal shows (allow-list) ───────────────────────────────────────────────────────────────────────
{
  const r = await call('GET', '/vendor-workorders?include_closed=true', V2);
  t('#3 /vendor-workorders works for the helper', r.status === 200 && Array.isArray(r.json), r);
  const job = (r.json || []).find(w => w.ID === 'WO-1');
  t('#3 the helper sees WO-1 marked as a helper job', job && job.is_helper === true && job.helper_locked === false, job);
  const ALLOWED = ['ID', 'WO_ID', 'Property_ID', 'Unit_ID', 'Trade', 'Room', 'Priority', 'Status', 'Description', 'Description_EN', 'Checklist', 'Scheduled_Date', 'Created_Date', 'Completed_Date',
    'property_address', 'property_city', 'unit_label', 'lockboxes', 'legacy_lockbox', 'access_notes', 'vendor_has_access', 'access_gated', 'is_helper', 'helper_removed', 'helper_locked', 'helper_lock_reason',
    'invoice_v2', 'contact_sms', 'bill_draft_at'];   // the helper's OWN v2 switch and Brett's contact number (added to every job in the list, primary or helper)
  const extra = job ? Object.keys(job).filter(k => !ALLOWED.includes(k)) : ['(no job)'];
  t('#3 the helper copy carries ONLY allow-listed fields', extra.length === 0, extra);
  const flat = JSON.stringify(job || {});
  for (const bad of ['Tina', '4105550191', 't@x.example', 'Olly', 'secret admin', 'owner note', 'knock twice', 'Brett note for vendors', '999', 'memo', 'Max_Price', '"300"', 'Brett Lambert', '9999'])
    t('#3 the helper copy does not contain ' + bad, !flat.includes(bad));
  t('#3 the helper gets the access info a primary of the JOB trade gets (lockbox 1111, access notes)', job && job.lockboxes && job.lockboxes.some(l => l.code === '1111') && job.access_notes === 'Side door', job && job.lockboxes);
  t('#3 a "Brett Only" code (shown to the in-house primary) never reaches the helper', job && !job.lockboxes.some(l => l.code === '9999'));
  t('#3 the helper sees the checklist', job && JSON.parse(job.Checklist).length === 2);
  const r4 = await call('GET', '/vendor-workorders?include_closed=true', V4);
  const j4 = (r4.json || []).find(w => w.ID === 'WO-1');
  t('#11 a removed helper still sees the job, read-only', j4 && j4.is_helper && j4.helper_removed === true && j4.helper_locked === true, j4);
  const rp = await call('GET', '/vendor-workorders?include_closed=true', mint('vendor', 'V1'));
  const jp = (rp.json || []).find(w => w.ID === 'WO-1');
  t('#3 the primary vendor still gets the full job as before (not a helper copy)', jp && !jp.is_helper && jp.Max_Price === '300', jp && Object.keys(jp).length);
}

// ── Done #4 / #5: helper writes ─────────────────────────────────────────────────────────────────────────────────────────────
const isRefusedHelper = (r) => r.status === 403 && r.json && r.json.code === 'helper_not_allowed' && /You are a helper on this job, so only Brett or the main vendor can change this/.test(r.json.error) && /Usted es ayudante/.test(r.json.error);
{
  for (const [p, body] of [['/status', { wo_id: 'WO-1', status: 'Complete', updated_by: 'Hector', updated_by_role: 'vendor' }], ['/schedule', { wo_id: 'WO-1', date: '2026-12-20', window: '8am-12pm' }],
    ['/wo/en-route', { wo_id: 'WO-1', dry_run: true }], ['/estimate', { wo_id: 'WO-1', line_items: [{ desc: 'x', amount: 10 }], change_reason: 'x' }], ['/wo/after-photo-skip', { wo_id: 'WO-1', skip: true, reason: 'x' }],
    ['/vendor-bill/reconcile-receipts', { wo_id: 'WO-1', image_b64: 'AAAA', mime: 'image/jpeg' }]]) {
    const s0 = snap(DATA), n0 = twilio().length, nt = teleRows('vendor_write_scope_denied').length;
    const r = await call('POST', p, V2, body);
    t('#5 helper refused on ' + p + ' (403, English + Spanish)', isRefusedHelper(r), r);
    t('#5 ...nothing written, nothing sent, telemetry row', snap(DATA) === s0 && twilio().length === n0 && teleRows('vendor_write_scope_denied').length === nt + 1);
  }
  // allowed writes, stored under the helper's own id even when the body lies
  const rt = await call('POST', '/time-entry/add', V2, { wo_id: 'WO-1', entered_by: 'Hector', entered_by_id: 'V2', role: 'hub', entry_type: 'Labor', duration_minutes_raw: '90', invoice_description: 'Helped replace the faucet', hourly_rate: '500' });
  const te = rowsOf('Time_Entries').filter(e => e.WO_ID === 'WO-1' && e.Entered_By_ID === 'V2');
  t('#4 helper logs time on the MAIN work order, as themselves (role vendor)', rt.json && rt.json.success && te.length === 1 && te[0].Role === 'vendor', { rt, te });
  const rr = await call('POST', '/receipt/add', V2, { wo_id: 'WO-1', amount: 8, description: 'fittings', store: 'HD', date: '2026-12-18', added_by_id: 'V1', role: 'hub', payment_source: 'vendor_reimburse' });
  const rc = rowsOf('Receipts').filter(e => e.WO_ID === 'WO-1' && e.Added_By_ID === 'V2');
  t('#4 helper adds a receipt on the main WO under their own id (body said V1)', rr.json && rr.json.success !== false && rc.length === 2 && rc.every(x => x.Role === 'vendor'), { rr, rc });
  const ra = await call('POST', '/log-attachment', V2, { wo_id: 'WO-1', file_id: 'F-HEC-PHOTO', file_url: 'https://d/F-HEC-PHOTO', file_name: 'after.jpg', file_type: 'after', mime_type: 'image/jpeg' });
  t('#4 helper uploads a photo to the main WO', ra.json && ra.json.success && rowsOf('Attachments').some(a => a.WO_ID === 'WO-1' && a.Drive_File_ID === 'F-HEC-PHOTO'), ra);
  // checklist: tick yes, edit no, status untouched, nothing sent
  const st0 = woRow('WO-1').Status, n0 = twilio().length;
  const tick = JSON.parse(CL); tick[0].done = true;
  const rk = await call('POST', '/wo/checklist', V2, { wo_id: 'WO-1', checklist: JSON.stringify(tick), updated_by: 'Hector', updated_by_role: 'vendor' });
  const saved = JSON.parse(woRow('WO-1').Checklist);
  t('#4/#7 helper ticks a checklist item', rk.json && rk.json.success && saved[0].done === true && saved[1].done === false, { rk, saved });
  t('#7 ticking never changes the job status and sends nothing', woRow('WO-1').Status === st0 && twilio().length === n0);
  const edit = JSON.parse(CL); edit[1].t = 'Something new'; edit.push({ t: 'Extra', done: false });
  const s1 = woRow('WO-1').Checklist;
  const re = await call('POST', '/wo/checklist', V2, { wo_id: 'WO-1', checklist: JSON.stringify(edit) });
  t('#7 a helper cannot add / edit / remove checklist items', re.status === 403 && re.json.code === 'helper_checklist_edit' && woRow('WO-1').Checklist === s1, re);
  // deletes: own rows only
  const myTe = rowsOf('Time_Entries').find(e => e.Entered_By_ID === 'V2');
  const rdOther = await call('POST', '/time-entry/delete', V2, { id: 'TE-BRETT' });
  t('#4 helper cannot delete Brett\'s time entry', rdOther.status === 403);
  t('#4 helper can delete their own time entry (row kept as inactive or removed per today)', (await call('POST', '/time-entry/delete', V2, { id: myTe.ID })).status === 200);
  await call('POST', '/time-entry/add', V2, { wo_id: 'WO-1', entered_by: 'Hector', duration_minutes_raw: '90', invoice_description: 'Helped replace the faucet', role: 'vendor' });
}

// ── Done #6: reads ────────────────────────────────────────────────────────────────────────────────────────────────────────────
{
  const rt = await call('GET', '/time-entries?wo_id=WO-1', V2);
  t('#6 helper reads /time-entries: only their own rows (never Brett\'s)', rt.status === 200 && rt.json.length >= 1 && rt.json.every(e => e.Entered_By_ID === 'V2'), rt.json);
  const rr = await call('GET', '/receipts?wo_id=WO-1', V2);
  t('#6 helper reads /receipts: only their own', rr.status === 200 && rr.json.every(e => e.Added_By_ID === 'V2'), rr.json);
  const ra = await call('GET', '/attachments?wo_id=WO-1', V2);
  const types = (ra.json || []).map(a => a.Drive_File_ID);
  t('#6 helper reads /attachments: the job photos, never a receipt / bill file', ra.status === 200 && types.includes('F-BEFORE') && types.includes('F-HEC-PHOTO') && !types.includes('F-BRETT-RCPT'), ra.json);
  for (const p of ['/estimates?wo_id=WO-1', '/wo-audit?wo_id=WO-1', '/nearby-wos?wo_id=WO-1']) {
    const r = await call('GET', p, V2);
    t('#6 ' + p.split('?')[0] + ' stays refused for a helper', (r.status === 403 && r.json && r.json.code === 'helper_not_allowed') || (p.startsWith('/wo-audit') && r.status === 401), r);
  }
  const fOwn = await call('GET', '/vendor-file/view?wo_id=WO-1&file_id=F-HECTOR-RCPT', V2);
  const fBrett = await call('GET', '/vendor-file/view?wo_id=WO-1&file_id=F-BRETT-RCPT', V2);
  t('#6 helper may open their own receipt picture, never the primary / Brett receipt file', fOwn.status === 200 && fBrett.status === 404, [fOwn.status, fBrett.status]);
}

// ── Done #8 / #9: the helper's bill ─────────────────────────────────────────────────────────────────────────────────────────────
{
  const st0 = woRow('WO-1').Status;
  const lie = await call('POST', '/vendor-bill/add', V2, { WO_ID: 'WO-1', Vendor_ID: 'V1', Vendor_Name: 'Hector', Bill_Type: 'flat', Flat_Rate: '400.00', Total: '400.00', Status: 'submitted' });
  t('#4 a helper bill that names another vendor is refused (identity comes from the session)', lie.status === 403 && !rowsOf('Vendor_Bills').some(b => b.WO_ID === 'WO-1'), lie);
  // the old (non-v2) path: checklist is NOT all done (item 2 open) and 400 > max price 300 -> a primary would be blocked twice; a helper is not
  const rb = await call('POST', '/vendor-bill/add', V2, { WO_ID: 'WO-1', Vendor_ID: 'V2', Vendor_Name: 'Hector Helper', Bill_Type: 'flat', Hours: '0', Rate: '0', Labor_Total: '0.00', Receipts_JSON: '[]', Receipts_Total: '0.00', Flat_Rate: '400.00', Total: '400.00', Status: 'submitted', Invoice_Description: 'Helped replace the kitchen faucet' }).then(x => x);
  const hb = rowsOf('Vendor_Bills').filter(b => b.WO_ID === 'WO-1' && b.Vendor_ID === 'V2');
  t('#8 a helper bill skips the checklist gate and is NEVER blocked by the max price (old path)', rb.status === 200 && hb.length >= 1, { rb, hb });
  t('#8 the bill is stored under the helper', hb.length === 1 && hb[0].Vendor_ID === 'V2');
  t('#8 a helper bill never moves the job to Complete', woRow('WO-1').Status === st0, woRow('WO-1').Status);
  // a primary bill over the max still IS blocked (no change for anyone else)
  const rpb = await call('POST', '/vendor-bill/add', mint('vendor', 'V1'), { WO_ID: 'WO-1', Vendor_ID: 'V1', Vendor_Name: 'Brett', Bill_Type: 'flat', Flat_Rate: '400.00', Total: '400.00', Status: 'submitted' });
  t('#8 the primary vendor still gets the checklist / max gates (nothing changed for anyone else)', rpb.status === 409, rpb);
  // v2: helper listed on vendor_invoice_v2 -> no Complete-first, no checklist, no photos, no ceiling; description required; rate from Vendors
  { const vbAll = store.tabs.get('Vendor_Bills'), vh = vbAll[0]; vbAll.forEach((r, i) => { if (i && r[vh.indexOf('WO_ID')] === 'WO-1') r[vh.indexOf('Active')] = 'FALSE'; }); }   // void the old-path bills so their hours are free again
  store.setCfg('vendor_invoice_v2', 'V5,V2');
  await admin('POST', '/wo/helper/add', { wo_id: 'WO-1', vendor_id: 'V5' });
  const r5 = await call('POST', '/time-entry/add', V5, { wo_id: 'WO-1', entered_by: 'Nora', duration_minutes_raw: '60', invoice_description: 'Helped carry the vanity', role: 'vendor' });
  t('#8 a v2 helper with no hourly rate gets "Your hourly rate is not set yet. Message Brett." (EN + ES)', r5.status === 422 && /Your hourly rate is not set yet\. Message Brett\./.test(r5.json.error) && /tarifa/.test(r5.json.error_es || ''), r5);
  const hte = rowsOf('Time_Entries').filter(e => e.WO_ID === 'WO-1' && e.Entered_By_ID === 'V2' && e.Active !== 'FALSE' && !e.Bill_ID);
  const v2bill = await call('POST', '/vendor-bill/add', V2, { WO_ID: 'WO-1', Vendor_ID: 'V2', Bill_Type: 'hourly', invoice_v2: true, time_entry_ids: hte.map(e => e.ID).join(','), receipt_ids: '', Invoice_Description: 'short' });
  t('#8 v2: the "what I did" description is still required for a helper', v2bill.status === 422 && JSON.stringify(v2bill.json.missing || []).includes('desc') && !JSON.stringify(v2bill.json.missing || []).match(/complete|checklist|photos|before|after/), v2bill.json);
  const v2ok = await call('POST', '/vendor-bill/add', V2, { WO_ID: 'WO-1', Vendor_ID: 'V2', Bill_Type: 'hourly', invoice_v2: true, time_entry_ids: hte.map(e => e.ID).join(','), receipt_ids: '', Invoice_Description: 'Helped replace the kitchen faucet and tested for leaks' });
  const vb = rowsOf('Vendor_Bills').find(b => String(b.ID) === String(v2ok.json && v2ok.json.id));
  t('#8 v2: a helper invoice saves with NO Complete-first, checklist or photo rule (job not complete, checklist open, no before photo of theirs)', v2ok.status === 200 && vb && vb.Vendor_ID === 'V2', v2ok);
  t('#8 v2: the rate comes from the helper\'s own Vendors.Hourly_Rate (40), never the page', vb && parseFloat(vb.Rate) === 40, vb);
  t('#8 v2: the helper invoice never moves the job to Complete', woRow('WO-1').Status === st0);
  store.setCfg('vendor_invoice_v2', '');
  // #9 the combined warning (Hub only)
  const h = await admin('GET', '/wo/helpers?wo_id=WO-1');
  t('#9 the Hub panel lists current and removed helpers', h.json && h.json.helpers.some(x => x.vendor_id === 'V2') && h.json.removed.some(x => x.vendor_id === 'V4'), h.json);
  t('#9 combined total = every live bill (60) + Brett\'s billable Hub time (85); under the max, no warning', h.json && h.json.combined_total === 145 && h.json.combined_brett_time === 85 && h.json.over_max_warning === '', h.json);
  { const te = store.tabs.get('Time_Entries'), th = te[0]; te.push(th.map(k => ({ ID: 'TE-BRETT2', WO_ID: 'WO-1', Entered_By: 'Brett', Entered_By_ID: 'ADMIN', Role: 'hub', Duration_Minutes: '120', Billable: 'TRUE', Hourly_Rate: '100', Billable_Amount: '200.00', Active: 'TRUE' })[k] ?? '')); }
  const h2 = await admin('GET', '/wo/helpers?wo_id=WO-1');
  t('#9 once primary + helper bills + Brett\'s time pass the max price, the Hub warns (nothing is blocked)', h2.json && h2.json.over_max_warning === 'Combined total $345 is over the max price $300', h2.json && h2.json.over_max_warning);
  const vw = await call('GET', '/vendor-workorders?include_closed=true', V2);
  t('#9 the vendor never sees max price or the warning', !/Combined total|max price|300/i.test(JSON.stringify((vw.json || []).find(w => w.ID === 'WO-1'))));
}

// ── Done #12: owner / tenant portals ───────────────────────────────────────────────────────────────────────────────────────────
{
  const o = await call('GET', '/owner-workorders?include_closed=true', OWNER);
  const tn = await call('GET', '/tenant-workorders?include_closed=true', TENANT);
  const ao = await call('GET', '/attachments?wo_id=WO-1', OWNER);
  const flat = JSON.stringify([o.json, tn.json, ao.json]);
  t('#12 owner / tenant never see the helper\'s name, rate or bill', !/Hector|"40"|Helper_Vendor/.test(flat), flat.slice(0, 400));
  t('#12 the helper\'s photo shows in the owner gallery like the primary\'s photos', (ao.json || []).some(a => a.Drive_File_ID === 'F-HEC-PHOTO'), ao.json);
  const oa = await call('GET', '/wo-audit?wo_id=WO-1', OWNER);
  t('#12 the owner\'s job history never shows the helper change', oa.status === 200 && !/Helper/.test(JSON.stringify(oa.json)), oa.json);
}

// ── Done #11: write locks, each condition, every write route ──────────────────────────────────────────────────────────────────
const WRITE_BODIES = {
  '/time-entry/add': () => ({ wo_id: 'WO-1', entered_by: 'Hector', duration_minutes_raw: '30', invoice_description: 'x helped', role: 'vendor' }),
  '/receipt/add': () => ({ wo_id: 'WO-1', amount: 3, description: 'x', role: 'vendor' }),
  '/wo/checklist': () => ({ wo_id: 'WO-1', checklist: woRow('WO-1').Checklist }),
  '/create-upload-session': () => ({ wo_id: 'WO-1', property: '10 Helper Way', file_name: 'x.jpg', file_type: 'after', mime_type: 'image/jpeg' }),
  '/log-attachment': () => ({ wo_id: 'WO-1', file_id: 'F-LOCK', file_url: 'https://d/F-LOCK', file_name: 'x.jpg', file_type: 'after' }),
  '/upload/intent': () => ({ client_row_id: 'lock-i-' + skew, record_type: 'wo', record_id: 'WO-1', wo_id: 'WO-1', file_name: 'x.jpg', file_type: 'after', size: 10, mime_type: 'image/jpeg' }),
  '/upload/attach': () => ({ client_row_id: 'lock-a-' + skew, record_type: 'wo', record_id: 'WO-1', wo_id: 'WO-1', file_name: 'x.jpg', file_type: 'after', file_id: 'F-LOCK2', file_url: 'https://d/F-LOCK2', mime_type: 'image/jpeg' }),
  '/vendor-bill/add': () => ({ WO_ID: 'WO-1', Vendor_ID: 'V2', Bill_Type: 'flat', Flat_Rate: '10.00', Total: '10.00', Status: 'submitted', Invoice_Description: 'x helped' }),
  '/vendor-bill/replace': () => ({ WO_ID: 'WO-1', Vendor_ID: 'V2', bill_id: 'NOPE', invoice_v2: true }),
  '/vendor-bill/withdraw': () => ({ WO_ID: 'WO-1', Vendor_ID: 'V2', bill_id: 'NOPE' }),
  '/vendor-bill/draft': () => ({ WO_ID: 'WO-1', Vendor_ID: 'V2', draft: { desc: 'x helped' } }),
  '/vendor-bill/draft/delete': () => ({ WO_ID: 'WO-1', Vendor_ID: 'V2' }),
  '/time-entry/delete': () => ({ id: (rowsOf('Time_Entries').find(e => e.Entered_By_ID === 'V2' && e.Active !== 'FALSE') || {}).ID }),
  '/receipt/delete': () => ({ id: (rowsOf('Receipts').find(e => e.Added_By_ID === 'V2' && e.Active !== 'FALSE') || {}).ID }),
};
const uploadPhoto = async (token) => {
  skew += 10000;
  const fd = new FormData(); fd.append('file', new Blob(['x'], { type: 'image/jpeg' }), 'x.jpg'); fd.append('wo_id', 'WO-1');
  const res = await worker.fetch(new Request(BASE + '/upload-photo', { method: 'POST', headers: { 'X-Auth-Token': token }, body: fd }), env, { waitUntil() {} });
  let j = null; try { j = await res.clone().json(); } catch (_) {}
  return { status: res.status, json: j };
};
const isLocked = (r) => r.status === 403 && r.json && r.json.code === 'helper_locked' && /This job is closed for changes\. Message Brett if something is wrong\./.test(r.json.error) && /cerrado para cambios/.test(r.json.error);
for (const [label, on, off] of [
  ['removed by Brett', () => admin('POST', '/wo/helper/remove', { wo_id: 'WO-1', vendor_id: 'V2' }), () => admin('POST', '/wo/helper/add', { wo_id: 'WO-1', vendor_id: 'V2' })],
  ['the job has a customer invoice', async () => setWo('WO-1', { QBO_Invoice_Number: '1900' }), async () => setWo('WO-1', { QBO_Invoice_Number: '' })],
  ['the job is Invoiced', async () => setWo('WO-1', { Status: 'Invoiced' }), async () => setWo('WO-1', { Status: 'In Progress' })],
  ['the job is Paid', async () => setWo('WO-1', { Status: 'Paid' }), async () => setWo('WO-1', { Status: 'In Progress' })],
  ['the job is voided', async () => setWo('WO-1', { Voided: 'TRUE' }), async () => setWo('WO-1', { Voided: '' })],
]) {
  await on();
  for (const p of Object.keys(WRITE_BODIES)) {
    const s0 = snap(DATA);
    const r = await call('POST', p, V2, WRITE_BODIES[p]());
    t(`#11 locked (${label}): ${p} refused with the closed-for-changes message, nothing written`, isLocked(r) && snap(DATA) === s0, r);
  }
  const up = await uploadPhoto(V2);
  t(`#11 locked (${label}): /upload-photo refused`, up.status === 403 && up.json && up.json.code === 'helper_locked', up);
  if (label !== 'the job is voided') {
    const rr = await call('GET', '/time-entries?wo_id=WO-1', V2);
    t(`#11 locked (${label}): the helper can still READ their rows`, rr.status === 200 && rr.json.length >= 1, rr.status);
  }
  await off();
  const again = await call('POST', '/time-entry/add', V2, { wo_id: 'WO-1', entered_by: 'Hector', duration_minutes_raw: '15', invoice_description: 'unlock check', role: 'vendor' });
  t(`#11 unlocked again once "${label}" is undone (judged on the current job each time)`, again.status === 200 && again.json.success, again);
}
// approved bill lock (the v2 lock that exists today) is per bill; covered by test/vendor-invoice-v2-*.test.mjs (invoiceV2LockedReason) and unchanged here.

// ── Done #14: a vendor that is neither primary nor helper ───────────────────────────────────────────────────────────────────────
{
  const VX = mint('vendor', 'V3');
  for (const p of ['/status', '/time-entry/add', '/receipt/add', '/wo/checklist', '/vendor-bill/add', '/log-attachment']) {
    const r = await call('POST', p, VX, Object.assign({ wo_id: 'WO-1', WO_ID: 'WO-1' }, p === '/wo/checklist' ? { checklist: woRow('WO-1').Checklist } : {}));
    t('#14 a stranger vendor still gets today\'s refusal on ' + p, r.status === 403 && r.json && r.json.code === 'vendor_write_scope_denied' && /not assigned to you/.test(r.json.error), r);
  }
  const rr = await call('GET', '/time-entries?wo_id=WO-1', VX);
  t('#14 a stranger vendor cannot read the job', rr.status === 404, rr.status);
  const lw = await call('GET', '/vendor-workorders?include_closed=true', VX);
  t('#14 a stranger vendor does not see the job in their list', !(lw.json || []).some(w => w.ID === 'WO-1'));
}

// ── Done #15: kill switch ───────────────────────────────────────────────────────────────────────────────────────────────────────
{
  store.setCfg('helper_vendors_enabled', 'FALSE');
  const lw = await call('GET', '/vendor-workorders?include_closed=true', V2);
  t('#15 OFF: the helper\'s job is gone from their list', lw.status === 200 && !(lw.json || []).some(w => w.ID === 'WO-1'), lw.json);
  const rw = await call('POST', '/time-entry/add', V2, { wo_id: 'WO-1', entered_by: 'Hector', duration_minutes_raw: '15', invoice_description: 'x helped', role: 'vendor' });
  t('#15 OFF: a helper write gets today\'s "not assigned to you"', rw.status === 403 && /not assigned to you/.test(rw.json.error), rw);
  const rr = await call('GET', '/time-entries?wo_id=WO-1', V2);
  t('#15 OFF: a helper read is refused as today', rr.status === 404, rr.status);
  const h = await admin('GET', '/wo/helpers?wo_id=WO-1');
  t('#15 OFF: the Hub panel reports disabled (and hides)', h.json && h.json.enabled === false);
  const ra = await admin('POST', '/wo/helper/add', { wo_id: 'WO-1', vendor_id: 'V4' });
  t('#15 OFF: adding is refused, nothing changes', ra.status === 409 && ra.json.code === 'helpers_off');
  t('#15 OFF: existing helper rows are kept', woRow('WO-1').Helper_Vendor_IDs.includes('V2'));
  store.setCfg('helper_vendors_enabled', '');
  const lw2 = await call('GET', '/vendor-workorders?include_closed=true', V2);
  t('#15 blank = ON again', (lw2.json || []).some(w => w.ID === 'WO-1' && w.is_helper));
}

// ── Done #10: billing. Primary bill + helper bill -> invoice review -> ONE customer invoice, one QuickBooks bill per vendor ─────
{
  // Clean bills for a deterministic run: one primary (Brett's in-house record -> no QB payable), so use a third-party primary instead.
  setWo('WO-4', { Status: 'Complete', Helper_Vendor_IDs: 'V2' });
  const all = store.tabs.get('Vendor_Bills'); const h = all[0];
  const addBill = (o) => { const id = String(9000 + all.length); all.push(h.map(k => ({ ID: id, Active: 'TRUE', Status: 'submitted', Created_Date: '2026-12-18', Bill_Type: 'flat', ...o })[k] ?? '')); return id; };
  const bP = addBill({ WO_ID: 'WO-4', Vendor_ID: 'V4', Vendor_Name: 'Otto Other', Flat_Rate: '200.00', Total: '200.00', Invoice_Description: 'Primary fixed the HVAC' });
  const bH = addBill({ WO_ID: 'WO-4', Vendor_ID: 'V2', Vendor_Name: 'Hector Helper', Flat_Rate: '120.00', Total: '120.00', Invoice_Description: 'Helper carried the unit' });
  const approve = (bid, vid, cost, cust) => admin('POST', '/invoice-review/approve', { bill_id: bid, wo_id: 'WO-4', vendor_id: vid, vendor_name: vid, job_type: 'standard', vendor_cost: cost, brett_time: '0', brett_hrs: '0', travel: '0', markup: '0', processing_fee: '0', customer_total: cust, brett_net: '0', approved_by: 'Brett' });
  const a1 = await approve(bP, 'V4', '200.00', '300.00');
  const a2 = await approve(bH, 'V2', '120.00', '180.00');
  const ir = rowsOf('Invoice_Review').filter(r => r.WO_ID === 'WO-4' && r.Active !== 'FALSE');
  t('#10 approving each bill creates ONE review row per bill, on the MAIN work order', a1.json && a1.json.success && a2.json && a2.json.success && ir.length === 2 && ir.every(r => r.WO_ID === 'WO-4'), { a1: a1.json, a2: a2.json, ir });
  t('#10 each review row keeps its own bill\'s vendor (never wo.Vendor_ID)', ir.find(r => r.Bill_ID === bH).Vendor_ID === 'V2' && ir.find(r => r.Bill_ID === bP).Vendor_ID === 'V4');
  const again = await approve(bH, 'V2', '120.00', '180.00');
  t('#10 approving the helper bill twice never makes a second review row', again.json && again.json.already_approved === true && rowsOf('Invoice_Review').filter(r => r.Bill_ID === bH && r.Active !== 'FALSE').length === 1);
  store.setCfg('QB_REFRESH_TOKEN', 'qr'); store.setCfg('QB_REALM_ID', '999');
  const before = qb.posts.length;
  const send = await admin('POST', '/qb/send-invoice', { id: ir.find(r => r.Bill_ID === bH).ID, override_addon_unapproved: true });
  const posts = qb.posts.slice(before);
  const invoices = posts.filter(p => /\/invoice(\?|$)/i.test(p.url)), bills = posts.filter(p => /\/bill(\?|$)/i.test(p.url));
  t('#10 the send reaches QuickBooks (mocked)', send.status === 200 || (send.json && send.json.ok !== false), send.json);
  t('#10 ONE customer invoice for the job', invoices.length === 1, invoices.map(p => p.url));
  const refs = bills.map(p => p.body && p.body.VendorRef && p.body.VendorRef.value);
  t('#10 ONE QuickBooks vendor bill per bill (no double billing, no dropped bill)', bills.length === 2, refs);
  t('#10 each QuickBooks bill goes to its OWN vendor (VendorRef from bill.Vendor_ID)', refs.includes('QBV-HECTOR') && refs.filter(x => x === 'QBV-HECTOR').length === 1 && !refs.includes('QBV-BRETT'), refs);
  const amounts = bills.map(p => p.body && p.body.Line && p.body.Line[0] && p.body.Line[0].Amount);
  t('#10 each vendor is paid its own bill amount once (200 and 120)', amounts.includes(200) && amounts.includes(120), amounts);
  const inv = invoices[0] && invoices[0].body; const invTotal = inv ? (inv.Line || []).reduce((s, l) => s + (+l.Amount || 0), 0) : 0;
  t('#10 the customer is charged each bill once, at its approved price (300 + 180)', Math.abs(invTotal - 480) < 0.01, { invTotal, lines: inv && inv.Line && inv.Line.map(l => [l.Description, l.Amount]) });
}

// ── independent-review fixes (Dec 18 2026) ─────────────────────────────────────────────────────────────────────────────────────
{
  // a body that names two different jobs is refused (the gate read wo_id, the bill handlers read WO_ID)
  const s0 = snap(DATA);
  for (const [tok, who] of [[V4, 'a removed helper'], [mint('vendor', 'V3'), 'a vendor not on the job'], [V2, 'a current helper']]) {
    const r = await call('POST', '/vendor-bill/add', tok, { wo_id: 'WO-4', WO_ID: 'WO-2', Vendor_ID: '', Bill_Type: 'flat', Flat_Rate: '10.00', Total: '10.00', Status: 'submitted' });
    t('review: ' + who + ' cannot check one job and bill another (wo_id vs WO_ID)', r.status === 400 && r.json && r.json.code === 'wo_id_conflict', r);
  }
  t('review: nothing was written by the two-job requests', snap(DATA) === s0);
  // a v2 helper never prices against the primary's estimate
  store.setCfg('vendor_invoice_v2', 'V2');
  const f = await call('POST', '/vendor-bill/add', V2, { WO_ID: 'WO-1', Vendor_ID: 'V2', Bill_Type: 'flat', invoice_v2: true, Flat_Rate: '100', estimate_items: [{ done: true }], Invoice_Description: 'Helped replace the kitchen faucet today' });
  t('review: a v2 helper cannot send a flat invoice (refused, EN + ES, no estimate text in the reply)', f.status === 422 && f.json && f.json.code === 'helper_hourly_only' && /hourly/.test(f.json.error) && /por hora/.test(f.json.error_es) && !/faucet\)|250/.test(JSON.stringify(f.json)), f);
  store.setCfg('vendor_invoice_v2', '');
}

// ── static guards ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
{
  const grabFn = (sig) => { const s = wsrc.indexOf(sig); let d = 0, i = wsrc.indexOf('{', wsrc.indexOf(')', s)); const o = i; for (; i < wsrc.length; i++) { if (wsrc[i] === '{') d++; else if (wsrc[i] === '}') { d--; if (!d) break; } } return wsrc.slice(s, i + 1); };
  const sc = grabFn('async function saveChecklist(');
  t('#7 saveChecklist never changes status or sends a message', !/Status|smsGatedSend|sendTemplatedSms|notify|sendSMS|gmail/i.test(sc.replace(/updated_by_role/g, '')));
  const scopes = /const ROLE_SCOPES = \{[\s\S]*?\n\};/.exec(wsrc)[0];
  t('#1 /wo/helper/* and /wo/helpers are in no portal role scope (admin only)', !/'\/wo\/helper/.test(scopes) && !/'\/wo\/helpers'/.test(scopes));
  t('vendorOwnsWO still means primary only (not loosened)', /return !!wo && sid !== '' && String\(wo\.Vendor_ID \|\| ''\) === sid;/.test(grabFn('function vendorOwnsWO(')));
  t('the helper view is built from an allow-list (HELPER_JOB_FIELDS), never a deny-list', /for \(const k of HELPER_JOB_FIELDS\)/.test(grabFn('function helperJobView(')));
  t('#10 a HELPER bill paid in QuickBooks never marks the job Paid nor sets the job\'s paid date (both are the main vendor\'s)', (wsrc.match(/!\(r\.vendor_id && vendorWasHelperOn\(wo, r\.vendor_id\)\)/g) || []).length === 2);
  t('#12 who helps on a job never rides on a tenant / owner / vendor / shared-link copy of the work order', /delete base\.Helper_Vendor_IDs; delete base\.Helper_Vendor_IDs_Removed;/.test(grabFn('function enrichWO(')));
}

// ── One request per job (Dec 29 2026): GET /vendor-job must answer EXACTLY what the separate requests answer, for far fewer reads ──
{
  const reads = (n) => store.calls.slice(n).filter(c => c.startsWith('GET ')).length;
  const V1 = mint('vendor', 'V1'), PATHS = ['/attachments', '/time-entries', '/receipts', '/vendor-bills', '/estimates', '/nearby-wos'];
  setWo('WO-4', { Vendor_ID: 'V4', Status: 'Assigned' });
  const helperNow = String(woRow('WO-1').Helper_Vendor_IDs || '') + String(woRow('WO-1').Helper_Vendor_IDs_Removed || '');
  for (const [who, tok, id, wo, own] of [['the main vendor', V1, 'V1', 'WO-1', true], ['a helper', V2, 'V2', 'WO-1', false], ['another vendor on his own job', V4, 'V4', 'WO-4', true]]) {
    if (id === 'V2') { t('joint request: the world still has V2 as a current or past helper', /V2/.test(helperNow), helperNow); }
    if (woRow(wo).Vendor_ID !== id && own) setWo(wo, { Vendor_ID: id });
    await call('GET', '/vendor-workorders?vendor_id=' + id, tok);   // settles the once-a-day portal stamp so it is not counted
    let n = store.calls.length; const all = await call('GET', '/vendor-job?wo_id=' + wo, tok); const joint = reads(n);
    t('joint request for ' + who + ' works', all.status === 200 && all.json && all.json.ok === true, all);
    n = store.calls.length; let bad = [];
    for (const p of PATHS) {
      const one = await call('GET', p + '?wo_id=' + wo + '&vendor_id=' + id, tok), sec = all.json.sections[p];
      if (!own && ['/estimates', '/nearby-wos'].includes(p)) { if (sec || one.status !== 403) bad.push(p + ' should be closed to a helper'); continue; }
      if (!sec || sec.status !== one.status || JSON.stringify(sec.body) !== JSON.stringify(one.json)) bad.push({ p, sec, one: one.json });
    }
    t('joint request for ' + who + ': every section is identical to its own request', bad.length === 0, bad);
    t('joint request for ' + who + ' takes at most 3 reads (' + joint + ' against ' + reads(n) + ')', joint <= 3 && reads(n) >= 8);
  }
  const V9 = mint('vendor', 'V9'), st = await call('GET', '/vendor-job?wo_id=WO-1', V9), sep = await call('GET', '/time-entries?wo_id=WO-1&vendor_id=V9', V9);
  t('a vendor with nothing to do with the job gets the same refusal as before, and no data', st.status === sep.status && st.status === 404 && st.json.code === sep.json.code && !st.json.sections, st);
  t('a vendor cannot ask as someone else', (await call('GET', '/vendor-job?wo_id=WO-1&vendor_id=V1', V9)).status >= 400);
  for (const [who, tok] of [['an owner', OWNER], ['a tenant', TENANT], ['nobody', '']]) { const r = await call('GET', '/vendor-job?wo_id=WO-1', tok); t(who + ' is refused', r.status === 401 || r.status === 403, r.status); }
  t('no work order named: a plain 400', (await call('GET', '/vendor-job', V1)).status === 400);
  store.failWhen = (m, p) => m === 'GET' && p.startsWith('/values:batchGet') && p.includes('Receipts');
  const f = await call('GET', '/vendor-job?wo_id=WO-1', V1); store.failWhen = null;
  t('a failed read is an error, never half a job', f.status >= 500 && !(f.json && f.json.sections), f);
  const txt = JSON.stringify((await call('GET', '/vendor-job?wo_id=WO-1', V1)).json);
  t('no customer price, markup or invoice number in the joint answer', !/Customer_Charge|Customer_Total|Markup|QBO_Invoice_Number|Processing_Fee|Brett_Net|Profit/i.test(txt));
}
console.log(`helper-vendors: ${pass}/${pass + fail} passing`);
if (fail) process.exit(1);
