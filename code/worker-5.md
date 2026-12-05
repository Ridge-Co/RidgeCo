# worker-5 - worker.js lines 17469-21276
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

approveEstimate  L17469-17511  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, sheetsRequest, setApprovalStage, notifyVendorTemplated, logTelemetry  tests: approval-stage, estimate-skip-vendor-sms, estimate-sms, scope-return-to-wo (+4)
depositApprove  L17531-17660  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: json, money2, fetchTab, findWO, woDepositEstimateCap, logTelemetry, fetchConfig, instantFeeConfig, instantPayEnabled, vendorBillAdjustments, softFail, qbAccessToken (+7)  tests: json-cells-gate-failure-reports, wo-deposit
depositClear  L17666-17693  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, qbAccessToken, qbDeleteBillSafe, ensureColumns, updateWOFields  tests: wo-deposit
depositLink  L17702-17789  function async  tabs: Estimates, Invoice_Review, Payment_Milestones, Scope_Signatures, Vendor_Bills, Vendors, Work_Orders  calls: json, paymentMilestonesTab, scopeSigTab, fetchTab, findWO, qbAccessToken, qbApi, qbFault, money2, woDepositEstimateCap, ensureColumns, updateWOFields (+2)  tests: milestone-amount-and-deposit-link, vendor-backcharge
backchargeTab  L17820-17825  function async  tabs: Vendor_Backcharges  calls: ensureTab, ensureColumns
backchargeRound  L17827-17827  function
backchargeLineDescription  L17830-17836  function  calls: backchargeRound  tests: vendor-backcharge
planBackchargeLines  L17841-17862  function  calls: backchargeRound, backchargeLineDescription  tests: vendor-backcharge
backchargeCredits  L17866-17869  function  calls: backchargeLineDescription  tests: vendor-backcharge
backchargeRowsFor  L17873-17882  function async  tabs: Vendor_Backcharges  calls: backchargeTab, fetchTab  tests: vendor-backcharge
backchargeStuckWarnings  L17883-17885  function
backchargeBillState  L17889-17896  function  tests: vendor-backcharge
backchargeWriteVerified  L17901-17923  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab
backchargeClaim  L17924-17931  function async  calls: backchargeWriteVerified  tests: vendor-backcharge
backchargeRelease  L17932-17936  function async  calls: backchargeWriteVerified
backchargeMarkApplied  L17940-17966  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab  tests: vendor-backcharge
backchargeFailureText  L17967-17967  function
backchargeList  L17970-17978  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab  tests: vendor-backcharge
backchargeAdd  L17981-18074  function async  tabs: Invoice_Review, Time_Entries, Vendor_Backcharges, Vendor_Bills, Vendors, Work_Orders  calls: json, backchargeTab, fetchTabs, findWO, backchargeRound, findRecentDuplicate, addRow, fetchTab, updateRow, logAndCollectError, backchargeFailureText, backchargeBillState  tests: vendor-backcharge
backchargeVoid  L18077-18109  function async  tabs: Time_Entries, Vendor_Backcharges  calls: json, backchargeTab, fetchTab, updateRow, logAndCollectError, backchargeFailureText  tests: vendor-backcharge
addEstimateVersion  L18111-18195  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, bidGroupWriteBlock, fetchTab, findRecentDuplicate, estimateLineItemsCanonical, findWO, softFail, vendorWantsSpanish, translateText, estimateEnglishFields, ensureColumns, addRow (+6)  tests: approval-stage, estimate-sms, estimate-translation, milestone-amount-and-deposit-link (+5)
backchargeResolve  L18199-18226  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab, backchargeWriteVerified, backchargeRelease, backchargeFailureText, softFail  tests: vendor-backcharge
backchargeApplyToQb  L18232-18300  function async  tabs: Invoice_Review, Vendor_Backcharges  calls: json, backchargeTab, fetchTabs, backchargeBillState, qbAccessToken, qbApi, qbFault, planBackchargeLines, backchargeRound, backchargeClaim, backchargeRelease, backchargeFailureText (+2)  tests: vendor-backcharge
getPricingConfig  L18313-18317  function async  calls: softFail, fetchConfig  tests: auth-session-pin-failure-reports, scope-variants
calcTieredEstimate  L18326-18337  function  tests: pricing-model, scope-addons, scope-core, scope-price-override (+2)
haversineKm  L18342-18342  function
nearbyRadiusKm  L18343-18343  function
listNearbyWOs  L18345-18368  function async  tabs: Properties, Tenants, Vendors, Work_Orders  calls: json, fetchTabs, fetchConfig, nearbyRadiusKm, haversineKm, isTenantCurrent
geocodeProperty  L18370-18376  function async  calls: json
clusterSuggestions  L18378-18388  function async  tabs: Properties  calls: json, fetchTab, haversineKm  tests: nearby-wos
savePropertyClusters  L18390-18403  function async  calls: json, sheetsRequest
importKeyRegistry  L18407-18440  function async  tabs: Properties, Units  calls: json, getAccessToken, fetchTab, sheetsRequest, set
generateEstimateText  L18444-18469  function async  tabs: Estimates  calls: json, getPricingConfig, calcTieredEstimate, fetchTab, parseJsonCell, softFail, englishOnly, anthropicMessages, aiCreditIsPausedError, aiCreditPausedJson  tests: estimate-translation, json-cells-money-failure-reports
logWOAudit  L18472-18474  function async  calls: logWOAuditMany  tests: after-photo-skip, fix-check, qb-sync-sliced, send-failure-reports (+10)
logWOAuditMany  L18488-18511  function async  tabs: WO_Audit  calls: ensureColumns, sheetsRequest, nextSafeId  tests: scope-return-to-wo, wo-bulk-void, wo-combine, wo-duplicate (+2)
logMessageAudit  L18515-18521  function async  calls: logWOAuditMany  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, send-failure-reports (+7)
getWOAudit  L18523-18542  function async  tabs: WO_Audit  calls: json, fetchTab, ownerAuditView, logTelemetry  tests: wo-max-price
translateToEnglish  L18544-18550  function async  calls: anthropicMessages, aiFailOpenNote  tests: wo-duplicate
translateText  L18557-18564  function async  calls: anthropicMessages, aiFailOpenNote  tests: scope-addons, send-failure-reports, vendor-translation
vendorWantsSpanish  L18575-18575  function  tests: estimate-translation, fewer-sheets-reads, vendor-description-spanish, vendor-translation (+1)
extractPreservedTokens  L18580-18587  function  tests: vendor-translation
preservedTokensIntact  L18588-18591  function  calls: extractPreservedTokens  tests: vendor-translation
htmlTagSkeleton  L18592-18592  function  tests: vendor-translation
plausiblyNonEnglish  L18595-18603  function  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope (+1)
englishOnly  L18607-18612  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+7)
translateBatchToEnglish  L18615-18634  function async  calls: anthropicMessages, aiCreditIsPausedError  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
estimateEnglishFields  L18639-18655  function async  calls: plausiblyNonEnglish, translateBatchToEnglish  tests: estimate-translation
estimateLinesEnglish  L18660-18668  function  calls: englishOnly  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
translateForVendorDetailed  L18672-18684  function async  calls: vendorWantsSpanish, translateText, preservedTokensIntact, htmlTagSkeleton  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, sms-cost-d16 (+5)
translateForVendor  L18685-18685  function async  calls: translateForVendorDetailed  tests: vendor-translation, wo-share-send
translateVendorEmail  L18690-18695  function async  calls: vendorWantsSpanish, translateForVendorDetailed  tests: vendor-translation
addWONote  L18699-18754  function async  tabs: Owners, Properties, Vendors, Work_Orders  calls: json, fetchTab, findWO, translateToEnglish, updateWOFields, logWOAudit, fetchConfig, sendSMS, softFail, fetchTabs, logSMS  tests: tenant-note-notify
ownerUpdateWO  L18758-18778  function async  tabs: Properties, Work_Orders  calls: json, ensureColumns, fetchTabs, findWO, updateRow, logWOAuditMany  tests: managed-by
adminUpdateWO  L18780-18818  function async  tabs: Owners, Properties, Units, Work_Orders  calls: json, fetchTab, ensureColumns, updateRow, logWOAuditMany, fetchTabs, propUnitText, smsGatedSend, softFail  tests: managed-by
appendDescription  L18820-18830  function async  tabs: Properties, Work_Orders  calls: json, fetchTabs, findWO, updateWOFields, logWOAudit
setTenantVisibility  L18832-18841  function async  tabs: Work_Orders  calls: json, fetchTab, updateRow, logWOAuditMany
dayBefore  L18865-18871  function  tests: turnover
nextTurnoverGroupId  L18873-18880  function  tests: turnover
createTurnoverWOs  L18886-18944  function async  tabs: Units, Work_Orders  calls: json, fetchTabs, nextTurnoverGroupId, dayBefore, createWorkOrder, ensureColumns, updateWOFields, logTelemetry  tests: turnover
startTurnoverManual  L18948-18950  function async  calls: createTurnoverWOs  tests: turnover
scheduleMoveOutWithTurnover  L18957-18979  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, updateRow, createTurnoverWOs  tests: turnover
releaseTurnoverCleaningIfReady  L18982-18993  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: turnover, wo-duplicate
releaseTurnoverByDate  L18997-19006  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: scheduler, turnover
bulkAssignMasterKey  L19010-19019  function async  tabs: Properties  calls: json, sheetsRequest, col
fetchMasterKeyHolders  L19031-19034  function async  tabs: Master_Key_Holders  calls: fetchTab, isMissingTabError  tests: fewer-sheets-reads, sheets-quota-stale-serve
setMasterKeyHolder  L19036-19044  function async  tabs: Master_Key_Holders  calls: json, fetchMasterKeyHolders, updateRow, addRow
listWOTemplates  L19046-19050  function async  tabs: WO_Templates  calls: fetchTab, json
listMaterials  L19052-19059  function async  tabs: Materials, Properties, Work_Orders  calls: fetchTab, json
findDriveFolder  L19063-19068  function async  tests: drive-property-folder
createDriveFolder  L19070-19073  function async  tests: drive-property-folder
findOrCreateFolder  L19075-19078  function async  calls: findDriveFolder, createDriveFolder  tests: drive-property-folder
driveStdFileName  L19085-19098  function  tests: drive-std-filename
drivePropertyFolder  L19102-19144  function async  tabs: Properties, Work_Orders  calls: fetchTabs, findWO, logTelemetry, softFail, findOrCreateFolder, findDriveFolder, createDriveFolder, ensureColumns, updateRowVerified  tests: drive-property-folder
uploadFileToDrive  L19146-19154  function async
updateWOField  L19156-19164  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex  tests: estimate-translation
updateOwnerBilling  L19171-19177  function async  tabs: Owners  calls: json, updateRow
getOwnerBilling  L19179-19183  function async  tabs: Owners  calls: json, fetchTab
adminMigrateTrades  L19233-19268  function async  calls: fetchTab, isMissingTabError, resolveTrade, updateRow, json
adminOwnerToUser  L19290-19394  function async  tabs: Owner_Users, Owners  calls: json, fetchTabs, qbOwnerDisplayName, fetchTab, isMissingTabError, addRow, updateRow
adminDuplicateOwners  L19396-19441  function async  tabs: Owners  calls: fetchTab, qbNormName, qbOwnerDisplayName, json, isMissingTabError
adminMergeOwner  L19444-19508  function async  tabs: Owners  calls: json, fetchTab, qbNormName, qbOwnerDisplayName, isMissingTabError, updateRow
adminDuplicateProperties  L19510-19559  function async  tabs: Properties  calls: fetchTab, qbNormAddress, json, isMissingTabError
adminMergeProperty  L19564-19640  function async  tabs: Properties, Units  calls: json, fetchTab, qbNormAddress, isMissingTabError, labelOf, updateRow
adminFixStaleTenants  L19642-19702  function async  tabs: Tenants, Units, Work_Orders  calls: fetchTabs, json, updateRow, fetchTab, isTenantCurrent
PIN_FORMAT_OK  L19714-19714  arrow
adminFixPins  L19716-19734  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: sheetsRequest, normalizePhone, PIN_FORMAT_OK, generatePIN, addRow, json
adminReformatSheets  L19736-19754  function async  calls: sheetsRequest, normalizePhone, generatePIN, json
testDriveAccess  L19756-19770  function async  calls: getAccessToken, json
adminDriveFileCheck  L19779-19810  function async  calls: json, getAccessToken  tests: drive-file-check
createUploadSession  L19812-19856  function async  calls: getAccessToken, json, drivePropertyFolder, driveStdFileName, findOrCreateFolder  tests: drive-std-filename, fix-check, shared-link-file-type
logAttachment  L19861-19878  function async  tabs: Attachments  calls: ensureColumns, softFail, addRow, getAccessToken, driveShareAnyone, updateWOField, json  tests: bg-upload-server, drive-std-filename, fix-check, vendor-additional-work
ensureUploadTabs  L19896-19904  function async  tabs: Upload_Intents  calls: sheetsRequest, ensureColumns
uploadClean  L19906-19906  function
uploadSplitIds  L19907-19907  function
uploadFields  L19910-19926  function  calls: uploadClean
uploadDeny  L19928-19931  function async  calls: logTelemetry, json
uploadCallerGuard  L19933-19940  function async  tabs: Work_Orders  calls: uploadDeny, findWO, fetchTab, vendorOwnsWO, vendorWriteDeny
uploadFail  L19941-19945  function async  calls: logTelemetry, uploadClean, json
uploadIntentJson  L19946-19948  function  calls: json
uploadIntentCreate  L19949-19958  function async  tabs: Upload_Intents  calls: addRow
uploadIntentRoute  L19961-19977  function async  tabs: Upload_Intents, Work_Orders  calls: uploadFields, json, uploadCallerGuard, findWO, fetchTab, ensureUploadTabs, uploadDeny, uploadIntentJson, uploadIntentCreate, uploadFail
uploadAppendTrashPhotos  L19981-20010  function async  tabs: Trash_Visits  calls: invalidateTabCache, fetchTab, uploadSplitIds, updateRowVerified, logTelemetry
uploadWriteDraftMarker  L20014-20025  function async  tabs: Upload_Intents  calls: invalidateTabCache, fetchTab, logTelemetry, uploadIntentCreate
uploadBindDraft  L20030-20052  function async  tabs: Upload_Intents  calls: ensureUploadTabs, uploadWriteDraftMarker, invalidateTabCache, fetchTab, uploadAppendTrashPhotos, updateRowVerified, logTelemetry
uploadRaceRebind  L20055-20065  function async  tabs: Upload_Intents  calls: fetchTab, uploadBindDraft, invalidateTabCache
uploadAttachRoute  L20068-20131  function async  tabs: Trash_Visits, Upload_Intents, Work_Orders  calls: uploadFields, json, uploadClean, ensureUploadTabs, fetchTab, uploadDeny, uploadCallerGuard, findWO, uploadIntentCreate, uploadRaceRebind, uploadIntentJson, updateRowVerified (+5)
uploadAttachWO  L20135-20163  function async  tabs: Attachments, Work_Orders  calls: invalidateTabCache, fetchTab, logAttachment, uploadClean, updateRowVerified, findWO, logTelemetry
adminEnsureReceiptsPaymentSource  L20176-20190  function async  tabs: Receipts  calls: sheetsRequest, json, ensureColumns
adminShareAttachments  L20192-20292  function async  tabs: Attachments  calls: fetchTab, getAccessToken, json, driveIsSharedAnyone, driveShareAnyoneVerbose, ensureColumns, updateRow, logTelemetry  tests: admin-share-attachments-smoke, share-attachments-limit
scheduleWO  L20296-20361  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fetchTab, json, updateWOFields, logWOAudit, resetVendorNudgeClock, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woSkipSet, woJobLabel, smsGatedSend (+4)  tests: appointment-shift, owner-scheduled-fix, proposal-netting-instant-fee, wo-en-route (+1)
enRouteStatusOk  L20371-20373  function  tests: wo-en-route
enRouteMinutesSince  L20375-20378  function  tests: wo-en-route
woEnRoute  L20379-20411  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, enRouteStatusOk, enRouteMinutesSince, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woJobLabel, updateWOFields, reportFailure (+1)  tests: wo-en-route
queueNotification  L20425-20442  function async  tabs: Notification_Queue  calls: ensureTab, ensureColumns, sheetsRequest, nextSafeId, softFail  tests: send-failure-reports, wo-duplicate
processPendingNotifications  L20445-20497  function async  tabs: Notification_Queue, Owners, Properties, Tenants, Vendors, Work_Orders  calls: sheetsRequest, json, fetchTabs, fetchTab, col, smsGatedSend, sendSMS, logSMS, reportFailure  tests: scheduler
ensureVendorReqTab  L20519-20522  function async  tabs: Vendor_Requests  calls: ensureTab, ensureColumns  tests: sms-cost-d16, vendor-additional-work
vendorBillExistsForWO  L20523-20526  function async  tabs: Vendor_Bills  calls: fetchTab
createVendorNudgeClock  L20532-20549  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, updateRow, next9amET, addRow, softFail  tests: wo-duplicate
resetVendorNudgeClock  L20555-20565  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, next9amET, updateRow, softFail  tests: vendor-nudges, wo-duplicate
createVendorRequest  L20570-20607  function async  tabs: Properties, Units, Vendor_Requests, Vendors, Work_Orders  calls: json, ensureVendorReqTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, updateRow, addRow  tests: vendor-nudges, welcome-send
addonNudgeHold  L20610-20610  function  tests: sms-cost-d16, vendor-additional-work
processVendorNudges  L20615-20721  function async  tabs: Attachments, Properties, Units, Vendor_Requests, Vendors, Work_Orders  calls: ensureVendorReqTab, fetchTab, fetchConfig, findWO, updateRow, woIsSilent, addonNudgeHold, addRow, smsReportIfFailed, sendSMS, formatUnitLabel, woJobLabel (+2)  tests: scheduler, sms-cost-d16, vendor-additional-work, vendor-nudges (+2)
ensureVendorTaskTab  L20739-20742  function async  tabs: Vendor_Task_Requests  calls: ensureTab, ensureColumns  tests: vendor-task-requests
createVendorTaskRequest  L20752-20792  function async  tabs: Properties, Units, Vendor_Task_Requests, Vendors, Work_Orders  calls: json, ensureVendorTaskTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, addRow  tests: vendor-task-requests
listVendorTaskRequests  L20799-20814  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskDone  L20820-20831  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
listVendorTaskPendingReview  L20836-20840  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskReviewed  L20844-20853  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
getOwnerNotifications  L20863-20867  function async  tabs: Owners  calls: json, fetchTab
saveOwnerNotifications  L20869-20874  function async  tabs: Owners  calls: json, updateRow
shouldNotifyOwner  L20876-20885  function async  tabs: Owners, Properties  calls: fetchTabs  tests: owner-scheduled-fix, vendor-additional-work, wo-duplicate, wo-status-popup
addWishlistItem  L20887-20895  function async  tabs: Wishlist  calls: ensureColumns, sheetsRequest, nextSafeId, json  tests: devlog-tools
setWishlistStatus  L20901-20909  function async  tabs: Wishlist  calls: json, ensureColumns, updateRow
twilioSignatureBase  L20941-20951  function  tests: sms-inbound-signature
twilioSignatureCompute  L20952-20956  function async  calls: bytesToB64, twilioSignatureBase  tests: sms-inbound-signature
smsSigSame  L20958-20963  function  tests: sms-inbound-signature
twilioSignatureCheck  L20965-20971  function async  calls: smsSigSame, twilioSignatureCompute
smsSigReadMode  L20973-20980  function async  tabs: Config  calls: sheetsRequest
smsSigReport  L20982-20990  function async  calls: reportFailure
smsInboundSignatureGate  L20997-21023  function async  calls: twilioSignatureCheck, smsSigReadMode, smsSigReport  tests: sms-inbound-signature
handleInboundSMS  L21025-21062  function async  tabs: Tenants, Vendors, Work_Orders  calls: smsInboundSignatureGate, fetchTab, normalizePhone, smsLogRecord, smsIntakeLast4, smsIntakeKeyword, fetchConfig, smsIntakeOn, smsIntakeRoute, twilioResponse, updateStatus, logSMS (+3)  tests: sms-inbound-signature
smsEstimate  L21076-21087  function  tests: sms-cost-d16
smsBaseLetter  L21105-21109  function
smsSanitize  L21113-21130  function  calls: smsBaseLetter, smsEstimate  tests: sms-cost-d16
smsSanitizeText  L21131-21131  arrow  calls: smsSanitize
smsDestinationCheck  L21137-21143  function  tests: sms-cost-d16
smsMaskPhones  L21161-21167  function  tests: demo-guard, sms-cost-d16
smsErrorInfo  L21169-21174  function  calls: smsMaskPhones  tests: demo-guard, sms-cost-d16
smsHash  L21179-21179  function
smsDedupeKey  L21180-21180  function  calls: smsHash
smsDedupeCheck  L21182-21186  function
smsDedupeRemember  L21187-21190  function
mqFindDuplicate  L21194-21210  function  calls: normalizePhone  tests: sms-cost-d16
mqFindRecentNudge  L21212-21224  function  calls: normalizePhone  tests: sms-cost-d16
mqFindKnownBad  L21226-21236  function  calls: normalizePhone  tests: sms-cost-d16
smsLogHeaders  L21243-21253  function async  tabs: SMS_Logs  calls: ensureColumns, isMissingTabError, ensureTab, sheetsRequest
smsLogAppend  L21256-21264  function async  tabs: SMS_Logs  calls: smsLogHeaders, sheetsRequest
smsLogRecord  L21266-21271  function async  calls: smsMaskPhones, smsLogAppend, reportFailure  tests: sms-cost-d16
smsReportRegionBlocked  L21273-21276  function async  calls: reportFailure  tests: sms-cost-d16
