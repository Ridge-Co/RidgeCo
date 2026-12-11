# W-9 check: BillPayment query fix — Dec 6 2026 — PR into main, head `fix/w9-billpayment-query` (cut from main tip 2c447ba), merged: no

## CURRENT
**Status: one-line fix, unit tests pass (test/w9-check.test.mjs, 16). GATED (QuickBooks read), so the failure-fixer did not merge it. Waiting for Brett.**
Cause: live `GET /vendors/w9-check` answers 502 with "QuickBooks refused the BillPayment query: Invalid query" (checked Dec 6 11:09Z). Ledger F-1796230181375-qtp5 (21 page hits since Dec 2). The Vendor query worked; the BillPayment query with a named column list was refused.
Fix: the BillPayment query is now `select * from BillPayment where TxnDate ...` (the form QuickBooks documents for every entity). The code still reads only VendorRef, TotalAmt, TxnDate, PayType from each row. Read-only; nothing written.
NOT verified live: the real QuickBooks answer (the broker cannot reach this query). After merge and deploy, `GET /vendors/w9-check` must answer 200.
Silent-failure check: unchanged; a QuickBooks refusal still returns ok:false, 502, a visible Retry card and a Monday "could not run" email.

## Pre-build gate
Shapes: `endpoint` `external` `money`-adjacent (reads payments only). Bug fix of an existing endpoint, no new feature. Every item took its default; nothing N. No UI, text, schema, scheduler or auth change.

## Late requests
None.

## FEATURE_LOG
**[FL-20261206-w9-billpayment-query]** W-9 check BillPayment query is `select *`. Regression rule: never name a column list in a QuickBooks BillPayment query without checking the live answer. Tests: test/w9-check.test.mjs.
