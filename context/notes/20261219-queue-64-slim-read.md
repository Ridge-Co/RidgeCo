# Queue #64 Phase 0 of 4: slim queue read (ids= and brief=0) — Dec 19 2026 — PR into main (number in the PR header), head `feat/queue-64-slim-read` (cut from main tip 8b3e345), merged: no

## CURRENT
**Status: built and unit-tested, waiting for Brett's merge. The row (#64) is GATED because Phases 1 to 3 change `wrangler.toml` and the telemetry path; this Phase 0 PR is read-only and adds no infrastructure.**

- `GET /ops-queue?ids=56,57,64` returns only those rows (any status). Ids not found come back in `missing_ids`; more than 100 ids or an odd-looking id is a 400. The response keeps `ok`, `count`, `truncated`.
- `GET /ops-queue?brief=0` (alone, with `ids`, or with `all=1`) replaces each row's `Build_Brief` with `Build_Brief_Chars` (its length, a number; 0 means no brief).
- With neither parameter the response is exactly what it was (tests check no new keys appear).
- Tests: `test/ops-queue-slim-read.test.mjs` (16 checks, the REAL `opsQueueRead`). Existing `ops-queue-read-all-active`, `ops-queue-upgrade`, `queue-v2`, `ops-queue-prepare` pass.
- **Phase 0 of 4. NOT built:** the GH Broker change (separate repo: let `ops_queue_get` pass `ids` and `brief` through; until then the broker cannot use these parameters, so the 600 KB read in the overnight runs does not shrink yet), the Prepare prompt change (scheduled task, not this repo), D1 / `wrangler.toml` (Phase 1), reading telemetry from D1 (Phase 2), the run ledger (Phase 3).
- NOT verified: against the live Sheet or the broker (production read path needs the merge first). Unit-tested only.
- Brief was dated Nov 16 (over 30 days). Re-checked against live code: `opsQueueRead` still has no `ids` / `brief` options and no D1 binding exists, so the plan stands.

## Pre-build gate
Shapes: `endpoint` `list`. Nobody was available to ask (scheduled run), so every item took its default.

Items that are N or partly:
- B16 Bulk / B28 Long lists: N/A (an API read, no screen).
- B25 Role matrix: unchanged. The read is already on the narrow `OPS_QUEUE_TOKEN` allow-list and admin; this adds two query parameters, no new route, no new field. Rows contain titles and briefs only, no money or personal data about customers.
- B27 Where else will he look: N/A (no screen).
- B31 Settings, not constants: the 100-id cap is a constant (a size guard).
- D1 Sheets read quota: the read still makes ONE sheet read, same as before; no extra reads were added.
- D9 Staging: the read path has no outside system, so staging adds nothing beyond the unit test.

Defaults taken (brief QUESTIONS): Q1 skip Cloudflare Queues, D1 only (Phases 1+). Q2 two databases (Phase 1). Q3 change the Prepare prompt and GH Broker to use the slim read and run ledger: not done in this PR (separate repo and scheduled task).

Companion actions included: C3 a bad or oversized `ids` is a 400 with a message, never a silent cut; `missing_ids` names every id not found; C11 no parameter = old behaviour; C2 no cron; C15 0 SMS, 0 AI; C17 no column added.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261219-queue-64-slim-read]** `GET /ops-queue` accepts `ids` and `brief=0`. Regression rules:
1. **No parameters = the old response**, byte for byte apart from nothing: do not add keys to the default read.
2. **`ids` looks at every row, any status**, and says which ids it could not find (`missing_ids`). It never truncates quietly: over 100 ids is a 400.
3. **`brief=0` removes `Build_Brief` and adds `Build_Brief_Chars`** on the default, `all=1` and `ids` reads. The `merge_requested=1` read is unchanged (it already returns a few fields).
Tests: `test/ops-queue-slim-read.test.mjs`.
