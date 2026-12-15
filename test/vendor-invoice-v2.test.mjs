// Vendor invoice v2, PR 1 (Worker). Pure rules run out of worker.js; source pins keep the guards from being deleted.
import fs from 'fs';
const wsrc = fs.readFileSync('worker.js', 'utf8');
const jsrc = fs.readFileSync('vendor-job-order.js', 'utf8');
function grab(src, sig) {
  const start = src.indexOf(sig); if (start < 0) throw new Error('not found: ' + sig);
  const open = src.indexOf('{', start); let depth = 0, i = open;
  for (; i < src.length; i++) { if (src[i] === '{') depth++; else if (src[i] === '}') { depth--; if (!depth) break; } }
  return src.slice(start, i + 1);
}
let pass = 0, fail = 0;
const t = (n, c) => { if (c) pass++; else { fail++; console.log('FAIL:', n); } };
const F = new Function(`
  const INVOICE_V2_SKIP_REASONS = ['hidden', 'denied', 'phone', 'other'];
  const INVOICE_V2_MIN_DESC = 10;
  const INVOICE_V2_TEXT = {};
  function etDateString(date) { return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(date); }
  ${grab(wsrc, 'function invoiceV2Round(')}
  ${grab(wsrc, 'function invoiceV2Listed(')}
  ${grab(wsrc, 'function invoiceV2Day(')}
  ${grab(wsrc, 'function vendorBillBillable(')}
  ${grab(wsrc, 'function invoiceV2IsV2Bill(')}
  ${grab(wsrc, 'function invoiceV2OldBillFor(')}
  ${grab(wsrc, 'function invoiceV2PayMode(')}
  ${grab(wsrc, 'function invoiceV2Compute(')}
  ${grab(wsrc, 'function photoSkipsRead(')}
  ${grab(wsrc, 'function photoRuleV2(')}
  ${grab(wsrc, 'function invoiceV2Check(')}
  ${grab(wsrc, 'function invoiceV2SharedReceiptWarnings(')}
  ${grab(wsrc, 'function invoiceV2LockedReason(')}
  ${grab(wsrc, 'function invoiceV2RecentTwin(')}
  const INVOICE_V2_EDITABLE_STATUSES = ['submitted', 'waiting_review', 'declined'];
  return { photoSkipsRead, photoRuleV2, invoiceV2Listed, invoiceV2Day, vendorBillBillable, invoiceV2OldBillFor, invoiceV2Compute, invoiceV2Check, invoiceV2SharedReceiptWarnings, invoiceV2LockedReason, invoiceV2RecentTwin };
`)();

// switch
t('listed: in the list', F.invoiceV2Listed('3, 7,9', '7'));
t('listed: not in the list', !F.invoiceV2Listed('3,7', '8'));
t('listed: blank config = nobody', !F.invoiceV2Listed('', '7') && !F.invoiceV2Listed(undefined, '7'));
t('listed: blank vendor id never listed', !F.invoiceV2Listed('7', ''));
t('listed: no substring match', !F.invoiceV2Listed('17', '7'));

// billable
t('billable: submitted/reviewed/blank', ['submitted', 'reviewed', ''].every(s => F.vendorBillBillable({ Status: s })));
t('billable: waiting_review/declined/voided are not', !F.vendorBillBillable({ Status: 'waiting_review' }) && !F.vendorBillBillable({ Status: 'declined' }) && !F.vendorBillBillable({ Status: 'submitted', Active: 'FALSE' }));

// compute
const e = (m, r) => ({ Duration_Minutes: String(m), Hourly_Rate: r === undefined ? '' : String(r) });
const c1 = F.invoiceV2Compute({ type: 'hourly', entries: [e(90, 50), e(30, '')], vendorRate: 60, receipts: [{ ID: 'R1', Amount: '20', Payment_Source: 'vendor_reimburse' }, { ID: 'R2', Amount: '15', Payment_Source: 'company_card' }], truck: 5 });
t('compute: labor from visit rate + vendor fallback', c1.labor === 105 && c1.hours === 2 && !c1.rateMissing);
t('compute: only own-money receipts add to the total', c1.reimburseTotal === 20 && c1.receiptsTotal === 35 && c1.total === 130);
t('compute: missing rate is flagged', F.invoiceV2Compute({ type: 'hourly', entries: [e(60, '')], vendorRate: 0 }).rateMissing === true);
const c2 = F.invoiceV2Compute({ type: 'flat', entries: [e(600, 50)], flat: 400, receipts: [], truck: 0 });
t('compute: flat ignores hours', c2.total === 400 && c2.labor === 0 && c2.hours === 0);

