# worker-6 - worker.js lines 20864-24668
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

releaseTurnoverByDate  L20864-20873  function async  tabs: Work_Orders  calls: fetchTab, updateWOFields, logTelemetry  tests: scheduler, turnover
bulkAssignMasterKey  L20877-20886  function async  tabs: Properties  calls: json, sheetsRequest, col
fetchMasterKeyHolders  L20898-20901  function async  tabs: Master_Key_Holders  calls: fetchTab, isMissingTabError  tests: fewer-sheets-reads, sheets-quota-stale-serve
setMasterKeyHolder  L20903-20911  function async  tabs: Master_Key_Holders  calls: json, fetchMasterKeyHolders, updateRow, addRow
listWOTemplates  L20913-20918  function async  tabs: WO_Templates  calls: fetchTab, json
listMaterials  L20920-20927  function async  tabs: Materials, Properties, Work_Orders  calls: fetchTab, json
findDriveFolder  L20931-20936  function async  tests: drive-property-folder
createDriveFolder  L20938-20941  function async  tests: drive-property-folder
findOrCreateFolder  L20943-20946  function async  calls: findDriveFolder, createDriveFolder  tests: drive-property-folder
driveStdFileName  L20953-20966  function  tests: drive-std-filename
drivePropertyFolder  L20970-21030  function async  tabs: Properties, Trash_Properties, Work_Orders  calls: fetchTabs, findDriveFolder, createDriveFolder, findWO, logTelemetry, softFail, findOrCreateFolder, ensureColumns, updateRowVerified  tests: drive-property-folder
uploadFileToDrive  L21032-21040  function async
updateWOField  L21042-21050  function async  tabs: Work_Orders  calls: sheetsRequest, idColIndex  tests: estimate-translation
updateOwnerBilling  L21057-21063  function async  tabs: Owners  calls: json, updateRow
getOwnerBilling  L21065-21069  function async  tabs: Owners  calls: json, fetchTab
adminMigrateTrades  L21101-21136  function async  calls: fetchTab, isMissingTabError, resolveTrade, updateRow, json
adminOwnerToUser  L21158-21262  function async  tabs: Owner_Users, Owners  calls: json, fetchTabs, qbOwnerDisplayName, fetchTab, isMissingTabError, addRow, updateRow
adminDuplicateOwners  L21264-21309  function async  tabs: Owners  calls: fetchTab, qbNormName, qbOwnerDisplayName, json, isMissingTabError
contactDupName  L21327-21327  function  tests: contact-dedup-finder
contactDupPhone  L21328-21328  function  calls: normalizePhone  tests: contact-dedup-finder
contactDupGroups  L21329-21340  function  calls: keyOf, contactDupPhone, contactDupName, nameOf  tests: contact-dedup-finder
adminDuplicateContacts  L21341-21391  function async  calls: json, fetchTabs, reportFailure, demoHide, contactDupName, nameOf, contactDupGroups, contactDupPhone  tests: contact-dedup-finder
adminMergeOwner  L21394-21458  function async  tabs: Owners  calls: json, fetchTab, qbNormName, qbOwnerDisplayName, isMissingTabError, updateRow  tests: property-duplicate-sweep
dupIgnorePairs  L21471-21478  function  calls: dupPairKey  tests: property-duplicate-sweep
dupPairKey  L21479-21479  function  tests: property-duplicate-sweep
propertySweepRedact  L21481-21488  function  tests: property-duplicate-sweep
propertySweepKeeper  L21491-21501  function  tests: property-duplicate-sweep
propertyDuplicateSweep  L21503-21565  function  calls: idColIndex, ppStr, demoIsDemoRow, propertyRefTargets, propertyRefTargetsCell, propertySweepRedact, ppMergeView, propertyMergePlan, qbNormAddress, dupPairKey, propertySweepKeeper  tests: property-duplicate-sweep
adminDuplicateProperties  L21566-21580  function async  tabs: Config, Properties  calls: propertyMergeLoad, propertyDuplicateSweep, dupIgnorePairs, ppFail, json  tests: property-duplicate-sweep
propertyMergedLeftovers  L21586-21671  function  calls: idColIndex, ppStr, demoIsDemoRow, propertyRefTargets, propertyRefTargetsCell  tests: merged-property-leftovers
adminMergedPropertyLeftovers  L21672-21684  function async  tabs: Properties  calls: propertyMergeLoad, propertyMergedLeftovers, ppFail, json  tests: merged-property-leftovers
adminDuplicatePropertiesIgnore  L21688-21720  function async  tabs: Properties  calls: json, fetchTab, ppStr, sheetsRequest, dupPairKey, dupIgnorePairs, setConfigKey, ppFail, ppAudit  tests: property-duplicate-sweep
adminMergePropertyRetired  L21726-21732  function async  calls: logTelemetry, ppStr, json  tests: property-duplicate-sweep
adminFixStaleTenants  L21734-21794  function async  tabs: Tenants, Units, Work_Orders  calls: fetchTabs, json, updateRow, fetchTab, isTenantCurrent
PIN_FORMAT_OK  L21806-21806  arrow
adminFixPins  L21808-21826  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: sheetsRequest, normalizePhone, PIN_FORMAT_OK, generatePIN, addRow, json
adminReformatSheets  L21828-21846  function async  calls: sheetsRequest, normalizePhone, generatePIN, json
testDriveAccess  L21848-21862  function async  calls: getAccessToken, json
adminDriveFileCheck  L21871-21902  function async  calls: json, getAccessToken  tests: drive-file-check
createUploadSession  L21904-21948  function async  calls: getAccessToken, json, drivePropertyFolder, driveStdFileName, findOrCreateFolder  tests: drive-std-filename, fix-check, shared-link-file-type
logAttachment  L21953-21970  function async  tabs: Attachments  calls: ensureColumns, softFail, addRow, getAccessToken, driveShareAnyone, updateWOField, json  tests: bg-upload-server, drive-std-filename, fix-check, vendor-additional-work
ensureUploadTabs  L21991-21999  function async  tabs: Upload_Intents  calls: sheetsRequest, ensureColumns
uploadClean  L22001-22001  function
uploadSplitIds  L22002-22002  function
uploadFields  L22005-22021  function  calls: uploadClean
uploadDeny  L22023-22026  function async  calls: logTelemetry, json
uploadCallerGuard  L22028-22040  function async  tabs: Work_Orders  calls: uploadDeny, findWO, fetchTab, vendorOwnsWO, vendorWasHelperOn, helperVendorsOn, vendorWriteDeny, helperWriteLockReason
uploadFail  L22041-22045  function async  calls: logTelemetry, uploadClean, json
uploadIntentJson  L22046-22048  function  calls: json
uploadIntentCreate  L22049-22058  function async  tabs: Upload_Intents  calls: addRow
uploadIntentRoute  L22061-22077  function async  tabs: Upload_Intents, Work_Orders  calls: uploadFields, json, uploadCallerGuard, findWO, fetchTab, ensureUploadTabs, uploadDeny, uploadIntentJson, uploadIntentCreate, uploadFail
uploadAppendTrashPhotos  L22081-22110  function async  tabs: Trash_Visits  calls: invalidateTabCache, fetchTab, uploadSplitIds, updateRowVerified, logTelemetry
uploadWriteDraftMarker  L22114-22125  function async  tabs: Upload_Intents  calls: invalidateTabCache, fetchTab, logTelemetry, uploadIntentCreate
uploadBindDraft  L22130-22152  function async  tabs: Upload_Intents  calls: ensureUploadTabs, uploadWriteDraftMarker, invalidateTabCache, fetchTab, uploadAppendTrashPhotos, updateRowVerified, logTelemetry
uploadRaceRebind  L22155-22165  function async  tabs: Upload_Intents  calls: fetchTab, uploadBindDraft, invalidateTabCache
uploadAttachRoute  L22168-22231  function async  tabs: Trash_Visits, Upload_Intents, Work_Orders  calls: uploadFields, json, uploadClean, ensureUploadTabs, fetchTab, uploadDeny, uploadCallerGuard, findWO, uploadIntentCreate, uploadRaceRebind, uploadIntentJson, updateRowVerified (+5)
uploadAttachWO  L22235-22263  function async  tabs: Attachments, Work_Orders  calls: invalidateTabCache, fetchTab, logAttachment, uploadClean, updateRowVerified, findWO, logTelemetry
adminEnsureReceiptsPaymentSource  L22276-22290  function async  tabs: Receipts  calls: sheetsRequest, json, ensureColumns
adminShareAttachments  L22292-22392  function async  tabs: Attachments  calls: fetchTab, getAccessToken, json, driveIsSharedAnyone, driveShareAnyoneVerbose, ensureColumns, updateRow, logTelemetry  tests: admin-share-attachments-smoke, share-attachments-limit
scheduleWO  L22396-22461  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fetchTab, json, updateWOFields, logWOAudit, resetVendorNudgeClock, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woSkipSet, woJobLabel, smsGatedSend (+4)  tests: appointment-shift, owner-scheduled-fix, proposal-netting-instant-fee, wo-en-route (+1)
enRouteStatusOk  L22471-22473  function  tests: wo-en-route
enRouteMinutesSince  L22475-22478  function  tests: wo-en-route
woEnRoute  L22479-22511  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, enRouteStatusOk, enRouteMinutesSince, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woJobLabel, updateWOFields, reportFailure (+1)  tests: wo-en-route
queueNotification  L22525-22542  function async  tabs: Notification_Queue  calls: ensureTab, ensureColumns, sheetsRequest, nextSafeId, softFail  tests: send-failure-reports, wo-duplicate
processPendingNotifications  L22545-22597  function async  tabs: Notification_Queue, Owners, Properties, Tenants, Vendors, Work_Orders  calls: sheetsRequest, json, fetchTabs, fetchTab, col, smsGatedSend, sendSMS, logSMS, reportFailure  tests: scheduler
ensureVendorReqTab  L22619-22622  function async  tabs: Vendor_Requests  calls: ensureTab, ensureColumns  tests: sms-cost-d16, vendor-additional-work
vendorBillExistsForWO  L22623-22626  function async  tabs: Vendor_Bills  calls: fetchTab
createVendorNudgeClock  L22632-22649  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, updateRow, next9amET, addRow, softFail  tests: wo-duplicate
resetVendorNudgeClock  L22655-22665  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, next9amET, updateRow, softFail  tests: vendor-nudges, wo-duplicate
createVendorRequest  L22670-22707  function async  tabs: Properties, Units, Vendor_Requests, Vendors, Work_Orders  calls: json, ensureVendorReqTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, updateRow, addRow  tests: vendor-nudges, welcome-send
addonNudgeHold  L22710-22710  function  tests: sms-cost-d16, vendor-additional-work
processVendorNudges  L22715-22829  function async  tabs: Attachments, Properties, Units, Vendor_Bills, Vendor_Requests, Vendors, Work_Orders  calls: ensureVendorReqTab, fetchTab, fetchConfig, findWO, updateRow, woIsSilent, woMutes, addonNudgeHold, addRow, smsReportIfFailed, sendSMS, formatUnitLabel (+3)  tests: scheduler, sms-cost-d16, vendor-additional-work, vendor-nudges (+3)
ensureVendorTaskTab  L22847-22850  function async  tabs: Vendor_Task_Requests  calls: ensureTab, ensureColumns  tests: vendor-task-requests
createVendorTaskRequest  L22860-22900  function async  tabs: Properties, Units, Vendor_Task_Requests, Vendors, Work_Orders  calls: json, ensureVendorTaskTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, addRow  tests: vendor-task-requests
listVendorTaskRequests  L22907-22922  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskDone  L22928-22939  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
listVendorTaskPendingReview  L22944-22948  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskReviewed  L22952-22961  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
getOwnerNotifications  L22971-22975  function async  tabs: Owners  calls: json, fetchTab
saveOwnerNotifications  L22977-22982  function async  tabs: Owners  calls: json, updateRow
shouldNotifyOwner  L22984-22993  function async  tabs: Owners, Properties  calls: fetchTabs  tests: owner-scheduled-fix, vendor-additional-work, wo-duplicate, wo-status-popup
addWishlistItem  L22995-23003  function async  tabs: Wishlist  calls: ensureColumns, sheetsRequest, nextSafeId, json  tests: devlog-tools
setWishlistStatus  L23009-23017  function async  tabs: Wishlist  calls: json, ensureColumns, updateRow
twilioSignatureBase  L23049-23059  function  tests: sms-inbound-signature
twilioSignatureCompute  L23060-23064  function async  calls: bytesToB64, twilioSignatureBase  tests: sms-inbound-signature
smsSigSame  L23066-23071  function  tests: sms-inbound-signature
twilioSignatureCheck  L23073-23079  function async  calls: smsSigSame, twilioSignatureCompute
smsSigReadMode  L23081-23088  function async  tabs: Config  calls: sheetsRequest
smsSigReport  L23090-23098  function async  calls: reportFailure
smsInboundSignatureGate  L23105-23131  function async  calls: twilioSignatureCheck, smsSigReadMode, smsSigReport  tests: sms-inbound-signature
handleInboundSMS  L23133-23170  function async  tabs: Tenants, Vendors, Work_Orders  calls: smsInboundSignatureGate, fetchTab, normalizePhone, smsLogRecord, smsIntakeLast4, smsIntakeKeyword, fetchConfig, smsIntakeOn, smsIntakeRoute, twilioResponse, updateStatus, logSMS (+3)  tests: sms-inbound-signature
smsEstimate  L23184-23195  function  tests: sms-cost-d16
smsBaseLetter  L23213-23217  function
smsSanitize  L23221-23238  function  calls: smsBaseLetter, smsEstimate  tests: sms-cost-d16
smsSanitizeText  L23239-23239  arrow  calls: smsSanitize
smsDestinationCheck  L23245-23251  function  tests: sms-cost-d16
smsMaskPhones  L23269-23275  function  tests: demo-guard, sms-cost-d16
smsErrorInfo  L23277-23282  function  calls: smsMaskPhones  tests: demo-guard, sms-cost-d16
smsHash  L23287-23287  function
smsDedupeKey  L23288-23288  function  calls: smsHash
smsDedupeCheck  L23290-23294  function
smsDedupeRemember  L23295-23298  function
mqFindDuplicate  L23302-23318  function  calls: normalizePhone  tests: sms-cost-d16
mqFindRecentNudge  L23320-23332  function  calls: normalizePhone  tests: sms-cost-d16
mqFindKnownBad  L23334-23344  function  calls: normalizePhone  tests: sms-cost-d16
smsLogHeaders  L23351-23361  function async  tabs: SMS_Logs  calls: ensureColumns, isMissingTabError, ensureTab, sheetsRequest
smsLogAppend  L23364-23372  function async  tabs: SMS_Logs  calls: smsLogHeaders, sheetsRequest
smsLogRecord  L23374-23379  function async  calls: smsMaskPhones, smsLogAppend, reportFailure  tests: sms-cost-d16
smsReportRegionBlocked  L23381-23384  function async  calls: reportFailure  tests: sms-cost-d16
woIsSilent  L23399-23399  function  tests: sms-cost-d16, vendor-additional-work, wo-silent-mode, wo-status-popup (+1)
woMuteList  L23404-23407  function  tests: wo-who-gets-messages
woMutes  L23408-23408  function  calls: woMuteList  tests: sms-cost-d16, vendor-additional-work, wo-status-popup, wo-who-gets-messages
woHiddenFromOwner  L23410-23410  function  tests: attachments-scope, owner-summary, wo-who-gets-messages
woSilentBlocks  L23412-23417  function  tests: wo-silent-mode
woSilentCheck  L23421-23433  function async  tabs: Work_Orders  calls: woSilentBlocks, findWO, fetchTab, woIsSilent, woMutes, reportFailure  tests: wo-silent-mode, wo-who-gets-messages
smsGateEvalFor  L23436-23448  function  calls: smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags  tests: wo-silent-mode, wo-status-popup
woSkipSet  L23450-23450  function
woSilentSkipRecord  L23453-23466  function async  tabs: Message_Queue  calls: smsSanitizeText, addRow, normalizePhone, reportFailure, logMessageAudit
sendSMSRaw  L23482-23553  function async  calls: normalizePhone, smsSanitize, woSilentCheck, smsLogRecord, smsDestinationCheck, smsReportRegionBlocked, smsDedupeKey, smsDedupeCheck, demoGuardSend, smsDedupeRemember, isStaging, smsMaskPhones (+1)  tests: appointment-shift, bug-class-tripwires, demo-guard, demo-hub-screen (+12)
sendSMS  L23567-23577  function async  calls: fetchConfig, normalizePhone, smsIsOwnNumber, sendSMSRaw  tests: appointment-shift, asset-registry, asset-warranty, config-cache (+33)
alertPushTokenOk  L23604-23612  function
validateAdminNotifyBody  L23615-23629  function
adminNotifyCountToday  L23632-23635  function
scrubPhones  L23638-23640  function  tests: door-watchdog
adminNotify  L23642-23688  function async  calls: logTelemetry, scrubPhones, json, validateAdminNotifyBody, sheetsRequest, configFromValues, adminNotifyCountToday, setConfigKey, sendSMS  tests: sms-cost-d16
doorWdName  L23734-23737  function
doorWdList  L23738-23741  function
doorWdAge  L23742-23745  function
evaluateDoorHealth  L23750-23793  function  calls: doorWdName, doorWdAge  tests: door-watchdog
doorWdComposeAlert  L23796-23806  function  calls: doorWdList  tests: door-watchdog
doorWdComposeRecovered  L23807-23809  function  tests: door-watchdog
doorWdParseState  L23813-23826  function  tests: door-watchdog
doorWdPrune  L23827-23834  function  tests: door-watchdog
doorWdDecide  L23838-23845  function  calls: doorWdPrune  tests: door-watchdog
doorWdNextState  L23848-23855  function  calls: doorWdPrune  tests: door-watchdog
doorWdAttempt  L23858-23876  function async
fetchDoorHealth  L23878-23891  function async  calls: doorWdAttempt  tests: door-watchdog
doorWdReadConfig  L23893-23896  function async  calls: sheetsRequest, configFromValues
doorWdWriteState  L23898-23903  function async  calls: setConfigKey, configFromValues, sheetsRequest
runDoorWatchdogPass  L23908-24022  function async  calls: scrubPhones, fail, fetchDoorHealth, doorWdReadConfig, doorWdParseState, doorWdPrune, evaluateDoorHealth, doorWdDecide, smsLogRecord, doorWdAge, doorWdComposeAlert, doorWdComposeRecovered (+4)  tests: door-watchdog
doorWatchdogCron  L24027-24042  function async  calls: runDoorWatchdogPass, logTelemetry, softFail, alertAdminOnFailure  tests: door-watchdog, scheduler
doorWatchdogStatus  L24044-24063  function async  calls: fetchDoorHealth, doorWdReadConfig, doorWdParseState, scrubPhones, evaluateDoorHealth, doorWdComposeAlert, doorWdDecide, doorWdPrune, json  tests: door-watchdog
doorWatchdogTest  L24073-24115  function async  calls: isStaging, json, doorWdWriteState, scrubPhones, doorWdReadConfig, sendSMS, sendSMSRaw, runDoorWatchdogPass  tests: door-watchdog
ensureSmsInfra  L24127-24139  function async  tabs: Message_Queue  calls: ensureTab, ensureColumns  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+7)
appendMissingTemplates  L24245-24259  function async  tabs: Message_Templates  calls: sheetsRequest  tests: estimate-sms
ensureMessageTemplates  L24260-24269  function async  tabs: Message_Templates  calls: ensureTab, ensureColumns, fetchTab, appendMissingTemplates, refreshUneditedTemplates  tests: estimate-sms, job-label
jobLabelTemplatePlan  L24282-24298  function  tests: job-label
jobLabelTemplateMigrate  L24301-24311  function async  tabs: Message_Templates  calls: ensureMessageTemplates, jobLabelTemplatePlan, fetchTab, json, updateRowVerified, softFail  tests: job-label
refreshUneditedTemplates  L24317-24333  function async  tabs: Message_Templates  calls: updateRowVerified, logTelemetry  tests: proposal-netting-instant-fee
renderTemplate  L24334-24336  function  tests: message-templates, sms-cost-d16, str-cal-impersonate, str-cleaning (+3)
getMessageTemplate  L24337-24341  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk (+1)
listMessageTemplates  L24343-24347  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab, json
updateMessageTemplate  L24349-24358  function async  tabs: Message_Templates  calls: json, updateRow
smsGateDecision  L24369-24392  function  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+11)
smsToggleOn  L24393-24393  arrow  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+10)
propToggleDef  L24412-24412  arrow  tests: fix-check, property-toggles
propToggleRaw  L24413-24413  arrow  tests: fix-check, property-toggles
propToggleOn  L24415-24418  function  calls: propToggleRaw, smsToggleOn  tests: fix-check, property-toggles, vendor-assign-email
propToggleStates  L24420-24422  function  calls: propToggleRaw, propToggleOn  tests: property-toggles
smsPropertyGateFlags  L24425-24433  function  calls: propToggleOn  tests: fix-check, mq-save-and-cron-storm, property-toggles, vendor-assign-email (+3)
propertyOwnerEmailOn  L24436-24439  function  calls: propToggleDef, propToggleOn  tests: property-toggles, vendor-additional-work
smsGateReasonsFor  L24456-24464  function  tests: property-toggles
smsGatePreview  L24470-24500  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, quietHoldUntil, isQuietHoursNow, nextQuietHoursEnd, smsGateReasonsFor  tests: property-toggles
ownerToggleApplyPlan  L24505-24530  function  calls: propToggleDef, propToggleRaw, propToggleOn  tests: property-toggles
propertyMergeFieldPlan  L24539-24552  function  tests: property-duplicate-sweep, property-toggles
propertyMergeWrites  L24554-24563  function  tests: property-duplicate-sweep, property-toggles
propertyRefTargets  L24594-24607  function  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
propertyRefTargetsCell  L24610-24613  function  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
propertyRefCellHits  L24614-24624  function  calls: propertyRefTargetsCell  tests: property-duplicate-sweep, property-toggles
propertyRefCellRepoint  L24625-24639  function  calls: propertyRefTargetsCell  tests: property-duplicate-sweep, property-toggles
tenantMovedOut  L24643-24648  function  tests: appointment-shift, fix-check, mq-save-and-cron-storm, property-toggles (+7)
tenantForQueuedText  L24652-24655  function  calls: normalizePhone, tenantMovedOut  tests: appointment-shift, property-toggles, sms-cost-d16, tenant-roster
mqRowsToObjects  L24658-24661  function  tests: sms-cost-d16
smsIsOwnNumber  L24663-24668  function  calls: normalizePhone  tests: sms-cost-d16
