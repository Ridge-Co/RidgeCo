// Nov 30 2026 (Brett): split one receipt across several work orders / properties / business expense.
// Run: node test/receipt-split.test.mjs
// Part 1 tests the PURE arithmetic (receiptSplitPlan). Part 2 runs the REAL receiptReconSplit, undo and the reassign guard from worker.js against fake Sheets.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, '..', 'worker.js'), 'utf8');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('  ✓ ' + m); } else { fail++; console.log('  ✗ FAIL: ' + m); } };
function extractFn(name) {
  let start = src.indexOf(`async function ${name}(`);
  if (start === -1) start = src.indexOf(`function ${name}(`);
  if (start === -1) throw new Error(name + ' not found');
  let i = src.indexOf('{', src.indexOf(')', start)), d = 0;
  for (; i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}') { d--; if (d === 0) { i++; break; } } }
  return src.slice(start, i);
}
const cap = (src.match(/const RECEIPT_SPLIT_MAX_ROWS = \d+;/) || [''])[0];
if (!cap) throw new Error('RECEIPT_SPLIT_MAX_ROWS missing');
const plan = new Function(cap + '\n' + extractFn('receiptSplitPlan') + '\nreturn receiptSplitPlan;')();
const wo = (id, extra) => Object.assign({ wo_id: id }, extra || {});

console.log('arithmetic');
{
  // Brett's duct receipt: $231.02 split evenly between two places = $115.51 each, adds back to the total
  let r = plan(231.02, 'even', [wo('WO-1288'), wo('WO-1020')]);
  ok(r.ok && r.cents.join() === '11551,11551', '$231.02 evenly in two = $115.51 + $115.51');
  r = plan(100, 'even', [wo('A'), wo('B'), wo('C')]);
  ok(r.ok && r.cents.join() === '3334,3333,3333' && r.cents.reduce((a, b) => a + b) === 10000, '$100.00 in three: spare cent goes to the first row, total exact');
  r = plan(231.02, 'amount', [wo('A', { amount: '100.00' }), wo('B', { amount: '131.02' })]);
  ok(r.ok && r.cents.join() === '10000,13102', 'dollar amounts that match the total are accepted');
  r = plan(231.02, 'amount', [wo('A', { amount: '100' }), wo('B', { amount: '100' })]);
  ok(!r.ok && /add up to \$200\.00 but the receipt is \$231\.02 \(short by \$31\.02\)/.test(r.error), 'short: says how far off, in plain words');
  r = plan(231.02, 'amount', [wo('A', { amount: '200' }), wo('B', { amount: '40' })]);
  ok(!r.ok && /over by \$8\.98/.test(r.error), 'over: says how far over');
  r = plan(231.02, 'amount', [wo('A', { amount: '231.02' }), wo('B', { amount: '0' })]);
  ok(!r.ok && /greater than \$0\.00/.test(r.error), 'a $0.00 row is refused');
  r = plan(231.02, 'percent', [wo('A', { percent: 50 }), wo('B', { percent: 50 })]);
  ok(r.ok && r.cents.join() === '11551,11551', '50% / 50%');
  r = plan(100, 'percent', [wo('A', { percent: 33.33 }), wo('B', { percent: 33.33 }), wo('C', { percent: 33.34 })]);
  ok(r.ok && r.cents.join() === '3333,3333,3334', '33.33 / 33.33 / 33.34 percent on $100.00');
  r = plan(231.02, 'percent', [wo('A', { percent: 60 }), wo('B', { percent: 30 })]);
  ok(!r.ok && /add up to 90%, not 100%/.test(r.error), 'percents must add to 100');
  r = plan(231.02, 'percent', [wo('A', { percent: 70 }), wo('B', { percent: 30 })]);
  ok(r.ok && r.cents.reduce((a, b) => a + b) === 23102 && r.cents[0] === 16171, '70/30: rows add to the exact total (last row takes the rounding cent)');
  r = plan(231.02, 'even', [wo('A')]);
  ok(!r.ok && /at least two rows/.test(r.error), 'one row is not a split');
  r = plan(231.02, 'even', [wo('A'), wo('A')]);
  ok(!r.ok && /Rows 1 and 2 go to the same place/.test(r.error), 'two rows on the same work order are refused');
  r = plan(231.02, 'even', [wo('A'), { no_wo: true, property_id: '' }]);
  ok(r.ok, 'a work order row plus a Ridge Co expense row is fine');
  r = plan(231.02, 'even', [{ no_wo: true, property_id: '85' }, { no_wo: true, property_id: '85' }]);
  ok(!r.ok && /same place/.test(r.error), 'two expense rows on the same property are refused');
  r = plan(231.02, 'even', [wo('A'), { wo_id: '' }]);
  ok(!r.ok && /Row 2 needs a work order/.test(r.error), 'a row with no work order and no expense tick is refused');
  r = plan(0, 'even', [wo('A'), wo('B')]);
  ok(!r.ok, 'a $0.00 receipt cannot be split');
  r = plan(231.02, 'wat', [wo('A'), wo('B')]);
  ok(!r.ok && /Pick how to split/.test(r.error), 'an unknown way to split is refused');
  r = plan(231.02, 'even', Array.from({ length: 40 }, (_, i) => wo('W' + i)));
  ok(!r.ok && /at most/.test(r.error), 'a very large split hits the safety ceiling with a plain message');
  // property check: any total, any count, even and percent always add back to the cent
  let bad = 0;
  for (let t = 8; t <= 4000; t += 37) for (let n = 2; n <= 7; n++) {
    const rows = Array.from({ length: n }, (_, i) => wo('W' + i, { percent: 100 / n }));
    const e = plan(t / 100, 'even', rows); if (!e.ok || e.cents.reduce((a, b) => a + b) !== t || e.cents.some(c => c <= 0)) bad++;
  }
  ok(bad === 0, 'even split always adds to the exact total across 600+ totals and 2-7 rows');
}

