// Dec 14 2026: (1) Who To Pay must not drop an unpaid vendor bill because it was approved more than `days` ago
// (WO-1093, Eddie Smith, $1,775: owner paid, vendor not, row vanished on day 91). (2) A vendor bill's Invoice_Description
// (what the customer reads on the invoice line) is shown on the Review Bills card and the work order bill cards, and the
// invoice memo box shows it instead of the work order's own text.
// Extracts the REAL qbPayables out of worker.js and runs it against in-memory fakes (same convention as
// test/deposit-paid-who-to-pay.test.mjs). QuickBooks / Sheets / telemetry are mocked.
import fs from 'fs';
const wsrc = fs.readFileSync('worker.js', 'utf8');
const isrc = fs.readFileSync('index.html', 'utf8');
function grab(src, sig) {
  const start = src.indexOf(sig);
  if (start < 0) throw new Error('not found: ' + sig);
  const open = src.indexOf('{', start);
  let depth = 0, i = open;
  for (; i < src.length; i++) { if (src[i] === '{') depth++; else if (src[i] === '}') { depth--; if (!depth) break; } }
  return src.slice(start, i + 1);
}
let pass = 0, fail = 0;
const t = (n, c, extra) => { if (c) pass++; else { fail++; console.log('  FAIL:', n, extra !== undefined ? JSON.stringify(extra).slice(0, 400) : ''); } };

// ── (1) qbPayables window ────────────────────────────────────────────────────
const qbpSrc = ['function qbEscape(', 'async function qbFindLikelyUnlinkedPayment(', 'function depositMilestoneForSignature(', 'function firstMilestoneForSignature(', 'async function logAndCollectError(', 'function parseHolidayMap(', 'function nextBusinessDay(', 'function etDateString(', 'function paymentClearDaysMap(', 'function classifyPaymentMethod(', 'function addBusinessDays(', 'function summarizeInvoicePayments(', 'async function qbLoadInvoicePayments(', 'function vendorBillPaymentIds(', 'function vendorBillPaidDate(', 'function money2(', 'function isTrueish(', 'async function qbPayables(']
  .map(sg => { try { return grab(wsrc, sg); } catch (e) { return grab(wsrc, sg.replace('async ', '')); } }).join('\n');
const day = 86400000;
const old = new Date(Date.now() - 119 * day).toISOString().slice(0, 10);
const recent = new Date(Date.now() - 10 * day).toISOString().slice(0, 10);
const IR = [
  // old, owner paid, vendor NOT paid -> must be on the page as PAY THE VENDOR
  { ID: '43', WO_ID: 'WO-1093', Vendor_ID: '5', Vendor_Name: 'Eddie Smith', QB_Invoice_ID: '7606', QB_Bill_ID: '7607', Customer_Total: '2250', Vendor_Cost: '1775', Approved_Date: old, Active: 'TRUE', Payable_State: 'PAY THE VENDOR' },
  // old, last check said settled -> stays out (no extra QuickBooks reads for history)
  { ID: '42', WO_ID: 'WO-1124', Vendor_ID: '5', QB_Invoice_ID: '7604', QB_Bill_ID: '7605', Customer_Total: '465', Approved_Date: old, Active: 'TRUE', Payable_State: 'vendor paid' },
  { ID: '37', WO_ID: 'WO-1119', Vendor_ID: '1', QB_Invoice_ID: '7597', QB_Bill_ID: '', Customer_Total: '150', Approved_Date: old, Active: 'TRUE', Payable_State: 'nothing to pay', QB_In_House: 'TRUE' },
  // old, never checked (blank state) -> in (could be owed)
  { ID: '90', WO_ID: 'WO-9001', Vendor_ID: '5', QB_Invoice_ID: '9101', QB_Bill_ID: '9102', Customer_Total: '100', Approved_Date: old, Active: 'TRUE', Payable_State: '' },
  // old but withdrawn -> out
  { ID: '91', WO_ID: 'WO-9002', Vendor_ID: '5', QB_Invoice_ID: '9201', QB_Bill_ID: '9202', Customer_Total: '100', Approved_Date: old, Active: 'FALSE', Payable_State: 'PAY THE VENDOR' },
  // recent settled -> in (inside the window, unchanged behaviour)
  { ID: '92', WO_ID: 'WO-9003', Vendor_ID: '5', QB_Invoice_ID: '9301', QB_Bill_ID: '9302', Customer_Total: '100', Approved_Date: recent, Active: 'TRUE', Payable_State: 'vendor paid' },
];
const INV = { '7606': { Id: '7606', Balance: 0, TotalAmt: 2250, DocNumber: '1665' }, '7604': { Id: '7604', Balance: 0, TotalAmt: 465 }, '7597': { Id: '7597', Balance: 0, TotalAmt: 150 },
  '9101': { Id: '9101', Balance: 100, TotalAmt: 100 }, '9201': { Id: '9201', Balance: 0, TotalAmt: 100 }, '9301': { Id: '9301', Balance: 0, TotalAmt: 100 } };
const BILL = { '7607': { Id: '7607', Balance: 1775, TotalAmt: 1775, DocNumber: 'WO-1093' }, '7605': { Id: '7605', Balance: 0, TotalAmt: 325 },
  '9102': { Id: '9102', Balance: 50, TotalAmt: 50 }, '9202': { Id: '9202', Balance: 50, TotalAmt: 50 }, '9302': { Id: '9302', Balance: 0, TotalAmt: 50 } };
