// Background photo uploads, Phase 1 SERVER (Dec 2 2026): POST /upload/intent and POST /upload/attach, plus draft binding in /trash/log-visit.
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
let skew = 0; const _realNow = Date.now.bind(Date); Date.now = () => _realNow() + skew;   // defeat the 6s tab cache between calls
const call = async (method, path, token, body) => {
  skew += 10000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { 'X-Auth-Token': token } : {}), body: body === undefined ? undefined : JSON.stringify(body) }), env, { waitUntil() {} });
  let j = null, text = ''; try { text = await res.clone().text(); j = JSON.parse(text); } catch (_) {}
  return { status: res.status, json: j, text };
};
const b64u = (buf) => Buffer.from(buf).toString('base64url');
const mint = (role, id) => { const now = Math.floor(Date.now() / 1000); const body = b64u(JSON.stringify({ role, id, iat: now, exp: now + 3600 })); return body + '.' + crypto.createHmac('sha256', SECRET).update(body).digest('base64url'); };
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

const teleRows = (job) => { const all = store.tabs.get('Ops_Telemetry') || [[]]; const h = all[0]; return all.slice(1).filter(r => r[h.indexOf('Job_Type')] === job).map(r => Object.fromEntries(h.map((k, i) => [k, r[i]]))); };
const snap = (names) => JSON.stringify(names.map(n => store.tabs.get(n)));
const DATA = ['Work_Orders', 'Estimates', 'Vendor_Bills', 'Receipts', 'Time_Entries', 'Attachments', 'WO_Audit'];
const rowsOf = (name) => { const all = store.tabs.get(name) || [[]]; const h = all[0]; return all.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const woRow = (id) => rowsOf('Work_Orders').find(w => w.ID === id);
const VEN1 = mint('vendor', 'V1');
const EST = (wo, extra) => Object.assign({ wo_id: wo, line_items: [{ desc: 'TEST labor', amount: 120 }], change_reason: 'TEST', created_by: 'Vee One', lang: 'en' }, extra || {});
const isDenied = (r) => r.status === 403 && r.json && r.json.code === 'vendor_write_scope_denied';

// The body each vendor write route gets from vendor.html, for a given work order.
const BODIES = {
  '/estimate': (wo) => EST(wo),
  '/status': (wo) => ({ wo_id: wo, status: 'Accepted', notes: '', updated_by: 'Vee One', updated_by_role: 'vendor', lang: 'en' }),
  '/wo/checklist': (wo) => ({ wo_id: wo, checklist: [{ text: 'TEST item', done: true }], updated_by: 'Vee One', updated_by_role: 'vendor' }),
  '/schedule': (wo) => ({ wo_id: wo, date: '2026-12-01', window: '8am-12pm', notify_tenant: false, updated_by: 'Vee One', updated_by_role: 'vendor' }),
  '/wo/en-route': (wo) => ({ wo_id: wo, dry_run: true, updated_by: 'Vee One', updated_by_role: 'vendor' }),
  '/time-entry/add': (wo) => ({ wo_id: wo, entered_by: 'Vee One', entered_by_id: 'V1', role: 'vendor', entry_type: 'Labor', duration_minutes_raw: '45', notes: 'TEST', billable: 'TRUE', hourly_rate: '50' }),
  '/receipt/add': (wo) => ({ wo_id: wo, amount: 12.5, description: 'TEST part', store: 'TEST store', date: '2026-11-16', added_by: 'Vee One', added_by_id: 'V1', role: 'vendor', payment_source: 'company_card' }),
  '/vendor-bill/add': (wo) => ({ WO_ID: wo, Vendor_ID: 'V1', Vendor_Name: 'Vee One', Bill_Type: 'flat', Hours: '0', Rate: '0', Labor_Total: '0.00', Receipts_JSON: '[]', Receipts_Total: '0.00', Flat_Rate: '200.00', Total: '200.00', Status: 'submitted', Created_Date: '2026-11-16', Notes: 'TEST', Active: 'TRUE', lang: 'en' }),
  '/wo/after-photo-skip': (wo) => ({ wo_id: wo, skip: true, reason: 'Phone or camera problem', updated_by: 'Vee One', updated_by_role: 'vendor' }),
  '/create-upload-session': (wo) => ({ wo_id: wo, property: '1 Main', file_name: 'TEST.jpg', file_type: 'before', mime_type: 'image/jpeg' }),
  '/log-attachment': (wo) => ({ wo_id: wo, file_id: 'F-TEST', file_url: 'https://d/F-TEST', file_name: 'TEST.jpg', file_type: 'before', mime_type: 'image/jpeg' }),
  '/vendor-bill/reconcile-receipts': (wo) => ({ wo_id: wo, image_b64: 'AAAA', mime: 'image/jpeg' }),
};
const REQUIRED = ['/estimate', '/status', '/wo/checklist', '/schedule', '/wo/en-route', '/time-entry/add', '/receipt/add', '/vendor-bill/add', '/wo/after-photo-skip'];
const OPTIONAL = ['/create-upload-session', '/log-attachment', '/vendor-bill/reconcile-receipts'];
const upload = async (token, woId) => {
  skew += 10000;
  const fd = new FormData(); fd.append('file', new Blob(['x'], { type: 'image/jpeg' }), 'TEST.jpg'); if (woId !== null) fd.append('wo_id', woId);
  const res = await worker.fetch(new Request(BASE + '/upload-photo', { method: 'POST', headers: { 'X-Auth-Token': token }, body: fd }), env, { waitUntil() {} });
  let j = null; try { j = await res.clone().json(); } catch (_) {}
  return { status: res.status, json: j };
};


// ───────────────────────── fixtures for this test ─────────────────────────
const TPH = ['ID','Label','QBO_Customer_ID','Customer_Name','QBO_Item_ID','Item_Name','Flat_Rate','Visits_Per_Week','Nudge_Day','Grace_Days','Active','Created_Date'];
tab('Trash_Properties', TPH, [{ ID: 'TP1', Label: '12 Main St', Flat_Rate: '40', Visits_Per_Week: '2', Active: 'TRUE' }]);
const VEN2 = mint('vendor', 'V2'), TEN = mint('tenant', 'T1'), OWN = mint('owner', 'O1');
const shares = () => outbound.filter(o => /\/permissions\?/.test(o));
const attRows = () => rowsOf('Attachments').filter(a => a.Active !== 'FALSE');
const intents = () => rowsOf('Upload_Intents');
const visit = (id) => rowsOf('Trash_Visits').find(v => v.ID === id);
const ids = (v) => String(v.Photo_File_IDs || '').split(',').filter(Boolean);
const INT = (o) => Object.assign({ client_row_id: 'c1', record_type: 'wo', record_id: 'WO-1', wo_id: 'WO-1', file_name: 'a.jpg', file_type: 'before', size: 1234, mime_type: 'image/jpeg' }, o || {});
const ATT = (o) => Object.assign(INT(), { file_id: 'F1', file_url: 'https://d/F1', drive_name: 'WO-1_before_a.jpg', wo_folder_id: 'FOLD1', wo_folder_url: 'https://d/folder1' }, o || {});

// ── 1. intent: created once, idempotent on client_row_id ──
{
  const a = await call('POST', '/upload/intent', SECRET, INT());
  t('intent: admin creates one (200, ok, intent id, pending)', a.status === 200 && a.json.ok === true && a.json.intent_id && a.json.status === 'pending' && a.json.already === false, a);
  const b = await call('POST', '/upload/intent', SECRET, INT());
  t('intent: the same client_row_id again returns the same intent and adds nothing', b.status === 200 && b.json.already === true && b.json.intent_id === a.json.intent_id && intents().length === 1, { b, n: intents().length });
  const it = intents()[0];
  t('intent: row has the columns the brief names', it.Client_Row_ID === 'c1' && it.Record_Type === 'wo' && it.Record_ID === 'WO-1' && it.File_Name === 'a.jpg' && it.File_Type === 'before' && it.Size === '1234' && it.Uploader_Role === 'admin' && it.Status === 'pending' && !!it.Created_At, it);
  const bad = await call('POST', '/upload/intent', SECRET, INT({ client_row_id: '' }));
  t('intent: client_row_id required -> 400', bad.status === 400, bad);
  for (const ft of ['bill', 'invoice', 'tax_id_doc', 'nonsense']) { const r = await call('POST', '/upload/intent', SECRET, INT({ client_row_id: 'bad-' + ft, file_type: ft })); t('intent: file_type ' + ft + ' is refused (400)', r.status === 400, r); }
  const nf = await call('POST', '/upload/intent', SECRET, INT({ client_row_id: 'nf', record_id: 'WO-NOPE' }));
  t('intent: an unknown work order is a 404, not a silent row', nf.status === 404, nf);
  t('intent: nothing was written for the refusals', intents().length === 1);
}

// ── 2. attach: idempotent on client_row_id AND on the Drive file id (brief section 6 item 4) ──
{
  const a1 = await call('POST', '/upload/attach', SECRET, ATT());
  t('attach: first attach succeeds, intent done', a1.status === 200 && a1.json.ok === true && a1.json.status === 'done' && a1.json.already === false, a1);
  t('attach: exactly one Attachments row, with the Drive ids', attRows().length === 1 && attRows()[0].Drive_File_ID === 'F1' && attRows()[0].WO_ID === 'WO-1' && attRows()[0].File_Type === 'before', attRows());
  const a2 = await call('POST', '/upload/attach', SECRET, ATT());
  t('attach: the same client_row_id twice -> already, still ONE attachment, ONE done intent', a2.status === 200 && a2.json.already === true && attRows().length === 1 && intents().filter(i => i.Client_Row_ID === 'c1' && i.Status === 'done').length === 1, { a2, n: attRows().length });
  const a3 = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'c-other' }));
  t('attach: the same Drive file id under a different client_row_id adds no second attachment', a3.status === 200 && attRows().length === 1 && intents().find(i => i.Client_Row_ID === 'c-other').Status === 'done', { a3, n: attRows().length });
  const a4 = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'c-new', file_id: 'F9', file_url: 'https://d/F9' }));
  t('attach: a different file adds a second attachment', a4.status === 200 && attRows().length === 2, attRows().length);
  t('attach: the WO folder link is recorded like /log-attachment does, and no warning when it landed', a1.json.warnings === undefined && woRow('WO-1').Drive_Folder_URL === 'https://d/folder1', woRow('WO-1').Drive_Folder_URL);
  // intent that never arrived (phone was offline): attach creates it
  const a5 = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'c-noint', file_id: 'F5' }));
  t('attach: with no earlier intent, the intent is created and done', a5.status === 200 && intents().find(i => i.Client_Row_ID === 'c-noint').Status === 'done' && attRows().length === 3, a5);
  // a different record for the same client_row_id is refused
  const mm = await call('POST', '/upload/attach', SECRET, ATT({ record_id: 'WO-3' }));
  t('attach: a record that does not match the intent is a 409 and writes nothing', mm.status === 409 && attRows().length === 3, mm);
}

