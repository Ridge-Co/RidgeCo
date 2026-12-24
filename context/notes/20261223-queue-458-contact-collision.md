# Queue #458 Phase 1: same phone or email in two roles is found and recorded — 2026-12-23 — PR into main, head `feat/queue-458-contact-collision` (cut from main tip ccac61a), merged: no (GATED, Brett merges)

## CURRENT
Phase 1 of 4 items in `context/OWNER_IDENTITY_CONFLICT_BUILD_BRIEF_v1.0.md` (Item 1 only: the cross-role contact collision check). Items 2 (onboarding tenant step), 4 (Record_Conflicts tab and banners) and 3 (QuickBooks customer update) are NOT built; they are the next PRs, in the brief's order 2, 4, 3.
What is built: `contactCollisionsIn` (pure matcher over Owners, Owner_Users, Tenants, Vendors; active and inactive rows; phone compared with `normalizePhone`, email lowercased and trimmed), `contactRoleCollision` (one read of the four tabs), `withContactCollisions` (admin-only wrapper for save responses).
- `ownerOnboardSubmit`: an ACTIVE owner with the same phone still refuses with 409 before the invite is claimed (now one read of four tabs, checks `Phone` and `Billing_Phone`). Every other overlap (tenant, vendor, owner user, inactive owner, same email) does not refuse: it is written onto the invite (`Needs_Review=TRUE`, `Result_Summary.collisions`, and a warning line naming the role, name and ID), which is what the existing "needs your review" text to Brett and the Onboarding screen already show. A tenant typed into the form with the owner's own phone or email is flagged the same way (the Owner 29 case).
- `/tenant/add`, `/tenant/update`, `/owner/update`, `/owner/billing`, `/vendor/add`, `/vendor/update`: a successful save from the Hub gets `collisions: [{role,id,name,field,active}]` in the response and one `Ops_Telemetry` row (`contact_role_collision`, Success FALSE). Never blocks the save. A portal session never gets the list (it names other people). If the check itself fails, the save is returned with `collision_check_failed: true` and a P1 `contactRoleCollision:<route>` failure.
Verified: `node --check worker.js`; new `test/contact-role-collision.test.mjs` (29 checks, sandbox over the real sliced functions; mutation-checked three ways: 409 rule removed, portal-session guard removed, review warning removed, each fails a named check); existing pinned tests unchanged and green (owner-onboarding, auth-session-pin-failure-reports, qb-owner-customer-email, silent-failure-lint, house-style-lint, portal-money-firewall).
Two existing tests pin the exact text of a route line and were updated to the new wrapped line, asserting the same things (the columns are created and the same save function runs): `test/owner-nte.test.mjs` (/owner/update) and `test/vendor-doc-expiry.test.mjs` (/vendor/update). No test that bans a read or guards money, QuickBooks, logins or texts was changed.
NOT verified: staging (no TEST- invite was submitted end to end), real Sheets reads at scale, and the Hub screens do not yet show `collisions` from the admin routes (that is Item 4; until then the admin-route collisions are in Ops_Telemetry and the response only, and onboarding collisions show on the invite review).
Branch policy checklist: PR into main; head `feat/queue-458-contact-collision` cut from main tip ccac61a; no staging twin PR was opened; not merged.

## Pre-build gate
Shapes: `record` `endpoint` `write`. Nobody was available to ask (scheduled run), so every item took its default; open questions in the brief (two PRs, wording) are Item 4 / Item 3 questions and do not apply to this phase.
Items that are N (known gaps):
- Item 2 (onboarding form tenant step, "site contact" path, unit-label count rejection): N. Next PR; the form still forces a tenant, so Owner-29-style invented tenants can still be entered, but are now flagged on the invite.
- Item 4 (Record_Conflicts tab, Hub-home count, banners, Resolve/Ignore, placeholder-overwrite log): N. Next PR. Until then admin-route collisions are not shown on any screen (Ops_Telemetry + response only).
- Item 3 (QuickBooks customer update path): N. GATED, separate PR.
- B27 Where else will he look: N for admin-route collisions (see above).
- Hard block on tenant/vendor overlap: N by design (the brief says warn, never block, on the admin side; and do not refuse an owner whose contact matches a tenant or vendor).
Defaults taken: 409 only for an active owner phone match (as today); inactive owners and email-only matches are recorded, not refused; `Billing_Phone` counts as an owner phone.
Companion actions included: C2 no cron (read on demand); C3 silent-failure line in the PR (a failed collision read stops the onboarding submit before the invite is claimed; on admin routes it returns `collision_check_failed` and a P1); C4 n/a (no new write); C17 n/a (no column added in this phase); portal money firewall untouched (no money field; the collision list is returned to Hub callers only).

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261223-458-contact-collision]** Cross-role contact collision check (queue #458, Phase 1 of 4). Regression rules:
1. **A phone or email that appears in two roles is recorded, never dropped.** `contactRoleCollision` reads Owners, Owner_Users, Tenants and Vendors, active and inactive. Do not narrow it to active rows.
2. **Only an ACTIVE owner with the same phone refuses an onboarding submit (409, invite not burned).** Everything else is a warning on the invite. Do not turn tenant or vendor overlap into a refusal: a vendor can also be a tenant.
3. **The collision list names other people: Hub callers only** (`callerRole` empty). Never return it to a portal session.
4. **A failed collision read is loud:** onboarding stops before the invite is claimed; admin routes return `collision_check_failed` and report P1.
Tests: `test/contact-role-collision.test.mjs`.