// check
const good = { type: 'hourly', total: 100, jobDone: true, openChecklist: [], photos: { before: 1, after: 1 }, description: 'Replaced the kitchen faucet', receipts: [], entryCount: 1, rateMissing: false, ceiling: 0 };
// Dec 15 2026: skips go through the one reader (photoSkipsRead); a test may give { skip } (bill body) and { wo } (work order fields).
const ck = (o) => { const x = Object.assign({}, good, o); x.skips = F.photoSkipsRead(x.wo || {}, x.skip || null); return F.invoiceV2Check(x); };
const keys = (r) => r.missing.map(m => m.key);
t('check: a clean hourly invoice passes', ck({}).ok && !ck({}).needsReview);
t('check: job must be complete', keys(ck({ jobDone: false })).includes('complete'));
t('check: open checklist blocks', keys(ck({ openChecklist: [{}] })).includes('checklist'));
t('check: short description blocks', keys(ck({ description: 'ok' })).includes('desc'));
t('check: no photos with only ONE skip is still blocked', keys(ck({ photos: { before: 0, after: 0 }, skip: { side: 'before', reason: 'phone', note: 'cam broke' } })).includes('photos_none'));
t('check: one side may be skipped with reason + note', ck({ photos: { before: 0, after: 2 }, skip: { side: 'before', reason: 'hidden', note: 'under sink' } }).ok);
t('check: skip without a note is refused', !ck({ photos: { before: 0, after: 2 }, skip: { side: 'before', reason: 'hidden', note: '' } }).ok);
t('check: missing after photo blocks', keys(ck({ photos: { before: 1, after: 0 } })).includes('after'));
t('check: after skipped on the WO counts', ck({ photos: { before: 1, after: 0 }, wo: { After_Photo_Skip: 'vendor' } }).ok);
t('check: unreadable photo list blocks', keys(ck({ photos: null })).includes('photos_unreadable'));
t('check: unreadable photo list with the flag passes and is recorded', (() => { const r = ck({ photos: null, photoCheckFailedFlag: true }); return r.ok && r.photoCheckFailed; })());
t('check: own-money receipt needs its picture', keys(ck({ receipts: [{ id: 'R1', amount: 10, pay: 'reimburse', hasImage: false }] })).includes('receipt'));
t('check: hourly needs visits', keys(ck({ entryCount: 0 })).includes('no_visits'));
t('check: rate missing blocks', keys(ck({ rateMissing: true })).includes('rate'));
const flat = { type: 'flat', flat: 300, total: 300, hasApprovedEstimate: true, estTotal: 300, estLines: [{ desc: 'a' }, { desc: 'b' }], estItems: [{ done: true }, { done: true }] };
t('check: flat needs an approved estimate', keys(ck({ type: 'flat', flat: 300, hasApprovedEstimate: false })).includes('no_estimate'));
t('check: flat needs every line Done', keys(ck(Object.assign({}, flat, { estItems: [{ done: true }, { done: false }] }))).includes('est_item'));
t('check: flat at the estimate passes with no review', (() => { const r = ck(flat); return r.ok && !r.needsReview; })());
t('check: flat above the estimate needs review + a reason', (() => { const r = ck(Object.assign({}, flat, { flat: 350, total: 350 })); return !r.ok && r.reasons.includes('raise') && keys(r).includes('reason'); })());
t('check: raise with a reason waits for review', (() => { const r = ck(Object.assign({}, flat, { flat: 350, total: 350, reason: 'rotted subfloor' })); return r.ok && r.needsReview; })());
t('check: own money on a flat job waits for review', ck(Object.assign({}, flat, { reason: 'bought tile', receipts: [{ id: 'R1', amount: 10, pay: 'reimburse', hasImage: true }] })).reasons.includes('own_money_flat'));
t('check: ceiling breach waits for review', ck({ total: 600, ceiling: 500, reason: 'extra visit' }).reasons.includes('ceiling'));
t('check: at the ceiling is fine', !ck({ total: 500, ceiling: 500 }).needsReview);

// old-bill rule (Done #7)
const oldBill = { ID: 'B1', WO_ID: 'W1', Vendor_ID: 'V1', Submitted_At: '2026-11-10T15:00:00Z', Active: 'TRUE' };
const ent = (d, over) => Object.assign({ ID: 'T1', WO_ID: 'W1', Role: 'vendor', Entered_By_ID: 'V1', Start_DateTime: d, Bill_ID: '' }, over || {});
t('old bill: entry before the bill reads billed', F.invoiceV2OldBillFor(ent('2026-11-09T12:00:00Z'), [oldBill]) === 'B1');
t('old bill: same Eastern day reads billed', F.invoiceV2OldBillFor(ent('2026-11-10T05:00:00Z'), [oldBill]) === 'B1');
t('old bill: entry after the bill is free', F.invoiceV2OldBillFor(ent('2026-11-12T12:00:00Z'), [oldBill]) === '');
t('old bill: other vendor / voided / v2 bills do not count', F.invoiceV2OldBillFor(ent('2026-11-09T12:00:00Z', { Entered_By_ID: 'V2' }), [oldBill]) === '' && F.invoiceV2OldBillFor(ent('2026-11-09T12:00:00Z'), [Object.assign({}, oldBill, { Active: 'FALSE' })]) === '' && F.invoiceV2OldBillFor(ent('2026-11-09T12:00:00Z'), [Object.assign({}, oldBill, { Estimate_Items_JSON: '[]' })]) === '');
t('old bill: an entry already linked is left alone', F.invoiceV2OldBillFor(ent('2026-11-09T12:00:00Z', { Bill_ID: 'B9' }), [oldBill]) === '');
t('old bill: unreadable date reads billed', F.invoiceV2OldBillFor(ent('garbage'), [oldBill]) === 'B1');

