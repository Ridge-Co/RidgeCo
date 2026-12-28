# Silent jobs ask who to tell at each status change; no texts to Brett about his own changes — 2026-12-28 — branch `feat/silent-choices-no-self-texts`, PR to main (GATED, Brett merges), merged: no
## CURRENT
Brett (Dec 28): "texting the owner that the job is complete might still be relevant, even if texting the tenant is not relevant" and "default so that I am not sent notifications for any work orders that I mark as complete, whether they are assigned to me or not ... the big thing is that we want to save those text messages."
- **Silent job, status change** (Complete, Accepted, On Hold): the pop-up now opens with NOBODY ticked. Going ahead tells nobody; ticking the owner tells only the owner. The job stays Silent. This changes the Nov 30 behaviour (a Silent job never asked).
- A person set to "never message" on that job is still never offered or texted.
- A ticked text held overnight still goes out in the morning (the choice is kept in Message_Queue.Gate_Snapshot).
- **Brett's own "marked Complete" text is gone** when he makes the change: in the Hub, or signed in to the vendor portal as himself (In_House vendor). A real vendor completing a job still texts him.
- "Mark complete now" in the bill form used to send the usual texts without asking; it now shows the same pop-up.
Not changed: creating, assigning and scheduling a Silent job still tell nobody and do not ask. Bulk status changes do not ask and tell nobody about Silent jobs. The invoice email, receipts, vendor-paid notices and typed messages still go.
Verified: `test/silent-choices.test.mjs` (11, real Worker, fake Sheets and Twilio), `test/wo-status-popup.test.mjs`, browser check of the pop-up.
## Pre-build gate
Shapes: `message endpoint ui`. B9 per-recipient choice: this build. B10 quiet mode: extended. C1 fewer texts: yes.
Items that are N: no pop-up for a Silent job at schedule or assign; bulk changes have no per-person choice.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261228-silent-choices]** Regression rules: (1) a Silent job tells nobody unless Brett ticked that person for that change (`notify_anyway`); (2) portal sessions cannot send `notify_anyway`; (3) "never message" beats a tick; (4) Brett gets the "marked Complete" text only when a vendor who is not In_House did it.
