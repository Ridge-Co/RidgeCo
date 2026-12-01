# Scheduler quiet hours (queue #173) — 2026-12-01 — PR into main, head `feat/scheduler-quiet-hours` (cut from main tip 0f42b54), merged: no

## CURRENT
**Status: built, unit-tested, waiting for Brett. GATED (brief class; it changes when the job that releases held texts runs), so no session merges it.** It ships switched off: no JOBS row has `quiet`, so merging changes nothing until Brett pastes rows into Apps Script.

**Built (Phase 1 of 1):**
- worker.js: `quiet: 'HH:MM-HH:MM'` (Eastern, may cross midnight) accepted by `schedApplyOverrides` on every-N-minutes jobs only; refused with a plain message on `critical` jobs (door_watchdog), on daily / weekly jobs, and on a bad format. One bad entry still rejects the whole map.
- `schedJobDue`: an interval job inside its window is not due (no claim, no state write, no Sheets read). Window start is paused, window end runs (23:00 paused, 06:00 runs).
- `schedStatus`: never overdue inside the window (a run that started and never finished is still reported); after the window the normal overdue limit counts from the window end; the entry shows `paused: true`, `paused_reason: "quiet window 23:00-06:00 ET - paused until 06:00"`, `quiet`, and `expected` says "paused 23:00-06:00 ET".
- HubScheduler.gs: `quiet` accepted on `run:'hub'` rows with `every_min` (not `door_watchdog`), validated, sent by `hubSchedule_`, shown by `describe_` / `showSchedule`.

**Tests:** `test/scheduler.test.mjs` 398 pass (new: window edges 23:00 / 02:30 / 05:59 / 06:00 / 22:59, Nov 1 2026 and Mar 14 2027 clock changes, same-day window, no-quiet identical, refusals, overdue during / after / stuck run). `apps-script/hub-scheduler/test/hub-scheduler.test.mjs` 346 pass. Two old tests that pinned "quiet is rejected" were changed to pin the new rules.

**NOT verified:** staging with a real `quiet` row (no TEST- row exercises it; the scheduler tick is Apps Script driven and staging has no JOBS table); production. Overdue minutes counted from the window end use Eastern wall-clock minutes, so on the two clock-change days that figure can be off by 60 minutes (the pause itself is exact).

**Needs Brett after merge:** paste `quiet: '23:00-06:00'` onto these JOBS rows in Apps Script (exact lines below). Until then nothing is paused. Leave `door_watchdog` alone.
`sweep`, `sweep_work`, `sweep_checks`, `insp_guard`, `str_cleaning`, `followup_sweep`, `insp_shift_reminders`: add `quiet: '23:00-06:00',` after `every_min: NN,`.
Honest size of the win: the timer still ticks and calls the Hub; what is saved is Sheets reads inside the Hub (quota headroom, not dollars).

## Pre-build gate
Shapes: `job` `schedule` `write` `endpoint` (no `ui`, `message`, `money`, `photo`, `record`). Nobody was available to ask (scheduled run); both brief questions had a recommended default and were taken: window 11 PM to 6 AM Eastern, door watchdog runs all night (the code refuses to pause it).

Items that are N (known gaps):
- B27 Where else will he look: N. The pause shows in `/cron/status`, `/health` job entries and the Apps Script `showSchedule` log only; no Hub page changed.
- B31 Settings, not constants: partly. The window is a JOBS-table value Brett edits in one place (not a Config key); the "which jobs" choice is his, not a constant.
- D10 Scheduled job = two places: no new job, but Brett must paste the `quiet` rows (listed above) before anything is paused.
- B5 Undo: n/a as a button; undo is deleting the `quiet` field in Apps Script (immediate, no deploy).
- Clock-change overdue minutes: N (see NOT verified).

Defaults taken: window and watchdog answers above; refused on daily / weekly jobs rather than ignored; equal start and end refused.

Companion actions included: loud refusal of every bad `quiet` (all-or-nothing, as every other bad override); visible pause in status and the Apps Script log; C1 no texts added; C2 no cron (no new timer); C3 a refused `quiet` is the existing 400 + telemetry + Apps Script email path, a paused job is shown, not hidden; C5 an unparseable stored window is refused at save and never stored, so the due check cannot fail open; C9 GATED, not self-merged; C11 blank / absent `quiet` = today's behaviour exactly (pinned by a test); C12 no data touched; C13 manual step list above; C15 no SMS or AI cost; C17 no sheet columns; D1 a paused tick does fewer reads, never more; D14 Eastern wall-clock with DST via `schedEtParts`, tests pin the clock on both change days.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261201-quiet-hours]** Scheduler quiet windows (queue #173). `quiet: 'HH:MM-HH:MM'` Eastern on every-N-minutes JOBS rows pauses the job in the Hub. Regression rules:
1. **No `quiet` anywhere = behaviour identical to before** (pinned by test). Absent means never paused.
2. **A paused job is not due**: no claim, no state write, no Sheets read. It is never reported overdue inside its window; its overdue limit counts from the window end; a run stuck unfinished is still reported.
3. **`quiet` is refused on `critical` jobs (door_watchdog) and on daily / weekly jobs**, both in `schedApplyOverrides` and in the Apps Script `checkJobs_`. Keep both sides in step (`schedQuietParse` / `parseQuiet_`).
4. **Start of the window is paused, end is running.** Decided on Eastern wall-clock minutes (DST via `schedEtParts`), not UTC.
Tests: `test/scheduler.test.mjs`, `apps-script/hub-scheduler/test/hub-scheduler.test.mjs`.
