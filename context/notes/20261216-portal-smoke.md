# PORTAL SMOKE TEST (queue #226) — Dec 16 2026 — PR into main (number is on the PR itself), head `queue-226-portal-smoke` (cut from main tip 3b3abdc), merged: no

## CURRENT
**Status: built (first version), mock-tested, NOT run against real staging or production. GATED (login: it adds the staging test token as a GitHub secret and signs in automatically), so no session merges it.**

- Branch `queue-226-portal-smoke` cut from main tip 3b3abdc. BUILD_VERSION untouched. No staging twin PR was opened: no Worker, page or other deployed code changes, so there is nothing to put on staging (the workflow only runs from the branch it is on or from main).
- Not merged to main. Nothing pushed to `staging`. No queue row stage was changed.

**Built (N of M):** the "smallest shippable version" of the brief: **tenant page only, sign-in plus list, part A and part B**, plus the workflow, the scheduler row and the failure path.
- `scripts/smoke-portals.mjs` (Playwright, Chromium, 412x915 touch) and `scripts/portal-smoke-lib.mjs` (pure helpers).
  - Part A (staging, TEST- data): open the staging test window (30 minutes, under the 120 limit), load `tenant.html?testmode=1`, check the signed-in view, the list leaves "Loading", no page errors, no sideways scroll; screenshot every step. A flaky step is retried once; a second failure names the page and the step. The window is closed in a `finally` and a failed close is itself a failure.
  - Part B (production, look only): load the live `tenant.html` with no sign-in: the sign-in screen renders, no page errors, the page's build stamp (`rc_build_ver`, which the page writes after its first `/version` poll) equals the live `GET /version`. Every non-GET to the production Worker is aborted in the browser and fails the run.
- `.github/workflows/portal-smoke.yml`: `workflow_dispatch` only, one run at a time, Playwright pinned, screenshots kept 14 days (also when red), an always-run step that closes the test window again (`--close-window`).
- `apps-script/hub-scheduler/HubScheduler.gs`: new JOBS row `ci_portal_smoke` (github, `portal-smoke.yml`, `at: '05:30'`), shipped `enabled: false`.
- Tests: `test/portal-smoke-lib.test.mjs` (17), `test/portal-smoke-wiring.test.mjs` (27, includes running the real `checkJobs_` over the real table), `test/no-cron-anywhere.test.mjs` row count 40 -> 41, `test/manual-verify-portal-smoke.mjs` (mock browser run, 9 checks, not part of the suite).

**N of M, plainly:** from the brief's part A only tenant sign-in + list is built. NOT built: submit a TEST request (tenant), vendor note + fixture photo upload, owner page, admin `index.html`, the Spanish vendor check, the `Message_Queue` row check, the `test/fixtures` photo, part B for vendor/owner/index. They need a real staging run to verify the selectors and TEST data, which this build could not do.

**Failure email:** `verifyGithubRun_` already turns a red conclusion into an alert and `runScheduler` emails Brett ("Job FAILED: ci_portal_smoke ... portal-smoke.yml finished FAILURE (run link)") through `jobFailure_`; nothing was added there (confirmed by test). The email names the workflow and links the run, it does NOT name the page and step: those are in the run's summary and error annotations one tap away. Acceptance line "the email names the page and step" is therefore only partly met.

