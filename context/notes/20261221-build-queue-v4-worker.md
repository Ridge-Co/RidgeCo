# Build Queue v4, PR A of 3: Worker + data for "Clear these" — Dec 21 2026 — PR into main, head `feat/build-queue-v4-worker` (cut from main tip 8ddabda), merged: no

## CURRENT
**Status: built, unit-tested (full suite green; new `test/queue-v4.test.mjs` 120 checks), GATED: Brett merges** (the Decision cards can carry money / QuickBooks /
personal-data answers, and the bulk Merge path reaches money PRs). Brief: Project doc `claude/build-queue-v4-clear-these-context-pack-dec21.md`
(approved Dec 21 10:44 ET). PR B (proposals.html) and PR C (scheduled tasks + data) follow; nothing on the page changes until PR B.

What this PR adds:
- **Ops_Build_Queue columns** (ensureColumns, appended at the end): `Steps` (JSON list `[{text, check, key}]`; `check` = how Claude verifies the step or
  "you confirm"), `Merge_After` (the open PR this PR waits for), `Business`, `Impact_Area` (Brett's fixed lists, Q6: RidgeCo Hub, RidgeCo Marketing & Sales,
  Timbercloth & Iron, Cabin, Your AI System, New Ventures / Safety & Fixes, Operations, Revenue, Saves You Time, Cost).
- **Step ticks are appended, never overwritten.** `POST /ops-queue-stage {id, step_index, done, step_note?}` (or `ids` + `step_index:"all"` for bulk Done)
  appends one row per changed step to the new tab `Queue_Step_Ticks` (`Tick_Id, Queue_ID, Step_Key, Done, At, By, Note`) and reads it back; the latest tick
  per step key wins. **Changed from the brief on purpose:** the brief said "written per step on the server, never by sending the whole cell". Writing one
  step inside the JSON cell is still a read-modify-write of that cell, and the planned concurrency test failed with it (two ticks at the same moment: the
  second write dropped the first). Sheets has no compare-and-swap, so ticks moved to an append-only log; the test now runs 3 simultaneous ticks
  (page, verifier, page) 25 times and every tick survives. A tick writes no row cell at all (not even Stage_Log; the tick log is its record). Keys are
  a hash of the step text, so a rewritten or reordered list keeps its ticks. A token (the overnight verifier) must send `step_note` to reopen a step.
  `steps:[…]` replaces the list (the steps writer); it can never mark a step done.
