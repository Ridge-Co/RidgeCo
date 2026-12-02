# Return a pushed Scope Proposal to its Work Order (re-cut of #176) — 2026-12-02 — PR into main, head `recut/scope-return-to-wo-dec2` (cut from main tip 8e1594e5), merged: no

## CURRENT
**Status: built and tested offline, open PR into `main`, NOT merged (Brett merges). Not verified on staging. No text was sent and nothing was written to production.**

- Re-cut of PR #176 (`feat/scope-return-to-wo`, about 1,400+ commits behind main). Supersedes #176. PR number is on the PR itself (base `main`, check with `get_pull_request`).
- What it does: `POST /scope/return-to-wo` (admin only) sends an UNSIGNED, UNBILLED Scope Proposal back to its Work Order. The scope is archived (Status `returned-to-wo`, Active FALSE, kept for history), the estimate goes back to Pending (or Needs Info on the latest when "also text the vendor" is ticked), the WO goes back to Approval_Stage `Estimated` and is unlinked from the scope. The WO's status and vendor never change. Preview first (`apply:false` lists what changes or why it is refused), then apply. Writes are re-read and verified; any failure rolls the earlier writes back. A vendor text failure never undoes the return and is reported and logged.
- UI: "Return to work order" button in the Hub estimate panel (index.html, next to "Open Scope #N") and in the scope-creator.html header, each with a preview and an unchecked "Also text the vendor asking for more info" box. scope-creator shows the new status pill "Returned to WO".
- Hardening carried over: `woPushToScope` treats a link to an archived scope as unlinked (a fresh scope is made, no duplicated lines); `approveEstimate` answers 409 for an estimate already Converted into a proposal.
- Changed versus the original on re-apply: `BUILD_VERSION` NOT bumped (frozen); no edit to CURRENT.md / FEATURE_LOG.md (this note replaces them); `scopeParseItems` now takes `env`; the index.html estimate panel keeps main's newer "Approved or Converted shows the vendor deposit panel" layout (no Approve / Needs info / Decline buttons for Converted) and adds the "Sent to Scope Proposal #N" hint plus the Return button inside the push block; `hubTestWriteAllowed` case added beside main's other scope cases (staging only touches TEST- records).
- Tests: `test/scope-return-to-wo.test.mjs` (151 checks). Not verified: staging, a real Google Sheet run, real SMS, UI screenshots by eye.
- Branch policy checklist: head `recut/scope-return-to-wo-dec2` cut from main tip 8e1594e5; no staging twin PR was opened (staging untouched); not merged; BUILD_VERSION untouched; no temp or nudge commits.

## FEATURE_LOG
**[FL-20261202-scope-return-to-wo]** Returning a proposal to its WO is admin-only and preview-first; refused (409, plain English) once the proposal is signed, billed, approved (Pre-approved/Approved), has milestones, has no WO link, or was already returned. The scope is archived never deleted. Regression rules: a Converted estimate can not be re-approved (409); a push to a WO whose Scope_ID points at an archived scope creates a fresh scope instead of appending. Test: `test/scope-return-to-wo.test.mjs`.

## Pre-build gate
Shapes: `record` `money` `message` `ui` `endpoint` `write` `role` `external`.
Brett decided the open design questions on the original PR (Oct 5 2026); this re-cut changes none of them. Defaults taken from the gate file for the rest.
- B1 edit after create: n/a, nothing new is created; the estimate is edited on the WO afterwards with the existing Edit / Revise.
- B2 correct after sent or signed: N by design. A signed or billed proposal is refused, not returned (money already committed). Known gap: use the existing billing-only correction.
- B3 move between parents: n/a. The estimate moves back to its own WO, IDs unchanged.
- B5 undo: N. The scope is archived (restorable by hand in the sheet), the next "send to proposal" makes a fresh one. Texts cannot be unsent. No Hub undo button (known gap).
- B6 reopen: n/a.
- B7 dependents: listed: estimate rows, WO stage and link, scope row, proposal link (stops working, Link_Rev bumped; warning shown if it was already emailed), vendor text. Owner is NOT notified of the cancelled proposal (default: Brett only). Known gap.
- B9 who hears about it: Y vendor, optional, unchecked by default, through the same gated template as Needs more info. Tenants and owners: no.
- B10 quiet mode: Y. Default path texts nobody.
- B11 message words: n/a, reuses the existing `vendor_estimate_needs_info` template.
- B12 timing: Y, quiet hours handled by the existing sender; "held until morning" is shown as held, not failed.
- B13 hold visibility: Y after the fact (result says sent / held / not sent and why). Before send: N, no gate preview on this screen (known gap).
- B14 edit before send: N, fixed template text (known gap).
- B15 history and reason: Y, scope Notes, WO Notes, WO audit rows (Scope_ID, Approval_Stage), telemetry. A typed reason field: N.
- B16 bulk: N, one at a time.
- B17 duplicates: Y, double-tap blocked in the UI; a second call returns 409 already returned.
- B18 warn don't block: hard refusal only for signed, billed, approved, milestones, no WO link, already returned (protects money).
- B19 preview: Y (apply:false).
- B20 voice: n/a, no free text box.
- C items (standing parameters): no cron (none added); nothing fails silently (every write checked, re-read and rolled back; telemetry failures returned as warnings); no money in portals (admin only, not in ROLE_SCOPES, no portal field touched); BUILD_VERSION frozen; tap targets 44px.
Companion actions included: archive instead of delete, estimate back to Pending, WO stage reset, link stop, audit rows, telemetry, staging TEST- guard, stale-link guard on push, Converted-approve guard.

## Late requests
None yet (first delivery of the re-cut).
