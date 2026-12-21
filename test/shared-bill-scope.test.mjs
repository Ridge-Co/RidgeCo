// Queue #392 (Dec 2026): the public share-link bill route (POST /wo/shared/bill) accepts ONLY the bill fields wo.html sends.
// Before: Object.assign({}, body.bill) let a vendor with a share link send Entered_By:'hub', which skips the unresolved-checklist gate and the
// max-price gate in addVendorBill (and lets invoiceV2Add treat it as a Hub entry). Now the route copies an allow-list, server-set fields stay
// server-set, and every dropped field name is logged as a P2 note (names only, never values).
// Drives the REAL worker.js default export (router and all) over a fake Google Sheets, with a real signed share token.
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
const HUBKEY = 'hub-test-value-0123456789';
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: privateKey, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: HUBKEY };
let skew = 0; const _realNow = Date.now.bind(Date); Date.now = () => _realNow() + skew;   // defeat the 6s tab cache between calls
const call = async (method, path, token, body) => {
  skew += 10000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: Object.assign({ 'Content-Type': 'application/json' }, token ? { 'X-Auth-Token': token } : {}), body: body === undefined ? undefined : JSON.stringify(body) }), env, { waitUntil() {} });
  let j = null, text = ''; try { text = await res.clone().text(); j = JSON.parse(text); } catch (_) {}
  return { status: res.status, json: j, text };
};
const b64u = (buf) => Buffer.from(buf).toString('base64url');
const mint = (role, id) => { const now = Math.floor(Date.now() / 1000); const body = b64u(JSON.stringify({ role, id, iat: now, exp: now + 3600 })); return body + '.' + crypto.createHmac('sha256', HUBKEY).update(body).digest('base64url'); };
const tab = (name, headers, rows) => store.tabs.set(name, [headers, ...rows.map(r => headers.map(h => r[h] ?? ''))]);

