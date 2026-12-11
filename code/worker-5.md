# worker-5 - worker.js lines 17473-21280
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

approveEstimate  L17473-17515  function async  tabs: Estimates, Work_Orders  calls: json, fetchTabs, addonEstimateActionBlock, findWO, sheetsRequest, setApprovalStage, notifyVendorTemplated, logTelemetry  tests: approval-stage, estimate-skip-vendor-sms, estimate-sms, scope-return-to-wo (+4)
depositApprove  L17535-17664  function async  tabs: Estimates, Properties, Units, Vendors, Work_Orders  calls: json, money2, fetchTab, findWO, woDepositEstimateCap, logTelemetry, fetchConfig, instantFeeConfig, instantPayEnabled, vendorBillAdjustments, softFail, qbAccessToken (+7)  tests: json-cells-gate-failure-reports, wo-deposit
depositClear  L17670-17697  function async  tabs: Work_Orders  calls: json, fetchTab, findWO, qbAccessToken, qbDeleteBillSafe, ensureColumns, updateWOFields  tests: wo-deposit
depositLink  L17706-17793  function async  tabs: Estimates, Invoice_Review, Payment_Milestones, Scope_Signatures, Vendor_Bills, Vendors, Work_Orders  calls: json, paymentMilestonesTab, scopeSigTab, fetchTab, findWO, qbAccessToken, qbApi, qbFault, money2, woDepositEstimateCap, ensureColumns, updateWOFields (+2)  tests: milestone-amount-and-deposit-link, vendor-backcharge
backchargeTab  L17824-17829  function async  tabs: Vendor_Backcharges  calls: ensureTab, ensureColumns
backchargeRound  L17831-17831  function
backchargeLineDescription  L17834-17840  function  calls: backchargeRound  tests: vendor-backcharge
planBackchargeLines  L17845-17866  function  calls: backchargeRound, backchargeLineDescription  tests: vendor-backcharge
backchargeCredits  L17870-17873  function  calls: backchargeLineDescription  tests: vendor-backcharge
backchargeRowsFor  L17877-17886  function async  tabs: Vendor_Backcharges  calls: backchargeTab, fetchTab  tests: vendor-backcharge
backchargeStuckWarnings  L17887-17889  function
backchargeBillState  L17893-17900  function  tests: vendor-backcharge
backchargeWriteVerified  L17905-17927  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab
backchargeClaim  L17928-17935  function async  calls: backchargeWriteVerified  tests: vendor-backcharge
backchargeRelease  L17936-17940  function async  calls: backchargeWriteVerified
backchargeMarkApplied  L17944-17970  function async  tabs: Vendor_Backcharges  calls: backchargeTab, logAndCollectError, updateRow, fetchTab  tests: vendor-backcharge
backchargeFailureText  L17971-17971  function
backchargeList  L17974-17982  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab  tests: vendor-backcharge
backchargeAdd  L17985-18078  function async  tabs: Invoice_Review, Time_Entries, Vendor_Backcharges, Vendor_Bills, Vendors, Work_Orders  calls: json, backchargeTab, fetchTabs, findWO, backchargeRound, findRecentDuplicate, addRow, fetchTab, updateRow, logAndCollectError, backchargeFailureText, backchargeBillState  tests: vendor-backcharge
backchargeVoid  L18081-18113  function async  tabs: Time_Entries, Vendor_Backcharges  calls: json, backchargeTab, fetchTab, updateRow, logAndCollectError, backchargeFailureText  tests: vendor-backcharge
addEstimateVersion  L18115-18199  function async  tabs: Estimates, Vendors, Work_Orders  calls: json, bidGroupWriteBlock, fetchTab, findRecentDuplicate, estimateLineItemsCanonical, findWO, softFail, vendorWantsSpanish, translateText, estimateEnglishFields, ensureColumns, addRow (+6)  tests: approval-stage, estimate-sms, estimate-translation, milestone-amount-and-deposit-link (+5)
backchargeResolve  L18203-18230  function async  tabs: Vendor_Backcharges  calls: json, backchargeTab, fetchTab, backchargeWriteVerified, backchargeRelease, backchargeFailureText, softFail  tests: vendor-backcharge
backchargeApplyToQb  L18236-18304  function async  tabs: Invoice_Review, Vendor_Backcharges  calls: json, backchargeTab, fetchTabs, backchargeBillState, qbAccessToken, qbApi, qbFault, planBackchargeLines, backchargeRound, backchargeClaim, backchargeRelease, backchargeFailureText (+2)  tests: vendor-backcharge
getPricingConfig  L18317-18321  function async  calls: softFail, fetchConfig  tests: auth-session-pin-failure-reports, scope-variants
calcTieredEstimate  L18330-18341  function  tests: pricing-model, scope-addons, scope-core, scope-price-override (+2)
haversineKm  L18346-18346  function
nearbyRadiusKm  L18347-18347  function
listNearbyWOs  L18349-18372  function async  tabs: Properties, Tenants, Vendors, Work_Orders  calls: json, fetchTabs, fetchConfig, nearbyRadiusKm, haversineKm, isTenantCurrent
geocodeProperty  L18374-18380  function async  calls: json
clusterSuggestions  L18382-18392  function async  tabs: Properties  calls: json, fetchTab, haversineKm  tests: nearby-wos
savePropertyClusters  L18394-18407  function async  calls: json, sheetsRequest
importKeyRegistry  L18411-18444  function async  tabs: Properties, Units  calls: json, getAccessToken, fetchTab, sheetsRequest, set
generateEstimateText  L18448-18473  function async  tabs: Estimates  calls: json, getPricingConfig, calcTieredEstimate, fetchTab, parseJsonCell, softFail, englishOnly, anthropicMessages, aiCreditIsPausedError, aiCreditPausedJson  tests: estimate-translation, json-cells-money-failure-reports
logWOAudit  L18476-18478  function async  calls: logWOAuditMany  tests: after-photo-skip, fix-check, qb-sync-sliced, send-failure-reports (+10)
logWOAuditMany  L18492-18515  function async  tabs: WO_Audit  calls: ensureColumns, sheetsRequest, nextSafeId  tests: scope-return-to-wo, wo-bulk-void, wo-combine, wo-duplicate (+2)
logMessageAudit  L18519-18525  function async  calls: logWOAuditMany  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, send-failure-reports (+7)
getWOAudit  L18527-18546  function async  tabs: WO_Audit  calls: json, fetchTab, ownerAuditView, logTelemetry  tests: wo-max-price
translateToEnglish  L18548-18554  function async  calls: anthropicMessages, aiFailOpenNote  tests: wo-duplicate
translateText  L18561-18568  function async  calls: anthropicMessages, aiFailOpenNote  tests: scope-addons, send-failure-reports, vendor-translation
vendorWantsSpanish  L18579-18579  function  tests: estimate-translation, fewer-sheets-reads, vendor-description-spanish, vendor-translation (+1)
extractPreservedTokens  L18584-18591  function  tests: vendor-translation
preservedTokensIntact  L18592-18595  function  calls: extractPreservedTokens  tests: vendor-translation
htmlTagSkeleton  L18596-18596  function  tests: vendor-translation
plausiblyNonEnglish  L18599-18607  function  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope (+1)
englishOnly  L18611-18616  function  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+7)
translateBatchToEnglish  L18619-18638  function async  calls: anthropicMessages, aiCreditIsPausedError  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
estimateEnglishFields  L18643-18659  function async  calls: plausiblyNonEnglish, translateBatchToEnglish  tests: estimate-translation
estimateLinesEnglish  L18664-18672  function  calls: englishOnly  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
translateForVendorDetailed  L18676-18688  function async  calls: vendorWantsSpanish, translateText, preservedTokensIntact, htmlTagSkeleton  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, sms-cost-d16 (+5)
translateForVendor  L18689-18689  function async  calls: translateForVendorDetailed  tests: vendor-translation, wo-share-send
translateVendorEmail  L18694-18699  function async  calls: vendorWantsSpanish, translateForVendorDetailed  tests: vendor-translation
addWONote  L18703-18758  function async  tabs: Owners, Properties, Vendors, Work_Orders  calls: json, fetchTab, findWO, translateToEnglish, updateWOFields, logWOAudit, fetchConfig, sendSMS, softFail, fetchTabs, logSMS  tests: tenant-note-notify
ownerUpdateWO  L18762-18782  function async  tabs: Properties, Work_Orders  calls: json, ensureColumns, fetchTabs, findWO, updateRow, logWOAuditMany  tests: managed-by
adminUpdateWO  L18784-18822  function async  tabs: Owners, Properties, Units, Work_Orders  calls: json, fetchTab, ensureColumns, updateRow, logWOAuditMany, fetchTabs, propUnitText, smsGatedSend, softFail  tests: managed-by
appendDescription  L18824-18834  function async  tabs: Properties, Work_Orders  calls: json, fetchTabs, findWO, updateWOFields, logWOAudit
setTenantVisibility  L18836-18845  function async  tabs: Work_Orders  calls: json, fetchTab, updateRow, logWOAuditMany
dayBefore  L18869-18875  function  tests: turnover
nextTurnoverGroupId  L18877-18884  function  tests: turnover
createTurnoverWOs  L18890-18948  function async  tabs: Units, Work_Orders  calls: json, fetchTabs, nextTurnoverGroupId, dayBefore, createWorkOrder, ensureColumns, updateWOFields, logTelemetry  tests: turnover
startTurnoverManual  L18952-18954  function async  calls: createTurnoverWOs  tests: turnover
scheduleMoveOutWithTurnover  L18961-18983  function async  tabs: Tenants  calls: json, fetchTab, ensureColumns, updateRow, createTurnoverWOs  tests: turnover
releaseTurnoverCleaningIfReady  L18986-18997  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: turnover, wo-duplicate
releaseTurnoverByDate  L19001-19010  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: scheduler, turnover
bulkAssignMasterKey  L19014-19023  function async  tabs: Properties  calls: json, sheetsRequest, col
fetchMasterKeyHolders  L19035-19038  function async  tabs: Master_Key_Holders  calls: fetchTab, isMissingTabError  tests: fewer-sheets-reads, sheets-quota-stale-serve
setMasterKeyHolder  L19040-19048  function async  tabs: Master_Key_Holders  calls: json, fetchMasterKeyHolders, updateRow, addRow
listWOTemplates  L19050-19054  function async  tabs: WO_Templates  calls: fetchTab, json
listMaterials  L19056-19063  function async  tabs: Materials, Properties, Work_Orders  calls: fetchTab, json
findDriveFolder  L19067-19072  function async  tests: drive-property-folder
createDriveFolder  L19074-19077  function async  tests: drive-property-folder
findOrCreateFolder  L19079-19082  function async  calls: findDriveFolder, createDriveFolder  tests: drive-property-folder
driveStdFileName  L19089-19102  function  tests: drive-std-filename
drivePropertyFolder  L19106-19148  function async  tabs: Properties, Work_Orders  calls: fetchTabs, findWO, logTelemetry, softFail, findOrCreateFolder, findDriveFolder, createDriveFolder, ensureColumns, updateRowVerified  tests: drive-property-folder
uploadFileToDrive  L19150-19158  function async
updateWOField  L19160-19168  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex  tests: estimate-translation
updateOwnerBilling  L19175-19181  function async  tabs: Owners  calls: json, updateRow
getOwnerBilling  L19183-19187  function async  tabs: Owners  calls: json, fetchTab
adminMigrateTrades  L19237-19272  function async  calls: fetchTab, isMissingTabError, resolveTrade, updateRow, json
adminOwnerToUser  L19294-19398  function async  tabs: Owner_Users, Owners  calls: json, fetchTabs, qbOwnerDisplayName, fetchTab, isMissingTabError, addRow, updateRow
adminDuplicateOwners  L19400-19445  function async  tabs: Owners  calls: fetchTab, qbNormName, qbOwnerDisplayName, json, isMissingTabError
adminMergeOwner  L19448-19512  function async  tabs: Owners  calls: json, fetchTab, qbNormName, qbOwnerDisplayName, isMissingTabError, updateRow
adminDuplicateProperties  L19514-19563  function async  tabs: Properties  calls: fetchTab, qbNormAddress, json, isMissingTabError
adminMergeProperty  L19568-19644  function async  tabs: Properties, Units  calls: json, fetchTab, qbNormAddress, isMissingTabError, labelOf, updateRow
adminFixStaleTenants  L19646-19706  function async  tabs: Tenants, Units, Work_Orders  calls: fetchTabs, json, updateRow, fetchTab, isTenantCurrent
PIN_FORMAT_OK  L19718-19718  arrow
adminFixPins  L19720-19738  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: sheetsRequest, normalizePhone, PIN_FORMAT_OK, generatePIN, addRow, json
adminReformatSheets  L19740-19758  function async  calls: sheetsRequest, normalizePhone, generatePIN, json
testDriveAccess  L19760-19774  function async  calls: getAccessToken, json
adminDriveFileCheck  L19783-19814  function async  calls: json, getAccessToken  tests: drive-file-check
createUploadSession  L19816-19860  function async  calls: getAccessToken, json, drivePropertyFolder, driveStdFileName, findOrCreateFolder  tests: drive-std-filename, fix-check, shared-link-file-type
logAttachment  L19865-19882  function async  tabs: Attachments  calls: ensureColumns, softFail, addRow, getAccessToken, driveShareAnyone, updateWOField, json  tests: bg-upload-server, drive-std-filename, fix-check, vendor-additional-work
ensureUploadTabs  L19900-19908  function async  tabs: Upload_Intents  calls: sheetsRequest, ensureColumns
uploadClean  L19910-19910  function
uploadSplitIds  L19911-19911  function
uploadFields  L19914-19930  function  calls: uploadClean
uploadDeny  L19932-19935  function async  calls: logTelemetry, json
uploadCallerGuard  L19937-19944  function async  tabs: Work_Orders  calls: uploadDeny, findWO, fetchTab, vendorOwnsWO, vendorWriteDeny
uploadFail  L19945-19949  function async  calls: logTelemetry, uploadClean, json
uploadIntentJson  L19950-19952  function  calls: json
uploadIntentCreate  L19953-19962  function async  tabs: Upload_Intents  calls: addRow
uploadIntentRoute  L19965-19981  function async  tabs: Upload_Intents, Work_Orders  calls: uploadFields, json, uploadCallerGuard, findWO, fetchTab, ensureUploadTabs, uploadDeny, uploadIntentJson, uploadIntentCreate, uploadFail
uploadAppendTrashPhotos  L19985-20014  function async  tabs: Trash_Visits  calls: invalidateTabCache, fetchTab, uploadSplitIds, updateRowVerified, logTelemetry
uploadWriteDraftMarker  L20018-20029  function async  tabs: Upload_Intents  calls: invalidateTabCache, fetchTab, logTelemetry, uploadIntentCreate
uploadBindDraft  L20034-20056  function async  tabs: Upload_Intents  calls: ensureUploadTabs, uploadWriteDraftMarker, invalidateTabCache, fetchTab, uploadAppendTrashPhotos, updateRowVerified, logTelemetry
uploadRaceRebind  L20059-20069  function async  tabs: Upload_Intents  calls: fetchTab, uploadBindDraft, invalidateTabCache
uploadAttachRoute  L20072-20135  function async  tabs: Trash_Visits, Upload_Intents, Work_Orders  calls: uploadFields, json, uploadClean, ensureUploadTabs, fetchTab, uploadDeny, uploadCallerGuard, findWO, uploadIntentCreate, uploadRaceRebind, uploadIntentJson, updateRowVerified (+5)
uploadAttachWO  L20139-20167  function async  tabs: Attachments, Work_Orders  calls: invalidateTabCache, fetchTab, logAttachment, uploadClean, updateRowVerified, findWO, logTelemetry
adminEnsureReceiptsPaymentSource  L20180-20194  function async  tabs: Receipts  calls: sheetsRequest, json, ensureColumns
adminShareAttachments  L20196-20296  function async  tabs: Attachments  calls: fetchTab, getAccessToken, json, driveIsSharedAnyone, driveShareAnyoneVerbose, ensureColumns, updateRow, logTelemetry  tests: admin-share-attachments-smoke, share-attachments-limit
scheduleWO  L20300-20365  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fetchTab, json, updateWOFields, logWOAudit, resetVendorNudgeClock, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woSkipSet, woJobLabel, smsGatedSend (+4)  tests: appointment-shift, owner-scheduled-fix, proposal-netting-instant-fee, wo-en-route (+1)
enRouteStatusOk  L20375-20377  function  tests: wo-en-route
enRouteMinutesSince  L20379-20382  function  tests: wo-en-route
woEnRoute  L20383-20415  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, enRouteStatusOk, enRouteMinutesSince, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woJobLabel, updateWOFields, reportFailure (+1)  tests: wo-en-route
queueNotification  L20429-20446  function async  tabs: Notification_Queue  calls: ensureTab, ensureColumns, sheetsRequest, nextSafeId, softFail  tests: send-failure-reports, wo-duplicate
processPendingNotifications  L20449-20501  function async  tabs: Notification_Queue, Owners, Properties, Tenants, Vendors, Work_Orders  calls: sheetsRequest, json, fetchTabs, fetchTab, col, smsGatedSend, sendSMS, logSMS, reportFailure  tests: scheduler
ensureVendorReqTab  L20523-20526  function async  tabs: Vendor_Requests  calls: ensureTab, ensureColumns  tests: sms-cost-d16, vendor-additional-work
vendorBillExistsForWO  L20527-20530  function async  tabs: Vendor_Bills  calls: fetchTab
createVendorNudgeClock  L20536-20553  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, updateRow, next9amET, addRow, softFail  tests: wo-duplicate
resetVendorNudgeClock  L20559-20569  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, next9amET, updateRow, softFail  tests: vendor-nudges, wo-duplicate
createVendorRequest  L20574-20611  function async  tabs: Properties, Units, Vendor_Requests, Vendors, Work_Orders  calls: json, ensureVendorReqTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, updateRow, addRow  tests: vendor-nudges, welcome-send
addonNudgeHold  L20614-20614  function  tests: sms-cost-d16, vendor-additional-work
processVendorNudges  L20619-20725  function async  tabs: Attachments, Properties, Units, Vendor_Requests, Vendors, Work_Orders  calls: ensureVendorReqTab, fetchTab, fetchConfig, findWO, updateRow, woIsSilent, addonNudgeHold, addRow, smsReportIfFailed, sendSMS, formatUnitLabel, woJobLabel (+2)  tests: scheduler, sms-cost-d16, vendor-additional-work, vendor-nudges (+2)
ensureVendorTaskTab  L20743-20746  function async  tabs: Vendor_Task_Requests  calls: ensureTab, ensureColumns  tests: vendor-task-requests
createVendorTaskRequest  L20756-20796  function async  tabs: Properties, Units, Vendor_Task_Requests, Vendors, Work_Orders  calls: json, ensureVendorTaskTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, addRow  tests: vendor-task-requests
listVendorTaskRequests  L20803-20818  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskDone  L20824-20835  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
listVendorTaskPendingReview  L20840-20844  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskReviewed  L20848-20857  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
getOwnerNotifications  L20867-20871  function async  tabs: Owners  calls: json, fetchTab
saveOwnerNotifications  L20873-20878  function async  tabs: Owners  calls: json, updateRow
shouldNotifyOwner  L20880-20889  function async  tabs: Owners, Properties  calls: fetchTabs  tests: owner-scheduled-fix, vendor-additional-work, wo-duplicate, wo-status-popup
addWishlistItem  L20891-20899  function async  tabs: Wishlist  calls: ensureColumns, sheetsRequest, nextSafeId, json  tests: devlog-tools
setWishlistStatus  L20905-20913  function async  tabs: Wishlist  calls: json, ensureColumns, updateRow
twilioSignatureBase  L20945-20955  function  tests: sms-inbound-signature
twilioSignatureCompute  L20956-20960  function async  calls: bytesToB64, twilioSignatureBase  tests: sms-inbound-signature
smsSigSame  L20962-20967  function  tests: sms-inbound-signature
twilioSignatureCheck  L20969-20975  function async  calls: smsSigSame, twilioSignatureCompute
smsSigReadMode  L20977-20984  function async  tabs: Config  calls: sheetsRequest
smsSigReport  L20986-20994  function async  calls: reportFailure
smsInboundSignatureGate  L21001-21027  function async  calls: twilioSignatureCheck, smsSigReadMode, smsSigReport  tests: sms-inbound-signature
handleInboundSMS  L21029-21066  function async  tabs: Tenants, Vendors, Work_Orders  calls: smsInboundSignatureGate, fetchTab, normalizePhone, smsLogRecord, smsIntakeLast4, smsIntakeKeyword, fetchConfig, smsIntakeOn, smsIntakeRoute, twilioResponse, updateStatus, logSMS (+3)  tests: sms-inbound-signature
smsEstimate  L21080-21091  function  tests: sms-cost-d16
smsBaseLetter  L21109-21113  function
smsSanitize  L21117-21134  function  calls: smsBaseLetter, smsEstimate  tests: sms-cost-d16
smsSanitizeText  L21135-21135  arrow  calls: smsSanitize
smsDestinationCheck  L21141-21147  function  tests: sms-cost-d16
smsMaskPhones  L21165-21171  function  tests: demo-guard, sms-cost-d16
smsErrorInfo  L21173-21178  function  calls: smsMaskPhones  tests: demo-guard, sms-cost-d16
smsHash  L21183-21183  function
smsDedupeKey  L21184-21184  function  calls: smsHash
smsDedupeCheck  L21186-21190  function
smsDedupeRemember  L21191-21194  function
mqFindDuplicate  L21198-21214  function  calls: normalizePhone  tests: sms-cost-d16
mqFindRecentNudge  L21216-21228  function  calls: normalizePhone  tests: sms-cost-d16
mqFindKnownBad  L21230-21240  function  calls: normalizePhone  tests: sms-cost-d16
smsLogHeaders  L21247-21257  function async  tabs: SMS_Logs  calls: ensureColumns, isMissingTabError, ensureTab, sheetsRequest
smsLogAppend  L21260-21268  function async  tabs: SMS_Logs  calls: smsLogHeaders, sheetsRequest
smsLogRecord  L21270-21275  function async  calls: smsMaskPhones, smsLogAppend, reportFailure  tests: sms-cost-d16
smsReportRegionBlocked  L21277-21280  function async  calls: reportFailure  tests: sms-cost-d16
