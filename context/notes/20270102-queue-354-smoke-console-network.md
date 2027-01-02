# Portal smoke test also catches console errors and failed Worker calls (queue #354) — Jan 2 2027 — PR into main, head `queue-354-smoke-console-network` (cut from main tip 121054d), merged: no
## CURRENT
**Status: built and tested against the mock harness, waiting for Brett's merge decision (SAFE class: test tooling only; nothing deployed to the Worker or the pages).**

- PR -> `main` (the PR's own base field; number is on the PR). Head `queue-354-smoke-console-network`, cut from main tip 121054d. No staging twin: the harness is a mock and nothing runs against a Worker. BUILD_VERSION untouched. No temp or nudge commits on staging.
- `scripts/portal-smoke-lib.mjs`: new pure helpers `consoleProblem`, `workerCallProblem`, `isWorkerUrl`, `pathOf` and the list `IGNORED_CONSOLE` (starts empty).
- `scripts/smoke-portals.mjs`: new `watchPage` listeners (console, requestfailed, response) attached next to the existing `pageerror` listener in Part A (staging) and Part B (production). A console.error, a request to the Worker that failed, or a Worker answer of 5xx now goes into the same `errs` list, so the existing steps "no page errors, no sideways scroll" (A) and "sign-in screen renders, no page errors, build matches /version" (B) fail and name the page and step. Step labels unchanged (the wiring test pins them). Paths only, never a query string; every message goes through `redact`.
- Part B: a request the look-only rule aborts (`ERR_BLOCKED_BY_CLIENT`, which Chromium reports with a suffix such as `.Inspector`) is NOT counted as a failed request, so a blocked non-GET still yields exactly one "look-only rule broken" line.
- Tests: `test/portal-smoke-lib.test.mjs` 27 checks (10 new), `test/portal-smoke-wiring.test.mjs` 27 unchanged and green, `test/manual-verify-portal-smoke.mjs` 12 checks (3 new: `console-error` mode, `worker-500` mode, green path still green; the blocked-POST check now also asserts one problem line and no "request failed").
- A bug found on the way: the first version compared `errorText` to exactly `net::ERR_BLOCKED_BY_CLIENT`; Chromium adds `.Inspector`, so a blocked POST was counted twice. Fixed with `includes`, and the harness asserts it.
- NOT verified: a real run against staging or production (needs the `HUB_TEST_TOKEN` secret). `ci_portal_smoke` in the Hub Scheduler JOBS table still ships `enabled: false` (pinned by `test/portal-smoke-wiring.test.mjs`); this PR does not turn it on, so the new checks run only when the workflow is run by hand or once Brett adds the secret and switches the row on. The first real run may be red on a console message that is harmless: add it to `IGNORED_CONSOLE` with its reason, never a blanket filter.

## Pre-build gate
Shapes: `tooling` (test script and pure helpers only; none of the product shapes record, list, ui, endpoint, job, external, write apply). Scheduled run, nobody to ask: every item took its default or the safer option.

Items that are N or not applicable:
- B27 Where else will he look: N. A red run shows on the workflow run page and in its summary only, as before; nothing new on a Hub page.
- B31 Settings, not constants: N. The ignore list and the "5xx only" rule are constants in the lib.
- C1 No texts: n-a, nothing is sent. C2 No cron: n-a, no workflow, JOBS or SCHED_JOBS change (the row stays OFF).
- C6, C7, C15: n-a. The token is redacted from every new message and no query string is printed.
- C9 GATED class: no (no money, QuickBooks, PII, auth, schema, or write allow-list change; production stays look-only).
- C11, C12, C16, C17: n-a. C13: Brett's step (existing, not new): add `HUB_TEST_TOKEN` and switch `ci_portal_smoke` on if he wants the nightly check.

Defaults taken (the brief's three questions): 4xx Worker answers do not fail the run (5xx and network failures only); console warnings do not count (errors only); the nightly job is not turned on here. One more: the browser's own "Failed to load resource: ..." console line is skipped in `consoleProblem`, because that event is judged by the network listeners and a signed-out 401 must not fail the run; this is a small widening of "exact messages only" that the brief's own 4xx rule needs.
Companion actions included: redaction, path-only messages, exactly-one-line for blocked writes, harness modes for both new failure kinds.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20270102-smoke-console-network]** Portal smoke test watches the console and Worker calls. Regression rules:
1. **Every new message goes through `redact` and prints a path, never a URL with a query string** (the token can appear in one).
2. **A request aborted by the look-only rule is never also a "failed request"**: match `ERR_BLOCKED_BY_CLIENT` with `includes`, not equality.
3. **Only Worker-origin calls count** (fonts and images from other origins fail without meaning anything).
4. **Widen `IGNORED_CONSOLE` one exact message at a time, with a reason**; never filter a whole class.
5. No new POST, no `${token}` in a log line, no `Promise.all` (pinned by `test/portal-smoke-wiring.test.mjs`).
Tests: `test/portal-smoke-lib.test.mjs`, `test/portal-smoke-wiring.test.mjs`, `test/manual-verify-portal-smoke.mjs`.
