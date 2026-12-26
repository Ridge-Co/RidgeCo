# worker-6 - worker.js lines 21130-24809
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

adminDuplicateProperties  L21130-21144  function async  tabs: Config, Properties  calls: propertyMergeLoad, propertyDuplicateSweep, dupIgnorePairs, ppFail, json  tests: property-duplicate-sweep
propertyMergedLeftovers  L21150-21235  function  calls: idColIndex, ppStr, demoIsDemoRow, propertyRefTargets, propertyRefTargetsCell  tests: merged-property-leftovers
adminMergedPropertyLeftovers  L21236-21248  function async  tabs: Properties  calls: propertyMergeLoad, propertyMergedLeftovers, ppFail, json  tests: merged-property-leftovers
adminDuplicatePropertiesIgnore  L21252-21284  function async  tabs: Properties  calls: json, fetchTab, ppStr, sheetsRequest, dupPairKey, dupIgnorePairs, setConfigKey, ppFail, ppAudit  tests: property-duplicate-sweep
adminMergePropertyRetired  L21290-21296  function async  calls: logTelemetry, ppStr, json  tests: property-duplicate-sweep
adminFixStaleTenants  L21298-21358  function async  tabs: Tenants, Units, Work_Orders  calls: fetchTabs, json, updateRow, fetchTab, isTenantCurrent
PIN_FORMAT_OK  L21370-21370  arrow
adminFixPins  L21372-21390  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: sheetsRequest, normalizePhone, PIN_FORMAT_OK, generatePIN, addRow, json
adminReformatSheets  L21392-21410  function async  calls: sheetsRequest, normalizePhone, generatePIN, json
testDriveAccess  L21412-21426  function async  calls: getAccessToken, json
adminDriveFileCheck  L21435-21466  function async  calls: json, getAccessToken  tests: drive-file-check
createUploadSession  L21468-21512  function async  calls: getAccessToken, json, drivePropertyFolder, driveStdFileName, findOrCreateFolder  tests: drive-std-filename, fix-check, shared-link-file-type
logAttachment  L21517-21534  function async  tabs: Attachments  calls: ensureColumns, softFail, addRow, getAccessToken, driveShareAnyone, updateWOField, json  tests: bg-upload-server, drive-std-filename, fix-check, vendor-additional-work
ensureUploadTabs  L21552-21560  function async  tabs: Upload_Intents  calls: sheetsRequest, ensureColumns
uploadClean  L21562-21562  function
uploadSplitIds  L21563-21563  function
uploadFields  L21566-21582  function  calls: uploadClean
uploadDeny  L21584-21587  function async  calls: logTelemetry, json
uploadCallerGuard  L21589-21601  function async  tabs: Work_Orders  calls: uploadDeny, findWO, fetchTab, vendorOwnsWO, vendorWasHelperOn, helperVendorsOn, vendorWriteDeny, helperWriteLockReason
uploadFail  L21602-21606  function async  calls: logTelemetry, uploadClean, json
uploadIntentJson  L21607-21609  function  calls: json
uploadIntentCreate  L21610-21619  function async  tabs: Upload_Intents  calls: addRow
uploadIntentRoute  L21622-21638  function async  tabs: Upload_Intents, Work_Orders  calls: uploadFields, json, uploadCallerGuard, findWO, fetchTab, ensureUploadTabs, uploadDeny, uploadIntentJson, uploadIntentCreate, uploadFail
uploadAppendTrashPhotos  L21642-21671  function async  tabs: Trash_Visits  calls: invalidateTabCache, fetchTab, uploadSplitIds, updateRowVerified, logTelemetry
uploadWriteDraftMarker  L21675-21686  function async  tabs: Upload_Intents  calls: invalidateTabCache, fetchTab, logTelemetry, uploadIntentCreate
uploadBindDraft  L21691-21713  function async  tabs: Upload_Intents  calls: ensureUploadTabs, uploadWriteDraftMarker, invalidateTabCache, fetchTab, uploadAppendTrashPhotos, updateRowVerified, logTelemetry
uploadRaceRebind  L21716-21726  function async  tabs: Upload_Intents  calls: fetchTab, uploadBindDraft, invalidateTabCache
uploadAttachRoute  L21729-21792  function async  tabs: Trash_Visits, Upload_Intents, Work_Orders  calls: uploadFields, json, uploadClean, ensureUploadTabs, fetchTab, uploadDeny, uploadCallerGuard, findWO, uploadIntentCreate, uploadRaceRebind, uploadIntentJson, updateRowVerified (+5)
uploadAttachWO  L21796-21824  function async  tabs: Attachments, Work_Orders  calls: invalidateTabCache, fetchTab, logAttachment, uploadClean, updateRowVerified, findWO, logTelemetry
adminEnsureReceiptsPaymentSource  L21837-21851  function async  tabs: Receipts  calls: sheetsRequest, json, ensureColumns
adminShareAttachments  L21853-21953  function async  tabs: Attachments  calls: fetchTab, getAccessToken, json, driveIsSharedAnyone, driveShareAnyoneVerbose, ensureColumns, updateRow, logTelemetry  tests: admin-share-attachments-smoke, share-attachments-limit
scheduleWO  L21957-22022  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fetchTab, json, updateWOFields, logWOAudit, resetVendorNudgeClock, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woSkipSet, woJobLabel, smsGatedSend (+4)  tests: appointment-shift, owner-scheduled-fix, proposal-netting-instant-fee, wo-en-route (+1)
enRouteStatusOk  L22032-22034  function  tests: wo-en-route
enRouteMinutesSince  L22036-22039  function  tests: wo-en-route
woEnRoute  L22040-22072  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, enRouteStatusOk, enRouteMinutesSince, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woJobLabel, updateWOFields, reportFailure (+1)  tests: wo-en-route
queueNotification  L22086-22103  function async  tabs: Notification_Queue  calls: ensureTab, ensureColumns, sheetsRequest, nextSafeId, softFail  tests: send-failure-reports, wo-duplicate
processPendingNotifications  L22106-22158  function async  tabs: Notification_Queue, Owners, Properties, Tenants, Vendors, Work_Orders  calls: sheetsRequest, json, fetchTabs, fetchTab, col, smsGatedSend, sendSMS, logSMS, reportFailure  tests: scheduler
ensureVendorReqTab  L22180-22183  function async  tabs: Vendor_Requests  calls: ensureTab, ensureColumns  tests: sms-cost-d16, vendor-additional-work
vendorBillExistsForWO  L22184-22187  function async  tabs: Vendor_Bills  calls: fetchTab
createVendorNudgeClock  L22193-22210  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, updateRow, next9amET, addRow, softFail  tests: wo-duplicate
resetVendorNudgeClock  L22216-22226  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, next9amET, updateRow, softFail  tests: vendor-nudges, wo-duplicate
createVendorRequest  L22231-22268  function async  tabs: Properties, Units, Vendor_Requests, Vendors, Work_Orders  calls: json, ensureVendorReqTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, updateRow, addRow  tests: vendor-nudges, welcome-send
addonNudgeHold  L22271-22271  function  tests: sms-cost-d16, vendor-additional-work
processVendorNudges  L22276-22382  function async  tabs: Attachments, Properties, Units, Vendor_Requests, Vendors, Work_Orders  calls: ensureVendorReqTab, fetchTab, fetchConfig, findWO, updateRow, woIsSilent, woMutes, addonNudgeHold, addRow, smsReportIfFailed, sendSMS, formatUnitLabel (+3)  tests: scheduler, sms-cost-d16, vendor-additional-work, vendor-nudges (+3)
ensureVendorTaskTab  L22400-22403  function async  tabs: Vendor_Task_Requests  calls: ensureTab, ensureColumns  tests: vendor-task-requests
createVendorTaskRequest  L22413-22453  function async  tabs: Properties, Units, Vendor_Task_Requests, Vendors, Work_Orders  calls: json, ensureVendorTaskTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, addRow  tests: vendor-task-requests
listVendorTaskRequests  L22460-22475  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskDone  L22481-22492  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
listVendorTaskPendingReview  L22497-22501  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskReviewed  L22505-22514  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
getOwnerNotifications  L22524-22528  function async  tabs: Owners  calls: json, fetchTab
saveOwnerNotifications  L22530-22535  function async  tabs: Owners  calls: json, updateRow
shouldNotifyOwner  L22537-22546  function async  tabs: Owners, Properties  calls: fetchTabs  tests: owner-scheduled-fix, vendor-additional-work, wo-duplicate, wo-status-popup
addWishlistItem  L22548-22556  function async  tabs: Wishlist  calls: ensureColumns, sheetsRequest, nextSafeId, json  tests: devlog-tools
setWishlistStatus  L22562-22570  function async  tabs: Wishlist  calls: json, ensureColumns, updateRow
twilioSignatureBase  L22602-22612  function  tests: sms-inbound-signature
twilioSignatureCompute  L22613-22617  function async  calls: bytesToB64, twilioSignatureBase  tests: sms-inbound-signature
smsSigSame  L22619-22624  function  tests: sms-inbound-signature
twilioSignatureCheck  L22626-22632  function async  calls: smsSigSame, twilioSignatureCompute
smsSigReadMode  L22634-22641  function async  tabs: Config  calls: sheetsRequest
smsSigReport  L22643-22651  function async  calls: reportFailure
smsInboundSignatureGate  L22658-22684  function async  calls: twilioSignatureCheck, smsSigReadMode, smsSigReport  tests: sms-inbound-signature
handleInboundSMS  L22686-22723  function async  tabs: Tenants, Vendors, Work_Orders  calls: smsInboundSignatureGate, fetchTab, normalizePhone, smsLogRecord, smsIntakeLast4, smsIntakeKeyword, fetchConfig, smsIntakeOn, smsIntakeRoute, twilioResponse, updateStatus, logSMS (+3)  tests: sms-inbound-signature
smsEstimate  L22737-22748  function  tests: sms-cost-d16
smsBaseLetter  L22766-22770  function
smsSanitize  L22774-22791  function  calls: smsBaseLetter, smsEstimate  tests: sms-cost-d16
smsSanitizeText  L22792-22792  arrow  calls: smsSanitize
smsDestinationCheck  L22798-22804  function  tests: sms-cost-d16
smsMaskPhones  L22822-22828  function  tests: demo-guard, sms-cost-d16
smsErrorInfo  L22830-22835  function  calls: smsMaskPhones  tests: demo-guard, sms-cost-d16
smsHash  L22840-22840  function
smsDedupeKey  L22841-22841  function  calls: smsHash
smsDedupeCheck  L22843-22847  function
smsDedupeRemember  L22848-22851  function
mqFindDuplicate  L22855-22871  function  calls: normalizePhone  tests: sms-cost-d16
mqFindRecentNudge  L22873-22885  function  calls: normalizePhone  tests: sms-cost-d16
mqFindKnownBad  L22887-22897  function  calls: normalizePhone  tests: sms-cost-d16
smsLogHeaders  L22904-22914  function async  tabs: SMS_Logs  calls: ensureColumns, isMissingTabError, ensureTab, sheetsRequest
smsLogAppend  L22917-22925  function async  tabs: SMS_Logs  calls: smsLogHeaders, sheetsRequest
smsLogRecord  L22927-22932  function async  calls: smsMaskPhones, smsLogAppend, reportFailure  tests: sms-cost-d16
smsReportRegionBlocked  L22934-22937  function async  calls: reportFailure  tests: sms-cost-d16
woIsSilent  L22952-22952  function  tests: sms-cost-d16, vendor-additional-work, wo-silent-mode, wo-status-popup (+1)
woMuteList  L22957-22960  function  tests: wo-who-gets-messages
woMutes  L22961-22961  function  calls: woMuteList  tests: sms-cost-d16, vendor-additional-work, wo-status-popup, wo-who-gets-messages
woHiddenFromOwner  L22963-22963  function  tests: attachments-scope, owner-summary, wo-who-gets-messages
woSilentBlocks  L22965-22970  function  tests: wo-silent-mode
woSilentCheck  L22973-22985  function async  tabs: Work_Orders  calls: woSilentBlocks, findWO, fetchTab, woIsSilent, woMutes, reportFailure  tests: wo-silent-mode, wo-who-gets-messages
smsGateEvalFor  L22988-23000  function  calls: smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags  tests: wo-silent-mode, wo-status-popup
woSkipSet  L23002-23002  function
woSilentSkipRecord  L23005-23018  function async  tabs: Message_Queue  calls: smsSanitizeText, addRow, normalizePhone, reportFailure, logMessageAudit
sendSMSRaw  L23034-23105  function async  calls: normalizePhone, smsSanitize, woSilentCheck, smsLogRecord, smsDestinationCheck, smsReportRegionBlocked, smsDedupeKey, smsDedupeCheck, demoGuardSend, smsDedupeRemember, isStaging, smsMaskPhones (+1)  tests: appointment-shift, bug-class-tripwires, demo-guard, demo-hub-screen (+12)
sendSMS  L23119-23129  function async  calls: fetchConfig, normalizePhone, smsIsOwnNumber, sendSMSRaw  tests: appointment-shift, asset-registry, asset-warranty, contact-role-collision (+32)
alertPushTokenOk  L23156-23164  function
validateAdminNotifyBody  L23167-23181  function
adminNotifyCountToday  L23184-23187  function
scrubPhones  L23190-23192  function  tests: door-watchdog
adminNotify  L23194-23240  function async  calls: logTelemetry, scrubPhones, json, validateAdminNotifyBody, sheetsRequest, configFromValues, adminNotifyCountToday, setConfigKey, sendSMS  tests: sms-cost-d16
doorWdName  L23286-23289  function
doorWdList  L23290-23293  function
doorWdAge  L23294-23297  function
evaluateDoorHealth  L23302-23345  function  calls: doorWdName, doorWdAge  tests: door-watchdog
doorWdComposeAlert  L23348-23358  function  calls: doorWdList  tests: door-watchdog
doorWdComposeRecovered  L23359-23361  function  tests: door-watchdog
doorWdParseState  L23365-23378  function  tests: door-watchdog
doorWdPrune  L23379-23386  function  tests: door-watchdog
doorWdDecide  L23390-23397  function  calls: doorWdPrune  tests: door-watchdog
doorWdNextState  L23400-23407  function  calls: doorWdPrune  tests: door-watchdog
doorWdAttempt  L23410-23428  function async
fetchDoorHealth  L23430-23443  function async  calls: doorWdAttempt  tests: door-watchdog
doorWdReadConfig  L23445-23448  function async  calls: sheetsRequest, configFromValues
doorWdWriteState  L23450-23455  function async  calls: setConfigKey, configFromValues, sheetsRequest
runDoorWatchdogPass  L23460-23574  function async  calls: scrubPhones, fail, fetchDoorHealth, doorWdReadConfig, doorWdParseState, doorWdPrune, evaluateDoorHealth, doorWdDecide, smsLogRecord, doorWdAge, doorWdComposeAlert, doorWdComposeRecovered (+4)  tests: door-watchdog
doorWatchdogCron  L23579-23594  function async  calls: runDoorWatchdogPass, logTelemetry, softFail, alertAdminOnFailure  tests: door-watchdog, scheduler
doorWatchdogStatus  L23596-23615  function async  calls: fetchDoorHealth, doorWdReadConfig, doorWdParseState, scrubPhones, evaluateDoorHealth, doorWdComposeAlert, doorWdDecide, doorWdPrune, json  tests: door-watchdog
doorWatchdogTest  L23625-23667  function async  calls: isStaging, json, doorWdWriteState, scrubPhones, doorWdReadConfig, sendSMS, sendSMSRaw, runDoorWatchdogPass  tests: door-watchdog
ensureSmsInfra  L23679-23691  function async  tabs: Message_Queue  calls: ensureTab, ensureColumns  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+7)
appendMissingTemplates  L23795-23809  function async  tabs: Message_Templates  calls: sheetsRequest  tests: estimate-sms
ensureMessageTemplates  L23810-23819  function async  tabs: Message_Templates  calls: ensureTab, ensureColumns, fetchTab, appendMissingTemplates, refreshUneditedTemplates  tests: estimate-sms, job-label
jobLabelTemplatePlan  L23832-23848  function  tests: job-label
jobLabelTemplateMigrate  L23851-23861  function async  tabs: Message_Templates  calls: ensureMessageTemplates, jobLabelTemplatePlan, fetchTab, json, updateRowVerified, softFail  tests: job-label
refreshUneditedTemplates  L23867-23883  function async  tabs: Message_Templates  calls: updateRowVerified, logTelemetry  tests: proposal-netting-instant-fee
renderTemplate  L23884-23886  function  tests: message-templates, sms-cost-d16, str-cal-impersonate, str-cleaning (+3)
getMessageTemplate  L23887-23891  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk (+1)
listMessageTemplates  L23893-23897  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab, json
updateMessageTemplate  L23899-23908  function async  tabs: Message_Templates  calls: json, updateRow
smsGateDecision  L23919-23942  function  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+11)
smsToggleOn  L23943-23943  arrow  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+10)
propToggleDef  L23962-23962  arrow  tests: fix-check, property-toggles
propToggleRaw  L23963-23963  arrow  tests: fix-check, property-toggles
propToggleOn  L23965-23968  function  calls: propToggleRaw, smsToggleOn  tests: fix-check, property-toggles, vendor-assign-email
propToggleStates  L23970-23972  function  calls: propToggleRaw, propToggleOn  tests: property-toggles
smsPropertyGateFlags  L23975-23983  function  calls: propToggleOn  tests: fix-check, mq-save-and-cron-storm, property-toggles, vendor-assign-email (+3)
propertyOwnerEmailOn  L23986-23989  function  calls: propToggleDef, propToggleOn  tests: property-toggles, vendor-additional-work
smsGateReasonsFor  L24006-24014  function  tests: property-toggles
smsGatePreview  L24020-24050  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, quietHoldUntil, isQuietHoursNow, nextQuietHoursEnd, smsGateReasonsFor  tests: property-toggles
ownerToggleApplyPlan  L24055-24080  function  calls: propToggleDef, propToggleRaw, propToggleOn  tests: property-toggles
propertyMergeFieldPlan  L24089-24102  function  tests: property-duplicate-sweep, property-toggles
propertyMergeWrites  L24104-24113  function  tests: property-duplicate-sweep, property-toggles
propertyRefTargets  L24144-24157  function  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
propertyRefTargetsCell  L24160-24163  function  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
propertyRefCellHits  L24164-24174  function  calls: propertyRefTargetsCell  tests: property-duplicate-sweep, property-toggles
propertyRefCellRepoint  L24175-24189  function  calls: propertyRefTargetsCell  tests: property-duplicate-sweep, property-toggles
tenantMovedOut  L24193-24198  function  tests: appointment-shift, fix-check, mq-save-and-cron-storm, property-toggles (+7)
tenantForQueuedText  L24202-24205  function  calls: normalizePhone, tenantMovedOut  tests: appointment-shift, property-toggles, sms-cost-d16, tenant-roster
mqRowsToObjects  L24208-24211  function  tests: sms-cost-d16
smsIsOwnNumber  L24213-24218  function  calls: normalizePhone  tests: sms-cost-d16
smsSendOutcome  L24222-24232  function  calls: smsErrorInfo, smsMaskPhones  tests: demo-guard, sms-cost-d16
pushB64uEnc  L24255-24255  function  tests: bug-class-tripwires, web-push
pushB64uDec  L24256-24256  function  tests: web-push
pushConcat  L24257-24257  function  tests: web-push
pushNormPlatform  L24258-24258  function  tests: web-push
pushEndpointOk  L24260-24263  function  tests: web-push
pushEncrypt  L24265-24282  function async  calls: pushB64uDec, pushConcat  tests: web-push
pushVapidKeys  L24283-24303  function async  tabs: Push_Keys  calls: ensureTab, fetchTab, pick, pushB64uEnc, addRow, invalidateTabCache  tests: web-push
pushVapidAuth  L24304-24311  function async  calls: pushVapidKeys, pushB64uEnc  tests: web-push
pushEnsureTabs  L24312-24312  function async  tabs: Push_Subscriptions  calls: ensureTab
pushDeviceOut  L24313-24315  function  calls: pushNormPlatform
pushMyRows  L24316-24319  function async  tabs: Push_Subscriptions  calls: pushEnsureTabs, invalidateTabCache, fetchTab
pushSendOne  L24321-24335  function async  calls: demoRegistry, demoBlockLog, pushEndpointOk, isStaging, pushEncrypt, pushVapidAuth  tests: demo-guard, demo-hub-screen, demo-slots
pushNotify  L24339-24359  function async  tabs: Push_Subscriptions  calls: pushMyRows, pushNormPlatform, pushSendOne, updateRow, invalidateTabCache  tests: intake-guided, push-first
pushFirstDecide  L24366-24376  function  tests: push-first
pushRoute  L24378-24427  function async  tabs: Push_Subscriptions  calls: json, pushVapidKeys, pushMyRows, pushDeviceOut, pushEndpointOk, pushB64uDec, pushEnsureTabs, invalidateTabCache, fetchTab, pushNormPlatform, updateRowVerified, addRow (+2)  tests: vendor-write-scope
smsReportIfFailed  L24429-24434  function async  calls: smsSendOutcome, reportFailure  tests: sms-cost-d16
smsGatedSend  L24446-24684  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchConfig, normalizePhone, woSilentCheck, woSilentSkipRecord, ppResolveGateProperty, reportFailure, smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags, translateForVendorDetailed (+28)  tests: appointment-shift, estimate-sms, fi-urgent-send, fix-check (+33)
mqDeliveryNoticeRetired  L24692-24702  function async  tabs: Deliveries  calls: fetchTab, isMissingTabError, logTelemetry
mqSendQueuedRow  L24704-24714  function async  calls: mqDeliveryNoticeRetired, updateMessageQueueRow, smsSendOutcome, mqSendQueuedRowInner  tests: property-toggles, queue-v3, sms-cost-d16
mqSendQueuedRowInner  L24715-24732  function async  calls: updateMessageQueueRow, smsSendOutcome, smsDestinationCheck, smsReportRegionBlocked, sendSMSRaw, smsMaskPhones, mqReportFailure, reportFailure
mqStuckSending  L24735-24741  function  tests: sms-cost-d16
mqReportFailure  L24749-24754  function async  calls: logTelemetry, alertAdminOnFailure  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+12)
updateMessageQueueRow  L24757-24798  function async  tabs: Message_Queue  calls: sheetsRequest, mqReportFailure, col  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+7)
listMessageQueue  L24803-24809  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchTab, json
