# Deploy-time golden-set gate (queue #57, earn Rung-2) — Dec 16 2026 — PR into main, head `queue-57-deploy-gate`, merged: no

GATED (brief: adds a public-at-the-router route, changes deploy verification, is the Rung-2 earn-in). Brett merges. Phase 1 only (measure and alert). Phase 2 (automatic rollback) is NOT built.

## Pre-build gate
Shapes: `endpoint` `job` `external` `write` (one new isolated tab, read-only against production data). Nobody was available to ask (scheduled build), so every open question took the brief's recommended default.

Items that are N (known gaps):
- B4 Reorder, B3 Move, B1 Edit after create, B16 Bulk, B28 Long lists: n/a. The only surfaces are a GitHub summary/issue and an append-only log tab; there is nothing to edit, move or reorder.
- B15 History: Y by construction (one row per deploy, never edited).
- B27 Where else will he look: partly N. Shown on the commit (red X), the GitHub issue, Needs Attention (via the FALSE telemetry row) and the `Deploy_Gate_Log` tab. NOT added to the Command Center or the morning digest (brief: digest shows it on red automatically through telemetry; a Command Center line is "later").
- B31 Settings, not constants: N. The 8-minute deploy wait, 15 s poll, 10 s slice gap, 20-call cap and the 3 s retry pause are named constants in the script / worker, not Config settings.
- C13 Manual steps: none for Brett (no new secret, no JOBS row). `SELFTEST_TOKEN` must already be set in both Cloudflare and GitHub; if either is missing the gate goes RED loudly (503 / script error), never green.
- D9 Staging cannot prove this end to end: staging check not done (parallel workers share `staging`; this build did not touch it). The workflow accepts `base_url` so a hand run can point at staging first. The first real proof is the gate run that this PR's own merge triggers (it changes worker.js).
- House-style lint: the new `ensureTab` on the NEW `Deploy_Gate_Log` tab (the brief allows it; it is not a live tab) raises the `ensure-tab-on-live` ratchet 59 -> 60 in `scripts/house-style-baseline.json`. Deliberate, one line; a parallel PR that also bumps it will conflict on that one number.
- Phase 2 rollback: N (needs a Cloudflare API token only Brett can add; separate GATED item after about 5 clean deploys).

Defaults taken (brief questions): Q1 alert only, no auto rollback. Q2 no extra text; the failure ledger's own rules decide (C1).

Companion actions included: B18 warn not block (alert only); B25 token-only route that reveals pass/fail names and short reasons, never rows, PINs or secrets; B27 as above; B31 named constants; C1 no text; C2 no timer (no `schedule:`, test/no-cron-anywhere stays green); C3 every failure path visible (missing/wrong token, deploy not seen, progress read/write failure, log-row failure, quota => UNKNOWN, issue opened); C4 progress write re-read by the existing writer; C5 UNKNOWN on purpose for quota / 429 / timeout after one retry of just those checks; C9 GATED; C10 reuses the one self-test, one token, one telemetry/ledger path; C11 a missing token never reads as green; C12 no backfill; C15 cost 0 SMS, 0 AI, 0 email, about 40-60 Sheets reads spread over minutes plus the existing read-only QuickBooks sample; C17 `ensureTab` + `ensureColumns` on the NEW `Deploy_Gate_Log` tab only, never on a live tab; D1 slices of about 30 s, 10 s apart, `concurrency` so two gates never run at once; D3 slice and report partial; D11 no new secret; D13 token route described.

## Late requests
None yet.

## CURRENT
Built: `POST /selftest/deploy-gate?token=` (public path, own `SELFTEST_TOKEN` check, 503 unset / 401 wrong), `scripts/deploy-gate.mjs`, `.github/workflows/deploy-gate.yml`, `selftestFinish` / `selftestRunSlice` options (`opts.finish`, `record:false`, `trigger:'deploy'` writes `Job_Type deploy_gate`), `FAIL_SEVERITY_BY_WHERE` entry (P1) for `deploy_gate`. Tests: `test/deploy-gate.test.mjs`, one case added to `test/selftest-slice.test.mjs`.
NOT verified: a live run against production or staging (needs the merge); the real `Deploy_Gate_Log` tab creation; a real Needs Attention card. The first gate run after merge proves these; the session that merges should watch that run and confirm a `Deploy_Gate_Log` row appeared.
BACKLOG B-212 status and the CODEMAP row for the new route are not edited here (shared files; the tidy-up PR owns them): route `POST /selftest/deploy-gate` -> `selfTestDeployGate`, touches tabs `Deploy_Gate_Log` (new), `Config` row `deploy_gate_progress`, `Ops_Telemetry`.

## FEATURE_LOG
**[FL-20261216-deploy-gate]** Deploy-time golden-set gate. Regression rules:
1. **Gate runs write only `Deploy_Gate_Log`** (plus one `Ops_Telemetry` row). Never `Selftest_Results` (a row there makes the daily 7am self-test think it already ran) and never the daily email digest.
2. **Own progress key** `deploy_gate_progress`; never `selftest_progress`. The run key is the GitHub run id (stored in the progress `date` field); an older (smaller) run id answers `superseded`; a changed deployed `version_id` restarts the gate.
3. **Verdicts:** GREEN (0 failed), RED (a real failure), UNKNOWN (only Sheets quota / 429 / timeout after one retry of just those checks). UNKNOWN is never Success TRUE.
4. **The check list stays read-only forever** (it runs on every deploy). No write may be added to `SELFTEST_ENDPOINT_CHECKS` or the golden checks.
5. `selftestFinish` / `selftestRunSlice` defaults are unchanged when the new options are absent (pinned in test/selftest-slice.test.mjs).
6. `'/selftest/deploy-gate'` is exactly one literal in `PUBLIC_PATHS`; the handler self-verifies `SELFTEST_TOKEN` in constant time.
7. The workflow has no `schedule:`, permissions `contents: read` + `issues: write`, opens/updates ONE issue on red and closes it on green (production runs only, not `base_url` hand runs).
Tests: `test/deploy-gate.test.mjs`, `test/selftest-slice.test.mjs`.
