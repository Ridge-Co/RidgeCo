# html-index-2 - index.html lines 6193-10458
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

assetOutlookSaveLife  L6193-6214  function  calls: assetOutlookLifeValue, toast, api, assetOutlookLoad  tests: asset-outlook
assetOutlookLoad  L6215-6234  function  calls: api, assetOutlookFilters, assetOutlookLifeEditorHTML, assetOutlookRender, esc  tests: asset-outlook
assetOutlookPick  L6235-6238  function  calls: assetOutlookLoad
sortVendorPerf  L6240-6244  function  calls: renderVendorPerformanceTable
renderVendorPerformanceTable  L6246-6288  function  calls: safeArray, esc
loadVendorOnboardingGaps  L6295-6313  function  calls: api, esc, safeArray, renderVendorOnboardingTable
syncVendorsFromQbo  L6316-6354  function  calls: api, esc, safeArray, toast, loadVendorOnboardingGaps
renderVendorOnboardingTable  L6356-6377  function  calls: safeArray, esc
renderTenantsPage  L6380-6459  function  calls: ownerOptionsHtml, safeArray, tenantInsState, loadPortalAccess, paNeedsFollowUp, paSummary, esc, tenantInsTag, paBadge
setTenantPin  L6461-6470  function  calls: toast, api, loadAll
bulkSetPins  L6472-6489  function  calls: safeArray, toast, api, loadAll
renderInvoicesPage  L6492-6508  function  calls: safeArray
markInvoicePaid  L6509-6511  function  calls: api, toast, loadAll
apResetForm  L6517-6524  function  calls: apTypeChanged
apTypeChanged  L6526-6539  function
apUnitCountValue  L6540-6543  function
apValidate  L6544-6552  function
openAddPropertyModal  L6553-6559  function  calls: apResetForm, ownerOptionsHtml, renderApUnlinkedList, openModal
renderApUnlinkedList  L6563-6575  function  calls: safeArray, esc
linkUnlinkedProperty  L6576-6583  function  calls: toast, api, logError, closeModal, loadAll
submitAddProperty  L6585-6609  function  calls: apUnitCountValue, toast, apValidate, api, safeArray, esc, logError, closeModal, loadAll
fileToBase64  L6616-6623  function
parseVCardText  L6624-6649  function
applyContactCardFields  L6650-6659  function  calls: setIfEmpty
bindContactCardFields  L6660-6680  function  calls: fileToBase64, api, applyContactCardFields
openAddVendorModal  L6686-6686  function  calls: openModal
submitAddVendor  L6687-6705  function  calls: toast, api, logError, closeModal, loadAll  tests: vendor-translation
openEditWOModal  L6708-6761  function  calls: safeArray, sortPropsNumeric, populatePropSelect, ewoPopulateUnits, ewoPopulateTenants, tradeOptions, growDescArea, checklistToText, closeModal, openModal  tests: wo-checklist-entry
ewoPopulateUnits  L6763-6768  function  calls: safeArray
ewoPopulateTenants  L6770-6778  function  calls: safeArray
ewoUnitChanged  L6780-6780  function  calls: ewoPopulateTenants
submitEditWO  L6782-6817  function  calls: safeArray, checklistFromText, api, toast, closeModal, loadAll, logError
openEditVendorModal  L6820-6845  function  calls: safeArray, tradeOptions, evDocDateValue, api, renderEvBillingPropertyGrid, openModal
renderEvBillingPropertyGrid  L6848-6858  function  calls: sortPropsNumeric, safeArray, esc
openVendorLoanModal  L6863-6873  function  calls: openModal, loadVendorLoanLedger
loadVendorLoanLedger  L6874-6892  function  calls: api, esc, safeArray
submitVendorLoanEntry  L6893-6913  function  calls: toast, api, loadVendorLoanLedger
openVendorLoanModal  L6918-6928  function  calls: openModal, loadVendorLoanLedger
loadVendorLoanLedger  L6929-6947  function  calls: api, esc, safeArray
submitVendorLoanEntry  L6948-6968  function  calls: toast, api, loadVendorLoanLedger
submitEditVendor  L6969-6981  function  calls: api, logError, toast, closeModal, loadAll  tests: vendor-translation
openEditTenantModal  L6985-7001  function  calls: safeArray, esc, etInsShowCert, openModal
etInsShowCert  L7003-7007  function
etInsRefreshTenant  L7008-7010  function  calls: api, logError, toast
etInsPicked  L7011-7027  function  calls: toast, logError, api, etInsShowCert, etInsRefreshTenant
etInsView  L7028-7031  function
etInsRemove  L7032-7041  function  calls: api, logError, toast, etInsShowCert, etInsRefreshTenant
tenantInsState  L7043-7049  function  tests: tenant-insurance
tenantInsTag  L7050-7055  function  calls: tenantInsState, esc  tests: tenant-insurance
submitEditTenant  L7056-7083  function  calls: safeArray, api, logError, toast, closeModal, loadAll
epTypeChanged  L7094-7101  function  tests: tenant-wo-settings-ui
renderEpTwoUnitsScope  L7107-7117  function  calls: safeArray, esc  tests: tenant-wo-settings-ui
epComputedUnitCount  L7118-7120  function  calls: safeArray
toggleEpUnitCountOverride  L7121-7131  function  calls: epComputedUnitCount, epRenderUnitCountWarning
epRenderUnitCountWarning  L7132-7140  function  calls: epComputedUnitCount
renderEpUnitsSection  L7141-7162  function  calls: epComputedUnitCount, safeArray, esc
addUnitToEditedProperty  L7163-7183  function  calls: toast, api, safeArray, esc, logError, renderEpUnitsSection
renameEpUnit  L7184-7194  function  calls: safeArray, toast, api, logError, renderEpUnitsSection
deactivateEpUnit  L7199-7212  function  calls: safeArray, toast, api, logError, renderEpUnitsSection
openEditPropertyModal  L7213-7234  function  calls: ownerOptionsHtml, epTypeChanged, renderEpUnitsSection, renderEpTwoUnitsScope, openModal, loadTenantWOSettings, safeArray  tests: tenant-wo-settings-ui
submitEditProperty  L7235-7264  function  calls: epComputedUnitCount, toast, api, logError, closeModal, loadAll, loadTenantWOSettings  tests: tenant-wo-settings-ui
openModal  L7267-7267  function  calls: afterModalOpen  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
closeModal  L7268-7268  function  tests: cap-036-batch2-ui, wo-checklist-entry
afterModalOpen  L7270-7274  function  calls: checklistRefresh  tests: wo-checklist-entry
['pointerdown','mousedown','touchstart'].forEach#0  L7279-7281  callback
overlayShouldClose  L7282-7282  function  tests: wo-checklist-entry
document.querySelectorAll('.modal-overlay').forEach#0  L7283-7288  callback  calls: overlayShouldClose
linkify  L7292-7296  function  tests: wo-checklist-entry
openTenantUpdateModal  L7305-7315  function  calls: safeArray, openModal  tests: cap-036-batch2-ui
confirmTenantUpdate  L7316-7331  function  calls: esc, say, api, toast, closeModal  tests: cap-036-batch2-ui, no-numbered-recipient-prompt
woMuteList  L7332-7332  function  tests: wo-who-gets-messages
woMuteBadge  L7333-7336  function  calls: woMuteList, esc
openWoMsgs  L7338-7348  function  calls: safeArray, toast, woMuteList, closeModal, openModal
saveWoMsgs  L7349-7365  function  calls: api, fail, safeArray, toast, closeModal, renderWOPage, loadAll, logError
setWoNotifyMode  L7366-7375  function  calls: api, toast, safeArray, closeModal, renderWOPage, loadAll, logError
sendTenantManualUpdate  L7376-7376  function  calls: openTenantUpdateModal  tests: cap-036-batch2-ui, no-numbered-recipient-prompt
sendPhotoRequestSMS  L7378-7378  function  calls: openTenantUpdateModal  tests: cap-036-batch2-ui, no-numbered-recipient-prompt
tenantToggle  L7380-7387  function
toggleTenantField  L7389-7395  function  calls: api, toast, loadAll, openWODetail
saveWoMaxPrice  L7398-7406  function  calls: api, toast, loadAll, openWODetail
setVendorAccess  L7408-7417  function  calls: api, toast, loadAll, openWODetail
copyLink  L7419-7424  function  calls: toast
todayStr  L7428-7430  function
hubEnRoute  L7432-7456  function async  calls: toast, api, notifyPopShow  tests: wo-en-route
openSchedModal  L7457-7468  function  calls: todayStr, openModal, loadNearbyStrip
nearbyStripHtml  L7473-7493  function  calls: esc  tests: nearby-wos
openNearbyJob  L7494-7494  function  calls: closeModal, openWODetail
loadNearbyStrip  L7495-7510  function  calls: api, nearbyStripHtml, logError  tests: nearby-wos
closeSchedModal  L7511-7511  function  calls: closeModal
schedWindowChanged  L7512-7519  function  calls: todayStr
submitSchedModal  L7520-7539  function  calls: closeModal
submitAdminSched  L7542-7564  function  calls: api, closeModal, loadAll
toast  L7566-7571  function  tests: asset-outlook, fi-billing-card, fi-duplicate-check, fi-match-originals (+14)
logError  L7574-7580  function  calls: renderErrorLog  tests: client-quota-resilience, devlog-tools, nearby-wos, network-drop-quiet-log (+1)
loadTradeAccessDefaults  L7581-7604  function  calls: api, esc
saveTradeAccessDefault  L7606-7619  function  calls: toast, api, loadTradeAccessDefaults  tests: devlog-tools
removeTradeAccessDefault  L7621-7631  function  calls: api, toast, loadTradeAccessDefaults
loadAlertFlags  L7633-7644  function  calls: api
saveAlertFlags  L7646-7658  function  calls: api, toast  tests: devlog-tools
renderErrorLog  L7660-7665  function  calls: esc  tests: devlog-tools
clearErrorLog  L7666-7666  function  calls: renderErrorLog, toast  tests: devlog-tools
wlStatusOf  L7680-7680  function
loadVendorTaskReviewQueue  L7682-7690  function  calls: api, renderVendorTaskReviewQueue, dlLoadFailed  tests: devlog-tools
renderVendorTaskReviewQueue  L7691-7711  function  calls: safeArray, esc  tests: devlog-tools
markVendorTaskReviewed  L7712-7720  function  calls: api, toast, loadVendorTaskReviewQueue  tests: vendor-task-requests
loadWishlist  L7722-7728  function  calls: api, renderWishlist, dlLoadFailed
addWishlistItem  L7729-7732  function  calls: api, loadWishlist, toast  tests: devlog-tools
setWishlistStatus  L7733-7738  function  calls: api, renderWishlist, toast
renderWishlist  L7739-7771  function  calls: wlStatusOf
deleteWishlistItem  L7772-7775  function  calls: api, renderWishlist, toast
loadVendorAccessRequests  L7782-7790  function  calls: api, renderVendorAccessRequests, updateVendorAccessRequestBadges, dlLoadFailed
renderVendorAccessRequests  L7791-7808  function  calls: safeArray, esc
decideVendorAccessRequest  L7809-7816  function  calls: api, toast, loadVendorAccessRequests, loadAll
updateVendorAccessRequestBadges  L7817-7827  function
goToVendorAccessRequests  L7828-7831  function  calls: showPage
clearWishlistDone  L7832-7838  function  calls: wlStatusOf, toast, api, loadWishlist  tests: devlog-tools
loadCache  L7842-7846  function  calls: api, renderCache, logError  tests: devlog-tools
renderCache  L7847-7866  function
flagCache  L7867-7870  function  calls: api, toast, loadCache
refreshCache  L7871-7874  function  calls: api, toast, loadCache
document.addEventListener('DOMContentLoaded')  L7877-7881  callback  calls: addWishlistItem, renderErrorLog
pinCheckScopeEl  L7898-7901  function
updatePinActionBar  L7903-7910  function  calls: pinCheckScopeEl
selectAllPinChecks  L7912-7916  function  calls: pinCheckScopeEl, updatePinActionBar
clearPinChecks  L7920-7928  function
previewSendPin  L7930-7945  function  calls: openModal, api
confirmSendPin  L7947-7963  function  calls: api, esc, loadPortalAccess, closeModal
_contactPhone  L7973-7977  function  calls: safeArray
openSendMessageModal  L7978-7989  function  calls: _contactPhone, openModal  tests: cap-036-batch2-ui
openWOMessageModal  L7992-8011  function  calls: safeArray, openSendMessageModal, _pickSendMessageRecipient  tests: no-numbered-recipient-prompt
_pickSendMessageRecipient  L8016-8024  function  calls: esc, openModal  tests: cap-036-batch2-ui, no-numbered-recipient-prompt
_chooseSendMessageRecipient  L8025-8030  function  calls: closeModal, openSendMessageModal  tests: cap-036-batch2-ui
confirmSendMessage  L8031-8062  function  calls: api, esc, toast, closeModal, loadAll, openWODetail
bulkSendPinFromTab  L8064-8071  function  calls: openBulkPinSendQueue
openBulkPinSendQueue  L8073-8088  function  calls: esc, openModal
previewSendWelcome  L8108-8124  function  calls: openModal, api
confirmSendWelcome  L8126-8146  function  calls: toast, api, esc, closeModal, loadAll, loadPortalAccess
bulkSendWelcomeFromTab  L8148-8184  function  calls: esc, openModal, api
executeBulkSendWelcome  L8186-8214  function async  calls: toast, apiPromise, clearPinChecks, loadAll
smsSegmentInfo  L8220-8227  function
loadMessagingPage  L8238-8240  function  calls: api, renderTemplateList
renderTemplateList  L8242-8266  function  calls: esc, updateTplSegmentInfo
updateTplSegmentInfo  L8268-8274  function  calls: smsSegmentInfo
saveTemplate  L8276-8286  function  calls: api, toast
openPropertyNoticeModal  L8290-8305  function  calls: sortPropsNumeric, safeArray, esc, openModal, propertyNoticeRecalc
propertyNoticeRecalc  L8317-8324  function  calls: smsSegmentInfo
propertyNoticePropertyChanged  L8330-8334  function  calls: propertyNoticeRecalc
propertyNoticePreviewNow  L8336-8361  function  calls: api, propertyNoticeRecalc
sendPropertyNoticeNow  L8363-8386  function  calls: api, esc, toast, closeModal
executeBulkSendPin  L8388-8413  function async  calls: apiPromise, esc, clearPinChecks
apiPromise  L8415-8417  function  calls: api
addOwnerContact  L8423-8448  function  calls: toast, api, loadAll
renderOwnersPage  L8451-8544  function  calls: safeArray, api, paBadge, esc, loadPortalAccess, paSummary
toggleInactiveOwners  L8545-8554  function
setOwnerRate  L8559-8571  function  calls: api, toast, safeArray
openMoveInModal  L8575-8613  function  calls: sortPropsNumeric, safeArray, onMoveInPropertyChange, onMoveInUnitChange, openModal
onMoveInPropertyChange  L8615-8625  function  calls: safeArray, onMoveInUnitChange
onMoveInUnitChange  L8627-8677  function  calls: safeArray, loadMoveInWOPanel, esc
loadMoveInWOPanel  L8680-8711  function  calls: safeArray, esc
submitMoveIn  L8713-8873  function async  calls: esc, safeArray, apiWithTimeout, api, toast, closeModal, loadAll
apiWithTimeout  L8875-8880  function
openTemplateModal  L8918-8922  function  calls: renderTemplatePicker, openModal, refreshTemplates
renderTemplatePicker  L8924-8947  function  calls: safeArray, esc
applyTemplate  L8949-8957  function  calls: closeModal, toast
showKeysView  L8962-8974  function  calls: renderKeysView, refreshMasterKeys
hideKeysView  L8976-8982  function
keySearch  L8985-9095  function  calls: safeArray, esc
renderKeysView  L9097-9168  function  calls: api, sortPropsNumeric, safeArray, esc, renderKeyRow
renderKeyRow  L9170-9204  function  calls: esc
switchShoppingTab  L9217-9227  function  calls: refreshMaterials, refreshReturns
refreshMaterials  L9231-9236  function  calls: api, renderMaterials
renderMaterials  L9238-9293  function  calls: esc
loadWOMaterials  L9295-9315  function  calls: api, esc
toggleMaterialStatus  L9317-9319  function  calls: api, refreshMaterials
deleteMaterialItem  L9321-9323  function  calls: api
openAddMaterialModal  L9326-9336  function  calls: safeArray, openModal
submitAddMaterial  L9338-9360  function  calls: toast, safeArray, api, closeModal, loadWOMaterials
refreshReturns  L9364-9369  function  calls: api, renderReturns
renderReturns  L9371-9397  function  calls: returnRow
returnRow  L9399-9408  function  calls: esc
markReturned  L9410-9412  function  calls: api, refreshReturns
openAddReturnModal  L9414-9417  function  calls: openModal
submitAddReturn  L9419-9431  function  calls: toast, api, closeModal, refreshReturns
refreshMasterKeys  L9435-9440  function  calls: api, renderMasterKeys
renderMasterKeys  L9442-9465  function  calls: safeArray, esc
openMasterKeyHoldersModal  L9474-9487  function  calls: safeArray, esc, openModal, refreshMasterKeyHolders
refreshMasterKeyHolders  L9488-9505  function  calls: api, safeArray, esc
submitMasterKeyHolder  L9506-9517  function  calls: toast, api, refreshMasterKeyHolders
removeMasterKeyHolder  L9518-9521  function  calls: api, toast, refreshMasterKeyHolders
editMasterKey  L9523-9533  function  calls: toast, api, refreshMasterKeys
openBulkAssignModal  L9536-9543  function  calls: ownerOptionsHtml, openModal
submitBulkAssign  L9545-9555  function  calls: toast, api, loadAll, closeModal
openAddMasterKeyModal  L9557-9562  function  calls: ownerOptionsHtml, openModal
submitAddMasterKey  L9564-9572  function  calls: toast, api, closeModal, refreshMasterKeys
openManageTemplatesModal  L9579-9582  function  calls: openModal, refreshTemplates  tests: devlog-tools
refreshTemplates  L9585-9592  function  calls: api, renderTemplates, renderTemplatePicker
renderTemplates  L9594-9615  function  calls: esc, safeArray, recurSummaryHtml
pmOpen  L9620-9620  function  calls: openModal, pmLoad  tests: devlog-tools, pm-plans
pmLoad  L9621-9629  function  calls: pmRender, api, safeArray
pmBusy  L9630-9630  function  tests: pm-plans
pmWrite  L9632-9641  function  calls: pmBusy, api, toast, after, pmLoad  tests: pm-plans
pmStatusChip  L9642-9645  function  calls: esc
pmPropLabel  L9646-9646  function  calls: recurTargetLabel
pmRender  L9647-9656  function  calls: esc, pmPlansHtml, pmEnrollHtml
pmEnrollHtml  L9657-9674  function  calls: pmEnrollFormHtml, esc, pmPropLabel, pmStatusChip, safeArray
pmEndTap  L9676-9680  function  calls: pmSetStatus
pmSetStatus  L9681-9681  function  calls: pmWrite
pmOpenEnroll  L9682-9682  function  calls: pmRender
pmEnrollFormHtml  L9683-9706  function  calls: sortPropsNumeric, safeArray, esc
pmFormSet  L9707-9707  function  calls: pmRender
pmDoPreview  L9708-9712  function  calls: api, pmRender
pmDoEnroll  L9713-9716  function  calls: pmWrite
pmPlansHtml  L9717-9731  function  calls: pmPlanFormHtml, esc, pmStatusChip
pmOpenPlan  L9732-9737  function  calls: pmRender
pmPlanFormHtml  L9738-9751  function  calls: recurIsOn, esc
pmTplToggle  L9752-9752  function
pmSavePlan  L9753-9758  function  calls: toast, pmWrite
recurIsOn  L9765-9765  function
recurTargetsOf  L9766-9766  function
recurTargetLabel  L9767-9771  function  calls: safeArray
recurDescribe  L9772-9782  function  calls: recurIsOn  tests: recurring-wo-ui
recurSummaryHtml  L9783-9789  function  calls: recurIsOn, recurTargetsOf, safeArray, esc, recurDescribe  tests: recurring-wo-ui
toggleRecurrenceBox  L9790-9795  function  calls: syncRecurrenceFields
syncRecurrenceFields  L9796-9801  function
applyRecurrencePreset  L9802-9813  function  calls: syncRecurrenceFields  tests: recurring-wo-ui
recurFillForm  L9814-9837  function  calls: $, recurIsOn, safeArray, esc, recurTargetsOf, fillTemplateTargetUnits, renderTemplateTargets, toggleRecurrenceBox, loadSnippets  tests: recurring-wo-ui
fillTemplateTargetUnits  L9838-9842  function  calls: safeArray, esc
addTemplateTarget  L9843-9848  function  calls: toast, renderTemplateTargets  tests: recurring-wo-ui
removeTemplateTarget  L9849-9849  function  calls: renderTemplateTargets
renderTemplateTargets  L9850-9855  function  calls: esc, recurTargetLabel
recurReadForm  L9856-9871  function  calls: $  tests: recurring-wo-ui
previewRecurrence  L9872-9878  function  calls: recurReadForm, toast, api  tests: recurring-wo-ui
loadSnippets  L9879-9885  function  calls: api, esc
insertTemplateSnippet  L9886-9891  function  tests: recurring-wo-ui
saveDescAsSnippet  L9892-9897  function  calls: toast, api, loadSnippets  tests: recurring-wo-ui
packListHtml  L9899-9901  function  calls: esc
openSeasonalPackModal  L9902-9916  function  calls: openModal, esc, api, fail, packListHtml  tests: seasonal-pm-pack
confirmSeasonalPack  L9917-9930  function  calls: api, esc, refreshTemplates  tests: seasonal-pm-pack
copyTemplate  L9931-9938  function  calls: api, toast, refreshTemplates, openEditTemplateModal  tests: recurring-wo-ui, seasonal-pm-pack
openPostNowModal  L9939-9952  function  calls: recurTargetsOf, esc, recurTargetLabel, openModal  tests: recurring-wo-ui
submitPostNow  L9953-9969  function  calls: toast, api, closeModal, refreshTemplates, loadAll  tests: recurring-wo-ui
loadUnitRecurring  L9971-9981  function  calls: api, recurTargetsOf, esc, recurIsOn, recurDescribe  tests: recurring-wo-ui
unitLinkTemplate  L9982-9988  function  calls: api, toast, loadUnitRecurring, refreshTemplates  tests: recurring-wo-ui
openAddTemplateModal  L9991-10001  function  calls: ownerOptionsHtml, recurFillForm, openModal
openEditTemplateModal  L10005-10021  function  calls: toast, openAddTemplateModal, recurFillForm  tests: seasonal-pm-pack
submitAddTemplate  L10023-10048  function  calls: toast, recurReadForm, api, closeModal, refreshTemplates
createWOFromTemplate  L10053-10057  function  calls: closeModal, openNewWOModal, applySheetTemplate
applySheetTemplate  L10059-10083  function  calls: closeModal, toast
injectMasterKeyInfo  L10089-10097  function  calls: esc
hubBillState  L10125-10128  function
hubBillHtml  L10130-10224  function  calls: safeArray, esc  tests: vendor-invoice-v2-hub
hubBillToggle  L10226-10235  function  calls: hubBillReadReceipts, hubBillVendorChanged, hubBillRenderReceipts, hubBillType, hubBillState  tests: vendor-invoice-v2-hub
hubBillOpen  L10239-10246  function  calls: hubBillToggle  tests: time-to-bill, vendor-invoice-v2-hub
hubBillUseLoggedTime  L10256-10304  function  calls: hubBillOpen, toast, safeArray, invTimeAmount, hubBillState, hubBillType, esc, hubBillCalc  tests: time-to-bill
hubBillVendorChanged  L10308-10328  function  calls: hubBillCalc
hubBillType  L10330-10340  function  calls: hubBillState, hubBillCalc  tests: time-to-bill
hubBillAddReceipt  L10342-10346  function  calls: hubBillReadReceipts, hubBillState, hubBillRenderReceipts
hubBillRemoveReceipt  L10348-10354  function  calls: hubBillState, hubBillReadReceipts, hubBillRenderReceipts
hubBillReadReceipts  L10357-10365  function  calls: hubBillState
hubBillSetPay  L10367-10371  function  calls: hubBillReadReceipts, hubBillState, hubBillRenderReceipts
hubBillRenderReceipts  L10373-10389  function  calls: hubBillState, esc, hubBillCalc
hubBillCalc  L10393-10428  function  calls: hubBillState, esc
refreshWOStatusBadge  L10436-10443  function  calls: api, toast
woAfterSkipped  L10448-10448  function  tests: after-photo-skip
afterSkipBadgeHTML  L10450-10458  function  calls: woAfterSkipped, esc  tests: after-photo-skip