console.log('endpoint');
const jsonResp = (o, status = 200) => ({ status, body: o, json: async () => o, clone() { return this; } });
function world(opts = {}) {
  const tabs = {
    Receipt_Recon_Queue: [
      { ID: '1', Status: 'pending', Total: '231.02', Vendor: 'Home Depot', Receipt_Date: '2026-07-06', PO_Reference: '1928 E 28th St', Invoice_Number: 'WK31235957', Source_File_ID: 'F1', Source_File_URL: 'u1', Suggestion: JSON.stringify({ category: 'billable', action: 'suggest' }) },
      { ID: '2', Status: 'pending', Total: '50.00', Vendor: 'Home Depot', Receipt_Date: '2026-07-06', Source_File_ID: 'F2', Suggestion: JSON.stringify({ category: 'customer_paid' }), Manual_Customer_Card: 'TRUE' },
      { ID: '3', Status: 'pending', Total: '-20.00', Vendor: 'Home Depot', Receipt_Date: '2026-07-06', Source_File_ID: 'F3', Suggestion: JSON.stringify({ category: 'refund' }) },
      { ID: '4', Status: 'confirmed', Total: '10.00', Vendor: 'Home Depot', Receipt_Date: '2026-07-06', Source_File_ID: 'F4', Suggestion: '{}' },
    ],
    Receipts: [],
    Work_Orders: [{ ID: 'WO-1288', Property_ID: '52', Description: 'dryer vent' }, { ID: 'WO-1020', Property_ID: '14', Description: 'welbrook' }],
  };
  const updates = [], irAdds = [], irRemoves = [], attVoids = [], adds = [];
  let nextId = 1000;
  const deps = {
    json: (o, s) => jsonResp(o, s),
    fetchTab: async (env, t) => (tabs[t] || []).map(r => ({ ...r })),
    softFail: async () => {},
    ensureColumns: async () => {},
    updateRow: async (env, t, id, fields) => {
      if (opts.failTag && t === 'Receipts' && fields.Split_Group && String(id) === opts.failTag) throw new Error('sheet write failed');
      if (opts.failQueue && t === 'Receipt_Recon_Queue') throw new Error('queue write failed');
      updates.push({ t, id: String(id), fields }); const r = (tabs[t] || []).find(x => String(x.ID) === String(id)); if (r) Object.assign(r, fields); return { status: 200 };
    },
    addReceipt: async (env, body) => {
      adds.push(body);
      if (opts.failOn && adds.length === opts.failOn) return jsonResp({ error: 'sheet down' }, 500);
      if (opts.dupOn && adds.length === opts.dupOn) return jsonResp({ success: true, duplicate: true, amount: String(body.amount) });
      const id = String(nextId++);
      tabs.Receipts.push({ ID: id, Active: 'TRUE', QB_Email_Sent: 'FALSE', Store: body.store, Amount: String(body.amount), WO_ID: body.wo_id, Property_ID: body.property_id, Category: body.category, Description: body.description, Source_File_ID: body.source_file_id, QB_Batch_Status: opts.sendingId === id ? 'sending' : '' });
      return jsonResp({ success: true, id, amount: String(body.amount) });
    },
    scopeCoveringSignatureForWO: async (env, w) => (opts.coveredWo && opts.coveredWo === w ? { scope_id: '7' } : null),
    appendReceiptToInvoiceReview: async (env, a) => { irAdds.push(a); return { linked: true, already_sent: opts.alreadySent === a.wo_id }; },
    removeReceiptFromInvoiceReview: async (env, a) => { irRemoves.push(a); return { unlinked: true }; },
    voidAttachmentForReceipt: async (env, id) => { attVoids.push(String(id)); return { voided: true }; },
    qbDeleteNeeded: (rc, qid) => ({ receipt_id: rc.ID, queue_id: qid }),
    QB_BATCH_COLS: ['QB_Batch_Status', 'QB_Batch_Sent_Date', 'QB_Reversed_Date', 'QB_Email_Subject', 'QB_Batch_Error', 'QB_Delete_Confirmed', 'QB_Delete_Confirmed_Date'],
    QB_BATCH_MAX_PER_CALL: 5, QB_BATCH_DEFAULT_PER_CALL: 3, __qbBatchInflight: new Set(), invalidateTabCache: () => {},
    _rcNorm: (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''),
  };
  const helperFns = ['qbBatchStatus', 'qbBatchWaiting', 'qbBatchSendable', 'qbBatchSubject', 'qbBatchWrite', 'qbBatchQueuedNote', 'receiptRowIsCustomerCard', 'qbBatchFresh', 'qbBatchStillDue', 'qbBatchClaimHeld'];
  const main = ['receiptSplitPlan', 'receiptReconSplit', 'voidSplitReceiptsForQueueRow', 'voidConfirmedReceiptForQueueRow', 'receiptReconUndo', 'findReceiptForQueueRow'];
  const names = Object.keys(deps);
  const body = cap + '\n' + helperFns.concat(main).map(extractFn).join('\n') + '\nreturn { ' + main.concat(['qbBatchStatus']).join(', ') + ' };';
  const fns = new Function(...names, body)(...names.map(n => deps[n]));
  return { tabs, updates, irAdds, irRemoves, attVoids, adds, split: async (b) => { const r = await fns.receiptReconSplit({}, b); return { status: r.status, ...(await r.json()) }; }, undo: async (b) => { const r = await fns.receiptReconUndo({}, b); return { status: r.status, ...(await r.json()) }; }, fns };
}
const duct = (extra) => Object.assign({ id: '1', mode: 'even', amount: '231.02', parts: [{ wo_id: 'WO-1288', property_id: '52' }, { wo_id: 'WO-1020', property_id: '14' }] }, extra || {});