// ── 3. attach fails halfway, the retry finishes it with no duplicate (brief item 14, server half) ──
{
  const keep = store.failWhen;
  let injected = 0;
  store.failWhen = (method, path) => { if (injected < 1 && method === 'POST' && /^\/values\/Attachments:append/.test(path)) { injected++; return true; } return false; };
  const bad = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'c-half', file_id: 'F-HALF' }));
  store.failWhen = keep;
  const it = intents().find(i => i.Client_Row_ID === 'c-half');
  t('half-failed attach: a 5xx comes back (not a quiet success) and a FAILED telemetry row exists', bad.status >= 500 && it && it.Status === 'pending' && teleRows('upload_route_failed').length >= 1, { bad: bad.status, it });
  t('half-failed attach: the Drive file id was already claimed on the intent', it.File_ID === 'F-HALF', it);
  const before = attRows().length;
  const ok = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'c-half', file_id: 'F-OTHER-RETRY' }));
  t('retry finishes it: done, the CLAIMED file is attached (not the retry\'s), exactly one new attachment', ok.status === 200 && ok.json.status === 'done' && attRows().length === before + 1 && attRows().some(a => a.Drive_File_ID === 'F-HALF') && !attRows().some(a => a.Drive_File_ID === 'F-OTHER-RETRY'), { ok, rows: attRows().map(a => a.Drive_File_ID) });
}

