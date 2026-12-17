# ops-queue-prepare accepts queued and approved rows (D-35) — Dec 11 2026 — PR #728 into main, head `fix/ops-queue-prepare-queued-approved` (cut from main tip a723b87), merged: no

## CURRENT
**Status: built, local tests pass, PR #728 -> `main` open, waiting for Brett's merge. GATED class (token-reachable write on Ops_Build_Queue), so no session merges it.**

- PR #728 -> `main` (base checked on the PR itself). Head `fix/ops-queue-prepare-queued-approved`, cut from main tip a723b87. No staging twin PR; staging NOT verified. BUILD_VERSION untouched. No temp or nudge commits.
- Why (Decision Inbox D-35, approved by Brett Dec 11 2026): the nightly build runner picks rows that are pinned or at stage `queued` AND have a saved `Build_Brief`. Every such row had an empty brief, and `POST /ops-queue-prepare` (the Prepare agent's only write path) refused any row whose Status was not exactly `greenlit`, so nothing could ever be built.
- What changed (worker.js only): new PURE `queuePreparePlan(row, brief, nowMs)` decides the write; `opsQueuePrepare` uses it and writes through `updateRowVerified` (read back).
  - Status `greenlit`: unchanged behaviour, Status -> `prepared` + brief. Stage is unchanged by this (greenlit and prepared are both the `approved` family, so a stored `queued` Stage stays valid).
  - Stage `approved` or `queued` (worked out with `queueStageOf`, never the raw Stage cell): ONLY `Build_Brief` is written. Status, Build_State, Stage, Pinned untouched, so the runner still picks the row.
  - Such a row that already has a non-empty brief: 409, not overwritten.
  - Every other stage (review incl. pinned-but-unapproved, building, pr_open, merged, live, done, blocked, snoozed, dropped): 409, nothing written.
  - Token gate (`_opsQueueOk`), route wiring and `HUB_PROD_WRITE_PATHS` unchanged.
  - A write that does not read back: 500 + P1 failure row `queue_prepare_write_lost` (was a plain `updateRow` with no re-read).
- Tests (local, Node 22): `node --check worker.js` OK. New `test/ops-queue-prepare.test.mjs` 108/108 checks. Full suite `node --test --test-concurrency=4 test/*.test.mjs` (359 files) on main a723b87 + this change + this note: 550 tests, 550 pass, 0 fail, incl. `pre-build-gate.test.mjs` 326/326 and `queue-v2.test.mjs`. (An unthrottled run of the suite on untouched main in this sandbox showed 42 "Cannot find module" process failures that all pass when re-run one by one; the throttled runs above are clean.)
- NOT verified: staging, production, the live Prepare agent run against the real queue.
- Left open: after merge, the Prepare agent should be pointed at stage approved/queued rows with an empty brief (it reads `GET /ops-queue`, which already returns `stage` on every active row).

## Pre-build gate
Shapes: `endpoint` `write`. Decided by Brett in D-35 (scope), the rest from defaults; no questions needed.
- B5 Undo: Y. A saved brief can be cleared from the sheet/board; nothing is deleted.
- B15 History: N. No Stage_Log line is added for a brief save (Stage does not change); the failure ledger records lost writes.
- B16 Bulk / B28 lists / B33 phone: n/a (one-row API call, no screen).
- B17 Duplicates: Y. A retry on a row that already has a brief is refused, so nothing is written twice.
- B25 Role matrix: Y. Only the queue token or the admin secret; identity from the credential; token gate unchanged.
- B31 Settings, not constants: N. The allowed stages and the 45,000-character cap are constants (same as before).
- C3 Nothing fails silently: Y (verified write, P1 failure row, 500 with the reason). C4 verify the write: Y. C2 no cron: nothing scheduled added. C6/C7 no money, no PII touched. C8 branch first, Brett merges. C9 GATED: yes (token write path). C11 safe blank: blank Stage worked out from Status. C12 existing data: no backfill. C17 ensureColumns reused.
- D1 reads: one more read than before (the verify re-read). D2: if the re-read is quota-blocked the call says "could not be confirmed as saved" and a retry is refused if the brief landed, so never a double write.
Companion actions included: refuse-overwrite of an existing brief; verified write; failure row on a lost write.

## Late requests
None yet (first delivery).

## FEATURE_LOG
**[FL-20261211-ops-queue-prepare-queued-approved]** `POST /ops-queue-prepare` accepts rows at stage approved / queued (D-35). Regression rules:
1. Which rows it may touch is decided ONLY by `queuePreparePlan`, using `queueStageOf` (never the raw Stage cell). Allowed: stage `approved` / `queued`. Everything else is 409 with nothing written.
2. For a non-greenlit row it writes ONLY `Build_Brief`. It never writes Status building/done/dropped, Build_State, Stage or Pinned. Greenlit rows keep greenlit -> prepared.
3. A non-greenlit row with a saved brief is never overwritten.
4. The token gate is unchanged; `/ops-queue-prepare` is not on `HUB_PROD_WRITE_PATHS`.
5. The write is read back (`updateRowVerified`); a lost write is a 500 and a P1 `queue_prepare_write_lost` failure row.
Tests: `test/ops-queue-prepare.test.mjs`.
