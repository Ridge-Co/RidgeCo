// Vendor invoice v2, PR 2 (vendor portal) + Brett's Dec 15 2026 update (Ops_Build_Queue row 382).
// Covers: the both-photos-skipped rule (Worker + page, one reader each, same answers), the reusable component (vendor-invoice.js) run with a
// DOM stub and no job card, visits with no dollar amounts, totals / ceiling the same as the Worker, Spanish for every new string, and a
// byte-for-byte snapshot proving the non-v2 card and invoice window are unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const wsrc = read('worker.js'), vsrc = read('vendor.html'), visrc = read('vendor-invoice.js'), josrc = read('vendor-job-order.js'), i18n = read('vendor-i18n.js');
function grab(src, sig) {
  const st = src.indexOf(sig); if (st < 0) throw new Error('not found: ' + sig);
  const open = src.indexOf('{', st); let d = 0, i = open;
  for (; i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}') { d--; if (!d) break; } }
  return src.slice(st, i + 1);
}

// ── Worker pure functions ──────────────────────────────────────────────────────────────────────
const W = new Function(`
  const INVOICE_V2_SKIP_REASONS = ['hidden', 'denied', 'phone', 'other'];
  const INVOICE_V2_MIN_DESC = 10;
  const INVOICE_V2_TEXT = {};
  function maxPriceNum(v) { const n = parseFloat(String(v == null ? '' : v).replace(/[$,\\s]/g, '')); return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : 0; }
  function parseJsonCell(v, d) { try { return typeof v === 'string' ? JSON.parse(v) : (v || d); } catch (e) { return d; } }
  ${grab(wsrc, 'function estimateSubtotalOf(')}
  ${grab(wsrc, 'function invoiceV2Round(')}
  ${grab(wsrc, 'function invoiceV2PayMode(')}
  ${grab(wsrc, 'function invoiceV2Compute(')}
  ${grab(wsrc, 'function invoiceV2NewestApproved(')}
  ${grab(wsrc, 'function vendorBillCeilingV2(')}
  ${grab(wsrc, 'function invoiceV2SkipJson(')}
  ${grab(wsrc, 'function photoSkipsRead(')}
  ${grab(wsrc, 'function photoRuleV2(')}
  ${grab(wsrc, 'function photoSkipsFromJson(')}
  ${grab(wsrc, 'function invoiceV2Check(')}
  return { invoiceV2Compute, vendorBillCeilingV2, invoiceV2SkipJson, photoSkipsRead, photoRuleV2, photoSkipsFromJson, invoiceV2Check };
`)();

// ── page scripts in a sandbox (no job card, a stub DOM) ─────────────────────────────────────────
const esBlock = /var ES = (\{[\s\S]*?\n\});/.exec(vsrc);
function sandbox(lang, apiImpl) {
  const store = {};
  const sb = {
    console, Promise, Date, JSON, Math, parseFloat, parseInt, isFinite, encodeURIComponent, String, Number, Array, Object, RegExp,
    window: { alert() {}, confirm() {}, prompt() {} }, document: {},
    localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
  };
  vm.createContext(sb);
  vm.runInContext(`var LANG = '${lang}'; var ES = ${esBlock[1]};\n${i18n}\nfunction t(k){ if (LANG !== 'es') return k; return ES[k] !== undefined ? ES[k] : esT(k); }\n${josrc}\n${visrc}\nthis.VI = VendorInvoice; this.JO = JobOrder; this.esT = esT; this.ES_EXTRA = ES_EXTRA; this.t = t;`, sb);
  sb.VI.configure({ api: apiImpl || (() => Promise.resolve([])), t: sb.t, session: { vendor_id: 'V9', vendor_name: 'TEST vendor', vendor_rate: '50' }, LANG: lang, localStorage: sb.localStorage, document: null, rcToast() {}, rcConfirm: () => Promise.resolve(true) });
  return sb;
}
function stubContainer() { return { innerHTML: '', onclick: null, querySelector: () => null }; }
const flush = () => new Promise((r) => setTimeout(r, 0));

// ── 1. Dec 15: both photos skipped -> waiting_review ────────────────────────────────────────────
const good = { type: 'hourly', total: 100, jobDone: true, openChecklist: [], description: 'Replaced the kitchen faucet', receipts: [], entryCount: 1, rateMissing: false, ceiling: 0 };
const ck = (photos, billSkip, wo) => W.invoiceV2Check(Object.assign({}, good, { photos, skips: W.photoSkipsRead(wo || {}, billSkip || null) }));
const keys = (r) => r.missing.map((m) => m.key);
const SB = { side: 'before', reason: 'hidden', note: 'under the sink' }, SA = { side: 'after', reason: 'denied', note: 'tenant said no' };

