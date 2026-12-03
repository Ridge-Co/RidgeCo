# Work awareness 2a/5: names.json in the index + honest conflict labels + closed-PR cleanup (Dec 3 2026) - PR into main, head `feat/work-awareness-p2a`, merged: no

## CURRENT
**Status: built and tested offline, open PR into `main`, NOT merged. Scripts, workflows, tests and this note only: no Worker, no money, no texts, no logins, nothing written to production or a Sheet.**

- Plan: Continuous Improvement doc `claude/work-awareness-phase2-brief-dec3.md` (sections 3 and 4A items 2, 3, 11, 12; 4A wins over section 3). Part 2b (claims tools in the broker) is a separate PR in another repo.
- What changed for agents:
  1. `index-data` gets `names.json`: one read answers "where does function X live". Shape `{built_from, areas:[...], files:[...], names:{ name: [[areaIdx, fileIdx, start_line, end_line, kind], ...] }}`, keyed by `name` and by `qualified` when different, sorted, compact, built so that names such as `constructor` or `__proto__` are ordinary keys. Measured on main e414ac6d: **311,940 bytes (304.6 KB), 5,901 names, 77 areas, 78 files** (the brief's first format measured 478 KB; the index form measured 313 KB). The build fails if it ever reaches 400 KB. TOC.md reports the size.
  2. `touches/<pr>.json` conflict labels now say who caused the conflict. New top-level `conflicts_with_main` (files where this PR alone conflicts with main). Each `trial_merges[]` row has `result` = `clean` | `conflict` (the two PRs collide with each other) | `pre_existing` (every colliding file is already a main conflict of one of them) | `both` (mixed) | `error`, plus `conflicted_files` (kept), `conflicted_with_main` (that other PR's own main conflicts) and `caused_by_this_pr` (colliding files this PR also changed). Real example it fixes: PR #701 showed `conflict` with #684 and #163 although those two only conflict with main.
  3. Closed PRs: `.github/workflows/pr-touches-cleanup.yml` (pull_request_target, closed; checks out main only, runs only scripts/wa-publish.mjs) deletes `touches/<pr>.json`. Every normal `pr-touches` run also prunes files of PRs that are not open (`scripts/wa-stale-touches.mjs`; it lists the branch first, then asks GitHub which PRs are open, and refuses to prune if the running PR is missing from that answer). `wa-publish.mjs` gained `--remove touches/<n>.json` (append mode only, only that path shape, same no-force retry).
- Cloudflare recon (brief 3.4, nothing changed): **not verified.** The builder session had no authenticated GitHub API access (`gh auth status` failed, unauthenticated check-runs call refused), and workflow-run listings do not include Cloudflare builds. To check by hand: open the latest `index-data` and `pr-touches` commits on GitHub and look for a Cloudflare check or the Cloudflare dashboard build list.
- Known limits: `pull_request_target` workflows only run from the default branch, so the cleanup starts working after this PR merges; until then closed PRs are pruned by the next normal run. A first PR after merge prunes the files of PRs closed in the past (expected, one-time).
- Tests (all plain node files, run with `node --test test/*.test.mjs`): `test/build-index.test.mjs` (names.json checks added), `test/pr-touches-labels.test.mjs` (new), `test/wa-publish.test.mjs` (--remove added), `test/wa-stale-touches.test.mjs` (new), `test/work-awareness-workflows.test.mjs` (cleanup workflow and prune checks added). Counts when written: build-index 44, pr-touches 19 (unchanged), pr-touches-labels 10, wa-publish 30, wa-stale-touches 9, work-awareness-workflows 26; the full-suite result on the final PR head is in the PR body.

## FEATURE_LOG
Not edited (frozen); this note replaces the entry.

## Pre-build gate
Shapes: `job` `write` `external` (GitHub branches only). Repo tooling; no end user, no money, no message. No Worker endpoint.
- B1-B20: n/a. The only writes are generated git branches (`index-data`, `pr-touches`) that nothing in production reads.
- B5 undo: N. A bad index is replaced by the next push to main or a manual re-run; a wrongly removed touches file is recreated by the next push to that PR (or re-run the workflow by hand with the PR number).
- B17 duplicates: Y. Re-running for the same PR overwrites or removes only its own file; removal of an already-missing file is a no-op; pushes are never forced and are retried (up to 5).
- C items (standing parameters): no cron (none added; the existing workflow tests pass and the new cleanup workflow is checked for no timer); nothing fails silently (a merge that cannot be computed is an explicit `error` row, a failed publish exits 1, the prune refuses on a suspicious open-PR list and says so); no money in portals (not touched); BUILD_VERSION frozen and untouched; `worker.js` untouched; no `package.json` added; no CURRENT.md or FEATURE_LOG.md edit.
- Security: the new `pull_request_target` workflow never checks out or runs PR code (test-enforced: ref main, only `scripts/wa-publish.mjs`).
Companion actions included: size cap enforced in the build, prototype-safe key handling, `--remove` path allow-list, self-healing prune.

## Late requests
None yet (first delivery).
