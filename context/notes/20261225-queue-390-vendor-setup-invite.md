# QUEUE #390 — public vendor-setup routes need a one-time invite — Dec 25 2026 — GATED, Brett merges

## CURRENT
**Status: built and unit-tested, waiting for Brett's merge. GATED (login/access change on a public door, Vendors personal data, new tab `Vendor_Invites`).**

- Branch `fix/queue-390-vendor-setup-invite-v2`, fresh from main b4b8ecd. It carries over the worker.js work from the Dec 22 partial build (branch `fix/queue-390-vendor-setup-invite`, which could not get its test file past the GH Broker scan) and adds the pages, the test and this note.
- `POST /vendor-setup/submit` and `POST /vendor-setup/contact-extract` stay in PUBLIC_PATHS but now check an invite token (`t`) first. No valid invite = 403 with an English + Spanish message; no row written, no AI call.
- Submit claims the invite ("processing") before writing the Vendors row, then marks it used; a failed save gives the invite back and logs a P1 softFail.
- Contact-extract counts uses on the invite (cap 5, then 429) and refuses over 6 MB (413) before any AI call.
- New admin routes (not public): `POST /vendor-setup/invite/create` {name?, phone?, note?, days? default 14, max 60} and `POST /vendor-setup/invite/revoke` {id}.
- New brand-new tab `Vendor_Invites` (ensureTab on an isolated new tab only).
- vendor-setup.html sends `?t=` on public calls only, shows a bilingual message with no link or a bad link. index.html Vendors page: "Copy a setup link for a new vendor" button.
- Logged-in Hub path (`/vendor/add`, `/contact-card/extract`) untouched.
- Phase 2 (not built, separate row if wanted): hide pending_review vendors server-side from every non-admin Vendors reader; per-IP rate limit.

## Pre-build gate
Shapes: `endpoint` `write` `record` `ui` `external`. Nobody to ask (scheduled run); every item took its default.

Items that are N (known gaps):
- B4/B27 Where else will he look: N. The link button is on the Vendors page only; no list of past invites in the Hub (Vendor_Invites is visible in the Sheet).
- B15 History: partly. Each invite row keeps created, used date and vendor id; no Stage_Log.
- B20 Voice: N. Button only.
- B31 Settings, not constants: N. 14-day lifetime default, 5 reads per invite and the 6 MB cap are constants.
- Revoke has a route but no button yet (revoke by id; the Hub UI for it is left for a later row).
- Hiding pending_review vendors from other readers of the Vendors tab: N, Phase 2 (brief Q4 default).

Defaults taken from the brief: old shared links stop working (Q1 YES); 14 days, single use (Q2); English + Spanish messages (Q3); no server-side hiding yet (Q4).

Companion actions included: bilingual refusal wording; size caps with ooClean; invite claimed before the write so two taps cannot make two vendors; give-back on a failed save; softFail P1 on every failed sheet read or write in the path; C2 no cron; C3 silent-failure lines; C4 verified writes (updateRowVerified); C9 GATED; C17 ensureTab only for the new isolated tab, ensureColumns for Vendors.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261225-queue-390]** Vendor setup invites. Regression rules:
1. The two vendor-setup public paths stay in PUBLIC_PATHS and verify the invite themselves (like owner-onboard); `/vendor-setup/invite/*` must never be added to PUBLIC_PATHS.
2. An AI call or a Vendors row never happens before `vendorInviteGate` answers a pending invite.
3. A sheet failure while checking an invite refuses the request (503) and logs a P1; it is never treated as valid.
Tests: `test/vendor-setup-invite.test.mjs`.
