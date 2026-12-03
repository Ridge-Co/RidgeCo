// Dec 2 2026 - raising a SENT customer invoice (paid or partly paid) when a receipt is applied after send.
// The real worker.js over a fake Google Sheets and a stateful fake QuickBooks. Run: node test/qb-raise-sent-invoice.test.mjs
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL:', n, extra === undefined ? '' : JSON.stringify(extra).slice(0, 600)); } };

const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const tabs = new Map();
const colN = (s) => s.split('').reduce((a, c) => a * 26 + c.charCodeAt(0) - 64, 0) - 1;
const gerr = (code, message) => ({ error: { code, message } });
function handle(method, path, body) {
  const missing = (n) => gerr(400, 'Unable to parse range: ' + n);
  let m;
  if (method === 'GET' && path.startsWith('?fields=')) return { sheets: [...tabs.keys()].map((title, i) => ({ properties: { sheetId: i + 1, title, gridProperties: { columnCount: 80, rowCount: 1000 } } })) };
  if (method === 'GET' && path.startsWith('/values:batchGet?')) {
    const names = [...path.slice(path.indexOf('?') + 1).matchAll(/ranges=([^&]+)/g)].map(x => decodeURIComponent(x[1]));
    return { valueRanges: names.map(n => ({ range: n, values: (tabs.get(n) || []).map(r => r.slice()) })) };
  }
  if (method === 'GET' && (m = /^\/values\/([^!:?]+)(?:!(.+))?$/.exec(path))) {
    const n = decodeURIComponent(m[1]); if (!tabs.has(n)) return missing(n);
    const rows = tabs.get(n);
    if (m[2] && /^(1:1|A1:[A-Z]+1)$/.test(m[2])) return { values: rows.slice(0, 1).map(r => r.slice()) };
    return { range: n, values: rows.map(r => r.slice()) };
  }
  if (method === 'POST' && (m = /^\/values\/([^!:?]+):append/.exec(path))) {
    const n = decodeURIComponent(m[1]); if (!tabs.has(n)) return missing(n);
    const first = tabs.get(n).length + 1; for (const r of body.values) tabs.get(n).push(r.slice());
    return { updates: { updatedRange: `${n}!A${first}:Z${first + body.values.length - 1}`, updatedRows: body.values.length } };
  }
  if (method === 'PUT' && (m = /^\/values\/([^!:?]+)!([A-Z]+)(\d+)/.exec(path))) {
    const n = decodeURIComponent(m[1]); if (!tabs.has(n)) return missing(n);
    const rows = tabs.get(n), r0 = +m[3] - 1, c0 = colN(m[2]);
    body.values.forEach((vr, i) => { while (rows.length <= r0 + i) rows.push([]); vr.forEach((v, j) => { while (rows[r0 + i].length <= c0 + j) rows[r0 + i].push(''); rows[r0 + i][c0 + j] = v; }); });
    return { updatedCells: 1 };
  }
  if (method === 'POST' && path === '/values:batchUpdate') {
    for (const d of body.data) {
      const mm = /^([^!]+)!([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?$/.exec(d.range); const rows = tabs.get(mm[1]); if (!rows) return missing(mm[1]);
      const r0 = +mm[3] - 1, c0 = colN(mm[2]);
      d.values.forEach((vr, i) => { while (rows.length <= r0 + i) rows.push([]); vr.forEach((v, j) => { while (rows[r0 + i].length <= c0 + j) rows[r0 + i].push(''); rows[r0 + i][c0 + j] = v; }); });
    }
    return { totalUpdatedCells: body.data.length };
  }
  if (method === 'POST' && path === ':batchUpdate') { for (const r of body.requests || []) if (r.addSheet) tabs.set(r.addSheet.properties.title, []); return {}; }
  return gerr(400, 'fake sheets: unsupported ' + method + ' ' + path);
}
// ── fake QuickBooks: one invoice (id 900), stateful, payments tracked separately ──
const qb = { posts: [], sends: 0, total: 655, paid: 0, breakBalance: false, noEmail: false, sendFails: false };
const qbInvoice = () => ({ Id: '900', SyncToken: '3', DocNumber: '1900', TotalAmt: qb.total, Balance: Math.round((qb.total - qb.paid) * 100) / 100,
  CustomerRef: { value: '55' }, Line: [{ Id: '1', DetailType: 'SalesItemLineDetail', Amount: qb.total, SalesItemLineDetail: { ItemRef: { value: '10' }, Qty: 1, UnitPrice: qb.total } }] });
function qbHandle(method, url, body) {
  const path = url.replace(/^https:\/\/[^/]+\/v3\/company\/[^/]+\//, '');
  if (method === 'GET' && path.startsWith('invoice/900')) { const i = qbInvoice(); if (!qb.noEmail) i.BillEmail = { Address: 'o@example.com' }; return { Invoice: i }; }
  if (method === 'POST' && path.startsWith('invoice/900/send')) { qb.sends++; return qb.sendFails ? { Fault: { Error: [{ Message: 'send refused' }] } } : { Invoice: qbInvoice() }; }
  if (method === 'POST' && path.startsWith('invoice')) {
    qb.posts.push(body);
    qb.total = Math.round(body.Line.reduce((a, l) => a + l.Amount, 0) * 100) / 100;
    const i = qbInvoice(); if (qb.breakBalance) i.Balance = qb.total;   // QuickBooks "forgetting" the payments
    return { Invoice: i };
  }
  return { QueryResponse: {} };
}
const _realSetTimeout = globalThis.setTimeout;
globalThis.setTimeout = (fn, ms, ...a) => _realSetTimeout(fn, ms >= 1000 ? 1 : ms, ...a);
globalThis.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : input.url, method = (init && init.method) || 'GET';
  if (url.startsWith('https://oauth2.googleapis.com/token')) return new Response(JSON.stringify({ access_token: 'fake', expires_in: 3600 }), { status: 200 });
  if (url.startsWith('https://oauth.platform.intuit.com')) return new Response(JSON.stringify({ access_token: 'qbtok', refresh_token: 'same' }), { status: 200 });
  const m = /^https:\/\/sheets\.googleapis\.com\/v4\/spreadsheets\/TESTSHEET(.*)$/.exec(url);
  if (m) { const r = handle(method, decodeURIComponent(m[1]).replace(/%3A/gi, ':'), init && init.body ? JSON.parse(init.body) : undefined); return new Response(JSON.stringify(r), { status: r && r.error ? r.error.code : 200 }); }
  if (url.includes('intuit.com')) { const r = qbHandle(method, decodeURIComponent(url), init && init.body ? JSON.parse(init.body) : undefined); return new Response(JSON.stringify(r), { status: 200 }); }
  return new Response(JSON.stringify({ ok: true }), { status: 200 });
};
let skew = 0; const _realNow = Date.now.bind(Date); Date.now = () => _realNow() + skew;
const worker = (await import(root + 'worker.js')).default;
const BASE = 'https://maintenance-hub.brett-2f8.workers.dev', SECRET = 'admin-secret-for-tests-0123456789';
const env = { SHEET_ID: 'TESTSHEET', GOOGLE_SA_KEY: privateKey, GOOGLE_SA_EMAIL: 'sa@test.iam', WORKER_SECRET: SECRET, QB_CLIENT_ID: 'c', QB_CLIENT_SECRET: 's', QB_REALM_ID: '123', QB_REFRESH_TOKEN: 'r' };
const call = async (method, path, body) => {
  skew += 100000;
  const res = await worker.fetch(new Request(BASE + path, { method, headers: { 'Content-Type': 'application/json', 'X-Auth-Token': SECRET }, body: body === undefined ? undefined : JSON.stringify(body) }), env, { waitUntil: () => {} });
  let j = null; try { j = await res.clone().json(); } catch (_) { j = { _nonjson: true }; }
  return { status: res.status, json: j };
};
console.error = () => {}; console.warn = () => {};
const tab = (name, headers, rows) => tabs.set(name, [headers.slice()].concat((rows || []).map(r => headers.map(h => r[h] ?? ''))));
const read = (name) => { const r = tabs.get(name) || [[]], h = r[0]; return r.slice(1).map(x => Object.fromEntries(h.map((c, i) => [c, x[i] ?? '']))); };
const ir = () => read('Invoice_Review').find(r => r.ID === '5');
function seed({ paid = 0, total = 655 } = {}) {
  tabs.clear(); qb.posts.length = 0; qb.sends = 0; qb.total = total; qb.paid = paid; qb.breakBalance = false; qb.noEmail = false; qb.sendFails = false;
  tab('Config', ['Key', 'Value'], []);
  tab('Ops_Telemetry', ['ID', 'Timestamp', 'Source', 'Session_Id', 'Job_Type', 'Skill_Or_Endpoint', 'Tier_Requested', 'Model_Used', 'Escalated', 'Tokens_In', 'Tokens_Out', 'Est_Cost', 'Latency_ms', 'Success', 'Confidence', 'Human_Corrected', 'Notes'], []);
  tab('Work_Orders', ['ID', 'Property_ID', 'Vendor_ID', 'Trade', 'Description', 'Status'], [{ ID: 'WO-1253', Property_ID: '94', Vendor_ID: '3', Trade: 'General', Description: 'Repair', Status: 'Invoiced' }]);
  tab('Vendor_Bills', ['ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Active', 'Bill_Type', 'Flat_Rate', 'Receipts_JSON'], [{ ID: '9', WO_ID: 'WO-1253', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Active: 'TRUE', Bill_Type: 'flat', Flat_Rate: '460' }]);
  tab('Receipts', ['ID', 'WO_ID', 'Amount', 'Store', 'Description', 'Active'], [{ ID: 'R1', WO_ID: 'WO-1253', Amount: '40', Store: 'Lowes', Description: 'pipe', Active: 'TRUE' }]);
  tab('Invoice_Review', ['ID', 'Bill_ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Vendor_Cost', 'Customer_Total', 'Active', 'QB_Invoice_ID', 'QB_Invoice_Status', 'Approved_Date', 'Own_Material_IDs', 'Own_Materials', 'Repair_Flagged', 'Repair_Reason'],
    [{ ID: '5', Bill_ID: '9', WO_ID: 'WO-1253', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Vendor_Cost: '460', Customer_Total: '695', Active: 'TRUE', QB_Invoice_ID: '900', QB_Invoice_Status: 'sent', Approved_Date: '2026-10-26', Own_Material_IDs: 'R1', Own_Materials: '40', Repair_Flagged: 'TRUE', Repair_Reason: 'Receipt #R1 ($40.00) added after invoice was sent' }]);
  for (const n of ['Time_Entries', 'Properties', 'Owners', 'Units', 'Vendors', 'WO_Audit']) tab(n, ['ID', 'WO_ID', 'Active'], []);
}

// 1. fully PAID invoice: the old path still refuses, and now says a raise is the way
seed({ paid: 655 });
{
  const r = await call('POST', '/qb/repair-invoice', { ir_id: '5', apply: true });
  t('plain repair on a paid, short invoice is refused', r.status === 409, r);
  t('...and the answer says a raise would fix it', r.json.needs_raise === true || /QuickBooks invoice is \$655\.00 but this row says \$695\.00/.test(r.json.error || ''), r.json);
  t('...nothing was written to QuickBooks', qb.posts.length === 0 && qb.total === 655);
}

// 2. raise PREVIEW on the paid invoice writes nothing and shows the numbers
{
  const r = await call('POST', '/qb/repair-invoice', { ir_id: '5', raise: true });
  t('preview ok', r.status === 200 && r.json.ok === true && r.json.applied === false && r.json.raise === true, r.json);
  t('preview: $655 -> $695, +$40, paid $655, owes $40 afterwards', r.json.old_total === 655 && r.json.total === 695 && r.json.increase === 40 && r.json.paid_so_far === 655 && r.json.balance_now === 0 && r.json.balance_after === 40, r.json);
  t('preview wrote nothing', qb.posts.length === 0 && qb.total === 655 && qb.sends === 0);
}

// 3. raise APPLY, no email: total up, payment untouched, flag cleared, customer NOT emailed
{
  const r = await call('POST', '/qb/repair-invoice', { ir_id: '5', raise: true, apply: true });
  t('apply ok', r.status === 200 && r.json.ok === true && r.json.applied === true && r.json.raised === true, r.json);
  t('QuickBooks total is now $695 and the $655 payment is still there (owes $40)', qb.total === 695 && qb.paid === 655 && r.json.balance_after === 40, { total: qb.total, paid: qb.paid, r: r.json });
  t('exactly one invoice update, sparse, with the new line total', qb.posts.length === 1 && qb.posts[0].sparse === true && Math.round(qb.posts[0].Line.reduce((a, l) => a + l.Amount, 0) * 100) / 100 === 695, qb.posts);
  t('the customer was NOT emailed without an explicit yes', qb.sends === 0 && r.json.email_sent === false);
  t('the repair flag is cleared', ir().Repair_Flagged === 'FALSE' && ir().Repair_Reason === '', ir());
  const again = await call('POST', '/qb/repair-invoice', { ir_id: '5', raise: true, apply: true });
  t('running it again does nothing (nothing to raise)', again.status === 409 && /Nothing to raise/.test(again.json.error) && qb.posts.length === 1, again.json);
}

// 4. PARTLY paid + explicit email yes
seed({ paid: 300 });
{
  const r = await call('POST', '/qb/repair-invoice', { ir_id: '5', raise: true, apply: true, send_email: true });
  t('partly paid raise ok', r.status === 200 && r.json.ok && qb.total === 695 && qb.paid === 300 && r.json.balance_after === 395, { r: r.json, total: qb.total });
  t('emailed once, because send_email was explicitly true', qb.sends === 1 && r.json.email_sent === true, r.json);
}

// 5. email refused by QuickBooks: invoice stays raised, failure reported, not hidden
seed({ paid: 0 }); qb.sendFails = true;
{
  const r = await call('POST', '/qb/repair-invoice', { ir_id: '5', raise: true, apply: true, send_email: true });
  t('raise lands but the email failure is reported', r.status === 200 && r.json.applied === true && r.json.email_sent === false && /did not confirm/.test(r.json.email_error), r.json);
}

// 6. QuickBooks "forgets" the payment: do not call it done, keep the flag, no email
seed({ paid: 655 }); qb.breakBalance = true;
{
  const r = await call('POST', '/qb/repair-invoice', { ir_id: '5', raise: true, apply: true, send_email: true });
  t('a balance that does not add up is a hard error', r.status === 502 && r.json.readback_mismatch === true, r);
  t('...no email went out and the flag is kept', qb.sends === 0 && ir().Repair_Flagged === 'TRUE', ir());
}

// 7. a credit/overpayment on the invoice: refused, never guessed at
seed({ paid: 700 });
{
  const r = await call('POST', '/qb/repair-invoice', { ir_id: '5', raise: true, apply: true });
  t('overpaid invoice is refused', r.status === 409 && /credit or overpayment/.test(r.json.error), r.json);
  t('...nothing written', qb.posts.length === 0);
}

// 8. raise never LOWERS an invoice
seed({ paid: 0, total: 900 });
{
  const r = await call('POST', '/qb/repair-invoice', { ir_id: '5', raise: true, apply: true });
  t('QuickBooks higher than the row: refused, raise only increases', r.status === 409 && /Nothing to raise/.test(r.json.error) && qb.posts.length === 0, r.json);
}

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
