# html-index-2 - index.html lines 6320-10728
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

openAddPropertyModal  L6320-6326  function  calls: apResetForm, ownerOptionsHtml, renderApUnlinkedList, openModal
renderApUnlinkedList  L6330-6342  function  calls: safeArray, esc
linkUnlinkedProperty  L6343-6350  function  calls: toast, api, logError, closeModal, loadAll
submitAddProperty  L6352-6376  function  calls: apUnitCountValue, toast, apValidate, api, safeArray, esc, logError, closeModal, loadAll
fileToBase64  L6383-6390  function
parseVCardText  L6391-6416  function
applyContactCardFields  L6417-6426  function  calls: setIfEmpty
bindContactCardFields  L6427-6447  function  calls: fileToBase64, api, applyContactCardFields
openAddVendorModal  L6453-6453  function  calls: openModal
submitAddVendor  L6454-6472  function  calls: toast, api, logError, closeModal, loadAll  tests: vendor-translation
openEditWOModal  L6475-6527  function  calls: safeArray, sortPropsNumeric, populatePropSelect, ewoPopulateUnits, ewoPopulateTenants, tradeOptions, growDescArea, checklistToText, closeModal, openModal  tests: wo-checklist-entry
ewoPopulateUnits  L6529-6534  function  calls: safeArray
ewoPopulateTenants  L6536-6544  function  calls: safeArray
ewoUnitChanged  L6546-6546  function  calls: ewoPopulateTenants
submitEditWO  L6548-6579  function  calls: safeArray, checklistFromText, api, toast, closeModal, loadAll, logError
openEditVendorModal  L6582-6607  function  calls: safeArray, tradeOptions, evDocDateValue, api, renderEvBillingPropertyGrid, openModal
renderEvBillingPropertyGrid  L6610-6620  function  calls: sortPropsNumeric, safeArray, esc
openVendorLoanModal  L6625-6635  function  calls: openModal, loadVendorLoanLedger
loadVendorLoanLedger  L6636-6654  function  calls: api, esc, safeArray
submitVendorLoanEntry  L6655-6675  function  calls: toast, api, loadVendorLoanLedger
openVendorLoanModal  L6680-6690  function  calls: openModal, loadVendorLoanLedger
loadVendorLoanLedger  L6691-6709  function  calls: api, esc, safeArray
submitVendorLoanEntry  L6710-6730  function  calls: toast, api, loadVendorLoanLedger
submitEditVendor  L6731-6743  function  calls: api, logError, toast, closeModal, loadAll  tests: vendor-translation
openEditTenantModal  L6747-6763  function  calls: safeArray, esc, etInsShowCert, openModal
etInsShowCert  L6765-6769  function
etInsRefreshTenant  L6770-6772  function  calls: api, logError, toast
etInsPicked  L6773-6789  function  calls: toast, logError, api, etInsShowCert, etInsRefreshTenant
etInsView  L6790-6793  function
etInsRemove  L6794-6803  function  calls: api, logError, toast, etInsShowCert, etInsRefreshTenant
tenantInsState  L6805-6811  function  tests: tenant-insurance
tenantInsTag  L6812-6817  function  calls: tenantInsState, esc  tests: tenant-insurance
submitEditTenant  L6818-6845  function  calls: safeArray, api, logError, toast, closeModal, loadAll
epTypeChanged  L6856-6863  function  tests: tenant-wo-settings-ui
renderEpTwoUnitsScope  L6869-6879  function  calls: safeArray, esc  tests: tenant-wo-settings-ui
epComputedUnitCount  L6880-6882  function  calls: safeArray
toggleEpUnitCountOverride  L6883-6893  function  calls: epComputedUnitCount, epRenderUnitCountWarning
epRenderUnitCountWarning  L6894-6902  function  calls: epComputedUnitCount
renderEpUnitsSection  L6903-6924  function  calls: epComputedUnitCount, safeArray, esc
addUnitToEditedProperty  L6925-6945  function  calls: toast, api, safeArray, esc, logError, renderEpUnitsSection
renameEpUnit  L6946-6956  function  calls: safeArray, toast, api, logError, renderEpUnitsSection
deactivateEpUnit  L6961-6974  function  calls: safeArray, toast, api, logError, renderEpUnitsSection
openEditPropertyModal  L6975-6996  function  calls: ownerOptionsHtml, epTypeChanged, renderEpUnitsSection, renderEpTwoUnitsScope, openModal, loadTenantWOSettings, safeArray  tests: tenant-wo-settings-ui
submitEditProperty  L6997-7026  function  calls: epComputedUnitCount, toast, api, logError, closeModal, loadAll, loadTenantWOSettings  tests: tenant-wo-settings-ui
openModal  L7029-7029  function  calls: afterModalOpen  tests: cap-036-batch2-ui, nearby-wos, vendor-additional-work-ui, wo-checklist-entry
closeModal  L7030-7030  function  tests: cap-036-batch2-ui, wo-checklist-entry
afterModalOpen  L7032-7036  function  calls: checklistRefresh  tests: wo-checklist-entry
['pointerdown','mousedown','touchstart'].forEach#0  L7041-7043  callback
overlayShouldClose  L7044-7044  function  tests: wo-checklist-entry
document.querySelectorAll('.modal-overlay').forEach#0  L7045-7050  callback  calls: overlayShouldClose
linkify  L7054-7058  function  tests: wo-checklist-entry
openTenantUpdateModal  L7067-7077  function  calls: safeArray, openModal  tests: cap-036-batch2-ui
confirmTenantUpdate  L7078-7093  function  calls: esc, say, api, toast, closeModal  tests: cap-036-batch2-ui, no-numbered-recipient-prompt
setWoNotifyMode  L7094-7103  function  calls: api, toast, safeArray, closeModal, renderWOPage, loadAll, logError
sendTenantManualUpdate  L7104-7104  function  calls: openTenantUpdateModal  tests: cap-036-batch2-ui, no-numbered-recipient-prompt
sendPhotoRequestSMS  L7106-7106  function  calls: openTenantUpdateModal  tests: cap-036-batch2-ui, no-numbered-recipient-prompt
tenantToggle  L7108-7115  function
toggleTenantField  L7117-7123  function  calls: api, toast, loadAll, openWODetail
saveWoMaxPrice  L7126-7134  function  calls: api, toast, loadAll, openWODetail
setVendorAccess  L7136-7145  function  calls: api, toast, loadAll, openWODetail
copyLink  L7147-7152  function  calls: toast
todayStr  L7156-7158  function
hubEnRoute  L7160-7184  function async  calls: toast, api, notifyPopShow  tests: wo-en-route
openSchedModal  L7185-7196  function  calls: todayStr, openModal, loadNearbyStrip
nearbyStripHtml  L7201-7221  function  calls: esc  tests: nearby-wos
openNearbyJob  L7222-7222  function  calls: closeModal, openWODetail
loadNearbyStrip  L7223-7238  function  calls: api, nearbyStripHtml, logError  tests: nearby-wos
closeSchedModal  L7239-7239  function  calls: closeModal
schedWindowChanged  L7240-7247  function  calls: todayStr
submitSchedModal  L7248-7267  function  calls: closeModal
submitAdminSched  L7270-7292  function  calls: api, closeModal, loadAll
toast  L7294-7299  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
logError  L7302-7308  function  calls: renderErrorLog  tests: client-quota-resilience, devlog-tools, nearby-wos, network-drop-quiet-log (+1)
loadTradeAccessDefaults  L7309-7332  function  calls: api, esc
saveTradeAccessDefault  L7334-7347  function  calls: toast, api, loadTradeAccessDefaults  tests: devlog-tools
removeTradeAccessDefault  L7349-7359  function  calls: api, toast, loadTradeAccessDefaults
loadAlertFlags  L7361-7372  function  calls: api
saveAlertFlags  L7374-7386  function  calls: api, toast  tests: devlog-tools
renderErrorLog  L7388-7393  function  calls: esc  tests: devlog-tools
clearErrorLog  L7394-7394  function  calls: renderErrorLog, toast  tests: devlog-tools
wlStatusOf  L7408-7408  function
loadVendorTaskReviewQueue  L7410-7418  function  calls: api, renderVendorTaskReviewQueue, dlLoadFailed  tests: devlog-tools
renderVendorTaskReviewQueue  L7419-7439  function  calls: safeArray, esc  tests: devlog-tools
markVendorTaskReviewed  L7440-7448  function  calls: api, toast, loadVendorTaskReviewQueue  tests: vendor-task-requests
loadWishlist  L7450-7456  function  calls: api, renderWishlist, dlLoadFailed
addWishlistItem  L7457-7460  function  calls: api, loadWishlist, toast  tests: devlog-tools
setWishlistStatus  L7461-7466  function  calls: api, renderWishlist, toast
renderWishlist  L7467-7499  function  calls: wlStatusOf
deleteWishlistItem  L7500-7503  function  calls: api, renderWishlist, toast
loadVendorAccessRequests  L7510-7518  function  calls: api, renderVendorAccessRequests, updateVendorAccessRequestBadges, dlLoadFailed
renderVendorAccessRequests  L7519-7536  function  calls: safeArray, esc
decideVendorAccessRequest  L7537-7544  function  calls: api, toast, loadVendorAccessRequests, loadAll
updateVendorAccessRequestBadges  L7545-7555  function
goToVendorAccessRequests  L7556-7559  function  calls: showPage
clearWishlistDone  L7560-7566  function  calls: wlStatusOf, toast, api, loadWishlist  tests: devlog-tools
loadCache  L7570-7574  function  calls: api, renderCache, logError  tests: devlog-tools
renderCache  L7575-7594  function
flagCache  L7595-7598  function  calls: api, toast, loadCache
refreshCache  L7599-7602  function  calls: api, toast, loadCache
document.addEventListener('DOMContentLoaded')  L7605-7609  callback  calls: addWishlistItem, renderErrorLog
pinCheckScopeEl  L7626-7629  function
updatePinActionBar  L7631-7638  function  calls: pinCheckScopeEl
selectAllPinChecks  L7640-7644  function  calls: pinCheckScopeEl, updatePinActionBar
clearPinChecks  L7648-7656  function
previewSendPin  L7658-7673  function  calls: openModal, api
confirmSendPin  L7675-7691  function  calls: api, esc, loadPortalAccess, closeModal
_contactPhone  L7701-7705  function  calls: safeArray
openSendMessageModal  L7706-7717  function  calls: _contactPhone, openModal  tests: cap-036-batch2-ui
openWOMessageModal  L7720-7739  function  calls: safeArray, openSendMessageModal, _pickSendMessageRecipient  tests: no-numbered-recipient-prompt
_pickSendMessageRecipient  L7744-7752  function  calls: esc, openModal  tests: cap-036-batch2-ui, no-numbered-recipient-prompt
_chooseSendMessageRecipient  L7753-7758  function  calls: closeModal, openSendMessageModal  tests: cap-036-batch2-ui
confirmSendMessage  L7759-7790  function  calls: api, esc, toast, closeModal, loadAll, openWODetail
bulkSendPinFromTab  L7792-7799  function  calls: openBulkPinSendQueue
openBulkPinSendQueue  L7801-7816  function  calls: esc, openModal
previewSendWelcome  L7836-7852  function  calls: openModal, api
confirmSendWelcome  L7854-7874  function  calls: toast, api, esc, closeModal, loadAll, loadPortalAccess
bulkSendWelcomeFromTab  L7876-7912  function  calls: esc, openModal, api
executeBulkSendWelcome  L7914-7942  function async  calls: toast, apiPromise, clearPinChecks, loadAll
smsSegmentInfo  L7948-7955  function
loadMessagingPage  L7966-7968  function  calls: api, renderTemplateList
renderTemplateList  L7970-7994  function  calls: esc, updateTplSegmentInfo
updateTplSegmentInfo  L7996-8002  function  calls: smsSegmentInfo
saveTemplate  L8004-8014  function  calls: api, toast
openPropertyNoticeModal  L8018-8033  function  calls: sortPropsNumeric, safeArray, esc, openModal, propertyNoticeRecalc
propertyNoticeRecalc  L8045-8052  function  calls: smsSegmentInfo
propertyNoticePropertyChanged  L8058-8062  function  calls: propertyNoticeRecalc
propertyNoticePreviewNow  L8064-8089  function  calls: api, propertyNoticeRecalc
sendPropertyNoticeNow  L8091-8114  function  calls: api, esc, toast, closeModal
executeBulkSendPin  L8116-8141  function async  calls: apiPromise, esc, clearPinChecks
apiPromise  L8143-8145  function  calls: api
addOwnerContact  L8151-8176  function  calls: toast, api, loadAll
renderOwnersPage  L8179-8272  function  calls: safeArray, api, paBadge, esc, loadPortalAccess, paSummary
toggleInactiveOwners  L8273-8282  function
setOwnerRate  L8287-8299  function  calls: api, toast, safeArray
openMoveInModal  L8303-8341  function  calls: sortPropsNumeric, safeArray, onMoveInPropertyChange, onMoveInUnitChange, openModal
onMoveInPropertyChange  L8343-8353  function  calls: safeArray, onMoveInUnitChange
onMoveInUnitChange  L8355-8405  function  calls: safeArray, loadMoveInWOPanel, esc
loadMoveInWOPanel  L8408-8439  function  calls: safeArray, esc
submitMoveIn  L8441-8601  function async  calls: esc, safeArray, apiWithTimeout, api, toast, closeModal, loadAll
apiWithTimeout  L8603-8608  function
openTemplateModal  L8646-8650  function  calls: renderTemplatePicker, openModal, refreshTemplates
renderTemplatePicker  L8652-8675  function  calls: safeArray, esc
applyTemplate  L8677-8685  function  calls: closeModal, toast
showKeysView  L8690-8702  function  calls: renderKeysView, refreshMasterKeys
hideKeysView  L8704-8710  function
keySearch  L8713-8823  function  calls: safeArray, esc
renderKeysView  L8825-8896  function  calls: api, sortPropsNumeric, safeArray, esc, renderKeyRow
renderKeyRow  L8898-8932  function  calls: esc
switchShoppingTab  L8945-8955  function  calls: refreshMaterials, refreshReturns
refreshMaterials  L8959-8964  function  calls: api, renderMaterials
renderMaterials  L8966-9021  function  calls: esc
loadWOMaterials  L9023-9043  function  calls: api, esc
toggleMaterialStatus  L9045-9047  function  calls: api, refreshMaterials
deleteMaterialItem  L9049-9051  function  calls: api
openAddMaterialModal  L9054-9064  function  calls: safeArray, openModal
submitAddMaterial  L9066-9088  function  calls: toast, safeArray, api, closeModal, loadWOMaterials
refreshReturns  L9092-9097  function  calls: api, renderReturns
renderReturns  L9099-9125  function  calls: returnRow
returnRow  L9127-9136  function  calls: esc
markReturned  L9138-9140  function  calls: api, refreshReturns
openAddReturnModal  L9142-9145  function  calls: openModal
submitAddReturn  L9147-9159  function  calls: toast, api, closeModal, refreshReturns
refreshMasterKeys  L9163-9168  function  calls: api, renderMasterKeys
renderMasterKeys  L9170-9193  function  calls: safeArray, esc
openMasterKeyHoldersModal  L9202-9215  function  calls: safeArray, esc, openModal, refreshMasterKeyHolders
refreshMasterKeyHolders  L9216-9233  function  calls: api, safeArray, esc
submitMasterKeyHolder  L9234-9245  function  calls: toast, api, refreshMasterKeyHolders
removeMasterKeyHolder  L9246-9249  function  calls: api, toast, refreshMasterKeyHolders
editMasterKey  L9251-9261  function  calls: toast, api, refreshMasterKeys
openBulkAssignModal  L9264-9271  function  calls: ownerOptionsHtml, openModal
submitBulkAssign  L9273-9283  function  calls: toast, api, loadAll, closeModal
openAddMasterKeyModal  L9285-9290  function  calls: ownerOptionsHtml, openModal
submitAddMasterKey  L9292-9300  function  calls: toast, api, closeModal, refreshMasterKeys
openManageTemplatesModal  L9307-9310  function  calls: openModal, refreshTemplates  tests: devlog-tools
refreshTemplates  L9313-9320  function  calls: api, renderTemplates, renderTemplatePicker
renderTemplates  L9322-9343  function  calls: esc, safeArray, recurSummaryHtml
pmOpen  L9348-9348  function  calls: openModal, pmLoad  tests: devlog-tools, pm-plans
pmLoad  L9349-9357  function  calls: pmRender, api, safeArray
pmBusy  L9358-9358  function  tests: pm-plans
pmWrite  L9360-9369  function  calls: pmBusy, api, toast, pmLoad  tests: pm-plans
pmStatusChip  L9370-9373  function  calls: esc
pmPropLabel  L9374-9374  function  calls: recurTargetLabel
pmRender  L9375-9384  function  calls: esc, pmPlansHtml, pmEnrollHtml
pmEnrollHtml  L9385-9402  function  calls: pmEnrollFormHtml, esc, pmPropLabel, pmStatusChip, safeArray
pmEndTap  L9404-9408  function  calls: pmSetStatus
pmSetStatus  L9409-9409  function  calls: pmWrite
pmOpenEnroll  L9410-9410  function  calls: pmRender
pmEnrollFormHtml  L9411-9434  function  calls: sortPropsNumeric, safeArray, esc
pmFormSet  L9435-9435  function  calls: pmRender
pmDoPreview  L9436-9440  function  calls: api, pmRender
pmDoEnroll  L9441-9444  function  calls: pmWrite
pmPlansHtml  L9445-9459  function  calls: pmPlanFormHtml, esc, pmStatusChip
pmOpenPlan  L9460-9465  function  calls: pmRender
pmPlanFormHtml  L9466-9479  function  calls: recurIsOn, esc
pmTplToggle  L9480-9480  function
pmSavePlan  L9481-9486  function  calls: toast, pmWrite
recurIsOn  L9493-9493  function
recurTargetsOf  L9494-9494  function
recurTargetLabel  L9495-9499  function  calls: safeArray
recurDescribe  L9500-9510  function  calls: recurIsOn  tests: recurring-wo-ui
recurSummaryHtml  L9511-9517  function  calls: recurIsOn, recurTargetsOf, safeArray, esc, recurDescribe  tests: recurring-wo-ui
toggleRecurrenceBox  L9518-9523  function  calls: syncRecurrenceFields
syncRecurrenceFields  L9524-9529  function
applyRecurrencePreset  L9530-9541  function  calls: syncRecurrenceFields  tests: recurring-wo-ui
recurFillForm  L9542-9565  function  calls: $, recurIsOn, safeArray, esc, recurTargetsOf, fillTemplateTargetUnits, renderTemplateTargets, toggleRecurrenceBox, loadSnippets  tests: recurring-wo-ui
fillTemplateTargetUnits  L9566-9570  function  calls: safeArray, esc
addTemplateTarget  L9571-9576  function  calls: toast, renderTemplateTargets  tests: recurring-wo-ui
removeTemplateTarget  L9577-9577  function  calls: renderTemplateTargets
renderTemplateTargets  L9578-9583  function  calls: esc, recurTargetLabel
recurReadForm  L9584-9599  function  calls: $  tests: recurring-wo-ui
previewRecurrence  L9600-9606  function  calls: recurReadForm, toast, api  tests: recurring-wo-ui
loadSnippets  L9607-9613  function  calls: api, esc
insertTemplateSnippet  L9614-9619  function  tests: recurring-wo-ui
saveDescAsSnippet  L9620-9625  function  calls: toast, api, loadSnippets  tests: recurring-wo-ui
packListHtml  L9627-9629  function  calls: esc
openSeasonalPackModal  L9630-9644  function  calls: openModal, esc, api, fail, packListHtml  tests: seasonal-pm-pack
confirmSeasonalPack  L9645-9658  function  calls: api, esc, refreshTemplates  tests: seasonal-pm-pack
copyTemplate  L9659-9666  function  calls: api, toast, refreshTemplates, openEditTemplateModal  tests: recurring-wo-ui, seasonal-pm-pack
openPostNowModal  L9667-9680  function  calls: recurTargetsOf, esc, recurTargetLabel, openModal  tests: recurring-wo-ui
submitPostNow  L9681-9697  function  calls: toast, api, closeModal, refreshTemplates, loadAll  tests: recurring-wo-ui
loadUnitRecurring  L9699-9709  function  calls: api, recurTargetsOf, esc, recurIsOn, recurDescribe  tests: recurring-wo-ui
unitLinkTemplate  L9710-9716  function  calls: api, toast, loadUnitRecurring, refreshTemplates  tests: recurring-wo-ui
openAddTemplateModal  L9719-9729  function  calls: ownerOptionsHtml, recurFillForm, openModal
openEditTemplateModal  L9733-9749  function  calls: toast, openAddTemplateModal, recurFillForm  tests: seasonal-pm-pack
submitAddTemplate  L9751-9776  function  calls: toast, recurReadForm, api, closeModal, refreshTemplates
createWOFromTemplate  L9781-9785  function  calls: closeModal, openNewWOModal, applySheetTemplate
applySheetTemplate  L9787-9811  function  calls: closeModal, toast
injectMasterKeyInfo  L9817-9825  function  calls: esc
hubBillState  L9853-9856  function
hubBillHtml  L9858-9947  function  calls: safeArray, esc
hubBillToggle  L9949-9957  function  calls: hubBillReadReceipts, hubBillVendorChanged, hubBillRenderReceipts, hubBillType, hubBillState
hubBillOpen  L9961-9968  function  calls: hubBillToggle  tests: time-to-bill
hubBillUseLoggedTime  L9978-10026  function  calls: hubBillOpen, toast, safeArray, invTimeAmount, hubBillState, hubBillType, esc, hubBillCalc  tests: time-to-bill
hubBillVendorChanged  L10030-10050  function  calls: hubBillCalc
hubBillType  L10052-10062  function  calls: hubBillState, hubBillCalc  tests: time-to-bill
hubBillAddReceipt  L10064-10068  function  calls: hubBillReadReceipts, hubBillState, hubBillRenderReceipts
hubBillRemoveReceipt  L10070-10076  function  calls: hubBillState, hubBillReadReceipts, hubBillRenderReceipts
hubBillReadReceipts  L10079-10087  function  calls: hubBillState
hubBillSetPay  L10089-10093  function  calls: hubBillReadReceipts, hubBillState, hubBillRenderReceipts
hubBillRenderReceipts  L10095-10111  function  calls: hubBillState, esc, hubBillCalc
hubBillCalc  L10115-10150  function  calls: hubBillState, esc
refreshWOStatusBadge  L10158-10165  function  calls: api, toast
woAfterSkipped  L10170-10170  function  tests: after-photo-skip
afterSkipBadgeHTML  L10172-10180  function  calls: woAfterSkipped, esc  tests: after-photo-skip
hubSetAfterSkip  L10182-10191  function  calls: api, safeArray, toast
hubAfterSkipToggle  L10193-10195  function  calls: hubSetAfterSkip, openWODetail
hubBillSkipAfter  L10197-10199  function  calls: hubSetAfterSkip, hubBillSubmit  tests: after-photo-skip
hubBillNeeds  L10207-10222  function  calls: safeArray, woAfterSkipped, api  tests: vendor-job-order
hubBillShowNeeds  L10224-10240  function  calls: esc
hubBillMarkComplete  L10242-10249  function  calls: api, toast, loadAll, hubBillSubmit
hubBillSubmit  L10251-10369  function  calls: esc, say, hubBillReadReceipts, hubBillCalc, hubBillState, hubBillNeeds, hubBillShowNeeds, safeArray, api, toast, loadVendorBillForInvoice, invRefreshTimeForWO (+2)  tests: time-to-bill
invBuilderHtml  L10376-10443  function  calls: esc
loadInvoiceBuilder  L10446-10451  function  calls: loadVendorBillForInvoice, loadInvoiceTime, loadInvoiceMaterials
openMoveBillModal  L10462-10480  function  calls: toast, esc, openModal, mbmPreview
mbmPreview  L10482-10520  function  calls: api, esc
mbmConfirm  L10522-10561  function  calls: api, esc, toast, closeModal, loadAll, loadInvoiceReview, openWODetail
loadInvoiceMaterials  L10580-10647  function  calls: api, invRenderMaterials, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invToggleMat  L10649-10662  function  calls: toast, invRenderMaterials, invAutoPrice, calcInvoiceMarkup, invLoadStatus
invMatTotal  L10664-10671  function  calls: safeArray  tests: invoice-no-bill, pricing-model
invMatPickedIds  L10674-10680  function  calls: safeArray  tests: invoice-single-path
invRenderMaterials  L10682-10720  function  calls: safeArray, invMatTotal, esc
invRefreshMaterialsForWO  L10724-10728  function  calls: loadInvoiceMaterials
