# Invoice drafts: save now, finish on another device — 2026-12-28 — branch `feat/invoice-drafts`, PR to main (GATED, Brett merges), merged: no
## CURRENT
Brett (Dec 28): he typed a bill on the desktop, tapped Save, and lost it because the job was not Complete and had no after photo. "We should be able to save it as a draft to come back to it later. Where it would be not marked as invoiced, it would not change the status."
- **Save draft** on all four invoice screens: the Hub bill form, the Hub panel for v2 vendors, the vendor portal's invoice window and its 4-step invoice. Tapping Save / Submit / Send with something missing saves the draft too and still lists what is needed.
- A draft bills nothing, changes no status, links no hours, texts nobody. Every existing requirement still applies when the invoice is sent.
- Works across devices. The job shows it: "Unfinished bill for ..." with Continue / Delete draft in the Hub, a "draft bill" badge on the Hub card, "Invoice draft, not sent" on the vendor's card.
- Vendors can write a draft before the job is Complete or the checklist is done ("Write a draft for now"). Sending is still blocked.
- Stored in a NEW tab `Bill_Drafts` (never in Vendor_Bills, so nothing that prices, pays or counts bills can see a draft) plus the marker column `Work_Orders.Bill_Drafts`, so a screen reads the tab only when a draft exists.
- What Brett types for another vendor is his own draft and that vendor never sees it. On Brett's own jobs (In_House vendor) the Hub and the vendor portal share one draft.
- Two devices: an older screen cannot overwrite a newer draft without asking. Hours in a draft that were billed since are dropped with a red warning.
Verified: `test/invoice-drafts.test.mjs` (33, real Worker + fake Sheets) and a browser run of the real pages against it (desktop to phone, Spanish portal, v2 invoice, connection down).
Staging (twins #847 and #849, TEST work orders 1217 and 1225): saved, read back whole, an older screen refused, no bill made, status unchanged, delete clears it. Main vendor portal session not run on staging (no vendor sign-in there); covered by the fake-Sheets test.
Overlap: PR #842 also edits the Hub bill area; see the PR body for the merge check.
## Pre-build gate
Shapes: `record ui endpoint write role`. B5 undo: Delete draft. B26 Spanish: yes, not checked by a native speaker. B27 where else: all four invoice screens; NOT the no-work-order invoice ("Bill for work that has no work order"). C4 verified writes: row and marker are read back. C6: owners and tenants never see drafts or the marker. C17: a new tab, `ensureColumns` for the marker.
Items that are N: no reminder about old drafts; drafts do not expire.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261228-invoice-drafts]** Regression rules: (1) a draft is never a Vendor_Bills row; (2) saving one changes no status and sends nothing; (3) "saved" is only said after the row and the marker read back; (4) an unreadable draft is an error, never "no draft"; (5) the Hub's draft for a vendor never reaches that vendor; (6) a sent invoice retires only its own side's draft.
