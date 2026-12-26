# root-js-3 - test-login.js, vendor-home.js, vendor-i18n.js, vendor-invoice.js, vendor-job-order.js, wo-status.js
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## test-login.js
window.alert  L139-139  function-expr  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+26)
setVal  L142-148  function
fillAdminInputs  L149-163  function  calls: setVal
tryLogin  L164-170  function
banner  L171-178  function  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
ready  L179-187  function  calls: banner, fillAdminInputs, tryLogin  tests: bg-upload-queue, delivery-email-intake, delivery-rsvp-ui, dupe-guard (+20)

## vendor-home.js
VendorHome.lc  L32-32  function
VendorHome.isTrue  L33-33  function
VendorHome.enabled  L36-47  function  tests: vendor-home
VendorHome.billsByWO  L49-53  function
VendorHome.groupOf  L56-71  function  tests: vendor-home
VendorHome.tabOf  L72-77  function  tests: vendor-home
VendorHome.nextAction  L79-90  function  tests: vendor-home
VendorHome.safeToTap  L91-91  function  tests: vendor-home
VendorHome.priRank  L93-93  function
VendorHome.sortTodo  L95-100  function  calls: groupOf  tests: vendor-home
VendorHome.sortWaiting  L102-106  function  calls: groupOf
VendorHome.headingFor  L107-107  function  tests: vendor-home
VendorHome.split  L110-119  function  calls: groupOf  tests: vendor-home
VendorHome.counts  L120-120  function  calls: groupOf  tests: vendor-home
VendorHome.pruneFailed  L123-127  function  tests: vendor-home
VendorHome.on  L133-133  function  tests: vendor-home
VendorHome.init  L134-140  function  tests: vendor-home
VendorHome.moveNoWoButtons  L143-155  function  calls: t
VendorHome.readFailed  L157-160  function
VendorHome.writeFailed  L161-164  function
VendorHome.setFailed  L165-165  function
VendorHome.clearFailed  L166-166  function
VendorHome.fetchAll  L169-180  function  calls: apiList, comparePaidDate, renderTabs
VendorHome.listFor  L181-183  function  tests: vendor-home
VendorHome.regroup  L184-184  function  tests: vendor-home
VendorHome.groupForWO  L185-185  function  calls: groupOf
VendorHome.buildTabs  L187-203  function  calls: esc, t, switchTab
VendorHome.renderTabs  L204-213  function  calls: counts
VendorHome.syncTabs  L214-222  function
VendorHome.addFiltersButton  L224-233  function  calls: t
VendorHome.emptyMessage  L235-239  function
VendorHome.headingHtml  L241-241  function  calls: esc, t
VendorHome.actionHtml  L244-261  function  calls: esc, t, paidDateOf, fmtPaidDate  tests: vendor-home
VendorHome.idxOf  L263-267  function
VendorHome.note  L268-268  function  calls: esc
VendorHome.openCard  L271-276  function  calls: toggleCard  tests: vendor-home
VendorHome.holdThenSend  L279-298  function  calls: esc, t
VendorHome.checklistBlocks  L304-309  function  calls: checklistGate, note  tests: vendor-home
VendorHome.runStatus  L310-317  function  calls: note, t, submitStatus  tests: vendor-home
VendorHome.runAccept  L318-322  function  calls: note, t, acceptWO  tests: vendor-home
VendorHome.afterResult  L324-330  function  calls: note, t, loadWorkOrders
VendorHome.tap  L333-351  function  calls: openSchedModal, openBillModal, claimSubmit, t, release, note  tests: vendor-home
VendorHome.decline  L353-353  function  calls: declineWO  tests: vendor-home
VendorHome.ensureLoaded  L357-362  function  calls: loadPortalAttachments, loadEstimateWidget, loadVendorNearbyWOs, loadVendorTimeTracking, loadVendorReceipts, loadVendorBillSummary  tests: vendor-home
VendorHome.resetLoaded  L363-363  function  tests: vendor-home

## vendor-i18n.js
_esDict  L693-698  function
_esCase  L699-703  function
esT  L704-726  function  calls: _esDict, _esCase  tests: bg-upload-queue, vendor-i18n, vendor-invoice-v2-portal, vendor-spanish
esTranslateTree  L727-743  function  calls: esT
esStartObserver  L745-760  function  calls: esT, esTranslateTree
window.alert  L763-763  function-expr  calls: esT  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+26)
window.confirm  L764-764  function-expr  calls: esT  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+20)
window.prompt  L765-765  function-expr  calls: esT  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, plate-reader (+11)

