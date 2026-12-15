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
const V1 = mint('vendor', 'V1'), ADMIN = null;
const rowsOf = (name) => { const all = store.tabs.get(name); const h = all[0]; return all.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const addB = (over) => Object.assign({ WO_ID: 'WO-1', Vendor_ID: 'V1', Vendor_Name: 'Vee One', Bill_Type: 'hourly', invoice_v2: true, Invoice_Description: 'Replaced the faucet and checked for leaks', time_entry_ids: ['T1', 'T2'], receipt_ids: ['R1', 'R2'] }, over || {});

let r = await call('POST', '/vendor-bill/add', V1, Object.assign(addB(), { invoice_v2: undefined }));
t('stale page (no invoice_v2) is refused with 422 + Spanish', r.status === 422 && r.json.code === 'stale_page' && r.json.error_es, r.json);
r = await call('POST', '/vendor-bill/add', V1, addB({ time_entry_ids: ['T1'], Total: '999' }));
t('a page total that disagrees is refused', r.status === 422 && r.json.code === 'total_changed', r.json);
r = await call('POST', '/vendor-bill/add', V1, addB({ Invoice_Description: 'x' }));
t('missing description is refused with a list + error_es', r.status === 422 && r.json.missing.some(m => m.key === 'desc') && r.json.error_es, r.json);
r = await call('POST', '/vendor-bill/add', V1, addB());
t('hourly invoice saves', r.status === 200 && r.json.success && r.json.status === 'submitted', r.json);
const bill = rowsOf('Vendor_Bills')[0];
t('total = 2.5h x 50 + own-money receipt 20', bill && bill.Total === '145.00' && bill.Receipt_IDs === 'R1', bill);
t('hours are linked to the bill', rowsOf('Time_Entries').every(e => e.Bill_ID === bill.ID));
r = await call('POST', '/vendor-bill/add', V1, addB());
t('double tap returns the same bill, no second row', r.status === 200 && r.json.duplicate === true && rowsOf('Vendor_Bills').length === 1, r.json);
r = await call('GET', '/time-entries?wo_id=WO-1&vendor_id=V1', V1);
t('time list shows the bill', Array.isArray(r.json) && r.json.every(e => e.Billed_Bill_ID === bill.ID), r.json);
r = await call('POST', '/vendor-bill/replace', V1, Object.assign(addB({ time_entry_ids: ['T1'], receipt_ids: [] }), { bill_id: bill.ID }));
const afterRep = rowsOf('Vendor_Bills');
t('replace edits the same row (no second bill)', r.status === 200 && r.json.replaced && afterRep.length === 1 && afterRep[0].Total === '50.00', r.json);
t('replace releases the dropped hour', rowsOf('Time_Entries').find(e => e.ID === 'T2').Bill_ID === '' && rowsOf('Time_Entries').find(e => e.ID === 'T1').Bill_ID === bill.ID);

// flat job
const flatB = (over) => Object.assign({ WO_ID: 'WO-2', Vendor_ID: 'V1', Vendor_Name: 'Vee One', Bill_Type: 'flat', invoice_v2: true, Flat_Rate: '300', Invoice_Description: 'Did both items listed', estimate_items: [{ done: true }, { done: true }] }, over || {});
r = await call('POST', '/vendor-bill/add', V1, flatB({ estimate_items: [{ done: true }, { done: false }] }));
t('flat with an unticked item is refused', r.status === 422 && r.json.missing.some(m => m.key === 'est_item'), r.json);
r = await call('POST', '/vendor-bill/add', V1, flatB({ Flat_Rate: '350' }));
t('raise without a reason is refused', r.status === 422 && r.json.missing.some(m => m.key === 'reason'), r.json);
r = await call('POST', '/vendor-bill/add', V1, flatB({ Flat_Rate: '350', increase_reason: 'rotted board behind the wall' }));
t('raise with a reason waits on Brett', r.status === 200 && r.json.status === 'waiting_review', r.json);
const wb = rowsOf('Vendor_Bills').find(b => b.WO_ID === 'WO-2');
r = await call('POST', '/vendor-bill/review', V1, { bill_id: wb.ID, decision: 'approve' });
t('a vendor cannot review (admin only)', r.status === 401 || r.status === 403, r);
r = await call('POST', '/vendor-bill/review', SECRET, { bill_id: wb.ID, decision: 'decline' });
t('decline needs a note', r.status === 400, r.json);
r = await call('POST', '/vendor-bill/review', SECRET, { bill_id: wb.ID, decision: 'decline', note: 'Please keep to 300' });
t('decline saves the note', r.status === 200 && rowsOf('Vendor_Bills').find(b => b.ID === wb.ID).Status === 'declined', r.json);
r = await call('POST', '/vendor-bill/review', SECRET, { bill_id: wb.ID, decision: 'decline', note: 'Please keep to 300' });
t('second decline is a no-op', r.status === 200 && r.json.unchanged === true && r.json.sms_sent === false, r.json);
r = await call('POST', '/invoice-review/approve', SECRET, { bill_id: wb.ID, customer_total: '500', wo_id: 'WO-2' });
t('money-out: a declined bill cannot be approved', r.status === 409 && r.json.code === 'bill_not_approvable', r.json);
r = await call('POST', '/vendor-bill/withdraw', V1, { bill_id: wb.ID, WO_ID: 'WO-2', Vendor_ID: 'V1' });
t('withdraw voids a declined bill', r.status === 200 && rowsOf('Vendor_Bills').find(b => b.ID === wb.ID).Active === 'FALSE', r.json);
r = await call('POST', '/vendor-bill/add', V1, flatB());
t('flat at the estimate sends', r.status === 200 && r.json.status === 'submitted', r.json);
r = await call('POST', '/vendor-bill/add', V1, flatB());
t('flat double tap returns the first bill (no second payable bill)', r.status === 200 && r.json.duplicate === true && rowsOf('Vendor_Bills').filter(b => b.WO_ID === 'WO-2' && b.Active !== 'FALSE').length === 1, r.json);
const flatBill = rowsOf('Vendor_Bills').find(b => b.WO_ID === 'WO-2' && b.Active !== 'FALSE');
r = await call('POST', '/vendor-bill/replace', V1, Object.assign(flatB({ Flat_Rate: '250' }), { bill_id: flatBill.ID }));
t('lowering a flat amount edits in place', r.status === 200 && rowsOf('Vendor_Bills').find(b => b.ID === flatBill.ID).Total === '250.00', r.json);
// Dec 15 2026 (validator): one live v2 invoice per vendor per job; a second NEW one is refused (edit the one you have)
r = await call('POST', '/vendor-bill/add', V1, flatB({ Flat_Rate: '280' }));
t('a second new flat invoice on the same job is refused 409 with Spanish', r.status === 409 && r.json.code === 'v2_bill_exists' && r.json.bill_id === flatBill.ID && /edit/i.test(r.json.error) && /edítela/.test(r.json.error_es || ''), r.json);
t('still one live invoice on WO-2', rowsOf('Vendor_Bills').filter(b => b.WO_ID === 'WO-2' && b.Active !== 'FALSE').length === 1);
r = await call('POST', '/vendor-bill/add', SECRET, flatB({ WO_ID: 'WO-404' }));   // the hub path (a vendor is stopped earlier by the WO scope check)
t('WO not found answers in Spanish too', r.status === 404 && r.json.code === 'wo_not_found' && r.json.error_es, r.json);
{ const was = store.cfg().vendor_invoice_v2; store.setCfg('vendor_invoice_v2', was + ',V404');
r = await call('POST', '/vendor-bill/add', SECRET, flatB({ Vendor_ID: 'V404' }));
store.setCfg('vendor_invoice_v2', was); }
t('Vendor not found answers in Spanish too', r.status === 404 && r.json.code === 'vendor_not_found' && r.json.error_es, r.json);
// a failed bills read is an error, never an empty list that reads as "no invoice yet"
store.failWhen = (m, p) => m === 'GET' && /Vendor_Bills/.test(p);
r = await call('GET', '/vendor-bills?wo_id=WO-2', SECRET);
store.failWhen = null;
t('a failed /vendor-bills read is a 500 with error + error_es, not []', r.status === 500 && !Array.isArray(r.json) && r.json.code === 'vendor_bills_unreadable' && r.json.error_es, r);
r = await call('GET', '/vendor-bills?wo_id=WO-2', SECRET);
t('the next read works again', r.status === 200 && Array.isArray(r.json) && r.json.length >= 1, r.json);
r = await call('POST', '/time-entry/add', V1, { wo_id: 'WO-1', entered_by: 'Vee One', entered_by_id: 'V1', role: 'vendor', start_datetime: '2026-11-22T14:00:00Z', duration_minutes_raw: 60, invoice_description: 'Checked the valve', billable: 'TRUE', hourly_rate: 900 });
t('a v2 vendor cannot set their own pay rate', r.status === 200 && Number(r.json.hourly_rate) === 50, r.json);
r = await call('POST', '/time-entry/add', V1, { wo_id: 'WO-1', entered_by: 'Vee One', entered_by_id: 'V1', role: 'vendor', duration_minutes_raw: 30, date: '2026-12-10', invoice_description: 'TEST quick visit on an earlier day', billable: 'TRUE' });
{ const te = rowsOf('Time_Entries').find(e => e.Invoice_Description === 'TEST quick visit on an earlier day');
  t('a quick-duration visit keeps the day the vendor picked (Work_Date)', r.status === 200 && te && te.Work_Date === '2026-12-10' && te.Start_DateTime === '', te); }
// receipt cap
r = await call('POST', '/receipt/add', V1, { wo_id: 'WO-1', amount: 30, receipt_total: 20, description: 'x', store: 'HD', date: '2026-11-16', added_by: 'Vee One', added_by_id: 'V1', role: 'vendor', payment_source: 'company_card' });
t('charge over the receipt total is refused with Spanish', r.status === 422 && r.json.error_es, r.json);
// non-v2 vendor unchanged
store.setCfg('vendor_invoice_v2', 'V9');
r = await call('POST', '/vendor-bill/add', V1, { WO_ID: 'WO-1', Vendor_ID: 'V1', Vendor_Name: 'Vee One', Bill_Type: 'flat', Flat_Rate: '10', Total: '10.00', Receipts_JSON: '[]', Receipts_Total: '0.00', Status: 'submitted' });
t('a vendor not in the switch still goes the old way', r.status === 200 && r.json.success && !r.json.status, r.json);
// staging token: may switch v2 on only for TEST- vendors (Dec 15 2026 staging run)
{ const envS = Object.assign({}, env, { STAGING: '1', HUB_TEST_TOKEN: 'staging-test-token-0123456789' });
  const vrows = store.tabs.get('Vendors'); const vh = vrows[0]; const tv = vh.map(h => h === 'ID' ? 'TV7' : h === 'Name' ? 'TEST-VENDOR-007' : ''); vrows.push(tv);
  const post = async (body) => { skew += 10000; const res = await worker.fetch(new Request(BASE + '/config/set', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Auth-Token': 'staging-test-token-0123456789' }, body: JSON.stringify(body) }), envS, { waitUntil() {} }); return res.status; };
  t('staging token: v2 switch refused for a real vendor', (await post({ key: 'vendor_invoice_v2', value: 'V1' })) === 403);
  t('staging token: v2 switch refused when a real vendor rides along', (await post({ key: 'vendor_invoice_v2', value: 'TV7,V1' })) === 403);
  t('staging token: v2 switch allowed for TEST- vendors only', (await post({ key: 'vendor_invoice_v2', value: 'TV7' })) === 200 && store.cfg().vendor_invoice_v2 === 'TV7');
  // production: the same token, a TEST- vendor list, but no staging env and a production host -> never reaches the Config write
  const envP = Object.assign({}, env, { HUB_TEST_TOKEN: 'staging-test-token-0123456789' }); delete envP.STAGING;
  skew += 10000;
  const resP = await worker.fetch(new Request(BASE + '/config/set', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Auth-Token': 'staging-test-token-0123456789' }, body: JSON.stringify({ key: 'vendor_invoice_v2', value: 'TV7,V1' }) }), envP, { waitUntil() {} });
  t('production: HUB_TEST_TOKEN cannot set vendor_invoice_v2 (401, Config unchanged)', resP.status === 401 && store.cfg().vendor_invoice_v2 === 'TV7', resP.status);
  store.setCfg('vendor_invoice_v2', 'V9'); }
console.log(`vendor-invoice-v2-e2e: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
