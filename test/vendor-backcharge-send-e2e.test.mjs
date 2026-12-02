// Oct 26 2026 - WO-1253 end to end: the REAL worker.js over a fake Google Sheets and a fake QuickBooks.
// Cesar Diaz (vendor 3, instant pay), estimate $460 (already Converted into a proposal), $200 deposit paid by hand,
// then the final vendor bill. Proves, through the real routes: the deposit bill ($200 - $10 fee), the cap, the automatic
// deduction on the final vendor bill ($460 - $200 - $10 = $250), Deposit_Applied flipping only after QuickBooks returns the
// bill id, a retry never deducting twice, and no Vendor_Bills row for the deposit.
// Run: node test/wo-deposit-e2e.test.mjs
// Dec 2 2026 - vendor back-charges through the REAL send routes: the real worker.js over a fake Google Sheets and a fake QuickBooks
// (harness copied from wo-deposit-e2e.test.mjs). Cesar Diaz, estimate/bill $460 (instant pay), a pending $100 back-charge on the WO.
// Proves, through POST /qb/send-invoice: the preview shows the negative line, the real vendor bill carries ONE visible negative
// back-charge line next to the instant-pay fee (fee sized on what is left), the back-charge is marked applied only after
// QuickBooks returns the bill id, the customer invoice is untouched, a failed bill leaves it pending, a retry deducts exactly once,
// the $0 floor leaves the remainder on the row, and an unreadable back-charge tab REFUSES the send with nothing written.
// Dec 2 2026 (two-phase claim): sections 8-11 prove a back-charge is 'applying' before QuickBooks is written, released if the bill fails, never taken twice if the
// final 'applied' marking fails, never sent when the claim cannot be saved, and that the admin-only /backcharge/resolve settles a stuck row both ways.
// Run: node test/vendor-backcharge-send-e2e.test.mjs
import fs from 'fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, extra) => { if (c) pass++; else { fail++; console.log('FAIL:', n, extra === undefined ? '' : JSON.stringify(extra).slice(0, 600)); } };

const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
const tabs = new Map();
let failTab = '';
let failWrite = null;   // (tabName, flatValues) => true makes that Sheets write fail (500)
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
    if (failTab === n) return gerr(500, 'fake sheets: ' + n + ' is unreadable');
    const rows = tabs.get(n);
    if (m[2] && /^(1:1|A1:[A-Z]+1)$/.test(m[2])) return { values: rows.slice(0, 1).map(r => r.slice()) };
    return { range: n, values: rows.map(r => r.slice()) };
  }
  if (failWrite && method === 'PUT' && (m = /^\/values\/([^!:?]+)!/.exec(path)) && failWrite(decodeURIComponent(m[1]), [].concat(...body.values))) return gerr(500, 'fake sheets: write refused');
  if (failWrite && method === 'POST' && path === '/values:batchUpdate' && body.data.some(d => failWrite(d.range.split('!')[0], [].concat(...d.values)))) return gerr(500, 'fake sheets: write refused');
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