// shared receipt photo
const rr = (id, wo, amt, tot) => ({ ID: id, WO_ID: wo, Amount: String(amt), Receipt_Total: String(tot), Source_File_ID: 'F1', Active: 'TRUE' });
t('shared photo: over-charged across 2 jobs warns', F.invoiceV2SharedReceiptWarnings([rr('1', 'W1', 60, 100), rr('2', 'W2', 60, 100)]).length === 1);
t('shared photo: split within the total is fine', F.invoiceV2SharedReceiptWarnings([rr('1', 'W1', 60, 100), rr('2', 'W2', 40, 100)]).length === 0);
t('shared photo: one job only is fine', F.invoiceV2SharedReceiptWarnings([rr('1', 'W1', 60, 50)]).length === 0);

// locked
t('locked: submitted+approved is locked, waiting is editable', F.invoiceV2LockedReason({ ID: 'B', Status: 'waiting_review' }, []) === '' && F.invoiceV2LockedReason({ ID: 'B', Status: 'submitted', Review_Decision: 'approve' }, []) === 'approved' && F.invoiceV2LockedReason({ ID: 'B', Status: 'reviewed' }, []) !== '');
t('locked: a live Invoice_Review row locks it', F.invoiceV2LockedReason({ ID: 'B', Status: 'submitted' }, [{ Bill_ID: 'B', Active: 'TRUE' }]) === 'in_invoice_review');

// double tap
const nowIso = new Date().toISOString();
const twinB = { ID: '5', WO_ID: 'W1', Vendor_ID: 'V1', Bill_Type: 'flat', Total: '300.00', Submitted_At: nowIso, Estimate_Items_JSON: '[]', Active: 'TRUE' };
t('twin: same vendor/job/type/total in the last 2 minutes', !!F.invoiceV2RecentTwin([twinB], 'V1', 'W1', 'flat', 300, '', null));
t('twin: different total, other vendor, voided or old is not a twin', !F.invoiceV2RecentTwin([twinB], 'V1', 'W1', 'flat', 250, '', null) && !F.invoiceV2RecentTwin([twinB], 'V2', 'W1', 'flat', 300, '', null) && !F.invoiceV2RecentTwin([Object.assign({}, twinB, { Active: 'FALSE' })], 'V1', 'W1', 'flat', 300, '', null) && !F.invoiceV2RecentTwin([Object.assign({}, twinB, { Submitted_At: '2026-01-01T00:00:00Z' })], 'V1', 'W1', 'flat', 300, '', null));
t('twin: only the one sent second backs out', !F.invoiceV2RecentTwin([twinB], 'V1', 'W1', 'flat', 300, '9', { at: new Date(Date.now() - 5000).toISOString(), id: '9' }) && !!F.invoiceV2RecentTwin([twinB], 'V1', 'W1', 'flat', 300, '9', { at: new Date(Date.now() + 5000).toISOString(), id: '9' }));

// pins
const minDescJs = /var MIN_DESC = (\d+)/.exec(jsrc);
t('MIN_DESC is the same in the portal and the Worker', minDescJs && /const INVOICE_V2_MIN_DESC = (\d+)/.exec(wsrc)[1] === minDescJs[1]);
const src = (name) => grab(wsrc, name);
t('route: replace / withdraw / review are wired', ['/vendor-bill/replace', '/vendor-bill/withdraw', '/vendor-bill/review'].every(p => wsrc.includes("path === '" + p + "'")));
t('review is in no portal role scope', !/ROLE_SCOPES[\s\S]{0,6000}'\/vendor-bill\/review'/.test(wsrc.slice(wsrc.indexOf('const ROLE_SCOPES'), wsrc.indexOf('const ROLE_SCOPES') + 6000)));
t('addVendorBill hands off to v2 first', /async function addVendorBill\(env, body\) \{[^]{0,400}invoiceV2Add\(env, body\)/.test(wsrc));
t('money-out paths are guarded', wsrc.includes('bill_not_approvable') && wsrc.includes('bill_not_sendable'));
t('templates exist', wsrc.includes("Message_Type: 'vendor_bill_review_approved'") && wsrc.includes("Message_Type: 'vendor_bill_review_declined'"));
t('templates are plain ASCII', ['vendor_bill_review_approved', 'vendor_bill_review_declined'].every(k => { const m = new RegExp("Message_Type: '" + k + "'[^]*?Body:\\s*\"([^\"]*)\"").exec(wsrc); return m && /^[\x20-\x7e]+$/.test(m[1]) && m[1].length < 300; }));
t('receipt charge over the receipt total is refused', wsrc.includes("'charge_over_total'"));

console.log(`vendor-invoice-v2: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