// ── 4. NON_SHARE types are never shared (brief: /upload/attach applies NON_SHARE_FILE_TYPES exactly like logAttachment) ──
{
  const NON_SHARE = [...(/const NON_SHARE_FILE_TYPES = \[([^\]]*)\]/.exec(wsrc)[1].matchAll(/'([^']+)'/g))].map(m => m[1]);
  t('worker still lists the private types (receipt, bill, invoice, tax_id_doc)', ['receipt', 'bill', 'invoice', 'tax_id_doc'].every(x => NON_SHARE.includes(x)), NON_SHARE);
  const s0 = shares().length;
  const pub = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'sh-before', file_id: 'F-PUB', file_type: 'before' }));
  t('control: a before photo IS shared anyone-with-link (so this test can see a share)', pub.status === 200 && shares().length === s0 + 1 && /F-PUB/.test(shares()[shares().length - 1]), shares().slice(-2));
  for (const ft of NON_SHARE) {
    const s1 = shares().length, nAtt = attRows().length;
    const r = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'ns-' + ft, file_id: 'F-NS-' + ft, file_type: ft }));
    t(`NON_SHARE ${ft}: never shared (accepted-and-private or refused, never public)`, shares().length === s1 && (r.status === 200 || r.status === 400), { r: r.status });
    if (ft === 'receipt') t('NON_SHARE receipt: is attached, privately', r.status === 200 && attRows().length === nAtt + 1 && attRows().some(a => a.Drive_File_ID === 'F-NS-receipt' && a.File_Type === 'receipt'), r);
    else t(`NON_SHARE ${ft}: is not a queue type in this build (400), nothing written`, r.status === 400 && attRows().length === nAtt, r);
  }
  const rec = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'ns-vendor-receipt', file_id: 'F-VR', file_type: 'receipt', record_id: 'WO-1' }));
  t('receipt through the vendor path is private too', rec.status === 200 && !shares().some(x => /F-VR/.test(x)));
}

