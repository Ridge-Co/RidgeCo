# Vendor job guard re-reads the job before refusing (Dec 16 2026)

## CURRENT
- Ledger F-1796261441932-jev7: `wo_scope_denied role=vendor session=2 wo=WO-1303` at 17:19Z. Vendor 2 is Alex Busey, and WO-1303 IS assigned to vendor 2 (checked live: one row, Vendor_ID "2", Accepted). PR #758 read this as "the job moved away from Oscar"; that was wrong. The refusal used an old copy of Work_Orders this Worker still held after the job was moved to Alex.
- Fix (worker.js `woKeyedReadDenied`): before refusing a vendor, read Work_Orders fresh once and check again. Allowed on the fresh read = served, logged as `wo_scope_recheck_allowed` (Success TRUE, both vendor ids). Still refused = the fresh copy decides the moved-job message, and the internal note names the vendor the guard saw. One extra Sheets read, only on a refusal; a quota-busy error still becomes the router's 429.
- Test: test/wo-moved-vendor.test.mjs case C (cached copy on V1, sheet moved to V2, same moment): V2 is served, no wo_scope_denied row, old vendor now gets wo_not_yours. Without the fix C fails (5 checks). Full suite 617/617 locally.

## Pre-build gate
- Not money, QuickBooks, PII, auth secrets or customer text. It only stops a wrong refusal; it never lets a vendor see a job the live sheet doesn't give him. SAFE (R-2).

## Late requests
- none

## FEATURE_LOG
- 2026-12-16 | worker.js woKeyedReadDenied | A vendor refusal on a WO-keyed read is re-checked against a fresh Work_Orders read before it is final (stale per-isolate cache refused Alex on WO-1303).