const WOH = ['ID', 'Property_ID', 'Unit_ID', 'Vendor_ID', 'Status', 'Voided', 'Created_Date', 'Trade', 'Description', 'Checklist', 'Max_Price', 'Tenant_Notify_Updates', 'Parent_WO_ID', 'Bid_Group_ID'];
tab('Work_Orders', WOH, [
  { ID: 'WO-OK', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Assigned', Created_Date: '2026-10-01', Trade: 'Plumbing', Description: 'plain job', Tenant_Notify_Updates: 'FALSE' },
  { ID: 'WO-MAX', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Assigned', Created_Date: '2026-10-02', Trade: 'HVAC', Description: 'job with a max price', Max_Price: '100', Tenant_Notify_Updates: 'FALSE' },
  { ID: 'WO-CL', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V1', Status: 'Assigned', Created_Date: '2026-10-03', Trade: 'General', Description: 'job with an open checklist item', Checklist: JSON.stringify([{ t: 'Fix the leak', done: false }]), Tenant_Notify_Updates: 'FALSE' },
  { ID: 'WO-ES', Property_ID: 'P1', Unit_ID: 'U1', Vendor_ID: 'V3', Status: 'Assigned', Created_Date: '2026-10-04', Trade: 'General', Description: 'Spanish vendor job', Tenant_Notify_Updates: 'FALSE' },
]);
tab('Properties', ['ID', 'Owner_ID', 'Address', 'Active'], [{ ID: 'P1', Owner_ID: 'O1', Address: '1 Main', Active: 'TRUE' }]);
tab('Units', ['ID', 'Property_ID', 'Unit_Label', 'Tenant_ID'], [{ ID: 'U1', Property_ID: 'P1', Unit_Label: '1A', Tenant_ID: '' }]);
tab('Tenants', ['ID', 'Property_ID', 'Unit_ID', 'Active', 'First_Name', 'Last_Name', 'Phone', 'Move_In_Date'], []);
tab('Vendors', ['ID', 'Name', 'Phone', 'Email', 'Company', 'Active', 'Language', 'Rate'], [{ ID: 'V1', Name: 'Vee One', Phone: '4105550001', Active: 'TRUE' }, { ID: 'V2', Name: 'Vee Two', Phone: '4105550002', Active: 'TRUE' }, { ID: 'V3', Name: 'Vee Tres', Phone: '4105550003', Active: 'TRUE', Language: 'es' }]);
tab('Owners', ['ID', 'First_Name', 'Last_Name', 'Notify_Method', 'Phone'], [{ ID: 'O1', First_Name: 'Olly', Notify_Method: 'none' }]);
tab('Vendor_Bills', ['ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Bill_Type', 'Hours', 'Rate', 'Labor_Total', 'Receipts_JSON', 'Receipts_Total', 'Receipts_Reimburse_Total', 'Flat_Rate', 'Truck_Desc', 'Truck_Stock', 'Total', 'Status', 'Created_Date', 'Notes', 'Invoice_Description', 'Vendor_Invoice_No', 'Vendor_Invoice_Date', 'Active', 'Entered_By', 'QB_Bill_ID', 'Paid_Date'], []);
tab('Estimates', ['ID', 'WO_ID', 'Version', 'Line_Items', 'Subtotal', 'Status', 'Change_Reason', 'Created_By', 'Created_Date', 'Active', 'Vendor_ID', 'Over_Max_Reason', 'Line_Items_ES'], []);
tab('Time_Entries', ['ID', 'WO_ID', 'Entered_By', 'Entered_By_ID', 'Role', 'Entry_Type', 'Start_DateTime', 'End_DateTime', 'Duration_Minutes', 'Notes', 'Invoice_Description', 'Billable', 'Hourly_Rate', 'Billable_Amount', 'Created_Date', 'Active'], []);
tab('Receipts', ['ID', 'WO_ID', 'Property_ID', 'Role', 'Added_By', 'Added_By_ID', 'Active', 'Amount', 'Description', 'Store', 'Date', 'Created_Date', 'Payment_Source', 'Category'], []);
tab('WO_Audit', ['ID', 'WO_ID', 'Changed_By', 'Changed_By_Role', 'Field', 'Old_Value', 'New_Value', 'Timestamp', 'Notes'], []);
tab('SMS_Logs', ['ID', 'WO_ID', 'Recipient_Type', 'Phone', 'Message', 'Status', 'Created_Date'], []);
tab('Config', ['Key', 'Value'], []);

const rowsOf = (name) => { const all = store.tabs.get(name) || [[]]; const h = all[0]; return all.slice(1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] ?? '']))); };
const bills = () => rowsOf('Vendor_Bills');
const telemetry = () => rowsOf('Failure_Events');   // the failure ledger (reportFailure); P1/P2 reports land here
const shareTok = async (wo, vid) => { const now = Math.floor(Date.now() / 1000); const body = b64u(JSON.stringify({ scope: 'wo-share', wo, vid, iat: now, exp: now + 3600 })); return body + '.' + crypto.createHmac('sha256', HUBKEY).update(body).digest('base64url'); };
// Exactly the bill object wo.html submitBill() builds (flat-rate bill), field for field.
const PAGE_BILL = (over) => Object.assign({ Bill_Type: 'flat', Hours: '0', Rate: '60', Labor_Total: '0.00', Truck_Desc: '', Truck_Stock: '0.00', Receipts_JSON: '[]', Receipts_Total: '0.00', Receipts_Reimburse_Total: '0.00', Flat_Rate: '80.00', Total: '80.00', Vendor_Invoice_No: 'INV-7', Vendor_Invoice_Date: '2026-12-01', Notes: 'TEST notes', Invoice_Description: 'TEST work done' }, over || {});
const post = async (wo, vid, bill, extra) => call('POST', '/wo/shared/bill', null, Object.assign({ st: await shareTok(wo, vid), wo, bill }, extra || {}));
const NAMES = ['Entered_By', 'invoice_v2', 'Status', 'ID', 'QB_Bill_ID', 'Active', 'Vendor_ID', 'Vendor_Name', 'Created_Date', 'WO_ID', 'Paid_Date', 'time_entry_ids', 'lang'];

// ── 1. The reported hole: Entered_By:'hub' no longer skips the gates ──
{
  const before = bills().length;
  const r = await post('WO-MAX', 'V1', PAGE_BILL({ Flat_Rate: '500.00', Total: '500.00', Entered_By: 'hub' }));
  t('Entered_By hub + total over the max price + no covering estimate -> refused by the max-price gate (409 over_max)', r.status === 409 && r.json && r.json.code === 'over_max', r);
  t('...and nothing was saved', bills().length === before, bills());
  const r2 = await post('WO-MAX', 'V1', PAGE_BILL({ Flat_Rate: '500.00', Total: '500.00' }));
  t('control: the same bill WITHOUT the claim is refused the same way', r2.status === 409 && r2.json && r2.json.code === 'over_max', r2);
  const c = await post('WO-CL', 'V1', PAGE_BILL({ Entered_By: 'HUB' }));
  t('Entered_By HUB + an unresolved checklist item -> refused by the checklist gate (409 checklist_incomplete)', c.status === 409 && c.json && c.json.code === 'checklist_incomplete', c);
  const c2 = await post('WO-CL', 'V1', PAGE_BILL());
  t('control: the same bill WITHOUT the claim is refused the same way', c2.status === 409 && c2.json && c2.json.code === 'checklist_incomplete', c2);
  t('...and nothing was saved for either', bills().length === before);
  const nDrop = telemetry().filter(x => /droppedFields/.test(JSON.stringify(x))).length;
  t('the dropped Entered_By claim was logged (names only)', nDrop >= 2, telemetry().slice(-3));
}

