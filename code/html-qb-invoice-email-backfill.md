# html-qb-invoice-email-backfill - qb-invoice-email-backfill.html lines 151-277
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

worker  L151-151  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+311)
token  L152-152  function  tests: activity-log, admin-share-attachments-smoke, after-photo-skip, appointment-shift (+105)
post  L155-166  function async  calls: worker, token  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+18)
esc  L167-167  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
money  L168-168  function  tests: admin-share-attachments-smoke, attachments-scope, bg-upload-server, billing-log-not-notes (+53)
preview  L170-185  function async  calls: post, renderToSet, renderSkipped, renderAlready  tests: appointment-shift, bill-number, bill-to-note, bulk-import-csv-parse (+49)
renderToSet  L187-217  function  calls: updateSel, esc, money
renderSkipped  L219-228  function  calls: esc
renderAlready  L230-239  function  calls: esc
toggleAll  L241-245  function  calls: updateSel
selectedIds  L246-246  function
updateSel  L247-251  function  calls: selectedIds
apply  L253-277  function async  calls: selectedIds, post, esc  tests: appointment-shift, approval-stage, bulk-import-csv-parse, demo-test-send (+27)
