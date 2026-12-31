# Queue #619: approved plans get build briefs (nightly run, Dec 30 2026)

What changes: `queuePreparePlan` (POST /ops-queue-prepare) stops refusing every Kind=plan row. A plan is refused only while it waits for Brett (stage review); approved or queued plans get their brief. A saved Build_Brief that is under 50 characters or starts with "sha256:" counts as broken and is replaced (answer carries `replaced_broken`). A new brief that is only a "sha256:" file reference is refused (400). A real saved brief (50+ characters) is never replaced (D-35).

## Pre-build gate
Shapes: `write` `endpoint` (one internal write path; no screen, no message, no money, no job).
Items that are N or partly (known gaps):
- B15 History: partly. The route still writes only Build_Brief and the Stage_Log is not touched; the replaced-broken case is reported in the answer (`replaced_broken`) and in the Prepare agent's own report, not in a new log line.
- B20 Voice, B22 expected-count check, B26 Spanish, B27 other places to look: n/a. Machine-to-machine route, no screen, nothing vendor-facing.
- B31 Settings, not constants: N. The 50-character limit is a constant (`QUEUE_BRIEF_MIN`), the same number the Prepare agent already uses to judge a brief.
- D10 Scheduled job: n/a. No job added, no JOBS row.
- D11 Secret: n/a. Same OPS_QUEUE_TOKEN; it reaches nothing new (still only Build_Brief on approved/queued/greenlit rows).
Defaults taken (brief QUESTIONS): Q1 broken = under 50 characters or starts with "sha256:"; Q2 Kind stays plan when a brief is saved; Q3 the other approved plan rows are not relabelled.
Companion actions included: undo (a wrongly replaced short stub is recoverable from the sheet's version history; real briefs are never replaced); duplicates (a second save on a row that now has a real brief is refused 409, nothing written twice); C2 no cron; C3 silent-failure line (a lost write is still a 500 plus a failure row, unchanged); C4 write re-read (updateRowVerified, unchanged); C9 SAFE (internal queue metadata only); C12 no backfill; C17 no new column, no ensureTab.

## Late requests
None yet.
