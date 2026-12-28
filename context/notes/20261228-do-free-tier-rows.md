# Storage free-limit fix: two Durable Objects read far too many rows — Dec 28 2026 — PR into main, head `fix/read-meter-prune-rows` (cut from main tip 50c0e0e), merged: no

## CURRENT
**Status: built and unit-tested. Brett's answer on Decision Inbox D-71 (Dec 28 2026): try a code change before paying for the Cloudflare plan.**

What happened: on Dec 26 every Durable Object (Read Meter, Activity Log, Tasks, Crew) failed with "Exceeded allowed rows read or written in Durable Objects
free tier" until the 00:00 UTC daily reset. The free allowance is shared by all of them.

Most likely cause (from the code; Cloudflare's own per-object usage was not available to this session):
- `ReadMeterStore._prune` listed every `f:` instance marker on each save. Markers live 8 days and there is one per Worker instance (52 instances were stored for
  two hours on Dec 28, so roughly 5,000 markers over 8 days). The once-a-minute limit was in memory only, so it restarted each time the object was unloaded.
- `ActivityBuffer /push` listed the whole waiting buffer on every logged action, which gets worse when flushes are failing.

Fix: the slow sweep runs at most every 6 hours and its time is stored; a push reads one row instead of the whole buffer. Same retention, same cap, same answers.

NOT verified: real rows-read numbers in Cloudflare. Watch `read_meter_store`, `activity_push` and `tasks_store_unreachable` in the failure ledger for a week.
If the limit is hit again, the next step is the $5/month Workers Paid plan (Brett is willing if code is not enough).
Not in this PR: the Google Sheets read limit. That is queue #419 (Config cache); Config was 104 of 277 Sheets reads in the hour checked on Dec 28.

## Pre-build gate
Shapes: none of the money, record or screen shapes (internal storage housekeeping). C2 no cron. C3 errors still return 500 and reach the failure ledger.
C9 SAFE: no money, QuickBooks, personal data, login or message code. C17 no Sheet column or tab.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261228-do-free-tier-rows]** Regression rules:
1. Never list a whole Durable Object prefix on a per-request path. Rows read are limited per day across ALL Durable Objects on the free plan.
2. A "do this at most every N minutes" guard inside a Durable Object is stored, not kept in memory.
Tests: `test/do-rows-read.test.mjs`.
