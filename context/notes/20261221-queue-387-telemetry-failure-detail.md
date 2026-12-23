# Queue #387 Phase 1 of 2: telemetry names the failing job and its error — 2026-12-21 — PR into main, head `fix/queue-387-telemetry-failure-detail` (cut from main tip 215ab0c), merged: no
## CURRENT
Built by the nightly runner (PR number and base are in the PR itself; verify with get_pull_request). `computeTelemetryMetrics` now adds, for every job type with at least one failure, `by_what` (failures per Skill_Or_Endpoint, which for `scheduler_job` is the scheduler job's name) and `recent_failures` (the last 3 failed rows in row order: `{at, what, note}`, note cut to 160 characters). Job types with no failures get neither key. Every existing field and value is unchanged. No new route, no new Sheet read or write, no UI change.
Tests: 8 new assertions in `test/telemetry-metrics-cost.test.mjs` (same sandbox); full suite run on the PR head (see the PR body for the sha). Not verified: staging (pure function, optional); the real rows (the 4 scheduler_job failures are not in the newest-200 rows `GET /ops-telemetry` returns, so the first real proof is after merge: `hub_prod_get /ops-telemetry`, `metrics.byJob.scheduler_job.by_what`).
Open: Phase 2 of 2 (the actual fix for whichever job `by_what` names) is a new brief once this is live. Do not guess the fix before then.
Branch-policy checklist: PR -> main; head cut from main 215ab0c; no staging twin opened; BUILD_VERSION untouched; not merged.
## Pre-build gate
Shapes: `endpoint` `list` (report data only; no screen). Brief answered the open questions (no Command Center UI in Phase 1; keep 3 per job type), so nothing needed Brett.
Items that are N (known gaps):
- Show it on the Command Center screen: N. Data only; the weekly review prompt and `GET /ops-telemetry` pick it up automatically.
- Phase 2 (fix the named job): N. Needs the data this PR produces first.
- Search / filter / sort of the failures: N. Not a screen.
- B25 Role matrix: n/a, no new route; `/ops-telemetry` stays admin or read-only token. Notes are error text cut to 160 characters; no new fields from Sheets beyond Timestamp, Skill_Or_Endpoint, Notes.
- D1 Sheets reads: n/a, adds none (works on rows already read).
Standing parameters: C1 no texts (none sent); C2 no cron (none); C3 silent-failure check below; C4 n/a (no write); C5 n/a; C6/C7 no spend or private data added (Notes slice only); C8 branch -> PR into main, Brett merges only if GATED, BUILD_VERSION untouched; C9 SAFE (additive internal reporting; if the built-diff check says GATED, left open for Brett); C10 reuses the existing function; C11 blank/no-failure rows behave exactly as before; C12 no data change; C13 Brett's manual steps: none; C14 nothing asked of Brett; C15 no AI or SMS cost added (the weekly review prompt grows by at most 3 short entries per failing job type); C16 no live-data repair; C17 no columns.
Companion actions included: none needed beyond the data; the weekly review (`runWeeklyReview`) already sends the whole metrics object to the model, so it sees the job name and error with no further change.
Silent-failure check: adds no catch block. The point of the change is that a failing job is named in the report instead of "scheduler_job failed".
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261221-queue-387]** Telemetry failure detail. `computeTelemetryMetrics` (worker.js) adds `by_what` and `recent_failures` to a job type's entry only when it has failures. Regression rules: (1) the function must stay self-contained, because `test/telemetry-metrics-cost.test.mjs` copies it by name into a sandbox; (2) keep every existing field and value identical; (3) `/health` must never carry last_error or these keys (test/scheduler.test.mjs). Tests: `test/telemetry-metrics-cost.test.mjs`.
