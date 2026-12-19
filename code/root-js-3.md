# root-js-3 - vendor-invoice.js, vendor-job-order.js, wo-status.js
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## vendor-invoice.js
VendorInvoice.q  L248-248  function
VendorInvoice.val  L249-249  function
VendorInvoice.bind  L250-256  function  calls: h
VendorInvoice.contactNumber  L260-263  function
VendorInvoice.messageBrettHtml  L264-268  function  calls: esc, T
VendorInvoice.renderVisits  L271-356  function  calls: call, draw, T, esc, fmtDay, typeLabel, btn, saveVisit, val, fail, say, go  tests: vendor-invoice-v2-portal
VendorInvoice.pendingAll  L361-365  function  calls: report
VendorInvoice.pendingPut  L366-371  function  calls: report
VendorInvoice.redrawReceipts  L373-373  function
VendorInvoice.postReceipt  L374-379  function  calls: call  tests: vendor-invoice-v2-portal
VendorInvoice.finishPending  L381-392  function  calls: report, T
VendorInvoice.savePending  L393-393  function
VendorInvoice.resume  L395-410  function
VendorInvoice.renderReceipts  L411-528  function  calls: call, draw, T, esc, money, btn, val, fail, say, report, go  tests: vendor-invoice-v2-portal
VendorInvoice.renderTruckStock  L531-570  function  calls: draw, esc, T, money, btn, val  tests: vendor-invoice-v2-portal
VendorInvoice.renderBillState  L573-615  function  calls: esc, T, btn, money, call, say, go  tests: vendor-invoice-v2-portal
VendorInvoice.openCreate  L618-936  function  tabs: Materials  calls: T, report, say, load, draw, call, esc, val, btn, fmtDay, typeLabel, money (+1)  tests: vendor-invoice-v2-portal

## vendor-job-order.js
JobOrder.pad  L28-28  function
JobOrder.iso  L29-29  function
JobOrder.addDays  L30-33  function  tests: vendor-job-order
JobOrder.validDate  L34-38  function
JobOrder.reasonLabel  L39-42  function
JobOrder.checkHold  L44-51  function  calls: validDate  tests: vendor-job-order
JobOrder.holdText  L53-58  function  tests: vendor-job-order
JobOrder.missingForBill  L63-72  function  tests: after-photo-skip, vendor-job-order
JobOrder.woById  L77-81  function
JobOrder.isSkipped  L83-83  function  tests: after-photo-skip
JobOrder.isDone  L85-88  function  tests: vendor-job-order
JobOrder.hasBill  L89-89  function
JobOrder.billNeedsComplete  L90-93  function  tests: vendor-job-order
JobOrder.loadAfter  L95-103  function  calls: api
JobOrder.setAfter  L105-105  function  tests: vendor-job-order
JobOrder.needText  L107-114  function  calls: t
JobOrder.needsHtml  L116-128  function  calls: esc, t
JobOrder.billState  L130-145  function
JobOrder.billMissing  L146-146  function  calls: billState  tests: vendor-job-order
JobOrder.refreshBillPanel  L149-157  function  calls: esc, t  tests: vendor-job-order
JobOrder.cardNeeds  L160-170  function  calls: esc, t  tests: vendor-job-order
JobOrder.closeOverlay  L173-173  function
JobOrder.overlay  L174-182  function  tests: vendor-invoice-v2-portal
JobOrder.askComplete  L186-197  function  calls: esc, t  tests: vendor-job-order
JobOrder.doComplete  L198-218  function  calls: t, api, loadWorkOrders, _openBillModalGated, esc
JobOrder.nudgeInvoice  L221-233  function  calls: loadWorkOrders, esc, t, openBillModal  tests: vendor-job-order
JobOrder.openHold  L236-262  function  calls: esc, t, chip, addDays  tests: vendor-job-order
JobOrder.saveHold  L263-289  function  calls: esc, say, t, api, showActionMsg, loadWorkOrders
JobOrder.skipReasonLabel  L299-302  function
JobOrder.checkSkipReason  L304-308  function  tests: after-photo-skip
JobOrder.skipReasonText  L310-313  function  tests: after-photo-skip
JobOrder.openSkipAfter  L314-331  function  calls: esc, t  tests: after-photo-skip
JobOrder.saveSkipAfter  L332-354  function  calls: esc, say, t, api
JobOrder.readPhotoSkips  L361-374  function  tests: vendor-invoice-v2-portal
JobOrder.photoRule  L377-384  function  tests: vendor-invoice-v2-portal

## wo-status.js
__makeWOStatus  L14-125  function  tests: wo-en-route, wo-status-ssot
