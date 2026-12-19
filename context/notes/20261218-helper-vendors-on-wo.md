# Helper vendors on a work order — 2026-12-18 — PR #(see PR) into main, head `feat/helper-vendors-on-wo` (cut from main tip 1d5efb4), merged: no

## CURRENT
GATED (vendor money, vendor bills, a text to a vendor, portal scope). Brett merges. Brief: Continuous Improvement doc
`claude/helper-vendor-on-work-order-brief-dec18.md` (Done 1-17).

What it does: Brett (or any primary vendor) stays `Work_Orders.Vendor_ID`. Brett adds HELPERS from a new Helpers section on the
work order detail. A helper sees the job in their own vendor portal (allow-listed copy, "Helper" chip), logs their own hours,
receipts, photos, ticks checklist items, and sends their own bill, all on the MAIN work order and under their own id. The owner and
tenant are told nothing; the helper gets one text with the portal link. Brett approves the helper's bill in Review Bills (labelled
"Helper on WO-x (primary: name)") and the existing combine-on-send path puts every approved bill on the job into ONE customer invoice
with one QuickBooks bill per vendor.

Data: `Work_Orders.Helper_Vendor_IDs` (current helpers) and `Work_Orders.Helper_Vendor_IDs_Removed` (removed: read-only forever),
both added with `ensureColumns` and read back after every write. Config `helper_vendors_enabled` (blank = ON, FALSE = off) is the
kill switch: off = every route behaves as before, the Hub section hides, rows are kept.

Routes (admin only, in no ROLE_SCOPES list): `GET /wo/helpers?wo_id=`, `POST /wo/helper/add {wo_id, vendor_id}`,
`POST /wo/helper/remove {wo_id, vendor_id}`. The staging test token may use add/remove on TEST- work orders.

Tests: `test/helper-vendors.test.mjs` (197 checks, real worker over fake Sheets / Twilio / QuickBooks). Full suite 640/640 locally.
Updated pins (on purpose, explained in each file): vendor-invoice-v2-hub (openWODetail, renderIRCard hashes), attachments-scope,
fewer-sheets-reads, wo-en-route (harness gets the helper functions), vendor-description-spanish (localize regex), wo-max-price
(woHelpersGet may read Max_Price: admin only).

Staging run (Done #17, staging twin #783, TEST WO-1217: TEST-VENDOR-001 primary, TEST-VENDOR-ES-001 helper), all as expected:
(a) adding the helper queued exactly ONE text, to the helper only, in Spanish (staging texts are off: "Global OFF"; on a Silent job it
is skipped and the Hub now says why); no owner / tenant / primary message in the job history. (b) the helper's portal copy had only
the allow-listed fields: no prices, max price, tenant contact or notes. (c) the helper logged 1.5 h (rate 60 from their vendor record),
added a photo, ticked a checklist item and sent a v2 hourly invoice ($90, submitted) while the job was still Assigned with an open
checklist; the job status did not change. (d) /status and /schedule refused with the helper message (EN + ES). (e) approving bill 29
created Invoice_Review row 5 on WO-1217 for vendor 19. (f) after removal the helper still read the job and their bill (reviewed) and
was refused on a new time entry ("This job is closed for changes...") and on /estimates.

Not verified: a real phone, a native Spanish reader (all new Spanish is glossary style), a real QuickBooks push of a helper bill.
Staging: see the PR body.

Known gaps left for Brett (not built, captured here):
- A helper's own PAYMENT status (QuickBooks paid) is not shown per bill in their portal; the job status / PAID tab are the main
  vendor's. They still get the existing "you were paid" text for their own bill.
- Primary and helper checklist saves are whole-list writes; two people ticking at the same second can overwrite each other's tick
  (same as two tabs today).

## Pre-build gate
Shape tags: new sheet column, portal read/write scope change, Hub panel, vendor text, vendor money / QuickBooks.
Answered by the brief (Brett's Dec 18 decisions) - no extra questions asked. Companion actions included: ensureColumns + read-back,
kill switch, Spanish for every vendor string, money firewall tests extended (helper session in test/helper-vendors.test.mjs),
silent-failure check (every refusal = 4xx + telemetry; failed text = failure ledger + Hub message), staging twin.
Decisions made by the builder (Brett can overrule):
- TWO columns instead of one: `Helper_Vendor_IDs_Removed` remembers removed helpers so their read access never ends.
- Helper bills skip Complete-first, checklist, photo and max-price rules, and NEVER move the job to Complete (that is a status
  change, which can text people).
- v2 helpers bill hourly (+ receipts). A flat-price v2 invoice still needs an approved estimate, which only the primary can send.
- A helper sees the job's photos but never a receipt / bill / invoice FILE unless it is their own receipt picture or invoice file.
- A helper bill being paid in QuickBooks never marks the job Paid and never sets the job's Vendor_Paid_Date (both are the
  primary's); previously the FIRST paid bill on a two-vendor job closed it.
- Remove has no pop-up: it is undone by adding the helper again, and the message says so.
- Locks are judged on the job's current row on every request: removed; voided; QBO_Invoice_Number set; status in
  ADDON_PARENT_BLOCKED (Invoiced, Paid, Cancelled, Closed). Each per-bill approval lock is the existing v2 lock.

Independent review (ridgeco-validate, fresh agent) first said FAIL with 2 criticals, both fixed in this PR and tested:
(1) a v2 helper could send a FLAT invoice priced against the primary's approved estimate (estimate leak + a second payable bill):
helpers now bill hourly only (`helper_hourly_only`); (2) `vendorWriteScopeDenied` checked `wo_id` while the bill handlers read
`WO_ID`, so a body naming two jobs was checked against one and billed to the other (older than this PR, but it defeated the helper
locks): any vendor request naming two different work orders is now refused (`wo_id_conflict`). Also done from the review: both
money firewall tests extended with a helper session; the portal skips the receipt reconcile check for helpers (it compares
against everyone's receipts on the job, so it stays the primary's). Left as-is on purpose: the QuickBooks payment sync rule that a
HELPER bill never closes the job is data-based, not tied to the kill switch.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261218-helper-vendors]** Helper vendors on a work order. Rules: (1) `vendorOwnsWO` still means PRIMARY only; helpers go
through `vendorIsHelperOn` / `vendorWasHelperOn` / `helperWriteLockReason` and `HELPER_WRITE_PATHS`. Never loosen vendorOwnsWO.
(2) A helper's portal copy is built from `HELPER_JOB_FIELDS` (allow-list); add a field there only on purpose. (3) Every refusal
to a helper is 403 + `vendor_write_scope_denied` telemetry, English + Spanish, codes `helper_not_allowed` / `helper_locked` /
`helper_checklist_edit`. (4) Owner, tenant and primary vendor get NO message from any helper action; the helper gets one text
(`vendor_helper_added`). (5) `enrichWO` strips both helper columns from every external view. (6) Billing: every bill keeps its own
`Vendor_ID` through Invoice_Review and the QuickBooks bill (qbGroupOpenRows + qbSendCombinedInvoice already did this; now pinned
by test). (7) Kill switch Config `helper_vendors_enabled`. Tests: `test/helper-vendors.test.mjs`.
