# Build Queue v4, PR C of 3: scheduled tasks + data for "Clear these" — Dec 21 2026 — PR into main, head `feat/build-queue-v4-scheduled` (cut from main tip 8ddabda), merged: no

## CURRENT
**Status: built and unit-tested; GATED: Brett merges** (after #807 and #809). Brief: Project doc `claude/build-queue-v4-clear-these-context-pack-dec21.md`
(approved Dec 21 10:44 ET), section 11, PR C. PR A (#807, Worker + data) and PR B (#809, the page) are open.

This PR (repo part):
- **Idea mint files its rows with a business and impact group.** New pure `ideaMintTags(p)` in worker.js: a fix = Safety & Fixes under RidgeCo Hub
  (or Your AI System when the failing system is not the Hub/portals), an adoption = Your AI System / Saves You Time, a build-on = RidgeCo Hub / Operations.
  On today's main the queue ignores both fields; once #807 is in they are checked against its fixed lists. `test/idea-mint.test.mjs` +6 checks, including
  one that reads `QUEUE_BUSINESSES` / `QUEUE_IMPACT_AREAS` out of worker.js when they exist, so a renamed group fails here before it can make the queue
  refuse the whole Monday submit (run against #807's worker.js: 48/48).
- **Backfill dry run** `context/notes/20261221-build-queue-v4-backfill-dry-run.json`: Business and Impact_Area for all 252 rows the queue held on
  Dec 21 2026 (read with ops_queue_get), each assigned by hand. RidgeCo Hub 116, Your AI System 62, RidgeCo Marketing & Sales 34, Cabin 17,
  Timbercloth & Iron 13, New Ventures 10 / Revenue 82, Safety & Fixes 60, Saves You Time 47, Operations 40, Cost 23. Not applied yet: #807 adds the
  columns. Applying it: after #807 is live, a session sends each line to `POST /ops-queue-stage {id, business, impact_area}` (hub_prod_post, one call
  at a time) and checks `?view=page`; the Prepare agent's new step 7a also tags any row still blank each night, so the backfill is not a single point
  of failure. Per the brief, Brett does not review it; he fixes a row with Move to group.

Scheduled tasks (not in the repo; changed with update_trigger Dec 21 2026 ~21:13-21:38 UTC; exact text saved in brett332/data
`ops/prompt-history/2026-12-21-build-queue-v4/`). Every new part checks first whether #807 is live (`/decision-inbox/mirror` 404, or no `left_out` on
`?view=page`) and does nothing new until it is, so they change nothing before Brett's tap on #807:
- **Merge helper** (trig_01TNqXoe3Up1QhrUkEL54Nkb): Part A each run (even with no taps): mirrors open and answered cards into the Hub, writes page
  answers (yes / no / more info) and page step ticks (`pending_steps`) back into decision-inbox.json in one commit and reads it back, skips class C
  answers without confirm, raises a failure card when an answer misses the inbox twice. Part B: merges in chain order (`chain_after`), re-trials the
  next PR on the new main (update branch + checks) after each lands, stops a chain at the first failure with one "Merge chain stopped" card, records
  `merge_after` when a trial shows an order.
- **Prepare agent** (trig_01NW3xNgS4HcaFzkNdpBwNeD), new step 7: tags blank rows (up to 80 a night), writes plain steps (with how each is checked, or
  "you confirm") for Turn on / blocked-on-Brett / plan rows and for answered cards that need Brett himself, and verifies ticked steps it can check,
  reopening with a one-line note.
- **Gemini filer** (trig_017bnZc8SDSrQVXRWbyPnjz8) and **playlist filer** (trig_01JJmCzAbVXzNLVLbqe8s4mt): pass business / impact_area, with a
  retry without them if the queue refuses a value.
- **Changed from the brief on purpose:** the Optimizer Scout's prompt (about 25,000 characters) was not rewritten for the two tags; retyping it whole is
  the only way to change it and risks drifting its other rules. Its rows (twice a week, 6 AM) are tagged by the Prepare agent the same evening. The PR
  scout's rows (Worker orphan filing in #807) are tagged the same way.
- **Card statuses:** "answered" and "answered (being carried out)" are treated as one value by #807 (`diStatusNorm`) and by the helper prompt. The JSON's
  existing values were left as they are on purpose: 17 readers and writers use the file and none needs the change.
- **Skill text** (decision-inbox, brett-context): sent to Brett as skill proposal cards in the building session, not changed here.

NOT verified yet (needs #807 live): a real helper run that mirrors cards and writes a page answer back; a real merge chain; the Prepare agent's step 7
on real rows; the mirror lag on real data; the filers' first tagged submit.

Checklist (BRANCH_POLICY): PR into main from `feat/build-queue-v4-scheduled` (this note). No staging twin: the only code change is a pure function
covered by unit tests, and the idea mint runs on Mondays only. No temp commits.

## Pre-build gate
Shapes: `scheduled` `data` (this PR: `scheduled` `data`). Brief answered Q1-Q8; defaults for the rest.
- B4 Silent failure: Y. Every new prompt step names what it reports and when it files a card; the filers fall back to a submit without tags instead of
  losing the filing.
- C-scheduled: no cron; the prompts run inside the existing scheduled tasks; nothing new is scheduled.
- Money / QuickBooks / texts / logins: N/A for this PR's code. The helper never carries out an answer and never applies a class C answer without
  Brett's confirm on the card.
- Companion action: apply the backfill after #807 is live (one session, written above).

## Late requests
None yet.

## FEATURE_LOG
- Idea mint rows carry Business / Impact_Area (`ideaMintTags`); guard test ties the names to #807's fixed lists.
