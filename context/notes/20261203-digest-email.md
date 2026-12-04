# Digest email (queue #56) — Dec 3 2026 — PR into main, head `feat/digest-email-q56` (cut from main tip e414ac6), merged: no

## CURRENT
**Status: built, unit-tested, waiting for Brett's merge. GATED (it turns on real outbound email from sending code), so no session merges it.**

- The daily digest (7:00 AM) and the Monday Ops Review now send by email through `gmailSendEmail` (the stub `deliverDigestEmail` never sent anything). Email goes to Brett's own inbox only.
- `delivered` is now true only when something really went out. A channel switched on that did not send is a failed job (`deliver_digest_email` / `deliver_digest_sms`) on Needs Attention; the job is not retried that day.
- The digest gained `SELF-TEST` and `NEEDS YOUR ATTENTION` sections (under SYSTEM HEALTH) and ends with the Needs Attention link. An unreadable source prints its own "Could not read ..." line.
- Fixed the wrong `daily_digest` preflight wording; preflight now reports `digest_enabled`, `digest_email_enabled`, `digest_email_to_set`.
- Nothing sends until Brett sets Config `digest_email_to`, `digest_email_enabled` = TRUE, `digest_enabled` = TRUE. `digest_email_enabled` / `digest_email_to` are shared with the weekly review, so they switch email on for both.
- Not verified: a real Gmail send (staging stubs Gmail; first live send is Brett's step), the Sheets reads against live tabs.

## Pre-build gate
Shapes: `message` `job` `endpoint`. Scheduled run, nobody to ask, so every item took its default.

Items that are N or partly (known gaps):
- B14 Edit before send: N. The digest is a machine report to Brett only; `GET /daily-digest` (no `?deliver=1`) previews the exact text.
- B30 Did they get it and use it: partly. A failed send is a failure row; nothing tracks that Brett opened it.
- B31 Settings, not constants: partly. The switches are Config rows; the 36 h self-test limit, top-8 list and 90-character line cap are named constants.
- D9 Staging can't prove Gmail: Gmail is stubbed on staging (`{staged:true}`), so staging shows only the "not sent -> error" path. The first live send is Brett's, with `GET /daily-digest?deliver=1`.
- D10 Scheduled job = two places: no change. `daily_digest` and `review_mon` already have their JOBS rows; no paste needed.

Defaults taken for the brief's two questions: (1) inbox: Brett sets `digest_email_to` to the same address as `admin_email` (or `ridgecomaintenance@gmail.com` if blank); (2) email only, `digest_sms_enabled` stays off.

Companion actions included: honest `delivered` and `wanted` per channel; weekly review `Delivered` column only says yes on a real send; unreadable-source lines; preflight shows the switches; link to Needs Attention in the email; C1 no text for Hub failures (failure row only); C3 every catch returns an error to the caller and files a failure; C9 GATED; C11 switches start OFF/blank, deploy changes nothing; C15 cost 0 SMS, 0 AI, 1 email a day + 1 a week, +2 Sheets reads per digest (D1); C17 no schema change, no new columns, no writes to the ledger or results tab.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261203-digest-email]** Digest email. Regression rules:
1. **`deliverDigestEmail` never reports success without `sent === true` from Gmail.** Staged, demo-blocked, thrown and unconfirmed are all `sent:false` with a reason.
2. **`deliverDigest` returns `wanted` per channel.** A missing `wanted` (old stubs) means nothing was wanted. Switched on but not sent is an error in `schedRunDailyDigest`, with `no_retry` kept so a half-sent digest is never re-sent.
3. **Keep `cfg.digest_enabled` in `deliverDigest` and `cfg.weekly_review_enabled` in `deliverReview`** (`test/deliver-review-gate.test.mjs`).
4. **The failure ledger is read through `failLedgerAll`** (shared by Needs Attention and the digest, one cache). The new sections read system tabs only, never demo or customer rows; never add door codes, PINs or vendor cost to them.
Tests: `test/digest-email.test.mjs` (37 checks).
