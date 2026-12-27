// Background photo uploads, Phase 2 SERVER (Dec 26 2026, queue #454): POST /upload/issue, /upload/issue-resolve, /upload/issues, replacement close in /upload/attach, void / un-void,
// and the scheduler job upload_intent_watch. (Harness copied from bg-upload-server.test.mjs.)
// Old Phase 1 header follows: POST /upload/intent and POST /upload/attach, plus draft binding in /trash/log-visit.
// Drives the REAL worker.js default export (router and all) over a fake Google Sheets with real signed session tokens, like test/vendor-write-scope.test.mjs.
// Covers brief section 6 items 4, 5, 14 (server half), 15, 18, plus: NON_SHARE types are never shared, tenant/owner are refused, the legacy trash path still works.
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
    if (method === 'GET' && (m = /^\/values\/([^!:?]+)!([A-Z]+)(\d+):([A-Z]+)(\d+)$/.exec(path))) {   // one row range, e.g. Failures!A2:P2
      const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name);
      return { range: path, values: [tabs.get(name)[+m[3] - 1].slice()] };
    }
    if (method === 'GET' && path.startsWith('?fields=')) return { sheets: [...tabs.keys()].map((title, i) => ({ properties: { sheetId: i + 1, title, gridProperties: { columnCount: 60, rowCount: 1000 } } })) };
    if (method === 'POST' && (m = /^\/values\/([^!:?]+):append/.exec(path))) {
      const name = decodeURIComponent(m[1]); if (!tabs.has(name)) return missing(name);
      for (const r of body.values) tabs.get(name).push(r.slice());
      return { updates: { updatedRows: body.values.length } };
    }
    if (method === 'POST' && path === '/values:batchUpdate') {
      let cells = 0;
      for (const d of body.data) {
        const [tab, cell] = d.range.split('!'); const mm = /^([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?$/.exec(cell);
        const col = mm[1].split('').reduce((a, c) => a * 26 + c.charCodeAt(0) - 64, 0) - 1, row = +mm[2] - 1;
        const rows = tabs.get(tab); if (!rows) return missing(tab);
        // (Phase 2 test: a range like A2:P2 writes one whole row; the Phase 1 harness only knew single cells)
        d.values.forEach((vals, ri) => { vals.forEach((v, ci) => { while (rows.length <= row + ri) rows.push([]); while (rows[row + ri].length <= col + ci) rows[row + ri].push(''); rows[row + ri][col + ci] = v; cells++; }); });
      }
      return { totalUpdatedCells: cells };
    }
    if (method === 'PUT' && (m = /^\/values\/([^!:?]+)!([A-Z]+)(\d+)\?/.exec(path))) {
      const rows = tabs.get(decodeURIComponent(m[1])); if (!rows) return missing(m[1]);
      const col = m[2].split('').reduce((a, c) => a * 26 + c.charCodeAt(0) - 64, 0) - 1, row = +m[3] - 1;
      while (rows[row].length <= col) rows[row].push('');
      rows[row][col] = body.values[0][0]; return { updatedCells: 1 };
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

const { privateKey: pemText } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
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
const ADMIN_VAL = 'test-only-admin';
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: pemText, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: ADMIN_VAL };
let skew = 0; const _realNow = Date.now.bind(Date); Date.now = () => _realNow() + skew;   // defeat the 6s tab cache between calls
const call = async (method, path, token, body) => {
  skew += 10000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { 'X-Auth-Token': token } : {}), body: body === undefined ? undefined : JSON.stringify(body) }), env, { waitUntil() {} });
  let j = null, text = ''; try { text = await res.clone().text(); j = JSON.parse(text); } catch (_) {}
  return { status: res.status, json: j, text };
};
const b64u = (buf) => Buffer.from(buf).toString('base64url');
const mint = (role, id) => { const now = Math.floor(Date.now() / 1000); const body = b64u(JSON.stringify({ role, id, iat: now, exp: now + 3600 })); return body + '.' + crypto.createHmac('sha256', ADMIN_VAL).update(body).digest('base64url'); };
const tab = (name, headers, rows) => store.tabs.set(name, [headers, ...rows.map(r => headers.map(h => r[h] ?? ''))]);

const WOH = ['ID', 'Property_ID', 'Unit_ID', 'Vendor_ID', 'Tenant_ID', 'Status', 'Voided', 'Tenant_Visible', 'Tenant_Notify_Updates', 'Type', 'Created_Date', 'Trade', 'Description', 'Notes', 'Priority', 'Parent_WO_ID', 'Duplicated_From', 'Bid_Group_ID', 'Bid_Winner', 'Addon_Status',
  'Checklist', 'Scheduled_Date', 'Scheduled_Window', 'Completed_Date', 'Hold_Reason', 'Approval_Stage', 'Estimate_Revised', 'Drive_Folder_URL', 'Drive_Folder_ID', 'Max_Price', 'Vendor_Nudge_Clock', 'Managed_By', 'After_Photo_Skip', 'After_Photo_Skip_Reason', 'After_Photo_Skip_At'];
