# Queue #322: reassigning a receipt now voids the old work order's gallery image — Dec 9 2026 — branch `fix/queue-322-reassign-void-attachment`

## CURRENT
**Status: built, unit-tested, NOT verified on staging (nightly runner has no staging write path for the Receipt Reconciler). PR open for Brett; the change is inside the receipt money path, so the runner does not merge it.**

- `receiptReconReassign` (worker.js) now calls `voidAttachmentForReceipt(env, original.ID)` right after the old Receipts row is voided and before `addReceipt`, and returns `attachment_void` in the answer (before `...addJson`).
- A swallowed helper error is logged as a P2 `softFail` (`receiptReconReassign:attachmentVoid`); the reassign itself is not failed.
- Nothing else changed: Receipts, Invoice_Review, QuickBooks batch fields and the queue row update are untouched. No schema change.
- Test: `test/receipt-reassign-attachment-void.test.mjs` (21 checks, includes a run of the real helper on an in-memory Attachments tab).

**Feature log rule:** Reassigning a receipt to another work order must also void the old work order's Attachments gallery row (keyed by the OLD Receipt_ID, before the new row is written), the same as undo/refund.

## Pre-build gate
Shapes: `write` `record` `endpoint` `photo`. Scheduled run, nobody to ask; every item took its default.

Items that are N (known gaps):
- B5 Undo / restore: partly. The voided gallery row is soft (Active FALSE, never deleted) so it can be set back by hand; there is no Hub button to restore it. Reassigning back to the old WO writes a fresh row, so the image comes back.
- B9 Who hears about it: n/a, nobody is texted or emailed.
- B15 History: N. No separate log line for the void beyond the `attachment_void` field in the answer and the P2 failure row on error.
- B27 Where else will he look: N. No screen reads `attachment_void`; the old WO gallery and owner portal simply stop listing the image.
- Photo items: the image file itself is never touched; only the old gallery row is hidden. The new WO keeps its own row through `addReceipt`.

Defaults taken: soft void only (C: delete means hide); P2 failure logged, reassign not blocked (money move already happened); owner-facing views show less, never more.

Companion actions included: failure logged to Needs Attention on error; response field so a caller can see the result.

## Late requests
(none yet)
