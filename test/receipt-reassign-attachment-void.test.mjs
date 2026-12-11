// Queue #322 (Dec 9 2026): reassigning a confirmed receipt must void the OLD work order's gallery Attachments row.
// Same style as receipt-recon-reassign-refund-search.test.mjs: static checks on the real function bodies, plus a
// behavioural run of the real voidAttachmentForReceipt against an in-memory Attachments tab.
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name) {
  const i = src.indexOf('async function ' + name + '(');
  const start = i >= 0 ? i : src.indexOf('function ' + name + '(');
  if (start < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', start));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(start, j + 1);
}
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };

const body = grab('receiptReconReassign');
const iVoid = body.indexOf("updateRow(env, 'Receipts', original.ID");
const iAtt = body.indexOf('voidAttachmentForReceipt(env, original.ID)');
const iAdd = body.indexOf('addReceipt(env,');
const iRet = body.lastIndexOf('return json({ ok: true');
ok(iAtt > 0, 'reassign calls voidAttachmentForReceipt on the OLD receipt id');
ok(iVoid > 0 && iVoid < iAtt, 'the attachment void comes after the old Receipts row is voided');
ok(iAtt < iAdd, 'the attachment void comes BEFORE addReceipt, so it can never hit the new gallery row');
ok(/attachment_void: attachmentVoid, \.\.\.addJson/.test(body.slice(iRet)), 'attachment_void is in the response before ...addJson so the spread cannot overwrite it');
for (const k of ['ok: true', 'wo_id', 'property_id', 'voided_receipt_id: original.ID', 'invoice_link: invoiceLink', 'qb_email: qbEmail', 'qb_delete_needed: qbDeleteNeededFor']) ok(body.slice(iRet).includes(k), 'response still has ' + k);
ok(/attachmentVoid && attachmentVoid\.error\) await softFail\(env, 'receiptReconReassign:attachmentVoid'/.test(body) && /severity: 'P2'/.test(body.slice(iAtt, iAdd)), 'a swallowed void error is logged as a P2 softFail, not silent');
ok(!/return json\([^)]*attachmentVoid\.error/.test(body), 'a void error does not fail the reassign');
ok(/voidAttachmentForReceipt\(env, original\.ID\)/.test(src.slice(src.indexOf('Shared reversal core'), src.indexOf('async function receiptReconReassign('))), 'the shared undo/refund core still calls the helper (no regression)');
ok(/voidAttachmentForReceipt\(env, w\.id\)/.test(src), 'the other existing caller is untouched');

// Behaviour: run the real helper against an in-memory Attachments tab.
const helper = grab('voidAttachmentForReceipt');
const tab = [
  { ID: 'A1', Receipt_ID: 'R-OLD', Active: 'TRUE', WO_ID: 'WO-A' },
  { ID: 'A2', Receipt_ID: 'R-NEW', Active: 'TRUE', WO_ID: 'WO-B' },
];
const writes = [];
const env = {};
const ensureColumns = async () => {};
const fetchTab = async () => tab.map(r => ({ ...r }));
const updateRow = async (e, name, id, patch) => { writes.push([name, id, patch]); const r = tab.find(x => x.ID === id); Object.assign(r, patch); };
const fn = new Function('ensureColumns', 'fetchTab', 'updateRow', helper + '; return voidAttachmentForReceipt;')(ensureColumns, fetchTab, updateRow);
let r = await fn(env, 'R-OLD');
ok(r.voided === true && r.attachment_id === 'A1', 'old row voided');
ok(tab[0].Active === 'FALSE' && tab[1].Active === 'TRUE', 'only the old row is voided; the new WO row stays active');
ok(writes.length === 1 && writes[0][2].Active === 'FALSE', 'one soft-void write, never a delete');
r = await fn(env, 'R-OLD');
ok(r.voided === false && r.reason === 'not_found', 'second call is a harmless no-op (idempotent)');
r = await fn(env, 'R-NONE');
ok(r.voided === false && r.reason === 'not_found', 'receipt with no gallery row returns not_found');
const bad = new Function('ensureColumns', 'fetchTab', 'updateRow', helper + '; return voidAttachmentForReceipt;')(ensureColumns, async () => { throw new Error('sheet down'); }, updateRow);
r = await bad(env, 'R-OLD');
ok(r.voided === false && /sheet down/.test(r.error), 'a sheet error is returned (so the caller can log it), not thrown');
console.log(`receipt-reassign-attachment-void: ${n} checks passed`);
