# html-index-1 - index.html lines 26-6319
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

window.addEventListener('pageshow')  L26-28  callback
dlLoadFailed  L1049-1066  function  calls: esc, logError, api  tests: devlog-tools
startsOpen  L1074-1074  function
$  L1075-1075  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+298)
note  L1076-1076  function  calls: logError  tests: bill-to-note, billing-log-not-notes, bulk-import-address, config-redaction (+90)
storageFailed  L1077-1077  function  calls: $  tests: devlog-tools
lsGet  L1078-1078  function  calls: storageFailed
lsSet  L1079-1079  function  calls: storageFailed
readJSON  L1080-1084  function  calls: lsGet, note
safe  L1085-1085  function  calls: note  tests: admin-items-summarize-test, appointment-shift, bg-upload-queue, bill-number (+47)
slice  L1086-1086  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+320)
getPins  L1089-1089  function  calls: readJSON
tileByKey  L1090-1090  function
syncStars  L1091-1101  function  calls: getPins, slice
renderPins  L1102-1115  function  calls: $, getPins, tileByKey, note, syncStars
savedOpen  L1125-1125  function  calls: readJSON
restoreOpen  L1126-1132  function  calls: savedOpen, slice, startsOpen
allTiles.forEach#0  L1142-1145  callback
applySearch  L1147-1168  function  calls: savedOpen, slice, startsOpen, $, esc  tests: message-queue-page
['error-log-list','wishlist-list'].forEach#0  L1193-1193  callback  calls: $
listShows  L1197-1202  function  calls: $
['vtr-review-list','vendor-access-requests-list'].forEach#0  L1212-1212  callback  calls: $
esc  L1980-1980  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
internalFileUrl  L1989-1991  function
internalReceiptUrl  L1992-1997  function  calls: internalFileUrl
loadPricingConfig  L2006-2011  function  calls: api
invPadFor  L2014-2023  function  tests: instant-fee-pad-credit-sweep, pricing-model
calcTieredEstimate  L2027-2042  function  tests: pricing-model, scope-addons, scope-core, scope-price-override (+2)
tradeOptions  L2050-2062  function  calls: esc  tests: trade-map
tradeCheckboxes  L2063-2068  function  calls: esc
populateTradeControls  L2072-2087  function  calls: tradeOptions, tradeCheckboxes  tests: trade-map
safeArray  L2089-2089  function  tests: after-photo-skip, pay-run, pricing-model, time-to-bill
ownerPersonName  L2097-2097  function
ownerLabel  L2098-2104  function  calls: ownerPersonName
ownerOptionsHtml  L2107-2117  function  calls: safeArray, ownerLabel, esc
goToWorkOrder  L2121-2125  function  calls: navigateTo, renderWOPage
navigateTo  L2127-2131  function  calls: showPage
buildTimeWindowOpts  L2133-2145  function
sortPropsNumeric  L2147-2154  function
populatePropSelect  L2157-2165  function  calls: safeArray
filterWOPropsNative  L2168-2181  function  calls: sortPropsNumeric, safeArray, populatePropSelect, woPropertySelected
woPropertySelected  L2183-2220  function  calls: safeArray, esc
filterEWOPropsNative  L2223-2236  function  calls: sortPropsNumeric, safeArray, populatePropSelect, ewoPropertySelected
ewoPropertySelected  L2238-2242  function  calls: ewoPopulateUnits, ewoPopulateTenants
doLogin  L2259-2295  function  calls: api, loadAll  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L2296-2296  callback  calls: doLogin
setTimeout#0  L2329-2357  callback  calls: api, loadAll
api  L2379-2418  function  calls: sheetsBusy  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
keyTypeLabel  L2462-2462  function
processNotificationsBackground  L2464-2466  function  calls: api
_loadAllFinish  L2470-2479  function  calls: renderDashboard, renderWOPage, renderPropertiesPage, renderVendorsPage, renderTenantsPage, renderInvoicesPage, renderOwnersPage, loadWishlist, fuLoadList, loadVendorAccessRequests, initWOClicks, initStatClicks (+2)
_loadAllFallback  L2495-2527  function  calls: api, logError, _isNetworkDrop, _countNetworkDrop, toast, _loadAllFinish
loadAll  L2529-2567  function  calls: populateTradeControls, loadPricingConfig, api, logError, _loadAllFinish, _isNetworkDrop, _countNetworkDrop, _loadAllFallback  tests: network-drop-quiet-log, scope-return-to-wo
toggleNav  L2569-2574  function
navLabelFor  L2576-2581  function
_isNetworkDrop  L2584-2586  function  tests: network-drop-quiet-log
_countNetworkDrop  L2588-2593  function  tests: network-drop-quiet-log
showPage  L2595-2614  function  calls: navLabelFor, toggleNav, renderErrorLog, loadWishlist, loadTradeAccessDefaults, loadAlertFlags, loadVendorTaskReviewQueue, loadVendorAccessRequests, loadSendTrack, loadInvoiceReview, loadQBQueue, loadQBMapping (+5)  tests: devlog-tools
renderDashboard  L2617-2633  function  calls: safeArray, triRank
triRank  L2638-2638  function
intakeAlertInfo  L2640-2646  function
intakeChip  L2647-2651  function  calls: intakeAlertInfo, esc
intakeDetailHTML  L2652-2660  function  calls: intakeAlertInfo, esc
intakeAckOpen  L2661-2664  function  calls: api, toast
triAnyStamped  L2665-2665  function  calls: safeArray
triChipHTML  L2666-2671  function  calls: esc, triAnyStamped
triageDetailHTML  L2672-2681  function  calls: esc
triageSetTier  L2682-2688  function  calls: api, toast, loadAll, openWODetail
woCard  L2690-2718  function  calls: safeArray, intakeChip, esc, stageBadgeHTML, afterSkipBadgeHTML, triChipHTML, awExtraBadgeHTML, fuBadgeHTML
populateFilterDropdowns  L2721-2747  function  calls: ownerOptionsHtml, sortPropsNumeric, safeArray
onPropertyFilterChange  L2749-2758  function  calls: safeArray, renderWOPage
toggleFilterPanel  L2760-2767  function  calls: populateFilterDropdowns, updateFilterBadge
filterUnassignedWOs  L2769-2779  function  calls: toggleFilterPanel, populateFilterDropdowns, updateFilterBadge, renderWOPage
stageBadgeHTML  L2783-2790  function  calls: esc
filterEstimatedWOs  L2792-2799  function  calls: updateFilterBadge, renderWOPage
clearWOFilters  L2801-2811  function  calls: updateFilterBadge, renderWOPage
updateFilterBadge  L2813-2824  function
renderWOPage  L2826-2910  function  calls: safeArray, triRank, updateFilterBadge, renderBundlingOpportunities
maybeOpenWOFromURL  L2917-2938  function  calls: showPage, openWODetail, openPropertyDetail
deliveryCreateUrl  L2942-2947  function  tests: delivery-ui
openCreateDelivery  L2948-2952  function  calls: deliveryCreateUrl
openWODetail  L2954-3438  function  calls: intakeAckOpen, openEditWOModal, intakeDetailHTML, triageDetailHTML, linkify, esc, hubHoldBadge, afterSkipBadgeHTML, woAfterSkipped, hubChecklistHtml, hubBillHtml, invBuilderHtml (+39)  tests: scope-return-to-wo, tenant-wo-settings-ui
bgIsOpenForDup  L3445-3447  function
openDupModal  L3448-3463  function  calls: safeArray, renderDupVendorOptions, paintDupNoVendor, updateDupPreview, closeModal, openModal
closeDupModal  L3464-3464  function  calls: toast, closeModal
renderDupVendorOptions  L3465-3471  function  calls: esc, updateDupPreview
toggleDupNoVendor  L3472-3472  function  calls: paintDupNoVendor, updateDupPreview
paintDupNoVendor  L3473-3479  function
updateDupPreview  L3480-3488  function  calls: safeArray, esc
submitDuplicate  L3489-3505  function  calls: toast, api, renderDupResult, loadAll, logError
renderDupResult  L3506-3538  function  calls: safeArray, esc
dupAgain  L3539-3543  function  calls: renderDupVendorOptions, paintDupNoVendor, updateDupPreview
dupOpenNew  L3544-3549  function  calls: closeModal, loadAll, openWODetail, logError, toast, go
loadHubBidGroup  L3552-3562  function  calls: api, esc, renderBidGroupPanel, logError
renderBidGroupPanel  L3564-3601  function  calls: safeArray, esc, chip
bgOpen  L3602-3602  function  calls: closeModal, openWODetail
bgSetBanner  L3603-3606  function
bgRefresh  L3607-3610  function  calls: loadHubBidGroup
bgUnlink  L3611-3625  function  calls: api, safeArray, bgSetBanner, esc, bgRefresh, loadAll, logError
bgCancelPreview  L3628-3641  function  calls: closeModal, openModal, api, renderBidCancelPreview, logError, esc
bgSmsLine  L3643-3654  function  calls: esc
bgResultRow  L3655-3662  function  calls: safeArray, esc, bgSmsLine
bgWinnerLine  L3663-3670  function  calls: esc, safeArray
bgTextSummary  L3671-3677  function  calls: safeArray, esc
renderBidCancelPreview  L3678-3694  function  calls: esc, safeArray, bgWinnerLine, bgTextSummary
bgToggleAck  L3695-3701  function
bgCancelConfirm  L3702-3724  function  calls: api, safeArray, bgWinnerLine, esc, bgSetBanner, loadAll, logError
bgCancelDone  L3725-3728  function  calls: closeModal, loadAll, openWODetail, logError, toast, go
openAssignModal  L3733-3764  function  calls: safeArray, renderAssignVendorOptions, closeModal, openModal, loadNearbyStrip, loadAssignSuggestions  tests: vendor-suggest
suggestPick  L3769-3771  function
suggestOptGroups  L3772-3777  function  calls: suggestPick, esc
loadAssignSuggestions  L3778-3808  function  calls: logError, api, safeArray, renderAssignVendorOptions  tests: vendor-suggest
renderAssignVendorOptions  L3809-3818  function  calls: suggestOptGroups  tests: vendor-suggest
filterAssignVendors  L3820-3825  function  calls: renderAssignVendorOptions
filterEWOVendors  L3827-3838  function  calls: safeArray
evDocDateValue  L3840-3844  function
vendorDocWarningLines  L3847-3860  function  calls: evDocDateValue
updateAssignPreview  L3861-3869  function  calls: vendorDocWarningLines
submitAssign  L3870-3888  function  calls: toast, api, closeModal, safeArray, renderWOPage, loadAll, logError  tests: vendor-doc-expiry, vendor-suggest
cancelWO  L3890-3895  function  calls: api, toast, closeModal, loadAll
statusWithPopup  L3899-3906  function  calls: api, notifyPopShow, go, safeArray  tests: wo-status-popup
updateWOStatus  L3907-3911  function  calls: statusWithPopup, toast, closeModal, loadAll, logError
openVendorTaskRequestModal  L3923-3934  function  calls: toast, safeArray, openModal
vtrOnTypeChange  L3935-3937  function
submitVendorTaskRequest  L3938-3957  function  calls: api, closeModal, toast, loadVendorTaskRequestsForWO
loadVendorTaskRequestsForWO  L3960-3971  function  calls: api, esc
requestFromVendor  L3973-3981  function  calls: api, toast
openVoidModal  L3984-3994  function  calls: closeModal, openModal
onVoidReasonChange  L3996-4001  function  calls: populateVoidCombineOptions
populateVoidCombineOptions  L4007-4016  function  calls: safeArray, esc
submitVoidWO  L4018-4039  function  calls: toast, api, closeModal, safeArray, renderWOPage, loadAll, logError
unvoidWO  L4041-4053  function  calls: api, toast, closeModal, safeArray, renderWOPage, loadAll, logError
openSplitModal  L4060-4071  function  calls: safeArray, toast, closeModal, openModal, renderSplitCards, loadSplitReassignRows
addSplitWO  L4073-4078  function  calls: toast, renderSplitCards, renderSplitReassignOptions
removeSplitWO  L4084-4095  function  calls: renderSplitCards, renderSplitReassignOptions
splitCardHtml  L4097-4120  function  calls: esc, tradeOptions, safeArray
renderSplitCards  L4122-4132  function  calls: safeArray, splitCardHtml
loadSplitReassignRows  L4134-4143  function  calls: api, safeArray, renderSplitReassignOptions
renderSplitReassignOptions  L4148-4175  function  calls: esc
submitSplitWO  L4177-4226  function  calls: safeArray, toast, api, closeModal, loadAll, logError
openShareWO  L4231-4261  function  calls: openModal, api, esc, renderShareMsg  tests: wo-share-send
renderShareMsg  L4262-4266  function
_shareStatus  L4267-4271  function
sendShareWO  L4275-4301  function  calls: _shareStatus, esc, api, toast  tests: wo-share-send
copyShare  L4302-4305  function  calls: toast  tests: wo-share-send
revokeShare  L4306-4313  function  calls: api, toast, openShareWO  tests: wo-share-send
openNewWOModal  L4315-4355  function  calls: sortPropsNumeric, safeArray, populatePropSelect, buildTimeWindowOpts, openModal  tests: wo-checklist-entry
woTradeChanged  L4364-4390  function  calls: safeArray, logError, api, suggestOptGroups  tests: vendor-suggest
woVendorOptChanged  L4391-4395  function  tests: vendor-suggest
openTenantSafetyScreen  L4397-4432  function  calls: toast, safeArray, resetNewWOSafetyModal, openModal  tests: cap-036-batch2-ui
checklistFromText  L4436-4444  function  tests: wo-checklist-entry
hubChecklistHtml  L4446-4461  function  calls: esc
markChecklistAllResolved  L4462-4477  function  calls: safeArray, toast, api, openWODetail, logError  tests: invoice-work-done
checklistToText  L4479-4482  function  tests: wo-checklist-entry
parseChecklistPaste  L4488-4497  function  tests: wo-checklist-entry
growDescArea  L4499-4499  function  tests: wo-checklist-entry
checklistRefresh  L4501-4506  function  tests: wo-checklist-entry
checklistAppendLines  L4509-4516  function  calls: checklistRefresh  tests: wo-checklist-entry
clQuickAdd  L4517-4523  function  calls: parseChecklistPaste, checklistAppendLines, toast  tests: wo-checklist-entry
clQuickKey  L4524-4526  function  calls: clQuickAdd  tests: wo-checklist-entry
clQuickPaste  L4527-4536  function  calls: parseChecklistPaste, checklistAppendLines, toast  tests: wo-checklist-entry
newWoSilentChanged  L4541-4548  function
notifyPopCancel  L4549-4549  function  calls: closeModal
notifyPopGo  L4550-4555  function  calls: notifyPopCancel, closeModal, go
notifyPopShow  L4556-4568  function  calls: esc, openModal
submitNewWO  L4569-4590  function  calls: toast, submitNewWOGo, api, notifyPopShow, safeArray, logError
submitNewWOGo  L4591-4637  function  calls: toast, api, checklistFromText, logError, fuLinkNextWO, loadAll, closeModal, showNewWOPhotoStep
fuJs  L4645-4645  function
fuWo  L4646-4646  function
fuDate  L4647-4647  function
fuFail  L4649-4655  function  calls: logError, esc, toast
fuLoadList  L4659-4670  function  calls: api, safeArray, fuRefreshChrome, logError
fuNeedsActionCount  L4671-4671  function
fuRefreshChrome  L4672-4679  function  calls: fuNeedsActionCount, renderWOPage, fuRenderList
fuBadgeHTML  L4681-4690  function  calls: esc
fuOpenPreview  L4693-4701  function  calls: fuWo, fuSetButtons, openModal, fuFetchPreview
fuSetButtons  L4702-4706  function
fuFetchPreview  L4707-4716  function  calls: api, fuRenderPreview, fuRenderDynamic, fuFail
fuVendorOpts  L4717-4719  function  calls: safeArray, esc
fuRenderPreview  L4720-4750  function  calls: esc, safeArray, fuVendorOpts, fuRenderDynamic
fuRenderDynamic  L4751-4765  function  calls: esc, safeArray
fuTypeChanged  L4766-4771  function  calls: fuFetchPreview
fuRepairChanged  L4772-4772  function  calls: fuChanged
fuChanged  L4773-4784  function  calls: fuFetchPreview, set
fuSendBody  L4785-4791  function
fuSend  L4792-4812  function  calls: fuSendBody, fuSetButtons, api, fuRenderDynamic, fuLoadList, fuRenderCard, fuCopy, fuLinkBox, closeModal, toast, esc, fuChanged (+2)
fuLinkBox  L4813-4813  function  calls: esc
fuCopy  L4814-4818  function  calls: toast
fuRenderCard  L4821-4831  function  calls: api, safeArray, fuFail
fuCardHTML  L4832-4866  function  calls: fuJs, safeArray, esc, fuDate
fuCopyLink  L4867-4872  function  calls: api, fuCopy, fuFail
fuClose  L4873-4880  function  calls: api, toast, fuLoadList, fuRenderCard, fuFail
fuStartNextWO  L4883-4899  function  calls: fuFail, closeModal, openNewWOModal, set, woPropertySelected, growDescArea, woVendorOptChanged, safeArray, esc
fuLinkNextWO  L4900-4902  function  calls: fuClose
fuOpenList  L4905-4905  function  calls: openModal, fuLoadList, fuRenderList
fuTab  L4906-4906  function  calls: fuRenderList
fuRenderList  L4907-4927  function  calls: esc, safeArray, fuJs, fuWo, fuDate
showNewWOPhotoStep  L4930-4945  function  calls: safeArray, buildPhotoSection, loadPortalAttachments, openModal, closeModal, resetNewWOSafetyModal
finishNewWOPhotos  L4946-4946  function  calls: closeModal, resetNewWOSafetyModal
resetNewWOSafetyModal  L4947-4953  function
renderPropertiesPage  L4956-5018  function  calls: sortPropsNumeric, safeArray, esc, propBadgesHtml, renderUnitCards
pdFalse  L5027-5027  function
pdProp  L5028-5028  function  calls: safeArray
pdLabel  L5029-5029  function
pdMsg  L5030-5035  function
pdFail  L5037-5041  function  calls: pdMsg, esc, toast, logError
pdBusy  L5042-5042  function
openPropertyDetail  L5044-5055  function  calls: pdProp, pdMsg, pdRenderTabs, openModal, pdLoad
pdLoad  L5056-5063  function  calls: api, pdLoadFailed, pdSortCandidates, pdRender
pdLoadFailed  L5064-5069  function  calls: logError, esc, pdMsg
pdSortCandidates  L5070-5073  function  calls: safeArray, sortPropsNumeric
pdRenderTabs  L5074-5078  function
pdRender  L5079-5086  function  calls: pdRenderTabs, pdSettingsHtml, pdInfoHtml, pdUnitsHtml, pdCleanupHtml, pdApplyRender, pdPickerFill, pdMergeRender
pdDirty  L5088-5092  function
pdLeaveOk  L5093-5093  function  calls: pdDirty
pdSettingsHtml  L5096-5109  function  calls: esc, pdCustomerHtml, pdDriveFolderHtml
pdDriveFolderHtml  L5111-5117  function  calls: pdProp, esc
pdToggleRow  L5118-5135  function  calls: safeArray, esc
pdSetToggle  L5136-5152  function  calls: pdRender, pdMsg, api, pdFail, pdProp, safeArray, toast, renderPropertiesPage, pdLoad
pdCustomerHtml  L5155-5161  function  calls: esc, safeArray
pdApplyRender  L5162-5191  function  calls: esc
pdApplyExcluded  L5192-5192  function
pdApplyPreview  L5193-5201  function  calls: pdApplyRender, api, pdApplyExcluded, pdFail
pdApplyConfirm  L5202-5219  function  calls: pdApplyRender, api, pdApplyExcluded, pdFail, safeArray, pdProp, pdMsg, toast, renderPropertiesPage, pdLoad
pdInfoField  L5222-5233  function  calls: esc, pdLabel
pdInfoHtml  L5234-5247  function  calls: esc, pdInfoField
pdInfoSave  L5248-5266  function  calls: toast, pdBusy, pdMsg, api, pdFail, pdProp, safeArray, pdRender, renderPropertiesPage
pdUnitsHtml  L5269-5290  function  calls: esc, pdFalse, safeArray, pdLabel
pdUnitSave  L5291-5309  function  calls: toast, pdBusy, pdMsg, api, pdFail, safeArray
pdPickerHtml  L5312-5315  function
pdPickerFill  L5316-5326  function  calls: esc, pdPickerChange
pdPickerChange  L5327-5331  function
pdCleanupHtml  L5332-5350  function  calls: esc, safeArray, pdPickerHtml
pdDupMark  L5351-5361  function  calls: api, pdFail, pdProp, toast, pdMsg, esc, renderPropertiesPage, pdLoad
pdDupRestore  L5362-5369  function  calls: api, pdFail, pdProp, toast, pdMsg, renderPropertiesPage, pdLoad
pdMergePreview  L5370-5381  function  calls: pdMergeRender, api, pdFail
pdMergeRender  L5382-5412  function  calls: esc, safeArray, pdLabel
pdMergeApply  L5413-5431  function  calls: pdMergeRender, api, pdFail, pdProp, toast, pdMsg, renderPropertiesPage, loadAll, pdLoad
pdAct  L5434-5453  function  calls: pdLeaveOk, closeModal, pdMsg, pdRender, pdLoad, pdSetToggle, pdApplyRender, pdApplyPreview, pdApplyConfirm, pdInfoSave, pdUnitSave, pdDupMark (+4)
pdChg  L5454-5461  function  calls: pdSetToggle, pdApplyRender, pdApplyPreview, pdPickerChange, pdMergeRender
document.addEventListener('click')  L5462-5466  callback  calls: pdAct
document.addEventListener('change')  L5467-5470  callback  calls: pdChg
document.addEventListener('input')  L5471-5474  callback  calls: pdPickerFill
propBadgesHtml  L5477-5490  function  calls: esc, pdFalse
togglePropUnits  L5492-5500  function
renderUnitCards  L5502-5550  function  calls: safeArray, singleFamilyCard, esc
singleFamilyCard  L5552-5565  function  calls: esc
openUnitDetail  L5568-5747  function  calls: safeArray, esc, openModal, loadUnitRecurring
loadVendorsW9  L5754-5762  function  calls: renderVendorsW9Section, api
renderVendorsW9Section  L5763-5784  function  calls: esc, loadVendorsW9, money, safeArray
renderVendorsPendingSection  L5785-5800  function  calls: safeArray, esc
approveVendorRequest  L5801-5806  function  calls: api, toast, loadAll
rejectVendorRequest  L5807-5813  function  calls: api, toast, loadAll
loadPortalAccess  L5818-5831  function  calls: api, safeArray, paRerender
paRerender  L5832-5835  function  calls: renderVendorsPage, renderTenantsPage, renderOwnersPage, toast
paNeedsFollowUp  L5836-5839  function
paBadge  L5840-5863  function  calls: esc
paSummary  L5864-5880  function  calls: esc, safeArray, n
renderVendorsPage  L5881-5935  function  calls: renderVendorsPendingSection, renderVendorsW9Section, loadPortalAccess, safeArray, paNeedsFollowUp, paSummary, esc, paBadge
openVendorPortalAs  L5942-5956  function  calls: api, toast  tests: vendor-admin-view
openPortalAs  L5962-5979  function  calls: api, toast  tests: portal-admin-view
loadVendorPerformance  L5985-6005  function  calls: api, esc, safeArray, renderVendorPerformanceTable
sortVendorPerf  L6007-6011  function  calls: renderVendorPerformanceTable
renderVendorPerformanceTable  L6013-6055  function  calls: safeArray, esc
loadVendorOnboardingGaps  L6062-6080  function  calls: api, esc, safeArray, renderVendorOnboardingTable
syncVendorsFromQbo  L6083-6121  function  calls: api, esc, safeArray, toast, loadVendorOnboardingGaps
renderVendorOnboardingTable  L6123-6144  function  calls: safeArray, esc
renderTenantsPage  L6147-6226  function  calls: ownerOptionsHtml, safeArray, tenantInsState, loadPortalAccess, paNeedsFollowUp, paSummary, esc, tenantInsTag, paBadge
setTenantPin  L6228-6237  function  calls: toast, api, loadAll
bulkSetPins  L6239-6256  function  calls: safeArray, toast, api, loadAll
renderInvoicesPage  L6259-6275  function  calls: safeArray
markInvoicePaid  L6276-6278  function  calls: api, toast, loadAll
apResetForm  L6284-6291  function  calls: apTypeChanged
apTypeChanged  L6293-6306  function
apUnitCountValue  L6307-6310  function
apValidate  L6311-6319  function
