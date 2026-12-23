# Queue #225 push first, Phase 1 of 3 (Brett's own messages) — Dec 19 2026 — PR into main (number in the PR header), head `feat/queue-225-push-first` (cut from main tip 8b3e345), merged: no

## CURRENT
**Status: built and unit-tested, waiting for Brett's merge. GATED (texting path, one new column on Message_Queue). No session merges it. Ships switched OFF.**

- PR -> `main`, head `feat/queue-225-push-first`, cut from main tip 8b3e345 (queue run of Dec 19 2026). No staging twin was opened (see NOT verified).
- What it does: with Config `push_first_enabled` = TRUE, a text to Brett himself (recipient type `admin`) first tries a free web push to his switched-on devices. At least one device got it: no text, queue row `Status sent`, `Channel push`, `Delivered_To push (1 device)`. No device, a refused push or an error: the text goes exactly as today, once, and the row says why (`Channel sms` plus the reason in Gate_Snapshot). A push error is also filed as a P2 `push_first_error` failure.
- Order is fixed: every existing gate (switches, opt-out, duplicates, quiet hours, holds) runs first, then push, then text. A held message is held, not pushed.
- Never by push: test mode or a redirect, PIN / login / access-code message types, and any body that mentions a code, PIN, passcode or lockbox.
- Message Queue page: a SENT row gets a line "Push (free)", "Text", "Push not delivered, sent by text", or "channel unknown" for a value it does not know.
- Tests: `test/push-first.test.mjs` (31 checks, runs the REAL `smsGatedSend` and `pushFirstDecide`).
- **Phase 1 of 3.** NOT built: Phase 2 (vendors, tenants, owners via `push_first_types`), Phase 3 (tap acknowledgement and text after a wait), and the extra line on `GET /sms/gate-preview` ("Will go as a push notification (free)"). Config keys `push_first_types` is not read yet.
- NOT verified: real push to a real phone and a real text (staging cannot prove either); the Message Queue page in a browser against real rows. Brett runs the first live use on his own phone with the switch on.
- Brief was dated Nov 14 (over 30 days). Re-checked against live code: `pushNotify`, `smsGatedSend` and the `Push_Subscriptions` tab are as the brief says; `smsGatedSend` has grown (Silent work orders, property toggles, D-16 guards) but the insertion point (after the quiet-hours hold, before the Twilio call) is unchanged in meaning.

## Pre-build gate
Shapes: `message` `write` `ui` `external` (web push is an outside service). Nobody was available to ask (scheduled run), so every item took its default or the safer option.

Items that are N or partly (known gaps):
- B9 Who hears about it: partly. Phase 1 is Brett's own messages only; the notify matrix for vendors, tenants and owners is Phase 2.
- B12 Message timing: N for push. A push goes at the same moment the text would; quiet hours still hold it (the hold runs first).
- B13 Will it actually send? (hold visibility): partly. The Message Queue row shows the channel after sending; the `/sms/gate-preview` line "Will go as a push notification (free)" is NOT built (left for Phase 2).
- B15 History: partly. The row's Gate_Snapshot keeps the reason; no separate log.
- B26 Spanish: N/A in Phase 1 (admin only, no vendor-facing string added).
- B27 Where else will he look: N. Only the Message Queue page shows the channel.
- B30 Did they get it and use it?: N. A push that reaches a device counts as delivered; "did he tap it" is Phase 3.
- B31 Settings, not constants: partly. `push_first_enabled` and `push_first_recipients` are Config; the never-push type list and code words are constants.
- D9 Staging cannot prove SMS or real push: yes, so a real live check by Brett is listed above.
- D10, D11, D12: N/A (no scheduler job, no secret, no outside system beyond the push services already in `pushNotify`).

Defaults taken (brief QUESTIONS): Q1 Phase 1 = only Brett's own alerts and digest; never PINs, access codes or urgent same-day messages. Q2 text after 2 hours if untapped: Phase 3, not built. Q3 build #265 before Phase 2: yes (recommended), not part of this PR.

Companion actions included: switch OFF is byte-for-byte today's behaviour (no Channel written, `pushNotify` never called); fail-closed on test mode / redirect; C3 push errors reported P2 (`push_first_error`), never swallowed; C4/D6 the queue row is already "sending" before the push attempt and the final save is checked (`warning` returned if it fails); C5 a push error falls back to the text (fail-open on purpose: a lost message costs more than a text); C9 GATED (texting path); C11 blank Config = off; C12 old rows blank Channel = text; C15 saves one text per push; C17 `Channel` added through `MSG_QUEUE_COLS` and `ensureColumns` only; C2 no cron.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261219-queue-225-push-first]** Push first, Phase 1. `pushFirstDecide(cfg, opts, ctx)` (pure) decides; `smsGatedSend` tries `pushNotify` between the quiet-hours hold and the Twilio call only when Config `push_first_enabled` is TRUE and the recipient is `admin`. Regression rules:
1. **With the switch OFF nothing changes**: `pushFirstDecide` and `pushNotify` are not called and no `Channel` is written. Keep the call inside the `push_first_enabled` check (older test harnesses inject only the names smsGatedSend used before).
2. **Push sits AFTER every gate and AFTER the quiet-hours hold**, never before. A held or blocked message is never pushed.
3. **Never two, never zero**: push delivered (sent >= 1) returns without calling Twilio; anything else falls through to exactly one text. The row is already `sending` before the attempt (D6).
4. **Test mode, redirects, PIN/login/access-code types and any code/PIN wording always go by text** (`PUSH_FIRST_NEVER_TYPES`, `PUSH_FIRST_CODE_WORDS`).
5. **`Channel` blank means a text.** Message Queue shows "channel unknown" for any other value, never blank.
Tests: `test/push-first.test.mjs`.