**NOT verified:** the script against the real staging Worker with a real token, the real GitHub Pages pages, the real production `/version`, the workflow on GitHub (never dispatched), Playwright install in CI, the Apps Script paste. Verified only against a mock (local static server + Worker answers faked inside the browser and Node's fetch).

**Needs a human (Brett, after merge):** (1) add the GitHub repository secret `HUB_TEST_TOKEN` (the staging test token; Settings > Secrets and variables > Actions); (2) paste the `ci_portal_smoke` row into the Apps Script JOBS table, change `enabled: false` to `true` once the secret exists; (3) optional first run by hand: Actions > Portal smoke test > Run workflow. Until (1) a run is red with "HUB_TEST_TOKEN is not set".

## Pre-build gate
Shapes: `job` `external` `write` `list` `ui`(read-only, no screen changed) `role`. Nobody was available to ask (unattended build), so every item took its default or the safer option; defaults are listed in the PR.

Items that are N (known gaps):
- B9 / B10 / B11-B14 message items: n/a. Nothing texts or emails from the new code (the red-run email is the scheduler's existing one).
- B27 Where else will he look: N. Result is in the Actions run summary, screenshots artifact and the scheduler failure email only; no Hub screen or tile.
- B28 Long lists: n/a. B1-B8, B15-B26 and B29-B33: n/a (no record, no screen, no document; the smoke test only reads pages).
- B31 Settings, not constants: N. The 30-minute window, the one retry and the 15-second waits are constants in the script.
- Part A write flows (submit TEST request, vendor note + photo upload, admin open a TEST job): N. Not built because they cannot be verified from here; no write is made at all in this version, so "writes only TEST- records" holds trivially.
- Owner, vendor, `index.html` pages and the Spanish check: N (see N of M).
- `Message_Queue` notification check: N (needs the submit flow first).
- Page-and-step named in the failure EMAIL: N (named in the run summary instead; the email carries the run link).
- D1 Sheets read quota: n/a to Brett's data, but staging is hit once per page in sequence (sign-in mint + one list read), never in parallel.
- D9 Staging can't prove SMS/QB: n/a, nothing sent. D11 Secret: Y, `HUB_TEST_TOKEN` is a GitHub secret only Brett can add; the script never prints it (redacted), the workflow never echoes it.

Standing parameters: C1 failures email via the scheduler's existing alert, no text. C2 no cron: the workflow is `workflow_dispatch` only, the timer is the JOBS row (`no-cron-anywhere` green, row count bumped). C3 every failure shows in the red run, summary, annotations and the scheduler email; a missing token, a failed window open, a failed window close and a crashed script are all red. C4 n/a (no writes). C5 fail CLOSED on purpose: if the check cannot run it is red, never "unknown". C6/C7 no owner money, no codes, no personal data in the repo (TEST- data only, no PIN is stored; the shim mints a TEST- session). C8 branch -> main PR, Brett merges, BUILD_VERSION untouched, one notes file. C9 GATED (login). C10 reuses `test-login.js`, the staging test window and the scheduler's GitHub-run path. C11 the JOBS row ships OFF. C12 n/a. C13 manual steps listed above. C14 Brett is never asked to paste a token into chat. C15 $0 (GitHub Actions on a public repo, no SMS, no AI). C16 n/a. C17 n/a.

Companion actions included: test window closed after every run, pass or fail (finally + always-run step); screenshots kept 14 days even when red; retry once per step; production look-only enforced by blocking non-GET in the browser, not only by convention; red-run email confirmed by test; row ships OFF; rollback = leave the row `enabled: false` or revert the PR and delete the secret.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261216-portal-smoke]** Nightly browser smoke test of the live portals (queue #226), first version: tenant page, sign-in + list on staging (TEST- data) and a look-only check of the live page on production. Regression rules:
1. **The workflow never gets a `schedule:`.** The only clock is the Hub Scheduler row `ci_portal_smoke` (`test/no-cron-anywhere.test.mjs` counts the rows, now 41).
2. **Production is look-only.** Part B blocks every non-GET to the production Worker in the browser and fails the run if one was tried. Test mode (`?testmode=1`) is used only for part A.
3. **The staging test window is closed after every run.** The script closes it in `finally` and verifies `open:false`; the workflow closes it again in an `if: always()` step. A window that will not close is a red run.
4. **The token never reaches a log.** Everything printed goes through `redact`; the workflow passes it only as an env var from `secrets.HUB_TEST_TOKEN`.
5. **Adding a page** means a row in `PAGES` in `scripts/portal-smoke-lib.mjs`, a check of its signed-in and list selectors in `scripts/smoke-portals.mjs`, and the wiring test; a new write step must target TEST- records only and be added to part A.
Tests: `test/portal-smoke-lib.test.mjs`, `test/portal-smoke-wiring.test.mjs`, mock browser run `test/manual-verify-portal-smoke.mjs`.
