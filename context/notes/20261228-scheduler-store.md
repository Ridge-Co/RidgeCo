# The scheduler's records leave the Google Sheet — Dec 28 2026 — PR into main, head `feat/sched-store`

## CURRENT
**Status: built, stress-tested, reviewed twice by an independent reader; Brett merges.** Step 2 of Project doc `claude/sheets-reads-forever-plan-dec28.md`.

- State lives in one Durable Object record (existing class `ReadMeterStore`, own instance `sched-v1`: no new class, binding or migration). A write names the
  number it read and lands only if nobody wrote in between (one storage transaction).
- The Config row `Scheduler_State` stays as a copy, written before a job starts. `/cron/status`, `/health` and the other readers still read that copy.
- **Starts in compare mode:** the Sheet is in charge exactly as before. After 24 hours and 200 calls with no difference it switches itself on. A difference restarts the count.
- Store unreachable or read-only: a call stands aside; the Sheet method takes over once the copy has been still for 10 minutes (the next tick). When the store is
  back the two are merged job by job, the later run wins.
- **Off switch:** Config `SCHED_STORE` = off. The Sheet is back in charge on the next call.
- The login check's live read is handed to the job, so checking the token costs no extra read (PR #843's remembered token saved nothing in production: most calls
  land on a new instance with no memory).

Reads for each job: about 4.7 before (4 + the login check), about 1 to 1.3 after it switches on. During compare mode: about 4.

Known limit: two callers in the same second, while the store answers only one of them and the copy is older than 10 minutes, can both start a job. The Apps Script
holds a script lock, so this needs a hand-started run at that moment.

## Pre-build gate
Shapes: job, shared state. C2 no cron added. C3 trouble is filed as `sched_store_*` (one row an hour per kind); a Config row overwritten by a misplaced copy is a P0 that names it.
C9 GATED: these jobs send texts, emails and invoices. C17 no new tab or column; `SCHED_STORE` is an optional Config key.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261228-sched-store]** Regression rules:
1. No job starts unless its claim is in the store AND in the Sheet copy (store mode), or verified in the Sheet (Sheet mode).
2. Never start a job on a guess: store unreachable means stand aside.
3. In a Durable Object, read the request body before the check, and do check-and-write in one storage transaction.
4. The Sheet copy is never dropped: it is what makes a rollback safe.
Tests: `test/scheduler-store.test.mjs` (the daily job runs exactly once under store outages, lost answers, a read-only store, late results and the switch).
