# "open WO" on Who To Pay clears old filters first — Dec 28 2026 — PR into main, head `fix/open-wo-link-filters` (cut from main tip 50c0e0e), merged: no

## CURRENT
**Status: built and unit-tested (the real page functions run against stale filters; the same test fails on the old page).** Not opened in a live browser.
Brett (Dec 28 2026): the link kept the Work Orders page's last filters, so an invoiced job was searched for under "open" and the wrong property or vendor.
`goToWorkOrder` now calls `clearWOFilters`, sets the status to All (Voided for a voided job) and searches the number. Hub page only; nothing on the Worker.
The Who To Pay redesign (timeline, property / unit / owner, reminders) is separate; plan `claude/who-to-pay-timeline-context-pack-dec28.md` in the project.

## Pre-build gate
Shapes: `ui`. One admin link, no new control, no write. C9 SAFE. C3 nothing new can fail. C6 admin page only.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261228-open-wo-link-filters]** Regression rule: any link that jumps to a filtered list resets that list's filters before it searches.
Tests: `test/open-wo-link-filters.test.mjs`.