// ── 5. vendor scope (brief item 5): own WO yes, someone else's / unassigned / unknown / trash no; tenant + owner no ──
{
  const own = await call('POST', '/upload/intent', VEN1, INT({ client_row_id: 'v-own' }));
  t('vendor: intent on own WO ok, uploader is the session vendor', own.status === 200 && intents().find(i => i.Client_Row_ID === 'v-own').Uploader_ID === 'V1' && intents().find(i => i.Client_Row_ID === 'v-own').Uploader_Role === 'vendor', own);
  const ownAtt = await call('POST', '/upload/attach', VEN1, ATT({ client_row_id: 'v-own', file_id: 'F-V1' }));
  t('vendor: attach on own WO ok', ownAtt.status === 200 && ownAtt.json.status === 'done' && attRows().some(a => a.Drive_File_ID === 'F-V1'), ownAtt);
  for (const woId of ['WO-2', 'WO-3', 'WO-6', 'WO-NOPE']) {
    for (const [p, mk] of [['/upload/intent', INT], ['/upload/attach', ATT]]) {
      const snapA = snap(['Attachments', 'Upload_Intents', 'Work_Orders']), tele = teleRows('vendor_write_scope_denied').length;
      const r = await call('POST', p, VEN1, mk({ client_row_id: 'x-' + woId + p, record_id: woId, wo_id: woId }));
      t(`vendor refused: ${p} on ${woId} -> 403 with the plain reason, nothing written`, r.status === 403 && isDenied(r) && /not assigned to you/.test(r.json.error) && snap(['Attachments', 'Upload_Intents', 'Work_Orders']) === snapA, r);
      t(`vendor refused: ${p} on ${woId} left a FAILED telemetry row`, teleRows('vendor_write_scope_denied').length > tele);
    }
  }
  // same call with NO wo_id key (only record_id): the handler itself must still refuse (the router pre-gate cannot see record_id)
  { const b = INT({ client_row_id: 'x-nowo', record_id: 'WO-2' }); delete b.wo_id; const snapA = snap(['Attachments', 'Upload_Intents']);
    const r = await call('POST', '/upload/attach', VEN1, Object.assign(b, { file_id: 'F-X' }));
    t('vendor refused: only record_id names another vendor\'s WO (no wo_id) -> 403, nothing written', r.status === 403 && snap(['Attachments', 'Upload_Intents']) === snapA, r); }
  // vendor cannot finish another vendor's intent
  const steal = await call('POST', '/upload/attach', VEN2, ATT({ client_row_id: 'v-own', file_id: 'F-STEAL', record_id: 'WO-2', wo_id: 'WO-2' }));
  t('vendor B cannot use vendor A\'s client_row_id', steal.status === 403 || steal.status === 409, steal);
  const tr = await call('POST', '/upload/intent', VEN1, { client_row_id: 'v-trash', record_type: 'trash_visit', draft_id: 'D-V', file_name: 'a.jpg', file_type: 'photo' });
  t('vendor refused: trash_visit uploads are admin only -> 403', tr.status === 403, tr);
  for (const [who, tok] of [['tenant', TEN], ['owner', OWN]]) for (const p of ['/upload/intent', '/upload/attach']) {
    const snapA = snap(['Attachments', 'Upload_Intents']);
    const r = await call('POST', p, tok, ATT({ client_row_id: 'x-' + who }));
    t(`${who} refused on ${p} (the gate answers 401/403) and nothing is written`, (r.status === 401 || r.status === 403) && snap(['Attachments', 'Upload_Intents']) === snapA, r);
  }
  const anon = await call('POST', '/upload/intent', '', INT({ client_row_id: 'anon' }));
  t('no token -> 401', anon.status === 401, anon);
  t('the two routes are in the vendor scope only', /vendor: \[[^\]]*'\/upload\/intent','\/upload\/attach'/.test(wsrc) && !/tenant: \[[^\]]*\/upload\//.test(wsrc) && !/owner:  \[[^\]]*\/upload\//.test(wsrc));
  const resp = JSON.stringify([own.json, ownAtt.json]);
  t('no money fields in a vendor response', !/markup|margin|profit|price|amount|total|cost|billable|rate/i.test(resp), resp);
}

// ── 6. draft binding (brief item 15): 2 files before Save + 1 after, date edited -> all 3 on the saved visit, once each ──
{
  const D = 'draft-aaa';
  const mk = (n, extra) => Object.assign({ client_row_id: 'dr-' + n, record_type: 'trash_visit', draft_id: D, file_name: n + '.jpg', file_type: 'photo', mime_type: 'image/jpeg', size: 10 }, extra || {});
  for (const n of ['1', '2', '3']) { const r = await call('POST', '/upload/intent', SECRET, mk(n)); t('draft intent ' + n + ' created', r.status === 200 && r.json.status === 'pending', r); }
  const u1 = await call('POST', '/upload/attach', SECRET, mk('1', { file_id: 'DF1', file_url: 'https://d/DF1' }));
  const u2 = await call('POST', '/upload/attach', SECRET, mk('2', { file_id: 'DF2', file_url: 'https://d/DF2' }));
  t('draft: files uploaded before Save are stored as uploaded_unbound and attach nothing', u1.json.status === 'uploaded_unbound' && u2.json.status === 'uploaded_unbound' && rowsOf('Trash_Visits').length === 0 && attRows().every(a => !/^DF/.test(a.Drive_File_ID)), { u1: u1.json, u2: u2.json });
  const rep = await call('POST', '/upload/attach', SECRET, mk('1', { file_id: 'DF1' }));
  t('draft: a repeat of an unbound attach changes nothing', rep.status === 200 && rep.json.already === true && intents().filter(i => i.Client_Row_ID === 'dr-1').length === 1, rep);
  // Save, with the date EDITED from the one the sheet opened on
  const save = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-01', draft_id: D });
  const vid = save.json && save.json.visit_id;
  t('draft: /trash/log-visit saves the visit and reports the binding', save.status === 200 && save.json.success === true && vid && save.json.draft && save.json.draft.attached === 2 && save.json.draft.bound === 3 && save.json.draft.errors.length === 0, save);
  t('draft: both uploaded files are on the visit, once each', visit(vid) && ids(visit(vid)).join(',') === 'DF1,DF2', visit(vid));
  t('draft: bound intents are done and point at the visit; the still-uploading one points there too', ['dr-1', 'dr-2'].every(c => { const i = intents().find(x => x.Client_Row_ID === c); return i.Status === 'done' && i.Record_ID === vid; }) && intents().find(x => x.Client_Row_ID === 'dr-3').Record_ID === vid && intents().find(x => x.Client_Row_ID === 'dr-3').Status === 'pending');
  const u3 = await call('POST', '/upload/attach', SECRET, mk('3', { file_id: 'DF3', file_url: 'https://d/DF3' }));
  t('draft: the file that finishes AFTER Save goes straight onto the visit', u3.status === 200 && u3.json.status === 'done' && u3.json.record_id === vid && ids(visit(vid)).join(',') === 'DF1,DF2,DF3', { u3: u3.json, v: visit(vid) });
  await call('POST', '/upload/attach', SECRET, mk('3', { file_id: 'DF3' }));
  const save2 = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-01', draft_id: D });
  t('draft: saving again (same date) binds nothing new and adds no duplicate', save2.status === 200 && save2.json.merged === true && ids(visit(vid)).join(',') === 'DF1,DF2,DF3' && rowsOf('Trash_Visits').length === 1, { save2: save2.json, v: visit(vid) });
  t('draft: nothing was sent as a text and no issue exists (no SMS in Phase 1)', outbound.every(o => !/twilio|sms/i.test(o)) && rowsOf('SMS_Logs').length === 0 && !store.tabs.has('Upload_Issues'));
  // a draft whose sheet was cancelled: attaches nothing, opens nothing
  const C = 'draft-cancelled';
  await call('POST', '/upload/intent', SECRET, { client_row_id: 'cx-1', record_type: 'trash_visit', draft_id: C, file_name: 'c.jpg', file_type: 'photo' });
  const cu = await call('POST', '/upload/attach', SECRET, { client_row_id: 'cx-1', record_type: 'trash_visit', draft_id: C, file_name: 'c.jpg', file_type: 'photo', file_id: 'CF1' });
  t('cancelled draft: the file waits unbound, no visit, no Drive delete', cu.json.status === 'uploaded_unbound' && rowsOf('Trash_Visits').length === 1 && outbound.every(o => !/^DELETE /.test(o)));
  // a draft older than 24 h is ignored at save time
  const old = store.tabs.get('Upload_Intents'); const h = old[0]; const row = old.find(r => r[h.indexOf('Client_Row_ID')] === 'cx-1'); row[h.indexOf('Created_At')] = new Date(Date.now() - 25 * 3600 * 1000).toISOString();
  const save3 = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-02', draft_id: C });
  t('stale draft (25 h): ignored at save, counted, not attached, no error', save3.status === 200 && save3.json.draft.ignored_stale === 1 && save3.json.draft.attached === 0 && !ids(visit(save3.json.visit_id) || {}).includes('CF1'), save3.json);
  // a draft that has a visit by id (record_id): attach goes straight on
  const R = await call('POST', '/upload/attach', SECRET, { client_row_id: 'rid-1', record_type: 'trash_visit', record_id: vid, file_name: 'r.jpg', file_type: 'photo', file_id: 'RF1' });
  t('trash attach by visit id appends once', R.status === 200 && ids(visit(vid)).includes('RF1') && ids(visit(vid)).filter(x => x === 'RF1').length === 1, R);
  const R2 = await call('POST', '/upload/attach', SECRET, { client_row_id: 'rid-2', record_type: 'trash_visit', record_id: vid, file_name: 'r.jpg', file_type: 'photo', file_id: 'RF1' });
  t('trash attach: the same Drive file under another client_row_id is not appended twice', R2.status === 200 && ids(visit(vid)).filter(x => x === 'RF1').length === 1, visit(vid));
  const R3 = await call('POST', '/upload/attach', SECRET, { client_row_id: 'pd-1', record_type: 'trash_visit', property_id: 'TP1', visit_date: '2026-12-01', file_name: 'p.jpg', file_type: 'photo', file_id: 'PF1' });
  t('trash attach by property + date finds the visit', R3.status === 200 && ids(visit(vid)).includes('PF1') && intents().find(i => i.Client_Row_ID === 'pd-1').Record_ID === vid, R3);
  const R4 = await call('POST', '/upload/attach', SECRET, { client_row_id: 'pd-2', record_type: 'trash_visit', property_id: 'TP1', visit_date: '2030-01-01', file_name: 'p.jpg', file_type: 'photo', file_id: 'PF2' });
  t('trash attach for a visit that does not exist is a 404, not a silent drop', R4.status === 404 && teleRows('upload_route_failed').length > 0, R4);
}

// ── 7. legacy /trash/log-visit keeps working unchanged ──
{
  const r1 = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-05', photo_file_ids: ['L1', 'L2'], photo_folder_id: 'PF', photo_folder_url: 'https://d/pf' });
  const v1 = rowsOf('Trash_Visits').find(v => v.Visit_Date === '2026-12-05');
  t('legacy: new visit with photo_file_ids stores them as before, no draft block in the answer', r1.status === 200 && r1.json.success === true && r1.json.merged === false && !r1.json.draft && v1 && v1.Photo_File_IDs === 'L1,L2' && v1.Photo_Folder_ID === 'PF', { r1: r1.json, v1 });
  const r2 = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-05', photo_file_ids: ['L3'] });
  t('legacy: second call merges and appends exactly as before', r2.status === 200 && r2.json.merged === true && rowsOf('Trash_Visits').find(v => v.Visit_Date === '2026-12-05').Photo_File_IDs === 'L1,L2,L3', r2.json);
}

// ── F2 (review round 1): Save reaches the server BEFORE the draft's intent/attach (slow or flaky network). The binding is written down for good. ──
{
  const D = 'draft-late';
  const save = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-09', draft_id: D });
  const vid = save.json && save.json.visit_id;
  t('F2: Save with a draft that has no intents yet still succeeds and says nothing was bound', save.status === 200 && vid && save.json.draft && save.json.draft.bound === 0 && save.json.draft.errors.length === 0, save.json);
  const marker = intents().find(i => i.Client_Row_ID === 'draft:' + D);
  t('F2: the draft -> visit binding is stored (marker row in Upload_Intents, status bound)', marker && marker.Record_Type === 'trash_visit' && marker.Draft_ID === D && marker.Record_ID === vid && marker.Status === 'bound', marker);
  const i1 = await call('POST', '/upload/intent', SECRET, { client_row_id: 'late-1', record_type: 'trash_visit', draft_id: D, file_name: 'l1.jpg', file_type: 'photo' });
  const a1 = await call('POST', '/upload/attach', SECRET, { client_row_id: 'late-1', record_type: 'trash_visit', draft_id: D, file_name: 'l1.jpg', file_type: 'photo', file_id: 'LF1' });
  t('F2: intent + attach AFTER Save: the file goes straight onto the visit (not stuck unbound)', a1.status === 200 && a1.json.status === 'done' && a1.json.record_id === vid && ids(visit(vid)).join(',') === 'LF1', { a1: a1.json, v: visit(vid) });
  const a2 = await call('POST', '/upload/attach', SECRET, { client_row_id: 'late-2', record_type: 'trash_visit', draft_id: D, file_name: 'l2.jpg', file_type: 'photo', file_id: 'LF2' });
  t('F2: an attach whose intent never arrived (created by the attach) also lands on the visit', a2.status === 200 && a2.json.status === 'done' && ids(visit(vid)).join(',') === 'LF1,LF2', { a2: a2.json, v: visit(vid) });
  await call('POST', '/upload/attach', SECRET, { client_row_id: 'late-1', record_type: 'trash_visit', draft_id: D, file_name: 'l1.jpg', file_type: 'photo', file_id: 'LF1' });
  const save2 = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-09', draft_id: D });
  t('F2: each file is on the visit exactly once, saving again adds no second marker', ids(visit(vid)).join(',') === 'LF1,LF2' && intents().filter(i => i.Client_Row_ID === 'draft:' + D).length === 1 && save2.json.merged === true, { v: visit(vid), m: intents().filter(i => i.Client_Row_ID === 'draft:' + D).length });
}

// ── F3 (review round 1): a racing writer wipes our id after our write; the append must notice and retry ──
{
  const vid = (await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-10', photo_file_ids: ['K1'] })) && rowsOf('Trash_Visits').find(v => v.Visit_Date === '2026-12-10').ID;
  const realHandle = store.handle; let armed = 0, raced = 0;
  store.handle = async (method, path, body) => {
    const r = await realHandle(method, path, body);
    if (!raced && method === 'POST' && path === '/values:batchUpdate' && body.data.some(d => /^Trash_Visits!/.test(d.range))) armed = 1;
    else if (armed === 1 && method === 'GET' && /^\/values\/Trash_Visits$/.test(path)) {   // updateRowVerified's own read-back: let it pass, THEN the other writer wins
      armed = 0; raced++;
      const rows = store.tabs.get('Trash_Visits'), h = rows[0], row = rows.find(x => x[h.indexOf('ID')] === vid);
      row[h.indexOf('Photo_File_IDs')] = 'K1,RACER';
    }
    return r;
  };
  const a = await call('POST', '/upload/attach', SECRET, { client_row_id: 'race-1', record_type: 'trash_visit', record_id: vid, file_name: 'r.jpg', file_type: 'photo', file_id: 'RACE-F' });
  store.handle = realHandle;
  t('F3: the racing writer really did overwrite once', raced === 1, raced);
  t('F3: the attach notices its id is gone, retries, and keeps BOTH ids', a.status === 200 && a.json.status === 'done' && ids(visit(vid)).join(',') === 'K1,RACER,RACE-F', { a: a.json, v: visit(vid) });
  t('F3: the retry left a FAILED telemetry row, not silence', teleRows('upload_trash_append_retry').length >= 1);
}

// ── F7 (review round 1): two Upload_Intents rows with one Client_Row_ID (the intent POST timed out on the phone but landed): done marks them all ──
{
  await call('POST', '/upload/intent', SECRET, INT({ client_row_id: 'dup-1', record_id: 'WO-1', wo_id: 'WO-1' }));
  const tabRows = store.tabs.get('Upload_Intents'), h = tabRows[0];
  const copy = tabRows.find(r => r[h.indexOf('Client_Row_ID')] === 'dup-1').slice(); copy[h.indexOf('ID')] = String(Math.max(...tabRows.slice(1).map(r => +r[h.indexOf('ID')] || 0)) + 1); tabRows.push(copy);
  t('F7: setup really has two rows for one client_row_id', intents().filter(i => i.Client_Row_ID === 'dup-1').length === 2);
  const r = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'dup-1', file_id: 'F-DUP' }));
  const rows = intents().filter(i => i.Client_Row_ID === 'dup-1');
  t('F7: after attach EVERY row with that client_row_id is done (none left pending for the watcher)', r.status === 200 && rows.length === 2 && rows.every(x => x.Status === 'done'), rows);
  t('F7: and only one attachment was made', attRows().filter(a => a.Drive_File_ID === 'F-DUP').length === 1);
}

