# html-vendor - vendor.html lines 24-5278
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

window.addEventListener('pageshow')  L24-36  callback  calls: isVendorBusy
exitAdminView  L382-386  function
showAdminViewBar  L387-400  function  tests: slice
vendorNotice  L414-419  function  calls: toast  tests: wo-moved-vendor
vendorJobMoved  L420-425  function  calls: vendorNotice, t, loadWorkOrders  tests: wo-moved-vendor
api  L427-472  function  calls: vendorJobMoved, jobSection, apiGate, sheetsBusy  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+89)
jobAll  L477-487  function  calls: api, sheetsBusy  tests: client-quota-resilience, vendor-home
jobSection  L488-494  function  tests: client-quota-resilience
sheetsBusy  L495-495  function  tests: client-quota-resilience, quota-busy-and-flag-retry
apiGate  L497-505  function  calls: next  tests: client-quota-resilience
showLoadFailed  L511-525  function  calls: sheetsBusy, esc, t  tests: client-quota-resilience, vendor-invoice-v2-portal
retryLoad  L526-531  function  tests: client-quota-resilience
sessionExpired  L540-543  function  calls: doLogout, showLoginMsg
apiList  L544-554  function  calls: sessionExpired
claimSubmit  L567-580  function  tests: vendor-additional-work-ui, vendor-home, wo-en-route
onLoginSuccess  L583-612  function  calls: _saveLang, show, applyTranslations, loadWorkOrders, loadVendorTaskAlerts  tests: demo-test-send, portal-admin-view
document.getElementById('pinInput').addEventListener('keydown')  L616-618  callback  calls: doLogin
document.getElementById('pinInput').addEventListener('input')  L620-622  callback
doLogin  L624-668  function  calls: showLoginMsg, api, updateDots, onLoginSuccess  tests: client-quota-resilience, message-queue-page
doLogout  L670-688  function  calls: updateDots, showLoginMsg, show  tests: demo-hub-screen
loadVendorTaskAlerts  L696-707  function  calls: apiList, renderVendorTaskAlerts, showLoadFailed
renderVendorTaskAlerts  L708-724  function  calls: esc
markVendorTaskRequestDone  L725-736  function  calls: api, toast, loadVendorTaskAlerts
_loadAllPropertiesOnce  L742-748  function  calls: api
_billingPropertyIds  L749-751  function
openStandaloneBillModal  L760-778  function  calls: setStandaloneBillTo, addStandaloneItemRow, _loadAllPropertiesOnce, _billingPropertyIds, esc, calcStandaloneBillTotal
closeStandaloneBillModal  L779-784  function  calls: t
setStandaloneBillTo  L785-795  function
addStandaloneItemRow  L796-820  function
removeStandaloneItemRow  L821-826  function  calls: calcStandaloneBillTotal
setStandalonePay  L827-840  function
uploadStandalonePhoto  L841-857  function
calcStandaloneBillTotal  L858-867  function
submitStandaloneBill  L868-902  function  calls: api, closeStandaloneBillModal, t, esc
openRequestPropertyAccessModal  L905-917  function  calls: _loadAllPropertiesOnce, _billingPropertyIds, esc
closeRequestPropertyAccessModal  L918-920  function
submitRequestPropertyAccess  L921-938  function  calls: api, closeRequestPropertyAccessModal, esc
awEligible  L947-954  function  tests: vendor-additional-work-shape, vendor-additional-work-ui
awFindWO  L955-959  function
awParseAmount  L960-963  function  tests: vendor-additional-work-ui
openAddonModal  L964-970  function  calls: awRender  tests: vendor-additional-work-ui
closeAddonModal  L971-974  function  calls: toast, t
awValid  L975-983  function  calls: t, awParseAmount  tests: vendor-additional-work-ui
awSubmitLabel  L984-984  function  calls: t
awUpdateSubmit  L985-993  function  calls: awValid, awSubmitLabel, t  tests: vendor-additional-work-ui
awMsg  L994-994  function
awErr  L995-995  function  calls: awMsg, esc
awSetText  L996-996  function  calls: awUpdateSubmit
awSetAmount  L997-997  function  calls: awUpdateSubmit
awSetTenant  L998-998  function
awAddItem  L999-1003  function  calls: awRender
awRemoveItem  L1004-1009  function  calls: awRender
awAddFiles  L1010-1019  function  calls: awRender  tests: photo-pick-camera-or-gallery
awRemoveFile  L1020-1028  function  calls: toast, t, awRender
awRender  L1029-1075  function  calls: esc, t, awUpdateSubmit
awMakeCard  L1076-1081  function
awUploadAll  L1084-1109  function  calls: awFindWO, awMakeCard, _uploadOneFile  tests: vendor-additional-work-ui
awSubmit  L1110-1160  function  calls: awValid, awUpdateSubmit, claimSubmit, t, awMsg, api, awParseAmount, awUploadAll, awRender, awErr, release, esc (+1)  tests: vendor-additional-work-ui
loadVendorAddons  L1165-1181  function  calls: api, sessionExpired, awEligible, renderVendorAddons, showLoadFailed  tests: vendor-additional-work-shape, vendor-additional-work-ui
awStatusInfo  L1182-1192  function  calls: t  tests: vendor-additional-work-shape, vendor-additional-work-ui
renderVendorAddons  L1193-1212  function  calls: awStatusInfo, esc, t  tests: vendor-additional-work-shape, vendor-additional-work-ui
withdrawAddon  L1213-1222  function  calls: t, claimSubmit, api, release, toast, loadVendorAddons  tests: vendor-additional-work-ui
openOneOffJobModal  L1227-1245  function  calls: _loadAllPropertiesOnce, esc
closeOneOffJobModal  L1246-1251  function
setOneOffApprovalSource  L1252-1263  function
submitOneOffJob  L1264-1294  function  calls: api, esc, closeOneOffJobModal, loadWorkOrders
restoreVendorSession  L1309-1314  function  calls: showAdminViewBar, onLoginSuccess
toast  L1322-1333  function  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+15)
showLoginMsg  L1335-1339  function
updateDots  L1341-1346  function
filterVendorWOs  L1350-1377  function  calls: paidWithinDays, comparePaidDate, renderWOs  tests: vendor-paid-tab, wo-moved-vendor
isCompleteNotInvoiced  L1384-1387  function
fetchDueWOs  L1388-1398  function  calls: apiList, isCompleteNotInvoiced
invoicedSortKey  L1405-1412  function  tests: pending-info
fetchInvoicedWOs  L1413-1429  function  calls: apiList, invoicedSortKey  tests: pending-info
isPaidWO  L1433-1433  function  tests: vendor-paid-tab
isCancelledWO  L1434-1434  function  tests: vendor-paid-tab
paidDateOf  L1435-1435  function  tests: vendor-paid-tab
localDateStr  L1436-1436  function  tests: vendor-paid-tab
paidWithinDays  L1437-1441  function  calls: paidDateOf, localDateStr  tests: vendor-paid-tab
comparePaidDate  L1443-1450  function  calls: paidDateOf  tests: vendor-paid-tab
fmtPaidDate  L1451-1456  function  tests: vendor-paid-tab
partitionPaidCancelled  L1458-1462  function  calls: isCancelledWO, isPaidWO  tests: vendor-paid-tab
fetchPaidWOs  L1463-1469  function  calls: apiList, comparePaidDate  tests: vendor-paid-tab
setPaidRange  L1470-1474  function  calls: syncPaidQuickButtons, filterVendorWOs  tests: vendor-paid-tab
syncPaidQuickButtons  L1475-1479  function
loadWOsForCurrentTab  L1480-1487  function  calls: fetchPaidWOs, fetchDueWOs, fetchInvoicedWOs, apiList  tests: pending-info
switchTab  L1489-1502  function  calls: syncPaidQuickButtons, loadWorkOrders  tests: message-queue-page, pending-info, vendor-paid-tab
loadWorkOrders  L1504-1519  function  calls: loadWOsForCurrentTab, renderWOs, esc  tests: wo-moved-vendor
renderWOs  L1521-1706  function  calls: filterVendorWOs, partitionPaidCancelled, t, esc, vendorChecklistReadOnly, buildVendorChecklist, isPaidWO, paidDateOf, fmtPaidDate, billDraftBadgeHtml, enRouteShows, woMaxBanner (+12)  tests: vendor-paid-tab
loadEstimateWidget  L1709-1720  function  calls: api, renderEstimateWidget, showLoadFailed  tests: client-quota-resilience
renderEstimateWidget  L1722-1784  function  calls: esc  tests: client-quota-resilience
toggleEstimateHistory  L1786-1799  function  calls: esc
woMaxFor  L1804-1808  function
woCeilingFor  L1809-1817  function  calls: woMaxFor
woMaxBanner  L1818-1825  function  calls: esc, t  tests: wo-max-price
openEstimateEditor  L1828-1863  function  calls: esc, woMaxFor, t, updateEstTotal, renderEditor
addEstItem  L1865-1868  function
removeEstItem  L1869-1872  function
updateEstTotal  L1873-1880  function  calls: woMaxFor
submitEstimate  L1882-1914  function  calls: toast, woMaxFor, t, claimSubmit, api, release, loadEstimateWidget
loadVendorNearbyWOs  L1918-1952  function  calls: api, esc
scrollToCard  L1954-1968  function
viWO  L1973-1977  function  tests: client-quota-resilience, vendor-invoice-v2-portal
viOn  L1978-1978  function  calls: viWO  tests: client-quota-resilience, vendor-invoice-v2-portal
viIdx  L1979-1979  function  tests: vendor-invoice-v2-portal
viMountVisits  L1980-1983  function  calls: esc, t
viMountReceipts  L1984-1989  function  tabs: Receipts  calls: esc, t
viShowBills  L1991-2002  function  calls: esc, t, viWO
viOpenInvoice  L2004-2021  function  calls: toast, viOpenWith, viIdx, api, showLoadFailed, loadVendorBillSummary, say, t  tests: vendor-invoice-v2-portal
viOpenWith  L2022-2028  function  calls: toast, say, t, viWO  tests: vendor-invoice-v2-portal
loadVendorReceipts  L2042-2053  function  calls: viOn, viMountReceipts, viWO, api, renderVendorReceipts, showLoadFailed  tests: client-quota-resilience
renderVendorReceipts  L2055-2115  function  calls: esc, t  tests: client-quota-resilience
setVendorReceiptPaySource  L2120-2137  function
submitVendorReceipt  L2139-2176  function  calls: claimSubmit, api, release, toast, t, loadVendorReceipts, esc
deleteVendorReceipt  L2178-2181  function  calls: t, api, loadVendorReceipts
loadVendorBillSummary  L2184-2272  function  calls: api, viOn, viShowBills, viWO, billDraftBadgeHtml, t, esc, driveIdFromDriveUrl, internalFileUrl, showLoadFailed  tests: client-quota-resilience, vendor-invoice-v2-portal
loadVendorTimeTracking  L2274-2285  function  calls: viOn, viMountVisits, viWO, api, renderVendorTimeSection, showLoadFailed  tests: client-quota-resilience
renderVendorTimeSection  L2287-2341  function  calls: esc  tests: client-quota-resilience
setVendorTimeQuick  L2343-2350  function
submitVendorTime  L2352-2404  function  calls: claimSubmit, api, release, toast, loadVendorTimeTracking, esc
deleteVendorTime  L2406-2411  function  calls: api, loadVendorTimeTracking
toggleCard  L2413-2417  function
setStatus  L2421-2430  function  calls: esT  tests: scope-creator-milestone-ui
submitStatus  L2432-2487  function  calls: showActionMsg, checklistGate, persistChecklist, checklistFailMsg, api, esc, t, loadWorkOrders  tests: council-drain, vendor-home
acceptWO  L2492-2501  function  calls: showActionMsg, api  tests: vendor-home
declineWO  L2502-2512  function  calls: showActionMsg, api  tests: vendor-home
vendorChecklistReadOnly  L2526-2534  function  calls: esc
buildVendorChecklist  L2535-2561  function  calls: esc
vendorHelperCardHtml  L2566-2612  function  calls: esc, t, billDraftBadgeHtml, buildPhotoSection
toggleChecklistItem  L2613-2619  function
setChecklistReason  L2620-2620  function
setChecklistWhy  L2621-2621  function
checklistState  L2622-2622  function  tests: checklist-merge
checklistGate  L2623-2628  function  calls: checklistBlockMsg  tests: vendor-home
checklistBlockMsg  L2630-2636  function  tests: invoice-work-done
checklistChanges  L2640-2648  function  calls: clNth
clNth  L2650-2650  function
clCarryEdits  L2654-2666  function
persistChecklist  L2667-2708  function  calls: checklistChanges, t, checklistState, api, clOneLang, clCarryEdits, buildVendorChecklist  tests: invoice-work-done, vendor-home
clOneLang  L2710-2710  function
checklistFailMsg  L2711-2711  function  calls: esc, clOneLang, t  tests: vendor-home
saveChecklistProgress  L2712-2720  function  calls: show, t, persistChecklist, clOneLang
uploadPhoto  L2724-2759  function  calls: showActionMsg  tests: helper-vendors
showActionMsg  L2761-2766  function
show  L2770-2772  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+47)
esc  L2774-2776  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+28)
_uploadOneFile  L2792-2865  function  calls: esc, api, fail  tests: bg-upload-queue, vendor-additional-work-ui
_upCardUpdate  L2885-2900  function  calls: esc, t  tests: bg-upload-queue
_upQueuedCards  L2903-2916  function  calls: _upCardUpdate  tests: bg-upload-queue
_upRedrawQueued  L2918-2926  function  calls: _upQueuedCards  tests: bg-upload-queue
portalUploadFiles  L2927-2961  function  calls: t, _upCardUpdate  tests: bg-upload-queue, vendor-additional-work-ui
internalFileUrl  L2977-2979  function
driveIdFromDriveUrl  L2985-2988  function
loadPortalAttachments  L2990-3077  function  calls: api, t, _upQueuedCards, rcOpenLightbox, internalFileUrl  tests: bg-upload-queue, vendor-home
rcOpenLightbox  L3087-3093  function  calls: rcRenderLightbox
rcCloseLightbox  L3094-3099  function
rcLightboxNav  L3100-3104  function  calls: rcRenderLightbox
rcRenderLightbox  L3105-3128  function  calls: esc, internalFileUrl
document.addEventListener('touchstart')  L3130-3134  callback
document.addEventListener('touchend')  L3135-3141  callback  calls: rcLightboxNav
document.addEventListener('keydown')  L3142-3148  callback  calls: rcLightboxNav, rcCloseLightbox
buildPhotoSection  L3151-3196  function  calls: t, esc
openFeedback  L3235-3235  function
closeFeedback  L3236-3236  function
submitFeedback  L3237-3253  function
openMyInfo  L3279-3285  function
closeMyInfo  L3286-3286  function
submitMyInfo  L3287-3311  function
openCompleteInfoModal  L3348-3379  function  calls: applyTranslations
closeCompleteInfo  L3380-3383  function
ciTaxDocSelected  L3385-3406  function  calls: t, api
submitCompleteInfo  L3408-3443  function  calls: t, claimSubmit, api, release, esc, closeCompleteInfo, _openBillModalReal
todayStr  L3537-3539  function
openModal  L3546-3546  function  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
closeModal  L3547-3547  function  tests: cap-036-batch2-ui, wo-checklist-entry
openSchedModal  L3548-3558  function  calls: todayStr, openModal
closeSchedModal  L3559-3559  function  calls: closeModal
schedWindowChanged  L3560-3567  function  calls: todayStr
submitSchedModal  L3568-3587  function  calls: closeModal
enRouteShows  L3590-3595  function  calls: todayStr
enRouteSay  L3596-3599  function
enRouteCall  L3600-3604  function
enRouteResultText  L3605-3612  function
vendorEnRoute  L3613-3634  function  calls: claimSubmit, enRouteSay, enRouteCall, release, vendorEnRouteSend
vendorEnRouteSend  L3635-3642  function  calls: claimSubmit, enRouteCall, enRouteSay, release, enRouteResultText
submitVendorSched  L3643-3665  function  calls: closeModal, loadWorkOrders
openBillModal  L3965-3983  function  calls: showActionMsg, checklistBlockMsg, esc, t, persistChecklist, checklistFailMsg, _openBillModalGated  tests: invoice-work-done, vendor-home, vendor-invoice-v2-portal
_openBillModalGated  L3985-4000  function  calls: _openBillModalReal, api, openCompleteInfoModal  tests: vendor-invoice-v2-portal
_openBillModalReal  L4002-4075  function  calls: viOn, viOpenInvoice, renderInvoiceFileStatus, renderReconcileWarning, cancelBillReviewFlow, setBillType, calcBillTotal, billDraftOpen  tests: vendor-invoice-v2-portal
billDraftBadgeHtml  L4079-4082  function  calls: esc, t
billDraftMark  L4083-4089  function  calls: viWO, viIdx, billDraftBadgeHtml, t
billDraftSay  L4090-4094  function  calls: esc, t
billDraftCollect  L4095-4105  function  calls: val
billDraftFill  L4106-4118  function  calls: setBillType, set, toggleTruckSection, addReceiptRow, setReceiptPay, t, renderInvoiceFileStatus, calcBillTotal
billDraftOpen  L4119-4134  function  calls: billDraftSay, viWO, billDraftCollect, t, billDraftMark, billDraftFill
billDraftSave  L4136-4148  function  calls: billDraftCollect, billDraftSay, t, billDraftMark  tests: invoice-drafts
closeBillModal  L4150-4160  function  calls: t, cancelBillReviewFlow
setBillType  L4162-4174  function  calls: calcBillTotal
toggleTruckSection  L4176-4181  function  calls: calcBillTotal
setReceiptPay  L4184-4199  function  calls: calcBillTotal
addReceiptRow  L4200-4228  function  calls: t
removeReceiptRow  L4230-4235  function  calls: calcBillTotal
uploadReceiptPhoto  L4237-4263  function
uploadBillInvoiceFile  L4268-4292  function  calls: renderInvoiceFileStatus
renderInvoiceFileStatus  L4303-4320  function  calls: esc
handleBillInvoiceFile  L4325-4328  function  calls: uploadBillInvoiceFile, autoReadBillInvoiceFile
autoReadBillInvoiceFile  L4336-4355  function  calls: renderInvoiceFileStatus, api, applyBillExtract, checkInvoiceReceiptReconcile
checkInvoiceReceiptReconcile  L4363-4373  function  calls: renderReconcileWarning, api, recheckReconcileAgainstEntries
recheckReconcileAgainstEntries  L4378-4395  function  calls: renderReconcileWarning
renderReconcileWarning  L4397-4417  function  calls: esc
applyBillExtract  L4419-4458  function  calls: renderInvoiceFileStatus, setBillType, calcBillTotal
calcBillTotal  L4460-4496  function  calls: recheckReconcileAgainstEntries
submitVendorBill  L4502-4523  function  calls: billDraftSave, esc, t, billMaxCheck, startBillReviewFlow  tests: wo-max-price
billMaxCheck  L4527-4544  function  calls: woCeilingFor, esc, t  tests: wo-max-price
billAcceptMax  L4546-4562  function  calls: woCeilingFor, calcBillTotal, cancelBillReviewFlow, esc, t  tests: wo-max-price
billProposeEstimate  L4564-4572  function  calls: closeBillModal, openEstimateEditor  tests: wo-max-price
startBillReviewFlow  L4577-4591  function  calls: doActualBillSubmit, showBillFinalReview  tests: wo-max-price
billFlowTruckAnswer  L4593-4606  function  calls: showBillFinalReview, toggleTruckSection, calcBillTotal
billOverageWarning  L4614-4649  function  calls: t
showBillFinalReview  L4654-4702  function  calls: recheckReconcileAgainstEntries, doActualBillSubmit, billOverageWarning, t, esc
cancelBillReviewFlow  L4704-4707  function
doActualBillSubmit  L4709-4798  function async  calls: billDraftSay, billDraftMark, closeBillModal, loadWorkOrders, t, billDraftSave
t  L4997-5000  function  calls: esT  tests: access-code-visibility, activity-log, admin-items-summarize-test, after-photo-skip (+338)
_savedLang  L5005-5005  function
_saveLang  L5006-5006  function
setLoginLang  L5007-5007  function  calls: _saveLang
applyTranslations  L5022-5030  function  calls: t, esTranslateTree, esStartObserver
isVendorBusy  L5037-5070  function  tests: deploy-reload-no-stampede, vendor-additional-work-ui
reloadFresh  L5077-5086  function  tests: deploy-reload-no-stampede
autoReload  L5093-5101  function  calls: banner, reloadFresh  tests: deploy-reload-no-stampede, page-fresh-and-badge
banner  L5102-5110  function  calls: reloadFresh  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+18)
check  L5111-5128  function  calls: isVendorBusy, banner, reloadFresh, autoReload  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+170)
document.addEventListener('visibilitychange')  L5131-5131  callback  calls: check
checkPageFreshness  L5150-5171  function  calls: isVendorBusy, banner, reloadFresh
document.addEventListener('visibilitychange')  L5174-5174  callback  calls: checkPageFreshness
woSignature  L5197-5201  function
hasActiveAsyncWork  L5208-5212  function
applyNow  L5214-5243  function  calls: renderWOs
check  L5245-5253  function  calls: loadWOsForCurrentTab, woSignature, isVendorBusy, applyNow  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+170)
window._resetWOWatch  L5257-5259  function-expr
document.addEventListener('visibilitychange')  L5262-5278  callback  calls: hasActiveAsyncWork, applyNow, check
