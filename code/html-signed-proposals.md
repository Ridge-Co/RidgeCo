# html-signed-proposals - signed-proposals.html lines 155-575
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L155-159  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+78)
esc  L160-160  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
money  L161-161  function  tests: admin-share-attachments-smoke, ai-eval-checks, attachments-scope, bg-upload-server (+62)
toast  L162-162  function  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
doLogin  L164-168  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
enterApp  L169-169  function  calls: load
materialsHtml  L179-198  function  calls: money
load  L199-328  function  calls: api, esc, money, materialsHtml  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+42)
bookPath  L330-330  function
undoPath  L331-331  function
undoBook  L338-349  function  calls: api, undoPath, toast, closeModal, load
preview  L351-376  function  calls: api, bookPath, esc, money  tests: appointment-shift, asset-seed-delivery, bill-number, bill-to-note (+51)
confirmBook  L378-396  function  calls: api, bookPath, esc, toast, load
closeModal  L397-397  function  tests: cap-036-batch2-ui, wo-checklist-entry
confirmModalAction  L398-398  function  calls: confirmMilestoneBill, confirmAdjust, confirmMsAmount, confirmBook
adjustBill  L408-435  function  calls: toast, api, esc, money
confirmAdjust  L436-450  function  calls: api, money, toast, load, esc
toggleMilestone  L453-460  function
toggleMilestonePendingInfo  L463-478  function  calls: api, toast, load  tests: pending-info
editMilestoneAmount  L482-508  function  calls: toast, api, esc, money  tests: milestone-amount-and-deposit-link
confirmMsAmount  L509-524  function  calls: api, money, esc, toast, load
previewMilestoneBill  L525-547  function  calls: api, esc, money
confirmMilestoneBill  L548-575  function  calls: api, esc, toast, load  tests: pending-info