// ── FIX-2 (re-review): a draft already bound to one visit must not be split across a second visit (date edited between two saves) ──
{
  const D = 'draft-split';
  const s1 = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-11', draft_id: D });
  const v1 = s1.json.visit_id;
  await call('POST', '/upload/intent', SECRET, { client_row_id: 'sp-1', record_type: 'trash_visit', draft_id: D, file_name: 's.jpg', file_type: 'photo' });
  const tele0 = teleRows('upload_draft_visit_conflict').length;
  const s2 = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-12', draft_id: D });   // date edited, same draft
  const v2 = s2.json.visit_id;
  t('FIX-2: the second save still saves its visit but SAYS the draft stays with the first visit', s2.status === 200 && s2.json.success === true && v2 && v2 !== v1 && s2.json.draft.errors.length === 1 && /already attached to visit/.test(s2.json.draft.errors[0]) && s2.json.draft.bound === 0, s2.json);
  t('FIX-2: the conflict is in Ops_Telemetry', teleRows('upload_draft_visit_conflict').length === tele0 + 1);
  t('FIX-2: the marker was NOT moved', intents().filter(i => i.Client_Row_ID === 'draft:' + D).length === 1 && intents().find(i => i.Client_Row_ID === 'draft:' + D).Record_ID === v1);
  const a = await call('POST', '/upload/attach', SECRET, { client_row_id: 'sp-1', record_type: 'trash_visit', draft_id: D, file_name: 's.jpg', file_type: 'photo', file_id: 'SPF' });
  t('FIX-2: the draft\'s photo goes to the FIRST visit only (never split across two)', a.status === 200 && ids(visit(v1)).join(',') === 'SPF' && ids(visit(v2)).length === 0, { v1: visit(v1).Photo_File_IDs, v2: visit(v2).Photo_File_IDs });
}

