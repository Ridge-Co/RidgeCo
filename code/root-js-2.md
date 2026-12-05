# root-js-2 - tasks-store.js, tasks-sw.js, tasks-theme.js, tenant-i18n.js, tenant-roster.js, test-login.js, vendor-home.js, vendor-i18n.js, vendor-job-order.js, wo-status.js
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## tasks-store.js
TasksStore.clampEdited  L267-267  class-method
TasksStore.applyMutation  L268-290  class-method  calls: ulid
TasksStore.reindexTag  L292-300  class-method
TasksStore.checkSingleFacet  L301-311  class-method
TasksStore.statusSideEffects  L312-317  class-method
TasksStore.push  L318-332  class-method async  tests: activity-log, tasks-store, tasks-worker
TasksStore.maxSeq  L333-333  class-method
TasksStore.publicRow  L334-334  class-method
TasksStore.pull  L337-352  class-method  tests: tasks-store, tasks-worker
TasksStore.search  L355-375  class-method  tests: tasks-store, tasks-worker
TasksStore.now  L378-378  class-method  tests: activity-log, tasks-store, tasks-worker
TasksStore.hasPassword  L379-379  class-method
TasksStore.lockState  L380-380  class-method
TasksStore.bump  L381-388  class-method
TasksStore.clearBumps  L389-389  class-method
TasksStore.mintCode  L390-397  class-method async  calls: randHex, sha256Hex  tests: tasks-worker
TasksStore.checkCode  L398-405  class-method async  calls: ctEq, sha256Hex
TasksStore.setPassword  L406-408  class-method async  calls: randHex, pbkdf2
TasksStore.newSession  L409-413  class-method async  calls: randHex, ulid, sha256Hex
TasksStore.sessionFrom  L414-419  class-method async  calls: sha256Hex
TasksStore.bridgeOk  L420-423  class-method async  calls: ctEq, sha256Hex
TasksStore.bget  L426-426  class-method
TasksStore.bset  L427-427  class-method  tests: tasks-store
TasksStore.mode  L428-428  class-method  tests: tasks-store
TasksStore.setMode  L429-429  class-method
TasksStore.logSync  L430-430  class-method
TasksStore.defaultStatus  L431-431  class-method  tests: tasks-store
TasksStore.doneStatus  L432-432  class-method  tests: tasks-store
TasksStore.waitingStatusId  L433-433  class-method  tests: tasks-store
TasksStore.listForGoogle  L434-439  class-method  calls: ulid
TasksStore.applyGoogleTask  L441-463  class-method  calls: stripWaitingPrefix, stripMarker, googleDueToDate, ulid
TasksStore.ensureProjectFor  L465-472  class-method  calls: ulid
TasksStore.ingestGoogle  L473-496  class-method async
TasksStore.trackFullListing  L497-504  class-method
TasksStore.importCounts  L505-513  class-method
TasksStore.applyImport  L514-531  class-method
TasksStore.nextStepFor  L532-535  class-method
TasksStore.googleOps  L536-564  class-method  calls: dateToGoogleDue, withMarker
TasksStore.applyReport  L565-582  class-method
TasksStore.ensureListGid  L583-587  class-method  calls: ulid
TasksStore.importKeep  L590-608  class-method  calls: ulid
TasksStore.freeTagId  L609-616  class-method  calls: ulid
TasksStore.daily  L619-636  class-method  tests: tasks-store, tasks-worker
TasksStore.watch  L638-646  class-method  tests: tasks-store
TasksStore.mirror  L647-651  class-method  tests: tasks-store, tasks-worker
TasksStore.health  L653-657  class-method  tests: tasks-store, tasks-worker
TasksStore.fetch  L660-794  class-method async  calls: J, ulid, ctEq, sha256Hex, randHex, pbkdf2  tests: activity-log, tasks-store, tasks-worker
TasksStore.tagByName  L795-795  class-method
TasksStore.internal  L798-803  class-method async  tests: activity-log, tasks-store, tasks-worker

## tasks-sw.js
self.addEventListener('install')  L5-5  callback
self.addEventListener('activate')  L6-6  callback
self.addEventListener('fetch')  L7-14  callback

## tasks-theme.js
etHour  L6-6  function  tests: delivery-email-intake, delivery-job-po-prep, estimate-sms, fix-check (+14)
isNight  L7-7  function  tests: tasks-theme
wantDark  L8-8  function  calls: isNight  tests: tasks-theme
getPref  L11-11  function
apply  L12-16  function  calls: wantDark, getPref, etHour  tests: appointment-shift, approval-stage, bulk-import-csv-parse, demo-test-send (+27)
setPref  L17-17  function  calls: apply

