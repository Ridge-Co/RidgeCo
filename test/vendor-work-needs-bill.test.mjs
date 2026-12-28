// Dec 28 2026 (WO-1224): an outside vendor's hours were invoiced to the owner as Brett's own wage, no vendor bill was made, and Who To Pay said
// "nothing to pay". Runs the REAL functions from worker.js / index.html against in-memory fakes. Sheets, QuickBooks and Twilio are mocked.
import fs from 'fs';
const w = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8'), h = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
function grab(src, sig) {
  const s = src.indexOf(sig); if (s < 0) throw new Error('not found: ' + sig);
  let d = 0, i = src.indexOf('{', src.indexOf(')', s));
  for (; i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}') { d--; if (!d) break; } }
  return src.slice(s, i + 1);
}
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('  FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
const VENDORS = [{ ID: '1', Name: 'Brett Lambert', In_House: 'TRUE' }, { ID: '4', Name: 'Oscar Padilla' }, { ID: '6', Name: 'Allen George' }];
const hours = (o = {}) => Object.assign({ ID: '85', WO_ID: 'WO-1224', Role: 'vendor', Entered_By: 'Oscar Padilla', Entered_By_ID: '4', Duration_Minutes: '300', Hourly_Rate: '50', Billable_Amount: '250.00', Billable: 'TRUE', Active: 'TRUE' }, o);
const est = (o = {}) => Object.assign({ ID: '32', WO_ID: 'WO-1224', Vendor_ID: '4', Version: '1', Subtotal: '250.00', Status: 'Approved', Active: 'TRUE' }, o);
const base = o => Object.assign({ vendors: VENDORS, bills: [], timeEntries: [hours()], estimates: [est()], scopes: [], sigs: [] }, o);

// ── pure rule ──
const pure = new Function(grab(w, 'function vendorWorkWithoutBill(') + '\nreturn vendorWorkWithoutBill;')();
const run = o => pure('WO-1224', base(o));
t('WO-1224 as it happened: Oscar, 5h, $250', run().length === 1 && run()[0].vendor_id === '4' && run()[0].hours === 5 && run()[0].amount === 250, run());
t('approved estimate wins over hours x rate', run({ estimates: [est({ Subtotal: '300' })] })[0].amount === 300);
t('hours alone count', run({ estimates: [] })[0].amount === 250);
t('approved estimate alone counts', run({ timeEntries: [] })[0].amount === 250);
t('pending / converted / declined estimates alone do not', ['Pending', 'Converted', 'Declined'].every(s => run({ timeEntries: [], estimates: [est({ Status: s })] }).length === 0));
t('only the newest estimate version counts', run({ timeEntries: [], estimates: [est(), est({ Version: '2', Status: 'Declined' })] }).length === 0);
t('a live bill clears it', run({ bills: [{ ID: '1', WO_ID: 'WO-1224', Vendor_ID: '4', Active: 'TRUE' }] }).length === 0);
t('a voided bill does not', run({ bills: [{ ID: '1', WO_ID: 'WO-1224', Vendor_ID: '4', Active: 'FALSE' }] }).length === 1);
t('a declined bill leaves him unbilled', run({ bills: [{ ID: '1', WO_ID: 'WO-1224', Vendor_ID: '4', Active: 'TRUE', Status: 'declined' }] }).length === 1);
t('a bill waiting on review still blocks', run({ timeEntries: [], estimates: [], bills: [{ ID: '1', WO_ID: 'WO-1224', Vendor_ID: '4', Active: 'TRUE', Status: 'waiting_review', Total: '90' }] })[0].amount === 90);
t('another vendor\'s bill does not', run({ bills: [{ ID: '1', WO_ID: 'WO-1224', Vendor_ID: '6', Active: 'TRUE' }] }).length === 1);
t('in-house vendor (Brett) never counts', run({ timeEntries: [hours({ Entered_By_ID: '1' })], estimates: [est({ Vendor_ID: '1' })] }).length === 0);
t('Brett\'s own Hub time never counts', run({ timeEntries: [hours({ Role: 'hub', Entered_By_ID: '' })], estimates: [] }).length === 0);
t('voided, non-billable and other-job time never counts', run({ estimates: [], timeEntries: [hours({ Active: 'FALSE' }), hours({ Billable: 'FALSE' }), hours({ WO_ID: 'WO-1' })] }).length === 0);
t('a signed proposal bills elsewhere', run({ scopes: [{ ID: '9', WO_ID: 'WO-1224' }], sigs: [{ Scope_ID: '9', Active: 'TRUE' }] }).length === 0);
t('an unsigned draft proposal does not hide it', run({ scopes: [{ ID: '9', WO_ID: 'WO-1224' }] }).length === 1);

// ── approve guard ──
function approve({ readFails = false, d = base(), irs = [] } = {}) {
  const added = [], soft = [], updated = [];
  const deps = {
    json: (b, s) => ({ body: b, status: s || 200, clone() { return { json: async () => b }; } }),
    fetchTab: async (e, x) => x === 'Scopes' ? d.scopes : x === 'Scope_Signatures' ? d.sigs : x === 'Invoice_Review' ? irs : [],
    fetchTabs: async () => { if (readFails) throw new Error('sheets down'); return [d.vendors, d.bills, d.timeEntries, d.estimates]; },
    isMissingTabError: () => false, bidGroupWriteBlock: async () => null, softFail: async (...a) => { soft.push(a); },
    resolveApprovalPad: async () => ({ pad: 0 }), ensureColumns: async () => {}, updateRow: async (e, tab, id, f) => { updated.push([tab, id, f]); }, vendorBillBillable: () => true,
    addRow: async (e, tab, row) => { added.push(row); return deps.json({ success: true, id: '200' }); },
    sameCents: () => true, scopeCoveringSignatureForWO: async () => null, nonBillingReceiptIdsAmong: async () => [], invalidateTabCache() {}, logTelemetry: async () => {},
  };
  const src = "const VENDOR_WORK_TABS = [];\n" + ['function vendorWorkWithoutBill(', 'async function vendorWorkData(', 'function vendorUnbilledMessage(', 'async function vendorUnbilledBlock(', 'async function approveInvoiceReview('].map(s => grab(w, s)).join('\n');
  const fn = new Function(...Object.keys(deps), src + '\nreturn approveInvoiceReview;')(...Object.values(deps));
  return { fn, added, soft, updated };
}
const body = { wo_id: 'WO-1224', customer_total: '355.00', brett_time: '250.00', own_wage: '250.00', vendor_cost: '0.00' };
{ const a = approve(), r = await a.fn({}, body);
  t('the exact WO-1224 approval is refused, nothing written', r.status === 409 && r.body.code === 'vendor_unbilled' && a.added.length === 0, r.body);
  t('the refusal names the vendor and the amount', /Oscar Padilla/.test(r.body.error) && /\$250\.00/.test(r.body.error)); }
{ const a = approve(), r = await a.fn({}, { ...body, no_vendor_bill_reason: 'redo, no charge' });
  t('a stated reason lets it through and is saved', r.status === 200 && a.added[0].No_Vendor_Bill_Reason === 'redo, no charge', a.added); }
{ const a = approve(), r = await a.fn({}, { ...body, no_vendor_bill_reason: ' x ' }); t('a throwaway reason does not', r.status === 409 && !a.added.length); }
{ const a = approve({ readFails: true }), r = await a.fn({}, body);
  t('a failed read refuses and is reported, never waved through', r.status === 503 && !a.added.length && a.soft.length === 1); }
{ const a = approve({ d: base({ timeEntries: [], estimates: [] }) }), r = await a.fn({}, body); t('Brett\'s own job still approves with no bill', r.status === 200 && a.added.length === 1 && !('No_Vendor_Bill_Reason' in a.added[0])); }
{ const a = approve(), r = await a.fn({}, { ...body, bill_id: '161' }); t('a job with a bill is untouched', r.status === 200 && a.added.length === 1); }
{ const irs = [{ ID: '157', WO_ID: 'WO-1224', Bill_ID: '', Active: 'TRUE', Customer_Total: '355.00' }], a = approve({ irs }), r = await a.fn({}, { ...body, no_vendor_bill_reason: 'redo' });
  t('an already approved job hands back its row, not a refusal, and keeps the reason', r.status === 200 && r.body.already_approved && !a.added.length && a.updated[0][2].No_Vendor_Bill_Reason === 'redo', r.body); }
t('bulk approve uses the same guard, after its already-approved check', (b => b.indexOf('vendorUnbilledBlock') > b.indexOf('already_approved: true'))(grab(w, 'async function approveInvoiceReviewBulk(')));
t('bulk approve uses the same guard', /if \(!bill_id\) \{[\s\S]{0,200}vendorUnbilledBlock/.test(grab(w, 'async function approveInvoiceReviewBulk(')));

// ── Who To Pay ──
async function payables(irRow, o = {}) {
  const d = base(o.d), logged = [];
  const names = ['function vendorBillBillable(', 'function vendorWorkWithoutBill(', 'async function vendorWorkData(', 'function vendorUnbilledMessage(', 'async function logAndCollectError(', 'function parseHolidayMap(', 'function nextBusinessDay(', 'function etDateString(',
    'function paymentClearDaysMap(', 'function classifyPaymentMethod(', 'function addBusinessDays(', 'function summarizeInvoicePayments(', 'async function qbLoadInvoicePayments(', 'function vendorBillPaymentIds(', 'function vendorBillPaidDate(',
    'function money2(', 'function isTrueish(', 'async function qbPayables('];
  const deps = {
    fetchTabs: async (e, tabs) => { if (tabs === 'VWT') { if (o.readFails) throw new Error('sheets down'); return [d.vendors, d.bills, d.timeEntries, d.estimates]; } return tabs.map(x => x === 'Invoice_Review' ? [irRow] : x === 'Vendors' ? d.vendors : []); },
    fetchTab: async (e, x) => x === 'Scopes' ? d.scopes : x === 'Scope_Signatures' ? d.sigs : [], isMissingTabError: () => false,
    paymentMilestonesTab: async () => {}, logTelemetry: async (e, r) => { logged.push(r); }, softFail: async () => {}, fetchConfig: async () => ({ US_HOLIDAYS: new Date().getFullYear() + '-12-25:Christmas Day' }), qbAccessToken: async () => 't',
    qbApi: async (e, p) => /from Invoice where Id/.test(decodeURIComponent(p)) ? { QueryResponse: { Invoice: [{ Id: '8083', Balance: 0, TotalAmt: 355, DocNumber: '1818' }] } } : { QueryResponse: {} },
    qbVendorDisplayName: v => v.Name, vendorTermLabel: () => '', json: b => b, qbFindLikelyUnlinkedPayment: async () => null, depositMilestoneForSignature: () => null, scopeSigVendorBillAmount: () => ({ amount: 0 }), scopeSigSkipIsInHouse: () => false,
  };
  const src = "const VENDOR_WORK_TABS = 'VWT';\n" + names.map(s => { try { return grab(w, s); } catch (e) { return grab(w, s.replace('async ', '')); } }).join('\n');
  const res = await new Function(...Object.keys(deps), src + '\nreturn qbPayables;')(...Object.values(deps))({}, null);
  return { row: (res.rows || [])[0], res };
}
const IR = o => Object.assign({ ID: '157', WO_ID: 'WO-1224', Bill_ID: '', Vendor_ID: '', Vendor_Cost: '0.00', QB_Invoice_ID: '8083', QB_Bill_ID: '', QB_In_House: 'FALSE', Customer_Total: '355', Approved_Date: new Date().toISOString().slice(0, 10), Active: 'TRUE' }, o);
{ const { row, res } = await payables(IR()); t('WO-1224 as it was reads VENDOR BILL MISSING, $250, Oscar', row && row.state === 'vendor bill missing' && row.vendor_name === 'Oscar Padilla' && row.vendor_cost === 250 && /Oscar/.test(row.missing_reason), row || res); }
{ const { row } = await payables(IR({ Bill_ID: '161', Vendor_ID: '4', Vendor_Name: 'Oscar Padilla', Vendor_Cost: '250' }), { d: { bills: [{ ID: '161', WO_ID: 'WO-1224', Vendor_ID: '4', Active: 'TRUE' }] } }); t('a Hub bill that never reached QuickBooks reads missing', row.state === 'vendor bill missing' && /Finish sending/.test(row.missing_reason), row); }
{ const { row } = await payables(IR({ Bill_ID: '47', Vendor_ID: '4', Vendor_Cost: '250' }), { d: { bills: [{ ID: '47', WO_ID: 'WO-1224', Vendor_ID: '4', Active: 'FALSE' }] } }); t('a voided duplicate (WO-1115) stays nothing to pay', row.state === 'nothing to pay', row); }
{ const { row } = await payables(IR(), { d: { bills: [{ ID: '161', WO_ID: 'WO-1224', Vendor_ID: '4', Vendor_Name: 'Oscar Padilla', Total: '250', Active: 'TRUE', Status: 'submitted' }] } }); t('a Hub bill added later but never sent keeps the job flagged', row.state === 'vendor bill missing' && /second owner invoice/.test(row.missing_reason), row); }
{ const { row } = await payables(IR(), { d: { bills: [{ ID: '161', WO_ID: 'WO-1224', Vendor_ID: '4', Total: '250', Active: 'TRUE', Status: 'reviewed', QB_Bill_ID: '99' }] } }); t('one linked to QuickBooks does not', row.state === 'nothing to pay', row); }
{ const { row } = await payables(IR({ No_Vendor_Bill_Reason: 'redo' })); t('a stated reason stays nothing to pay', row.state === 'nothing to pay'); }
{ const { row } = await payables(IR(), { d: { timeEntries: [], estimates: [] } }); t('Brett\'s own job stays nothing to pay', row.state === 'nothing to pay' && row.missing_reason === ''); }
{ const { res } = await payables(IR(), { readFails: true }); t('a failed check is a warning on the page', (res.warnings || []).some(x => /vendor_work_read/.test(x.stage)), res.warnings); }

// ── invoice screen ──
const ui = new Function('state', 'document', 'toast', 'HUB_HOURLY_RATE', 'esc', 'invAutoPrice', 'calcInvoiceMarkup', 'invLoadStatus',
  'var safeArray = function(a) { return Array.isArray(a) ? a : []; }; var _invTime = {}, _invTimePicked = {}, _invTimeInBill = {}, _invTimeMulti = {}, _invBill = {}, _invBillLoaded = {};\n' +
  ['function invVendorHoursLocked(', 'function invHoursByOwner(', 'function invHoursBillBtn(', 'function invToggleTime(', 'function invTimeAmount(', 'function invTimeTotal(', 'function invRenderTime(', 'function invNoBillHtml(', 'function hubTimeNextStep('].map(s => grab(h, s)).join('\n') +
  '\nreturn { _invTime, _invTimePicked, _invBill, _invBillLoaded, invToggleTime, invTimeTotal, invRenderTime, invNoBillHtml, invHoursByOwner, hubTimeNextStep };');
const box = { innerHTML: '' }, toasts = [];
const u = ui({ vendors: VENDORS }, { getElementById: () => box }, m => toasts.push(m), 112.5, s => String(s), () => {}, () => {}, () => {});
const mine = hours({ ID: '90', Role: 'hub', Entered_By: 'Brett', Entered_By_ID: '', Duration_Minutes: '60', Billable_Amount: '112.50' });
u._invTime.K = [hours(), mine];
u.invToggleTime('K', '85'); t('Oscar\'s hours cannot be ticked as Brett\'s time', !(u._invTimePicked.K || {})['85'] && u.invTimeTotal('K') === 0 && toasts.length === 1);
u._invTimePicked.K = { 85: true, 90: true }; t('even a stale tick on his hours adds nothing', u.invTimeTotal('K') === 112.5);
u.invRenderTime('K'); t('his row is disabled and no longer claims "in vendor bill"', /disabled/.test(box.innerHTML) && !/in vendor bill/.test(box.innerHTML) && /needs a vendor bill/.test(box.innerHTML));
t('the no-bill panel offers his bill and mine separately', /Bill my 1\.00h \(\$112\.50\)/.test(u.invNoBillHtml('K', '')) && /Create Oscar Padilla's bill: 5\.00h \(\$250\.00\)/.test(u.invNoBillHtml('K', '')));
u._invTime.K = [hours({ Entered_By_ID: '1', Entered_By: 'Brett' })]; u._invTimePicked.K = {}; u.invToggleTime('K', '85'); t('in-house vendor hours still tick', u.invTimeTotal('K') === 250);
u._invBillLoaded['WO-1224'] = true; t('the time section says they are not your hours', /not your hours/.test(u.hubTimeNextStep('WO-1224', [hours()])) && !/Bill my/.test(u.hubTimeNextStep('WO-1224', [hours()])));
const pull = grab(h, 'function hubBillUseLoggedTime(');
t('creating the bill picks that vendor, and stops if he is not in the list', /vSel\.value = grp\.vendorId/.test(pull) && /vSel\.value !== grp\.vendorId\) \{ toast/.test(pull));
t('billing your own hours moves the picker off the outside vendor', /mSel\.value = String\(me\.ID\)/.test(pull));

// ── Review Bills lookup (WO-1276) ──
const st = new Function(grab(h, 'function irHandledState(') + '\nreturn irHandledState;')();
t('WO-1276 reads owner paid, vendor not paid $100', st({ qb_invoice_id: '8051', qb_bill_id: '8052', qb_status: 'sent', customer_paid: 'TRUE', vendor_paid: 'FALSE', vendor_cost: '100.00', payable_state: 'PAY THE VENDOR' }).text === 'Owner paid. Vendor NOT paid yet: $100.00.');
t('a paid one reads vendor paid', /Vendor paid \$150\.00/.test(st({ qb_invoice_id: '1', qb_bill_id: '2', customer_paid: 'TRUE', vendor_paid: 'TRUE', vendor_cost: '150' }).text));
t('never-checked is not reported as unpaid', /not checked/.test(st({ qb_invoice_id: '1', qb_bill_id: '2' }).text));

// ── approved-estimate text + resume ──
async function estText(status, dep) {
  const sent = [], deps = { json: b => b, fetchTabs: async () => [[est({ Status: 'Pending' })], [{ ID: 'WO-1224', Status: status }]], findWO: (r, id) => r.find(x => x.ID === id), addonEstimateActionBlock: () => '', WOStatus: { inSet: (g, s) => g === 'DONE_THROUGH_PAID' && ['Complete', 'Pending Invoice', 'Invoiced', 'Paid'].includes(s) }, setApprovalStage: async () => {}, logTelemetry: async () => {},
    sheetsRequest: async (e, m) => m === 'GET' ? { values: [['ID', 'Status'], ['32', 'Pending']] } : {}, vendorPortalLink: id => 'https://x/vendor.html?wo=' + id, notifyVendorTemplated: async (...a) => { sent.push(a); return { sent: true }; } };
  await new Function(...Object.keys(deps), grab(w, 'async function approveEstimate(') + '\nreturn approveEstimate;')(...Object.values(deps))({}, { wo_id: 'WO-1224', request_deposit: dep });
  return sent;
}
{ const s = await estText('Complete'); t('approved after the job is done asks for the invoice, once, with the link', s.length === 1 && s[0][1] === 'vendor_estimate_approved_done' && /WO-1224/.test(s[0][4].PortalUrl)); }
t('Pending Invoice counts as done', (await estText('Pending Invoice'))[0][1] === 'vendor_estimate_approved_done');
t('approved before the job is done keeps the normal text', (await estText('Accepted'))[0][1] === 'vendor_estimate_approved');
t('a deposit request keeps the deposit text', (await estText('Complete', true))[0][1] === 'vendor_estimate_approved_deposit');
t('finishing a partly-sent row keeps its invoice number', /QB_Invoice_Number: invoiceDocNumber \|\| \(haveInv \? \(ir\.QB_Invoice_Number/.test(grab(w, 'async function qbSendInvoice(')));
console.log(`vendor-work-needs-bill: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