const queried = { Invoice: [], Bill: [] };
function idsIn(path) { const m = decodeURIComponent(path).match(/Id in \(([^)]*)\)/); return m ? m[1].split(',').map(x => x.replace(/'/g, '').trim()) : []; }
const stubs = {
  fetchTabs: async (e, tabs) => tabs.map(x => (x === 'Invoice_Review' ? IR : x === 'Vendors' ? [{ ID: '5', QBO_Vendor_ID: '294' }, { ID: '1' }] : [])),
  fetchTab: async () => [],
  paymentMilestonesTab: async () => {}, logTelemetry: async () => {},
  fetchConfig: async () => ({ US_HOLIDAYS: new Date().getFullYear() + '-12-25:Christmas Day' }),
  qbAccessToken: async () => 't',
  qbApi: async (e, path) => {
    const p = decodeURIComponent(path);
    if (/from Invoice where Id in/.test(p)) { const ids = idsIn(path); queried.Invoice.push(...ids); return { QueryResponse: { Invoice: ids.map(i => INV[i]).filter(Boolean) } }; }
    if (/from Bill where Id in/.test(p)) { const ids = idsIn(path); queried.Bill.push(...ids); return { QueryResponse: { Bill: ids.map(i => BILL[i]).filter(Boolean) } }; }
    return { QueryResponse: {} };
  },
  qbVendorDisplayName: () => 'Eddie Smith', vendorTermLabel: () => 'x', json: b => b,
  scopeSigVendorBillAmount: () => ({ amount: 0 }), scopeSigSkipIsInHouse: () => false,
};
const names = Object.keys(stubs);
const qbPayablesFn = new Function(...names, qbpSrc + '\nreturn qbPayables;')(...names.map(n => stubs[n]));
const res = await qbPayablesFn({}, new URL('http://x/?days=90'));
const rowOf = wo => (res.rows || []).find(r => r.wo_id === wo);
t('WO-1093 approved 119 days ago, owner paid, vendor unpaid -> on the page as PAY THE VENDOR', rowOf('WO-1093') && rowOf('WO-1093').state === 'PAY THE VENDOR', res.rows && res.rows.map(r => [r.wo_id, r.state]));
t('old row never checked (blank Payable_State) -> still on the page', !!rowOf('WO-9001'));
t('old row last checked as vendor paid -> left out, and its invoice/bill are not even read from QuickBooks', !rowOf('WO-1124') && !queried.Invoice.includes('7604') && !queried.Bill.includes('7605'));
t('old in-house "nothing to pay" row -> left out', !rowOf('WO-1119'));
t('withdrawn (Active FALSE) row -> left out however it is labelled', !rowOf('WO-9002'));
t('recent settled row -> still in (inside the window, unchanged)', rowOf('WO-9003') && rowOf('WO-9003').state === 'vendor paid');
t('only the filter changed: candidates still require a QuickBooks invoice id', grab(wsrc, 'async function qbPayables(').includes("if (!(ir.QB_Invoice_ID || '').trim()) return false;"));

// ── (2) vendor Invoice_Description visible + memo default ────────────────────
const helper = new Function(grab(isrc, 'function renderVendorText(') + '\nfunction esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}\n' + grab(isrc, 'function irVendorInvoiceDescHtml(') + '\nreturn irVendorInvoiceDescHtml;')();
t('helper shows the vendor text with an invoice label', /GOES ON THE INVOICE LINE/.test(helper({ Invoice_Description: 'Purged ice maker line' })) && /Purged ice maker line/.test(helper({ Invoice_Description: 'Purged ice maker line' })));
t('helper renders nothing when there is no description (old cards unchanged)', helper({ Invoice_Description: '' }) === '' && helper({}) === '' && helper(null) === '');
t('helper escapes vendor text', !/<script>/.test(helper({ Invoice_Description: '<script>x</script>' })));
t('Review Bills card includes it', /noteLine \+= irVendorInvoiceDescHtml\(b\);/.test(isrc));
t('both work order bill cards include it', (isrc.match(/irVendorInvoiceDescHtml\(bill\) \+/g) || []).length === 2);

const refresh = grab(isrc, 'function invRefreshMemoDefault(');
const compose = grab(isrc, 'function invComposeMemo(');
function runRefresh({ box, bill, wo, auto }) {
  const doc = { el: { value: box } };
  const f = new Function('document', 'state', '_invWO', '_invBill', '_invAllTime', '_invAutoMemo', 'safeArray', 'enOnly',
    compose + '\n' + refresh + '\nreturn invRefreshMemoDefault;')(
    { getElementById: () => doc.el }, { workorders: [wo] }, { ir0: wo.ID }, { ir0: bill }, { ir0: [] }, auto, a => Array.isArray(a) ? a : [], s => String(s || ''));
  f('ir0');
  return doc.el.value;
}
const wo1147 = { ID: 'WO-1147', Description: 'Leak coming from bathroom HVAC vent.', Invoice_Memo: 'Leak coming from bathroom HVAC vent.' };
t('memo box drawn with the work order text is replaced by the vendor description (what the invoice line really says)',
  runRefresh({ box: wo1147.Invoice_Memo, bill: { ID: '98', Invoice_Description: 'Removed and remounted water heater' }, wo: wo1147, auto: {} }) === 'Removed and remounted water heater');
t('memo text Brett typed in this session is never overwritten',
  runRefresh({ box: 'My own words', bill: { ID: '98', Invoice_Description: 'Removed and remounted water heater' }, wo: wo1147, auto: {} }) === 'My own words');
t('bill with no vendor description: work order text stays (old behaviour)',
  runRefresh({ box: wo1147.Invoice_Memo, bill: { ID: '98', Invoice_Description: '' }, wo: wo1147, auto: {} }) === wo1147.Invoice_Memo);

console.log(`payables-old-unpaid-and-vendor-desc: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
