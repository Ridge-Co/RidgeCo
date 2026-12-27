# QUEUE #454 Background photo uploads, Phase 2 of 4 (photo warnings) — Dec 26 2026

Phase 2: a photo that never finishes uploading from a phone now opens a visible warning for the vendor and for Brett, with Replace / Not needed. Phases 3 and 4 remain (2 of 4 built).

## Pre-build gate
Shapes: `record` `list` `ui` `endpoint` `job` `write`. Nobody was available to ask (scheduled run), so every item took its default or the safer option.

Items that are N (known gaps):
- B31 Settings, not constants: N. The 6-hour "never finished" limit, the 24-hour draft expiry and the 25-per-tick cap are constants.
- Hub Replace button: N. Hub pages are not on the phone queue until Phase 4, so the Hub shows the warning and Not needed only. Replace is on the vendor page.
- Tenant and owner portals: N. Out of scope; they have no upload queue.
- Cancelled / reinstated work orders: the Hub sweep closes or reopens warnings within about 15 minutes (void and un-void act at once).
- D10 Scheduled job = two places: the JOBS row `upload_intent_watch` is in HubScheduler.gs; Brett must paste it. Until then the Hub job runs on its default slot.
- Staging check with TEST- rows: not run by this scheduled run.

Defaults taken: reasons list (Duplicate / already uploaded, Wrong photo, Not needed for this job, Other with 5+ characters); warning is P2 on the failure ledger; vendors never see the uploader id.

Companion actions included: undo-safe resolve (a warning is closed, never deleted); double-tap guard (button disabled before the await); idempotent open per intent; auto-close when the photo uploads after all; loading, empty and retry-able error states; Spanish on all vendor-facing text; phone first; C2 no cron (SCHED_JOBS plus JOBS row); C3 failures reach the ledger and fail the scheduler step; C4 write re-read; C17 ensureColumns; no payment, cost or profit info shown; no texts, no QuickBooks.

## Late requests
None yet.