## vendor-invoice.js
VendorInvoice.G  L22-22  function
VendorInvoice.E  L23-23  function
VendorInvoice.configure  L24-24  function  tests: vendor-invoice-v2-portal
VendorInvoice.T  L25-25  function  tests: vendor-invoice-v2-portal
VendorInvoice.tf  L27-27  function  calls: T  tests: vendor-invoice-v2-portal
VendorInvoice.typeLabel  L29-29  function  calls: T
VendorInvoice.esc  L30-30  function
VendorInvoice.ownText  L32-32  function
VendorInvoice.lang  L33-33  function  tests: vendor-invoice-v2-portal
VendorInvoice.sess  L34-34  function  tests: vendor-invoice-v2-portal
VendorInvoice.vendorId  L35-35  function  tests: vendor-invoice-v2-portal
VendorInvoice.call  L36-40  function  tests: vendor-invoice-v2-portal
VendorInvoice.say  L41-41  function
VendorInvoice.report  L42-42  function
VendorInvoice.serverMsg  L44-48  function  calls: T
VendorInvoice.r2  L54-54  function
VendorInvoice.money  L55-55  function  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
VendorInvoice.isOff  L56-56  function
VendorInvoice.idList  L57-57  function
VendorInvoice.fmtMinutes  L58-58  function
VendorInvoice.dayOf  L59-59  function
VendorInvoice.fmtDay  L60-65  function
VendorInvoice.today  L66-66  function  tests: vendor-invoice-v2-portal
VendorInvoice.visitRows  L69-75  function
VendorInvoice.freeVisits  L77-79  function  tests: vendor-invoice-v2-portal
VendorInvoice.takenReceipts  L81-90  function  tests: vendor-invoice-v2-portal
VendorInvoice.receiptPay  L91-91  function
VendorInvoice.receiptHasPhoto  L92-92  function
VendorInvoice.computeTotals  L95-110  function  tests: vendor-invoice-v2-portal
VendorInvoice.newestApproved  L111-118  function
VendorInvoice.estimateLines  L119-123  function
VendorInvoice.estimateTotal  L124-128  function
VendorInvoice.ceilingFor  L130-135  function  tests: vendor-invoice-v2-portal
VendorInvoice.checkReceiptForm  L137-143  function  tests: vendor-invoice-v2-portal
VendorInvoice.reviewReasons  L145-154  function  tests: vendor-invoice-v2-portal
VendorInvoice.descriptionFrom  L156-161  function
VendorInvoice.photoSidesToFix  L165-172  function  tests: vendor-invoice-v2-portal
VendorInvoice.billPhase  L174-182  function  tests: vendor-invoice-v2-portal
VendorInvoice.truckKey  L184-184  function  tests: vendor-invoice-v2-portal
VendorInvoice.storageOf  L185-185  function
VendorInvoice.truckLoad  L186-190  function  calls: report
VendorInvoice.truckSave  L191-195  function  calls: report  tests: vendor-invoice-v2-portal
VendorInvoice.truckSum  L196-196  function
VendorInvoice.truckDesc  L197-197  function  calls: money
VendorInvoice.buildPayload  L199-212  function  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
VendorInvoice.onChange  L216-216  function  tests: vendor-invoice-v2-portal
VendorInvoice.changed  L217-220  function  calls: report  tests: vendor-invoice-v2-hub, vendor-invoice-v2-portal
VendorInvoice.ensureCss  L242-246  function
VendorInvoice.btn  L247-247  function  calls: esc
VendorInvoice.loadingHtml  L248-248  function  calls: esc, T  tests: vendor-invoice-v2-portal
VendorInvoice.errorHtml  L249-249  function  calls: esc, btn, T
VendorInvoice.q  L250-250  function
VendorInvoice.val  L251-251  function
VendorInvoice.bind  L252-258  function  calls: h
VendorInvoice.contactNumber  L262-265  function
VendorInvoice.messageBrettHtml  L266-270  function  calls: esc, T
VendorInvoice.renderVisits  L273-358  function  calls: call, draw, T, esc, fmtDay, typeLabel, btn, saveVisit, val, redraw, fail, say (+1)  tests: vendor-invoice-v2-portal
VendorInvoice.pendingAll  L363-367  function  calls: report
VendorInvoice.pendingPut  L368-373  function  calls: report
VendorInvoice.redrawReceipts  L375-375  function
VendorInvoice.postReceipt  L376-381  function  calls: call  tests: vendor-invoice-v2-portal
VendorInvoice.finishPending  L383-394  function  calls: report, T
VendorInvoice.savePending  L395-395  function
VendorInvoice.resume  L397-412  function
VendorInvoice.renderReceipts  L413-530  function  calls: call, draw, T, esc, money, btn, val, redraw, fail, say, report, go  tests: vendor-invoice-v2-portal
VendorInvoice.renderTruckStock  L533-572  function  calls: draw, esc, T, money, btn, val  tests: vendor-invoice-v2-portal
VendorInvoice.renderBillState  L575-617  function  calls: esc, T, btn, money, call, say, go  tests: vendor-invoice-v2-portal
VendorInvoice.openCreate  L620-938  function  tabs: Materials  calls: T, report, say, load, draw, call, esc, val, redraw, btn, fmtDay, typeLabel (+3)  tests: vendor-invoice-v2-portal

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