test('photos: none, no skips -> blocked', () => { const r = ck({ before: 0, after: 0 }); assert.ok(!r.ok); assert.ok(keys(r).includes('photos_none')); });
test('photos: one skipped with a reason -> sends normally (no review)', () => {
  const r = ck({ before: 0, after: 2 }, SB); assert.ok(r.ok); assert.ok(!r.needsReview); assert.equal(W.invoiceV2SkipJson(r.skips), JSON.stringify(SB));
});
test('photos: both skipped with reasons -> waiting_review, no typed reason needed, both reasons stored', () => {
  const r = ck({ before: 0, after: 0 }, [SB, SA]);
  assert.ok(r.ok, JSON.stringify(r.missing)); assert.ok(r.needsReview); assert.deepEqual(r.reasons, ['photos_skipped']);
  const stored = W.photoSkipsFromJson(W.invoiceV2SkipJson(r.skips));
  assert.equal(stored.length, 2); assert.deepEqual(stored.map((x) => x.side), ['before', 'after']); assert.equal(stored[1].note, 'tenant said no');
});
test('photos: both skipped, after skip from the work order with its reason -> waiting_review', () => {
  const r = ck({ before: 0, after: 0 }, SB, { After_Photo_Skip: 'vendor', After_Photo_Skip_Reason: 'Tenant or owner did not allow photos' });
  assert.ok(r.ok); assert.deepEqual(r.reasons, ['photos_skipped']);
  const stored = W.photoSkipsFromJson(W.invoiceV2SkipJson(r.skips)); assert.equal(stored[1].source, 'wo');
});
test('photos: both skipped WITHOUT reasons -> blocked', () => {
  assert.ok(keys(ck({ before: 0, after: 0 }, [{ side: 'before', reason: 'hidden', note: '' }, { side: 'after', reason: 'denied', note: '' }])).includes('photos_none'));
  assert.ok(keys(ck({ before: 0, after: 0 }, null, { After_Photo_Skip: 'admin', Before_Photo_Skip: 'admin' })).includes('photos_none'), 'WO skips with no reason text never count toward both-skipped');
  assert.ok(keys(ck({ before: 0, after: 0 }, SB)).includes('photos_none'), 'only one of two skipped');
});
test('photos: a future WO Before_Photo_Skip feeds the same rule (no second path)', () => {
  assert.ok(ck({ before: 0, after: 1 }, null, { Before_Photo_Skip: 'vendor', Before_Photo_Skip_Reason: 'Phone or camera problem' }).ok);
});
test('photos: other review reasons still need a typed reason when photos are also skipped', () => {
  const r = W.invoiceV2Check(Object.assign({}, good, { ceiling: 50, total: 100, photos: { before: 0, after: 0 }, skips: W.photoSkipsRead({}, [SB, SA]) }));
  assert.ok(keys(r).includes('reason')); assert.ok(r.reasons.includes('photos_skipped') && r.reasons.includes('ceiling'));
});
test('photo_check_failed (Send anyway) is still recorded, never a silent pass', () => {
  const r = W.invoiceV2Check(Object.assign({}, good, { photos: null, photoCheckFailedFlag: true })); assert.ok(r.ok && r.photoCheckFailed);
  assert.ok(keys(W.invoiceV2Check(Object.assign({}, good, { photos: null }))).includes('photos_unreadable'));
});

// ── 2. one reader: the page helper agrees with the Worker on every case ────────────────────────
test('JobOrder.readPhotoSkips / photoRule give the same answers as photoSkipsRead / photoRuleV2', () => {
  const sb = sandbox('en');
  const cases = [
    [{ before: 0, after: 0 }, null, {}], [{ before: 0, after: 0 }, [SB, SA], {}], [{ before: 0, after: 0 }, SB, { After_Photo_Skip: 'vendor', After_Photo_Skip_Reason: 'gone' }],
    [{ before: 0, after: 0 }, SB, { After_Photo_Skip: 'admin' }], [{ before: 0, after: 3 }, SB, {}], [{ before: 2, after: 0 }, null, { After_Photo_Skip: 'admin' }],
    [{ before: 2, after: 0 }, null, {}], [{ before: 1, after: 1 }, null, {}], [{ before: 0, after: 1 }, null, { Before_Photo_Skip: 'vendor', Before_Photo_Skip_Reason: 'no light' }],
    [{ before: 0, after: 0 }, [{ side: 'before', reason: 'bogus', note: 'x' }], {}],
  ];
  for (const [p, bill, wo] of cases) {
    const ws = W.photoSkipsRead(wo, bill), js = JSON.parse(JSON.stringify(sb.JO.readPhotoSkips(wo, bill)));
    assert.equal(!!js.invalid, !!ws.invalid, 'invalid ' + JSON.stringify([p, bill, wo]));
    assert.equal(!!js.before, !!ws.before); assert.equal(!!js.after, !!ws.after);
    const wr = W.photoRuleV2(p, ws), jr = JSON.parse(JSON.stringify(sb.JO.photoRule(p, js)));
    assert.deepEqual(jr.missing, wr.missing, 'missing ' + JSON.stringify([p, bill, wo])); assert.equal(jr.bothSkipped, wr.bothSkipped);
  }
  assert.ok(/photoSkipsRead\(wo, skipIn\)/.test(grab(wsrc, 'async function invoiceV2Plan(')), 'invoiceV2Plan reads skips through the one helper');
  assert.ok(!/afterSkippedOnWO/.test(wsrc), 'the old one-off after-skip flag is gone');
});

