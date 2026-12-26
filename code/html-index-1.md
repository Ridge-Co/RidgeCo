# html-index-1 - index.html lines 28-6192
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

window.addEventListener('pageshow')  L28-30  callback
dlLoadFailed  L1085-1102  function  calls: esc, logError, api  tests: devlog-tools
startsOpen  L1110-1110  function
$  L1111-1111  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+344)
note  L1112-1112  function  calls: logError  tests: ai-eval-checks, asset-recall, asset-seed-delivery, bill-to-note (+111)
storageFailed  L1113-1113  function  calls: $  tests: devlog-tools
lsGet  L1114-1114  function  calls: storageFailed
lsSet  L1115-1115  function  calls: storageFailed
readJSON  L1116-1120  function  calls: lsGet, note
safe  L1121-1121  function  calls: note  tests: admin-items-summarize-test, appointment-shift, bg-upload-queue, bill-number (+50)
slice  L1122-1122  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+370)
getPins  L1125-1125  function  calls: readJSON
tileByKey  L1126-1126  function
syncStars  L1127-1137  function  calls: getPins, slice
renderPins  L1138-1151  function  calls: $, getPins, tileByKey, note, syncStars
savedOpen  L1161-1161  function  calls: readJSON
restoreOpen  L1162-1168  function  calls: savedOpen, slice, startsOpen
allTiles.forEach#0  L1178-1181  callback
applySearch  L1183-1204  function  calls: savedOpen, slice, startsOpen, $, esc  tests: message-queue-page
['error-log-list','wishlist-list'].forEach#0  L1229-1229  callback  calls: $
listShows  L1233-1238  function  calls: $
['vtr-review-list','vendor-access-requests-list'].forEach#0  L1248-1248  callback  calls: $
esc  L2035-2035  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
internalFileUrl  L2044-2046  function
internalReceiptUrl  L2047-2052  function  calls: internalFileUrl
loadPricingConfig  L2061-2066  function  calls: api
invPadFor  L2069-2078  function  tests: instant-fee-pad-credit-sweep, pricing-model
calcTieredEstimate  L2082-2097  function  tests: pricing-model, scope-addons, scope-core, scope-price-override (+2)
tradeOptions  L2105-2117  function  calls: esc  tests: trade-map
tradeCheckboxes  L2118-2123  function  calls: esc
populateTradeControls  L2127-2142  function  calls: tradeOptions, tradeCheckboxes  tests: trade-map
safeArray  L2144-2144  function  tests: after-photo-skip, asset-outlook, pay-run, payables-old-unpaid-and-vendor-desc (+4)
ownerPersonName  L2152-2152  function
ownerLabel  L2153-2159  function  calls: ownerPersonName  tests: asset-outlook
ownerOptionsHtml  L2162-2172  function  calls: safeArray, ownerLabel, esc
goToWorkOrder  L2176-2180  function  calls: navigateTo, renderWOPage
navigateTo  L2182-2186  function  calls: showPage
buildTimeWindowOpts  L2188-2200  function
sortPropsNumeric  L2202-2209  function
populatePropSelect  L2212-2220  function  calls: safeArray
filterWOPropsNative  L2223-2236  function  calls: sortPropsNumeric, safeArray, populatePropSelect, woPropertySelected
woPropertySelected  L2238-2275  function  calls: safeArray, esc
filterEWOPropsNative  L2278-2291  function  calls: sortPropsNumeric, safeArray, populatePropSelect, ewoPropertySelected
ewoPropertySelected  L2293-2297  function  calls: ewoPopulateUnits, ewoPopulateTenants
doLogin  L2314-2350  function  calls: api, loadAll  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L2351-2351  callback  calls: doLogin
setTimeout#0  L2384-2412  callback  calls: api, loadAll
api  L2434-2473  function  calls: sheetsBusy  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
keyTypeLabel  L2517-2517  function
processNotificationsBackground  L2519-2521  function  calls: api
_loadAllFinish  L2525-2534  function  calls: renderDashboard, renderWOPage, renderPropertiesPage, renderVendorsPage, renderTenantsPage, renderInvoicesPage, renderOwnersPage, loadWishlist, fuLoadList, loadVendorAccessRequests, initWOClicks, initStatClicks (+2)
_loadAllFallback  L2550-2582  function  calls: api, logError, _isNetworkDrop, _countNetworkDrop, toast, _loadAllFinish
loadAll  L2584-2622  function  calls: populateTradeControls, loadPricingConfig, api, logError, _loadAllFinish, _isNetworkDrop, _countNetworkDrop, _loadAllFallback  tests: network-drop-quiet-log, scope-return-to-wo
toggleNav  L2624-2629  function
navLabelFor  L2631-2636  function
_isNetworkDrop  L2639-2641  function  tests: network-drop-quiet-log
_countNetworkDrop  L2643-2648  function  tests: network-drop-quiet-log
showPage  L2650-2671  function  calls: navLabelFor, toggleNav, renderErrorLog, loadWishlist, loadTradeAccessDefaults, loadAlertFlags, loadVendorTaskReviewQueue, loadVendorAccessRequests, loadSendTrack, loadInvoiceReview, loadQBQueue, loadQBMapping (+7)  tests: asset-outlook, devlog-tools
renderDashboard  L2674-2690  function  calls: safeArray, triRank
triRank  L2695-2695  function
intakeAlertInfo  L2697-2703  function
intakeChip  L2704-2708  function  calls: intakeAlertInfo, esc
intakeDetailHTML  L2709-2717  function  calls: intakeAlertInfo, esc
intakeAckOpen  L2718-2721  function  calls: api, toast
triAnyStamped  L2722-2722  function  calls: safeArray
triChipHTML  L2723-2728  function  calls: esc, triAnyStamped
triageDetailHTML  L2729-2738  function  calls: esc
triageSetTier  L2739-2745  function  calls: api, toast, loadAll, openWODetail
woCard  L2747-2775  function  calls: safeArray, intakeChip, woMuteBadge, esc, stageBadgeHTML, afterSkipBadgeHTML, triChipHTML, awExtraBadgeHTML, fuBadgeHTML
populateFilterDropdowns  L2778-2804  function  calls: ownerOptionsHtml, sortPropsNumeric, safeArray
onPropertyFilterChange  L2806-2815  function  calls: safeArray, renderWOPage
toggleFilterPanel  L2817-2824  function  calls: populateFilterDropdowns, updateFilterBadge
filterUnassignedWOs  L2826-2836  function  calls: toggleFilterPanel, populateFilterDropdowns, updateFilterBadge, renderWOPage
stageBadgeHTML  L2840-2847  function  calls: esc
filterEstimatedWOs  L2849-2856  function  calls: updateFilterBadge, renderWOPage
clearWOFilters  L2858-2868  function  calls: updateFilterBadge, renderWOPage
updateFilterBadge  L2870-2881  function
renderWOPage  L2883-2967  function  calls: safeArray, triRank, updateFilterBadge, renderBundlingOpportunities
maybeOpenWOFromURL  L2974-2995  function  calls: showPage, openWODetail, openPropertyDetail
deliveryCreateUrl  L2999-3004  function  tests: delivery-ui
openCreateDelivery  L3005-3009  function  calls: deliveryCreateUrl
openWODetail  L3011-3501  function  calls: intakeAckOpen, openEditWOModal, intakeDetailHTML, triageDetailHTML, linkify, esc, hubHoldBadge, afterSkipBadgeHTML, woAfterSkipped, hubChecklistHtml, hubBillHtml, invBuilderHtml (+43)  tests: asset-warranty, plate-reader, scope-return-to-wo, tenant-wo-settings-ui (+1)
bgIsOpenForDup  L3508-3510  function
openDupModal  L3511-3527  function  calls: safeArray, renderDupVendorOptions, paintDupNoVendor, updateDupPreview, closeModal, openModal
closeDupModal  L3528-3528  function  calls: toast, closeModal
renderDupVendorOptions  L3529-3535  function  calls: esc, updateDupPreview
toggleDupNoVendor  L3536-3536  function  calls: paintDupNoVendor, updateDupPreview
paintDupNoVendor  L3537-3543  function
updateDupPreview  L3544-3553  function  calls: safeArray, esc
submitDuplicate  L3554-3570  function  calls: toast, api, renderDupResult, loadAll, logError
renderDupResult  L3571-3603  function  calls: safeArray, esc
dupAgain  L3604-3608  function  calls: renderDupVendorOptions, paintDupNoVendor, updateDupPreview
dupOpenNew  L3609-3614  function  calls: closeModal, loadAll, openWODetail, logError, toast, go
loadHubBidGroup  L3617-3627  function  calls: api, esc, renderBidGroupPanel, logError
renderBidGroupPanel  L3629-3666  function  calls: safeArray, esc, chip
bgOpen  L3667-3667  function  calls: closeModal, openWODetail
bgSetBanner  L3668-3671  function
bgRefresh  L3672-3675  function  calls: loadHubBidGroup
bgUnlink  L3676-3690  function  calls: api, safeArray, bgSetBanner, esc, bgRefresh, loadAll, logError
bgCancelPreview  L3693-3706  function  calls: closeModal, openModal, api, renderBidCancelPreview, logError, esc
bgSmsLine  L3708-3719  function  calls: esc
bgResultRow  L3720-3727  function  calls: safeArray, esc, bgSmsLine
bgWinnerLine  L3728-3735  function  calls: esc, safeArray
bgTextSummary  L3736-3742  function  calls: safeArray, esc
renderBidCancelPreview  L3743-3759  function  calls: esc, safeArray, bgWinnerLine, bgTextSummary
bgToggleAck  L3760-3766  function
bgCancelConfirm  L3767-3789  function  calls: api, safeArray, bgWinnerLine, esc, bgSetBanner, loadAll, logError
bgCancelDone  L3790-3793  function  calls: closeModal, loadAll, openWODetail, logError, toast, go
openAssignModal  L3798-3830  function  calls: safeArray, assignNotifyChanged, renderAssignVendorOptions, closeModal, openModal, loadNearbyStrip, loadAssignSuggestions  tests: vendor-suggest
suggestPick  L3835-3837  function
suggestOptGroups  L3838-3843  function  calls: suggestPick, esc
loadAssignSuggestions  L3844-3874  function  calls: logError, api, safeArray, renderAssignVendorOptions  tests: vendor-suggest
renderAssignVendorOptions  L3875-3884  function  calls: suggestOptGroups  tests: vendor-suggest
filterAssignVendors  L3886-3891  function  calls: renderAssignVendorOptions
filterEWOVendors  L3893-3904  function  calls: safeArray
evDocDateValue  L3906-3910  function
vendorDocWarningLines  L3913-3926  function  calls: evDocDateValue
assignNotifyChanged  L3928-3932  function  calls: updateAssignPreview
assignQuietReason  L3934-3941  function  calls: safeArray, woMuteList
updateAssignPreview  L3942-3950  function  calls: assignQuietReason, vendorDocWarningLines
submitAssign  L3951-3970  function  calls: toast, api, closeModal, safeArray, renderWOPage, loadAll, logError  tests: vendor-doc-expiry, vendor-suggest
cancelWO  L3972-3977  function  calls: api, toast, closeModal, loadAll
statusWithPopup  L3981-3988  function  calls: api, notifyPopShow, go, safeArray  tests: wo-status-popup
updateWOStatus  L3989-3993  function  calls: statusWithPopup, toast, closeModal, loadAll, logError
openVendorTaskRequestModal  L4005-4016  function  calls: toast, safeArray, openModal
vtrOnTypeChange  L4017-4019  function
submitVendorTaskRequest  L4020-4039  function  calls: api, closeModal, toast, loadVendorTaskRequestsForWO
loadVendorTaskRequestsForWO  L4042-4053  function  calls: api, esc
requestFromVendor  L4055-4063  function  calls: api, toast
openVoidModal  L4066-4076  function  calls: closeModal, openModal
onVoidReasonChange  L4078-4083  function  calls: populateVoidCombineOptions
populateVoidCombineOptions  L4089-4098  function  calls: safeArray, esc
submitVoidWO  L4100-4121  function  calls: toast, api, closeModal, safeArray, renderWOPage, loadAll, logError
unvoidWO  L4123-4135  function  calls: api, toast, closeModal, safeArray, renderWOPage, loadAll, logError
openSplitModal  L4142-4153  function  calls: safeArray, toast, closeModal, openModal, renderSplitCards, loadSplitReassignRows
addSplitWO  L4155-4160  function  calls: toast, renderSplitCards, renderSplitReassignOptions
removeSplitWO  L4166-4177  function  calls: renderSplitCards, renderSplitReassignOptions
splitCardHtml  L4179-4202  function  calls: esc, tradeOptions, safeArray
renderSplitCards  L4204-4214  function  calls: safeArray, splitCardHtml
loadSplitReassignRows  L4216-4231  function  calls: api, esc, safeArray, renderSplitReassignOptions  tests: vendor-invoice-v2-hub
renderSplitReassignOptions  L4236-4263  function  calls: esc
submitSplitWO  L4265-4314  function  calls: safeArray, toast, api, closeModal, loadAll, logError
openShareWO  L4319-4349  function  calls: openModal, api, esc, renderShareMsg  tests: wo-share-send
renderShareMsg  L4350-4354  function
_shareStatus  L4355-4359  function
sendShareWO  L4363-4389  function  calls: _shareStatus, esc, api, toast  tests: wo-share-send
copyShare  L4390-4393  function  calls: toast  tests: wo-share-send
revokeShare  L4394-4401  function  calls: api, toast, openShareWO  tests: wo-share-send
openNewWOModal  L4403-4443  function  calls: sortPropsNumeric, safeArray, populatePropSelect, buildTimeWindowOpts, openModal  tests: wo-checklist-entry
woTradeChanged  L4452-4478  function  calls: safeArray, logError, api, suggestOptGroups  tests: vendor-suggest
woVendorOptChanged  L4479-4483  function  tests: vendor-suggest
openTenantSafetyScreen  L4485-4522  function  calls: toast, safeArray, resetNewWOSafetyModal, openModal  tests: cap-036-batch2-ui
checklistFromText  L4526-4538  function  tests: checklist-merge, wo-checklist-entry
hubChecklistHtml  L4540-4555  function  calls: esc
markChecklistAllResolved  L4556-4572  function  calls: safeArray, toast, api, openWODetail, logError  tests: invoice-work-done
checklistToText  L4574-4577  function  tests: wo-checklist-entry
parseChecklistPaste  L4583-4592  function  tests: wo-checklist-entry
growDescArea  L4594-4594  function  tests: wo-checklist-entry
checklistRefresh  L4596-4601  function  tests: wo-checklist-entry
checklistAppendLines  L4604-4611  function  calls: checklistRefresh  tests: wo-checklist-entry
clQuickAdd  L4612-4618  function  calls: parseChecklistPaste, checklistAppendLines, toast  tests: wo-checklist-entry
clQuickKey  L4619-4621  function  calls: clQuickAdd  tests: wo-checklist-entry
clQuickPaste  L4622-4631  function  calls: parseChecklistPaste, checklistAppendLines, toast  tests: wo-checklist-entry
newWoSilentChanged  L4636-4644  function
newWoMute  L4645-4645  function  tests: wo-who-gets-messages
notifyPopCancel  L4646-4646  function  calls: closeModal
notifyPopGo  L4647-4652  function  calls: notifyPopCancel, closeModal, go
notifyPopShow  L4653-4665  function  calls: esc, openModal
submitNewWO  L4666-4687  function  calls: toast, submitNewWOGo, api, newWoMute, notifyPopShow, safeArray, logError
submitNewWOGo  L4688-4734  function  calls: toast, api, checklistFromText, newWoMute, logError, fuLinkNextWO, loadAll, closeModal, showNewWOPhotoStep
fuJs  L4742-4742  function
fuWo  L4743-4743  function
fuDate  L4744-4744  function
fuFail  L4746-4752  function  calls: logError, esc, toast
fuLoadList  L4756-4767  function  calls: api, safeArray, fuRefreshChrome, logError
fuNeedsActionCount  L4768-4768  function
fuRefreshChrome  L4769-4776  function  calls: fuNeedsActionCount, renderWOPage, fuRenderList
fuBadgeHTML  L4778-4787  function  calls: esc
fuOpenPreview  L4790-4798  function  calls: fuWo, fuSetButtons, openModal, fuFetchPreview
fuSetButtons  L4799-4803  function
fuFetchPreview  L4804-4813  function  calls: api, fuRenderPreview, fuRenderDynamic, fuFail
fuVendorOpts  L4814-4816  function  calls: safeArray, esc
fuRenderPreview  L4817-4847  function  calls: esc, safeArray, fuVendorOpts, fuRenderDynamic
fuRenderDynamic  L4848-4862  function  calls: esc, safeArray
fuTypeChanged  L4863-4868  function  calls: fuFetchPreview
fuRepairChanged  L4869-4869  function  calls: fuChanged
fuChanged  L4870-4881  function  calls: fuFetchPreview, set
fuSendBody  L4882-4888  function
fuSend  L4889-4909  function  calls: fuSendBody, fuSetButtons, api, fuRenderDynamic, fuLoadList, fuRenderCard, fuCopy, fuLinkBox, closeModal, toast, esc, fuChanged (+2)
fuLinkBox  L4910-4910  function  calls: esc
fuCopy  L4911-4915  function  calls: toast
fuRenderCard  L4918-4928  function  calls: api, safeArray, fuFail  tests: asset-warranty
fuCardHTML  L4929-4963  function  calls: fuJs, safeArray, esc, fuDate
fuCopyLink  L4964-4969  function  calls: api, fuCopy, fuFail
fuClose  L4970-4977  function  calls: api, toast, fuLoadList, fuRenderCard, fuFail
fuStartNextWO  L4980-4996  function  calls: fuFail, closeModal, openNewWOModal, set, woPropertySelected, growDescArea, woVendorOptChanged, safeArray, esc
fuLinkNextWO  L4997-4999  function  calls: fuClose
fuOpenList  L5002-5002  function  calls: openModal, fuLoadList, fuRenderList
fuTab  L5003-5003  function  calls: fuRenderList
fuRenderList  L5004-5024  function  calls: esc, safeArray, fuJs, fuWo, fuDate
showNewWOPhotoStep  L5027-5042  function  calls: safeArray, buildPhotoSection, loadPortalAttachments, openModal, closeModal, resetNewWOSafetyModal
finishNewWOPhotos  L5043-5043  function  calls: closeModal, resetNewWOSafetyModal
resetNewWOSafetyModal  L5044-5050  function
renderPropertiesPage  L5053-5115  function  calls: sortPropsNumeric, safeArray, esc, propBadgesHtml, renderUnitCards
pdFalse  L5124-5124  function
pdProp  L5125-5125  function  calls: safeArray
pdLabel  L5126-5126  function
pdMsg  L5127-5132  function
pdFail  L5134-5138  function  calls: pdMsg, esc, toast, logError
pdBusy  L5139-5139  function
openPropertyDetail  L5141-5152  function  calls: pdProp, pdMsg, pdRenderTabs, openModal, pdLoad  tests: property-duplicate-sweep
pdLoad  L5153-5160  function  calls: api, pdLoadFailed, pdSortCandidates, pdRender  tests: property-duplicate-sweep
pdLoadFailed  L5161-5166  function  calls: logError, esc, pdMsg
pdSortCandidates  L5167-5170  function  calls: safeArray, sortPropsNumeric
pdRenderTabs  L5171-5175  function
pdRender  L5176-5183  function  calls: pdRenderTabs, pdSettingsHtml, pdInfoHtml, pdUnitsHtml, pdCleanupHtml, pdApplyRender, pdPickerFill, pdMergeRender
pdDirty  L5185-5189  function
pdLeaveOk  L5190-5190  function  calls: pdDirty
pdSettingsHtml  L5193-5206  function  calls: esc, pdCustomerHtml, pdDriveFolderHtml
pdDriveFolderHtml  L5208-5214  function  calls: pdProp, esc
pdToggleRow  L5215-5232  function  calls: safeArray, esc
pdSetToggle  L5233-5249  function  calls: pdRender, pdMsg, api, pdFail, pdProp, safeArray, toast, renderPropertiesPage, pdLoad
pdCustomerHtml  L5252-5258  function  calls: esc, safeArray
pdApplyRender  L5259-5288  function  calls: esc
pdApplyExcluded  L5289-5289  function
pdApplyPreview  L5290-5298  function  calls: pdApplyRender, api, pdApplyExcluded, pdFail
pdApplyConfirm  L5299-5316  function  calls: pdApplyRender, api, pdApplyExcluded, pdFail, safeArray, pdProp, pdMsg, toast, renderPropertiesPage, pdLoad
pdInfoField  L5319-5330  function  calls: esc, pdLabel
pdInfoHtml  L5331-5344  function  calls: esc, pdInfoField
pdInfoSave  L5345-5363  function  calls: toast, pdBusy, pdMsg, api, pdFail, pdProp, safeArray, pdRender, renderPropertiesPage
pdUnitsHtml  L5366-5387  function  calls: esc, pdFalse, safeArray, pdLabel
pdUnitSave  L5388-5406  function  calls: toast, pdBusy, pdMsg, api, pdFail, safeArray
pdPickerHtml  L5409-5412  function
pdPickerFill  L5413-5424  function  calls: esc, pdPickerChange
pdPickerChange  L5425-5429  function
pdCleanupHtml  L5430-5448  function  calls: esc, safeArray, pdPickerHtml
pdDupMark  L5449-5459  function  calls: api, pdFail, pdProp, toast, pdMsg, esc, renderPropertiesPage, pdLoad
pdDupRestore  L5460-5467  function  calls: api, pdFail, pdProp, toast, pdMsg, renderPropertiesPage, pdLoad
pdMergePreview  L5468-5479  function  calls: pdMergeRender, api, pdFail  tests: property-duplicate-sweep
pdMergeRender  L5480-5510  function  calls: esc, safeArray, pdLabel
pdMergeApply  L5511-5529  function  calls: pdMergeRender, api, pdFail, pdProp, toast, pdMsg, renderPropertiesPage, loadAll, pdLoad
pdAct  L5532-5551  function  calls: pdLeaveOk, closeModal, pdMsg, pdRender, pdLoad, pdSetToggle, pdApplyRender, pdApplyPreview, pdApplyConfirm, pdInfoSave, pdUnitSave, pdDupMark (+4)
pdChg  L5552-5559  function  calls: pdSetToggle, pdApplyRender, pdApplyPreview, pdPickerChange, pdMergeRender
document.addEventListener('click')  L5560-5564  callback  calls: pdAct
document.addEventListener('change')  L5565-5568  callback  calls: pdChg
document.addEventListener('input')  L5569-5572  callback  calls: pdPickerFill
propBadgesHtml  L5575-5588  function  calls: esc, pdFalse
togglePropUnits  L5590-5598  function
renderUnitCards  L5600-5648  function  calls: safeArray, singleFamilyCard, esc
singleFamilyCard  L5650-5663  function  calls: esc
openUnitDetail  L5666-5845  function  calls: safeArray, esc, openModal, loadUnitRecurring
loadVendorsW9  L5852-5860  function  calls: renderVendorsW9Section, api
renderVendorsW9Section  L5861-5882  function  calls: esc, loadVendorsW9, money, safeArray
renderVendorsPendingSection  L5883-5898  function  calls: safeArray, esc
approveVendorRequest  L5899-5904  function  calls: api, toast, loadAll
rejectVendorRequest  L5905-5911  function  calls: api, toast, loadAll
loadPortalAccess  L5916-5929  function  calls: api, safeArray, paRerender
paRerender  L5930-5933  function  calls: renderVendorsPage, renderTenantsPage, renderOwnersPage, toast
paNeedsFollowUp  L5934-5937  function
paBadge  L5938-5961  function  calls: esc
paSummary  L5962-5978  function  calls: esc, safeArray, n
renderVendorsPage  L5979-6033  function  calls: renderVendorsPendingSection, renderVendorsW9Section, loadPortalAccess, safeArray, paNeedsFollowUp, paSummary, esc, paBadge
openVendorPortalAs  L6040-6054  function  calls: api, toast  tests: vendor-admin-view
openPortalAs  L6060-6077  function  calls: api, toast  tests: portal-admin-view
loadVendorPerformance  L6083-6103  function  calls: api, esc, safeArray, renderVendorPerformanceTable
assetOwnerName  L6116-6120  function  calls: safeArray, ownerLabel  tests: asset-outlook
assetOutlookCardHTML  L6121-6134  function  calls: esc, assetOwnerName  tests: asset-outlook
assetOutlookRender  L6135-6162  function  calls: safeArray, esc  tests: asset-outlook
assetOutlookFilters  L6163-6171  function  calls: safeArray, assetOwnerName, esc  tests: asset-outlook
assetOutlookLifeEditorHTML  L6172-6181  function  calls: safeArray, esc  tests: asset-outlook
assetOutlookLifeValue  L6183-6192  function  tests: asset-outlook
