# html-qb-email-backfill - qb-email-backfill.html lines 171-382
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

worker  L171-171  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+361)
token  L172-172  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, ai-eval-checks (+137)
post  L177-188  function async  calls: worker, token  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+24)
esc  L190-190  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
preview  L192-208  function async  calls: post, renderToSet, renderAlready, renderSkipped, renderAllCustomers  tests: appointment-shift, ar-paylink-failures, asset-seed-delivery, bill-number (+57)
renderToSet  L210-238  function  calls: updateSel, esc
renderSkipped  L240-249  function  calls: esc
toggleAll  L251-255  function  calls: updateSel
selectedIds  L256-256  function
updateSel  L257-261  function  calls: selectedIds
applyIds  L266-293  function async  calls: post, esc
apply  L295-301  function async  calls: selectedIds, applyIds  tests: appointment-shift, approval-stage, asset-seed-delivery, bulk-import-csv-parse (+33)
renderAlready  L304-327  function  calls: esc, updateForceSel
forceIds  L328-328  function
updateForceSel  L329-333  function  calls: forceIds
forceApply  L334-340  function async  calls: forceIds, applyIds
renderAllCustomers  L343-349  function  calls: applyAllFilter
applyAllFilter  L350-367  function  calls: esc, updateGroundSel
groundIds  L368-368  function
updateGroundSel  L369-373  function  calls: groundIds
groundApply  L374-382  function async  calls: groundIds, applyIds
