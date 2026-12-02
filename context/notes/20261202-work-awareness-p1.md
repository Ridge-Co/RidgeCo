# Work awareness 1/5: generated code index, slice tool, per-PR touches (Dec 2 2026) - PR into main, head `feat/work-awareness-p1-index`, merged: no

## CURRENT
**Status: built and tested offline, open PR into `main`, NOT merged (the planner merges after review). Scripts, workflows and docs only: no Worker, no money, no texts, no logins, nothing written to production or a Sheet.**

- Plan: Continuous Improvement doc `claude/work-awareness-context-pack-dec2.md` (sections 4c, 4d). Builder brief: `claude/work-awareness-phase1-brief-dec2.md`.
- What it does: agents stop loading the 4.4 MB `worker.js` and 1.5 MB `index.html` to find things. `scripts/build-index.mjs` (plain node, vendored acorn, no AI) writes an always-current index of every function, route, Sheet tab, test and context doc; `scripts/slice.mjs` prints just the named code; `scripts/pr-touches.mjs` records, per open PR, the functions it touches and whether it conflicts with every other open PR (`git merge-tree` trial merge). Later phases read these small files; this phase only produces them.
- Where it lives: branch `index-data` (single orphan commit, force-pushed by `.github/workflows/index-refresh.yml` on push to main / by hand) and branch `pr-touches` (append-only, `.github/workflows/pr-touches.yml`). Publishing is done by `scripts/wa-publish.mjs` with git plumbing only (never touches a checkout, refuses main/master/staging).
- `context/CODEMAP.md` body replaced by a pointer (old hand-made 2026-07-21 map stays in git history).
- Measured on main 11b399be: see the PR description for counts. The brief expected 871 router `path ===` tests; this tree has 677 (independent regex count equals the index), 661 mapped to a handler, 16 `<inline>` (all are auth-gate allow-list conditions, not routes with handlers).
- Not done / known gaps: nothing reads the index yet (Phases 2-5). `pr-touches` does not delete files of closed PRs. Pushes with the built-in GITHUB_TOKEN (context-sync) do not start workflows, so the index can lag docs-only commits (per-file blob shas in `sources.json` show staleness). Whether Cloudflare Workers Builds build non-main branches could not be checked from the builder session.
- Tests: `test/build-index.test.mjs`, `test/slice.test.mjs`, `test/pr-touches.test.mjs`, `test/wa-publish.test.mjs`, `test/work-awareness-workflows.test.mjs`.

## FEATURE_LOG
Not edited (frozen); this note replaces the entry. Rule for later phases: staleness of the index is decided per file by comparing blob shas, never by commit sha.

## Pre-build gate
Shapes: `endpoint` (no: no Worker endpoint) `job` `write` `external` (GitHub branches only). Feature is repo tooling; no end user, no money, no message.
- B1-B20: n/a. No record, screen, text, money or photo is created or changed; the only writes are two generated git branches (`index-data`, `pr-touches`) that nothing in production reads.
- B5 undo: N. A bad index is replaced by the next push to main (or re-run the workflow by hand); `pr-touches` files can be deleted from the branch. Known gap: no delete-on-PR-close yet.
- B17 duplicates: Y. Same PR re-run overwrites its own `touches/<pr>.json` only; concurrent pushes are retried (up to 5), never force-pushed.
- C items (standing parameters): no cron (none added; workflows run on push / pull_request / by hand, the existing test for that passes); nothing fails silently (a parse error fails the run naming the file, a failed publish exits 1, the previous `index-data` stays; a failed trial merge is written as an explicit error entry); no money in portals (nothing touches a portal); BUILD_VERSION frozen and untouched; no `package.json` added; no CURRENT.md or FEATURE_LOG.md edit.
Companion actions included: staleness by per-file blob sha, parse-failure-fails-the-run, per-PR skip reasons recorded, publish-branch safety test, `.gitignore` entry for local `context/index-out/`, CODEMAP pointer.

## Late requests
None yet (first delivery).
