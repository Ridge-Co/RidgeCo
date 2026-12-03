# BrettOS Code Map - CODEMAP.md (pointer; the map is now generated)

**Version:** v2.0 | **As of:** 2026-12-02 | Replaces the hand-made map dated 2026-07-21 (it is still in git history; it was stale and is not rebuilt by hand any more).

**The real map lives on branch `index-data`, rebuilt by a script (no AI) after every push to main. Read `TOC.md` there first.**

## Where
- Branch `index-data` (one orphan commit, force-pushed by `.github/workflows/index-refresh.yml`). Read a file from it with the GH Broker `read_file` (branch `index-data`, path `TOC.md`) or `git fetch origin index-data && git show origin/index-data:TOC.md`.
- Files on that branch: `TOC.md` (how to use it, counts, area list, source map), `code/<area>.md` + `.json` (one line per function: name, line range, tabs, calls, tests), `routes.md` / `routes.json` (every route -> handler -> file:lines), `tabs.md` / `tabs.json` (Sheet tab -> functions), `docs.md` (every context doc and note: path, title, date, current/superseded, one line), `sources.json` (git blob sha of every covered file at build time, plus the main commit).
- Staleness is decided per file: compare a file's current `git hash-object <file>` with `sources.json` -> `files[path].sha`. Never use the commit sha to decide.
- Branch `pr-touches` (appended to by `.github/workflows/pr-touches.yml`): `touches/<pr>.json` for each open PR into main - which functions it touches and whether it conflicts with each other open PR (trial merge). Information only; it never blocks a PR.

## Read just the code you need (never load worker.js or index.html whole)
```
node scripts/slice.mjs worker.js scopeReturnToWO hubTestWriteAllowed    named functions
node scripts/slice.mjs worker.js _hubWorkerCore.fetch                    a method (Object.method)
node scripts/slice.mjs worker.js:1331-1340                               exact lines
node scripts/slice.mjs worker.js --route /scope/return-to-wo             only that route's branch of the router
node scripts/slice.mjs worker.js hubTestWriteAllowed --route /scope/return-to-wo   a branch inside another big function
```
An unknown name exits 2 with a message. The slice uses the same parser and line ranges as the index (`scripts/wa-lib.mjs`).

## Build the index yourself (local, plain node, no install)
`node scripts/build-index.mjs` writes `context/index-out/` (git-ignored); `--out <dir>` picks another folder. A parse error in any covered file fails the run and names the file. Tests: `test/build-index.test.mjs`, `test/slice.test.mjs`, `test/pr-touches.test.mjs`, `test/wa-publish.test.mjs`, `test/work-awareness-workflows.test.mjs`.

## ridgeco-map skill (reference text)
The `ridgeco-map` skill used to regenerate this file by hand with fan-out reads. Until Phase 5 of the work-awareness plan rewrites the skill: do NOT regenerate CODEMAP.md by hand; read `index-data` `TOC.md`, grep `code/*.md`, then use `scripts/slice.mjs`. The rule from PAT-024 still holds: for any edit, open the real handler (slice it) rather than trusting a line number from a map.