{
  const w = world();
  const r = await w.split(duct());
  ok(r.ok && r.split && r.parts.length === 2, 'the duct split goes through: two parts');
  ok(w.adds.length === 2 && w.adds.every(a => a.amount === '115.51') && w.adds[0].wo_id === 'WO-1288' && w.adds[1].wo_id === 'WO-1020', 'two receipts of $115.51, one per work order');
  ok(w.adds.every(a => a.source_file_id === 'F1' && a.category === 'billable' && a.store === 'Home Depot' && a.date === '2026-07-06' && a.receipt_number === 'WK31235957'), 'each part keeps the same photo, store, date and receipt number, and is billable');
  ok(+r.total === 231.02 && r.parts.reduce((s, p) => s + Number(p.amount), 0).toFixed(2) === '231.02', 'the parts add back to $231.02 exactly');
  const tagged = w.tabs.Receipts;
  ok(tagged.length === 2 && tagged[0].Split_Group && tagged[0].Split_Group === tagged[1].Split_Group && tagged[0].Split_Part === '1/2' && tagged[1].Split_Part === '2/2', 'parts share a Split_Group and are numbered 1/2 and 2/2');
  ok(w.irAdds.length === 2 && w.irAdds.map(a => a.wo_id).join() === 'WO-1288,WO-1020' && w.irAdds.every(a => a.amount === '115.51'), 'each part is folded into its own work order invoice, $115.51 each');
  const q = w.tabs.Receipt_Recon_Queue[0];
  ok(q.Status === 'confirmed' && q.Confirmed_Receipt_ID === '1000,1001' && q.Confirmed_WO_ID === 'WO-1288,WO-1020' && /Split into 2 parts/.test(q.Notes), 'queue row is confirmed and remembers every part');
  ok(!r.parts.some(p => p.invoice_link && p.invoice_link.already_sent), 'no "already invoiced" flag when nothing was sent');
  ok(r.qb_email && r.qb_email.queued === true && r.qb_email.sent === false, 'nothing goes to QuickBooks now: the parts wait in the daily batch');
  ok(w.adds.every(a => !/split/i.test(a.description || '')), 'no internal split wording leaks into the customer-facing description');
}
{
  const w = world({ alreadySent: 'WO-1020' });
  const r = await w.split(duct());
  ok(r.ok && r.parts[1].invoice_link.already_sent === true, 'a part landing on an already-invoiced work order is flagged for repair (existing mechanism), not silently billed');
}
{
  const w = world({ coveredWo: 'WO-1020' });
  const r = await w.split(duct());
  ok(r.ok && w.irAdds.length === 1 && r.parts[1].invoice_link.reason === 'covered_by_signed_proposal', 'a part on a signed-proposal job is NOT folded into an invoice');
}
{
  const w = world();
  const r = await w.split({ id: '1', mode: 'amount', amount: '231.02', parts: [{ wo_id: 'WO-1288', property_id: '52', amount: '131.02' }, { no_wo: true, property_id: '', amount: '100.00' }] });
  ok(r.ok && w.adds[1].category === 'company' && w.adds[1].wo_id === '' && w.adds[0].amount === '131.02', 'a business-expense part is recorded as a company expense with no work order');
  ok(w.irAdds.length === 1, 'the expense part never touches an invoice');
}
{
  const w = world();
  const r = await w.split({ id: '1', mode: 'percent', parts: [{ wo_id: 'WO-1288', percent: 70 }, { wo_id: 'WO-1020', percent: 30 }] });
  ok(r.ok && w.adds[0].amount === '161.71' && w.adds[1].amount === '69.31', 'percent split: 70% = $161.71, 30% = $69.31 (adds to $231.02)');
  ok(w.adds[0].property_id === '52' && w.adds[1].property_id === '14', 'property is taken from the work order when the page does not send it');
}
{
  const w = world();
  const r = await w.split(duct({ parts: [{ wo_id: 'WO-1288' }, { wo_id: 'WO-9999' }] }));
  ok(r.status === 400 && /No work order with ID "WO-9999"/.test(r.error) && w.adds.length === 0 && w.updates.length === 0, 'a work order that does not exist is refused before anything is written');
  const m = await w.split({ id: '1', mode: 'amount', amount: '231.02', parts: [{ wo_id: 'WO-1288', amount: '100' }, { wo_id: 'WO-1020', amount: '100' }] });
  ok(m.status === 400 && /short by/.test(m.error) && w.adds.length === 0, 'rows that do not add up are refused, nothing written');
  const c = await w.split(duct({ id: '2' }));
  ok(c.status === 409 && c.code === 'customer_card_no_split' && w.adds.length === 0, "a customer-card receipt can never be split into billable or expense receipts");
  const f = await w.split(duct({ id: '3', amount: '20.00' }));
  ok(f.status === 409 && f.code === 'refund_no_split' && w.adds.length === 0, 'a refund cannot be split (yet)');
  const d = await w.split(duct({ id: '4' }));
  ok(d.status === 409 && w.adds.length === 0, 'an already confirmed receipt cannot be split again');
  const n = await w.split(duct({ id: '99' }));
  ok(n.status === 404, 'unknown receipt');
}
{
  const w = world({ failOn: 2 });
  const r = await w.split(duct());
  const part1 = w.tabs.Receipts[0];
  ok(r.status === 500 && /Part 2 of 2 was not saved/.test(r.error) && /pulled back/.test(r.error), 'part 2 failing says so and says the earlier part was pulled back');
  ok(part1.Active === 'FALSE' && /split rolled back/.test(part1.Description), 'part 1 is voided (Active FALSE) with a note');
  ok(w.irRemoves.length === 1 && w.irRemoves[0].receipt_id === '1000' && w.attVoids.join() === '1000', 'part 1 is pulled back out of the invoice and its attachment voided');
  ok(w.tabs.Receipt_Recon_Queue[0].Status === 'pending', 'the receipt stays pending, ready to try again');
}
{
  const w = world({ dupOn: 2 });
  const r = await w.split(duct());
  ok(r.status === 500 && /double tap/.test(r.error) && w.tabs.Receipts[0].Active === 'FALSE' && w.tabs.Receipt_Recon_Queue[0].Status === 'pending', 'a double-tap duplicate stops the split and rolls back');
}
{
  const w = world({ failTag: '1001' });
  const r = await w.split(duct());
  ok(r.status === 500 && w.tabs.Receipts.every(x => x.Active === 'FALSE') && w.tabs.Receipt_Recon_Queue[0].Status === 'pending', 'a part that cannot be tagged rolls everything back');
}
{
  const w = world({ failQueue: true });
  const r = await w.split(duct());
  ok(r.status === 500 && w.tabs.Receipts.length === 2 && w.tabs.Receipts.every(x => x.Active === 'FALSE') && w.irRemoves.length === 2, 'if the receipt cannot be marked done, both parts are pulled back (never half-posted)');
}

