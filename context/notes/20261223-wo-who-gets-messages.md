# Who gets messages about a work order — 2026-12-23 — branch `feat/wo-who-gets-messages` (cut from main tip ccac61a), PR to main (number in the PR), merged: no
## CURRENT
Brett (Dec 23): "fix it so I can silence whatever I want when I create a new work order ... even to the vendor", and later too, "in case I've sent someone a work order already". Silent (Nov 30) was all or nothing. Now each person can be silenced on one job:
- Create screen: "Never message the vendor / the owner about this job", and "Show this work order to the owner". Tenant ticks are unchanged.
- Work order detail: a "Who gets messages" button (vendor, tenant, owner, show in the owner portal). Any time after creation. Unticking all three = Silent.
- Assign and Duplicate boxes: a tick to do it without sending anything. The Assign box says why when nobody would be messaged.
- Columns: `Notify_Mute` ('vendor', 'tenant', 'owner', comma list) and `Owner_Visible` ('FALSE' = not in the owner portal, blank = shown). One gate: `woSilentCheck`.
- Standing rule, live now without this PR: Brett gets no text or email about jobs assigned to HIM. Done with the existing switch, `Vendors` row 1 `SMS_Enabled` = FALSE. His admin alerts (new estimate, signed, deposit paid) are a different recipient and still come.
Always still sent, as with Silent: invoice email, payment receipts, vendor-paid notices, messages Brett types.
Behaviour change to know: a job created Silent is now REFUSED with an error if the columns cannot be added. Before, it was created and the silence was lost.
Verified: `test/wo-who-gets-messages.test.mjs` (10), full suite (only `queue-v2` red, also red on plain main), ui-check PASS, phone-width click-through of the four boxes. Staging result: in the PR.
## Pre-build gate
Shapes: `message record ui endpoint write`. B9 per-recipient choice: this build. B10 quiet mode: extended. B5 undo: every switch goes back; sent messages cannot be unsent (said on screen).
Items that are N: bulk reassign has no "no messages" tick (the per-job switches still apply); the tenant is not repeated on the create screen (two tenant ticks are already there).
Defaults taken: Silent does not hide a job from the owner portal by itself; the tick does.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261223-wo-who-gets-messages]** Per-person silence on one work order. Regression rules: (1) every automatic WO text or email passes `woSilentCheck`, which reads `Notify_Mode` and `Notify_Mute`, and holds the message when the read fails; (2) portal sessions cannot set `notify_mute` or `owner_visible`, and no portal response carries the columns; (3) duplicates, splits and additional-work children keep both; (4) a muted vendor's reminders are closed; (5) both previews leave muted people out; (6) `/wo/notify-mode` reads back before it says saved; (7) `Owner_Visible` FALSE hides the job in the owner list, owner access check and owner summary.
