# html-signed-proposals - signed-proposals.html lines 156-644
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L156-160  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
esc  L161-161  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
money  L162-162  function  tests: admin-share-attachments-smoke, ai-eval-checks, attachments-scope, bg-upload-server (+67)
toast  L163-163  function  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
doLogin  L165-169  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
enterApp  L170-170  function  calls: load
materialsHtml  L180-199  function  calls: money
load  L200-331  function  calls: api, esc, money, msStatusHtml, materialsHtml  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+43)
bookPath  L333-333  function
undoPath  L334-334  function
undoBook  L341-352  function  calls: api, undoPath, toast, closeModal, load
preview  L354-379  function  calls: api, bookPath, esc, money  tests: appointment-shift, ar-paylink-failures, asset-seed-delivery, bill-number (+57)
confirmBook  L381-399  function  calls: api, bookPath, esc, toast, load
closeModal  L400-400  function  tests: cap-036-batch2-ui, wo-checklist-entry
confirmModalAction  L401-401  function  calls: confirmMilestoneBill, confirmAdjust, confirmMsAmount, confirmVendorShare, confirmBook
adjustBill  L411-438  function  calls: toast, api, esc, money
confirmAdjust  L439-453  function  calls: api, money, toast, load, esc
toggleMilestone  L456-463  function
toggleMilestonePendingInfo  L466-481  function  calls: api, toast, load  tests: pending-info
editMilestoneAmount  L485-511  function  calls: toast, api, esc, money  tests: milestone-amount-and-deposit-link
confirmMsAmount  L512-527  function  calls: api, money, esc, toast, load
msStatusHtml  L529-543  function  calls: esc
milestonesOnSameInvoice  L544-549  function
resendInvoice  L550-555  function  calls: toast, api, milestonesOnSameInvoice, load
previewVendorShare  L558-576  function  calls: api, esc, money
confirmVendorShare  L577-589  function  calls: api, esc, toast, load
previewMilestoneBill  L590-614  function  calls: api, esc, money
confirmMilestoneBill  L615-644  function  calls: api, esc, toast, load  tests: pending-info