// ── re-review N2: a stale unbound photo is not reported done to the phone ──
{
  const D = 'draft-stale-rebind';
  const sv = await call('POST', '/trash/log-visit', SECRET, { property_id: 'TP1', visit_date: '2026-12-13', draft_id: D });
  const tabRows = store.tabs.get('Upload_Intents'), h = tabRows[0];
  const row = h.map(k => ({ ID: '9001', Client_Row_ID: 'stale-1', Record_Type: 'trash_visit', Draft_ID: D, File_Name: 'o.jpg', File_Type: 'photo', Uploader_Role: 'admin', Uploader_ID: 'admin', Status: 'uploaded_unbound', File_ID: 'STF', Created_At: new Date(Date.now() - 25 * 3600 * 1000).toISOString() })[k] ?? '');
  tabRows.push(row);
  const r = await call('POST', '/upload/attach', SECRET, { client_row_id: 'stale-1', record_type: 'trash_visit', draft_id: D, file_name: 'o.jpg', file_type: 'photo', file_id: 'STF' });
  t('N2: a stale unbound photo gets a visible refusal (409), not "done"', r.status === 409 && r.json.ok === false && /older than 24 hours/.test(r.json.error), r);
  t('N2: and it was not attached to the visit', !ids(visit(sv.json.visit_id)).includes('STF'));
}

