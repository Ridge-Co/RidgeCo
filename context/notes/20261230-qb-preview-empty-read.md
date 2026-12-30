# QuickBooks preview said "No owner found" and "Work order not found, trade defaulted to General" about good records — Dec 30 2026 — PR into main, head `fix/qb-preview-empty-read-dec30` (cut from main tip 7542f8b), merged: no

## CURRENT
**Cause (reproduced with the live functions):** approving a bill in the Hub sends `/workorder/update` (saves the memo) and opens the QuickBooks preview at the same moment.
`fetchTabs` treated Work_Orders as already loaded, waited for its other tabs, then went BACK to the shared 6-second cache for its answer. The save had cleared Work_Orders
from that cache in the meantime, so the preview got an empty list with no error. No work order means no property, no owner, and trade falls back to General: one cause, both messages.

**Fix:** `fetchTabs` keeps its own copy of what it read, for every caller (124 functions use it). `qbSendInvoice` also refuses with a retry message, and reports a P1, if Work_Orders,
Properties, Owners or Vendors ever comes back with no rows. The owner and work order messages now name the real problem.

**Past invoices:** the real send already refuses when no owner is found, in the single and combined paths, so the false General could not reach an invoice through a send.
All sheet rows checked Dec 30: every Invoice_Review row resolves to a work order, a property and an owner.

**Not done:** splitting one job across trades (Brett's ask the same day) is a separate design.

## Pre-build gate
Shapes: money, endpoint, shared read path. C2 no cron. C3 a missing core list is reported and refused. C9 GATED, Brett merges. C17 no Sheet change.
Companion actions included: clearer owner and work order messages. B26 n/a, the screen is Brett's only.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261230-qb-preview-empty-read]** Regression rules:
1. `fetchTabs` never reads `__tabCache` for its answer after an await; the caller's own copy is the answer.
2. A core tab with zero rows is a failed read, never "no owner" or "no work order".
3. When the work order is missing, say only that; do not also blame the property's owner.
Silent-failure check: forced a cache clear mid-read, a failed network read and an empty core tab; the first returns good data, the second throws, the third is a 503 plus a P1 ledger row.
Tests: `test/tab-read-survives-save.test.mjs` (4 of its checks fail on the old code), `test/vendor-additional-work.test.mjs`.
