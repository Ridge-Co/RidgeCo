# Work order Silent mode, message pop-ups and after-photo skip — BUILD BRIEF v1.0 (Nov 30 2026)

**Asked by Brett, Nov 30 2026.** Some work orders are created after the job already happened. Nobody should get a text
or email about them; they only need to exist as a record, and they still need to be invoiced. Brett also wants to choose,
at creation and at every status change, which messages go out. He also wants to skip the required AFTER photo.

**Class: GATED.** This touches customer and vendor texts, so Brett decides every merge (AUTONOMY_GUARDRAILS). Build in
three PRs, each with its own `context/notes/` note, cut from the current `main`, each tested on staging with a TEST work order.

## Brett's decisions (Nov 30 2026; all four were the recommended answers)
1. **Photo skip:** Brett can skip the after photo at any time from the Hub with one tap. A vendor can skip it only by picking a
   reason, and that flags the job to Brett **on screen** (no text to Brett; standing rule R-1).
2. **Silent scope:** a Silent work order sends nothing to anyone: tenant, owner, vendor, the automatic vendor reminders,
   and Brett's own "marked Complete" text too.
3. **Invoice:** the QuickBooks invoice email to the customer still goes out as usual on a Silent work order. Silent covers
   job-update messages only. Billing does not change.
4. **Status pop-up:** it appears only when at least one message would actually be sent. It lists who gets what, all ticked
   as today, and Brett unticks what he does not want. When nothing would be sent there is no pop-up and no extra tap.

## What exists today (read on main, Nov 30)
- After-photo rule: client-side only, `vendor-job-order.js` `missingForBill` (used by `index.html` `hubBillNeeds` and
  `vendor.html` `submitVendorBill`). The Worker does not enforce it. An unreadable photo list already lets the bill through.
- Create form (`index.html` `submitNewWO`): three tenant checkboxes (`safety-visible`, `safety-notify-created`,
  `safety-notify-updates`) map to `Tenant_Visible`, `Tenant_Notify_Created`, `Tenant_Notify_Updates`. A "notify vendor on assign"
  box maps to `/assign {notify}`. **The owner "job received" text (`createWorkOrder`, `owner_job_received`) has no switch at
  creation.** The tenant "received" text is queued for 1 hour later (`queueNotification` 'tenant_received'), so if the WO is created and
  marked Complete straight away, the "we got your request" text still goes out an hour later.
- `updateStatus` (worker.js ~12208) sends `tenant_job_completed`, `admin_wo_complete`, `tenant_accepted`, and owner `Complete` /
  `On_Hold` via `shouldNotifyOwner`. There is no per-call way to skip any of them.
- `scheduleWO` has `notify_tenant`; `/assign` has `notify`. The vendor reminder chain (`VENDOR_REQ_TAB` sweep,
  `vendor_nudge_status/photos/invoice`) runs on its own.
- Demo work orders already use a "say nothing" pattern (`Tenant_Notify_* FALSE`, `Owner_Notify_Override 'off'`). Reuse the idea, not the field:
  `Owner_Notify_Override 'off'` mutes every owner event, which is too blunt for per-change choices.
- Sends: about 35 `smsGatedSend` calls, about 33 raw `sendSMS` calls, plus `gmailSendEmail` (vendor assign email, owner emails), push.

## PR 1 — After-photo skip (small, ship first)
- New Work_Orders columns (ensureColumns first): `After_Photo_Skip` ('' | 'admin' | 'vendor'), `After_Photo_Skip_Reason`,
  `After_Photo_Skip_At`.
- `vendor-job-order.js` `missingForBill(s)`: new input `afterSkipped`. When true, no `'after'` item. Update its test.
- Hub: in the red "still needed" list, the after-photo line gets a **Skip** button (one tap, no reason required for Brett).
  WO detail gets a toggle, "No after photo needed", so the skip can be set before billing or undone.
- Vendor portal: under the after-photo line, a link "I can't take an after photo" opens a reason picker. Reasons: "Finished work can't
  be seen (inside a wall, underground)", "Tenant or owner did not allow photos", "Phone or camera problem", "Other (explain)". Spanish
  for all of it goes in `vendor-i18n.js`.
- New endpoint `POST /wo/after-photo-skip {wo_id, skip:true|false, reason}`. Admin: any WO. Vendor: add it to the vendor write paths,
  only for a WO assigned to that vendor, reason required, cannot clear an admin skip. Write WO_Audit.
- Flag for Brett: a badge on the WO card, the WO detail and the Review Bills card ("After photo skipped by vendor: <reason>").
  No text.
