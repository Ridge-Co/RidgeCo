# html-qb-email-backfill - qb-email-backfill.html lines 171-382
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

worker  L171-171  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+311)
token  L172-172  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, appointment-shift (+105)
post  L177-188  function async  calls: worker, token  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+18)
esc  L190-190  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
preview  L192-208  function async  calls: post, renderToSet, renderAlready, renderSkipped, renderAllCustomers  tests: appointment-shift, bill-number, bill-to-note, bulk-import-csv-parse (+49)
renderToSet  L210-238  function  calls: updateSel, esc
renderSkipped  L240-249  function  calls: esc
toggleAll  L251-255  function  calls: updateSel
selectedIds  L256-256  function
updateSel  L257-261  function  calls: selectedIds
applyIds  L266-293  function async  calls: post, esc
apply  L295-301  function async  calls: selectedIds, applyIds  tests: appointment-shift, approval-stage, bulk-import-csv-parse, demo-test-send (+27)
renderAlready  L304-327  function  calls: esc, updateForceSel
forceIds  L328-328  function
updateForceSel  L329-333  function  calls: forceIds
forceApply  L334-340  function async  calls: forceIds, applyIds
renderAllCustomers  L343-349  function  calls: applyAllFilter
applyAllFilter  L350-367  function  calls: esc, updateGroundSel
groundIds  L368-368  function
updateGroundSel  L369-373  function  calls: groundIds
groundApply  L374-382  function async  calls: groundIds, applyIds