// ── 2. Fields the server owns never come from the body ──
{
  const smuggled = { Entered_By: 'hub', invoice_v2: true, Status: 'paid', ID: 'FAKE-ID-99', QB_Bill_ID: 'QB-FAKE-77', Active: 'FALSE', Vendor_ID: 'V2', Vendor_Name: 'Somebody Else', Created_Date: '1999-01-01', WO_ID: 'WO-MAX', Paid_Date: '2026-01-01', time_entry_ids: ['TE-1'], lang: 'es' };
  const r = await post('WO-OK', 'V1', PAGE_BILL(smuggled));
  const row = bills().find(b => b.WO_ID === 'WO-OK');
  t('a bill with every smuggled field still saves (the normal bill part is fine)', r.status === 200 && (r.json.success === true || r.json.id) && !!row, r);
  t('Status is the server\'s: submitted, not paid', row && row.Status === 'submitted', row);
  t('ID is the server\'s, not the claimed one', row && row.ID !== 'FAKE-ID-99' && row.ID !== '', row);
  t('QB_Bill_ID and Paid_Date were not saved', row && row.QB_Bill_ID === '' && row.Paid_Date === '', row);
  t('Active is TRUE, whatever the body said', row && row.Active === 'TRUE', row);
  t('Vendor_ID / Vendor_Name come from the share token, not the body', row && row.Vendor_ID === 'V1' && row.Vendor_Name === 'Vee One', row);
  t('WO_ID comes from the token (WO-OK), not the body', row && row.WO_ID === 'WO-OK' && !bills().some(b => b.WO_ID === 'WO-MAX'), bills());
  t('Created_Date is today (server), not the claimed 1999 date', row && row.Created_Date === new Date().toISOString().split('T')[0], row);
  t('Entered_By was not saved as hub', row && String(row.Entered_By).toLowerCase() !== 'hub', row);
  t('no helper-style hours were linked (time_entry_ids dropped)', rowsOf('Time_Entries').length === 0);
  await new Promise(r2 => setTimeout(r2, 30));
  const notes = telemetry().filter(x => /woSharedBill:droppedFields/.test(JSON.stringify(x)));
  const txt = JSON.stringify(notes);
  t('one P2 note lists the dropped field NAMES', notes.length >= 1 && NAMES.every(n => txt.includes(n)), txt.slice(0, 600));
  t('the note carries names only, never the values', !/FAKE-ID-99|QB-FAKE-77|Somebody Else|1999-01-01/.test(txt), txt.slice(0, 600));
}

// ── 3. A normal share-page bill saves exactly as before ──
{
  const nNotes = telemetry().filter(x => /woSharedBill:droppedFields/.test(JSON.stringify(x))).length;
  const r = await post('WO-MAX', 'V1', PAGE_BILL({ Flat_Rate: '90.00', Total: '90.00', Notes: 'under the max' }));
  const row = bills().find(b => b.WO_ID === 'WO-MAX');
  t('normal bill under the max price saves', r.status === 200 && (r.json.success === true || r.json.id) && !!row, r);
  t('every field wo.html sends is saved as sent', row && row.Bill_Type === 'flat' && row.Total === '90.00' && row.Flat_Rate === '90.00' && row.Rate === '60' && row.Vendor_Invoice_No === 'INV-7' && row.Vendor_Invoice_Date === '2026-12-01' && row.Notes === 'under the max' && row.Invoice_Description === 'TEST work done' && row.Receipts_JSON === '[]' && row.Status === 'submitted', row);
  t('a normal bill logs no dropped-field note', telemetry().filter(x => /woSharedBill:droppedFields/.test(JSON.stringify(x))).length === nNotes);
  // the page's field set is exactly the allow-list (the page and the worker cannot drift apart silently)
  const wo = fs.readFileSync(root + 'wo.html', 'utf8');
  const pageKeys = [...new Set([...(/var bill=\{([\s\S]*?)\n  \};/.exec(wo)[1]).matchAll(/(?:^|[\s,{])([A-Z][A-Za-z_]+):/g)].map(m => m[1]))].sort();
  const allow = eval(/const WO_SHARED_BILL_FIELDS = (\[[^\]]*\]);/.exec(wsrc)[1]).slice().sort();
  t('the allow-list is exactly the field set wo.html builds', JSON.stringify(pageKeys) === JSON.stringify(allow), { pageKeys, allow });
  t('the page does not send any server-owned field', !pageKeys.some(k => ['Entered_By', 'Status', 'ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Active', 'Created_Date'].includes(k)), pageKeys);
}

