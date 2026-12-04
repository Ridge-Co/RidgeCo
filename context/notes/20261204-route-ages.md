# Route ages: an honest first-seen date per route (queue #320) — Dec 4 2026 — PR into main, head `feat/q320-route-ages`, merged: no

## CURRENT
**Status: built and tested; SAFE (repo script, one CI step, tests).** `scripts/build-ages.mjs --routes <routes.json> --out <dir>` writes `ages.json` into the index output directory. One step in `.github/workflows/index-refresh.yml` runs it between the index build and the publish, with `continue-on-error: true` and `timeout-minutes: 10`, so a failure leaves the step red but the index still publishes; the script then writes `ages-error.json` into the same directory so readers can see it.
- Method: `git log --reverse` over `worker.js` (about 2,289 commits), committer date clamped so it never goes backwards, about 60 samples evenly spaced by commit COUNT, then a fixed two bisect passes (8 widest windows each). No `git blame`. A string-literal extractor (`path === '/x'`, `path == '/x'`, `'/x' === path`, `path.startsWith('/x')`) reads old blobs, because the AST index only works on current code.
- `worker.js` was created 2026-07-14 and already held about 118 routes, so those are `censored: true`, `first_seen: 2026-07-14`, `first_seen_bound: "at-or-before"`, `precision_days: null`. A route removed and later re-added gets the re-add window and `reappeared: true`.
- Gates: newest-blob recovery under 95% exits non-zero with `ages-error.json` and NO `ages.json` (a confident file built on a broken extractor is worse than none). Routes found in no sample get `first_seen: null` and are counted. Unreadable sample blobs are named in `unreadable_samples`.
- Not verified: the workflow run itself (needs a push to main; trigger Index refresh by hand after merge and confirm `ages.json` on `index-data`).

## Pre-build gate
Shapes: `job` (CI step), repo code only. No `ui`, `money`, `message`, `role`, `record`, `photo`.
Items that are N or n/a:
- B25 Role matrix: n/a. B27 Where else will he look: N (TOC.md line only). B31 Settings, not constants: N (60 samples, 2 passes, 8 windows, 95% are script options with defaults, not Hub settings).
- Standing parameters: C1 n/a (no texts); C2 no cron (hangs off the existing push trigger, test asserts no `schedule:`); C3 silent failure (every failure names itself in `ages-error.json`, undated routes counted, unreadable blobs listed); C4 write re-read n/a (build artifact); portal money firewall n/a (no portal path).
Defaults taken: 60 samples; 8 windows narrowed per pass; EARLIEST date 2026-07-14 from the brief; recovery floor 95%; routes keyed by string (661 distinct, 683 rows today).
Companion actions included: TOC.md line for ages.json (idempotent); `ages-error.json` on failure; deterministic output (byte-identical on rerun, tested).

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261204-route-ages]** `ages.json` on `index-data`: first-seen date per route string with an honest bound. Regression rules: (1) never use git blame; (2) never publish `ages.json` when newest-blob recovery is under 95%; (3) the step stays `continue-on-error` and between build and publish; (4) no `schedule:`; (5) output stays deterministic. Tests: `test/build-ages.test.mjs`.
