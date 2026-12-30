// Vendor invoice v2, PR 3 (Hub) + Brett's Dec 15 2026 update: the review card (incl. "Both photos skipped" with both reasons), a failed
// vendor text shown loudly, waiting / declined bills kept out of the invoice builder, the Needs Attention list, and the four-step v2 entry
// in "Enter a vendor bill" with Save anyway. Also proves the functions open PR #738 edits were not touched.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';

const root = new URL('../', import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), 'utf8');
const idx = read('index.html'), hsrc = read('hub-invoice-v2.js'), visrc = read('vendor-invoice.js'), wsrc = read('worker.js'), fail = read('failures.html');
function grab(src, sig) {
  const st = src.indexOf(sig); if (st < 0) throw new Error('not found: ' + sig);
  const open = src.indexOf('{', st); let d = 0, i = open;
  for (; i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}') { d--; if (!d) break; } }
  return src.slice(st, i + 1);
}
function hub(apiImpl, els) {
  const posts = [];
  const document = { getElementById: (id) => (els || {})[id] || null };
  const sb = { console, Promise, Date, JSON, Math, parseFloat, parseInt, encodeURIComponent, String, Array, Object, setTimeout, document, window: {} };
  sb.window = sb; sb.api = (m, p, b) => { if (m === 'POST') posts.push([p, b]); return Promise.resolve(apiImpl(m, p, b)); }; sb.toast = () => {};
  vm.createContext(sb);
  vm.runInContext(`${visrc}\n${hsrc}\nthis.HV = HubInvoiceV2; this.VendorInvoice = VendorInvoice;`, sb);
  return { HV: sb.HV, posts };
}
const flush = () => new Promise((r) => setTimeout(r, 0));
const BOTH = { ID: 'B9', WO_ID: 'TEST-WO-3', Vendor_ID: 'TV2', Vendor_Name: 'TEST Vendor', Status: 'waiting_review', Bill_Type: 'hourly', Hours: '1', Labor_Total: '60.00', Total: '60.00', Estimate_Items_JSON: '[]',
  Photo_Skip_JSON: JSON.stringify([{ side: 'before', reason: 'phone', note: 'TEST phone died' }, { side: 'after', reason: 'denied', note: 'TEST tenant said no photos' }]), Invoice_Description: 'Swapped the kitchen outlet' };

