# 2026-11-30 receipt-split (split one receipt across several jobs)

## CURRENT
Brett (duct receipt, Home Depot $231.02, one purchase used on two properties): "need a way to split receipts going forward … as many work orders as I want … reconcile against the total … dollar amount or percentage … items with taxes recalculated would be nice but may be more than I need." Later answers: even split for this one, any number of rows, ship split-an-already-confirmed receipt later, by-item with tax later.

Built (v1):
- Reconcile Receipts card: **✂️ Split across several jobs** panel. Rows = property / unit / work order (or typed WO number) or **Business expense**; modes **Evenly**, **By dollar amount**, **By percent**. Live line "Assigned $X of $T · Remaining $R"; Confirm split stays off until the rows add up to the receipt amount exactly and every row has a place to go. Editing the receipt amount above re-checks live.
- Worker `POST /receipt-recon/split`: integer-cent math (even: spare cents to the first rows; percent: last row takes the rounding cent, percents must total 100; amount: must equal the total). Each part becomes its own normal Receipts row (same Source_File, store, date, receipt number; billable, or company for a business-expense part) so invoices, the daily QuickBooks batch, markup and the photo gallery work unchanged. New columns `Split_Group`, `Split_Part` (e.g. 1/2). Work order parts go through the same signed-proposal check and invoice append as a normal confirm, with the existing "already invoiced" repair flag.
- All or nothing: if any part fails (or is a double-tap duplicate, or the queue row cannot be marked done) every part already written is voided and pulled back out of its invoice and the receipt stays Pending.
- Undo confirmation reverses every part (voids rows, removes invoice amounts, voids attachments, lists QuickBooks entries to delete by hand). Reassign and Mark-as-refund refuse a split receipt with a plain message (Undo first).
- Queue row keeps the list of parts in `Confirmed_Receipt_ID` / `Confirmed_WO_ID` (comma lists); the Confirmed tab shows "split in N".
- Nothing goes to QuickBooks at confirm; the parts wait in the daily batch like any receipt.

Tests: `test/receipt-split.test.mjs` (57: math, endpoint, rollback, undo, guards), `test/receipt-reconciler-split-ui.test.mjs` (61: phone 412 + desktop 1366 + server refusal), all other receipt tests, `qb-batch-and-reverse`, `pre-build-gate`, `scripts/ui-check.mjs receipt-reconciler.html`, `silent-failure-lint`.

## Pre-build gate
Shapes: `money` `record` `list` `ui` `endpoint` `write` `doc` (invoice line). GATED (money, QuickBooks): Brett merges.
- Known gaps (N): (1) splitting an already-confirmed receipt (Brett: later; today: Undo, then split). (2) split by line item with tax recalculated (Brett: later). (3) splitting a refund (refused with a plain message). (4) splitting a customer-card receipt (refused: those are never billed). (5) agent write allow-list `HUB_PROD_WRITE_PATHS` NOT extended: split is a human page action only.
- Row cap: Brett said "no limit". The build has a technical safety ceiling of 12 rows (`RECEIPT_SPLIT_MAX_ROWS`) because every part is several sheet writes inside one request; asked beyond that, the page answers in plain words. Raise it in one constant if he ever needs more.
- Business expense row: not answered by Brett; defaulted to allowed (a part with no work order is recorded as a Ridge Co expense).
- Customer-facing words: no "split" wording is added to receipt descriptions (descriptions can reach invoices). The part label lives only in Split_Part.
- Duplicate guard: two rows to the same work order (or two expense rows on the same property) are refused up front, so the 30-second duplicate guard in `addReceipt` is never tripped by a legitimate split.
- Silent-failure check: no new catch swallows; failures return a plain error and roll back.
Companion actions: undo (built), edit after create via Undo then re-split (built), notification: none.

## Late requests
(none yet)

## FEATURE_LOG
Rule: a receipt may be split across several work orders / properties / business expense; the parts must add up to the receipt total to the cent; each part is its own normal receipt sharing one photo; a failed part rolls back all parts; reassign/refund tools refuse split receipts, undo reverses all parts.
