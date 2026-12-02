# Queue #109 - tenant text -> draft work order in a review list (Phase 0 rest + Phase 1) - Nov 28 2026 - PR #654 into main, head `feat/queue-109-tenant-text-intake` (cut from main tip e2654e9), merged: no

## CURRENT
**Status: built and tested offline, waiting for Brett's merge. GATED (texting, public webhook, tenant personal data, new columns on a live tab), so no session merges it.**

- Built by the nightly build runner (scheduled, Brett not present). Everything ships OFF: Config `sms_intake_enabled` blank = the old behaviour for every sender.
- **Already on main before this PR:** the Twilio signature check on `/sms-inbound` (Phase 0 step 1, PR for access fix 3 of 3, log-only until `SMS_INBOUND_SIGNATURE_MODE` = enforce). This PR does not touch it.
- **Phase 0 finished here:** every accepted inbound text leaves one `SMS_Logs` row (`Recipient_Type` inbound, last 4 digits and MessageSid only); the vendor free-text relay now shows the words as typed (it was upper-cased).
- **Phase 1 (the first useful slice, steps 4-11 of the brief; Phase 2 and Phase 3 are not built, so 2 of 4 phases are done: Phase 0 and Phase 1):** carrier keywords never drafted; vendor YES/NO untouched; known single tenant -> `smsIntakeDraft` (MessageSid dedupe, merge window, row read back, alert text to Brett, optional acknowledgement); two people / tenant+vendor / unknown / moved-out -> Parked, never guessed; review routes `GET /sms-intake`, `POST /sms-intake/confirm | add-to-wo | dismiss | restore | link | retry-photos`, `GET /sms-intake/media` (all admin only, in no portal scope); new page `intake.html`; Hub tile with a count only when N > 0; Action Center jump-menu row.
- `Intake_Queue` gets seven columns additively (`ensureColumns`): Tenant_ID, From_Last4, Media_JSON, Suggested_Trade, Reviewed_By, Reviewed_At, Possible_Dup_Of. `GET /intake-queue` (the Buildium poller) no longer returns Media_JSON; nothing else about it changed.
- Tests: new `test/sms-intake.test.mjs` (78 checks over the real worker.js with a fake Sheets) and `test/sms-intake-ui.test.mjs` (24 checks). ui-check on intake.html, index.html, action-center.html: PASS; screenshots at 412 and 1366 looked at.
- **NOT verified:** a real Twilio text (staging cannot receive Twilio traffic); the signature on the production URL; the Twilio Studio Flow forward (Brett's step); photo download from real Twilio media URLs and the Drive copy against the live Drive; the page on the S23; the page against real staging data.
- **Needs a human (Brett):** (1) merge; (2) Twilio Studio Flow: add one "Make HTTP Request" widget that POSTs the incoming message to `https://maintenance-hub.brett-2f8.workers.dev/sms-inbound` (keep every existing step); send one test text; (3) set Config `sms_intake_enabled` = TRUE; (4) after a week of real drafts decide `sms_intake_ack_enabled`; optionally set Config `emergency_phone` (used in the acknowledgement only); (5) look at intake.html on the S23.
- Branch policy checklist: PR base is `main` (check with get_pull_request); head cut from main tip e2654e9; staging twin (test-only, not the path to main) listed in the PR if one was merged.

## Pre-build gate
Shapes: `record` `list` `ui` `endpoint` `external` `write` `message`. Nobody was available to ask (scheduled run), so every item took its default or the safer option; the brief's four QUESTIONS took their recommended defaults (listed in the PR).

Items that are N (known gaps):
- B2 Correct after it was sent: N. Not applicable to a draft; a created WO is corrected in the normal WO screens.
- B3 Move between parents: partly. "Link to a tenant" moves a parked text to a tenant; a created WO is never re-pointed from here.
- B4 Reorder by hand: N. Oldest waiting first; no drag.
- B14 Edit before send: N for the acknowledgement (fixed wording, switch OFF); the alert text to Brett is fixed.
- B15 History: partly. Row keeps Reviewed_By / Reviewed_At / Reason and the created WO number; no separate history tab.
- B16 Bulk: N. One request at a time (dismiss-all is a Phase 2 idea).
- B20 Voice dictation: N. The phone keyboard microphone works in the description box; no voice button.
- B21/B22 Photos: partly. Up to 10 per text, 5 MB each; a missing or failed photo is reported on the row with a Retry; no duplicate-photo detection.
- B26 Spanish: the page is admin-only English. The acknowledgement has a Spanish version (tenant `Language` = es). The "English:" translation line from the brief is NOT built (the card says the text is in Spanish and shows the words as sent).
- B30 Did they get it: N. The alert result is stored (`SMS_Status`); no delivery tracking.
- B31 Settings, not constants: partly. Merge minutes and the three switches are Config; the 10-photo and 5 MB limits are constants.
- D9 Staging cannot prove SMS or Twilio traffic: Brett's live test text is the real test.
- Possible_Dup_Of (the #63 similarity check): column added, never filled (queue #63 has not shipped); the page shows "Add to WO-x" for any open WO on the same unit instead.
- Phase 2 (reply from the page, digest line, reminder job) and Phase 3 (generic email): not built.

Defaults taken: Studio Flow is kept and one forwarding step is added (Brett's click); acknowledgement OFF; unknown numbers parked with no text to Brett (switch `sms_intake_unknown_text_brett`), "two people on one number" rows do text Brett; confirm behaves like a portal request (tenant "received" text; owner text only by the owner's own settings) with the "who will be told" readout and "Create quietly" (quiet makes a Type manual WO with Source "Tenant SMS" and no tenant text; no owner text because the owner "received" text is only for Type tenant).

Companion actions included: undo (Dismiss -> Restore; nothing deleted); duplicates (MessageSid dedupe, merge window, double-tap claim "Creating" so a second tap returns the first WO); warn-don't-block (a unit with tenant requests switched off still makes a draft, with the reason shown); empty / loading / error states with Retry; phone first (412px, 44px targets, 16px inputs); search and tabs; C1 no text for Hub failures (failures go to the ledger, one text to Brett only for a tenant text that could not be saved); C2 no cron; C3 silent-failure line in the PR; C4 write read back before the WO is marked Created and before any ack; C5 fail-closed on a failed row write (Error row + ledger, empty answer to Twilio); C7 photos only through the admin proxy, no full phone number in any row or log; C9 GATED; C10 one sender (`smsGatedSend` / `intakeSmsAdmin`), no direct reply; C11 blank switch = old behaviour; C12 no backfill; C13 Brett's manual steps listed above; C15 about one alert text per new draft, no AI call; C17 ensureColumns by header name; D1 one inbound text = Vendors + Tenants + Intake_Queue reads plus one append and one read-back; D3 at most 10 photos per request; D4 5 MB cap per photo, one photo in memory at a time; D5 one gated sender; D13 no new public URL (`/sms-inbound` was already public); D14 N/A.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261128-queue-109]** Tenant text -> draft work order. Regression rules:
1. **`sms_intake_enabled` blank means exactly the old behaviour** for every sender (vendor replies, unknown numbers get "could not find your vendor record"). Never default it on.
2. **A vendor saying YES/NO never reaches the tenant code.** The branch order in `handleInboundSMS` is: log -> (not a vendor YES/NO) -> intake switch -> `smsIntakeRoute`; a vendor free-text reply still falls through to the relay.
3. **One sender only:** the tenant acknowledgement goes through `smsGatedSend`, the alert to Brett through `intakeSmsAdmin`; never a direct webhook reply for a tenant. `twilioResponse` is only for vendors.
4. **Nothing is guessed:** two people on a number, a tenant who is also a vendor, an unknown number, a moved-out tenant are all Parked. Trade is a keyword guess, blank when unsure, and is only a pre-selection Brett can change.
5. **A WO is only marked Created after it is read back with Source "Tenant SMS"** and the row claim ("Creating") stops a double tap. A failed photo copy never undoes the WO.
6. **`/sms-intake*` stays admin only:** in no ROLE_SCOPES list, not in PUBLIC_PATHS, not in a narrow-token list. The photo proxy only serves photos listed on a Tenant SMS row.
7. **No full tenant phone number** in Intake_Queue, SMS_Logs, the failure ledger or telemetry (last 4 only).
8. **`Intake_Queue` is shared with the Buildium intake:** Tenant SMS rows use Source "Tenant SMS" and Status Draft / Parked / Dismissed / Added / Creating beside Created / Error; Buildium dedupe (Ref_Key / Message_ID with Created or Parked) is unchanged. `/intake-queue` omits Media_JSON.
9. Do not add "reply to this text" to any tenant template until Brett says the intake is live (Sep 16 decision).
Tests: `test/sms-intake.test.mjs`, `test/sms-intake-ui.test.mjs`.
