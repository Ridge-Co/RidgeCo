# Deploy gate: stop at Cloudflare's request limit, and stop flooding the Sheets allowance: 2026-12-29, branch `fix/deploy-gate-limit`, PR to main (SAFE), merged: no
## CURRENT
The production self-test after each deploy read RED on every deploy since at least Dec 25 with "Too many subrequests by single Worker invocation" on the same five checks. Nothing in the Hub was broken.
- Cause: a slice was limited by time only (30 s). The gate read Sheets unspaced, so one slice ran all 36 checks plus the golden checks and passed Cloudflare's 50 outside requests per call. The daily 7am run spaces its reads, so it was fine.
- Same burst: 62 Sheets reads in one minute after the Dec 29 deploy (the limit is 60 per account), which is what vendors were locked out by at deploy times.
- Fix: the gate uses the paced reader (`__cronEnv`), and every slice stops after `SELFTEST_SLICE_CALLS` (20) Google calls. A slice that already used more than half leaves the golden checks for the next one.
## Pre-build gate
Shapes: `job`. Read-only checks; no money, text, login or record change. C2 no cron. C3 failures still surface: RED, UNKNOWN and the issue comment are unchanged.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261229-deploy-gate-limit]** Regression rules: (1) a self-test slice is limited by calls as well as time; (2) the deploy gate never reads Sheets unspaced.
