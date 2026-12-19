# html-index-1 - index.html lines 28-6181
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

window.addEventListener('pageshow')  L28-30  callback
dlLoadFailed  L1081-1098  function  calls: esc, logError, api  tests: devlog-tools
startsOpen  L1106-1106  function
$  L1107-1107  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+330)
note  L1108-1108  function  calls: logError  tests: ai-eval-checks, asset-recall, asset-seed-delivery, bill-to-note (+101)
storageFailed  L1109-1109  function  calls: $  tests: devlog-tools
lsGet  L1110-1110  function  calls: storageFailed
lsSet  L1111-1111  function  calls: storageFailed
readJSON  L1112-1116  function  calls: lsGet, note
safe  L1117-1117  function  calls: note  tests: admin-items-summarize-test, appointment-shift, bg-upload-queue, bill-number (+50)
slice  L1118-1118  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+350)
getPins  L1121-1121  function  calls: readJSON
tileByKey  L1122-1122  function
syncStars  L1123-1133  function  calls: getPins, slice
renderPins  L1134-1147  function  calls: $, getPins, tileByKey, note, syncStars
savedOpen  L1157-1157  function  calls: readJSON
restoreOpen  L1158-1164  function  calls: savedOpen, slice, startsOpen
allTiles.forEach#0  L1174-1177  callback
applySearch  L1179-1200  function  calls: savedOpen, slice, startsOpen, $, esc  tests: message-queue-page
['error-log-list','wishlist-list'].forEach#0  L1225-1225  callback  calls: $
listShows  L1229-1234  function  calls: $
['vtr-review-list','vendor-access-requests-list'].forEach#0  L1244-1244  callback  calls: $
esc  L2012-2012  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
internalFileUrl  L2021-2023  function
internalReceiptUrl  L2024-2029  function  calls: internalFileUrl
loadPricingConfig  L2038-2043  function  calls: api
invPadFor  L2046-2055  function  tests: instant-fee-pad-credit-sweep, pricing-model
calcTieredEstimate  L2059-2074  function  tests: pricing-model, scope-addons, scope-core, scope-price-override (+2)
tradeOptions  L2082-2094  function  calls: esc  tests: trade-map
tradeCheckboxes  L2095-2100  function  calls: esc
populateTradeControls  L2104-2119  function  calls: tradeOptions, tradeCheckboxes  tests: trade-map
safeArray  L2121-2121  function  tests: after-photo-skip, asset-outlook, pay-run, payables-old-unpaid-and-vendor-desc (+3)
ownerPersonName  L2129-2129  function
ownerLabel  L2130-2136  function  calls: ownerPersonName  tests: asset-outlook
ownerOptionsHtml  L2139-2149  function  calls: safeArray, ownerLabel, esc
goToWorkOrder  L2153-2157  function  calls: navigateTo, renderWOPage
navigateTo  L2159-2163  function  calls: showPage
buildTimeWindowOpts  L2165-2177  function
sortPropsNumeric  L2179-2186  function
populatePropSelect  L2189-2197  function  calls: safeArray
filterWOPropsNative  L2200-2213  function  calls: sortPropsNumeric, safeArray, populatePropSelect, woPropertySelected
woPropertySelected  L2215-2252  function  calls: safeArray, esc
filterEWOPropsNative  L2255-2268  function  calls: sortPropsNumeric, safeArray, populatePropSelect, ewoPropertySelected
ewoPropertySelected  L2270-2274  function  calls: ewoPopulateUnits, ewoPopulateTenants
doLogin  L2291-2327  function  calls: api, loadAll  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L2328-2328  callback  calls: doLogin
setTimeout#0  L2361-2389  callback  calls: api, loadAll
api  L2411-2450  function  calls: sheetsBusy  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+78)
keyTypeLabel  L2494-2494  function
processNotificationsBackground  L2496-2498  function  calls: api
_loadAllFinish  L2502-2511  function  calls: renderDashboard, renderWOPage, renderPropertiesPage, renderVendorsPage, renderTenantsPage, renderInvoicesPage, renderOwnersPage, loadWishlist, fuLoadList, loadVendorAccessRequests, initWOClicks, initStatClicks (+2)
_loadAllFallback  L2527-2559  function  calls: api, logError, _isNetworkDrop, _countNetworkDrop, toast, _loadAllFinish
loadAll  L2561-2599  function  calls: populateTradeControls, loadPricingConfig, api, logError, _loadAllFinish, _isNetworkDrop, _countNetworkDrop, _loadAllFallback  tests: network-drop-quiet-log, scope-return-to-wo
toggleNav  L2601-2606  function
navLabelFor  L2608-2613  function
_isNetworkDrop  L2616-2618  function  tests: network-drop-quiet-log
_countNetworkDrop  L2620-2625  function  tests: network-drop-quiet-log
showPage  L2627-2647  function  calls: navLabelFor, toggleNav, renderErrorLog, loadWishlist, loadTradeAccessDefaults, loadAlertFlags, loadVendorTaskReviewQueue, loadVendorAccessRequests, loadSendTrack, loadInvoiceReview, loadQBQueue, loadQBMapping (+6)  tests: asset-outlook, devlog-tools
renderDashboard  L2650-2666  function  calls: safeArray, triRank
triRank  L2671-2671  function
intakeAlertInfo  L2673-2679  function
intakeChip  L2680-2684  function  calls: intakeAlertInfo, esc
intakeDetailHTML  L2685-2693  function  calls: intakeAlertInfo, esc
intakeAckOpen  L2694-2697  function  calls: api, toast
triAnyStamped  L2698-2698  function  calls: safeArray
triChipHTML  L2699-2704  function  calls: esc, triAnyStamped
triageDetailHTML  L2705-2714  function  calls: esc
triageSetTier  L2715-2721  function  calls: api, toast, loadAll, openWODetail
woCard  L2723-2751  function  calls: safeArray, intakeChip, esc, stageBadgeHTML, afterSkipBadgeHTML, triChipHTML, awExtraBadgeHTML, fuBadgeHTML
populateFilterDropdowns  L2754-2780  function  calls: ownerOptionsHtml, sortPropsNumeric, safeArray
onPropertyFilterChange  L2782-2791  function  calls: safeArray, renderWOPage
toggleFilterPanel  L2793-2800  function  calls: populateFilterDropdowns, updateFilterBadge
filterUnassignedWOs  L2802-2812  function  calls: toggleFilterPanel, populateFilterDropdowns, updateFilterBadge, renderWOPage
stageBadgeHTML  L2816-2823  function  calls: esc
filterEstimatedWOs  L2825-2832  function  calls: updateFilterBadge, renderWOPage
clearWOFilters  L2834-2844  function  calls: updateFilterBadge, renderWOPage
updateFilterBadge  L2846-2857  function
renderWOPage  L2859-2943  function  calls: safeArray, triRank, updateFilterBadge, renderBundlingOpportunities
maybeOpenWOFromURL  L2950-2971  function  calls: showPage, openWODetail, openPropertyDetail
deliveryCreateUrl  L2975-2980  function  tests: delivery-ui
openCreateDelivery  L2981-2985  function  calls: deliveryCreateUrl
openWODetail  L2987-3476  function  calls: intakeAckOpen, openEditWOModal, intakeDetailHTML, triageDetailHTML, linkify, esc, hubHoldBadge, afterSkipBadgeHTML, woAfterSkipped, hubChecklistHtml, hubBillHtml, invBuilderHtml (+42)  tests: asset-warranty, scope-return-to-wo, tenant-wo-settings-ui, vendor-invoice-v2-hub
bgIsOpenForDup  L3483-3485  function
openDupModal  L3486-3501  function  calls: safeArray, renderDupVendorOptions, paintDupNoVendor, updateDupPreview, closeModal, openModal
closeDupModal  L3502-3502  function  calls: toast, closeModal
renderDupVendorOptions  L3503-3509  function  calls: esc, updateDupPreview
toggleDupNoVendor  L3510-3510  function  calls: paintDupNoVendor, updateDupPreview
paintDupNoVendor  L3511-3517  function
updateDupPreview  L3518-3526  function  calls: safeArray, esc
submitDuplicate  L3527-3543  function  calls: toast, api, renderDupResult, loadAll, logError
renderDupResult  L3544-3576  function  calls: safeArray, esc
dupAgain  L3577-3581  function  calls: renderDupVendorOptions, paintDupNoVendor, updateDupPreview
dupOpenNew  L3582-3587  function  calls: closeModal, loadAll, openWODetail, logError, toast, go
loadHubBidGroup  L3590-3600  function  calls: api, esc, renderBidGroupPanel, logError
renderBidGroupPanel  L3602-3639  function  calls: safeArray, esc, chip
bgOpen  L3640-3640  function  calls: closeModal, openWODetail
bgSetBanner  L3641-3644  function
bgRefresh  L3645-3648  function  calls: loadHubBidGroup
bgUnlink  L3649-3663  function  calls: api, safeArray, bgSetBanner, esc, bgRefresh, loadAll, logError
bgCancelPreview  L3666-3679  function  calls: closeModal, openModal, api, renderBidCancelPreview, logError, esc
bgSmsLine  L3681-3692  function  calls: esc
bgResultRow  L3693-3700  function  calls: safeArray, esc, bgSmsLine
bgWinnerLine  L3701-3708  function  calls: esc, safeArray
bgTextSummary  L3709-3715  function  calls: safeArray, esc
renderBidCancelPreview  L3716-3732  function  calls: esc, safeArray, bgWinnerLine, bgTextSummary
bgToggleAck  L3733-3739  function
bgCancelConfirm  L3740-3762  function  calls: api, safeArray, bgWinnerLine, esc, bgSetBanner, loadAll, logError
bgCancelDone  L3763-3766  function  calls: closeModal, loadAll, openWODetail, logError, toast, go
openAssignModal  L3771-3802  function  calls: safeArray, renderAssignVendorOptions, closeModal, openModal, loadNearbyStrip, loadAssignSuggestions  tests: vendor-suggest
suggestPick  L3807-3809  function
suggestOptGroups  L3810-3815  function  calls: suggestPick, esc
loadAssignSuggestions  L3816-3846  function  calls: logError, api, safeArray, renderAssignVendorOptions  tests: vendor-suggest
renderAssignVendorOptions  L3847-3856  function  calls: suggestOptGroups  tests: vendor-suggest
filterAssignVendors  L3858-3863  function  calls: renderAssignVendorOptions
filterEWOVendors  L3865-3876  function  calls: safeArray
evDocDateValue  L3878-3882  function
vendorDocWarningLines  L3885-3898  function  calls: evDocDateValue
updateAssignPreview  L3899-3907  function  calls: vendorDocWarningLines
submitAssign  L3908-3926  function  calls: toast, api, closeModal, safeArray, renderWOPage, loadAll, logError  tests: vendor-doc-expiry, vendor-suggest
cancelWO  L3928-3933  function  calls: api, toast, closeModal, loadAll
statusWithPopup  L3937-3944  function  calls: api, notifyPopShow, go, safeArray  tests: wo-status-popup
updateWOStatus  L3945-3949  function  calls: statusWithPopup, toast, closeModal, loadAll, logError
openVendorTaskRequestModal  L3961-3972  function  calls: toast, safeArray, openModal
vtrOnTypeChange  L3973-3975  function
submitVendorTaskRequest  L3976-3995  function  calls: api, closeModal, toast, loadVendorTaskRequestsForWO
loadVendorTaskRequestsForWO  L3998-4009  function  calls: api, esc
requestFromVendor  L4011-4019  function  calls: api, toast
openVoidModal  L4022-4032  function  calls: closeModal, openModal
onVoidReasonChange  L4034-4039  function  calls: populateVoidCombineOptions
populateVoidCombineOptions  L4045-4054  function  calls: safeArray, esc
submitVoidWO  L4056-4077  function  calls: toast, api, closeModal, safeArray, renderWOPage, loadAll, logError
unvoidWO  L4079-4091  function  calls: api, toast, closeModal, safeArray, renderWOPage, loadAll, logError
openSplitModal  L4098-4109  function  calls: safeArray, toast, closeModal, openModal, renderSplitCards, loadSplitReassignRows
addSplitWO  L4111-4116  function  calls: toast, renderSplitCards, renderSplitReassignOptions
removeSplitWO  L4122-4133  function  calls: renderSplitCards, renderSplitReassignOptions
splitCardHtml  L4135-4158  function  calls: esc, tradeOptions, safeArray
renderSplitCards  L4160-4170  function  calls: safeArray, splitCardHtml
loadSplitReassignRows  L4172-4187  function  calls: api, esc, safeArray, renderSplitReassignOptions  tests: vendor-invoice-v2-hub
renderSplitReassignOptions  L4192-4219  function  calls: esc
submitSplitWO  L4221-4270  function  calls: safeArray, toast, api, closeModal, loadAll, logError
openShareWO  L4275-4305  function  calls: openModal, api, esc, renderShareMsg  tests: wo-share-send
renderShareMsg  L4306-4310  function
_shareStatus  L4311-4315  function
sendShareWO  L4319-4345  function  calls: _shareStatus, esc, api, toast  tests: wo-share-send
copyShare  L4346-4349  function  calls: toast  tests: wo-share-send
revokeShare  L4350-4357  function  calls: api, toast, openShareWO  tests: wo-share-send
openNewWOModal  L4359-4399  function  calls: sortPropsNumeric, safeArray, populatePropSelect, buildTimeWindowOpts, openModal  tests: wo-checklist-entry
woTradeChanged  L4408-4434  function  calls: safeArray, logError, api, suggestOptGroups  tests: vendor-suggest
woVendorOptChanged  L4435-4439  function  tests: vendor-suggest
openTenantSafetyScreen  L4441-4476  function  calls: toast, safeArray, resetNewWOSafetyModal, openModal  tests: cap-036-batch2-ui
checklistFromText  L4480-4488  function  tests: wo-checklist-entry
hubChecklistHtml  L4490-4505  function  calls: esc
markChecklistAllResolved  L4506-4521  function  calls: safeArray, toast, api, openWODetail, logError  tests: invoice-work-done
checklistToText  L4523-4526  function  tests: wo-checklist-entry
parseChecklistPaste  L4532-4541  function  tests: wo-checklist-entry
growDescArea  L4543-4543  function  tests: wo-checklist-entry
checklistRefresh  L4545-4550  function  tests: wo-checklist-entry
checklistAppendLines  L4553-4560  function  calls: checklistRefresh  tests: wo-checklist-entry
clQuickAdd  L4561-4567  function  calls: parseChecklistPaste, checklistAppendLines, toast  tests: wo-checklist-entry
clQuickKey  L4568-4570  function  calls: clQuickAdd  tests: wo-checklist-entry
clQuickPaste  L4571-4580  function  calls: parseChecklistPaste, checklistAppendLines, toast  tests: wo-checklist-entry
newWoSilentChanged  L4585-4592  function
notifyPopCancel  L4593-4593  function  calls: closeModal
notifyPopGo  L4594-4599  function  calls: notifyPopCancel, closeModal, go
notifyPopShow  L4600-4612  function  calls: esc, openModal
submitNewWO  L4613-4634  function  calls: toast, submitNewWOGo, api, notifyPopShow, safeArray, logError
submitNewWOGo  L4635-4681  function  calls: toast, api, checklistFromText, logError, fuLinkNextWO, loadAll, closeModal, showNewWOPhotoStep
fuJs  L4689-4689  function
fuWo  L4690-4690  function
fuDate  L4691-4691  function
fuFail  L4693-4699  function  calls: logError, esc, toast
fuLoadList  L4703-4714  function  calls: api, safeArray, fuRefreshChrome, logError
fuNeedsActionCount  L4715-4715  function
fuRefreshChrome  L4716-4723  function  calls: fuNeedsActionCount, renderWOPage, fuRenderList
fuBadgeHTML  L4725-4734  function  calls: esc
fuOpenPreview  L4737-4745  function  calls: fuWo, fuSetButtons, openModal, fuFetchPreview
fuSetButtons  L4746-4750  function
fuFetchPreview  L4751-4760  function  calls: api, fuRenderPreview, fuRenderDynamic, fuFail
fuVendorOpts  L4761-4763  function  calls: safeArray, esc
fuRenderPreview  L4764-4794  function  calls: esc, safeArray, fuVendorOpts, fuRenderDynamic
fuRenderDynamic  L4795-4809  function  calls: esc, safeArray
fuTypeChanged  L4810-4815  function  calls: fuFetchPreview
fuRepairChanged  L4816-4816  function  calls: fuChanged
fuChanged  L4817-4828  function  calls: fuFetchPreview, set
fuSendBody  L4829-4835  function
fuSend  L4836-4856  function  calls: fuSendBody, fuSetButtons, api, fuRenderDynamic, fuLoadList, fuRenderCard, fuCopy, fuLinkBox, closeModal, toast, esc, fuChanged (+2)
fuLinkBox  L4857-4857  function  calls: esc
fuCopy  L4858-4862  function  calls: toast
fuRenderCard  L4865-4875  function  calls: api, safeArray, fuFail  tests: asset-warranty
fuCardHTML  L4876-4910  function  calls: fuJs, safeArray, esc, fuDate
fuCopyLink  L4911-4916  function  calls: api, fuCopy, fuFail
fuClose  L4917-4924  function  calls: api, toast, fuLoadList, fuRenderCard, fuFail
fuStartNextWO  L4927-4943  function  calls: fuFail, closeModal, openNewWOModal, set, woPropertySelected, growDescArea, woVendorOptChanged, safeArray, esc
fuLinkNextWO  L4944-4946  function  calls: fuClose
fuOpenList  L4949-4949  function  calls: openModal, fuLoadList, fuRenderList
fuTab  L4950-4950  function  calls: fuRenderList
fuRenderList  L4951-4971  function  calls: esc, safeArray, fuJs, fuWo, fuDate
showNewWOPhotoStep  L4974-4989  function  calls: safeArray, buildPhotoSection, loadPortalAttachments, openModal, closeModal, resetNewWOSafetyModal
finishNewWOPhotos  L4990-4990  function  calls: closeModal, resetNewWOSafetyModal
resetNewWOSafetyModal  L4991-4997  function
renderPropertiesPage  L5000-5062  function  calls: sortPropsNumeric, safeArray, esc, propBadgesHtml, renderUnitCards
pdFalse  L5071-5071  function
pdProp  L5072-5072  function  calls: safeArray
pdLabel  L5073-5073  function
pdMsg  L5074-5079  function
pdFail  L5081-5085  function  calls: pdMsg, esc, toast, logError
pdBusy  L5086-5086  function
openPropertyDetail  L5088-5099  function  calls: pdProp, pdMsg, pdRenderTabs, openModal, pdLoad  tests: property-duplicate-sweep
pdLoad  L5100-5107  function  calls: api, pdLoadFailed, pdSortCandidates, pdRender  tests: property-duplicate-sweep
pdLoadFailed  L5108-5113  function  calls: logError, esc, pdMsg
pdSortCandidates  L5114-5117  function  calls: safeArray, sortPropsNumeric
pdRenderTabs  L5118-5122  function
pdRender  L5123-5130  function  calls: pdRenderTabs, pdSettingsHtml, pdInfoHtml, pdUnitsHtml, pdCleanupHtml, pdApplyRender, pdPickerFill, pdMergeRender
pdDirty  L5132-5136  function
pdLeaveOk  L5137-5137  function  calls: pdDirty
pdSettingsHtml  L5140-5153  function  calls: esc, pdCustomerHtml, pdDriveFolderHtml
pdDriveFolderHtml  L5155-5161  function  calls: pdProp, esc
pdToggleRow  L5162-5179  function  calls: safeArray, esc
pdSetToggle  L5180-5196  function  calls: pdRender, pdMsg, api, pdFail, pdProp, safeArray, toast, renderPropertiesPage, pdLoad
pdCustomerHtml  L5199-5205  function  calls: esc, safeArray
pdApplyRender  L5206-5235  function  calls: esc
pdApplyExcluded  L5236-5236  function
pdApplyPreview  L5237-5245  function  calls: pdApplyRender, api, pdApplyExcluded, pdFail
pdApplyConfirm  L5246-5263  function  calls: pdApplyRender, api, pdApplyExcluded, pdFail, safeArray, pdProp, pdMsg, toast, renderPropertiesPage, pdLoad
pdInfoField  L5266-5277  function  calls: esc, pdLabel
pdInfoHtml  L5278-5291  function  calls: esc, pdInfoField
pdInfoSave  L5292-5310  function  calls: toast, pdBusy, pdMsg, api, pdFail, pdProp, safeArray, pdRender, renderPropertiesPage
pdUnitsHtml  L5313-5334  function  calls: esc, pdFalse, safeArray, pdLabel
pdUnitSave  L5335-5353  function  calls: toast, pdBusy, pdMsg, api, pdFail, safeArray
pdPickerHtml  L5356-5359  function
pdPickerFill  L5360-5371  function  calls: esc, pdPickerChange
pdPickerChange  L5372-5376  function
pdCleanupHtml  L5377-5395  function  calls: esc, safeArray, pdPickerHtml
pdDupMark  L5396-5406  function  calls: api, pdFail, pdProp, toast, pdMsg, esc, renderPropertiesPage, pdLoad
pdDupRestore  L5407-5414  function  calls: api, pdFail, pdProp, toast, pdMsg, renderPropertiesPage, pdLoad
pdMergePreview  L5415-5426  function  calls: pdMergeRender, api, pdFail  tests: property-duplicate-sweep
pdMergeRender  L5427-5457  function  calls: esc, safeArray, pdLabel
pdMergeApply  L5458-5476  function  calls: pdMergeRender, api, pdFail, pdProp, toast, pdMsg, renderPropertiesPage, loadAll, pdLoad
pdAct  L5479-5498  function  calls: pdLeaveOk, closeModal, pdMsg, pdRender, pdLoad, pdSetToggle, pdApplyRender, pdApplyPreview, pdApplyConfirm, pdInfoSave, pdUnitSave, pdDupMark (+4)
pdChg  L5499-5506  function  calls: pdSetToggle, pdApplyRender, pdApplyPreview, pdPickerChange, pdMergeRender
document.addEventListener('click')  L5507-5511  callback  calls: pdAct
document.addEventListener('change')  L5512-5515  callback  calls: pdChg
document.addEventListener('input')  L5516-5519  callback  calls: pdPickerFill
propBadgesHtml  L5522-5535  function  calls: esc, pdFalse
togglePropUnits  L5537-5545  function
renderUnitCards  L5547-5595  function  calls: safeArray, singleFamilyCard, esc
singleFamilyCard  L5597-5610  function  calls: esc
openUnitDetail  L5613-5792  function  calls: safeArray, esc, openModal, loadUnitRecurring
loadVendorsW9  L5799-5807  function  calls: renderVendorsW9Section, api
renderVendorsW9Section  L5808-5829  function  calls: esc, loadVendorsW9, money, safeArray
renderVendorsPendingSection  L5830-5845  function  calls: safeArray, esc
approveVendorRequest  L5846-5851  function  calls: api, toast, loadAll
rejectVendorRequest  L5852-5858  function  calls: api, toast, loadAll
loadPortalAccess  L5863-5876  function  calls: api, safeArray, paRerender
paRerender  L5877-5880  function  calls: renderVendorsPage, renderTenantsPage, renderOwnersPage, toast
paNeedsFollowUp  L5881-5884  function
paBadge  L5885-5908  function  calls: esc
paSummary  L5909-5925  function  calls: esc, safeArray, n
renderVendorsPage  L5926-5980  function  calls: renderVendorsPendingSection, renderVendorsW9Section, loadPortalAccess, safeArray, paNeedsFollowUp, paSummary, esc, paBadge
openVendorPortalAs  L5987-6001  function  calls: api, toast  tests: vendor-admin-view
openPortalAs  L6007-6024  function  calls: api, toast  tests: portal-admin-view
loadVendorPerformance  L6030-6050  function  calls: api, esc, safeArray, renderVendorPerformanceTable
assetOwnerName  L6063-6067  function  calls: safeArray, ownerLabel  tests: asset-outlook
assetOutlookCardHTML  L6068-6081  function  calls: esc, assetOwnerName  tests: asset-outlook
assetOutlookRender  L6082-6109  function  calls: safeArray, esc  tests: asset-outlook
assetOutlookFilters  L6110-6118  function  calls: safeArray, assetOwnerName, esc  tests: asset-outlook
assetOutlookLifeEditorHTML  L6119-6128  function  calls: safeArray, esc  tests: asset-outlook
assetOutlookLifeValue  L6130-6139  function  tests: asset-outlook
assetOutlookSaveLife  L6140-6161  function  calls: assetOutlookLifeValue, toast, api, assetOutlookLoad  tests: asset-outlook
assetOutlookLoad  L6162-6181  function  calls: api, assetOutlookFilters, assetOutlookLifeEditorHTML, assetOutlookRender, esc  tests: asset-outlook