// ── 3. the component works with a WO and an empty container (no card) ──────────────────────────
const ENTRIES = [
  { ID: 'T1', WO_ID: 'W1', Role: 'vendor', Entered_By_ID: 'V9', Duration_Minutes: '90', Hourly_Rate: '50', Entry_Type: 'Labor', Start_DateTime: '2026-12-10T09:00', Invoice_Description: 'Replaced the trap', Notes: 'gate code worked', Billed_Bill_ID: '' },
  { ID: 'T2', WO_ID: 'W1', Role: 'vendor', Entered_By_ID: 'V9', Duration_Minutes: '30', Hourly_Rate: '50', Entry_Type: 'Travel', Start_DateTime: '2026-12-11T09:00', Invoice_Description: 'Drove to supply house', Billed_Bill_ID: 'B7' },
];
test('renderVisits: works with no card, shows the visits and the Optional label, and NO dollar amounts', async () => {
  const calls = [];
  const sb = sandbox('en', (m, p) => { calls.push(m + ' ' + p); return Promise.resolve(ENTRIES); });
  const c = stubContainer();
  await sb.VI.renderVisits(c, { ID: 'W1', Status: 'In Progress' }); await flush();
  assert.ok(calls[0].startsWith('GET /time-entries?wo_id=W1&vendor_id=V9'));
  assert.ok(c.innerHTML.includes('Optional: log your time here and it goes into your invoice.'));
  assert.ok(c.innerHTML.includes('Replaced the trap') && c.innerHTML.includes('1h 30m') && c.innerHTML.includes('On an invoice'));
  assert.ok(!c.innerHTML.includes('$'), 'visits never show a dollar amount');
  assert.equal(typeof c.onclick, 'function', 'the component binds its own clicks on the container');
});
test('renderVisits: Spanish label is exactly the one Brett approved', async () => {
  const sb = sandbox('es', () => Promise.resolve(ENTRIES));
  const c = stubContainer(); await sb.VI.renderVisits(c, { ID: 'W1' }); await flush();
  assert.ok(c.innerHTML.includes('Opcional: registre su tiempo aquí y se agrega a su factura.'));
  assert.ok(!c.innerHTML.includes('$'));
});
test('renderVisits: a failed load shows an error with Try again, never an empty list', async () => {
  const sb = sandbox('en', () => Promise.resolve({ error: 'The hours list could not be read. Reload and try again.', error_es: 'x' }));
  const c = stubContainer(); await sb.VI.renderVisits(c, { ID: 'W1' }); await flush();
  assert.ok(c.innerHTML.includes('Could not load your visits') && c.innerHTML.includes('Try again') && !c.innerHTML.includes('No visits logged yet'));
});
test('renderReceipts and renderTruckStock render into a bare container too', async () => {
  const sb = sandbox('en', (m, p) => Promise.resolve(p.startsWith('/receipts') ? [{ ID: 'R1', WO_ID: 'W1', Amount: '40', Receipt_Total: '100', Store: 'TEST Store', Payment_Source: 'vendor_reimburse' }] : [{ ID: 'B1', Active: 'TRUE', Receipt_IDs: '' }]));
  const c = stubContainer(); await sb.VI.renderReceipts(c, { ID: 'W1' }); await flush();
  assert.ok(c.innerHTML.includes('$40.00 of a $100.00 receipt') && c.innerHTML.includes('No photo: needed to pay you back'));
  const tc = stubContainer(); sb.VI.renderTruckStock(tc, { ID: 'W1' });
  assert.ok(tc.innerHTML.includes('+ Add truck stock'));
  assert.ok(sb.VI.truckSave(sb.VI.truckKey('V9', 'W1'), [{ id: 't1', desc: 'TEST pipe', amount: 12.5 }]));
  sb.VI.renderTruckStock(tc, { ID: 'W1' });
  assert.ok(tc.innerHTML.includes('Not sent yet: on this phone only') && tc.innerHTML.includes('TEST pipe'));
});
test('the component never reaches for a job card (no card ids or indexes)', () => {
  assert.ok(!/getElementById\(\s*'(time-wrap|receipt-wrap|bill-summary|card|detail)-/.test(visrc));
  assert.ok(!/_wos\b|_checklists\b/.test(visrc), 'reads nothing from the card list');
  for (const fn of ['renderVisits', 'renderReceipts', 'renderTruckStock', 'openCreate', 'renderBillState', 'onChange']) assert.ok(new RegExp(fn + ': ' + fn).test(visrc), fn + ' is exported');
  assert.ok(/function renderVisits\(container, wo, opts\)/.test(visrc) && /function openCreate\(wo, opts\)/.test(visrc));
});
test('onChange fires after a visit is saved, and the component refreshes itself', async () => {
  const posted = [];
  const sb = sandbox('en', (m, p, b) => { if (m === 'POST') { posted.push([p, b]); return Promise.resolve({ success: true }); } return Promise.resolve([]); });
  const seen = []; sb.VI.onChange((ev) => seen.push(ev));
  const fields = { type: 'Labor', date: '2026-12-15', start: '', end: '', what: 'Snaked the drain', note: '' };
  const c = { innerHTML: '', onclick: null, querySelector: (sel) => { const m = /data-f="(\w+)"/.exec(sel); return m ? { value: fields[m[1]] || '' } : null; } };
  await sb.VI.renderVisits(c, { ID: 'W1' }); await flush();
  const click = (act, attrs) => c.onclick({ target: { getAttribute: (k) => (k === 'data-vi' ? act : (attrs || {})[k]), parentNode: c }, preventDefault() {} });
  click('add'); click('quick', { 'data-min': '60' }); click('save');
  await flush(); await flush();
  assert.equal(posted[0][0], '/time-entry/add'); assert.equal(posted[0][1].duration_minutes_raw, 60); assert.equal(posted[0][1].invoice_description, 'Snaked the drain'); assert.equal(posted[0][1].role, 'vendor');
  assert.deepEqual(seen.map((e) => e.type), ['visits']);
});

// ── 4. totals and ceiling: page = Worker ────────────────────────────────────────────────────────
test('computeTotals matches the Worker (invoiceV2Compute) on hourly and flat', () => {
  const sb = sandbox('en');
  const ents = [{ Duration_Minutes: '90', Hourly_Rate: '50' }, { Duration_Minutes: '45', Hourly_Rate: '' }];
  const rc = [{ ID: 'R1', Amount: '20', Payment_Source: 'vendor_reimburse' }, { ID: 'R2', Amount: '15', Payment_Source: 'company_card' }];
  for (const o of [{ type: 'hourly', entries: ents, receipts: rc, vendorRate: 60, truck: 5 }, { type: 'flat', entries: ents, receipts: rc, vendorRate: 60, flat: 400, truck: 0 }, { type: 'hourly', entries: [{ Duration_Minutes: '60' }], vendorRate: 0 }]) {
    const w = W.invoiceV2Compute(o), p = sb.VI.computeTotals(o);
    assert.equal(p.total, w.total); assert.equal(p.labor, w.labor); assert.equal(p.hours, w.hours); assert.equal(p.reimburse, w.reimburseTotal); assert.equal(p.rateMissing, w.rateMissing); assert.equal(p.rate, w.rate);
  }
});
test('ceilingFor matches the Worker (vendorBillCeilingV2)', () => {
  const sb = sandbox('en');
  const est = [{ ID: 'E1', WO_ID: 'W1', Status: 'Approved', Version: '1', Subtotal: '300' }, { ID: 'E2', WO_ID: 'W1', Status: 'Approved', Version: '2', Subtotal: '450' }, { ID: 'E3', WO_ID: 'W1', Status: 'Declined', Version: '3', Subtotal: '900' }];
  for (const wo of [{ ID: 'W1', Max_Price: '' }, { ID: 'W1', Max_Price: '400' }, { ID: 'W1', Max_Price: '$600' }]) assert.equal(sb.VI.ceilingFor(wo, est), W.vendorBillCeilingV2(wo, est, {}));
  assert.equal(sb.VI.ceilingFor({ ID: 'W1' }, []), 0);
});
test('review reasons match the Worker rules (raise, own money on flat, ceiling, both photos skipped)', () => {
  const sb = sandbox('en');
  assert.deepEqual([...sb.VI.reviewReasons({ type: 'flat', flat: 350, estTotal: 300, receipts: [], ceiling: 0, total: 350 })], ['raise']);
  assert.deepEqual([...sb.VI.reviewReasons({ type: 'flat', flat: 250, estTotal: 300, receipts: [{ Amount: '5', Payment_Source: 'vendor_reimburse' }], ceiling: 300, total: 255 })], ['own_money_flat']);
  assert.deepEqual([...sb.VI.reviewReasons({ type: 'hourly', ceiling: 100, total: 120, bothSkipped: true })], ['ceiling', 'photos_skipped']);
});
test('receipt form: charge above the receipt total is refused on the page (the Worker refuses it too)', () => {
  const sb = sandbox('en');
  assert.deepEqual([...sb.VI.checkReceiptForm({ total: '100', charge: '120' })], ['over']);
  assert.deepEqual([...sb.VI.checkReceiptForm({ total: '100', charge: '60' })], []);
  assert.ok(sb.VI.checkReceiptForm({ total: '', charge: '' }).length === 2);
  assert.ok(wsrc.includes("'charge_over_total'"));
});
test('payload: v2 flag, ids, one skip as an object, two skips as a list', () => {
  const sb = sandbox('en');
  const base = { woId: 'W1', vendorId: 'V9', type: 'hourly', visitIds: ['T1'], receiptIds: ['R1'], truck: 0, total: 75, description: 'Replaced the trap', estDone: [], skips: [SB] };
  const p1 = sb.VI.buildPayload(base);
  assert.equal(p1.invoice_v2, true); assert.equal(p1.time_entry_ids, 'T1'); assert.equal(p1.receipt_ids, 'R1'); assert.equal(p1.photo_skip.side, 'before'); assert.ok(!('bill_id' in p1));
  const p2 = sb.VI.buildPayload(Object.assign({}, base, { skips: [SB, SA], billId: 'B3', type: 'flat', estDone: [true, false] }));
  assert.equal(p2.photo_skip.length, 2); assert.equal(p2.bill_id, 'B3'); assert.equal(p2.time_entry_ids, ''); assert.deepEqual(JSON.parse(JSON.stringify(p2.estimate_items)), [{ done: true }, { done: false }]);
  // the Worker reads both shapes
  assert.equal(W.photoSkipsRead({}, p2.photo_skip).after.note, 'tenant said no');
});
test('free visits / taken receipts: nothing is offered twice; an unknown billing state is never offered', () => {
  const sb = sandbox('en');
  const fv = sb.VI.freeVisits(ENTRIES.concat([{ ID: 'T3', Duration_Minutes: '10', Billed_Bill_ID: null }]), '');
  assert.deepEqual(fv.map((v) => v.id), ['T1']);
  assert.deepEqual(sb.VI.freeVisits(ENTRIES, 'B7').map((v) => v.id), ['T1', 'T2'], 'editing B7 offers its own visits again');
  const taken = sb.VI.takenReceipts([{ ID: 'B1', Receipt_IDs: 'R1', Estimate_Items_JSON: '[]', Receipts_JSON: '[{"id":"R2"}]' }, { ID: 'B2', Active: 'FALSE', Receipt_IDs: 'R3' }], '');
  assert.equal(taken.R1, 'B1'); assert.equal(taken.R2, 'B1'); assert.ok(!taken.R3);
});
test('bill phases: Waiting on Brett, Declined, Approved (locked), old-style', () => {
  const sb = sandbox('en');
  assert.equal(sb.VI.billPhase({ Status: 'waiting_review', Estimate_Items_JSON: '[]' }), 'waiting');
  assert.equal(sb.VI.billPhase({ Status: 'declined', Estimate_Items_JSON: '[]' }), 'declined');
  assert.equal(sb.VI.billPhase({ Status: 'submitted', Review_Decision: 'approve', Estimate_Items_JSON: '[]' }), 'locked');
  assert.equal(sb.VI.billPhase({ Status: 'submitted', Estimate_Items_JSON: '[]' }), 'sent');
  assert.equal(sb.VI.billPhase({ Status: 'submitted' }), 'old');
  const c = stubContainer();
  sb.VI.renderBillState(c, [{ ID: 'B1', Status: 'declined', Review_Note: 'TEST missing photos', Estimate_Items_JSON: '[]', Total: '80' }], { ID: 'W1' });
  assert.ok(c.innerHTML.includes('Declined: TEST missing photos') && c.innerHTML.includes('Edit and send again') && c.innerHTML.includes('Withdraw'));
});

// ── 5. Spanish for every new string; templates, not joins ───────────────────────────────────────
test('every T() / tf() string in vendor-invoice.js has Spanish', () => {
  const sb = sandbox('es');
  const strs = new Set();
  for (const m of visrc.matchAll(/\b(?:T|tf)\(\s*'((?:[^'\\]|\\.)*)'/g)) strs.add(m[1].replace(/\\'/g, "'"));
  for (const m of visrc.matchAll(/loadingHtml\('([^']+)'\)/g)) strs.add(m[1]);
  for (const m of visrc.matchAll(/T\(\{([^}]*)\}\[/g)) for (const x of m[1].matchAll(/:\s*'((?:[^'\\]|\\.)*)'/g)) strs.add(x[1]);
  const missing = [...strs].filter((s) => sb.esT(s) === s && sb.ES_EXTRA[s] === undefined);
  assert.deepEqual(missing, [], 'add these to ES_EXTRA in vendor-i18n.js');
  for (const s of strs) if (/\{\w+\}/.test(s)) { const es = sb.ES_EXTRA[s]; assert.ok(es, s); for (const ph of s.match(/\{\w+\}/g)) assert.ok(es.includes(ph), `${s}: Spanish keeps ${ph}`); }
  assert.ok(strs.size > 150);
});
test('vendor.html loads the component after vendor-job-order.js, and the Spanish/money tests scan it', () => {
  assert.ok(/<script src="vendor-job-order.js"><\/script>\n<script src="vendor-invoice.js"><\/script>/.test(vsrc));
  assert.ok(read('test/vendor-spanish.test.mjs').includes("read('vendor-invoice.js')"));
  assert.ok(read('test/portal-money-firewall.test.mjs').includes("'vendor-invoice.js'"));
  assert.ok(!/web-awesome|webawesome|wa-button/i.test(visrc + vsrc.slice(vsrc.indexOf('function viWO('), vsrc.indexOf('function viWO(') + 4000)), 'no Web Awesome in this build');
});

// ── 6. non-v2 vendors: today's card and invoice window are pinned (main at 3f8ac6e4; the five parts that carry invoice drafts re-pinned Dec 28 2026) ──
const MAIN = {
  'function openBillModal(': '42df4d4c2f487685', 'function _openBillModalGated(': 'ba9641b35482e674', 'function _openBillModalReal(': '8bd9504e6a41c15f',
};
test('snapshot: the old invoice window, MY TIME, PURCHASE RECEIPTS and checklist saving are unchanged for non-v2 vendors', () => {
  const pins = JSON.parse(read('test/vendor-invoice-v2-snapshot.json'));
  const strip = (s) => s.split('\n').filter((l) => !/\/\/ Dec 15 2026: (invoice v2 vendors|a v2 invoice)/.test(l)).join('\n');
  for (const [sig, hash] of Object.entries(pins)) {
    const body = sig === 'modal' ? /<div class="modal-overlay" id="modal-vendor-bill"[\s\S]*?\n<\/div>\n/.exec(vsrc)[0] : strip(grab(vsrc, sig));
    assert.equal(crypto.createHash('sha256').update(body).digest('hex').slice(0, 16), hash, sig + ' changed for non-v2 vendors');
  }
  for (const [k, v] of Object.entries(MAIN)) assert.equal(pins[k], v);
  // every v2 branch is guarded by the per-job switch and nothing else
  for (const line of vsrc.split('\n').filter((l) => /\/\/ Dec 15 2026: (invoice v2 vendors|a v2 invoice)/.test(l))) assert.ok(/^\s*if \(viOn\(woId\)/.test(line), line);
  assert.ok(/function viOn\(woId\) \{ var w = viWO\(woId\); return !!\(w && w\.invoice_v2 === true && window\.VendorInvoice\); \}/.test(vsrc));
});

// ── 7. Worker: a receipt photo uploaded through the queue is linked, not copied ─────────────────
// Behaviour test (validator Dec 15): addReceipt runs against stubbed Sheets helpers. Only a vendor request from the upload queue links the
// existing gallery row; the Receipt Reconciler, the Hub and a vendor request without the flag add their own gallery row exactly as before.
async function runAddReceipt(body) {
  const ops = [];
  const att = [{ ID: 'A1', WO_ID: 'W1', Drive_File_ID: 'F1', Active: 'TRUE', Receipt_ID: '' }];
  const fn = grab(wsrc, 'async function addReceipt(');
  const names = [...new Set((fn.match(/\b[A-Za-z_$][\w$]*(?=\()/g) || []))].filter((n) => !['addReceipt', 'if', 'for', 'while', 'switch', 'catch', 'function', 'return', 'String', 'Number', 'parseFloat', 'parseInt', 'isNaN', 'isFinite', 'Boolean', 'Date', 'Array', 'Object', 'JSON', 'Math', 'Promise', 'Set', 'Map', 'RegExp', 'Error'].includes(n));
  const stubs = {
    json: (o, st) => ({ status: st || 200, body: o }),
    fetchTab: async (env, tab) => { ops.push('read ' + tab); return tab === 'Attachments' ? att : tab === 'Work_Orders' || tab === 'Workorders' ? [{ ID: 'W1', Property_ID: 'P1', Status: 'In Progress' }] : []; },
    addRow: async (env, tab, row) => { ops.push('add ' + tab + (row && row.Drive_File_ID ? ' ' + row.Drive_File_ID : '')); return new Response(JSON.stringify({ success: true, id: 'R9' })); },
    findRecentDuplicate: async () => null, ensureColumns: async () => {},
    updateRowVerified: async (env, tab, id, f) => { ops.push('update ' + tab + ' ' + id + ' ' + JSON.stringify(f)); return { success: true }; },
  };
  const env = {};
  const proxy = new Proxy({}, { has: (t, k) => k in stubs || names.includes(k), get: (t, k) => {
    if (k in stubs) return stubs[k];
    if (k === Symbol.unscopables) return undefined;
    if (typeof k === 'string' && names.includes(k)) return async () => ({ success: true, id: 'R9', ID: 'R9' });
    return globalThis[k];
  } });
  const run = new Function('scope', 'env', 'body', `with (scope) { return (${fn})(env, body); }`);
  let res, err = null;
  try { res = await run(proxy, env, body); } catch (e) { err = e; }
  if (err) throw err;
  return { ops, res };
}
const RB = (over) => Object.assign({ wo_id: 'W1', amount: '20', receipt_total: '20', description: 'TEST pipe', store: 'TEST Store', date: '2026-12-15', added_by: 'TEST', added_by_id: 'V9', payment_source: 'company_card', source_file_id: 'F1', source_file_url: 'u' }, over);
test('addReceipt: a vendor receipt from the upload queue links the existing gallery row (no second copy)', async () => {
  const r = await runAddReceipt(RB({ role: 'vendor', from_upload_queue: true }));
  assert.ok(r.ops.some((o) => /^update Attachments A1 .*Receipt_ID/.test(o)), JSON.stringify(r));
  assert.ok(!r.ops.some((o) => o === 'add Attachments F1'), 'no second gallery row');
});
test('addReceipt: the Receipt Reconciler, the Hub and a vendor without the flag keep today\'s behaviour (own gallery row, nothing linked)', async () => {
  for (const b of [RB({ role: 'admin', from_upload_queue: true }), RB({ role: 'vendor' }), RB({ role: '', added_by: 'Receipt Reconciler' }), RB({ role: 'vendor', from_upload_queue: 'true' })]) {
    const r = await runAddReceipt(b);
    assert.ok(!r.ops.some((o) => /^update Attachments/.test(o)), 'nothing linked: ' + JSON.stringify(r.ops));
    assert.ok(!r.ops.includes('read Attachments'), 'the gallery is not even read for the link: ' + JSON.stringify(r.ops));
  }
});
test('postReceipt sends from_upload_queue only for a receipt whose photo came through the queue', async () => {
  const sent = [];
  const ctx = { call: (m, p, b) => { sent.push([p, b]); return Promise.resolve({ success: true }); }, sess: () => ({ vendor_name: 'TEST' }), vendorId: () => 'V9' };
  vm.createContext(ctx); vm.runInContext(grab(visrc, 'function postReceipt(') + '; this.postReceipt = postReceipt;', ctx);
  const p = { wo_id: 'W1', charge: 20, total: 20, store: 'TEST Store', desc: 'TEST pipe', date: '2026-12-15', pay: 'company_card' };
  await ctx.postReceipt(p, 'F1', 'u'); await ctx.postReceipt(p, '', '');
  assert.equal(sent[0][0], '/receipt/add'); assert.equal(sent[0][1].from_upload_queue, true); assert.equal(sent[0][1].role, 'vendor');
  assert.equal(sent[1][1].from_upload_queue, undefined, 'no photo, no flag');
});

// ── 8. validator fixes (Dec 15 2026) ────────────────────────────────────────────────────────────
test('billPhase: paid and any status past reviewed are locked (Message Brett), never Edit', () => {
  const sb = sandbox('en');
  for (const st of ['paid', 'reviewed', 'Paid', 'approved', 'qb_pushed']) assert.equal(sb.VI.billPhase({ Status: st, Estimate_Items_JSON: '[]' }), 'locked', st);
  assert.equal(sb.VI.billPhase({ Status: '', Estimate_Items_JSON: '[]' }), 'sent');
  assert.equal(sb.VI.billPhase({ Status: 'submitted', Estimate_Items_JSON: '[]' }), 'sent');
});
// step 1 is driven by the same rule as the Worker: the exact case the validator found
function openStep1(wo, bill, photos) {
  const sb = sandbox('en', (m, p) => Promise.resolve(p.startsWith('/attachments') ? photos : []));
  const body = { innerHTML: '', className: '', onclick: null, querySelector: () => null, querySelectorAll: () => [] };
  sb.VI.configure({ JobOrder: sb.JO, rcSheet: () => ({ close() {} }), document: { createElement: () => body, getElementById: () => null, head: { appendChild() {} }, createTextNode: () => ({}) } });
  sb.VI.openCreate(wo, bill ? { bill } : {});
  return { sb, body };
}
test('step 1: after skip set by Brett with NO note + a before skip on the invoice + 0/0 photos -> red after line and the after skip form (the Worker refuses photos_none too)', async () => {
  const wo = { ID: 'W1', Status: 'Complete', After_Photo_Skip: 'admin', Checklist: '[]' };
  const bill = { ID: 'B1', Status: 'declined', Estimate_Items_JSON: '[]', Bill_Type: 'hourly', Photo_Skip_JSON: JSON.stringify({ side: 'before', reason: 'hidden', note: 'under the slab' }) };
  const { body } = openStep1(wo, bill, []);
  for (let i = 0; i < 6; i++) await flush();
  // the Worker on the same facts
  const ws = W.photoSkipsRead(wo, [{ side: 'before', reason: 'hidden', note: 'under the slab' }]);
  assert.deepEqual(W.photoRuleV2({ before: 0, after: 0 }, ws).missing, ['photos_none'], 'the Worker refuses this');
  assert.ok(body.innerHTML.includes('Add at least 1 AFTER photo, or skip it with a reason'), 'red after line shown');
  assert.ok(body.innerHTML.includes('Skip the after photo'), 'the invoice-level after skip is offered');
  assert.ok(!body.innerHTML.includes('Add at least 1 BEFORE photo'), 'the before side is already skipped with a note');
  assert.ok(!body.innerHTML.includes('The job is complete and the photos are in.'), 'never green');
  assert.ok(/data-vi="next"[^>]*disabled/.test(body.innerHTML), 'Next is disabled');
});
test('step 1 and the Worker agree on every photo case (photoSidesToFix is empty exactly when the Worker passes)', () => {
  const sb = sandbox('en');
  const SBk = { side: 'before', reason: 'hidden', note: 'under the slab' }, SAk = { side: 'after', reason: 'denied', note: 'tenant said no' };
  const cases = [
    [{ before: 0, after: 0 }, [], {}], [{ before: 0, after: 0 }, [SBk], { After_Photo_Skip: 'admin' }], [{ before: 0, after: 0 }, [SBk], { After_Photo_Skip: 'admin', After_Photo_Skip_Reason: 'tenant moved out' }],
    [{ before: 0, after: 0 }, [SBk, SAk], {}], [{ before: 0, after: 0 }, [], { After_Photo_Skip: 'admin', Before_Photo_Skip: 'admin' }],
    [{ before: 2, after: 0 }, [], { After_Photo_Skip: 'admin' }], [{ before: 2, after: 0 }, [], {}], [{ before: 0, after: 1 }, [SBk], {}], [{ before: 1, after: 1 }, [], {}],
  ];
  for (const [p, bill, wo] of cases) {
    const wr = W.photoRuleV2(p, W.photoSkipsRead(wo, bill));
    const js = sb.JO.readPhotoSkips(wo, bill), jr = sb.JO.photoRule(p, js), sides = Array.from(sb.VI.photoSidesToFix(jr.missing, js));
    assert.equal(sides.length === 0, wr.missing.length === 0, JSON.stringify([p, bill, wo, sides, wr.missing]));
  }
});
test('viOpenInvoice: nothing cached -> asks /vendor-bills first; a failed read shows an error + Retry and never opens the form', async () => {
  const src = grab(vsrc, 'function viOpenInvoice(') + '\n' + grab(vsrc, 'function viOpenWith(');
  const opened = [], toasts = [], failed = [];
  const mk = (apiRes) => {
    const ctx = { window: {}, session: { vendor_id: 'V9' }, LANG: 'en', console: { error() {} }, Array, String, Promise, Error,
      t: (k) => k, viIdx: () => 3, viWO: (id) => ({ ID: id, invoice_v2: true }), toast: (m) => toasts.push(m), loadVendorBillSummary() {},
      showLoadFailed: (id, what) => failed.push([id, what]),
      api: () => (apiRes instanceof Error ? Promise.reject(apiRes) : Promise.resolve(apiRes)),
      VendorInvoice: { billPhase: sandbox('en').VI.billPhase, openCreate: (wo, o) => { opened.push(o); } } };
    vm.createContext(ctx); vm.runInContext(src, ctx); return ctx;
  };
  let c = mk({ error: 'The invoices list could not be read.', code: 'vendor_bills_unreadable' });
  await c.viOpenInvoice('W1'); await flush();
  assert.equal(opened.length, 0, 'no Create invoice / Submit on a failed read');
  assert.deepEqual(failed[0], ['bill-summary-3', 'invoice status — check before submitting an invoice so it is not sent twice']);
  assert.ok(toasts.length === 1);
  c = mk(new Error('offline')); await c.viOpenInvoice('W1'); await flush();
  assert.equal(opened.length, 0); assert.equal(failed.length, 2);
  c = mk([{ ID: 'B1', Status: 'submitted', Estimate_Items_JSON: '[]', Active: 'TRUE' }]); await c.viOpenInvoice('W1'); await flush();
  assert.equal(opened.length, 1); assert.equal(opened[0].bill.ID, 'B1', 'an existing invoice opens for EDIT, never a second one');
  c = mk([]); await c.viOpenInvoice('W1'); await flush();
  assert.equal(opened.length, 2); assert.equal(opened[1].bill, undefined, 'no invoice yet -> a new one');
  c = mk([{ ID: 'B2', Status: 'paid', Estimate_Items_JSON: '[]', Active: 'TRUE' }]); await c.viOpenInvoice('W1'); await flush();
  assert.equal(opened.length, 2, 'a paid invoice is locked'); assert.ok(toasts.includes('Message Brett to change this.'));
});

// ── 9. "Message Brett" goes to the number in Config vendor_contact_sms (Dec 15 2026) ───────────
test('Message Brett / Call Brett: sms: and tel: links to the job\'s contact_sms, default when blank; Worker reads Config vendor_contact_sms', () => {
  const sb = sandbox('en');
  const c = stubContainer();
  sb.VI.renderBillState(c, [{ ID: 'B1', Status: 'waiting_review', Estimate_Items_JSON: '[]', Total: '80' }], { ID: 'W1', contact_sms: '+1 (410) 555-0100' });
  assert.ok(c.innerHTML.includes('href="sms:+14105550100?body=') && c.innerHTML.includes('href="tel:+14105550100"') && c.innerHTML.includes('Call Brett'), c.innerHTML);
  const d = stubContainer();
  sb.VI.renderBillState(d, [{ ID: 'B1', Status: 'waiting_review', Estimate_Items_JSON: '[]', Total: '80' }], { ID: 'W1' });
  assert.ok(d.innerHTML.includes('href="sms:+14439617927?body=') && d.innerHTML.includes('href="tel:+14439617927"'));
  const es = sandbox('es'), e = stubContainer();
  es.VI.renderBillState(e, [{ ID: 'B1', Status: 'waiting_review', Estimate_Items_JSON: '[]', Total: '80' }], { ID: 'W1' });
  assert.ok(e.innerHTML.includes('Escribirle a Brett') && e.innerHTML.includes('Llamar a Brett'));
  const fn = new Function(grab(wsrc, 'function vendorContactSms(').replace('VENDOR_CONTACT_SMS_DEFAULT', "'+14439617927'") + '; return vendorContactSms;')();
  assert.equal(fn({ vendor_contact_sms: '' }), '+14439617927');
  assert.equal(fn({ vendor_contact_sms: '410-555-0100' }), '4105550100');
  assert.equal(fn(null), '+14439617927');
  assert.ok(/if \(_v2on\) \{ const _sms = vendorContactSms\(config\);/.test(wsrc), 'only v2 jobs carry the number (non-v2 responses unchanged)');
});

// ── 10. a quick-duration visit shows the day the vendor picked (staging run, Dec 15 2026) ──────────
test('visits: Work_Date (quick-duration visit) is the visit day, not the day it was typed in', () => {
  const sb = sandbox('en');
  const v = sb.VI.freeVisits([{ ID: 'T9', WO_ID: 'W1', Role: 'vendor', Entered_By_ID: 'V9', Duration_Minutes: '60', Work_Date: '2026-12-10', Created_Date: '2026-12-15T22:30:00Z', Billed_Bill_ID: '' }], '');
  assert.equal(v[0].day, '2026-12-10');
});
