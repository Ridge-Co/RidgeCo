# Staging check noise in production's Needs Attention + quota 500s on list reads + PR touches cleanup trigger - Dec 16 2026 - PR #TBD into main, head `fix/staging-ledger-noise-dec16` (cut from main tip d3624f8), merged: no

## CURRENT
**Status: built and tested locally; PR open.** Brett pasted 12 open Hub problems on Dec 16 and asked for the ones in one area to be fixed in one build.

**What actually happened on Dec 15 22:17-23:04Z:** the staging check of vendor invoice v2 (twin #745 merged 22:01Z) ran on the staging Worker.
1. **Six of the 12 "problems" were staging errors filed in PRODUCTION's ledger** (F-1797373852406-mkuu, F-1797374627550-thgu, F-1797374755041-xttn,
   F-1797374620878-mgu2, F-1797374630553-w3sk, F-1797374795807-0138). The Hub and portals choose staging with `?api=staging` and remember it
   (index.html: localStorage, portals: sessionStorage), but `failure-reporter.js` and `failures.html` only knew `?staging` / `?env=staging`, so they
   reported to and read from production. Proof: production's Ops_Telemetry has no 500 for those paths in that window; staging's has 18
   `sheets_quota_busy` rows on the same paths and times.
2. **Those staging 500s were Google's read quota, answered as a 500.** `listTimeEntries` and `listVendorBills` catch every read error and answer
   500 + a P1 soft-failure, so a quota-busy read bypassed the router's typed 429 "busy, try again" (which pages already retry on, and which the
   reporter does not file).
3. **Production's read-quota row F-1792537353924-mans (Dec 15 22:17-23:01Z) was caused by the same staging run.** Staging and production sign
   in to Google as the SAME service account (`GET /sheets-identities` on both, Dec 16: same `maintenance-hub-sheets@...` main account), and Google's
   read quota is per account per minute, so a heavy staging check throttles production. Not fixable in code: staging needs its own service
   account (Brett's Google Cloud + Cloudflare step; see the Decision Inbox card). Left open.

**Fixes:**
- `failure-reporter.js`: a report goes to the Worker the page actually talks to: an API failure to the Worker that answered it, anything else to the
  page's own `WORKER` (then test mode, then the query string). `?api=staging` is also recognised. The badge reads and links the same Worker.
  An unhandled rejection whose text is exactly `Unauthorized` (a refused token; the page shows the login box) is not filed.
- `failures.html`: same staging choice (`?api=staging|prod`, `?staging`, `?env=staging`, tab flag, Hub's remembered flag) with a STAGING banner;
  `WORKER` is a `var` so the reporter sees it; staging falls back to the `mh_auth` token (index.html stores staging tokens there); a refused token
  shows the token box and files nothing.
- `worker.js` `listTimeEntries`, `listVendorBills`: a read-quota error is rethrown, so the router answers the typed 429 and files one calm
  `sheets_quota_busy` row; every other read failure is still a 500 with `error_es` and a P1 soft-failure. `invoiceV2Review` was NOT changed (it is
  the approve/decline write path; its only 500s are prep or write failures).
- `.github/workflows/pr-touches-cleanup.yml`: `pull_request_target` -> `pull_request` (closed). It never ran once: 59 runs, all `startup_failure`;
  the run page says "GitHub restricts `pull_request_target` on public repositories by default". Known limit: GitHub starts no `pull_request` run for
  a PR with a merge conflict; the next normal `PR touches` run prunes that file (unchanged self-heal). After merge this file must also be committed
  to `staging` (rule 3 of FL-20261216-outside-review-fix).

**Tests:** new `test/staging-ledger-noise.test.mjs` (22 checks; 10 fail on the old code with the exact Dec 15 symptoms: 500 on quota, reports to
production from a staging page, "Unauthorized" filed). It feeds the reporter's captured report to the real Worker's `POST /failure/report` and
checks the Failure_Events row. `test/work-awareness-workflows.test.mjs` updated for the trigger. Full suite locally: 614/614 pass. UI check on
failures.html: PASS (nothing worse than the baseline).

**Not verified live:** the reporter change needs a real staging browser run to see (a staging check filing nothing in production). Next staging
check: confirm production's Needs Attention gets no `page:` rows from it.

## Pre-build gate
Shapes: `endpoint` (error path of two GET lists), `ui` (failures.html sign-in/banner), `job` (CI workflow). Brett asked for these fixes directly.
- C3 failure visibility: improved, not reduced. Real read failures stay 500 + P1; only Google's read quota (already a designed calm state) and a refused
  token (designed sign-in state) stop being filed. Staging failures still reach the STAGING ledger.
- C9 GATED: none. No money math, no QuickBooks, no messages, no login logic (the Worker's auth is untouched; failures.html only changes what it shows).
- UI: failures.html is an admin-only page; the banner reuses the existing staging-banner colours. No customer-facing words changed.
- N: the shared Google service account (needs Brett's setup), `invoiceV2Review`'s 500 on a quota hit during prep (write path, left as is).
Companion actions included: ledger rows marked fixed with this PR after merge; Decision Inbox card for the staging service account.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261216-staging-ledger-noise]** Regression rules:
1. `failure-reporter.js` never decides the target Worker from the query string alone: `hubFor(url)` = the Worker in the failing URL, else the page's
   `window.WORKER`, else test mode, else `?staging|?env=staging|?api=staging`. A staging page must never file into production.
2. A page that wants its failures reported to its own Worker exposes `WORKER` as a global `var` (not `const`/`let`).
3. `Unauthorized` (exact text) is not a failure in the reporter; anything longer still is.
4. GET list handlers that turn read errors into a page-visible 500 must rethrow `sheetsQuotaBusyError(e)` first (router 429 + `sheets_quota_busy`).
5. `pr-touches-cleanup.yml` triggers on `pull_request: [closed]`; `pull_request_target` is blocked on this public repo by GitHub's default policy.
Tests: `test/staging-ledger-noise.test.mjs`, `test/work-awareness-workflows.test.mjs`.
