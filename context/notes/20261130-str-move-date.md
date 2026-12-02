# STR move date — Nov 30 2026 — PR into main, head `feat/str-move-date-nov30` (cut from main tip a0276e6), merged: no (waiting for Brett)

Ask (Brett, Nov 30): Kayla took the Wed Dec 16 pre-arrival clean at Milam Ridge; Gina offered to cover it but Brett wants her on Thu Dec 17 (the arrival day). A plain swap would have texted Gina "Dec 16". He wanted: move the date first, then swap, with Kayla told she is now backup on the 17th and free to say she cannot.

## CURRENT
- New `POST /str/admin/move-date {task_key, new_date, preview?}` (worker.js STR block, `strAdminMoveDate`). Moves ONE clean to another day inside its own empty-house window (`Win_Start`..`Win_End`; for a pre-arrival clean that is the day before the arrival through the arrival day). Writes only the row's `Date` and a Note, re-reads the row to prove it saved, logs `date_moved` to STR_Log. It texts, emails and alerts NOBODY.
- Why one write is enough: every part of the scheduler (views, calendar, texts, digest, cleaner page, swap preview) reads the stored row's `Date`, and the tick only patches `Next_Arrival` / `Win_End` / `Guests`, so a moved date is not put back. The calendar event moves on the next scheduler run (`strPlanCalendar` already patches a changed date).
- Refuses: unknown turnover, bad date, cancelled, held for keep-or-cancel, already passed, outside the window, and an open row with an offer waiting (restart the queue first). Warns (does not block) when the assigned cleaner is not told, is marked OUT on the new date, already has a clean that day, or when backup marks on the old date will not carry over.
- Admin state tasks now carry `win_start` and `win_end` so the board can offer only valid days.
- Board (`str-cleaning.html`): "Move date…" button on covered and open cleans; a sheet with a day picker built from the window; result shows the "not told" warning.
- Flow for the Dec 16 case: Move date to Dec 17 (no texts), then Swap cleaner to Gina. The swap preview shows both texts with Dec 17; Brett edits and presses Send.
- Not built (Brett allowed it): a separate dated Dec 16 backup hold with auto-release. If Kayla cannot do the 17th, Brett moves the date back or marks her out and the queue works from there.
- Tests: test/str-cleaning.test.mjs 173 -> 190 passed (17 new: preview writes nothing, window limits, applied move, nobody texted, later ticks keep the date, board state, swap preview says Dec 17 and never Dec 16, move back, held and cancelled refused). str-swap-bulk 360/0 and str-pending 262/0 identical to unmodified main. A deliberate break (date not written) makes 6 of the new checks fail.
- NOT run (session could not run the repo's own scripts: a privacy plugin blocked shell commands on the cloned repo): test/pre-build-gate.test.mjs, scripts/ui-check.mjs and the 412/1366 screenshots for str-cleaning.html, scheduler 378, no-cron 21, tripwires, message-templates, guard-check. The new board sheet was syntax-checked and its logic run against stubs only. CI on this PR is the first real run of those.
- Staging: not deployed or exercised on staging. The staging-token gate has no entry for the new path (same as cancel-decision), so it is not reachable with the staging token.

## Pre-build gate
Shapes: `ui endpoint write`. Reversible: the move can be undone by moving the date back. No customer or cleaner message is sent by this change. Brett's overrides: none beyond the three answers he gave in chat (build the feature first; text Kayla when the swap is sent; a separate Dec 16 hold only if it does not confuse Kayla).

## Late requests
None.

## FEATURE_LOG
**[FL-20261130-str-move-date]** A clean's date is the stored STR_Turnovers `Date`; the booking feed only creates a row, it never rewrites its date. `/str/admin/move-date` is the only supported way to change it, only inside `Win_Start`..`Win_End`, and it never sends a message (the cleaner swap is the step that texts, and it shows the exact text first). Do not make the tick overwrite `Date` from the feed. Regression tests: the "move:" scenarios in test/str-cleaning.test.mjs.