// ── re-review optional: the F7 duplicate-row write is retried once ──
{
  await call('POST', '/upload/intent', SECRET, INT({ client_row_id: 'dup-2', record_id: 'WO-1', wo_id: 'WO-1' }));
  const tabRows = store.tabs.get('Upload_Intents'), h = tabRows[0];
  const copy = tabRows.find(r => r[h.indexOf('Client_Row_ID')] === 'dup-2').slice(); copy[h.indexOf('ID')] = String(Math.max(...tabRows.slice(1).map(r => +r[h.indexOf('ID')] || 0)) + 1); tabRows.push(copy);
  const dupeRow = tabRows.length;            // 1-based sheet row of the duplicate
  const keep = store.failWhen; let injected = 0;
  store.failWhen = (method, path, body) => method === 'POST' && path === '/values:batchUpdate' && injected < 1 && body.data.some(d => new RegExp('^Upload_Intents![A-Z]+' + dupeRow + '$').test(d.range)) && ++injected;
  const r = await call('POST', '/upload/attach', SECRET, ATT({ client_row_id: 'dup-2', file_id: 'F-DUP2' }));
  store.failWhen = keep;
  t('optional: the duplicate-row write failed once and was retried (both rows done)', injected === 1 && r.status === 200 && intents().filter(i => i.Client_Row_ID === 'dup-2').every(x => x.Status === 'done'), { injected, r: r.status });
}

