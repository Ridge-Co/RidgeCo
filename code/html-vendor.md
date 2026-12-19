# html-vendor - vendor.html lines 24-5169
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

window.addEventListener('pageshow')  L24-36  callback  calls: isVendorBusy
exitAdminView  L381-385  function
showAdminViewBar  L386-399  function  tests: slice
vendorNotice  L413-418  function  calls: toast  tests: wo-moved-vendor
vendorJobMoved  L419-424  function  calls: vendorNotice, t, loadWorkOrders  tests: wo-moved-vendor
api  L426-466  function  calls: vendorJobMoved, apiGate, sheetsBusy  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+78)
sheetsBusy  L467-467  function  tests: client-quota-resilience, quota-busy-and-flag-retry
apiGate  L469-477  function  tests: client-quota-resilience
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
submitStatus  L2403-2456  function  calls: showActionMsg, checklistGate, persistChecklist, esc, t, api, loadWorkOrders  tests: vendor-home
acceptWO  L2461-2470  function  calls: showActionMsg, api  tests: vendor-home
declineWO  L2471-2481  function  calls: showActionMsg, api  tests: vendor-home
vendorChecklistReadOnly  L2493-2501  function  calls: esc
buildVendorChecklist  L2502-2526  function  calls: esc
vendorHelperCardHtml  L2531-2577  function  calls: esc, t, buildPhotoSection
toggleChecklistItem  L2578-2584  function
setChecklistReason  L2585-2585  function
setChecklistWhy  L2586-2586  function
checklistState  L2587-2587  function
checklistGate  L2588-2593  function  calls: checklistBlockMsg  tests: vendor-home
checklistBlockMsg  L2595-2601  function  tests: invoice-work-done
persistChecklist  L2603-2609  function  calls: api, checklistState  tests: invoice-work-done, vendor-home
saveChecklistProgress  L2610-2617  function  calls: api, checklistState
uploadPhoto  L2621-2656  function  calls: showActionMsg  tests: helper-vendors
showActionMsg  L2658-2663  function
show  L2667-2669  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+42)
esc  L2671-2673  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
_uploadOneFile  L2689-2762  function  calls: esc, api, fail  tests: bg-upload-queue, vendor-additional-work-ui
_upCardUpdate  L2782-2797  function  calls: esc, t  tests: bg-upload-queue
_upQueuedCards  L2800-2813  function  calls: _upCardUpdate  tests: bg-upload-queue
_upRedrawQueued  L2815-2823  function  calls: _upQueuedCards  tests: bg-upload-queue
portalUploadFiles  L2824-2858  function  calls: t, _upCardUpdate  tests: bg-upload-queue, vendor-additional-work-ui
internalFileUrl  L2874-2876  function
driveIdFromDriveUrl  L2882-2885  function
loadPortalAttachments  L2887-2974  function  calls: api, t, _upQueuedCards, rcOpenLightbox, internalFileUrl  tests: bg-upload-queue, vendor-home
rcOpenLightbox  L2984-2990  function  calls: rcRenderLightbox
rcCloseLightbox  L2991-2996  function
rcLightboxNav  L2997-3001  function  calls: rcRenderLightbox
rcRenderLightbox  L3002-3025  function  calls: esc, internalFileUrl
document.addEventListener('touchstart')  L3027-3031  callback
document.addEventListener('touchend')  L3032-3038  callback  calls: rcLightboxNav
document.addEventListener('keydown')  L3039-3045  callback  calls: rcLightboxNav, rcCloseLightbox
buildPhotoSection  L3048-3093  function  calls: t, esc
openFeedback  L3132-3132  function
closeFeedback  L3133-3133  function
submitFeedback  L3134-3150  function
openMyInfo  L3176-3182  function
closeMyInfo  L3183-3183  function
submitMyInfo  L3184-3208  function
openCompleteInfoModal  L3245-3276  function  calls: applyTranslations
closeCompleteInfo  L3277-3280  function
ciTaxDocSelected  L3282-3303  function  calls: t, api
submitCompleteInfo  L3305-3340  function  calls: t, claimSubmit, api, release, esc, closeCompleteInfo, _openBillModalReal
todayStr  L3434-3436  function
openModal  L3443-3443  function  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
closeModal  L3444-3444  function  tests: cap-036-batch2-ui, wo-checklist-entry
openSchedModal  L3445-3455  function  calls: todayStr, openModal
closeSchedModal  L3456-3456  function  calls: closeModal
schedWindowChanged  L3457-3464  function  calls: todayStr
submitSchedModal  L3465-3484  function  calls: closeModal
enRouteShows  L3487-3492  function  calls: todayStr
enRouteSay  L3493-3496  function
enRouteCall  L3497-3501  function
enRouteResultText  L3502-3509  function
vendorEnRoute  L3510-3531  function  calls: claimSubmit, enRouteSay, enRouteCall, release, vendorEnRouteSend
vendorEnRouteSend  L3532-3539  function  calls: claimSubmit, enRouteCall, enRouteSay, release, enRouteResultText
submitVendorSched  L3540-3562  function  calls: closeModal, loadWorkOrders
openBillModal  L3860-3878  function  calls: showActionMsg, checklistBlockMsg, persistChecklist, esc, t, _openBillModalGated  tests: invoice-work-done, vendor-home, vendor-invoice-v2-portal
_openBillModalGated  L3880-3895  function  calls: _openBillModalReal, api, openCompleteInfoModal  tests: vendor-invoice-v2-portal
_openBillModalReal  L3897-3969  function  calls: viOn, viOpenInvoice, renderInvoiceFileStatus, renderReconcileWarning, cancelBillReviewFlow, setBillType, calcBillTotal  tests: vendor-invoice-v2-portal
closeBillModal  L3971-3981  function  calls: t, cancelBillReviewFlow
setBillType  L3983-3995  function  calls: calcBillTotal
toggleTruckSection  L3997-4002  function  calls: calcBillTotal
setReceiptPay  L4005-4020  function  calls: calcBillTotal
addReceiptRow  L4021-4049  function  calls: t
removeReceiptRow  L4051-4056  function  calls: calcBillTotal
uploadReceiptPhoto  L4058-4084  function
uploadBillInvoiceFile  L4089-4113  function  calls: renderInvoiceFileStatus
renderInvoiceFileStatus  L4124-4141  function  calls: esc
handleBillInvoiceFile  L4146-4149  function  calls: uploadBillInvoiceFile, autoReadBillInvoiceFile
autoReadBillInvoiceFile  L4157-4176  function  calls: renderInvoiceFileStatus, api, applyBillExtract, checkInvoiceReceiptReconcile
checkInvoiceReceiptReconcile  L4184-4194  function  calls: renderReconcileWarning, api, recheckReconcileAgainstEntries
recheckReconcileAgainstEntries  L4199-4216  function  calls: renderReconcileWarning
renderReconcileWarning  L4218-4238  function  calls: esc
applyBillExtract  L4240-4279  function  calls: renderInvoiceFileStatus, setBillType, calcBillTotal
calcBillTotal  L4281-4317  function  calls: recheckReconcileAgainstEntries
submitVendorBill  L4323-4343  function  calls: esc, t, billMaxCheck, startBillReviewFlow  tests: wo-max-price
billMaxCheck  L4347-4364  function  calls: woCeilingFor, esc, t  tests: wo-max-price
billAcceptMax  L4366-4382  function  calls: woCeilingFor, calcBillTotal, cancelBillReviewFlow, esc, t  tests: wo-max-price
billProposeEstimate  L4384-4392  function  calls: closeBillModal, openEstimateEditor  tests: wo-max-price
startBillReviewFlow  L4397-4411  function  calls: doActualBillSubmit, showBillFinalReview  tests: wo-max-price
billFlowTruckAnswer  L4413-4426  function  calls: showBillFinalReview, toggleTruckSection, calcBillTotal
billOverageWarning  L4434-4469  function  calls: t
showBillFinalReview  L4474-4522  function  calls: recheckReconcileAgainstEntries, doActualBillSubmit, billOverageWarning, t, esc
cancelBillReviewFlow  L4524-4527  function
doActualBillSubmit  L4529-4616  function async  calls: closeBillModal, loadWorkOrders, t
t  L4815-4818  function  calls: esT  tests: access-code-visibility, activity-log, admin-items-summarize-test, after-photo-skip (+305)
_savedLang  L4823-4823  function
_saveLang  L4824-4824  function
setLoginLang  L4825-4825  function  calls: _saveLang
applyTranslations  L4840-4848  function  calls: t, esTranslateTree, esStartObserver
isVendorBusy  L4855-4888  function  tests: deploy-reload-no-stampede, vendor-additional-work-ui
reloadFresh  L4895-4904  function  tests: deploy-reload-no-stampede
autoReload  L4911-4919  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede
banner  L4920-4928  function  calls: reloadFresh  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+16)
check  L4929-4946  function  calls: isVendorBusy, banner, reloadFresh, autoReload  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+149)
document.addEventListener('visibilitychange')  L4949-4949  callback  calls: check
checkPageFreshness  L4968-4989  function  calls: isVendorBusy, banner, reloadFresh
document.addEventListener('visibilitychange')  L4992-4992  callback  calls: checkPageFreshness
woSignature  L5015-5019  function
hasActiveAsyncWork  L5026-5030  function
applyNow  L5032-5061  function  calls: renderWOs
check  L5063-5071  function  calls: loadWOsForCurrentTab, woSignature, isVendorBusy, applyNow  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+149)
window._resetWOWatch  L5075-5077  function-expr
document.addEventListener('visibilitychange')  L5080-5096  callback  calls: hasActiveAsyncWork, applyNow, check
attach  L5112-5165  function  tests: attachments-scope, bg-upload-queue, bg-upload-server, crew-checklist (+17)
scan  L5166-5169  function  calls: attach  tests: agent-permissions, ai-house-facts, fi-attach-drive-originals, house-style-lint (+15)
