# html-signed-proposals - signed-proposals.html lines 156-658
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L156-160  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+89)
esc  L161-161  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+28)
money  L162-162  function  tests: admin-share-attachments-smoke, ai-eval-checks, attachments-scope, bg-upload-server (+69)
toast  L163-163  function  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+15)
doLogin  L165-169  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
enterApp  L170-170  function  calls: load
materialsHtml  L180-199  function  calls: money
load  L200-332  function  calls: api, esc, money, msStatusHtml, materialsHtml, openFromLink  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+47)
openFromLink  L336-344  function  calls: toast, toggleMilestone
bookPath  L346-346  function
undoPath  L347-347  function
undoBook  L354-365  function  calls: api, undoPath, toast, closeModal, load
preview  L367-392  function  calls: api, bookPath, esc, money  tests: appointment-shift, ar-paylink-failures, asset-seed-delivery, bill-number (+59)
confirmBook  L394-412  function  calls: api, bookPath, esc, toast, load
closeModal  L413-413  function  tests: cap-036-batch2-ui, wo-checklist-entry
confirmModalAction  L414-414  function  calls: confirmMilestoneBill, confirmAdjust, confirmMsAmount, confirmVendorShare, confirmBook
adjustBill  L424-451  function  calls: toast, api, esc, money
confirmAdjust  L452-466  function  calls: api, money, toast, load, esc
toggleMilestone  L469-476  function
toggleMilestonePendingInfo  L479-494  function  calls: api, toast, load  tests: pending-info
editMilestoneAmount  L498-524  function  calls: toast, api, esc, money  tests: milestone-amount-and-deposit-link
confirmMsAmount  L525-540  function  calls: api, money, esc, toast, load
msStatusHtml  L542-557  function  calls: esc, money
milestonesOnSameInvoice  L558-563  function
resendInvoice  L564-569  function  calls: toast, api, milestonesOnSameInvoice, load
previewVendorShare  L572-590  function  calls: api, esc, money
confirmVendorShare  L591-603  function  calls: api, esc, toast, load
previewMilestoneBill  L604-628  function  calls: api, esc, money
confirmMilestoneBill  L629-658  function  calls: api, esc, toast, load  tests: pending-info
