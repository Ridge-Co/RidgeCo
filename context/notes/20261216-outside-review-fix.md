# Outside Review silently not reviewing + queue #92 Workflow ownership - Dec 16 2026 - PRs #753, #755, #735 (twin #754)

## CURRENT
**Status: merged and verified live.**

1. **Outside Review never actually reviewed PRs (fixed, #753).** Every run crashed in the action's "Configure OCR" step (`Cannot find module '/usr/local/bin/ocr'`); job-level `continue-on-error` showed it green. Cause (reproduced locally): the ocr npm launcher spawns a background self-update (`npm i -g <latest>`) on first run, which reinstalls the tool mid-step and also replaced the pinned audited 1.12.11 with the latest release. Fix: job env `OCR_NO_UPDATE: '1'`; `continue-on-error` moved to the review step (`id: ocr`).
2. **Partial reviews looked complete (fixed, #755).** With 8 parallel requests Gemini answered 429; ocr retries back off under a second and dropped 3 of 5 files on #735, summary still a check mark (`status: partial`). Fix: `review_concurrency: '2'`; a notice step posts a PR comment for `did-not-run` or `partial` (naming each file NOT reviewed, from `manifest.coverage.failed`). Only `status == complete` counts as reviewed. Verified: #755 and #735 both "Review complete" (5/5 on #735).
3. **#735 Workflow name collision (fixed before merge).** Production and staging deploy the same `wrangler.toml`; Workflow names are unique per account, so each deploy would reassign `receipt-scan-trial-staging` to the other Worker (wrangler 4.174 `checkWorkflowConflicts`). Fix: `script_name = "maintenance-hub-staging"`. Verified: production deployed 18:50Z, healthy, `/workflow-trial/*` answers 403; staging trial runs complete (forced-failure run 7bde73f1 resumed at the scan step, 33.2 s; plain run 9f582fe2 from main's code, 36.6 s; 5 scanned, 0 errors each).

**Workflow-file changes and staging:** main's `outside-review.yml` was committed to `staging` by hand after each merge (the sync job's token cannot push workflow files).

**Open, not fixed:** `PR touches cleanup` (`pr-touches-cleanup.yml`, `pull_request_target`) has ended in `startup_failure` on every PR close since it landed Dec 3 (never ran once). actionlint finds nothing; the startup error text is not readable from a session (Actions pages blocked by the proxy, GitHub page fetches rate-limited). Impact is low: each normal `PR touches` run prunes closed PRs' files. Next step: read the run page's error banner in a browser.

## Pre-build gate
Shapes: `job` (CI workflow) and config (`wrangler.toml`). Brett asked for both fixes directly in chat, so items took their defaults.
- C2 no cron: yes (no `schedule:` added; a test pins it). C3 failure visibility: the whole point (crashed or partial review = PR comment, annotation, run summary). C8 branch first + staging: #735 went to staging (#754) and was run there before main; the CI-only PRs have no Worker effect. C9 GATED: #735 (wrangler config) merged on Brett's "if valid, merge"; #753/#755 are CI-only.
- D9 staging can't prove external systems: partly. The Workflow conflict behavior was taken from wrangler 4.174 source plus dry-runs for both Worker names, then confirmed by real deploys (production 18:50Z healthy, staging run complete afterwards).
- N: no UI. No new settings (concurrency 2 is a constant in the workflow file).

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261216-outside-review-fix]** Regression rules:
1. `outside-review.yml` keeps `OCR_NO_UPDATE: '1'`, the pinned `ocr_version` and action commit, `review_concurrency` 1-3, and `continue-on-error` on the review step only, never the job.
2. Only an ocr result with `status == complete` counts as reviewed; anything else posts a PR comment. Tests: `test/outside-review-workflow.test.mjs`.
3. Any change to a `.github/workflows/*` file on main is also committed to `staging` (or `Sync staging to main` blocks).
4. Every `[[workflows]]` block in `wrangler.toml` names a single owner with `script_name` (see queue #92 note, rule 6).