test('review card: both photos skipped shows the heading and BOTH reasons, with Approve and Decline', () => {
  const { HV } = hub(() => []);
  const html = HV.reviewCardHtml(BOTH, {});
  assert.ok(html.includes('Both photos skipped'));
  assert.ok(html.includes('Before photo skipped: Phone or camera problem — TEST phone died'));
  assert.ok(html.includes('After photo skipped: Tenant or owner did not allow photos — TEST tenant said no photos'));
  assert.ok(html.includes('data-hv="approve"') && html.includes('data-hv="decline"') && html.includes('Waiting on Brett'));
});
test('review card: raise, ceiling and own-money reasons, the vendor reason and the photos-not-checked flag', () => {
  const { HV } = hub(() => []);
  const b = { ID: 'B1', Status: 'waiting_review', Bill_Type: 'flat', Flat_Rate: '450', Total: '470', Receipts_Reimburse_Total: '20', Increase_Reason: 'TEST extra prep', Photo_Check_Failed: 'TRUE' };
  const r = HV.waitingReasons(b, 400, 420);
  assert.ok(r.some((x) => /above the approved estimate \$400\.00/.test(x)) && r.some((x) => /Own-money receipts/.test(x)) && r.some((x) => /above the most this job may cost \(\$420\.00\)/.test(x)));
  const html = HV.reviewCardHtml(b, { estTotal: 400, ceiling: 420 });
  assert.ok(html.includes('TEST extra prep') && html.includes('Photos were not checked'));
});
test('Photo_Skip_JSON is read the same way as the Worker (one object, a list, an unreadable cell)', () => {
  const { HV } = hub(() => []);
  const W = new Function(grab(wsrc, 'function photoSkipsFromJson(') + '\nreturn photoSkipsFromJson;')();
  for (const cell of ['', JSON.stringify({ side: 'before', reason: 'hidden', note: 'x y z' }), BOTH.Photo_Skip_JSON, 'not json']) assert.deepEqual(JSON.parse(JSON.stringify(HV.skipsOf({ Photo_Skip_JSON: cell }))), W(cell));
});
test('a failed vendor text is said loudly and is not retried; a second decision changes nothing', () => {
  const { HV } = hub(() => []);
  const bad = HV.reviewResultHtml({ success: true, status: 'submitted', sms_sent: false, sms_failed: true, sms_reason: 'opted out' }, 'approve');
  assert.ok(/NOT texted \(opted out\)/.test(bad) && /not retried/.test(bad));
  assert.ok(/Already decided earlier; nothing changed and nothing was sent/.test(HV.reviewResultHtml({ success: true, unchanged: true }, 'decline')));
  assert.ok(/Not saved: .*Nothing was sent/.test(HV.reviewResultHtml({ error: 'Bill B1 changed while you were deciding' }, 'approve')));
});
test('invoice builder: waiting and declined bills are never priced', () => {
  const { HV } = hub(() => []);
  assert.ok(['submitted', 'reviewed', ''].every((s) => HV.billPickable({ Status: s })));
  assert.ok(!HV.billPickable({ Status: 'waiting_review' }) && !HV.billPickable({ Status: 'declined' }) && !HV.billPickable({ Status: 'submitted', Active: 'FALSE' }));
  const fn = grab(idx, 'function loadVendorBillForInvoice(');
  assert.ok(/HubInvoiceV2\.billPickable\(b\)/.test(fn) && /waiting on your review/.test(fn));
});
test('on a work order: the waiting card, a declined note and the shared-photo warning render; decline needs a note; approve calls /vendor-bill/review', async () => {
  const el = { innerHTML: '', onclick: null };
  const { HV, posts } = hub((m, p) => {
    if (p.startsWith('/vendor-bills')) return [BOTH, { ID: 'B8', Status: 'declined', Review_Note: 'TEST covers it', Vendor_Name: 'TEST V', Total: '10' }];
    if (p.startsWith('/estimates')) return [];
    if (p.startsWith('/receipts')) return [{ ID: 'R1', Shared_Photo_Warning: { source_file_id: 'F1', receipt_total: 100, charged: 120, wo_ids: ['TEST-WO-1', 'TEST-WO-2'] } }, { ID: 'R2', Shared_Photo_Warning: { source_file_id: 'F1', receipt_total: 100, charged: 120, wo_ids: ['TEST-WO-1', 'TEST-WO-2'] } }];
    if (p === '/vendor-bill/review') return { success: true, status: 'submitted', sms_sent: true };
    return [];
  }, { 'hubv2-wo-K': el });
  await HV.mountWO('K', 'TEST-WO-3', { ID: 'TEST-WO-3' }); await flush();
  assert.ok(el.innerHTML.includes('Both photos skipped') && el.innerHTML.includes('Declined invoice from TEST V') && el.innerHTML.includes('TEST covers it'));
  assert.equal((el.innerHTML.match(/charged on several jobs/g) || []).length, 1, 'one warning per photo, not per receipt row');
  const msg = { innerHTML: '', textContent: '' }, note = { value: '' }, btns = [{ disabled: false }, { disabled: false }];
  const card = { getAttribute: () => 'B9', querySelector: (s) => (s.includes('note') ? note : msg), querySelectorAll: () => btns };
  const click = (act) => el.onclick({ target: { getAttribute: () => act, closest: () => card } });
  click('decline'); assert.ok(/Write a note for the vendor first/.test(msg.innerHTML)); assert.equal(posts.length, 0);
  click('approve'); await flush();
  assert.deepEqual(posts[0][0], '/vendor-bill/review'); assert.equal(posts[0][1].decision, 'approve'); assert.equal(posts[0][1].bill_id, 'B9');
  assert.ok(/Approved\./.test(msg.innerHTML) && /The vendor was texted/.test(msg.innerHTML));
});
test('Needs Attention lists every invoice waiting on Brett, and a failed load says so with Retry', async () => {
  const el = { innerHTML: '', onclick: null };
  const { HV } = hub((m, p) => (p.startsWith('/vendor-bills?status=waiting_review') ? [BOTH] : []));
  await HV.mountList(el); await flush();
  assert.ok(el.innerHTML.includes('Vendor invoices waiting on you (1)') && el.innerHTML.includes('Work order TEST-WO-3') && el.innerHTML.includes('Both photos skipped'));
  const e2 = { innerHTML: '' };
  const { HV: H2 } = hub(() => ({ error: 'Sheets busy' }));
  await H2.mountList(e2); await flush();
  assert.ok(/Could not check for vendor invoices waiting on you: Sheets busy/.test(e2.innerHTML) && /Retry/.test(e2.innerHTML));
  assert.ok(/HubInvoiceV2\.mountList\(document\.getElementById\('hubv2-waiting'\)\)/.test(fail) && fail.includes('<script src="hub-invoice-v2.js"></script>'));
});
test('Enter a vendor bill: only a v2 vendor gets the four steps; the save is a hub v2 bill with Save anyway on a refusal', () => {
  assert.ok(idx.includes('<script src="vendor-invoice.js"></script>\n<script src="hub-invoice-v2.js"></script>'));
  const hb = grab(idx, 'function hubBillHtml(');
  assert.ok(/HubInvoiceV2\.mountWO\(k, woId, wo\); HubInvoiceV2\.mountBillPanel\(k, woId, wo\)/.test(hb) && hb.includes('id="hubv2-bill-') && hb.includes('class="hubv2-keep"'));
  assert.ok(idx.includes('.hubv2-on > :not(.hubv2-keep) { display: none !important; }'));
  assert.ok(/HubInvoiceV2\.panelShown\(k\)/.test(grab(idx, 'function hubBillToggle(')), 'opening the panel (Show or hubBillOpen) runs the v2 check; nothing is read while it is closed');
  assert.ok(/if \(form\.style\.display === 'none'\) return;/.test(hsrc));
  const save = grab(hsrc, 'function save(');
  assert.ok(/body\.Entered_By = 'hub'/.test(save) && /body\.save_anyway = true/.test(save) && /'\/vendor-bill\/add'/.test(save));
  assert.ok(/invoice_v2: true/.test(grab(visrc, 'function buildPayload(')), 'the shared payload builder marks it v2 (the Worker keeps a hub bill without the flag on the old path)');
  assert.ok(/if \(!listed\(list, vid\)\) \{ form\.classList\.remove\('hubv2-on'\)/.test(hsrc), 'a vendor not in vendor_invoice_v2 keeps the old form');
  const { HV } = hub(() => []);
  assert.ok(HV.listed('3, 7', '7') && !HV.listed('17', '7') && !HV.listed('', '7'));
  // The Worker side: Brett never waits on himself and Save anyway passes the red list (PR 1)
  const plan = grab(wsrc, 'async function invoiceV2Plan(');
  assert.ok(/!check\.ok && !\(hub && body\.save_anyway === true\)/.test(plan) && /check\.needsReview && !hub \? 'waiting_review' : 'submitted'/.test(plan));
});
test('PR #738 overlap: openWODetail, renderIRCard, voidVendorBill, invRefreshMemoDefault match #738 as merged (Dec 17); v2 work must not change them', () => {
  // Dec 18 2026 (helper vendors build, not v2 work): openWODetail gained the Helpers section insert and renderIRCard the "Helper on WO-x" label;
  // Dec 23 2026 (who gets messages, not v2 work): openWODetail gained one "Who gets messages" button.
  // Dec 30 2026 (deposit is not Invoiced, not v2 work): openWODetail gained the Proposal row and renderIRCard the signed-proposal box; test/manual-verify-proposal-billing-ui.mjs drives both.
  // both re-pinned on purpose. test/helper-vendors.test.mjs pins what those two additions do.
  const pins = { 'function openWODetail(': 'a0680b1e00046ffa', 'function renderIRCard(': '5d1012e26e12ed3f', 'function voidVendorBill(': '4ef96cc5e0fe6ad2', 'function invRefreshMemoDefault(': 'f5ed80e2e3f4f1fb' };
  for (const [sig, h] of Object.entries(pins)) assert.equal(crypto.createHash('sha256').update(grab(idx, sig)).digest('hex').slice(0, 16), h, sig);
});
test('the Hub review card never puts customer price, markup or margin on screen', () => {
  assert.ok(!/Customer_|Markup|Margin|Profit|Invoice_Total|Sell_Price/.test(hsrc));
});

// ── validator fixes (Dec 15 2026) ───────────────────────────────────────────────────────────────
test('mountWO: a work order whose vendor is not on v2 and has no v2 invoice reads NO estimate and NO receipts', async () => {
  const run = async (cfg, bills, wo) => {
    const calls = [], el = { innerHTML: '', onclick: null };
    const { HV } = hub((m, p) => { calls.push(p); if (p.startsWith('/config')) return cfg; if (p.startsWith('/vendor-bills')) return bills; return []; }, { 'hubv2-wo-K': el });
    await HV.mountWO('K', 'TEST-WO-7', wo); await flush(); await flush();
    return { calls, el };
  };
  let r = await run({ vendor_invoice_v2: 'TV2' }, [{ ID: 'B1', Vendor_ID: 'TV1', Status: 'submitted', Total: '10' }], { ID: 'TEST-WO-7', Vendor_ID: 'TV1' });
  assert.ok(!r.calls.some((p) => p.startsWith('/estimates') || p.startsWith('/receipts')), JSON.stringify(r.calls));
  assert.equal(r.el.innerHTML, '');
  r = await run({ vendor_invoice_v2: 'TV2' }, [], { ID: 'TEST-WO-7', Vendor_ID: 'TV2' });
  assert.ok(r.calls.some((p) => p.startsWith('/estimates')) && r.calls.some((p) => p.startsWith('/receipts')), 'a v2 vendor gets the extras');
  r = await run({ vendor_invoice_v2: '' }, [{ ID: 'B2', Vendor_ID: 'TV1', Status: 'waiting_review', Estimate_Items_JSON: '[]', Total: '10' }], { ID: 'TEST-WO-7', Vendor_ID: 'TV1' });
  assert.ok(r.calls.some((p) => p.startsWith('/estimates')), 'a v2 invoice already on the job gets the extras even if the vendor was switched off');
  r = await run({ error: 'Config could not be read' }, [], { ID: 'TEST-WO-7', Vendor_ID: 'TV2' });
  assert.ok(/Could not read which vendors use the new invoice/.test(r.el.innerHTML), 'a failed /config read is said, not hidden');
  assert.ok(!r.calls.some((p) => p.startsWith('/estimates')));
});
test('Hub callers of /vendor-bills show a failed read instead of "no bills" (pinned #738 functions left alone)', () => {
  const f1 = grab(idx, 'function loadSplitReassignRows('), f2 = grab(idx, 'function loadVendorBillForInvoice('), f3 = grab(idx, 'function loadInvoiceReview('), f4 = grab(idx, 'function bvRenderPreview(');
  assert.ok(/if \(!Array\.isArray\(results\[1\]\)\)/.test(f1) && /Could not read the vendor bills on this job/.test(f1) && !/catch\(function\(\)\{ return \[\]; \}\),\s*\]\)/.test(f1));
  assert.ok(f2.indexOf('if (!Array.isArray(bills)) {') < f2.indexOf('No bill on this job yet.') && /Could not read the vendor bills for this job/.test(f2) && /Retry/.test(f2));
  assert.ok(/if \(!Array\.isArray\(bills\)\) throw new Error/.test(f3) && !/_irBills = Array\.isArray\(bills\) \? bills : \[\]/.test(f3));
  assert.ok(/could not check its vendor bills/.test(f4) && !/\/vendor-bills[^\n]*catch\(function\(\) \{ return \[\]; \}\)/.test(f4));
});
