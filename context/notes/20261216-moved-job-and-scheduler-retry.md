# Vendor portal explains a job that moved away + scheduler retries a no-connection GitHub call - Dec 16 2026 - PR #758 into main, head `fix/moved-job-and-scheduler-retry-dec16` (cut from main tip 82203ff), merged: no

## CURRENT
**Status: built and tested locally (full suite 616/616); PR open.** Follow-up to PR #757 (same day). Brett asked: "fix 2" (ci_context_sync) and "update the portal to explain it more clearly" (WO-1303).

1. **WO-1303 / ledger F-1796261441932-jev7.** WO-1303 moved from Oscar to Alex on Dec 16 00:59Z. At 17:19Z Oscar opened it again (old text link or a page open from
   before the move) and the vendor portal's reads got a bare `404 Not found`, so the card just failed to load. The refusal itself was right.
   - `worker.js` `woKeyedReadDenied`: when a VENDOR asks about a job that exists and is assigned to someone else, the answer is 404 with
     `code: 'wo_not_yours'`, English + `error_es`. It never says who has the job. A job that does not exist, and every other role, still gets the bare
     404. Still logged as `wo_scope_denied` (Success FALSE), now with "(job is assigned to another vendor; old link or a page open from before it moved)".
   - `vendor.html`: the portal `api()` hands any `wo_not_yours` answer to `vendorJobMoved`, which shows ONE notice per job above the list
     ("WO-1303: This job is no longer assigned to you, so it was taken off your list. If you think that is a mistake, contact Ridge Co.") and
     reloads the list. A text link (`?wo=`) to a job not in the current list now clears the empty search and says the job may be finished
     (ALL JOBS) or moved. Spanish for both in `vendor-i18n.js` (not checked by a native speaker).
2. **ci_context_sync / ledger F-1796649496320-mu92.** Apps Script's `UrlFetchApp` sometimes cannot open a connection at all ("Address unavailable"),
   5 times since Dec 7, always alone; each one reopened a P1. `http_` in `apps-script/hub-scheduler/HubScheduler.gs` now tries once more after 3 s,
   ONLY for no-connection errors (`httpNoConnection_`: Address unavailable, DNS error, unknown host). Nothing reached GitHub on the first try, so a
   workflow cannot be started twice. A timeout is not retried. A second failure returns the same text as before plus "(tried twice)", so it still
   reaches the failure ledger. **Live only after HubScheduler.gs is pasted into the Hub Scheduler Apps Script project** (not deployed by a merge).

**Tests:** new `test/wo-moved-vendor.test.mjs` (13; real Worker with fake Sheets + the real vendor.html functions; 6 fail on old code, the rest
crash on it) and `test/scheduler-http-retry.test.mjs` (7; the real `http_`/`runGithub_` with a fake UrlFetchApp; fails on old code).

## Pre-build gate
Shapes: `endpoint` (an error answer), `ui` (vendor portal notice), `job` (Apps Script scheduler). Brett asked for both directly.
- C3 failure visibility: unchanged or better. The refusal is still logged; the scheduler still files a second failure.
- Portal money rule: the notices carry no money words and never name the other vendor (test B5).
- Customer-facing words: two new vendor sentences, English + Spanish, plain. C9: not GATED (no money, QuickBooks, messages, logins).
- N: a "message Ridge Co" button in the notice (D-44 is still open on which number vendors should text).
Companion actions included: paste HubScheduler.gs into Apps Script after merge; mark both ledger rows fixed.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261216-moved-job-and-scheduler-retry]** Regression rules:
1. A vendor's WO-keyed read of a job assigned to another vendor answers 404 `code: wo_not_yours` with `error_es`, never naming the other vendor;
   a nonexistent job or another role keeps the bare 404; every refusal is still logged as `wo_scope_denied`.
2. vendor.html shows one notice per job for `wo_not_yours` and reloads the list; never a silent failed card.
3. `http_` in HubScheduler.gs retries only no-connection errors, once, after 3 s; a timeout or HTTP error is never retried.
Tests: `test/wo-moved-vendor.test.mjs`, `test/scheduler-http-retry.test.mjs`.
