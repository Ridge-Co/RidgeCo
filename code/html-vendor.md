# html-vendor - vendor.html lines 24-5006
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

window.addEventListener('pageshow')  L24-36  callback  calls: isVendorBusy
exitAdminView  L378-382  function
showAdminViewBar  L383-396  function  tests: slice
api  L407-447  function  calls: apiGate, sheetsBusy  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
sheetsBusy  L448-448  function  tests: client-quota-resilience, quota-busy-and-flag-retry
apiGate  L450-458  function  tests: client-quota-resilience
showLoadFailed  L464-478  function  calls: sheetsBusy, esc, t  tests: client-quota-resilience
retryLoad  L479-484  function  tests: client-quota-resilience
sessionExpired  L493-496  function  calls: doLogout, showLoginMsg
apiList  L497-507  function  calls: sessionExpired
claimSubmit  L520-533  function  tests: vendor-additional-work-ui, vendor-home, wo-en-route
onLoginSuccess  L536-565  function  calls: _saveLang, show, applyTranslations, loadWorkOrders, loadVendorTaskAlerts  tests: demo-test-send, portal-admin-view
document.getElementById('pinInput').addEventListener('keydown')  L569-571  callback  calls: doLogin
document.getElementById('pinInput').addEventListener('input')  L573-575  callback
doLogin  L577-621  function  calls: showLoginMsg, api, updateDots, onLoginSuccess  tests: client-quota-resilience, message-queue-page
doLogout  L623-641  function  calls: updateDots, showLoginMsg, show  tests: demo-hub-screen
loadVendorTaskAlerts  L649-660  function  calls: apiList, renderVendorTaskAlerts, showLoadFailed
renderVendorTaskAlerts  L661-677  function  calls: esc
markVendorTaskRequestDone  L678-689  function  calls: api, toast, loadVendorTaskAlerts
_loadAllPropertiesOnce  L695-701  function  calls: api
_billingPropertyIds  L702-704  function
openStandaloneBillModal  L713-731  function  calls: setStandaloneBillTo, addStandaloneItemRow, _loadAllPropertiesOnce, _billingPropertyIds, esc, calcStandaloneBillTotal
closeStandaloneBillModal  L732-737  function  calls: t
setStandaloneBillTo  L738-748  function
addStandaloneItemRow  L749-773  function
removeStandaloneItemRow  L774-779  function  calls: calcStandaloneBillTotal
setStandalonePay  L780-793  function
uploadStandalonePhoto  L794-810  function
calcStandaloneBillTotal  L811-820  function
submitStandaloneBill  L821-855  function  calls: api, closeStandaloneBillModal, t, esc
openRequestPropertyAccessModal  L858-870  function  calls: _loadAllPropertiesOnce, _billingPropertyIds, esc
closeRequestPropertyAccessModal  L871-873  function
submitRequestPropertyAccess  L874-891  function  calls: api, closeRequestPropertyAccessModal, esc
awEligible  L900-907  function  tests: vendor-additional-work-shape, vendor-additional-work-ui
awFindWO  L908-912  function
awParseAmount  L913-916  function  tests: vendor-additional-work-ui
openAddonModal  L917-923  function  calls: awRender  tests: vendor-additional-work-ui
closeAddonModal  L924-927  function  calls: toast, t
awValid  L928-936  function  calls: t, awParseAmount  tests: vendor-additional-work-ui
awSubmitLabel  L937-937  function  calls: t
awUpdateSubmit  L938-946  function  calls: awValid, awSubmitLabel, t  tests: vendor-additional-work-ui
awMsg  L947-947  function
awErr  L948-948  function  calls: awMsg, esc
awSetText  L949-949  function  calls: awUpdateSubmit
awSetAmount  L950-950  function  calls: awUpdateSubmit
awSetTenant  L951-951  function
awAddItem  L952-956  function  calls: awRender
awRemoveItem  L957-962  function  calls: awRender
awAddFiles  L963-972  function  calls: awRender  tests: photo-pick-camera-or-gallery
awRemoveFile  L973-981  function  calls: toast, t, awRender
awRender  L982-1028  function  calls: esc, t, awUpdateSubmit
awMakeCard  L1029-1034  function
awUploadAll  L1037-1062  function  calls: awFindWO, awMakeCard, _uploadOneFile  tests: vendor-additional-work-ui
awSubmit  L1063-1113  function  calls: awValid, awUpdateSubmit, claimSubmit, t, awMsg, api, awParseAmount, awUploadAll, awRender, awErr, release, esc (+1)  tests: vendor-additional-work-ui
loadVendorAddons  L1118-1134  function  calls: api, sessionExpired, awEligible, renderVendorAddons, showLoadFailed  tests: vendor-additional-work-shape, vendor-additional-work-ui
awStatusInfo  L1135-1145  function  calls: t  tests: vendor-additional-work-shape, vendor-additional-work-ui
renderVendorAddons  L1146-1165  function  calls: awStatusInfo, esc, t  tests: vendor-additional-work-shape, vendor-additional-work-ui
withdrawAddon  L1166-1175  function  calls: t, claimSubmit, api, release, toast, loadVendorAddons  tests: vendor-additional-work-ui
openOneOffJobModal  L1180-1198  function  calls: _loadAllPropertiesOnce, esc
closeOneOffJobModal  L1199-1204  function
setOneOffApprovalSource  L1205-1216  function
submitOneOffJob  L1217-1247  function  calls: api, esc, closeOneOffJobModal, loadWorkOrders
restoreVendorSession  L1262-1267  function  calls: showAdminViewBar, onLoginSuccess
toast  L1275-1286  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
showLoginMsg  L1288-1292  function
updateDots  L1294-1299  function
filterVendorWOs  L1303-1330  function  calls: paidWithinDays, comparePaidDate, renderWOs  tests: vendor-paid-tab
isCompleteNotInvoiced  L1337-1340  function
fetchDueWOs  L1341-1351  function  calls: apiList, isCompleteNotInvoiced
invoicedSortKey  L1358-1365  function  tests: pending-info
fetchInvoicedWOs  L1366-1382  function  calls: apiList, invoicedSortKey  tests: pending-info
isPaidWO  L1386-1386  function  tests: vendor-paid-tab
isCancelledWO  L1387-1387  function  tests: vendor-paid-tab
paidDateOf  L1388-1388  function  tests: vendor-paid-tab
localDateStr  L1389-1389  function  tests: vendor-paid-tab
paidWithinDays  L1390-1394  function  calls: paidDateOf, localDateStr  tests: vendor-paid-tab
comparePaidDate  L1396-1403  function  calls: paidDateOf  tests: vendor-paid-tab
fmtPaidDate  L1404-1409  function  tests: vendor-paid-tab
partitionPaidCancelled  L1411-1415  function  calls: isCancelledWO, isPaidWO  tests: vendor-paid-tab
fetchPaidWOs  L1416-1422  function  calls: apiList, comparePaidDate  tests: vendor-paid-tab
setPaidRange  L1423-1427  function  calls: syncPaidQuickButtons, filterVendorWOs  tests: vendor-paid-tab
syncPaidQuickButtons  L1428-1432  function
loadWOsForCurrentTab  L1433-1440  function  calls: fetchPaidWOs, fetchDueWOs, fetchInvoicedWOs, apiList  tests: pending-info
switchTab  L1442-1455  function  calls: syncPaidQuickButtons, loadWorkOrders  tests: message-queue-page, pending-info, vendor-paid-tab
loadWorkOrders  L1457-1472  function  calls: loadWOsForCurrentTab, renderWOs, esc
renderWOs  L1474-1652  function  calls: filterVendorWOs, partitionPaidCancelled, t, esc, buildVendorChecklist, isPaidWO, paidDateOf, fmtPaidDate, enRouteShows, woMaxBanner, buildPhotoSection, awEligible (+7)  tests: vendor-paid-tab
loadEstimateWidget  L1655-1666  function  calls: api, renderEstimateWidget, showLoadFailed  tests: client-quota-resilience
renderEstimateWidget  L1668-1730  function  calls: esc  tests: client-quota-resilience
toggleEstimateHistory  L1732-1745  function  calls: esc
woMaxFor  L1750-1754  function
woCeilingFor  L1755-1763  function  calls: woMaxFor
woMaxBanner  L1764-1771  function  calls: esc, t  tests: wo-max-price
openEstimateEditor  L1774-1809  function  calls: esc, woMaxFor, t, updateEstTotal, renderEditor
addEstItem  L1811-1814  function
removeEstItem  L1815-1818  function
updateEstTotal  L1819-1826  function  calls: woMaxFor
submitEstimate  L1828-1860  function  calls: toast, woMaxFor, t, claimSubmit, api, release, loadEstimateWidget
loadVendorNearbyWOs  L1864-1898  function  calls: api, esc
scrollToCard  L1900-1914  function
loadVendorReceipts  L1917-1927  function  calls: api, renderVendorReceipts, showLoadFailed  tests: client-quota-resilience
renderVendorReceipts  L1929-1989  function  calls: esc, t  tests: client-quota-resilience
setVendorReceiptPaySource  L1994-2011  function
submitVendorReceipt  L2013-2050  function  calls: claimSubmit, api, release, toast, t, loadVendorReceipts, esc
deleteVendorReceipt  L2052-2055  function  calls: t, api, loadVendorReceipts
loadVendorBillSummary  L2058-2144  function  calls: api, t, esc, driveIdFromDriveUrl, internalFileUrl, showLoadFailed  tests: client-quota-resilience
loadVendorTimeTracking  L2146-2156  function  calls: api, renderVendorTimeSection, showLoadFailed  tests: client-quota-resilience
renderVendorTimeSection  L2158-2212  function  calls: esc  tests: client-quota-resilience
setVendorTimeQuick  L2214-2221  function
submitVendorTime  L2223-2275  function  calls: claimSubmit, api, release, toast, loadVendorTimeTracking, esc
deleteVendorTime  L2277-2282  function  calls: api, loadVendorTimeTracking
toggleCard  L2284-2288  function
setStatus  L2292-2301  function  calls: esT  tests: scope-creator-milestone-ui
submitStatus  L2303-2356  function  calls: showActionMsg, checklistGate, persistChecklist, esc, t, api, loadWorkOrders  tests: vendor-home
acceptWO  L2361-2370  function  calls: showActionMsg, api  tests: vendor-home
declineWO  L2371-2381  function  calls: showActionMsg, api  tests: vendor-home
buildVendorChecklist  L2392-2416  function  calls: esc
toggleChecklistItem  L2417-2423  function
setChecklistReason  L2424-2424  function
setChecklistWhy  L2425-2425  function
checklistState  L2426-2426  function
checklistGate  L2427-2432  function  calls: checklistBlockMsg  tests: vendor-home
checklistBlockMsg  L2434-2440  function  tests: invoice-work-done
persistChecklist  L2442-2448  function  calls: api, checklistState  tests: invoice-work-done, vendor-home
saveChecklistProgress  L2449-2456  function  calls: api, checklistState
uploadPhoto  L2460-2495  function  calls: showActionMsg
showActionMsg  L2497-2502  function
show  L2506-2508  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+38)
esc  L2510-2512  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
_uploadOneFile  L2528-2601  function  calls: esc, api, fail  tests: bg-upload-queue, vendor-additional-work-ui
_upCardUpdate  L2621-2636  function  calls: esc, t  tests: bg-upload-queue
_upQueuedCards  L2639-2652  function  calls: _upCardUpdate  tests: bg-upload-queue
_upRedrawQueued  L2654-2662  function  calls: _upQueuedCards  tests: bg-upload-queue
portalUploadFiles  L2663-2697  function  calls: t, _upCardUpdate  tests: bg-upload-queue, vendor-additional-work-ui
internalFileUrl  L2713-2715  function
driveIdFromDriveUrl  L2721-2724  function
loadPortalAttachments  L2726-2813  function  calls: api, t, _upQueuedCards, rcOpenLightbox, internalFileUrl  tests: bg-upload-queue, vendor-home
rcOpenLightbox  L2823-2829  function  calls: rcRenderLightbox
rcCloseLightbox  L2830-2835  function
rcLightboxNav  L2836-2840  function  calls: rcRenderLightbox
rcRenderLightbox  L2841-2864  function  calls: esc, internalFileUrl
document.addEventListener('touchstart')  L2866-2870  callback
document.addEventListener('touchend')  L2871-2877  callback  calls: rcLightboxNav
document.addEventListener('keydown')  L2878-2884  callback  calls: rcLightboxNav, rcCloseLightbox
buildPhotoSection  L2887-2932  function  calls: t, esc
openFeedback  L2971-2971  function
closeFeedback  L2972-2972  function
submitFeedback  L2973-2989  function
openMyInfo  L3015-3021  function
closeMyInfo  L3022-3022  function
submitMyInfo  L3023-3047  function
openCompleteInfoModal  L3084-3115  function  calls: applyTranslations
closeCompleteInfo  L3116-3119  function
ciTaxDocSelected  L3121-3142  function  calls: t, api
submitCompleteInfo  L3144-3179  function  calls: t, claimSubmit, api, release, esc, closeCompleteInfo, _openBillModalReal
todayStr  L3273-3275  function
openModal  L3282-3282  function  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
closeModal  L3283-3283  function  tests: cap-036-batch2-ui, wo-checklist-entry
openSchedModal  L3284-3294  function  calls: todayStr, openModal
closeSchedModal  L3295-3295  function  calls: closeModal
schedWindowChanged  L3296-3303  function  calls: todayStr
submitSchedModal  L3304-3323  function  calls: closeModal
enRouteShows  L3326-3331  function  calls: todayStr
enRouteSay  L3332-3335  function
enRouteCall  L3336-3340  function
enRouteResultText  L3341-3348  function
vendorEnRoute  L3349-3370  function  calls: claimSubmit, enRouteSay, enRouteCall, release, vendorEnRouteSend
vendorEnRouteSend  L3371-3378  function  calls: claimSubmit, enRouteCall, enRouteSay, release, enRouteResultText
submitVendorSched  L3379-3401  function  calls: closeModal, loadWorkOrders
openBillModal  L3699-3717  function  calls: showActionMsg, checklistBlockMsg, persistChecklist, esc, t, _openBillModalGated  tests: invoice-work-done, vendor-home
_openBillModalGated  L3719-3734  function  calls: _openBillModalReal, api, openCompleteInfoModal
_openBillModalReal  L3736-3807  function  calls: renderInvoiceFileStatus, renderReconcileWarning, cancelBillReviewFlow, setBillType, calcBillTotal
closeBillModal  L3809-3819  function  calls: t, cancelBillReviewFlow
setBillType  L3821-3833  function  calls: calcBillTotal
toggleTruckSection  L3835-3840  function  calls: calcBillTotal
setReceiptPay  L3843-3858  function  calls: calcBillTotal
addReceiptRow  L3859-3887  function  calls: t
removeReceiptRow  L3889-3894  function  calls: calcBillTotal
uploadReceiptPhoto  L3896-3922  function
uploadBillInvoiceFile  L3927-3951  function  calls: renderInvoiceFileStatus
renderInvoiceFileStatus  L3962-3979  function  calls: esc
handleBillInvoiceFile  L3984-3987  function  calls: uploadBillInvoiceFile, autoReadBillInvoiceFile
autoReadBillInvoiceFile  L3995-4014  function  calls: renderInvoiceFileStatus, api, applyBillExtract, checkInvoiceReceiptReconcile
checkInvoiceReceiptReconcile  L4022-4031  function  calls: renderReconcileWarning, api, recheckReconcileAgainstEntries
recheckReconcileAgainstEntries  L4036-4053  function  calls: renderReconcileWarning
renderReconcileWarning  L4055-4075  function  calls: esc
applyBillExtract  L4077-4116  function  calls: renderInvoiceFileStatus, setBillType, calcBillTotal
calcBillTotal  L4118-4154  function  calls: recheckReconcileAgainstEntries
submitVendorBill  L4160-4180  function  calls: esc, t, billMaxCheck, startBillReviewFlow  tests: wo-max-price
billMaxCheck  L4184-4201  function  calls: woCeilingFor, esc, t  tests: wo-max-price
billAcceptMax  L4203-4219  function  calls: woCeilingFor, calcBillTotal, cancelBillReviewFlow, esc, t  tests: wo-max-price
billProposeEstimate  L4221-4229  function  calls: closeBillModal, openEstimateEditor  tests: wo-max-price
startBillReviewFlow  L4234-4248  function  calls: doActualBillSubmit, showBillFinalReview  tests: wo-max-price
billFlowTruckAnswer  L4250-4263  function  calls: showBillFinalReview, toggleTruckSection, calcBillTotal
billOverageWarning  L4271-4306  function  calls: t
showBillFinalReview  L4311-4359  function  calls: recheckReconcileAgainstEntries, doActualBillSubmit, billOverageWarning, t, esc
cancelBillReviewFlow  L4361-4364  function
doActualBillSubmit  L4366-4453  function async  calls: closeBillModal, loadWorkOrders, t
t  L4652-4655  function  calls: esT  tests: access-code-visibility, activity-log, admin-items-summarize-test, after-photo-skip (+275)
_savedLang  L4660-4660  function
_saveLang  L4661-4661  function
setLoginLang  L4662-4662  function  calls: _saveLang
applyTranslations  L4677-4685  function  calls: t, esTranslateTree, esStartObserver
isVendorBusy  L4692-4725  function  tests: deploy-reload-no-stampede, vendor-additional-work-ui
reloadFresh  L4732-4741  function  tests: deploy-reload-no-stampede
autoReload  L4748-4756  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede
banner  L4757-4765  function  calls: reloadFresh  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L4766-4783  function  calls: isVendorBusy, banner, reloadFresh, autoReload  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
document.addEventListener('visibilitychange')  L4786-4786  callback  calls: check
checkPageFreshness  L4805-4826  function  calls: isVendorBusy, banner, reloadFresh
document.addEventListener('visibilitychange')  L4829-4829  callback  calls: checkPageFreshness
woSignature  L4852-4856  function
hasActiveAsyncWork  L4863-4867  function
applyNow  L4869-4898  function  calls: renderWOs
check  L4900-4908  function  calls: loadWOsForCurrentTab, woSignature, isVendorBusy, applyNow  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
window._resetWOWatch  L4912-4914  function-expr
document.addEventListener('visibilitychange')  L4917-4933  callback  calls: hasActiveAsyncWork, applyNow, check
attach  L4949-5002  function  tests: attachments-scope, bg-upload-queue, bg-upload-server, fi-attach-drive-originals (+13)
scan  L5003-5006  function  calls: attach  tests: ai-house-facts, fi-attach-drive-originals, house-style-lint, property-toggles (+10)