// ── 7b. the portal money firewall never fired on a vendor /upload/* answer ──
t('money firewall: no portal_money_firewall failure was filed for any /upload/* answer', !JSON.stringify([...(store.tabs.get('Failures') || []), ...(store.tabs.get('Failure_Ledger') || []), ...(store.tabs.get('Ops_Telemetry') || [])]).includes('portal_money_firewall'));

// ── 8. no texts, no QuickBooks, nothing outside Drive sharing across the whole run (brief item 18) ──
t('nothing in this run called an SMS / Twilio / QuickBooks / Gmail endpoint', outbound.every(o => !/twilio|quickbooks|intuit|gmail|sendgrid/i.test(o)), outbound.filter(o => /twilio|quickbooks|intuit|gmail|sendgrid/i.test(o)));
t('no SMS_Logs or Notification rows were created', rowsOf('SMS_Logs').length === 0 && !(store.tabs.get('Notification_Queue') || []).slice(1).length);
t('every failure above left a FAILED Ops_Telemetry row, none was swallowed', teleRows('upload_route_failed').every(r => r.Success === 'FALSE'));

// ── 9. staging token: only a TEST- work order (record-level guard stays) ──
{
  const TOK = 'hub-test-token-xyz';
  env.HUB_TEST_TOKEN = TOK; env.STAGING = '1';
  const WO7 = store.tabs.get('Work_Orders'); const h = WO7[0];
  WO7.push(h.map(k => ({ ID: 'WO-T', Property_ID: 'PT', Vendor_ID: 'V1', Status: 'Assigned' })[k] ?? ''));
  tab('Properties', ['ID', 'Owner_ID', 'Address', 'Active', 'Access_Notes'], [{ ID: 'P1', Owner_ID: 'O1', Address: '1 Main', Active: 'TRUE' }, { ID: 'PT', Owner_ID: 'O1', Address: 'TEST-1', Active: 'TRUE', Access_Notes: 'TEST-prop' }]);
  const okR = await call('POST', '/upload/intent', TOK, INT({ client_row_id: 'tt-1', record_id: 'WO-T', wo_id: 'WO-T' }));
  t('staging token: may queue an upload for a TEST- work order', okR.status === 200 && okR.json.ok === true, okR);
  const noR = await call('POST', '/upload/intent', TOK, INT({ client_row_id: 'tt-2', record_id: 'WO-1', wo_id: 'WO-1' }));
  t('staging token: refused for a real work order', noR.status === 403 && !intents().some(i => i.Client_Row_ID === 'tt-2'), noR);
  const trR = await call('POST', '/upload/intent', TOK, { client_row_id: 'tt-3', record_type: 'trash_visit', draft_id: 'D', file_name: 'a.jpg', file_type: 'photo', wo_id: 'WO-T', record_id: 'x' });
  t('staging token: refused for a trash draft (never a TEST record)', trR.status === 403 && !intents().some(i => i.Client_Row_ID === 'tt-3'), trR);
  const noA = await call('POST', '/upload/attach', TOK, ATT({ client_row_id: 'tt-4', record_id: 'WO-1', wo_id: 'WO-1', file_id: 'F-TT' }));
  t('staging token: attach refused for a real work order, nothing attached', noA.status === 403 && !attRows().some(a => a.Drive_File_ID === 'F-TT'), noA);
}

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
