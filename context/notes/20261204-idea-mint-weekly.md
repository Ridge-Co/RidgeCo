# Weekly idea mint (queue #242) - Dec 4 2026 - head `feat/idea-mint-weekly`, cut from main tip 1aa25b6, PR number in the PR itself, merged: no

## CURRENT
**Status: built and unit-tested, NOT verified live. GATED (a new unattended job that writes queue rows, reads the private data repo, one small paid AI call a week), so no session merges it. Brett merges.**

- PR -> `main` (head `feat/idea-mint-weekly`, cut from main tip 1aa25b6). Staging twin (test-only, not the path to main): not opened in this overnight run; see "Not verified".
- BUILD_VERSION untouched. No temp or nudge commits on staging.

**What it does:** scheduler job `idea_mint_mon` (Mondays 06:45 ET, `retry:false`) files FIVE `proposed` rows: 2 fixes (open Failures-ledger rows nobody queued, ranked reopens, count, severity), 2 repo adoptions (best ADOPT / PLUG IN radar items from the data repo's `radar/shortlist/latest.json`, repo not already named in any queue row, no copyleft-as-copy), 1 build-on (one REASON-tier AI call: a small extension of what merged this week). Every candidate is checked against the whole queue (any status) with `findQueueMatch(..., 'same')` first; a duplicate is replaced by the next candidate. Fewer than 5 survivors = nothing is filed and the reason is written to `Ops_Review_Log` (Trigger `idea_mint`) and telemetry. The Monday review (`deliverReview`) now ends with one line: what was filed, or why not. A second run in the same ISO week files nothing (review-log row with Trigger `idea_mint` in the same week).

**Decisions taken (brief's recommended defaults, nobody to ask):** (1) short week = skip, say why; (2) the summary line goes in the Monday review, no Decision Inbox write access given to the Hub; (3) one AI call a week for the build-on slot (about 2-5 cents, about $2 a year), slot stays empty and the week is skipped when AI is paused; (4) the Monday Claude Scout keeps running.

**Tests:** new `test/idea-mint.test.mjs` (41 checks); `test/scheduler.test.mjs` and `test/no-cron-anywhere.test.mjs` updated for the 29th job (counts and Monday seed lists). house-style-lint and silent-failure-lint green.

**Not verified:** a real Monday run on staging or production (the job writes real queue rows; unit tests use in-memory fakes only); `GITHUB_READ_TOKEN` reading `radar/shortlist/latest.json` from the Worker; the real AI answer shape. Note: the newest radar file can be empty (`items: []`, as on Dec 5 2026); the mint then files nothing and says so.

**Needs a human (Brett):** (1) merge the PR; (2) paste the `idea_mint_mon` row into the Apps Script JOBS table (until then the Hub job still runs on its default slot); (3) confirm `GITHUB_READ_TOKEN` is set on the Worker (the radar read fails loudly without it); (4) first Monday: look at the five rows on Proposals.

**Silent-failure check:** every read failure (ledger, radar, merged PRs) makes the run not-ok (scheduler failure email); submit returning fewer than 5 is a failure; a skipped week is a normal result with its reason in Ops_Review_Log + telemetry + the Monday review line; the one null return in the AI-answer parser is reported by its caller as the skip reason.

## Pre-build gate
Shapes: `list` `endpoint` `job` `external` `write`. Nobody was available to ask (scheduled run), so every item took its default or the safer option.

Items that are N (known gaps):
- B31 Settings, not constants: N. The 2/2/1 split, the 7-day look-back and the skip rule are constants in `IDEA_MINT_WANT` / `IDEA_MINT_LOOKBACK_MS`.
- B27 Where else will he look: N. The result shows on the Proposals page and in the Monday review line only; not on the Command Center.
- B15 History: partly. One `Ops_Review_Log` row per week (filed or skipped); no separate mint log tab.
- D10 Scheduled job = two places: the JOBS row is in the repo file; Brett must paste it. Until then the Hub job runs on its default slot.
- D11 Secret: needs `GITHUB_READ_TOKEN` on the Worker (already used by the watch-health check); without it the run fails loudly, files nothing.

Defaults taken: skip a short week; no Decision Inbox write; one AI call; Scout keeps running.

Companion actions included: undo (every filed row is an ordinary proposal: drop or snooze it on Proposals; nothing is built until Brett approves); duplicates (replace by next candidate, once-a-week guard, `retry:false`); C1 no texts for Hub failures (the failure shows in the scheduler's failure email and /cron/status, never an SMS); C2 no cron (SCHED_JOBS entry + JOBS row, `[triggers] crons` untouched); C3 silent-failure line above; C4 submit result is read back (`queued` must equal 5); C5 fail closed (a failed read files nothing); C6 no owner-facing surface; C7 no personal data, public repo only holds code (the radar read stays in the Worker); C8 branch, PR into main, Brett merges, BUILD_VERSION untouched; C9 GATED, never auto-merged; C10 reuses `opsQueueScoutSubmit`, `findQueueMatch`, `routeAI` (no second path); C11 safe start (disable by `enabled:false` on the JOBS row); C12 existing rows untouched (insert-only); C13 Brett's manual steps above; C14 nothing asked of Brett that a tool can check; C15 cost: no SMS, one AI call a week; C17 no new columns (existing `Ops_Build_Queue` / `Ops_Review_Log` columns only, `ensureColumns` not `ensureTab`).

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261204-idea-mint]** Weekly idea mint. Regression rules:
1. **Rows only ever arrive `proposed`** (via `opsQueueScoutSubmit` -> `buildScoutQueueRow`); the mint never approves, queues or builds anything.
2. **Once a week, structurally:** `Ops_Review_Log` row with Trigger `idea_mint` in the same ISO week (Eastern date) blocks a second run; the job is `retry:false`.
3. **No padding:** fewer than 5 survivors files nothing; never lower the dedupe thresholds (`queueSimilarity`) to reach five.
4. **A failed read files nothing and fails the run** (ledger, radar, merged PRs). A skipped week is a result, not an error.
5. Candidate text must carry specifics, not shared boilerplate, or `queueSimilarity` will treat five different items as copies of each other.
Tests: `test/idea-mint.test.mjs`.
