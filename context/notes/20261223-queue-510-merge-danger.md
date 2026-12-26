# Queue #510 PR 1: every PR gets a "Merge danger" body and a danger label — 2026-12-23 — PR into main, head `feat/queue-510-merge-danger` (cut from main tip ccac61a), merged: no (Brett merges)

## CURRENT
Phase 1 of the brief: PR 1 only (Ridge-Co/RidgeCo). NOT built in this run: PRs 2 and 3 (template copies in brett332/data and brett332/gh-broker), the Decision Inbox card, the propose_skills card, the improve-system "Mechanical repeats" lane, and the one-time backlog sweep. Those are Part A items 6, 7, 9-13 of the brief and need other repos, scheduled-task ids (list_triggers) and a live skills session; they are the remaining work for this row (1 of 3 PRs, cards 0 of 3).
Built: `context/PR_BODY_TEMPLATE_v1.0.md` (4 headings, 6 labelled lines, level rules, honest-undo rule), `.github/workflows/pr-body-check.yml` (pull_request into main: opened, edited, synchronize, reopened; no timer; permissions contents read, pull-requests write, issues write; runs the checker from the BASE commit), `scripts/pr-body-check.mjs` (+ `scripts/pr-body-check-github.mjs` for the comment and label calls, and `scripts/pr-body-check-rules.json`), `test/pr-body-check.test.mjs` (93 checks; the GitHub calls are tested with a fake fetch), `context/LATER_PLAN_POCOCK_v1.0.md` (Part B, verbatim), the short rule in `CLAUDE.md` after the pre-build gate block.
How it decides: the body must have the four headings in order and the six lines filled (no empty, no [bracketed] template text, Level LOW/MEDIUM/HIGH). The least level the files allow comes from the Hub's own `queueRiskGuard` (extracted by name from the BASE worker.js and run in a sandbox: GATED = HIGH, with its plain reasons) plus the JSON rules (checker's own files and `hub-invoice-v2.js`, `vendor-invoice.js`, `apps-script/**`, `wrangler.toml` = HIGH; vendor/tenant/owner/customer pages, `index.html`, `submit.html`, scheduler job tables = MEDIUM; else LOW). A lower Level is red. "How to undo" that says only "revert this PR" is red when the diff adds a Sheet column or tab, a Config write, an Apps Script or wrangler change, or a new env/secret name. If the guard cannot load or throws, the check goes red (never LOW). One comment per PR (hidden marker), exactly one `danger:*` label (created if missing: green, amber, red). Any API error or crash is exit 1 with the reason in the log and the step summary. Fork PRs: checks run, no label or comment, result in the step summary. Old PRs (opened before the date the workflow file was first added to main, read from git) are exempt and the comment says so; PRs whose base is not main are skipped.
Decision taken (not in the brief): while the checker is not on main yet (this PR), the base checkout has no `scripts/pr-body-check.mjs`, so the workflow copies the head's script and rules once and says so in the comment ("bootstrap run"). Without it this PR would be red forever and the Build Queue merge helper refuses any PR whose newest workflow run failed. After this merges, the base always has the script and the head copy is never used.
Proof run on real past diffs (test/fixtures/queue-v3): a723b87c (QuickBooks BillPayment query) demands HIGH; 05c3b759 (raise a sent invoice) HIGH; 87f8c5b8 (docs only, full of invoice wording) LOW; 8e1594e5 (staging banner CSS on an admin page) LOW.
Verified: `node --check`; new test 87/87, mutation-checked (level compare removed, undo check removed, guard removed: each fails named checks); `test/work-awareness-workflows.test.mjs`, `test/no-cron-anywhere.test.mjs`, `test/pre-build-gate.test.mjs`, `test/queue-v3.test.mjs`, `test/queue-v2.test.mjs`, `test/pr-touches.test.mjs`, `test/pr-touches-labels.test.mjs`, `test/ui-check.test.mjs`, `test/rc-ui.test.mjs` unchanged and green; full suite on the PR head (see PR body for the sha).
NOT verified: the workflow has never run on GitHub (the throwaway bad-body test PR from the brief was not opened: it needs a branch off this PR's head and this run stops at PR 1); the GitHub comment and label calls were never made against the real API (only the pure decision and the CLI error paths are tested); the first real run of the improve-system section does not exist yet. `/ops-queue/risk-check` will mark this row GATED (a `.github/workflows/` file matches the auth rule): Brett merges.
Branch policy checklist: PR into main; head `feat/queue-510-merge-danger` cut from main tip ccac61a; docs/CI only, so no staging twin; not merged.

## Pre-build gate
Shapes: `doc` `job` `external`. Nobody was available to ask (scheduled run), so every item took its default or the safer option.
Items that are N (known gaps):
- B27 Where else will he look: N. The label shows in the PR list; nothing is added to the Hub screens or the Decision Inbox yet (cards are not filed in this run).
- Required check: N by the brief's hard line (a GitHub settings change; recommended after 1 week green, goes on the card).
- Labels and template in brett332/data and brett332/gh-broker (PRs 2 and 3): N, next run.
- Scheduled-task prompt edits and skill edits: N, card-only by the brief's hard line; nothing was changed.
- D10 Scheduled job = two places: n/a (no job, no timer).
- D11 Secret: n/a (no new secret; the workflow uses the built-in token).
Defaults taken: reuse `queueRiskGuard` for HIGH instead of a second list; cutoff = git date of the workflow file; fork PRs check and report in the step summary only; a red check blocks merge-helper merges (accepted, it is the point); old PRs exempt.
Companion actions included: C2 no cron/schedule; C3 silent-failure line in the PR (every API failure, crash or unloadable guard is exit 1 with the reason in the log and step summary; there is no swallowing catch except the documented "no work-awareness data yet" fallback, which is said in the PR comment); C4 n/a (no data write); C17 n/a.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261223-510-merge-danger]** PR body check (queue #510 PR 1). Regression rules:
1. **Never name the work-awareness branch or its workflows in `pr-body-check.yml`** (test/work-awareness-workflows.test.mjs bans it outside comments); the branch name lives only in `scripts/pr-body-check.mjs`.
2. **The checker runs from the base commit.** Do not change the workflow to check out the PR head. The one exception is the bootstrap copy while the script is not on main.
3. **A PR that edits the checker, its rules, its workflow or the template is HIGH by rule.**
4. **If the Hub guard cannot be extracted or throws, the check goes red.** Never fall back to LOW.
5. **Do not change `QUEUE_RISK_RULES` or `queueRiskGuard` for this check's sake**; it reads them. Money, QuickBooks, sign-in, texts and contacts rules stay as they are.
Tests: `test/pr-body-check.test.mjs`.
