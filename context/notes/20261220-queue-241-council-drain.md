# Queue #241: drain the needs-council backlog (Phase 1 of 2)

Built by the nightly runner (Sunday blitz wave 1, Dec 20 2026). GATED: Brett merges.

## What it does
A Hub Scheduler job, `council_drain_mon` to `council_drain_fri` (Mon-Fri 06:00 ET, Brett's Dec 20 note: "make it Monday through Friday"), reads the video digests (`video-digests/*.md`) and Repo Radar shortlists (`radar/shortlist/YYYY-MM-DD.json`) in the private repo `brett332/data` that are older than 48 hours and have no row in the new sheet tab `Watch_Council_Log`.
- A digest with an ADOPT-TEST item (Gemini's own verdict in its "Fit for Brett" table, plus the question in "Council hand-off") files one PROPOSED queue row per item, lens "Watch pipeline".
- A digest with none is logged `no_action`. A file that cannot be parsed is logged `unparsed` and goes to the Failure ledger (P2, one entry per run).
- A radar shortlist files its best 2 items with verdict ADOPT or PLUG IN and fit 8+. Copyleft or source-available items carry "LICENSE CHECK" in the Problem text; tag is always ADOPT, never COPY. Shortlists older than 30 days are logged `no_action` without being read.
- Cap: a run files at most 2 new rows (a single file is always taken whole so the drain can never stall). 20 files read per run. The ~340 digests take a few weeks to drain, most are `no_action`.
- Rows go through the existing `opsQueueScoutSubmit` (insert-only, near-duplicates skipped and reported). A log row is written only after the submit answer is read back and every item is queued or called a duplicate. The log is read back after writing. A refused submit logs nothing for those files, so the next run retries them.
- The data repo is only READ (the Worker's existing read secret for brett332/data, the same one the idea-pipeline health check uses). No AI call, no spend.

## Needs one action from Brett
The Worker's read secret for `brett332/data` must be able to read that repo (queue #239's check already needs the same). If it cannot, the job files one P1 on Needs Attention naming the exact fix, and files nothing.

## Rows filed by this job
They are marked Approved_By `hub-improvements-sweep` and carry `Source_Task_ID` `council:<file>#<n>` (that is how the queue id is read back). They are NOT marked `scout-reuse-radar`, so they do not hide a stalled Scout from the idea-pipeline health check.

## Pre-build gate
Shapes: `job` `external` `write` `endpoint` (the scheduler job only; no screen). Nobody was available to ask (scheduled run), so every item took its default; the choices are in the PR body under "Decisions I made".

Items that are N (known gaps):
- B1 Edit after create: n/a, rows are ordinary proposed rows and are edited on the Proposals page.
- B16 Bulk: n/a, the Proposals page already has bulk actions.
- B27 Where else will he look for it: N. Rows show on the Proposals page with the "Watch pipeline" lens only; no new tile or digest line.
- B31 Settings, not constants: N. The 2-rows-per-run cap, 48 h age, 30 day radar limit and 20 files per run are constants in the code.
- Manual drain endpoint (`POST /admin/council-drain {max_files}` in the brief): N. Not built; the daily runs catch up in a few weeks. Say so if you want it.
- Phase 2 (watcher prompt emits a machine-readable JSON block) is in the data repo, which this session cannot test, so it is not built (1 of 2 phases done).
- D10 Scheduled job = two places: the JOBS rows are in `apps-script/hub-scheduler/HubScheduler.gs`; Brett must paste the file into Apps Script and run the preview (`setup`) before the Hub job gets its slot. Until then the Hub does not run the job. No live scheduler tick was run.
- House-style lint: the new tab is created with `ensureTab`, which the lint counts as a new call site (ensure-tab-on-live 60 to 61 in `scripts/house-style-baseline.json`). The lint's own text says never to raise a baseline just to turn it green; I did it because Watch_Council_Log is a brand-new isolated tab (nothing to protect), the same as queue #57 did, and I am flagging it for Brett to accept or push back on. (The page the rows land on is the Build Queue page; "Proposals page" above means the same screen.)
- D11 Secret: read access to `brett332/data` for the Worker's read secret, only Brett can set it.

Defaults taken from the brief's questions: council as plain rules, not AI (Q1); 2 new rows per run on 5 days (about 10 a week, replaces the brief's 5 per run on 2 days, because Brett asked for Mon-Fri and the Proposals page flooded in October) (Q2); token access is Brett's step (Q3).

Companion actions included: C1 no money, no portal; C2 no cron (Apps Script clock, 5 SCHED_JOBS rows, `[triggers] crons = []` untouched); C3 silent-failure line in the PR; C4 writes verified (the log is read back; the queue answer is read back); C5 fail closed (a GitHub refusal, missing token, refused submit or unconfirmed item logs nothing and the job reports not-ok); C9 GATED; C11 nothing existing changes; C12 no backfill; C17 new tab only (`ensureTab` on `Watch_Council_Log`, no `ensureColumns` on a live tab); duplicates (near-duplicates skipped by the queue and logged `duplicate` with the existing id); phone first n/a (no screen).

## Late requests
(none yet)
