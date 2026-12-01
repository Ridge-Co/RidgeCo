# 2026-11-30 receipt-recon-company-card-pickers

## CURRENT
Brett: on the Receipt Reconciler, a receipt the scanner suggested as a BMORE / 1864 business expense could not be pointed at a work order or unit even though it is not confirmed (Lowe's $45.10 on 11/28 for 1111 E 43rd St with an open work order; Towson Appliance $129.95 on 08/03). Live queue rows #216 and #101 are both `category: company` ("PO bmore = company expense"), so the card used the business-expense layout, which kept the unit and work-order pickers hidden behind a small "Bill this to a customer instead" checkbox, and the property started blank.

Two fixes:
1. `receipt-reconciler.html`: on a business-expense card the property, unit, work-order and "type a WO number" pickers are always visible, with a line saying the business-expense label is only a suggestion. Two buttons: "Confirm as business expense" (unchanged) and "Bill to this work order". The hidden checkbox and `toggleBillCustomer` are gone.
2. `worker.js` `receiptReconConfirm`: confirming WITH a work order on a card whose suggestion was `company` used to write the Receipts row as category `company` (carrying a work order) while still folding it into the invoice. It is now `billable`, like any job receipt. Refund suggestions keep their category; no-work-order business expenses are unchanged; customer-card receipts are still refused.

Tests: `test/receipt-reconciler-accuracy-ui.test.mjs` (pickers visible, picking property fills WO list, Bill button posts the picked WO), `test/receipt-expense-path.test.mjs` (company-suggested + WO is billable and folds into the invoice). All receipt tests, `scripts/ui-check.mjs receipt-reconciler.html` and the pre-build-gate test pass.

## Pre-build gate
Shapes: `ui write money`. Small fix to an existing screen; defaults from the Nov 17 receipt-recon-accuracy note apply (warn, never block; undo already exists via Move back to Pending). Money: GATED (receipts bill customers), Brett merges. Companion actions: none new. Silent-failure check: no catch added; picking a WO that does not exist is still refused by the server with a message.

## Late requests
(none)

## FEATURE_LOG
Rule: a "business expense" suggestion (BMORE / 1864 hint) is never a lock. Every pending receipt card always offers the property, unit and work-order pickers; a confirm with a work order is billable.
