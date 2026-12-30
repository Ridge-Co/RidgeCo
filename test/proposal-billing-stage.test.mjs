// Dec 30 2026 - WO-1310 end to end: the REAL worker.js over a fake Google Sheets and a fake QuickBooks that keeps balances.
// Billing a deposit must not mark a running job Invoiced; the final must reach Who To Pay; a proposal job is Paid only when the owner AND the vendor
// are fully paid; the vendor's own invoice leaves Review Bills when the proposal billed it, and stays when anything looks different.
// Run: node test/proposal-billing-stage.test.mjs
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
let breakTab = '';
function handle(method, path, body) {
  if (breakTab && method === 'GET' && !path.startsWith('?') && path.includes(breakTab)) return gerr(500, 'fake sheets: ' + breakTab + ' is down');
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

// ── fake QuickBooks (stateful: ids, totals, balances) ──
const qb = { posts: [], seq: 700, failBill: false, Invoice: new Map(), Bill: new Map() };
function qbHandle(method, url, body) {
  if (qb.down) throw new Error('fake QuickBooks is down');
  const path = url.replace(/^https:\/\/[^/]+\/v3\/company\/[^/]+\//, '');
  const mk = (kind, pre) => { const id = String(++qb.seq), TotalAmt = Math.round(body.Line.reduce((a, l) => a + l.Amount, 0) * 100) / 100;
    const o = { Id: id, DocNumber: pre + id, TotalAmt, Balance: TotalAmt }; qb[kind].set(id, o); return { [kind]: o }; };
  const del = method === 'POST' && /^(invoice|bill)\?operation=delete/.exec(path); if (del) { const k = del[1] === 'bill' ? 'Bill' : 'Invoice'; qb[k].delete(String(body.Id)); return { [k]: { Id: body.Id, status: 'Deleted' } }; }
  if (method === 'POST' && path.startsWith('bill')) { qb.posts.push({ kind: 'bill', body }); return qb.failBill ? { Fault: { Error: [{ Message: 'fake bill failure' }] } } : mk('Bill', ''); }
  if (method === 'POST' && path.startsWith('invoice')) { qb.posts.push({ kind: 'invoice', body }); return mk('Invoice', 'INV-'); }
  if (method === 'POST') { qb.posts.push({ kind: 'other:' + path, body }); return {}; }
  const one = /^(invoice|bill)\/(\w+)/.exec(path); if (one) { const k = one[1] === 'bill' ? 'Bill' : 'Invoice'; return { [k]: qb[k].get(one[2]) }; }
  const q = /from\s+(Invoice|Bill)\s+where\s+Id\s+in\s*\(([^)]*)\)/i.exec(path.replace(/%20/g, ' '));
  if (q && qb.fault && path.includes(qb.fault)) return { Fault: { Error: [{ Message: 'Throttled' }] } };
  if (q) { const kind = q[1] === 'Bill' ? 'Bill' : 'Invoice'; return { QueryResponse: { [kind]: [...q[2].matchAll(/'([^']+)'/g)].map(m => qb[kind].get(m[1])).filter(Boolean) } }; }
  return { QueryResponse: {} };
}

const realFetch = globalThis.fetch, _realSetTimeout = globalThis.setTimeout;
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
  skew += 100000;   // beats the short tab cache
  const res = await worker.fetch(new Request(BASE + path, { method, headers: { 'Content-Type': 'application/json', 'X-Auth-Token': SECRET }, body: body === undefined ? undefined : JSON.stringify(body) }), env, { waitUntil: () => {} });
  let j = null; try { j = await res.clone().json(); } catch (_) { j = { _nonjson: true }; }
  return { status: res.status, json: j };
};
const origErr = console.error, origWarn = console.warn, origLog = console.log; console.error = () => {}; console.warn = () => {};

const tab = (name, headers, rows) => tabs.set(name, [headers.slice()].concat((rows || []).map(r => headers.map(h => r[h] ?? ''))));
const read = (name) => { const r = tabs.get(name) || [[]], h = r[0]; return r.slice(1).map(x => Object.fromEntries(h.map((c, i) => [c, x[i] ?? '']))); };
const WOH = ['ID', 'Property_ID', 'Unit_ID', 'Vendor_ID', 'Trade', 'Description', 'Status', 'Type', 'Scope_ID', 'Customer_Charge', 'Billing_Log', 'Notes', 'Active', 'Voided', 'Vendor_Paid_Date'];
const MSH = ['ID', 'Scope_ID', 'Signature_ID', 'Label', 'Percent', 'Trigger', 'Sequence', 'Customer_Amount', 'Vendor_Amount', 'Status', 'QB_Invoice_ID', 'QB_Invoice_Number', 'QB_Bill_ID', 'QB_Bill_Number', 'Billed_Date', 'Active', 'Vendor_Paid_At_This_Milestone'];
// WO-1310: Tyler signed $2,450 (deposit 816.83 + final 1,633.17); Cesar's share is $1,700 (566.78 + 1,133.22) and he sent a $1,700 invoice.
function seed(o) {
  o = o || {};
  tabs.clear(); qb.posts.length = 0; qb.failBill = false; qb.Invoice.clear(); qb.Bill.clear();
  tab('Config', ['Key', 'Value'], [{ Key: 'admin_phone', Value: '+15555550100' }]);
  tab('Ops_Telemetry', ['ID', 'Timestamp', 'Source', 'Job_Type', 'Skill_Or_Endpoint', 'Success', 'Notes'], []);
  tab('Work_Orders', WOH, [{ ID: 'WO-1310', Property_ID: '121', Vendor_ID: '3', Trade: 'Painting', Description: 'Paint', Status: o.status || 'Accepted', Scope_ID: '17', Notes: 'hello' }].concat(o.moreWOs || []));
  tab('Properties', ['ID', 'Address', 'Owner_ID', 'QBO_Customer_ID'], [{ ID: '121', Address: '1518 S Hanover St', Owner_ID: 'O1', QBO_Customer_ID: '56' }]);
  tab('Owners', ['ID', 'Billing_Name', 'Billing_Email', 'QBO_Customer_ID'], [{ ID: 'O1', Billing_Name: 'Owner One', Billing_Email: 'o@example.com', QBO_Customer_ID: '55' }]);
  tab('Units', ['ID', 'Unit_Label'], []);
  tab('Vendors', ['ID', 'Name', 'QBO_Vendor_ID', 'In_House', 'Language', 'Instant_Pay'], [{ ID: '3', Name: 'Cesar Diaz', QBO_Vendor_ID: '77', In_House: o.inHouse || '', Instant_Pay: 'FALSE' }, { ID: '4', Name: 'Other', QBO_Vendor_ID: '78' }]);
  tab('Scopes', ['ID', 'Property_ID', 'Unit_ID', 'Title', 'Status', 'Line_Items', 'WO_ID', 'Vendor_ID', 'Active', 'Updated_Date', 'Approval_Stage'], [{ ID: '17', Property_ID: '121', Title: 'Painting', Status: 'signed', WO_ID: 'WO-1310', Vendor_ID: '3', Active: 'TRUE', Line_Items: '[{"id":"li1","trade":"Painting","description":"Paint","variants":[{"key":"v1","vendor_cost":1700}]}]' }].concat(o.moreScopes || []));
  tab('Scope_Signatures', ['ID', 'Scope_ID', 'Signer_Name', 'Signed_Date', 'Signed_TS', 'Subtotal', 'Deposit_Amount', 'Vendor_Cost_Total', 'Selections_JSON', 'Status', 'QB_Invoice_ID', 'QB_Bill_ID', 'QB_Final_Invoice_ID', 'QB_Final_Bill_ID', 'Bill_Skip_Reason', 'Active'],
    [{ ID: '8', Scope_ID: '17', Signer_Name: 'Tyler', Signed_Date: '2026-12-18', Signed_TS: '2026-12-18T21:57:46Z', Subtotal: '2450', Deposit_Amount: '1225', Vendor_Cost_Total: '1700', Selections_JSON: '{"li1":"v1"}', Status: 'Signed', Active: 'TRUE' }].concat(o.moreSigs || []));
  tab('Payment_Milestones', MSH, o.milestones || [
    { ID: '6', Scope_ID: '17', Signature_ID: '8', Label: 'Deposit', Percent: '33.34', Trigger: 'upfront', Sequence: '1', Customer_Amount: '816.83', Vendor_Amount: '566.78', Status: 'pending', Active: 'TRUE', Vendor_Paid_At_This_Milestone: 'TRUE' },
    { ID: '7', Scope_ID: '17', Signature_ID: '8', Label: 'Final', Percent: '66.66', Trigger: 'completion', Sequence: '2', Customer_Amount: '1633.17', Vendor_Amount: '1133.22', Status: 'pending', Active: 'TRUE', Vendor_Paid_At_This_Milestone: 'TRUE' }]);
  tab('Vendor_Bills', ['ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Active', 'Total', 'Status', 'Approved_By', 'Reviewed_Date', 'Pending_Info'], o.bills || [{ ID: '168', WO_ID: 'WO-1310', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Active: 'TRUE', Total: '1700.00', Status: 'submitted' }]);
  tab('Invoice_Review', ['ID', 'Bill_ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Vendor_Cost', 'Customer_Total', 'Active', 'QB_Invoice_ID', 'QB_Bill_ID', 'QB_Invoice_Status', 'Approved_Date', 'Proposal_Applied', 'Customer_Paid', 'Vendor_Paid', 'Payable_State', 'Payment_Checked'], o.irs || []);
  tab('WO_Audit', ['ID', 'WO_ID', 'Changed_By', 'Changed_By_Role', 'Field', 'Old_Value', 'New_Value', 'Timestamp', 'Notes'], []);
  for (const n of ['Time_Entries', 'Receipts', 'Instant_Fee_Credit', 'Vendor_Backcharges', 'Tenants', 'Invoices', 'Keys', 'AR_Reminders', 'Payments']) tab(n, ['ID', 'WO_ID', 'Vendor_ID', 'Scope_ID', 'Active'], []);
}
const wo = (id) => read('Work_Orders').find(r => r.ID === (id || 'WO-1310'));
const bill = () => read('Vendor_Bills')[0];
const billMs = (ids, extra) => call('POST', '/scope-proposal/bill-milestones', { signature_id: '8', milestone_ids: ids, ...(extra || {}) });
const payables = async () => (await call('GET', '/qb/payables')).json;
const sync = async () => (await call('POST', '/qb/sync-payments', {})).json;
const summary = async () => (await call('GET', '/scope-proposal/billing-summary')).json;
const pay = (kind, id) => { qb[kind].get(String(id)).Balance = 0; };
const ms = (id) => read('Payment_Milestones').find(m => m.ID === id);

// ═══ 1. billing the deposit does not make the job Invoiced ═══
seed();
{
  let s = await summary();
  t('before billing: nothing billed, all of it left', s.ok && s.rows.length === 1 && s.rows[0].stage === 'none_billed' && s.rows[0].left === 2450, s);
  const r = await billMs(['6']);
  t('deposit billed', r.json.ok === true && !!r.json.invoice_id, r.json);
  t('THE BUG: the work order keeps its real status after the deposit', wo().Status === 'Accepted', wo());
  t('the billed total and billing log are still recorded', wo().Customer_Charge === '816.83' && /Deposit/.test(wo().Billing_Log), wo());
  t("the vendor's waiting invoice stays on Review Bills while money is left", bill().Status === 'submitted');
  s = await summary();
  t('label data: deposit billed, $1,633.17 left', s.rows[0].stage === 'part_billed' && s.rows[0].left === 1633.17 && s.rows[0].billed_total === 816.83 && s.rows[0].open[0].label === 'Final', s.rows[0]);
  const bs = (await call('GET', '/hub-bootstrap')).json;
  t('the Hub load carries the same summary', Array.isArray(bs.proposal_billing) && bs.proposal_billing[0].left === 1633.17, bs.proposal_billing);
  // deposit fully settled on both sides: still not Paid
  pay('Invoice', ms('6').QB_Invoice_ID); pay('Bill', ms('6').QB_Bill_ID);
  tabs.get('Work_Orders')[1][WOH.indexOf('Status')] = 'Complete';
  const y = await sync();
  t('deposit paid by owner and to vendor, final not billed: the finished job is NOT Paid or Invoiced', wo().Status === 'Complete' && y.closed === 0, { st: wo().Status, y });
}
// ═══ 2. billing the final: Invoiced, the vendor's invoice leaves the list, and Who To Pay gets the final ═══
{
  const r = await billMs(['7']);
  t('final billed', r.json.ok === true, r.json);
  t('the job is Invoiced now', wo().Status === 'Invoiced', wo());
  t('...with an audit row', read('WO_Audit').some(a => a.Field === 'Status' && a.New_Value === 'Invoiced' && a.Old_Value === 'Complete'), read('WO_Audit'));
  t("the vendor's $1,700 invoice left Review Bills", bill().Status === 'reviewed' && bill().Approved_By === 'Billed on the signed proposal' && /^\d{4}-\d\d-\d\d$/.test(bill().Reviewed_Date), bill());
  const p = await payables();
  const rows = p.rows.filter(x => x.wo_id === 'WO-1310');
  t('THE SECOND BUG: Who To Pay lists the final too', rows.length === 2 && rows.some(x => x.phase === 'final' && x.is_final && x.vendor_cost === 1133.22 && x.milestone_label === 'Final' && x.state === 'waiting on the owner'), rows);
  t('verdict: not paid, and it says why', p.proposal_jobs[0].paid === false && /owner/.test(p.proposal_jobs[0].why), p.proposal_jobs);
  await sync(); t('owner owes the final: stays Invoiced', wo().Status === 'Invoiced');
  pay('Bill', ms('7').QB_Bill_ID); await sync();
  t('vendor fully paid but the owner still owes: NOT Paid (Brett)', wo().Status === 'Invoiced');
  qb.Bill.get(ms('7').QB_Bill_ID).Balance = 1133.22; pay('Invoice', ms('7').QB_Invoice_ID);
  const p2 = await payables();
  t('owner paid, vendor not: PAY THE VENDOR on the final', p2.rows.find(x => x.phase === 'final').state === 'PAY THE VENDOR' && p2.owed_total === 1133.22, p2.rows);
  await sync(); t('...and the job is still not Paid', wo().Status === 'Invoiced');
  pay('Bill', ms('7').QB_Bill_ID);
  const y = await sync();
  t('both sides fully paid: Paid', wo().Status === 'Paid' && y.closed === 1, y);
  const before = read('WO_Audit').length; await sync();
  t('running it again changes nothing', read('WO_Audit').length === before);
}
// ═══ 3. when the vendor invoice must stay ═══
for (const [name, bills, re] of [
  ['a different amount', [{ ID: '168', WO_ID: 'WO-1310', Vendor_ID: '3', Active: 'TRUE', Total: '1900', Status: 'submitted' }], /\$1900\.00.*\$1700\.00/],
  ['two waiting invoices', [{ ID: '168', WO_ID: 'WO-1310', Vendor_ID: '3', Active: 'TRUE', Total: '1700', Status: 'submitted' }, { ID: '169', WO_ID: 'WO-1310', Vendor_ID: '3', Active: 'TRUE', Total: '50', Status: 'submitted' }], /there are 2 waiting/],
  ['flagged as needing info', [{ ID: '168', WO_ID: 'WO-1310', Vendor_ID: '3', Active: 'TRUE', Total: '1700', Status: 'submitted', Pending_Info: 'TRUE' }], /needing info/]]) {
  seed({ bills, status: 'Complete' });
  const r = await billMs(['6', '7']);
  t('vendor invoice stays when ' + name + ', and he is told', bill().Status === 'submitted' && r.json.warnings.some(w => re.test(w)), r.json.warnings);
}
seed({ status: 'Complete', bills: [{ ID: '170', WO_ID: 'WO-1310', Vendor_ID: '4', Active: 'TRUE', Total: '1700', Status: 'submitted' }] });
{ const r = await billMs(['6', '7']); t("another vendor's invoice on the job is never touched", bill().Status === 'submitted' && !r.json.warnings.some(w => /Review Bills/.test(w)), r.json.warnings); }
// QuickBooks refuses the vendor bill: customer invoiced, vendor invoice must NOT disappear
seed({ status: 'Complete' }); qb.failBill = true;
{ const r = await billMs(['6', '7']); t('vendor bill failed in QuickBooks: his invoice stays on Review Bills and it says so', bill().Status === 'submitted' && r.json.warnings.some(w => /has no bill in QuickBooks yet/.test(w)), r.json.warnings);
  const p = await payables(); t('...and Who To Pay flags the missing vendor bill', p.rows.some(x => x.state === 'vendor bill missing'), p.rows);
  qb.failBill = false; for (const k of ['6', '7']) { const v = await billMs([k], { vendor_only: true }); t('...and the refused bill can be finished from the proposals page (' + k + ')', v.json.ok === true, v.json); }
  t('...after which his invoice leaves Review Bills', bill().Status === 'reviewed');
  const again = await billMs(['7'], { vendor_only: true }); t('...and it cannot be billed twice', again.status === 400, again.json); }

// ═══ 4. 100% up front: billed in full while the job is running ═══
const one = (trigger) => [{ ID: '6', Scope_ID: '17', Signature_ID: '8', Label: 'Full payment', Percent: '100', Trigger: trigger, Sequence: '1', Customer_Amount: '2450', Vendor_Amount: '1700', Status: 'pending', Active: 'TRUE', Vendor_Paid_At_This_Milestone: 'TRUE' }];
seed({ status: 'In Progress', milestones: one('upfront'), bills: [] });
{
  await billMs(['6']); t('100% up front: the running job keeps its status', wo().Status === 'In Progress');
  await sync(); t('...and the sync leaves a running job alone', wo().Status === 'In Progress');
  tabs.get('Work_Orders')[1][WOH.indexOf('Status')] = 'Complete';
  await sync(); t('...once Complete, the sync moves it to Invoiced', wo().Status === 'Invoiced');
}
// WO-1253: one final payment, already billed and paid, stuck on Complete
seed({ status: 'Complete', milestones: one('completion'), bills: [] });
{
  await billMs(['6']); tabs.get('Work_Orders')[1][WOH.indexOf('Status')] = 'Complete';   // the old code left it here
  pay('Invoice', ms('6').QB_Invoice_ID); pay('Bill', ms('6').QB_Bill_ID); await sync();
  t('WO-1253: fully paid job stuck on Complete moves to Paid', wo().Status === 'Paid', wo());
}
seed({ status: 'Cancelled', milestones: one('completion'), bills: [] });
{ await billMs(['6']); t('a cancelled job is never moved', wo().Status === 'Cancelled'); await sync(); t('...by the sync either', wo().Status === 'Cancelled'); }

// ═══ 5. in-house work, stale review row (WO-1246), same invoice in both places ═══
seed({ status: 'Complete', inHouse: 'TRUE', bills: [] });
{
  await billMs(['6', '7']);
  const p = await payables(); t('in-house: no false "vendor bill missing"', p.rows.length === 1 && p.rows[0].state === 'nothing to pay', p.rows);
  pay('Invoice', ms('6').QB_Invoice_ID); await sync(); t('in-house: Paid once the owner has paid', wo().Status === 'Paid');
}
seed({ status: 'Invoiced', bills: [], irs: [{ ID: '123', Bill_ID: '126', WO_ID: 'WO-1310', Vendor_ID: '3', Vendor_Cost: '1700', Customer_Total: '2450', Active: 'TRUE', QB_Invoice_ID: '7969', QB_Bill_ID: '7970', QB_Invoice_Status: 'sent', Approved_Date: new Date().toISOString().slice(0, 10) }] });
{
  await billMs(['6']); await billMs(['7']); for (const k of ['6', '7']) { pay('Invoice', ms(k).QB_Invoice_ID); pay('Bill', ms(k).QB_Bill_ID); }
  await sync(); t('WO-1246: a leftover review row QuickBooks no longer has does not hold the job back', wo().Status === 'Paid', wo());
}
seed({ status: 'Complete', bills: [] });
{
  await billMs(['6', '7']);
  tabs.get('Invoice_Review').push(['5', '9', 'WO-1310', '3', 'Cesar', '1700', '2450', 'TRUE', ms('6').QB_Invoice_ID, ms('6').QB_Bill_ID, 'sent', new Date().toISOString().slice(0, 10)]);
  const p = await payables(); t('the same QuickBooks bill is never listed twice on Who To Pay', p.rows.filter(x => x.bill_id === ms('6').QB_Bill_ID).length === 1, p.rows);
}
// ═══ 6. nothing fails quietly, and nothing closes on half a picture ═══
seed({ status: 'Invoiced', bills: [], irs: [{ ID: '5', Bill_ID: '9', WO_ID: 'WO-1310', Vendor_ID: '3', Vendor_Cost: '100', Customer_Total: '150', Active: 'TRUE', QB_Invoice_ID: '900', QB_Bill_ID: '901', QB_Invoice_Status: 'sent', Approved_Date: new Date().toISOString().slice(0, 10) }] });
{
  qb.Invoice.set('900', { Id: '900', DocNumber: 'x', TotalAmt: 150, Balance: 0 }); qb.Bill.set('901', { Id: '901', DocNumber: 'y', TotalAmt: 100, Balance: 0 });
  await billMs(['6']); breakTab = 'Payment_Milestones';
  const y = await sync(); breakTab = '';
  t('milestones unreadable: the job is not closed and the error is reported', wo().Status === 'Invoiced' && y.warnings.concat(y.errors).some(e => /Payment_Milestones|milestones/.test(JSON.stringify(e))), y);
  breakTab = 'Payment_Milestones'; const s = await call('GET', '/scope-proposal/billing-summary'); const bs = await call('GET', '/hub-bootstrap'); breakTab = '';
  t('summary read fails: an error, never an empty list', s.status >= 400 && !s.json.rows, s);
  t('Hub load still works and says "could not check" (null)', bs.status === 200 && bs.json.proposal_billing === null && Array.isArray(bs.json.workorders), bs.json.proposal_billing);
}
// ═══ 7. findings of the independent review (Dec 30 2026) ═══
const two = () => [
  { ID: '6', Scope_ID: '17', Signature_ID: '8', Label: 'Deposit', Percent: '40', Trigger: 'upfront', Sequence: '1', Customer_Amount: '1000', Vendor_Amount: '700', Status: 'pending', Active: 'TRUE', Vendor_Paid_At_This_Milestone: 'TRUE' },
  { ID: '7', Scope_ID: '17', Signature_ID: '8', Label: 'Materials', Percent: '60', Trigger: 'upfront', Sequence: '2', Customer_Amount: '1450', Vendor_Amount: '1000', Status: 'pending', Active: 'TRUE', Vendor_Paid_At_This_Milestone: 'TRUE' }];
seed({ status: 'Complete', milestones: two() });
{
  await billMs(['6', '7'], { vendor_bill: 'defer' });
  t('vendor share set aside: his invoice stays on Review Bills', bill().Status === 'submitted' && wo().Status === 'Invoiced', [bill(), wo()]);
  t('...and the summary says how much of it has no bill', (await summary()).rows[0].vendor_unbilled === 1700);
  await billMs(['6'], { vendor_only: true }); t('one share billed: still stays', bill().Status === 'submitted');
  await billMs(['7'], { vendor_only: true }); t('last share billed: now it leaves', bill().Status === 'reviewed', bill());
  const p = await payables(), rows = p.rows.filter(x => x.wo_id === 'WO-1310');
  t('one invoice, two vendor bills: BOTH are on Who To Pay with their own amounts', rows.length === 2 && rows.map(x => x.vendor_cost).sort((a, b) => a - b).join() === '700,1000' && new Set(rows.map(x => x.bill_id)).size === 2, rows);
  pay('Invoice', ms('6').QB_Invoice_ID); pay('Bill', ms('6').QB_Bill_ID); await sync(); t('one of the two bills unpaid: not Paid', wo().Status === 'Invoiced');
  pay('Bill', ms('7').QB_Bill_ID); await sync(); t('both paid: Paid', wo().Status === 'Paid');
}
seed({ status: 'Complete' });
{ await billMs(['6'], { vendor_bill: 'defer' }); await billMs(['7']);
  t('deposit share never billed: billing the final does not retire his $1,700 invoice', bill().Status === 'submitted', bill()); }
const today = new Date().toISOString().slice(0, 10);
const otherIr = [{ ID: '5', Bill_ID: '9', WO_ID: 'WO-1310', Vendor_ID: '4', Vendor_Cost: '100', Customer_Total: '150', Active: 'TRUE', QB_Invoice_ID: '900', QB_Bill_ID: '901', QB_Invoice_Status: 'sent', Approved_Date: today }];
const otherPaid = () => { qb.Invoice.set('900', { Id: '900', DocNumber: 'x', TotalAmt: 150, Balance: 0 }); qb.Bill.set('901', { Id: '901', DocNumber: 'y', TotalAmt: 100, Balance: 0 }); };
seed({ status: 'Complete', irs: otherIr }); otherPaid();
{ await sync(); t("nothing billed on the proposal: another vendor's paid bill does not close the job", wo().Status === 'Complete', wo()); }
const S2 = { moreScopes: [{ ID: '18', Property_ID: '121', Title: 'Extra', Status: 'signed', WO_ID: 'WO-1310', Vendor_ID: '3', Active: 'TRUE', Line_Items: '[]' }],
  moreSigs: [{ ID: '9', Scope_ID: '18', Signer_Name: 'Tyler', Signed_Date: '2026-12-20', Signed_TS: '2026-12-20T00:00:00Z', Subtotal: '500', Deposit_Amount: '250', Vendor_Cost_Total: '300', Selections_JSON: '{}', Status: 'Signed', Active: 'TRUE' }] };
seed({ status: 'Complete', ...S2 });
{ await billMs(['6', '7']); t('a second proposal still open: not Invoiced', wo().Status === 'Complete');
  for (const k of ['6', '7']) { pay('Invoice', ms(k).QB_Invoice_ID); pay('Bill', ms(k).QB_Bill_ID); } await sync(); t('...and not Paid', wo().Status === 'Complete'); }
seed({ status: 'In Progress', milestones: one('upfront'), bills: [] });
{ await billMs(['6']); pay('Invoice', ms('6').QB_Invoice_ID); pay('Bill', ms('6').QB_Bill_ID); await sync(); t('paid 100% up front on both sides but still running: not Paid', wo().Status === 'In Progress'); }
seed({ status: 'Complete', bills: [] });
{ await billMs(['6', '7']); pay('Invoice', ms('6').QB_Invoice_ID); Object.assign(qb.Bill.get(ms('6').QB_Bill_ID), { TotalAmt: 0, Balance: 0 }); await sync(); t('a voided vendor bill ($0) is not a paid one', wo().Status === 'Invoiced'); }
seed({ status: 'Complete', bills: [] });
{ await billMs(['6', '7']); pay('Invoice', ms('6').QB_Invoice_ID); pay('Bill', ms('6').QB_Bill_ID); for (const k of ['6', '7']) { pay('Invoice', ms(k).QB_Invoice_ID); pay('Bill', ms(k).QB_Bill_ID); }
  tabs.get('Invoice_Review').push(['5', '9', 'WO-1310', '4', 'Other', '100', '150', 'TRUE', '900', '901', 'sent', today]);
  qb.fault = '900'; const y = await sync(); qb.fault = '';
  t('a QuickBooks error body on another bill: not Paid, and reported', wo().Status === 'Invoiced' && y.warnings.some(w => /batch_fetch/.test(JSON.stringify(w))), y.warnings); }
// billed the normal way in full ("not part of a proposal"): no label, no second invoice, closes like any job
for (const [total, settled] of [['2450', true], ['150', false]]) {
  seed({ status: 'Invoiced', bills: [], irs: [{ ID: '5', Bill_ID: '9', WO_ID: 'WO-1310', Vendor_ID: '3', Vendor_Cost: '100', Customer_Total: total, Active: 'TRUE', QB_Invoice_ID: '900', QB_Bill_ID: '901', QB_Invoice_Status: 'sent', Approved_Date: today, Proposal_Applied: 'SKIPPED' }] }); otherPaid();
  const s = await summary(); await sync();
  t(settled ? 'whole price invoiced the normal way: no label, and it closes' : 'a small extra-work invoice leaves the proposal open', (s.rows.length === 0) === settled && wo().Status === (settled ? 'Paid' : 'Invoiced'), [s.rows, wo().Status]);
}
// the vendor bill is on the review record only
seed({ status: 'Complete', bills: [] });
{ qb.failBill = true; await billMs(['6', '7']); qb.failBill = false; const inv = ms('6').QB_Invoice_ID, n = qb.posts.length;
  tabs.get('Invoice_Review').push(['5', '9', 'WO-1310', '3', 'Cesar', '1700', '2450', 'TRUE', inv, '901', 'sent', today]);
  const v = await billMs(['6'], { vendor_only: true }); t('a share already billed on the review record is refused, nothing sent', v.status === 409 && qb.posts.length === n, v.json);
  t('...and is not called unbilled', (await summary()).rows[0].vendor_unbilled === 0); }

// older 50/50 signature: book the final, then undo it
seed({ status: 'In Progress', milestones: [] });
{
  const a = await call('POST', '/scope-proposal/book', { id: '8' }); t('older proposals: the deposit does not mark the job Invoiced', a.json.ok && wo().Status === 'In Progress', a.json);
  const f = await call('POST', '/scope-proposal/book-final', { id: '8' }); t('older proposals: the final does, and his invoice leaves', f.json.ok && wo().Status === 'Invoiced' && bill().Status === 'reviewed', [f.json, wo().Status, bill()]);
  const p = await payables(); t('older proposals: both halves listed once each', p.rows.length === 2 && p.rows.find(x => x.phase === 'final').is_final === true, p.rows);
  const u = await call('POST', '/scope-proposal/unbook-final', { id: '8' }); t('undoing the final puts the status and his invoice back', u.json.ok && wo().Status === 'In Progress' && bill().Status === 'submitted', [u.json, wo().Status, bill()]);
}

// a regular job with no proposal closes exactly as before: on the vendor bill
seed({ status: 'Accepted', bills: [], moreWOs: [{ ID: 'WO-1', Property_ID: '121', Vendor_ID: '4', Status: 'Invoiced' }], irs: [{ ID: '5', Bill_ID: '9', WO_ID: 'WO-1', Vendor_ID: '4', Vendor_Cost: '100', Customer_Total: '150', Active: 'TRUE', QB_Invoice_ID: '900', QB_Bill_ID: '901', QB_Invoice_Status: 'sent', Approved_Date: new Date().toISOString().slice(0, 10) }] });
{ qb.Invoice.set('900', { Id: '900', DocNumber: 'x', TotalAmt: 150, Balance: 150 }); qb.Bill.set('901', { Id: '901', DocNumber: 'y', TotalAmt: 100, Balance: 0 }); await sync(); t('regular jobs are unchanged', wo('WO-1').Status === 'Paid', wo('WO-1')); }

console.error = origErr; console.warn = origWarn;
console.log(`proposal-billing-stage: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
