# QUEUE #394: the contacts-sync token never receives login PINs (GATED, Brett merges)

## CURRENT
**Status: built and tested offline, waiting for Brett's merge. GATED (personal data on an auth token path), so no session merges it.**

- PR -> `main` (number is in the PR itself). Head `fix/queue-394-contacts-sync-pin-scrub`, cut from main tip b4b8ecd8.
- Security sweep Q4 2026, finding S-5. Nightly runner, Dec 27 2026.
- Not verified on staging (no staging contacts-sync secret exists; this run created none).

**What changed:** `scrubResponseForProdReadToken` (name kept, `fetch` calls it by name) now also scrubs the response of a GET made with `CONTACTS_SYNC_TOKEN`: every `PIN` field and the named Config secrets become `(hidden)`, blank stays blank, nothing else changes. Admin, session, staging-test and POST callers are untouched. With `CONTACTS_SYNC_TOKEN` unset nothing changes.

**Targets:** `worker.js` `scrubResponseForProdReadToken` and the comment above `scrubSecretsDeep`. **Tests:** 10 new cases in `test/config-redaction.test.mjs`; every existing case kept.

## Pre-build gate
Shapes: `endpoint` `role` (no record, list, message, money, job, doc or photo).
Items that are N (known gaps):
- B15 History and reason: N. A response filter; nothing is stored.
- B31 Settings, not constants: n/a. No number.
Defaults taken: Q1 the Google Contacts sync does not copy PINs into contacts (the augment write only ever fills a blank Email; FEATURE_LOG line 1095). The sync script itself lives outside this repo and could not be read from the cloud run, so this is the brief's default, not a check. If the sync does copy PINs into contacts, those contacts would now get "(hidden)" in that field; the sync's next run is where it would show. Q2 scrub, not an allow-list of contact fields (an allow-list could break the sync silently).
Companion actions included: C3 nothing here fails silently (an unreadable response to either narrow token still returns the 500 "response redaction failed" and is tested); C7 login PINs stay off a narrow read token; C9 GATED; C11 inert unless the secret is set; C13 Brett's step below.
Not included: queue #399 (constant-time token compare) is a separate row; this build uses `===` like the code around it.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261227-q394]** Narrow read tokens (the production read-only token and the contacts-sync token) never receive login PINs or named Config secrets. Regression rules:
1. **`scrubResponseForProdReadToken` runs for a GET made with `HUB_PROD_RO_TOKEN` or `CONTACTS_SYNC_TOKEN`**, never for `WORKER_SECRET`, a session, the staging test token or any non-GET. Do not rename it; `fetch` and `test/config-redaction.test.mjs` call it by name.
2. **A new narrow read token that can reach `/tenants`, `/owners`, `/vendors` or `/owner-users` must be added to that same condition** and get a test case.
3. **The contacts sync must not need PINs.** If a future sync field needs one, that is a decision for Brett, not a reason to drop the scrub.
Tests: `test/config-redaction.test.mjs`.