// ── fake QuickBooks ──
const qb = { posts: [], seq: 700, failBill: false };
function qbHandle(method, url, body) {
  const path = url.replace(/^https:\/\/[^/]+\/v3\/company\/[^/]+\//, '');
  if (method === 'POST' && path.startsWith('bill')) {
    qb.posts.push({ kind: 'bill', body });
    if (qb.failBill) return { Fault: { Error: [{ Message: 'fake bill failure' }] } };
    const id = String(++qb.seq); return { Bill: { Id: id, DocNumber: 'BILL-' + id } };
  }
  if (method === 'POST' && path.startsWith('invoice')) { qb.posts.push({ kind: 'invoice', body }); const id = String(++qb.seq); return { Invoice: { Id: id, DocNumber: 'INV-' + id } }; }
  if (method === 'POST') { qb.posts.push({ kind: 'other:' + path, body }); return {}; }
  if (path.includes('from Term') || path.includes('from%20Term')) return { QueryResponse: { Term: [{ Id: '1', Name: 'Due on receipt', DueDays: 0 }] } };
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
function seed(extraWo) {
  tabs.clear(); qb.posts.length = 0; qb.failBill = false;
  tab('Config', ['Key', 'Value'], [{ Key: 'admin_phone', Value: '+15555550100' }]);
  tab('Ops_Telemetry', ['ID', 'Timestamp', 'Source', 'Session_Id', 'Job_Type', 'Skill_Or_Endpoint', 'Tier_Requested', 'Model_Used', 'Escalated', 'Tokens_In', 'Tokens_Out', 'Est_Cost', 'Latency_ms', 'Success', 'Confidence', 'Human_Corrected', 'Notes'], []);
  tab('Work_Orders', ['ID', 'Property_ID', 'Unit_ID', 'Vendor_ID', 'Trade', 'Description', 'Status', 'Type', 'Scope_ID', 'Deposit_Amount', 'Deposit_Vendor_ID', 'Deposit_Approved_Date', 'Deposit_Notes', 'Deposit_Applied', 'Deposit_QB_Bill_ID', 'Deposit_QB_Bill_Number'],
    [Object.assign({ ID: 'WO-1253', Property_ID: '94', Vendor_ID: '3', Trade: 'General', Description: 'Repair', Status: 'Assigned' }, extraWo || {})]);
  tab('Properties', ['ID', 'Address', 'Owner_ID', 'QBO_Customer_ID'], [{ ID: '94', Address: '411 West 23rd St', Owner_ID: 'O1' }]);
  tab('Owners', ['ID', 'Billing_Name', 'Company', 'Billing_Email', 'QBO_Customer_ID'], [{ ID: 'O1', Billing_Name: 'Owner One', Billing_Email: 'o@example.com', QBO_Customer_ID: '55' }]);
  tab('Units', ['ID', 'Unit_Label'], []);
  tab('Vendors', ['ID', 'Name', 'QBO_Vendor_ID', 'In_House', 'Language'], [{ ID: '3', Name: 'Cesar Diaz', QBO_Vendor_ID: '77' }]);
  tab('Estimates', ['ID', 'WO_ID', 'Version', 'Subtotal', 'Status'], [{ ID: '31', WO_ID: 'WO-1253', Version: '1', Subtotal: '460', Status: 'Converted' }]);
  tab('Vendor_Bills', ['ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Active', 'Bill_Type', 'Labor_Total', 'Flat_Rate', 'Receipts_JSON', 'Truck_Stock', 'Standalone'],
    [{ ID: '9', WO_ID: 'WO-1253', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Active: 'TRUE', Bill_Type: 'flat', Flat_Rate: '460' }]);
  tab('Invoice_Review', ['ID', 'Bill_ID', 'WO_ID', 'Vendor_ID', 'Vendor_Name', 'Vendor_Cost', 'Customer_Total', 'Active', 'QB_Invoice_ID', 'QB_Bill_ID', 'QB_Invoice_Status', 'Approved_Date', 'Own_Material_IDs'],
    [{ ID: '5', Bill_ID: '9', WO_ID: 'WO-1253', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Vendor_Cost: '460', Customer_Total: '655', Active: 'TRUE', QB_Invoice_Status: 'pending', Approved_Date: '2026-10-26' }]);
  for (const n of ['Time_Entries', 'Receipts', 'Scopes', 'Scope_Signatures', 'Payment_Milestones', 'Instant_Fee_Credit', 'Vendor_Backcharges']) tab(n, ['ID', 'WO_ID', 'Vendor_ID', 'Scope_ID', 'Active'], []);
}
const BC_H = ['ID','WO_ID','Vendor_ID','Vendor_Name','Hours','Rate','Amount','Description','Private_Note','Time_Entry_IDs','Status','Applied_Amount','Unapplied_Amount','QB_Bill_ID','QB_Bill_Number','Created_By','Created_Date','Applied_Date','Voided_Date','Active','Claim_Ref','Claim_Date'];
const seedBc = (rows) => tab('Vendor_Backcharges', BC_H, rows.map(r => Object.assign({ WO_ID: 'WO-1253', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Status: 'pending', Active: 'TRUE', Description: 'Work completed by Brett, included in estimate' }, r)));
const wo = () => read('Work_Orders').find(r => r.ID === 'WO-1253');
const billLines = (i) => qb.posts.filter(p => p.kind === 'bill')[i].body.Line;
const sum = (lines) => Math.round(lines.reduce((a, l) => a + l.Amount, 0) * 100) / 100;

// The review row keeps the sheet columns the first send creates (the Hub's ensureColumns cache would not re-create them after a re-seed), so later
// scenarios put the SAME row back to 'never sent' instead of re-seeding the tab.
function resetIr() {
  qb.posts.length = 0; qb.failBill = false;
  const ir = tabs.get('Invoice_Review'), h = ir[0];
  for (const [k, v] of Object.entries({ QB_Invoice_ID: '', QB_Bill_ID: '', QB_Invoice_Status: 'pending', QB_Invoice_Number: '', QB_Bill_Number: '', Instant_Fee: '', Instant_Pay: '', Instant_Pad: '' })) { const i = h.indexOf(k); if (i >= 0) ir[1][i] = v; }
}

// ═══ 1. preview, then the real send ═══
seed(); seedBc([{ ID: '1', Hours: '1.18', Rate: '85', Amount: '100.00', Private_Note: 'SECRET skipped item 9' }]);
{
  const before = qb.posts.length;
  const pv = await call('POST', '/qb/send-invoice', { id: '5', preview_only: true });
  const p = pv.json.preview;
  t('preview exists', !!p, pv.json);
  if (p) {
    t('preview lists the back-charge and its total', p.bill.backcharge_total === 100 && p.bill.backcharges.length === 1 && p.bill.backcharge_unapplied === 0, p.bill);
    t('preview vendor lines: -100 back-charge then -10 fee (fee on the $360 left)', p.fee.lines.length === 2 && p.fee.lines[0].type === 'backcharge' && p.fee.lines[0].amount === -100 && p.fee.lines[1].amount === -10, p.fee.lines);
    t('preview bill total is $350 and a warning says the back-charge comes off', p.bill.total === 350 && (p.warnings || []).some(w => /Back-charge: \$100\.00 will come off/.test(w)), { total: p.bill.total, w: p.warnings });
    t('preview customer invoice is untouched ($655)', p.invoice.total === 655);
  }
  t('preview wrote nothing: no QuickBooks call, row still pending', qb.posts.length === before && read('Vendor_Backcharges')[0].Status === 'pending');
}

// ═══ 2. a failed bill leaves it pending; the retry deducts exactly once ═══
{
  qb.failBill = true;
  const bad = await call('POST', '/qb/send-invoice', { id: '5' });
  t('bill failure is reported, not hidden', bad.json.ok === false && (bad.json.errors || []).some(e => /^Bill/.test(e)), bad.json);
  t('back-charge still pending after a failed bill', read('Vendor_Backcharges')[0].Status === 'pending' && read('Vendor_Backcharges')[0].QB_Bill_ID === '', read('Vendor_Backcharges'));
  qb.failBill = false;
  const bills0 = qb.posts.filter(p => p.kind === 'bill').length;
  const ok = await call('POST', '/qb/send-invoice', { id: '5' });
  t('retry succeeds', ok.json.ok === true && !!ok.json.bill_id, ok.json);
  const lines = qb.posts.filter(p => p.kind === 'bill').slice(bills0)[0].body.Line;
  t('real vendor bill lines: $460, -$100 back-charge, -$10 fee', lines.length === 3 && lines[0].Amount === 460 && lines[1].Amount === -100 && /^Back-charge/.test(lines[1].Description) && lines[2].Amount === -10, lines);
  t('the vendor-visible line never carries the private note', !JSON.stringify(lines).includes('SECRET'));
  t('real vendor bill adds up to $350', sum(lines) === 350);
  const row = read('Vendor_Backcharges')[0];
  t('back-charge marked applied AFTER the bill id came back, with bill id + number + amounts', row.Status === 'applied' && row.QB_Bill_ID === ok.json.bill_id && row.QB_Bill_Number === ok.json.bill_number && row.Applied_Amount === '100.00' && row.Unapplied_Amount === '0.00', row);
  t('customer invoice went out at $655 with no back-charge line', qb.posts.filter(p => p.kind === 'invoice').every(p => sum(p.body.Line) === 655));
  t('a success warning names the deduction', (ok.json.warnings || []).some(w => /Back-charge: \$100\.00 deducted/.test(w)), ok.json.warnings);
  const again = await call('POST', '/qb/send-invoice', { id: '5' });
  t('sending again is a no-op (already sent): no second bill, no second deduction', again.json.already_sent === true && qb.posts.filter(p => p.kind === 'bill').length === bills0 + 1, again.json);
}

// ═══ 3. the $0 floor: a back-charge bigger than the bill leaves the rest on the row ═══
resetIr(); seedBc([{ ID: '1', Amount: '600.00', Hours: '', Rate: '' }]);
{
  await call('POST', '/qb/send-invoice', { id: '5', preview_only: true });   // a preview lets the sheet columns materialize, as it does in the real Hub
  const r = await call('POST', '/qb/send-invoice', { id: '5' });
  t('send succeeds', r.json.ok === true, r.json);
  const lines = qb.posts.filter(p => p.kind === 'bill')[0].body.Line;
  t('only $460 comes off (bill never below $0): lines are $460 and -$460', lines[0].Amount === 460 && lines[1].Amount === -460 && sum(lines) === 0, lines);
  const row = read('Vendor_Backcharges')[0];
  t('applied $460, unapplied $140 stays on the row and is warned about', row.Applied_Amount === '460.00' && row.Unapplied_Amount === '140.00' && (r.json.warnings || []).some(w => /\$140\.00 of back-charges did not fit/.test(w)), { row, w: r.json.warnings });
}

// ═══ 4. an unreadable back-charge tab REFUSES the send: nothing reaches QuickBooks ═══
resetIr(); seedBc([{ ID: '1', Amount: '100.00' }]);
{
  failTab = 'Vendor_Backcharges';
  const r = await call('POST', '/qb/send-invoice', { id: '5' });
  t('single send refused with 503 and a plain explanation', r.status === 503 && r.json.ok === false && /Back-charges could not be read/.test(r.json.error), r);
  t('nothing was posted to QuickBooks (no invoice, no bill)', qb.posts.length === 0, qb.posts);
  const pv = await call('POST', '/qb/send-invoice', { id: '5', preview_only: true });
  t('the preview still renders but warns loudly that a deduction may be missing', !!pv.json.preview && (pv.json.preview.warnings || []).some(w => /Could not read this vendor's back-charges/.test(w)), pv.json);
  failTab = '';
}

// ═══ 5. no back-charges: the bill is exactly what it was before this feature ═══
resetIr(); seedBc([]);
{
  await call('POST', '/qb/send-invoice', { id: '5', preview_only: true });
  const r = await call('POST', '/qb/send-invoice', { id: '5' });
  const lines = qb.posts.filter(p => p.kind === 'bill')[0].body.Line;
  t('no back-charge: lines are $460 and the -$10 fee only', r.json.ok === true && lines.length === 2 && lines[0].Amount === 460 && lines[1].Amount === -10, lines);
}

// ═══ 6. another vendor's / another WO's / a voided back-charge is never taken ═══
resetIr(); seedBc([{ ID: '1', Amount: '100.00', Vendor_ID: '99' }, { ID: '2', Amount: '100.00', WO_ID: 'WO-9999' }, { ID: '3', Amount: '100.00', Status: 'void', Active: 'FALSE' }]);
{
  await call('POST', '/qb/send-invoice', { id: '5', preview_only: true });
  const r = await call('POST', '/qb/send-invoice', { id: '5' });
  const lines = qb.posts.filter(p => p.kind === 'bill')[0].body.Line;
  t('only this WO + this vendor + pending rows count: bill untouched', r.json.ok === true && lines.length === 2 && read('Vendor_Backcharges').every(x => x.Status !== 'applied'), { lines, rows: read('Vendor_Backcharges') });
}

// ═══ 7. combined invoice, two bills to the SAME vendor: each pending back-charge is taken ONCE, never by both bills ═══
function setRow(tabName, rowIdx, vals) { const tb = tabs.get(tabName), h = tb[0]; while (tb.length <= rowIdx) tb.push(h.map(() => '')); for (const [k, v] of Object.entries(vals)) { const i = h.indexOf(k); if (i >= 0) tb[rowIdx][i] = v; } }
function twoRows(costA, costB) {
  resetIr();
  setRow('Vendor_Bills', 1, { ID: '9', WO_ID: 'WO-1253', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Active: 'TRUE', Bill_Type: 'flat', Flat_Rate: String(costA) });
  setRow('Vendor_Bills', 2, { ID: '10', WO_ID: 'WO-1253', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Active: 'TRUE', Bill_Type: 'flat', Flat_Rate: String(costB) });
  setRow('Invoice_Review', 1, { ID: '5', Bill_ID: '9', WO_ID: 'WO-1253', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Vendor_Cost: String(costA), Customer_Total: String(costA + 50), Active: 'TRUE', QB_Invoice_Status: 'pending', Approved_Date: '2026-10-26' });
  setRow('Invoice_Review', 2, { ID: '6', Bill_ID: '10', WO_ID: 'WO-1253', Vendor_ID: '3', Vendor_Name: 'Cesar Diaz', Vendor_Cost: String(costB), Customer_Total: String(costB + 50), Active: 'TRUE', QB_Invoice_Status: 'pending', Approved_Date: '2026-10-26' });
}
twoRows(100, 300); seedBc([{ ID: '1', Amount: '100.00' }, { ID: '2', Amount: '150.00' }]);
{
  await call('POST', '/qb/send-invoice', { id: '5', preview_only: true });
  twoRows(100, 300);
  const r = await call('POST', '/qb/send-invoice', { id: '5' });
  t('combined send succeeds with two vendor bills', r.json.ok === true && qb.posts.filter(p => p.kind === 'bill').length === 2, r.json);
  const bills = qb.posts.filter(p => p.kind === 'bill').map(p => p.body.Line);
  const bcLines = bills.flatMap(l => l.filter(x => /^Back-charge/.test(x.Description || '')));
  t('each back-charge appears on exactly ONE bill (no double deduction): -$100 and -$150', bcLines.length === 2 && bcLines.map(x => x.Amount).sort((a, b) => a - b).join() === '-150,-100', bills);
  const rows = read('Vendor_Backcharges');
  t('both rows marked applied with a bill id, each used once', rows.every(x => x.Status === 'applied' && !!x.QB_Bill_ID) && new Set(rows.map(x => x.QB_Bill_ID)).size === 2, rows);
  t('no vendor bill went below $0', bills.every(l => sum(l) >= 0), bills.map(sum));
}
twoRows(100, 300); seedBc([{ ID: '1', Amount: '100.00' }]);
{
  failTab = 'Vendor_Backcharges';
  const r = await call('POST', '/qb/send-invoice', { id: '5' });
  t('combined send REFUSED (503) when back-charges are unreadable; nothing posted', r.status === 503 && r.json.ok === false && /Back-charges could not be read/.test(r.json.error) && qb.posts.length === 0, r);
  failTab = '';
}

console.error = origErr; console.warn = origWarn;
globalThis.fetch = realFetch; globalThis.setTimeout = _realSetTimeout; Date.now = _realNow;
console.log(`\nvendor-backcharge-send-e2e: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
