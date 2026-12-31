# html-index-1 - index.html lines 38-6070
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

window.addEventListener('pageshow')  L38-40  callback
dlLoadFailed  L1101-1118  function  calls: esc, logError, api  tests: devlog-tools
startsOpen  L1126-1126  function
$  L1127-1127  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+356)
note  L1128-1128  function  calls: logError  tests: ai-eval-checks, asset-recall, asset-seed-delivery, bill-to-note (+113)
storageFailed  L1129-1129  function  calls: $  tests: devlog-tools
lsGet  L1130-1130  function  calls: storageFailed
lsSet  L1131-1131  function  calls: storageFailed
readJSON  L1132-1136  function  calls: lsGet, note
safe  L1137-1137  function  calls: note  tests: admin-items-summarize-test, appointment-shift, bg-upload-queue, bill-number (+50)
slice  L1138-1138  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+386)
getPins  L1141-1141  function  calls: readJSON
tileByKey  L1142-1142  function
syncStars  L1143-1153  function  calls: getPins, slice
renderPins  L1154-1167  function  calls: $, getPins, tileByKey, note, syncStars
savedOpen  L1177-1177  function  calls: readJSON
restoreOpen  L1178-1184  function  calls: savedOpen, slice, startsOpen
allTiles.forEach#0  L1194-1197  callback
applySearch  L1199-1220  function  calls: savedOpen, slice, startsOpen, $, esc  tests: message-queue-page
['error-log-list','wishlist-list'].forEach#0  L1245-1245  callback  calls: $
listShows  L1249-1254  function  calls: $
['vtr-review-list','vendor-access-requests-list'].forEach#0  L1264-1264  callback  calls: $
esc  L2055-2055  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+28)
internalFileUrl  L2064-2066  function
internalReceiptUrl  L2067-2072  function  calls: internalFileUrl
loadPricingConfig  L2081-2086  function  calls: api
invPadFor  L2089-2098  function  tests: instant-fee-pad-credit-sweep, pricing-model
calcTieredEstimate  L2102-2117  function  tests: pricing-model, scope-addons, scope-core, scope-price-override (+2)
tradeOptions  L2125-2137  function  calls: esc  tests: trade-map
tradeCheckboxes  L2138-2143  function  calls: esc
populateTradeControls  L2147-2162  function  calls: tradeOptions, tradeCheckboxes  tests: trade-map
safeArray  L2164-2164  function  tests: after-photo-skip, asset-outlook, open-wo-link-filters, pay-run (+6)
ownerPersonName  L2172-2172  function
ownerLabel  L2173-2179  function  calls: ownerPersonName  tests: asset-outlook
ownerOptionsHtml  L2182-2192  function  calls: safeArray, ownerLabel, esc
goToWorkOrder  L2198-2206  function  calls: navigateTo, clearWOFilters, safeArray, renderWOPage  tests: open-wo-link-filters
navigateTo  L2208-2212  function  calls: showPage  tests: open-wo-link-filters
buildTimeWindowOpts  L2214-2226  function
sortPropsNumeric  L2228-2235  function
populatePropSelect  L2238-2246  function  calls: safeArray
filterWOPropsNative  L2249-2262  function  calls: sortPropsNumeric, safeArray, populatePropSelect, woPropertySelected
woPropertySelected  L2264-2303  function  calls: safeArray, esc
filterEWOPropsNative  L2306-2319  function  calls: sortPropsNumeric, safeArray, populatePropSelect, ewoPropertySelected
ewoPropertySelected  L2321-2325  function  calls: ewoPopulateUnits, ewoPopulateTenants
doLogin  L2342-2378  function  calls: api, loadAll  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L2379-2379  callback  calls: doLogin
setTimeout#0  L2412-2440  callback  calls: api, loadAll
api  L2462-2501  function  calls: sheetsBusy  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+89)
keyTypeLabel  L2545-2545  function
processNotificationsBackground  L2547-2549  function  calls: api
_loadAllFinish  L2553-2562  function  calls: renderDashboard, renderWOPage, renderPropertiesPage, renderVendorsPage, renderTenantsPage, renderInvoicesPage, renderOwnersPage, loadWishlist, fuLoadList, loadVendorAccessRequests, initWOClicks, initStatClicks (+2)
_loadAllFallback  L2578-2610  function  calls: api, logError, _isNetworkDrop, _countNetworkDrop, toast, _loadAllFinish
loadAll  L2612-2651  function  calls: populateTradeControls, loadPricingConfig, api, logError, _loadAllFinish, _isNetworkDrop, _countNetworkDrop, _loadAllFallback  tests: network-drop-quiet-log, scope-return-to-wo
toggleNav  L2653-2658  function
navLabelFor  L2660-2665  function
_isNetworkDrop  L2668-2670  function  tests: network-drop-quiet-log
_countNetworkDrop  L2672-2677  function  tests: network-drop-quiet-log
showPage  L2679-2700  function  calls: navLabelFor, toggleNav, renderErrorLog, loadWishlist, loadTradeAccessDefaults, loadAlertFlags, loadVendorTaskReviewQueue, loadVendorAccessRequests, loadSendTrack, loadInvoiceReview, loadQBQueue, loadQBMapping (+7)  tests: asset-outlook, devlog-tools
renderDashboard  L2703-2719  function  calls: safeArray, triRank
triRank  L2724-2724  function
intakeAlertInfo  L2726-2732  function
intakeChip  L2733-2737  function  calls: intakeAlertInfo, esc
intakeDetailHTML  L2738-2746  function  calls: intakeAlertInfo, esc
intakeAckOpen  L2747-2750  function  calls: api, toast
triAnyStamped  L2751-2751  function  calls: safeArray
triChipHTML  L2752-2757  function  calls: esc, triAnyStamped
triageDetailHTML  L2758-2767  function  calls: esc
triageSetTier  L2768-2774  function  calls: api, toast, loadAll, openWODetail
woCard  L2776-2806  function  calls: safeArray, intakeChip, woMuteBadge, esc, stageBadgeHTML, propBillBadgeHTML, afterSkipBadgeHTML, hubDraftMarks, triChipHTML, awExtraBadgeHTML, fuBadgeHTML
populateFilterDropdowns  L2809-2835  function  calls: ownerOptionsHtml, sortPropsNumeric, safeArray
onPropertyFilterChange  L2837-2846  function  calls: safeArray, renderWOPage
toggleFilterPanel  L2848-2855  function  calls: populateFilterDropdowns, updateFilterBadge
filterUnassignedWOs  L2857-2867  function  calls: toggleFilterPanel, populateFilterDropdowns, updateFilterBadge, renderWOPage
propBillRows  L2874-2876  function  calls: safeArray
propBillFor  L2878-2881  function  calls: propBillRows
propMoney  L2882-2882  function
propWorkDone  L2883-2883  function
propBillState  L2885-2891  function  calls: propBillFor, propWorkDone
propBillText  L2892-2895  function  calls: propMoney, safeArray
propBillBadgeHTML  L2896-2900  function  calls: propBillState, esc, propBillText, propBillFor
propBillAction  L2901-2904  function  calls: safeArray, propMoney
propBillUrl  L2905-2905  function
propBillDetailHTML  L2907-2914  function  calls: propBillFor, propBillState, safeArray, esc, propMoney, propBillText, propBillUrl, propBillAction
loadProposalBilling  L2915-2922  function  calls: api, logError
filterFinalToBill  L2923-2928  function  calls: updateFilterBadge, renderWOPage
stageBadgeHTML  L2930-2937  function  calls: esc
filterEstimatedWOs  L2939-2946  function  calls: updateFilterBadge, renderWOPage
clearWOFilters  L2948-2958  function  calls: updateFilterBadge, renderWOPage  tests: open-wo-link-filters
updateFilterBadge  L2960-2971  function  tests: open-wo-link-filters
renderWOPage  L2973-3066  function  calls: safeArray, propBillState, propBillFor, triRank, updateFilterBadge, renderBundlingOpportunities  tests: open-wo-link-filters
maybeOpenWOFromURL  L3073-3094  function  calls: showPage, openWODetail, openPropertyDetail
deliveryCreateUrl  L3098-3103  function  tests: delivery-ui
openCreateDelivery  L3104-3108  function  calls: deliveryCreateUrl
openWODetail  L3110-3601  function  calls: intakeAckOpen, openEditWOModal, intakeDetailHTML, triageDetailHTML, linkify, esc, hubHoldBadge, propBillDetailHTML, afterSkipBadgeHTML, woAfterSkipped, hubChecklistHtml, hubBillHtml (+44)  tests: asset-warranty, plate-reader, scope-return-to-wo, tenant-wo-settings-ui (+1)
bgIsOpenForDup  L3608-3610  function
openDupModal  L3611-3627  function  calls: safeArray, renderDupVendorOptions, paintDupNoVendor, updateDupPreview, closeModal, openModal
closeDupModal  L3628-3628  function  calls: toast, closeModal
renderDupVendorOptions  L3629-3635  function  calls: esc, updateDupPreview
toggleDupNoVendor  L3636-3636  function  calls: paintDupNoVendor, updateDupPreview
paintDupNoVendor  L3637-3643  function
updateDupPreview  L3644-3653  function  calls: safeArray, esc
submitDuplicate  L3654-3670  function  calls: toast, api, renderDupResult, loadAll, logError
renderDupResult  L3671-3703  function  calls: safeArray, esc
dupAgain  L3704-3708  function  calls: renderDupVendorOptions, paintDupNoVendor, updateDupPreview
dupOpenNew  L3709-3714  function  calls: closeModal, loadAll, openWODetail, logError, toast, go
loadHubBidGroup  L3717-3727  function  calls: api, esc, renderBidGroupPanel, logError
renderBidGroupPanel  L3729-3766  function  calls: safeArray, esc, chip
bgOpen  L3767-3767  function  calls: closeModal, openWODetail
bgSetBanner  L3768-3771  function
bgRefresh  L3772-3775  function  calls: loadHubBidGroup
bgUnlink  L3776-3790  function  calls: api, safeArray, bgSetBanner, esc, bgRefresh, loadAll, logError
bgCancelPreview  L3793-3806  function  calls: closeModal, openModal, api, renderBidCancelPreview, logError, esc
bgSmsLine  L3808-3819  function  calls: esc
bgResultRow  L3820-3827  function  calls: safeArray, esc, bgSmsLine
bgWinnerLine  L3828-3835  function  calls: esc, safeArray
bgTextSummary  L3836-3842  function  calls: safeArray, esc
renderBidCancelPreview  L3843-3859  function  calls: esc, safeArray, bgWinnerLine, bgTextSummary
bgToggleAck  L3860-3866  function
bgCancelConfirm  L3867-3889  function  calls: api, safeArray, bgWinnerLine, esc, bgSetBanner, loadAll, logError
bgCancelDone  L3890-3893  function  calls: closeModal, loadAll, openWODetail, logError, toast, go
openAssignModal  L3898-3930  function  calls: safeArray, assignNotifyChanged, renderAssignVendorOptions, closeModal, openModal, loadNearbyStrip, loadAssignSuggestions  tests: vendor-suggest
suggestPick  L3935-3937  function
suggestOptGroups  L3938-3943  function  calls: suggestPick, esc
loadAssignSuggestions  L3944-3974  function  calls: logError, api, safeArray, renderAssignVendorOptions  tests: vendor-suggest
renderAssignVendorOptions  L3975-3984  function  calls: suggestOptGroups  tests: vendor-suggest
filterAssignVendors  L3986-3991  function  calls: renderAssignVendorOptions
filterEWOVendors  L3993-4004  function  calls: safeArray
evDocDateValue  L4006-4010  function
vendorDocWarningLines  L4013-4026  function  calls: evDocDateValue
assignNotifyChanged  L4028-4032  function  calls: updateAssignPreview
assignQuietReason  L4034-4041  function  calls: safeArray, woMuteList
updateAssignPreview  L4042-4050  function  calls: assignQuietReason, vendorDocWarningLines
submitAssign  L4051-4070  function  calls: toast, api, closeModal, safeArray, renderWOPage, loadAll, logError  tests: vendor-doc-expiry, vendor-suggest
cancelWO  L4072-4077  function  calls: api, toast, closeModal, loadAll
statusWithPopup  L4081-4091  function  calls: api, notifyPopShow, go, safeArray  tests: wo-status-popup
updateWOStatus  L4092-4096  function  calls: statusWithPopup, toast, closeModal, loadAll, logError
openVendorTaskRequestModal  L4108-4119  function  calls: toast, safeArray, openModal
vtrOnTypeChange  L4120-4122  function
submitVendorTaskRequest  L4123-4142  function  calls: api, closeModal, toast, loadVendorTaskRequestsForWO
loadVendorTaskRequestsForWO  L4145-4156  function  calls: api, esc
requestFromVendor  L4158-4166  function  calls: api, toast
openVoidModal  L4169-4179  function  calls: closeModal, openModal
onVoidReasonChange  L4181-4186  function  calls: populateVoidCombineOptions
populateVoidCombineOptions  L4192-4201  function  calls: safeArray, esc
submitVoidWO  L4203-4224  function  calls: toast, api, closeModal, safeArray, renderWOPage, loadAll, logError
unvoidWO  L4226-4238  function  calls: api, toast, closeModal, safeArray, renderWOPage, loadAll, logError
openSplitModal  L4245-4256  function  calls: safeArray, toast, closeModal, openModal, renderSplitCards, loadSplitReassignRows
addSplitWO  L4258-4263  function  calls: toast, renderSplitCards, renderSplitReassignOptions
removeSplitWO  L4269-4280  function  calls: renderSplitCards, renderSplitReassignOptions
splitCardHtml  L4282-4305  function  calls: esc, tradeOptions, safeArray
renderSplitCards  L4307-4317  function  calls: safeArray, splitCardHtml
loadSplitReassignRows  L4319-4334  function  calls: api, esc, safeArray, renderSplitReassignOptions  tests: vendor-invoice-v2-hub
renderSplitReassignOptions  L4339-4366  function  calls: esc
submitSplitWO  L4368-4417  function  calls: safeArray, toast, api, closeModal, loadAll, logError
openShareWO  L4422-4452  function  calls: openModal, api, esc, renderShareMsg  tests: wo-share-send
renderShareMsg  L4453-4457  function
_shareStatus  L4458-4462  function
sendShareWO  L4466-4492  function  calls: _shareStatus, esc, api, toast  tests: wo-share-send
copyShare  L4493-4496  function  calls: toast  tests: wo-share-send
revokeShare  L4497-4504  function  calls: api, toast, openShareWO  tests: wo-share-send
openNewWOModal  L4506-4547  function  calls: sortPropsNumeric, safeArray, populatePropSelect, buildTimeWindowOpts, openModal  tests: wo-checklist-entry
woTradeChanged  L4556-4583  function  calls: safeArray, logError, api, suggestOptGroups  tests: vendor-suggest
woVendorOptChanged  L4584-4588  function  tests: vendor-suggest
openTenantSafetyScreen  L4590-4628  function  calls: toast, safeArray, resetNewWOSafetyModal, openModal  tests: cap-036-batch2-ui
checklistFromText  L4632-4644  function  tests: checklist-merge, wo-checklist-entry
hubChecklistHtml  L4646-4661  function  calls: esc
markChecklistAllResolved  L4662-4678  function  calls: safeArray, toast, api, openWODetail, logError  tests: invoice-work-done
checklistToText  L4680-4683  function  tests: wo-checklist-entry
parseChecklistPaste  L4689-4698  function  tests: wo-checklist-entry
growDescArea  L4700-4700  function  tests: wo-checklist-entry
checklistRefresh  L4702-4707  function  tests: wo-checklist-entry
checklistAppendLines  L4710-4717  function  calls: checklistRefresh  tests: wo-checklist-entry
clQuickAdd  L4718-4724  function  calls: parseChecklistPaste, checklistAppendLines, toast  tests: wo-checklist-entry
clQuickKey  L4725-4727  function  calls: clQuickAdd  tests: wo-checklist-entry
clQuickPaste  L4728-4737  function  calls: parseChecklistPaste, checklistAppendLines, toast  tests: wo-checklist-entry
newWoSilentChanged  L4742-4750  function
newWoMute  L4751-4751  function  tests: wo-who-gets-messages
notifyPopCancel  L4752-4752  function  calls: closeModal
notifyPopGo  L4753-4758  function  calls: notifyPopCancel, closeModal, go
notifyPopShow  L4760-4774  function  calls: esc, openModal
submitNewWO  L4775-4796  function  calls: toast, submitNewWOGo, api, newWoMute, notifyPopShow, safeArray, logError
submitNewWOGo  L4797-4843  function  calls: toast, api, checklistFromText, newWoMute, logError, fuLinkNextWO, loadAll, closeModal, showNewWOPhotoStep
fuJs  L4851-4851  function
fuWo  L4852-4852  function
fuDate  L4853-4853  function
fuFail  L4855-4861  function  calls: logError, esc, toast
fuLoadList  L4865-4876  function  calls: api, safeArray, fuRefreshChrome, logError
fuNeedsActionCount  L4877-4877  function
fuRefreshChrome  L4878-4885  function  calls: fuNeedsActionCount, renderWOPage, fuRenderList
fuBadgeHTML  L4887-4896  function  calls: esc
fuOpenPreview  L4899-4907  function  calls: fuWo, fuSetButtons, openModal, fuFetchPreview
fuSetButtons  L4908-4912  function
fuFetchPreview  L4913-4922  function  calls: api, fuRenderPreview, fuRenderDynamic, fuFail
fuVendorOpts  L4923-4925  function  calls: safeArray, esc
fuRenderPreview  L4926-4956  function  calls: esc, safeArray, fuVendorOpts, fuRenderDynamic
fuRenderDynamic  L4957-4971  function  calls: esc, safeArray
fuTypeChanged  L4972-4977  function  calls: fuFetchPreview
fuRepairChanged  L4978-4978  function  calls: fuChanged
fuChanged  L4979-4990  function  calls: fuFetchPreview, set
fuSendBody  L4991-4997  function
fuSend  L4998-5018  function  calls: fuSendBody, fuSetButtons, api, fuRenderDynamic, fuLoadList, fuRenderCard, fuCopy, fuLinkBox, closeModal, toast, esc, fuChanged (+2)
fuLinkBox  L5019-5019  function  calls: esc
fuCopy  L5020-5024  function  calls: toast
fuRenderCard  L5027-5037  function  calls: api, safeArray, fuFail  tests: asset-warranty
fuCardHTML  L5038-5072  function  calls: fuJs, safeArray, esc, fuDate
fuCopyLink  L5073-5078  function  calls: api, fuCopy, fuFail
fuClose  L5079-5086  function  calls: api, toast, fuLoadList, fuRenderCard, fuFail
fuStartNextWO  L5089-5105  function  calls: fuFail, closeModal, openNewWOModal, set, woPropertySelected, growDescArea, woVendorOptChanged, safeArray, esc
fuLinkNextWO  L5106-5108  function  calls: fuClose
fuOpenList  L5111-5111  function  calls: openModal, fuLoadList, fuRenderList
fuTab  L5112-5112  function  calls: fuRenderList
fuRenderList  L5113-5133  function  calls: esc, safeArray, fuJs, fuWo, fuDate
showNewWOPhotoStep  L5136-5151  function  calls: safeArray, buildPhotoSection, loadPortalAttachments, openModal, closeModal, resetNewWOSafetyModal
finishNewWOPhotos  L5152-5152  function  calls: closeModal, resetNewWOSafetyModal
resetNewWOSafetyModal  L5153-5159  function
renderPropertiesPage  L5162-5224  function  calls: sortPropsNumeric, safeArray, esc, propBadgesHtml, renderUnitCards
pdFalse  L5233-5233  function
pdProp  L5234-5234  function  calls: safeArray
pdLabel  L5235-5235  function
pdMsg  L5236-5241  function
pdFail  L5243-5247  function  calls: pdMsg, esc, toast, logError
pdBusy  L5248-5248  function
openPropertyDetail  L5250-5261  function  calls: pdProp, pdMsg, pdRenderTabs, openModal, pdLoad  tests: property-duplicate-sweep
pdLoad  L5262-5269  function  calls: api, pdLoadFailed, pdSortCandidates, pdRender  tests: property-duplicate-sweep
pdLoadFailed  L5270-5275  function  calls: logError, esc, pdMsg
pdSortCandidates  L5276-5279  function  calls: safeArray, sortPropsNumeric
pdRenderTabs  L5280-5284  function
pdRender  L5285-5292  function  calls: pdRenderTabs, pdSettingsHtml, pdInfoHtml, pdUnitsHtml, pdCleanupHtml, pdApplyRender, pdPickerFill, pdMergeRender
pdDirty  L5294-5298  function
pdLeaveOk  L5299-5299  function  calls: pdDirty
pdSettingsHtml  L5302-5315  function  calls: esc, pdCustomerHtml, pdDriveFolderHtml
pdDriveFolderHtml  L5317-5323  function  calls: pdProp, esc
pdToggleRow  L5324-5341  function  calls: safeArray, esc
pdSetToggle  L5342-5358  function  calls: pdRender, pdMsg, api, pdFail, pdProp, safeArray, toast, renderPropertiesPage, pdLoad
pdCustomerHtml  L5361-5367  function  calls: esc, safeArray
pdApplyRender  L5368-5397  function  calls: esc
pdApplyExcluded  L5398-5398  function
pdApplyPreview  L5399-5407  function  calls: pdApplyRender, api, pdApplyExcluded, pdFail
pdApplyConfirm  L5408-5425  function  calls: pdApplyRender, api, pdApplyExcluded, pdFail, safeArray, pdProp, pdMsg, toast, renderPropertiesPage, pdLoad
pdInfoField  L5428-5439  function  calls: esc, pdLabel
pdInfoHtml  L5440-5453  function  calls: esc, pdInfoField
pdInfoSave  L5454-5472  function  calls: toast, pdBusy, pdMsg, api, pdFail, pdProp, safeArray, pdRender, renderPropertiesPage
pdUnitsHtml  L5475-5496  function  calls: esc, pdFalse, safeArray, pdLabel
pdUnitSave  L5497-5515  function  calls: toast, pdBusy, pdMsg, api, pdFail, safeArray
pdPickerHtml  L5518-5521  function
pdPickerFill  L5522-5533  function  calls: esc, pdPickerChange
pdPickerChange  L5534-5538  function
pdCleanupHtml  L5539-5557  function  calls: esc, safeArray, pdPickerHtml
pdDupMark  L5558-5568  function  calls: api, pdFail, pdProp, toast, pdMsg, esc, renderPropertiesPage, pdLoad
pdDupRestore  L5569-5576  function  calls: api, pdFail, pdProp, toast, pdMsg, renderPropertiesPage, pdLoad
pdMergePreview  L5577-5588  function  calls: pdMergeRender, api, pdFail  tests: property-duplicate-sweep
pdMergeRender  L5589-5619  function  calls: esc, safeArray, pdLabel
pdMergeApply  L5620-5638  function  calls: pdMergeRender, api, pdFail, pdProp, toast, pdMsg, renderPropertiesPage, loadAll, pdLoad
pdAct  L5641-5660  function  calls: pdLeaveOk, closeModal, pdMsg, pdRender, pdLoad, pdSetToggle, pdApplyRender, pdApplyPreview, pdApplyConfirm, pdInfoSave, pdUnitSave, pdDupMark (+4)
pdChg  L5661-5668  function  calls: pdSetToggle, pdApplyRender, pdApplyPreview, pdPickerChange, pdMergeRender
document.addEventListener('click')  L5669-5673  callback  calls: pdAct
document.addEventListener('change')  L5674-5677  callback  calls: pdChg
document.addEventListener('input')  L5678-5681  callback  calls: pdPickerFill
propBadgesHtml  L5684-5697  function  calls: esc, pdFalse
togglePropUnits  L5699-5707  function
renderUnitCards  L5709-5757  function  calls: safeArray, singleFamilyCard, esc
singleFamilyCard  L5759-5772  function  calls: esc
openUnitDetail  L5775-5954  function  calls: safeArray, esc, openModal, loadUnitRecurring
loadVendorsW9  L5961-5969  function  calls: renderVendorsW9Section, api
renderVendorsW9Section  L5970-5991  function  calls: esc, loadVendorsW9, money, safeArray
renderVendorsPendingSection  L5992-6007  function  calls: safeArray, esc
approveVendorRequest  L6008-6013  function  calls: api, toast, loadAll
rejectVendorRequest  L6014-6020  function  calls: api, toast, loadAll
loadPortalAccess  L6025-6038  function  calls: api, safeArray, paRerender
paRerender  L6039-6042  function  calls: renderVendorsPage, renderTenantsPage, renderOwnersPage, toast
paNeedsFollowUp  L6043-6046  function
paBadge  L6047-6070  function  calls: esc