- Leave alone: the invoice already attaches photos "best-effort"; the manual "ask vendor for photos" button still works.

## PR 2 — Silent work orders + creation pop-up
- New column `Notify_Mode` ('' = normal, 'silent'). One helper `woIsSilent(wo)`.
- **One gate, every send.** `woSendAllowed(env, {wo|wo_id, recipient_type, message_type})` returns false for a Silent WO.
  It is called inside `smsGatedSend`, `queueNotification`, `processPendingNotifications` (at drain time, so the queued 1-hour
  tenant "received" text is dropped if the WO became Silent), the vendor reminder sweep (close the open reminders when a WO
  goes Silent), the vendor assign email, WO-tied owner emails, and WO-tied push. Every raw `sendSMS` call that carries a `wo_id`
  is moved behind the gate (audit all of them; list each one in the PR note).
- **Not gated** (Brett's answer 3): the QuickBooks invoice email and payment receipts. Messages Brett types and sends by hand
  (`custom_admin_message`, `tenant_manual`) still send, but the compose box shows a warning: "This work order is Silent."
- **Nothing is dropped silently:** every blocked send writes a Message_Queue / WO_Audit row "skipped: Silent work order"
  (no-silent-failures rule), so the WO's message history shows what was not sent.
- **Creation pop-up** (Hub New Work Order, before the POST): "Who hears about this?" with one large button,
  **Silent: after the fact, no messages**, and a Normal mode with ticks for Tenant (created text / later updates), Owner (received
  text), Vendor (assignment text and email), and Brett. It replaces the current three tenant checkboxes and the vendor box (same
  fields underneath). New create field `notify_skip: ['owner', ...]` covers the owner "received" text for this one event only.
- WO detail: a Silent on/off switch. Turning it off does not resend anything from the past. The WO card shows a muted-bell badge.
- Copies carry `Notify_Mode`: duplicate, split, combine, push-to-scope, additional-work children.
- Vendor actions on a Silent WO (accept, complete, bill) send nothing to anyone.

## PR 3 — Status-change pop-up
- Refactor `updateStatus` into "build the message plan" and "carry out the plan". New `POST /status/preview {wo_id, status}` returns the same
  plan without sending: `[{id, recipient_type, name, message_type, text}]`. A parity test proves the preview and the real send build
  the same plan (no drift).
- `/status` accepts `skip: [plan ids]`. Each skipped message writes WO_Audit "skipped by Brett".
- Hub: every status change made by Brett calls preview first. If the plan is empty (or the WO is Silent), the change goes straight
  through. If not, the pop-up shows each message with a tick (all ticked), plus "Make this work order Silent from now on".
  This applies to single status changes, bulk status changes (one pop-up for the batch, grouped by message type), "Mark complete now"
  in the bill gate, Mark Paid, Cancel, and the hold dialog. Schedule and Assign get the same pop-up from their own preview (fold in
  their existing notify boxes).
- Vendor-made status changes: no pop-up (vendor side), but Silent still applies.

## Edge cases to cover in tests
- Created and Completed within the hour: the queued tenant "received" text must not go out once the WO is Silent or the tick was off.
- D-16 repeat status: still no double texts.
- Test Mode and the per-property switches still apply on top of all this (the gate only adds a "no").
- Intake WOs (Buildium, SMS, tenant portal) keep their current behaviour; Silent is Brett's choice in the Hub.
- PR 653 (status helpers) and PR 619 (On my way texts) are open; whichever lands second routes its sends through `woSendAllowed`.

## Tests (test-verified-builds; all must be green before "done")
- Unit: `missingForBill` with `afterSkipped`; `woSendAllowed`; preview/send parity for every status.
- Source pin: every `sendSMS(`, `smsGatedSend(`, `gmailSendEmail(` and `queueNotification(` call with a WO context passes
  through the gate (lint-style test, like the existing silent-failure lint).
- Staging, TEST work order: create Silent, then assign, schedule, accept, complete, bill, invoice. Message_Queue shows zero texts and emails except the
  invoice, and one "skipped" row per blocked message. Then a normal WO: the status pop-up lists the right people, an unticked one is not sent.
- UI: `scripts/ui-check.mjs` + `UI_QA_CHECKLIST.md` for the pop-ups (phone width, 44px tap targets).

## Pre-build gate
Shapes: `message record photo ui endpoint role write`. B9 notify matrix: per-recipient ticks (Y). B10 quiet mode: this build (Y).
B5 undo: Silent and photo skip are both switches that can be turned back off; texts already sent cannot be unsent (say so in the pop-up). Brett's overrides: none
(all four answers were the defaults offered).