console.log('undo and guards');
{
  const w = world();
  await w.split(duct());
  const u = await w.undo({ id: '1' });
  ok(u.ok && u.split === true && u.voided_receipt_id === '1000,1001', 'undo reports both parts');
  ok(w.tabs.Receipts.every(x => x.Active === 'FALSE'), 'both parts are voided');
  ok(w.irRemoves.map(x => x.receipt_id).join() === '1000,1001' && w.irRemoves.every(x => x.amount === 115.51), 'both amounts come back out of their invoices');
  ok(w.attVoids.join() === '1000,1001', 'both attachments are voided');
  const q = w.tabs.Receipt_Recon_Queue[0];
  ok(q.Status === 'pending' && q.Confirmed_Receipt_ID === '' && q.Confirmed_WO_ID === '', 'the receipt is back in Pending, clean, ready to be re-confirmed or re-split');
}
{
  const w = world({ sendingId: '1001' });
  await w.split(duct());
  const before = w.updates.length;
  const u = await w.undo({ id: '1' });
  ok(u.status === 409 && /being emailed to QuickBooks/.test(u.error) && w.updates.length === before && w.tabs.Receipts.every(x => x.Active !== 'FALSE'), 'undo is refused (nothing changed) while one part is being sent to QuickBooks');
}
{
  const w = world();
  await w.split(duct());
  w.tabs.Receipts[0].QB_Email_Sent = 'TRUE';
  const u = await w.undo({ id: '1' });
  ok(u.ok && u.qb_delete_needed && u.qb_delete_needed_count === 1, 'a part already emailed to QuickBooks can still be undone and says what to delete there by hand');
}
{
  const w = world();
  await w.split(duct());
  const row = w.tabs.Receipt_Recon_Queue[0];
  const v = await w.fns.voidConfirmedReceiptForQueueRow({}, row, 'reassigned');
  ok(v.status === 409 && /Undo confirmation/.test(v.error) && w.tabs.Receipts.every(x => x.Active !== 'FALSE'), 'reassign / mark-as-refund are refused on a split receipt and change nothing');
  ok(await w.fns.findReceiptForQueueRow({}, row) === null, 'the single-receipt finder never guesses a row for a split receipt (no amount-signature fallback)');
}
console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