// ── 4. Spanish vendor: the translation block is untouched (it runs after the allow-list; the fake has no AI, so the original text is kept) ──
{
  const r = await post('WO-ES', 'V3', PAGE_BILL({ Notes: 'trabajo terminado', Entered_By: 'hub' }));
  t('Spanish vendor job with a smuggled claim still saves through the normal path', r.status === 200, r);
  const row = bills().find(b => b.WO_ID === 'WO-ES');
  t('the Spanish vendor\'s notes are kept (never lost when translation is unavailable)', row && /trabajo terminado/.test(row.Notes) && row.Vendor_ID === 'V3', row);
  t('translation block still present and unchanged in worker.js', /Spanish vendor's free-text reaches Brett in English/.test(wsrc) && /translateText\(env, bill\.Invoice_Description, 'Spanish', 'English'\)/.test(wsrc));
}

// ── 5. Auth and shape ──
{
  const before = bills().length;
  const noTok = await call('POST', '/wo/shared/bill', null, { st: 'nope', wo: 'WO-OK', bill: PAGE_BILL() });
  t('bad share token -> 401, nothing saved', noTok.status === 401 && bills().length === before, noTok);
  const wrongWo = await call('POST', '/wo/shared/bill', null, { st: await shareTok('WO-OK', 'V1'), wo: 'WO-MAX', bill: PAGE_BILL() });
  t('token for another job -> 401, nothing saved', wrongWo.status === 401 && bills().length === before, wrongWo);
  for (const odd of [null, 'text', [1, 2], 7]) {
    const r = await call('POST', '/wo/shared/bill', null, { st: await shareTok('WO-OK', 'V1'), wo: 'WO-OK', bill: odd });
    t('a bill that is not an object (' + JSON.stringify(odd) + ') does not crash the route (no 500)', r.status < 500, r);
  }
  const obj = await post('WO-MAX', 'V1', PAGE_BILL({ Flat_Rate: '10.00', Total: '10.00', Notes: { a: 1 }, Invoice_Description: ['x'] }));
  const last = bills().filter(b => b.WO_ID === 'WO-MAX').pop();
  t('an allowed field carrying an object/array is dropped, the rest saves', obj.status === 200 && last && last.Notes === '' && last.Invoice_Description === '', { obj, last });
}

// ── 6. The vendor portal route and the Hub's own bill entry are untouched ──
{
  const adm = await call('POST', '/vendor-bill/add', HUBKEY, { WO_ID: 'WO-OK', Vendor_ID: 'V1', Vendor_Name: 'Vee One', Bill_Type: 'flat', Hours: '0', Rate: '0', Labor_Total: '0.00', Receipts_JSON: '[]', Receipts_Total: '0.00', Flat_Rate: '55.00', Total: '55.00', Status: 'submitted', Created_Date: '2026-12-02', Notes: 'hub entry', Active: 'TRUE', Entered_By: 'hub' });
  const row = bills().find(b => b.Notes === 'hub entry');
  t('the Hub\'s own bill entry (admin secret, Entered_By hub) still saves and keeps its Entered_By', adm.status === 200 && row && String(row.Entered_By).toLowerCase() === 'hub', { adm, row });
  const over = await call('POST', '/vendor-bill/add', HUBKEY, { WO_ID: 'WO-MAX', Vendor_ID: 'V1', Vendor_Name: 'Vee One', Bill_Type: 'flat', Hours: '0', Rate: '0', Labor_Total: '0.00', Receipts_JSON: '[]', Receipts_Total: '0.00', Flat_Rate: '900.00', Total: '900.00', Status: 'submitted', Created_Date: '2026-12-02', Notes: 'hub over max', Active: 'TRUE', Entered_By: 'hub' });
  t('the Hub\'s own bill entry still skips the max-price gate (Brett is not a vendor)', over.status === 200 && bills().some(b => b.Notes === 'hub over max'), over);
}

console.log(`shared-bill-scope: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
