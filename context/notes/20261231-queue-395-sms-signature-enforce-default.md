# Queue #395: incoming-text signature check refuses by default (Dec 31 2026), head `queue-395-sms-sig-enforce`, merged: no

## CURRENT
`/sms-inbound` now refuses (HTTP 403) any text that fails the Twilio signature check unless Config `SMS_INBOUND_SIGNATURE_MODE` is exactly `log` (any case, trimmed). A missing, blank or misspelled switch enforces. An unreadable switch is still a 503 and nothing changes. `/health` gains `twilio.auth_token_set` (presence only) and `twilio.inbound_signature_mode` ('enforce' | 'log').
Evidence from the brief (Dec 30): production Config has no such key, 0 of 3,236 SMS_Logs rows came through this route, 0 ledger rows since Nov 16, so no real vendor reply can be lost.
Tests: test/sms-inbound-signature.test.mjs 77 checks (section 2 now pins the enforce default, 2b the log escape hatch, section 6 the switch values, 6b the /health fields); sms-intake, config-cache and message-queue-page pass unchanged. Mutation checks: old default back = failures; health field removed = failures.
Not verified: a real Twilio request, staging, whether `TWILIO_AUTH` is set in production (the new /health field answers that after deploy).
Regression watch: wiring the Twilio number's inbound webhook or a Studio HTTP step to /sms-inbound with enforcement on refuses unsigned requests; the ledger rows say so at once; escape hatch is Config `log`.

## Pre-build gate
Shapes: `auth` `public-route` (one check flipped from log to refuse; no screen, no new message, no money, no job).
Items that are N or partly (known gaps):
- B26 Spanish, B27 other places to look: n/a. Twilio gets a plain 403; no vendor-facing text added.
- B31 Settings, not constants: partly. The switch stays a Config key (no new key); the default moved in code on purpose so a typo fails safe.
- D10 Scheduled job: n/a. D11 Secret: n/a, no new secret (`TWILIO_AUTH` is read as before; /health shows presence only).
Defaults taken (brief QUESTIONS): Q1 flip the default in code (Config `log` stays as the escape hatch); Q2 keep the P1 row when `TWILIO_AUTH` is missing; Q3 report `inbound_signature_mode` on /health (presence and mode only).
Companion actions included: undo (set Config `SMS_INBOUND_SIGNATURE_MODE` = `log`, takes effect within 60 s, or revert); C2 no cron; C3 silent failure (every refusal leaves a rate-limited ledger row; unreadable switch = 503 + P1); C9 GATED (auth gate); C12 no backfill; C17 no new column, no ensureTab.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261231-sms-inbound-enforce-default]** Enforcing is the default; only the exact word `log` (any case, trimmed) turns the incoming-text signature check to log-only; a missing, blank or misspelled switch enforces; an unreadable switch never lets a failed request through (503). Supersedes rule 4 of FL-20261116-sms-inbound-signature. Tests: test/sms-inbound-signature.test.mjs.
