# GOOGLE_SA_KEY accepts the whole key file - Dec 16 2026 - PR #759 into main, head `fix/sa-key-whole-file-dec16` (cut from main tip 82203ff), merged: no

## CURRENT
**Status: built and tested locally; PR open; GATED (Google sign-in path), Brett merges.**
Why: Decision Inbox D-49 (Brett said yes Dec 16). Staging and production sign in to Google Sheets as the SAME service account, so a staging
check uses up production's per-account read quota (ledger F-1792537353924-mans, Dec 15 22:17-23:01Z, was the vendor invoice v2 staging check).
Fix is a new service account for `maintenance-hub-staging` only. Blocker found: `GOOGLE_SA_KEY` only accepted a bare PEM, but Google downloads a
JSON key file whose private key has its line breaks written as `\n`, which failed with a bare atob error. `saKeyPem()` (called by
`importPrivateKey`) now accepts the whole key file or a key with `\n` written out; a plain PEM (production today) is returned unchanged.
After merge (and the staging sync), Brett creates the account, shares the STAGING Sheet with it, and pastes the key file as `GOOGLE_SA_KEY`
plus the new email as `GOOGLE_SA_EMAIL` on `maintenance-hub-staging` only. Verify: staging `/sheets-identities` shows the new email.
**Tests:** `test/sa-key-whole-file.test.mjs` (6; real `saKeyPem` + `importPrivateKey`; fails on old code).

## Pre-build gate
Shapes: `external` (Google sign-in), `job`. GATED: secrets/sign-in path, so Brett merges (R-2 does not cover it).
- Production behavior unchanged for the PEM it uses today (test 1). A bad paste fails with a plain message instead of an atob error.
- N: reading `client_email` from the key file (GOOGLE_SA_EMAIL is still set separately; kept the change minimal).
Companion actions included: Decision Inbox D-49 updated with the steps.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261216-sa-key-whole-file]** `GOOGLE_SA_KEY` accepts a plain PEM, the whole Google key file, or a PEM with `\n` written out (`saKeyPem`).
A plain PEM must stay byte-for-byte unchanged. Tests: `test/sa-key-whole-file.test.mjs`.