tab('Work_Orders', WOH, [
  { ID: 'WO-1', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Assigned', Created_Date: '2026-10-01', Trade: 'Plumbing', Description: 'mine', Tenant_Notify_Updates: 'FALSE' },
  { ID: 'WO-2', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V2', Status: 'Assigned', Created_Date: '2026-10-02', Trade: 'HVAC', Description: 'someone else\'s', Tenant_Notify_Updates: 'FALSE' },
  { ID: 'WO-3', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: '', Status: 'New', Created_Date: '2026-10-03', Trade: 'General', Description: 'nobody\'s yet', Tenant_Notify_Updates: 'FALSE' },
  { ID: 'WO-4', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Assigned', Voided: 'TRUE', Type: 'addon', Parent_WO_ID: 'WO-1', Addon_Status: 'Draft', Created_Date: '2026-10-04', Trade: 'Plumbing', Description: 'my additional-work draft' },
  { ID: 'WO-5', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Estimate Requested', Bid_Group_ID: 'BG-1', Duplicated_From: 'WO-9', Created_Date: '2026-10-05', Trade: 'Painting', Description: 'my bid-group copy', Tenant_Notify_Updates: 'FALSE' },
  { ID: 'WO-6', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V2', Status: 'Estimate Requested', Bid_Group_ID: 'BG-1', Duplicated_From: 'WO-9', Created_Date: '2026-10-05', Trade: 'Painting', Description: 'the other vendor\'s bid-group copy', Tenant_Notify_Updates: 'FALSE' },
]);
tab('Properties', ['ID', 'Owner_ID', 'Address', 'Active'], [{ ID: 'P1', Owner_ID: 'O1', Address: '1 Main', Active: 'TRUE' }]);
tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Tenant_ID'], [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '1A', Tenant_ID: '' }]);
tab('Tenants', ['ID', 'Property_ID', 'Unit_ID', 'Active', 'First_Name', 'Last_Name', 'Phone', 'Move_In_Date'], []);
tab('Keys', ['ID', 'Property_ID', 'Unit_ID'], []);
tab('Vendors', ['ID', 'Name', 'Phone', 'Email', 'Company', 'Active', 'Language', 'Rate'], [{ ID: 'V1', Name: 'Vee One', Phone: '4105550001', Active: 'TRUE' }, { ID: 'V2', Name: 'Vee Two', Phone: '4105550002', Active: 'TRUE' }]);
tab('Owners', ['ID', 'First_Name', 'Last_Name', 'Notify_Method', 'Phone'], [{ ID: 'O1', First_Name: 'Olly', Notify_Method: 'none' }]);
tab('Master_Keys', ['ID'], []); tab('Master_Key_Holders', ['ID'], []);
tab('Attachments', ['ID', 'WO_ID', 'File_Type', 'File_Name', 'Drive_File_ID', 'Drive_URL', 'Active', 'Mime_Type', 'Created_Date', 'Addon_Item'], []);
tab('Vendor_Bills', ['ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Bill_Type', 'Hours', 'Rate', 'Labor_Total', 'Receipts_JSON', 'Receipts_Total', 'Flat_Rate', 'Total', 'Status', 'Created_Date', 'Notes', 'Active', 'Entered_By'], []);
tab('Receipts', ['ID', 'WO_ID', 'Property_ID', 'Role', 'Added_By', 'Added_By_ID', 'Active', 'Amount', 'Description', 'Store', 'Date', 'Created_Date', 'Payment_Source', 'Category'], [
  { ID: 'R1', WO_ID: 'WO-1', Role: 'vendor', Added_By_ID: 'V1', Active: 'TRUE', Amount: '5' }, { ID: 'R2', WO_ID: 'WO-2', Role: 'vendor', Added_By_ID: 'V2', Active: 'TRUE', Amount: '9' }, { ID: 'R3', WO_ID: 'WO-1', Role: 'hub', Added_By_ID: 'V1', Active: 'TRUE', Amount: '7' }]);
tab('Time_Entries', ['ID', 'WO_ID', 'Entered_By', 'Entered_By_ID', 'Role', 'Entry_Type', 'Start_DateTime', 'End_DateTime', 'Duration_Minutes', 'Notes', 'Invoice_Description', 'Billable', 'Hourly_Rate', 'Billable_Amount', 'Created_Date', 'Active'], [
  { ID: 'TE1', WO_ID: 'WO-1', Role: 'vendor', Entered_By_ID: 'V1', Active: 'TRUE', Duration_Minutes: '60' }, { ID: 'TE2', WO_ID: 'WO-2', Role: 'vendor', Entered_By_ID: 'V2', Active: 'TRUE', Duration_Minutes: '60' }, { ID: 'TE9', WO_ID: 'WO-1', Role: 'hub', Entered_By_ID: 'ADMIN', Active: 'TRUE', Duration_Minutes: '30' }]);
tab('Estimates', ['ID', 'WO_ID', 'Version', 'Line_Items', 'Subtotal', 'Status', 'Change_Reason', 'Created_By', 'Created_Date', 'Active', 'Vendor_ID', 'Over_Max_Reason', 'Line_Items_ES'], []);
tab('WO_Audit', ['ID', 'WO_ID', 'Changed_By', 'Changed_By_Role', 'Field', 'Old_Value', 'New_Value', 'Timestamp', 'Notes'], []);
tab('SMS_Logs', ['ID', 'WO_ID', 'Recipient_Type', 'Phone', 'Message', 'Status', 'Created_Date'], []);
tab('Config', ['Key', 'Value'], []);
// ───────────────────────── fixtures for this test ─────────────────────────

const rowsOf = (name) => { const all = store.tabs.get(name) || [[]]; const h = all[0]; return all.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const VEN1 = mint('vendor', 'V1');
const VEN2 = mint('vendor', 'V2'), TEN = mint('tenant', 'T1'), OWN = mint('owner', 'O1');
const intents = () => rowsOf('Upload_Intents');
const issues = () => rowsOf('Upload_Issues');
const attRows = () => rowsOf('Attachments').filter(a => a.Active !== 'FALSE');
const events = (w) => rowsOf('Failure_Events').filter(x => x.Where === (w || 'upload_issue'));
const INT = (o) => Object.assign({ client_row_id: 'c1', record_type: 'wo', record_id: 'WO-1', wo_id: 'WO-1', file_name: 'a.jpg', file_type: 'before', size: 1234, mime_type: 'image/jpeg' }, o || {});
const ISS = (o) => INT(Object.assign({ error: 'Failed 10 times: no connection to the server' }, o || {}));
const ATT = (o) => Object.assign(INT(), { file_id: 'F1', file_url: 'https://d/F1', drive_name: 'WO-1_before_a.jpg', wo_folder_id: 'FOLD1', wo_folder_url: 'https://d/folder1' }, o || {});
const setCell = (tabName, idCol, id, col, v) => { const rows = store.tabs.get(tabName), h = rows[0]; const r = rows.find((x, i) => i > 0 && x[h.indexOf(idCol)] === id); r[h.indexOf(col)] = v; };
const SMSN = () => rowsOf('SMS_Logs').length;
const twilioCalls = () => outbound.filter(o => /twilio|sendgrid|gmail\.googleapis|quickbooks|intuit/i.test(o));

// ── 1. open a warning (vendor): idempotent per intent, one P2 ledger event, no text ──
let ISS1;
{
  const a = await call('POST', '/upload/issue', VEN1, ISS());
  t('open: a vendor opens a warning for their own job (200, ok, issue id, open)', a.status === 200 && a.json.ok === true && a.json.issue && a.json.issue.id && a.json.issue.status === 'open' && a.json.already === false, a);
  ISS1 = a.json.issue;
  t('open: the vendor view carries the WO number, file name and error, and NOT the uploader id', ISS1.record_label === 'WO-1' && ISS1.file_name === 'a.jpg' && /no connection/.test(ISS1.error) && ISS1.uploader_id === undefined && ISS1.uploader_role === undefined, ISS1);
  t('open: one row in Upload_Issues with who / what / when', issues().length === 1 && issues()[0].Uploader_ID === 'V1' && issues()[0].Uploader_Role === 'vendor' && issues()[0].Record_ID === 'WO-1' && issues()[0].Status === 'open' && !!issues()[0].Opened_At, issues());
  t('open: the intent row was created (the phone never sent one) and points at the warning', intents().length === 1 && intents()[0].Issue_ID === ISS1.id && intents()[0].Intent_ID === undefined, intents());
  t('open: the issue row names the intent', issues()[0].Intent_ID === intents()[0].ID, issues()[0]);
  const b = await call('POST', '/upload/issue', VEN1, ISS());
  t('open: the same photo again returns the same warning and adds nothing', b.status === 200 && b.json.already === true && b.json.issue.id === ISS1.id && issues().length === 1 && intents().length === 1, { b, n: issues().length });
  t('open: exactly one P2 failure-ledger event for the warning, with its id as ref', events().length === 1 && events()[0].Severity === 'P2' && events()[0].Ref === 'UI-' + ISS1.id && /a\.jpg/.test(events()[0].Message) && /WO-1/.test(events()[0].Message), events());
  const bad = await call('POST', '/upload/issue', VEN1, ISS({ client_row_id: '' }));
  t('open: client_row_id required -> 400, nothing written', bad.status === 400 && issues().length === 1, bad);
  const nf = await call('POST', '/upload/issue', ADMIN_VAL, ISS({ client_row_id: 'nf', record_id: 'WO-NOPE' }));
  t('open: an unknown work order is a 404', nf.status === 404 && issues().length === 1, nf);
  const other = await call('POST', '/upload/issue', VEN2, ISS({ client_row_id: 'o2' }));
  t('open: another vendor may not open a warning on a job that is not theirs (403, nothing written)', other.status === 403 && issues().length === 1 && !intents().some(i => i.Client_Row_ID === 'o2'), other);
  const hijack = await call('POST', '/upload/issue', VEN2, ISS({ record_id: 'WO-2', wo_id: 'WO-2' }));
  t('open: nor reuse another vendor\'s client_row_id', hijack.status === 403 && issues().length === 1, hijack);
  for (const [who, tok] of [['tenant', TEN], ['owner', OWN]]) { const r = await call('POST', '/upload/issue', tok, ISS({ client_row_id: 'x-' + who })); t('open: a ' + who + ' session is refused (the gate answers 401/403)', (r.status === 401 || r.status === 403) && issues().length === 1, r); }
  const anon = await call('POST', '/upload/issue', '', ISS({ client_row_id: 'anon' }));
  t('open: no token at all is refused (not in PUBLIC_PATHS)', anon.status === 401 || anon.status === 403, anon);
  t('open: no text, email or QuickBooks call was made, and no SMS_Logs row', twilioCalls().length === 0 && SMSN() === 0, { out: twilioCalls(), sms: SMSN() });
  // a photo that arrived after all is not warned about
  await call('POST', '/upload/attach', VEN1, ATT({ client_row_id: 'done-1', file_id: 'FD1' }));
  const d = await call('POST', '/upload/issue', VEN1, ISS({ client_row_id: 'done-1' }));
  t('open: an intent that is already done opens no warning', d.status === 200 && d.json.skipped === 'already_uploaded' && issues().length === 1, d);
}

// ── 2. the list: Brett sees all, a vendor only their own ──
{
  const a = await call('POST', '/upload/issues', ADMIN_VAL, {});
  t('list: admin sees the warning with property, uploader and age', a.status === 200 && a.json.count === 1 && a.json.issues[0].property === '1 Main' && a.json.issues[0].uploader_id === 'V1' && a.json.issues[0].uploader_label === 'Vendor V1' && typeof a.json.issues[0].age_hours === 'number', a.json);
  const v1 = await call('POST', '/upload/issues', VEN1, {});
  t('list: the vendor sees their own, without the uploader id', v1.status === 200 && v1.json.count === 1 && v1.json.issues[0].id === ISS1.id && v1.json.issues[0].uploader_id === undefined, v1.json);
  const v2 = await call('POST', '/upload/issues', VEN2, {});
  t('list: another vendor sees none', v2.status === 200 && v2.json.count === 0, v2.json);
  for (const [who, tok] of [['tenant', TEN], ['owner', OWN]]) { const r = await call('POST', '/upload/issues', tok, {}); t('list: a ' + who + ' session is refused (the gate answers 401/403)', r.status === 401 || r.status === 403, r); }
  t('list: no money or cost field in the answer', !/amount|price|cost|profit|rate|total/i.test(JSON.stringify(a.json) + JSON.stringify(v1.json)), a.json);
}

// ── 3. "Not needed": reason rules, who may, who/when/why recorded, ledger closed with the last one ──
{
  const open = () => issues().find(i => i.ID === ISS1.id);
  const bodyOf = (o) => Object.assign({ issue_id: ISS1.id, reason: 'Wrong photo', detail: '' }, o || {});
  const noWhy = await call('POST', '/upload/issue-resolve', VEN1, bodyOf({ reason: '' }));
  t('resolve: no reason is refused (400), still open', noWhy.status === 400 && open().Status === 'open', noWhy);
  const badWhy = await call('POST', '/upload/issue-resolve', VEN1, bodyOf({ reason: 'because' }));
  t('resolve: a reason that is not on the list is refused', badWhy.status === 400 && open().Status === 'open', badWhy);
  const shortOther = await call('POST', '/upload/issue-resolve', VEN1, bodyOf({ reason: 'Other', detail: 'abcd' }));
  t('resolve: "Other" under 5 characters is refused, with Spanish text', shortOther.status === 400 && /Escriba al menos 5/.test(shortOther.json.error) && open().Status === 'open', shortOther);
  const wrongV = await call('POST', '/upload/issue-resolve', VEN2, bodyOf());
  t('resolve: another vendor may not close it (403), still open', wrongV.status === 403 && open().Status === 'open', wrongV);
  const tenR = await call('POST', '/upload/issue-resolve', TEN, bodyOf());
  t('resolve: a tenant is refused', (tenR.status === 401 || tenR.status === 403) && open().Status === 'open', tenR);
  const nf = await call('POST', '/upload/issue-resolve', VEN1, bodyOf({ issue_id: '9999' }));
  t('resolve: an unknown warning is a 404', nf.status === 404, nf);
  // a Failures ledger row for upload_issue (the roll-up job writes these) must close when the LAST open warning closes
  store.tabs.set('Failures', [['ID', 'Fingerprint', 'Severity', 'System', 'Where', 'Message', 'Source', 'First_Seen', 'Last_Seen', 'Count', 'Status', 'Notified_At', 'Notified_Count', 'Last_Event_ID', 'Fixed_In', 'Notes'],
    ['F-77', 'hub|upload_issue|x', 'P2', 'hub', 'upload_issue', 'Photo a.jpg on WO-1 did not upload', 'worker', '2026-12-26', '2026-12-26', '1', 'open', '', '', '', '', ''],
    ['F-78', 'hub|other|y', 'P2', 'hub', 'other_thing', 'unrelated', 'worker', '2026-12-26', '2026-12-26', '1', 'open', '', '', '', '', '']]);
  const ok = await call('POST', '/upload/issue-resolve', VEN1, bodyOf());
  t('resolve: the vendor closes their own warning as Not needed (200)', ok.status === 200 && ok.json.ok === true && ok.json.already === false && ok.json.issue.status === 'not_needed', ok);
  t('resolve: who, when and why are stored', open().Status === 'not_needed' && open().Resolved_By === 'vendor:V1' && !!open().Resolved_At && open().Resolution_Reason === 'Wrong photo', open());
  const led = rowsOf('Failures');
  t('resolve: the last open warning closed, so the grouped ledger row is fixed; an unrelated row is untouched', led.find(r => r.ID === 'F-77').Status === 'fixed' && led.find(r => r.ID === 'F-78').Status === 'open', led.map(r => [r.ID, r.Status]));
  const again = await call('POST', '/upload/issue-resolve', VEN1, bodyOf({ reason: 'Other', detail: 'a different reason' }));
  t('resolve: closing twice changes nothing (already)', again.status === 200 && again.json.already === true && open().Resolution_Reason === 'Wrong photo', again);
  const l = await call('POST', '/upload/issues', VEN1, {});
  t('resolve: it is off the vendor list and the admin list', l.json.count === 0 && (await call('POST', '/upload/issues', ADMIN_VAL, {})).json.count === 0, l.json);
  // Other with a real reason, closed by Brett
  const o = await call('POST', '/upload/issue', VEN1, ISS({ client_row_id: 'oth-1', file_name: 'b.jpg' }));
  const ob = await call('POST', '/upload/issue-resolve', ADMIN_VAL, { issue_id: o.json.issue.id, reason: 'Other', detail: 'Vendor sent it by text instead' });
  t('resolve: Brett closes any warning; "Other" keeps the typed reason; recorded as admin', ob.status === 200 && issues().find(i => i.ID === o.json.issue.id).Resolution_Reason === 'Other: Vendor sent it by text instead' && issues().find(i => i.ID === o.json.issue.id).Resolved_By === 'admin');
}

// ── 4. a replacement closes the warning; an arrival after all closes its own ──
{
  const a = await call('POST', '/upload/issue', VEN1, ISS({ client_row_id: 'rp-old', file_name: 'old.jpg' }));
  const id = a.json.issue.id;
  const bogus = await call('POST', '/upload/attach', VEN1, ATT({ client_row_id: 'rp-x1', file_id: 'FX1', replaces_issue_id: '9999' }));
  t('replace: a warning id that does not exist is reported in warnings, the photo is still saved', bogus.status === 200 && bogus.json.status === 'done' && /was not found/.test((bogus.json.warnings || []).join(' ')) && attRows().some(x => x.Drive_File_ID === 'FX1'), bogus.json);
  // another vendor's warning on another job
  const theirs = await call('POST', '/upload/issue', VEN2, ISS({ client_row_id: 'rp-v2', record_id: 'WO-2', wo_id: 'WO-2', file_name: 'v2.jpg' }));
  const cross = await call('POST', '/upload/attach', VEN1, ATT({ client_row_id: 'rp-x2', file_id: 'FX2', replaces_issue_id: theirs.json.issue.id }));
  t('replace: a vendor cannot close another vendor\'s warning (left open, warning returned)', cross.status === 200 && issues().find(i => i.ID === theirs.json.issue.id).Status === 'open' && (cross.json.warnings || []).length === 1, cross.json);
  const r = await call('POST', '/upload/attach', VEN1, ATT({ client_row_id: 'rp-new', file_id: 'FN1', replaces_issue_id: id }));
  const row = issues().find(i => i.ID === id);
  t('replace: a replacement attach closes the warning as replaced and records the new intent', r.status === 200 && r.json.status === 'done' && row.Status === 'replaced' && row.Replacement_Intent_ID === intents().find(i => i.Client_Row_ID === 'rp-new').ID && row.Resolved_By === 'vendor:V1' && !!row.Resolved_At, { r: r.json, row });
  const r2 = await call('POST', '/upload/attach', VEN1, ATT({ client_row_id: 'rp-new', file_id: 'FN1', replaces_issue_id: id }));
  t('replace: repeating the attach is harmless (already, still replaced, one attachment)', r2.status === 200 && r2.json.already === true && issues().find(i => i.ID === id).Status === 'replaced' && attRows().filter(x => x.Drive_File_ID === 'FN1').length === 1, r2.json);
  // the failed photo itself arrives after all (the vendor tapped Retry)
  const late = await call('POST', '/upload/issue', VEN1, ISS({ client_row_id: 'late-1', file_name: 'late.jpg' }));
  const la = await call('POST', '/upload/attach', VEN1, ATT({ client_row_id: 'late-1', file_id: 'FL1', file_name: 'late.jpg' }));
  const lr = issues().find(i => i.ID === late.json.issue.id);
  t('replace: the same photo uploading after all closes its own warning (auto_closed)', la.status === 200 && lr.Status === 'auto_closed' && lr.Resolution_Reason === 'The photo uploaded after all', lr);
  const n0 = store.calls.length;
  const plain = await call('POST', '/upload/attach', VEN1, ATT({ client_row_id: 'plain-1', file_id: 'FP1', file_name: 'plain.jpg' }));
  t('replace: a normal attach (no warning, no replacement named) does not read Upload_Issues at all', plain.status === 200 && plain.json.status === 'done' && !store.calls.slice(n0).some(c => /Upload_Issues/.test(c)), store.calls.slice(n0).filter(c => /Upload_Issues/.test(c)));
  await call('POST', '/upload/issue-resolve', ADMIN_VAL, { issue_id: theirs.json.issue.id, reason: 'Wrong photo' });
}

// ── 5. void / un-void ──
{
  const a = await call('POST', '/upload/issue', VEN1, ISS({ client_row_id: 'vd-1', file_name: 'void.jpg' }));
  const id = a.json.issue.id, evBefore = events().length;
  const v = await call('POST', '/wo/void', ADMIN_VAL, { wo_id: 'WO-1', reason: 'Duplicate', detail: 'test' });
  t('void: the void itself still works', v.status === 200 && v.json.success === true, v);
  const row = () => issues().find(i => i.ID === id);
  t('void: the open warning closed itself (auto_closed, work order voided or cancelled)', row().Status === 'auto_closed' && row().Resolution_Reason === 'Work order voided or cancelled', row());
  t('void: it is off both lists', (await call('POST', '/upload/issues', ADMIN_VAL, {})).json.count === 0 && (await call('POST', '/upload/issues', VEN1, {})).json.count === 0);
  const nv = await call('POST', '/upload/issue', VEN1, ISS({ client_row_id: 'vd-2', file_name: 'void2.jpg' }));
  t('void: a warning opened on an already-voided job starts closed and files no ledger event', nv.status === 200 && nv.json.issue.status === 'auto_closed' && events().length === evBefore, { nv: nv.json, ev: events().length, evBefore });
  const uv = await call('POST', '/wo/unvoid', ADMIN_VAL, { wo_id: 'WO-1' });
  t('void: un-void works and reopens the warnings that closed because of the void', uv.status === 200 && row().Status === 'open' && row().Resolution_Reason === '' && (await call('POST', '/upload/issues', ADMIN_VAL, {})).json.count === 2, { uv, row: row() });
  t('void: reopening files one new P2 ledger event per reopened warning', events().length === evBefore + 2, events().length);
  await call('POST', '/upload/issue-resolve', ADMIN_VAL, { issue_id: id, reason: 'Wrong photo' });
  await call('POST', '/upload/issue-resolve', ADMIN_VAL, { issue_id: nv.json.issue.id, reason: 'Wrong photo' });
}

// ── 6. the scheduler job upload_intent_watch (by hand through POST /upload/watch, admin only) ──
{
  const hAgo = (h) => new Date(Date.now() - h * 3600000).toISOString();
  const IH = rowsOf('Upload_Intents')[0] ? Object.keys(rowsOf('Upload_Intents')[0]) : [];
  const add = (o) => { const rows = store.tabs.get('Upload_Intents'), h = rows[0]; const n = rows.length; rows.push(h.map(k => k === 'ID' ? 'W' + n : (o[k] ?? ''))); return 'W' + n; };
  const base = (o) => Object.assign({ Record_Type: 'wo', Record_ID: 'WO-1', File_Type: 'before', Uploader_Role: 'vendor', Uploader_ID: 'V1', Status: 'pending' }, o);
  add(base({ Client_Row_ID: 'w-old', File_Name: 'wold.jpg', Created_At: hAgo(7) }));
  add(base({ Client_Row_ID: 'w-new', File_Name: 'wnew.jpg', Created_At: hAgo(2) }));
  add(base({ Client_Row_ID: 'w-done', File_Name: 'wdone.jpg', Created_At: hAgo(10), Status: 'done' }));
  add({ Client_Row_ID: 'w-draft-old', Record_Type: 'trash_visit', Draft_ID: 'D1', File_Name: 'd.jpg', File_Type: 'photo', Uploader_Role: 'admin', Uploader_ID: 'admin', Status: 'pending', Created_At: hAgo(25) });
  add({ Client_Row_ID: 'w-draft-new', Record_Type: 'trash_visit', Draft_ID: 'D2', File_Name: 'd2.jpg', File_Type: 'photo', Uploader_Role: 'admin', Uploader_ID: 'admin', Status: 'pending', Created_At: hAgo(3) });
  add({ Client_Row_ID: 'draft:D9', Record_Type: 'trash_visit', Record_ID: 'TV9', Draft_ID: 'D9', Status: 'bound', Created_At: hAgo(40) });
  const before = issues().length, evBefore = events().length;
  const w1 = await call('POST', '/upload/watch', ADMIN_VAL, {});
  const mine = issues().filter(i => i.File_Name === 'wold.jpg');
  t('watch: a pending intent older than 6 hours opens exactly one warning, with the never-finished text', w1.status === 200 && w1.json.opened === 1 && mine.length === 1 && /Never finished uploading from the phone/.test(mine[0].Error) && mine[0].Status === 'open' && mine[0].Uploader_ID === 'V1', { w1: w1.json, mine });
  t('watch: nothing for a 2-hour-old pending, a done intent, a young draft or a binding marker', issues().length === before + 1, issues().map(i => i.File_Name));
  t('watch: the old unsaved trash draft was dropped (status only), the young one was not', intents().find(i => i.Client_Row_ID === 'w-draft-old').Status === 'draft_expired' && intents().find(i => i.Client_Row_ID === 'w-draft-new').Status === 'pending' && w1.json.expired_drafts === 1, intents().map(i => [i.Client_Row_ID, i.Status]));
  t('watch: a draft that is dropped opens no warning', !issues().some(i => i.File_Name === 'd.jpg'));
  t('watch: one P2 ledger event for the new warning', events().length === evBefore + 1 && events()[events().length - 1].Ref === 'UI-' + mine[0].ID, events().length);
  const w2 = await call('POST', '/upload/watch', ADMIN_VAL, {});
  t('watch: running again opens nothing more (only once per intent)', w2.json.opened === 0 && issues().filter(i => i.File_Name === 'wold.jpg').length === 1 && w2.json.expired_drafts === 0, w2.json);
  // cancelled / reinstated work orders
  setCell('Work_Orders', 'ID', 'WO-1', 'Status', 'Cancelled');
  const w3 = await call('POST', '/upload/watch', ADMIN_VAL, {});
  t('watch: a cancelled work order closes its open warnings', w3.json.closed >= 1 && issues().filter(i => i.Record_ID === 'WO-1' && i.Status === 'open').length === 0 && issues().find(i => i.File_Name === 'wold.jpg').Status === 'auto_closed', { w3: w3.json });
  t('watch: ...and they are off the admin list while it is cancelled', (await call('POST', '/upload/issues', ADMIN_VAL, {})).json.count === 0);
  setCell('Work_Orders', 'ID', 'WO-1', 'Status', 'Assigned');
  const w4 = await call('POST', '/upload/watch', ADMIN_VAL, {});
  t('watch: reinstating it reopens them', w4.json.reopened >= 1 && issues().find(i => i.File_Name === 'wold.jpg').Status === 'open', { w4: w4.json });
  const v = await call('POST', '/upload/watch', VEN1, {});
  t('watch: a vendor session may not run it', v.status === 403 || v.status === 401, v.status);
  t('watch: still no text, email or QuickBooks call, no SMS_Logs row', twilioCalls().length === 0 && SMSN() === 0, { out: twilioCalls(), sms: SMSN() });
  const faulty = store.failWhen;
  store.failWhen = (m, p) => m === 'GET' && /Upload_Intents/.test(p);
  const w5 = await call('POST', '/upload/watch', ADMIN_VAL, {});
  store.failWhen = faulty;
  t('watch: when the sheet read fails the call fails loudly (not an empty "ok")', w5.status >= 400, w5);
}

// ── 7. wiring: routes, role lists, scheduler registry, no text/QB code in the Phase 2 block ──
{
  const a = wsrc.indexOf('BACKGROUND PHOTO UPLOADS, PHASE 2'), b = wsrc.indexOf('// One-time backfill: share every existing job-media');
  const code = wsrc.slice(a, b).split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n');
  t('wiring: the Phase 2 block exists and has no text / email / QuickBooks / Twilio call in its code', a > 0 && b > a && !/sendSMS|sendSms|smsSend|twilio|Twilio|gmail|Gmail|qbo|QBO|quickbooks|QuickBooks|\bsendEmail/.test(code), code.match(/sendSMS|sendSms|smsSend|twilio|Twilio|gmail|Gmail|qbo|QBO|quickbooks|QuickBooks|\bsendEmail/g));
  const pub = wsrc.slice(wsrc.indexOf('const PUBLIC_PATHS = ['), wsrc.indexOf(']', wsrc.indexOf('const PUBLIC_PATHS = [')));
  t('wiring: the new routes are not public', !/upload\/issue|upload\/watch/.test(pub));
  const rs = (r) => { const i = wsrc.indexOf("\n  " + r + ": ["); return wsrc.slice(i, wsrc.indexOf('],', i)); };
  t('wiring: vendors may call the three issue routes; tenants and owners may not; nobody but admin may call /upload/watch', ['/upload/issue', '/upload/issue-resolve', '/upload/issues'].every(p => rs('vendor').includes("'" + p + "'")) && !/upload\/issue/.test(rs('tenant')) && !/upload\/issue/.test(rs('owner')) && !/upload\/watch/.test(rs('vendor') + rs('tenant') + rs('owner')));
  t('wiring: helper vendors may use the issue routes with their photo writes', /HELPER_WRITE_PATHS = \[[^\]]*'\/upload\/issue', '\/upload\/issue-resolve', '\/upload\/issues'/.test(wsrc));
  t('wiring: upload_intent_watch is a SCHED_JOBS entry (interval) and has its HubScheduler.gs JOBS row', /\{ name: 'upload_intent_watch',\s+kind: 'interval'/.test(wsrc) && /\{ name: 'upload_intent_watch',\s+run: 'hub'/.test(fs.readFileSync(root + 'apps-script/hub-scheduler/HubScheduler.gs', 'utf8')));
  t('wiring: its failures are P2 in the severity table and its job has a plain-English description', /\[\/\^upload_issue\/, 'P2'\]/.test(wsrc) && /upload_intent_watch: 'opens a warning/.test(wsrc));
  t('wiring: Upload_Issues is a NEW tab created by name, columns added with ensureColumns, never ensureTab', /UPLOAD_ISSUE_TAB\) \) await sheetsRequest|titles\.includes\(UPLOAD_ISSUE_TAB\)\) await sheetsRequest/.test(wsrc) && /ensureColumns\(env, UPLOAD_ISSUE_TAB, UPLOAD_ISSUE_HEADERS\)/.test(wsrc) && !/ensureTab\(env, UPLOAD_ISSUE_TAB/.test(wsrc));
  t('wiring: the headers are exactly the ones in the brief', JSON.stringify(rowsOf('Upload_Issues').length ? Object.keys(rowsOf('Upload_Issues')[0]) : []) === JSON.stringify(['ID', 'Intent_ID', 'Record_Type', 'Record_ID', 'Record_Label', 'File_Name', 'File_Type', 'Uploader_Role', 'Uploader_ID', 'Error', 'Opened_At', 'Status', 'Resolution_Reason', 'Resolved_By', 'Resolved_At', 'Replacement_Intent_ID']));
}

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
