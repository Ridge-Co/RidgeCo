# STR cancel a clean outright + tidy board messages — Dec 21 2026 — PR into main, head `feat/str-cancel-clean-dec21` (cut from main tip 215ab0c), merged: no (waiting for Brett: it can text a cleaner)

Ask (Brett, Dec 21): the Dec 23 clean (Kayla) is not needed because another stay now ends Dec 24 and Gina has that one, but the board could only swap or move it. And about 17 messages that were acknowledged or long past sat above the dates.

## CURRENT
- `POST /str/admin/cancel-clean {task_key, preview?, notify?, text?, expect_cleaner?}`: takes one clean off the board for good. Preview writes nothing and shows who is on it, what else cleans the house before the next guest, and the exact editable text (`str_clean_not_needed`; the old `str_task_cancelled` says "the booking was cancelled", which is not true here). Outside 8 AM - 9 PM the text is parked in STR_Outbox. A failed text says "cancelled, but NOT told".
- `POST /str/admin/restore-clean {task_key}`: puts it back with no cleaner and a fresh queue.
- Before this, any cancelled clean still listed by the bookings feed was reopened by the next tick and cleaners were asked again. A clean whose Note starts "cancelled by Brett" now stays cancelled. If the bookings change so it may be needed (feed starts calling for it, a guest arrives sooner, a different guest) Brett gets one alert; nobody else is contacted.
- Held cleans ("may not be needed") had an endpoint but no button since Nov 9. The card and the message now have Cancel this clean / Keep the clean.
- `/str/admin/state` gives every open alert a `bucket`: `now`, `acked`, `done` (see `strAlertBucket`), worked out on each load and written nowhere. The board shows `now` at the top, `acked` folded ("Seen, still open"), `done` folded at the bottom ("Past and fixed messages"). An acknowledged one returns to the top at 3 days out and at 1 day out. Texts for an acknowledged alert stay stopped.
- The Pending section starts folded when nothing is pending.
- The calendar entry goes on the next scheduler run (existing reconcile). An entry typed by hand cannot be removed by the Hub; the preview says so.

## Pre-build gate
Shapes: `ui endpoint write message schedule`. Undo: Put back. Edit before send: yes. Quiet option: untick the text. N: bulk cancel of several dates; a calendar-cancel email to the cleaner's own calendar.
Companion actions included: preview, edit text, undo, keep button, what-else-covers check.
Silent-failure check: forced a failed text (reported as "NOT told", P0), a cancel that does not save (error, nobody texted), an unreadable calendar (warning in the preview).

## Late requests
None.

## FEATURE_LOG
**[FL-20261221-str-cancel-clean]** A clean Brett cancels stays cancelled; the tick must never reopen it because the feed lists it (`strBrettCancelled`), it may only ask him (`strCancelledCheck`). Board messages are sorted by `strAlertBucket`; a message whose problem is still true must never be `done`. Tests: the Dec 21 2026 block in test/str-cleaning.test.mjs.
