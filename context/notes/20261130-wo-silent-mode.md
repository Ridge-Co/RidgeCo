# Silent work orders + creation pop-up (PR 2 of 3, Nov 30 2026)

## CURRENT
A work order can be Silent: no text or email to the tenant, owner or vendor, no automatic vendor reminders, and not even Brett's own "marked Complete" text. Still sent: the QuickBooks invoice email, payment receipts, and anything Brett types himself (custom_admin_message, tenant_manual); the compose box warns "This work order is Silent." Set on the create screen (Silent switch) or any time from the work order detail (Make Silent / Back to normal, audited in WO_Audit as Notify_Mode). Copies (duplicate, split, additional-work child) inherit it.

Create pop-up: tapping Create asks `POST /workorder/notify-preview` which messages creating (plus the chained assign and schedule) would really send. None -> no pop-up. Some -> a list, all ticked; unticked ids come back as `notify_skip` on /workorder, /assign, /schedule. ids: owner_received, tenant_received:<id>, vendor_assigned, tenant_assigned:<id>, tenant_scheduled:<id>, owner_scheduled. If the preview itself fails the pop-up shows the error and the button says CREATE ANYWAY.

Gate placement: sendSMSRaw (every text incl. held/queued/released), gmailSendEmail (needs woId), and an earlier check in smsGatedSend so the skip is logged in Message_Queue. The gate FAILS CLOSED (P1 reportFailure `wo_silent_check`) if Work_Orders cannot be read. The reminder sweep (processVendorNudges) closes reminders on a Silent job.

## Pre-build gate
- Rule R-1 and the four decisions are in the build brief (context/notes/20261130-after-photo-skip.md links it).
- Portal sessions cannot set Silent or pass notify_skip (stripped in the router). body.skip is NOT stripped: it is the vendor after-photo skip.
- Staging test token: /wo/notify-mode is in _WO_KEYED; the preview is allowed only for a TEST property.

## Late requests
(none yet)

## FEATURE_LOG
Rules to add when Brett merges: (1) a Silent WO sends nothing automatic to anyone; (2) the invoice email, receipts and hand-typed messages still go; (3) every new send path must pass woSilentCheck (the lint in test/wo-silent-mode.test.mjs fails if a WO email or text skips it); (4) preview and send use the same smsGateEvalFor.