## tenant-i18n.js
_tDict  L79-84  function
tenantT  L85-103  function  calls: _tDict  tests: tenant-i18n
tenantTranslateTree  L104-118  function  calls: tenantT
tenantStartObserver  L120-134  function  calls: tenantT, tenantTranslateTree
tenantSetLang  L136-146  function  calls: tenantTranslateTree, tenantStartObserver, tenantDrawToggles  tests: tenant-i18n
tenantDrawToggles  L147-157  function
document.addEventListener('DOMContentLoaded')  L158-161  callback  calls: tenantDrawToggles, tenantTranslateTree, tenantStartObserver
window.alert  L164-164  function-expr  calls: tenantT  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+23)
window.confirm  L165-165  function-expr  calls: tenantT  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+17)
window.prompt  L166-166  function-expr  calls: tenantT  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, property-toggles (+8)

## tenant-roster.js
esc  L34-34  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
parseCsv  L37-50  function
csvToRows  L57-76  function  calls: parseCsv
templateCsv  L77-81  function
mount  L83-294  function  calls: render, esc, check, apply, templateCsv, csvToRows, load  tests: intake-flow-i18n, tenant-submit-request

## test-login.js
rw  L46-49  function  tests: str-cal-impersonate, vendor-paid-tab
mintSync  L54-66  function
isLS  L96-96  function
SP.getItem  L97-104  function-expr  calls: isLS
SP.setItem  L105-111  function-expr  calls: isLS
SP.removeItem  L112-118  function-expr  calls: isLS
window.confirm  L137-137  function-expr  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+17)
window.prompt  L138-138  function-expr  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, property-toggles (+8)
window.alert  L139-139  function-expr  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+23)
setVal  L142-148  function
fillAdminInputs  L149-163  function  calls: setVal
tryLogin  L164-170  function
banner  L171-178  function  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
ready  L179-187  function  calls: banner, fillAdminInputs, tryLogin  tests: bg-upload-queue, delivery-email-intake, delivery-rsvp-ui, dupe-guard (+15)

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
_esDict  L509-514  function
_esCase  L515-519  function
esT  L520-542  function  calls: _esDict, _esCase  tests: bg-upload-queue, vendor-i18n, vendor-spanish
esTranslateTree  L543-559  function  calls: esT
esStartObserver  L561-576  function  calls: esT, esTranslateTree
window.alert  L579-579  function-expr  calls: esT  tests: appointment-shift, buildium-notice-intake, delivery-email-intake, delivery-rsvp-ui (+23)
window.confirm  L580-580  function-expr  calls: esT  tests: delivery-email-intake, delivery-rsvp-ui, dupe-guard, intake-flow-i18n (+17)
window.prompt  L581-581  function-expr  calls: esT  tests: delivery-rsvp-ui, fi-visit-bookings, intake-flow-i18n, property-toggles (+8)

## vendor-job-order.js
JobOrder.pad  L28-28  function
JobOrder.iso  L29-29  function
JobOrder.addDays  L30-33  function  tests: vendor-job-order
JobOrder.validDate  L34-38  function
JobOrder.reasonLabel  L39-42  function
JobOrder.checkHold  L44-51  function  tests: vendor-job-order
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
JobOrder.billState  L130-144  function
JobOrder.billMissing  L145-145  function  calls: billState  tests: vendor-job-order
JobOrder.refreshBillPanel  L148-156  function  calls: esc, t  tests: vendor-job-order
JobOrder.cardNeeds  L159-169  function  calls: esc, t  tests: vendor-job-order
JobOrder.closeOverlay  L172-172  function
JobOrder.overlay  L173-181  function
JobOrder.askComplete  L185-196  function  calls: esc, t  tests: vendor-job-order
JobOrder.doComplete  L197-217  function  calls: t, api, loadWorkOrders, _openBillModalGated, esc
JobOrder.nudgeInvoice  L220-232  function  calls: loadWorkOrders, esc, t, openBillModal  tests: vendor-job-order
JobOrder.openHold  L235-261  function  calls: esc, t, chip, addDays  tests: vendor-job-order
JobOrder.saveHold  L262-288  function  calls: esc, say, t, api, showActionMsg, loadWorkOrders
JobOrder.skipReasonLabel  L298-301  function
JobOrder.checkSkipReason  L303-307  function  tests: after-photo-skip
JobOrder.skipReasonText  L309-312  function  tests: after-photo-skip
JobOrder.openSkipAfter  L313-330  function  calls: esc, t  tests: after-photo-skip
JobOrder.saveSkipAfter  L331-353  function  calls: esc, say, t, api

## wo-status.js
__makeWOStatus  L14-125  function  tests: wo-en-route, wo-status-ssot
