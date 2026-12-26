# html-vendor - vendor.html lines 24-5243
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

window.addEventListener('pageshow')  L24-36  callback  calls: isVendorBusy
exitAdminView  L381-385  function
showAdminViewBar  L386-399  function  tests: slice
vendorNotice  L413-418  function  calls: toast  tests: wo-moved-vendor
vendorJobMoved  L419-424  function  calls: vendorNotice, t, loadWorkOrders  tests: wo-moved-vendor
api  L426-466  function  calls: vendorJobMoved, apiGate, sheetsBusy  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
sheetsBusy  L467-467  function  tests: client-quota-resilience, quota-busy-and-flag-retry
apiGate  L469-477  function  calls: next  tests: client-quota-resilience
showLoadFailed  L483-497  function  calls: sheetsBusy, esc, t  tests: client-quota-resilience, vendor-invoice-v2-portal
retryLoad  L498-503  function  tests: client-quota-resilience
sessionExpired  L512-515  function  calls: doLogout, showLoginMsg
apiList  L516-526  function  calls: sessionExpired
claimSubmit  L539-552  function  tests: vendor-additional-work-ui, vendor-home, wo-en-route
onLoginSuccess  L555-584  function  calls: _saveLang, show, applyTranslations, loadWorkOrders, loadVendorTaskAlerts  tests: demo-test-send, portal-admin-view
document.getElementById('pinInput').addEventListener('keydown')  L588-590  callback  calls: doLogin
document.getElementById('pinInput').addEventListener('input')  L592-594  callback
doLogin  L596-640  function  calls: showLoginMsg, api, updateDots, onLoginSuccess  tests: client-quota-resilience, message-queue-page
doLogout  L642-660  function  calls: updateDots, showLoginMsg, show  tests: demo-hub-screen
loadVendorTaskAlerts  L668-679  function  calls: apiList, renderVendorTaskAlerts, showLoadFailed
renderVendorTaskAlerts  L680-696  function  calls: esc
markVendorTaskRequestDone  L697-708  function  calls: api, toast, loadVendorTaskAlerts
_loadAllPropertiesOnce  L714-720  function  calls: api
_billingPropertyIds  L721-723  function
openStandaloneBillModal  L732-750  function  calls: setStandaloneBillTo, addStandaloneItemRow, _loadAllPropertiesOnce, _billingPropertyIds, esc, calcStandaloneBillTotal
closeStandaloneBillModal  L751-756  function  calls: t
setStandaloneBillTo  L757-767  function
addStandaloneItemRow  L768-792  function
removeStandaloneItemRow  L793-798  function  calls: calcStandaloneBillTotal
setStandalonePay  L799-812  function
uploadStandalonePhoto  L813-829  function
calcStandaloneBillTotal  L830-839  function
submitStandaloneBill  L840-874  function  calls: api, closeStandaloneBillModal, t, esc
openRequestPropertyAccessModal  L877-889  function  calls: _loadAllPropertiesOnce, _billingPropertyIds, esc
closeRequestPropertyAccessModal  L890-892  function
submitRequestPropertyAccess  L893-910  function  calls: api, closeRequestPropertyAccessModal, esc
awEligible  L919-926  function  tests: vendor-additional-work-shape, vendor-additional-work-ui
awFindWO  L927-931  function
awParseAmount  L932-935  function  tests: vendor-additional-work-ui
openAddonModal  L936-942  function  calls: awRender  tests: vendor-additional-work-ui
closeAddonModal  L943-946  function  calls: toast, t
awValid  L947-955  function  calls: t, awParseAmount  tests: vendor-additional-work-ui
awSubmitLabel  L956-956  function  calls: t
awUpdateSubmit  L957-965  function  calls: awValid, awSubmitLabel, t  tests: vendor-additional-work-ui
awMsg  L966-966  function
awErr  L967-967  function  calls: awMsg, esc
awSetText  L968-968  function  calls: awUpdateSubmit
awSetAmount  L969-969  function  calls: awUpdateSubmit
awSetTenant  L970-970  function
awAddItem  L971-975  function  calls: awRender
awRemoveItem  L976-981  function  calls: awRender
awAddFiles  L982-991  function  calls: awRender  tests: photo-pick-camera-or-gallery
awRemoveFile  L992-1000  function  calls: toast, t, awRender
awRender  L1001-1047  function  calls: esc, t, awUpdateSubmit
awMakeCard  L1048-1053  function
awUploadAll  L1056-1081  function  calls: awFindWO, awMakeCard, _uploadOneFile  tests: vendor-additional-work-ui
awSubmit  L1082-1132  function  calls: awValid, awUpdateSubmit, claimSubmit, t, awMsg, api, awParseAmount, awUploadAll, awRender, awErr, release, esc (+1)  tests: vendor-additional-work-ui
loadVendorAddons  L1137-1153  function  calls: api, sessionExpired, awEligible, renderVendorAddons, showLoadFailed  tests: vendor-additional-work-shape, vendor-additional-work-ui
awStatusInfo  L1154-1164  function  calls: t  tests: vendor-additional-work-shape, vendor-additional-work-ui
renderVendorAddons  L1165-1184  function  calls: awStatusInfo, esc, t  tests: vendor-additional-work-shape, vendor-additional-work-ui
withdrawAddon  L1185-1194  function  calls: t, claimSubmit, api, release, toast, loadVendorAddons  tests: vendor-additional-work-ui
openOneOffJobModal  L1199-1217  function  calls: _loadAllPropertiesOnce, esc
closeOneOffJobModal  L1218-1223  function
setOneOffApprovalSource  L1224-1235  function
submitOneOffJob  L1236-1266  function  calls: api, esc, closeOneOffJobModal, loadWorkOrders
restoreVendorSession  L1281-1286  function  calls: showAdminViewBar, onLoginSuccess
toast  L1294-1305  function  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
showLoginMsg  L1307-1311  function
updateDots  L1313-1318  function
filterVendorWOs  L1322-1349  function  calls: paidWithinDays, comparePaidDate, renderWOs  tests: vendor-paid-tab, wo-moved-vendor
isCompleteNotInvoiced  L1356-1359  function
fetchDueWOs  L1360-1370  function  calls: apiList, isCompleteNotInvoiced
invoicedSortKey  L1377-1384  function  tests: pending-info
fetchInvoicedWOs  L1385-1401  function  calls: apiList, invoicedSortKey  tests: pending-info
isPaidWO  L1405-1405  function  tests: vendor-paid-tab
isCancelledWO  L1406-1406  function  tests: vendor-paid-tab
paidDateOf  L1407-1407  function  tests: vendor-paid-tab
localDateStr  L1408-1408  function  tests: vendor-paid-tab
paidWithinDays  L1409-1413  function  calls: paidDateOf, localDateStr  tests: vendor-paid-tab
comparePaidDate  L1415-1422  function  calls: paidDateOf  tests: vendor-paid-tab
fmtPaidDate  L1423-1428  function  tests: vendor-paid-tab
partitionPaidCancelled  L1430-1434  function  calls: isCancelledWO, isPaidWO  tests: vendor-paid-tab
fetchPaidWOs  L1435-1441  function  calls: apiList, comparePaidDate  tests: vendor-paid-tab
setPaidRange  L1442-1446  function  calls: syncPaidQuickButtons, filterVendorWOs  tests: vendor-paid-tab
syncPaidQuickButtons  L1447-1451  function
loadWOsForCurrentTab  L1452-1459  function  calls: fetchPaidWOs, fetchDueWOs, fetchInvoicedWOs, apiList  tests: pending-info
switchTab  L1461-1474  function  calls: syncPaidQuickButtons, loadWorkOrders  tests: message-queue-page, pending-info, vendor-paid-tab
loadWorkOrders  L1476-1491  function  calls: loadWOsForCurrentTab, renderWOs, esc  tests: wo-moved-vendor
renderWOs  L1493-1678  function  calls: filterVendorWOs, partitionPaidCancelled, t, esc, vendorChecklistReadOnly, buildVendorChecklist, isPaidWO, paidDateOf, fmtPaidDate, enRouteShows, woMaxBanner, buildPhotoSection (+10)  tests: vendor-paid-tab
loadEstimateWidget  L1681-1692  function  calls: api, renderEstimateWidget, showLoadFailed  tests: client-quota-resilience
renderEstimateWidget  L1694-1756  function  calls: esc  tests: client-quota-resilience
toggleEstimateHistory  L1758-1771  function  calls: esc
woMaxFor  L1776-1780  function
woCeilingFor  L1781-1789  function  calls: woMaxFor
woMaxBanner  L1790-1797  function  calls: esc, t  tests: wo-max-price
openEstimateEditor  L1800-1835  function  calls: esc, woMaxFor, t, updateEstTotal, renderEditor
addEstItem  L1837-1840  function
removeEstItem  L1841-1844  function
updateEstTotal  L1845-1852  function  calls: woMaxFor
submitEstimate  L1854-1886  function  calls: toast, woMaxFor, t, claimSubmit, api, release, loadEstimateWidget
loadVendorNearbyWOs  L1890-1924  function  calls: api, esc
scrollToCard  L1926-1940  function
viWO  L1945-1949  function  tests: client-quota-resilience, vendor-invoice-v2-portal
viOn  L1950-1950  function  calls: viWO  tests: client-quota-resilience, vendor-invoice-v2-portal
viIdx  L1951-1951  function  tests: vendor-invoice-v2-portal
viMountVisits  L1952-1955  function  calls: esc, t
viMountReceipts  L1956-1961  function  tabs: Receipts  calls: esc, t
viShowBills  L1963-1974  function  calls: esc, t, viWO
viOpenInvoice  L1976-1993  function  calls: toast, viOpenWith, viIdx, api, showLoadFailed, loadVendorBillSummary, say, t  tests: vendor-invoice-v2-portal
viOpenWith  L1994-2000  function  calls: toast, say, t, viWO  tests: vendor-invoice-v2-portal
loadVendorReceipts  L2014-2025  function  calls: viOn, viMountReceipts, viWO, api, renderVendorReceipts, showLoadFailed  tests: client-quota-resilience
renderVendorReceipts  L2027-2087  function  calls: esc, t  tests: client-quota-resilience
setVendorReceiptPaySource  L2092-2109  function
submitVendorReceipt  L2111-2148  function  calls: claimSubmit, api, release, toast, t, loadVendorReceipts, esc
deleteVendorReceipt  L2150-2153  function  calls: t, api, loadVendorReceipts
loadVendorBillSummary  L2156-2243  function  calls: api, viOn, viShowBills, t, esc, driveIdFromDriveUrl, internalFileUrl, showLoadFailed  tests: client-quota-resilience, vendor-invoice-v2-portal
loadVendorTimeTracking  L2245-2256  function  calls: viOn, viMountVisits, viWO, api, renderVendorTimeSection, showLoadFailed  tests: client-quota-resilience
renderVendorTimeSection  L2258-2312  function  calls: esc  tests: client-quota-resilience
setVendorTimeQuick  L2314-2321  function
submitVendorTime  L2323-2375  function  calls: claimSubmit, api, release, toast, loadVendorTimeTracking, esc
deleteVendorTime  L2377-2382  function  calls: api, loadVendorTimeTracking
toggleCard  L2384-2388  function
setStatus  L2392-2401  function  calls: esT  tests: scope-creator-milestone-ui
submitStatus  L2403-2458  function  calls: showActionMsg, checklistGate, persistChecklist, checklistFailMsg, api, esc, t, loadWorkOrders  tests: council-drain, vendor-home
acceptWO  L2463-2472  function  calls: showActionMsg, api  tests: vendor-home
declineWO  L2473-2483  function  calls: showActionMsg, api  tests: vendor-home
vendorChecklistReadOnly  L2497-2505  function  calls: esc
buildVendorChecklist  L2506-2532  function  calls: esc
vendorHelperCardHtml  L2537-2583  function  calls: esc, t, buildPhotoSection
toggleChecklistItem  L2584-2590  function
setChecklistReason  L2591-2591  function
setChecklistWhy  L2592-2592  function
checklistState  L2593-2593  function  tests: checklist-merge
checklistGate  L2594-2599  function  calls: checklistBlockMsg  tests: vendor-home
checklistBlockMsg  L2601-2607  function  tests: invoice-work-done
checklistChanges  L2611-2619  function  calls: clNth
clNth  L2621-2621  function
clCarryEdits  L2625-2637  function
persistChecklist  L2638-2679  function  calls: checklistChanges, t, checklistState, api, clOneLang, clCarryEdits, buildVendorChecklist  tests: invoice-work-done, vendor-home
clOneLang  L2681-2681  function
checklistFailMsg  L2682-2682  function  calls: esc, clOneLang, t  tests: vendor-home
saveChecklistProgress  L2683-2691  function  calls: show, t, persistChecklist, clOneLang
uploadPhoto  L2695-2730  function  calls: showActionMsg  tests: helper-vendors
showActionMsg  L2732-2737  function
show  L2741-2743  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+46)
esc  L2745-2747  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
_uploadOneFile  L2763-2836  function  calls: esc, api, fail  tests: bg-upload-queue, vendor-additional-work-ui
_upCardUpdate  L2856-2871  function  calls: esc, t  tests: bg-upload-queue
_upQueuedCards  L2874-2887  function  calls: _upCardUpdate  tests: bg-upload-queue
_upRedrawQueued  L2889-2897  function  calls: _upQueuedCards  tests: bg-upload-queue
portalUploadFiles  L2898-2932  function  calls: t, _upCardUpdate  tests: bg-upload-queue, vendor-additional-work-ui
internalFileUrl  L2948-2950  function
driveIdFromDriveUrl  L2956-2959  function
loadPortalAttachments  L2961-3048  function  calls: api, t, _upQueuedCards, rcOpenLightbox, internalFileUrl  tests: bg-upload-queue, vendor-home
rcOpenLightbox  L3058-3064  function  calls: rcRenderLightbox
rcCloseLightbox  L3065-3070  function
rcLightboxNav  L3071-3075  function  calls: rcRenderLightbox
rcRenderLightbox  L3076-3099  function  calls: esc, internalFileUrl
document.addEventListener('touchstart')  L3101-3105  callback
document.addEventListener('touchend')  L3106-3112  callback  calls: rcLightboxNav
document.addEventListener('keydown')  L3113-3119  callback  calls: rcLightboxNav, rcCloseLightbox
buildPhotoSection  L3122-3167  function  calls: t, esc
openFeedback  L3206-3206  function
closeFeedback  L3207-3207  function
submitFeedback  L3208-3224  function
openMyInfo  L3250-3256  function
closeMyInfo  L3257-3257  function
submitMyInfo  L3258-3282  function
openCompleteInfoModal  L3319-3350  function  calls: applyTranslations
closeCompleteInfo  L3351-3354  function
ciTaxDocSelected  L3356-3377  function  calls: t, api
submitCompleteInfo  L3379-3414  function  calls: t, claimSubmit, api, release, esc, closeCompleteInfo, _openBillModalReal
todayStr  L3508-3510  function
openModal  L3517-3517  function  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
closeModal  L3518-3518  function  tests: cap-036-batch2-ui, wo-checklist-entry
openSchedModal  L3519-3529  function  calls: todayStr, openModal
closeSchedModal  L3530-3530  function  calls: closeModal
schedWindowChanged  L3531-3538  function  calls: todayStr
submitSchedModal  L3539-3558  function  calls: closeModal
enRouteShows  L3561-3566  function  calls: todayStr
enRouteSay  L3567-3570  function
enRouteCall  L3571-3575  function
enRouteResultText  L3576-3583  function
vendorEnRoute  L3584-3605  function  calls: claimSubmit, enRouteSay, enRouteCall, release, vendorEnRouteSend
vendorEnRouteSend  L3606-3613  function  calls: claimSubmit, enRouteCall, enRouteSay, release, enRouteResultText
submitVendorSched  L3614-3636  function  calls: closeModal, loadWorkOrders
openBillModal  L3934-3952  function  calls: showActionMsg, checklistBlockMsg, persistChecklist, checklistFailMsg, _openBillModalGated  tests: invoice-work-done, vendor-home, vendor-invoice-v2-portal
_openBillModalGated  L3954-3969  function  calls: _openBillModalReal, api, openCompleteInfoModal  tests: vendor-invoice-v2-portal
_openBillModalReal  L3971-4043  function  calls: viOn, viOpenInvoice, renderInvoiceFileStatus, renderReconcileWarning, cancelBillReviewFlow, setBillType, calcBillTotal  tests: vendor-invoice-v2-portal
closeBillModal  L4045-4055  function  calls: t, cancelBillReviewFlow
setBillType  L4057-4069  function  calls: calcBillTotal
toggleTruckSection  L4071-4076  function  calls: calcBillTotal
setReceiptPay  L4079-4094  function  calls: calcBillTotal
addReceiptRow  L4095-4123  function  calls: t
removeReceiptRow  L4125-4130  function  calls: calcBillTotal
uploadReceiptPhoto  L4132-4158  function
uploadBillInvoiceFile  L4163-4187  function  calls: renderInvoiceFileStatus
renderInvoiceFileStatus  L4198-4215  function  calls: esc
handleBillInvoiceFile  L4220-4223  function  calls: uploadBillInvoiceFile, autoReadBillInvoiceFile
autoReadBillInvoiceFile  L4231-4250  function  calls: renderInvoiceFileStatus, api, applyBillExtract, checkInvoiceReceiptReconcile
checkInvoiceReceiptReconcile  L4258-4268  function  calls: renderReconcileWarning, api, recheckReconcileAgainstEntries
recheckReconcileAgainstEntries  L4273-4290  function  calls: renderReconcileWarning
renderReconcileWarning  L4292-4312  function  calls: esc
applyBillExtract  L4314-4353  function  calls: renderInvoiceFileStatus, setBillType, calcBillTotal
calcBillTotal  L4355-4391  function  calls: recheckReconcileAgainstEntries
submitVendorBill  L4397-4417  function  calls: esc, t, billMaxCheck, startBillReviewFlow  tests: wo-max-price
billMaxCheck  L4421-4438  function  calls: woCeilingFor, esc, t  tests: wo-max-price
billAcceptMax  L4440-4456  function  calls: woCeilingFor, calcBillTotal, cancelBillReviewFlow, esc, t  tests: wo-max-price
billProposeEstimate  L4458-4466  function  calls: closeBillModal, openEstimateEditor  tests: wo-max-price
startBillReviewFlow  L4471-4485  function  calls: doActualBillSubmit, showBillFinalReview  tests: wo-max-price
billFlowTruckAnswer  L4487-4500  function  calls: showBillFinalReview, toggleTruckSection, calcBillTotal
billOverageWarning  L4508-4543  function  calls: t
showBillFinalReview  L4548-4596  function  calls: recheckReconcileAgainstEntries, doActualBillSubmit, billOverageWarning, t, esc
cancelBillReviewFlow  L4598-4601  function
doActualBillSubmit  L4603-4690  function async  calls: closeBillModal, loadWorkOrders, t
t  L4889-4892  function  calls: esT  tests: access-code-visibility, activity-log, admin-items-summarize-test, after-photo-skip (+324)
_savedLang  L4897-4897  function
_saveLang  L4898-4898  function
setLoginLang  L4899-4899  function  calls: _saveLang
applyTranslations  L4914-4922  function  calls: t, esTranslateTree, esStartObserver
isVendorBusy  L4929-4962  function  tests: deploy-reload-no-stampede, vendor-additional-work-ui
reloadFresh  L4969-4978  function  tests: deploy-reload-no-stampede
autoReload  L4985-4993  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede
banner  L4994-5002  function  calls: reloadFresh  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
check  L5003-5020  function  calls: isVendorBusy, banner, reloadFresh, autoReload  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+161)
document.addEventListener('visibilitychange')  L5023-5023  callback  calls: check
checkPageFreshness  L5042-5063  function  calls: isVendorBusy, banner, reloadFresh
document.addEventListener('visibilitychange')  L5066-5066  callback  calls: checkPageFreshness
woSignature  L5089-5093  function
hasActiveAsyncWork  L5100-5104  function
applyNow  L5106-5135  function  calls: renderWOs
check  L5137-5145  function  calls: loadWOsForCurrentTab, woSignature, isVendorBusy, applyNow  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+161)
window._resetWOWatch  L5149-5151  function-expr
document.addEventListener('visibilitychange')  L5154-5170  callback  calls: hasActiveAsyncWork, applyNow, check
attach  L5186-5239  function  tests: attachments-scope, bg-upload-queue, bg-upload-server, crew-checklist (+18)
scan  L5240-5243  function  calls: attach  tests: agent-permissions, ai-house-facts, fi-attach-drive-originals, house-style-lint (+15)