- **Business / Impact_Area** are checked in `validateScoutSubmitItems`, `opsApprove` and the stage route (`business`, `impact_area`, any caller, so a
  session can backfill and the page's Move to group works). Unknown value = 400 with the list. Blank = Untagged.
- **Merge chains:** `merge_after` on the stage route (a PR number, or a `{rowId: PR}` map with `ids` for a bulk Merge tap; a token may set or clear it
  after its trial merge). `queueChainHints` works out `chain_after` for every open PR: a stored Merge_After while that PR is open, else an earlier open
  "queue #N Phase k of M" PR. `GET /ops-queue?merge_requested=1` now also returns `Merge_After`, `chain_after`, `chain_why` (the helper follows these, not
  tap time).
- **Page read:** `GET /ops-queue?view=page` = every row that is not finished + finished rows from the last 30 days, newest first, no `Build_Brief`
  (`Build_Brief_Chars`), each row with `steps` (ticks applied), `steps_all_done`, `chain_after`; `left_out` = finished rows older than 30 days not sent;
  `ticks_error` says so if the tick log could not be read. 1,000-row test: all 600 active rows come back. `?all=1` is unchanged (PR B stops using it).
- **Orphan PRs:** `opsQueueSync` with `orphans:true` (the page's `/ops-queue/sync` and the 15-minute scheduler tick, at most once an hour) files a
  Kind=pr row (pr_open, unchecked, never approved, `Filed_By pr-scout`) for any open PR into main that no row knows (by PR number or a "queue #N" that
  names a row). Staging twins and staging-test-only PRs are skipped. A GitHub refusal lands in `rate_limited` like every other read there. The daily run
  is unchanged. **Changed from the brief on purpose:** the brief said the hourly PR scout (a scheduled-task prompt) files orphans; doing it in the Worker's
  own sync makes it testable in the repo and independent of the scout's prompt. The scout still files PRs as before; dedupe is by PR number.
- **Decision Inbox mirror** (the JSON in brett332/data stays the source of truth; none of its 17 readers or writers change):
  - `POST /decision-inbox/mirror {cards, allow_empty?}`: the hourly merge-helper run (HUB_PROD_WRITE_PATHS, or the admin secret) replaces tab
    `Decision_Inbox_Mirror` with the open and answered cards; read back. An empty set is refused unless `allow_empty:true`. Its answer carries
    `pending_answers` (page answers the JSON has not recorded: open there, and its `answered_at` is older than the page answer), `pending_steps`
    (cards whose step ticks or reopens on the page the JSON does not show yet, each with the whole step list and `all_done`; added after the first
    review, because the brief's answer route also stores card step ticks and nothing carried them back) and `stuck`.
  - `POST /decision-inbox/answer`: the page only (admin secret). Appends to tab `Decision_Answers` (one row per answer or step tick; latest wins), so the
    hourly mirror and a page answer at the same moment cannot overwrite each other. Answers: yes / no / more info (+ note). Class C (money, QuickBooks,
    personal data, logins): one at a time with `confirm:true`; a bulk answer that includes one is refused whole and names the cards (nothing saved).
    A card already answered in the JSON cannot be re-answered from the page.
  - `GET /decision-inbox/cards`: admin only, joins the two tabs; writes nothing, so showing a card never raises asked_count. Each card: steps with
    ticks, `answer_waiting`, `stuck` + `stuck_reason` (open over 3 days, asked 3+ times (Q7), a page answer the JSON missed 2 mirror runs, or answered
    on the page over 24h ago and still open), `class_c`. `stale_mirror` when the last mirror is over 3 hours old; `mirror_missing` before the first one.
  - Auth: `/decision-inbox/cards` is on HUB_PROD_RO_EXCLUDE_PATHS (the read-only prod token cannot read card text); no queue token reaches any card
    route; the broker write token may mirror, never answer; the staging token may only mirror / answer `TEST-D-n` cards.
- Scheduler description for `queue_sync` updated (one hourly orphan pass).

Tests changed (flagged): `test/queue-how-line.test.mjs` asserted How_Line is the LAST queue column; now asserts it sits after Filed_By and before the v4
columns. `test/queue-v3-merge.test.mjs`: the merge-helper read's field list gains `Merge_After, chain_after, chain_why` (the brief asked for Merge_After);
its harness loads the two chain functions. `test/queue-v2.test.mjs`: its fake GitHub now answers the open-PR list (empty) and its harness loads the
orphan helpers, because the scheduler tick runs the orphan pass in the first 15 minutes of each hour: CI failed only because it ran at 18:11 (local
runs were after :15). `test/queue-v4.test.mjs` now pins that gate on a fake clock (:11 runs, :41 does not), so it can never again pass or fail by the
minute of the run.

Independent review (Dec 21, fresh reviewer; verdict FAIL on two items, both fixed here): (1) a More info tap was handed back to the helper every hour and
went Stuck, because the JSON keeps the card open; the mirror now counts `more_info_requested_at` as the echo (`diLatestIso`), with tests; (2) whole-file
inbox writes in the helper / Prepare prompts could drop another writer's card; both prompts now use commit_patch per card only (prompt change, not code).
Also from the review: a card answered in the inbox 3+ days ago with no steps and not done now shows Stuck (brief section 6, first guard). Known and
accepted: queue tokens and the read-only token are refused on the card routes with 401 (the Hub's normal token cascade), not the 403 the brief wrote,
and the auth tests check the route tables in the source rather than sending requests; bulk step ticks (not answers) are allowed on class C cards, by design.

NOT verified yet: staging run of the routes (twin PR below), the live mirror (needs PR C's helper prompt), real GitHub orphan filing (the page and tick
paths run after merge).

Checklist (BRANCH_POLICY): PR into main from `feat/build-queue-v4-worker` (this note). Staging twin: a second PR from the same branch into staging with
`staging-test-only: true`, test-only, not the path to main. No temp commits.

## Pre-build gate
Shapes: `ui` `list` `write` `data` `scheduled` (this PR: `write` `data` `endpoint`). Brief answered Q1-Q8 + 2 review questions; defaults for the rest.
- B1 Edit after create: Y. Tags: Move to group (stage route); steps: the writer rewrites the list, ticks survive by key; answers: a newer answer wins until the JSON records one.
- B5 Undo: Y. A tick is undone by unticking (Brett) or a reopen with a note (verifier); a page answer can be changed until the helper carries it out.
- B9 Who hears: nobody is texted. Stuck cards and items show on the page (PR B); a lost write files P1 `queue_step_tick_lost` / `decision_answer_write_lost` / `decision_mirror_write_lost`.
- B16 Bulk: Y. Done (`step_index:"all"`), Yes (non-C only, refused whole otherwise), Merge (ids + merge_after map), each row its own result.
- B17 Duplicates: Y. Same tick or same answer twice appends nothing; orphan PRs dedupe by PR number / "queue #N".
- B19 Preview first: the Merge confirm screen is PR B. Class C answers need an explicit confirm per card.
- B27 Where else he looks: the Decision Inbox JSON stays the truth; every session still reads it (decision-inbox skill), the page answers flow back through the helper within about an hour.
- C1 Texts: none. C6/C7: no cost, price or tenant data in any new tab; card text never reaches a portal or a narrow read token.
- D1/D2: one extra read of the tick log on the page read and on a tick; appends are one call + one verify read.
- D10: no new scheduler job (the existing queue_sync tick gains an hourly orphan pass; no cron).
Companion actions included: reopen-with-note for the verifier, Untagged group, left_out count, empty-mirror guard, stuck rules, class C refusal naming the cards.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261221-build-queue-v4-worker]** Build Queue v4 Worker half: Steps / Merge_After / Business / Impact_Area columns; step ticks APPENDED to
Queue_Step_Ticks (latest per key wins; never a read-modify-write of the Steps cell); fixed tag lists refused with the list; `?view=page` read (all active +
30 days finished, no briefs, left_out); chain hints; hourly orphan-PR rows from the sync; Decision Inbox mirror (helper-only tab) + answer log (page-only
tab) + admin-only card read. Regression rules: (1) never write a step tick by rewriting the Steps cell; (2) never let the mirror route write page answers
or the answer route write the mirror tab (one writer per tab); (3) `/decision-inbox/cards` stays off every narrow read token; (4) a bulk answer containing
a class C card is refused whole; (5) the page read never drops an active row. Tests: `test/queue-v4.test.mjs`.
