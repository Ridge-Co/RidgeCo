# worker-6 - worker.js lines 20920-24437
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

uploadBindDraft  L20920-20942  function async  tabs: Upload_Intents  calls: ensureUploadTabs, uploadWriteDraftMarker, invalidateTabCache, fetchTab, uploadAppendTrashPhotos, updateRowVerified, logTelemetry
uploadRaceRebind  L20945-20955  function async  tabs: Upload_Intents  calls: fetchTab, uploadBindDraft, invalidateTabCache
uploadAttachRoute  L20958-21021  function async  tabs: Trash_Visits, Upload_Intents, Work_Orders  calls: uploadFields, json, uploadClean, ensureUploadTabs, fetchTab, uploadDeny, uploadCallerGuard, findWO, uploadIntentCreate, uploadRaceRebind, uploadIntentJson, updateRowVerified (+5)
uploadAttachWO  L21025-21053  function async  tabs: Attachments, Work_Orders  calls: invalidateTabCache, fetchTab, logAttachment, uploadClean, updateRowVerified, findWO, logTelemetry
adminEnsureReceiptsPaymentSource  L21066-21080  function async  tabs: Receipts  calls: sheetsRequest, json, ensureColumns
adminShareAttachments  L21082-21182  function async  tabs: Attachments  calls: fetchTab, getAccessToken, json, driveIsSharedAnyone, driveShareAnyoneVerbose, ensureColumns, updateRow, logTelemetry  tests: admin-share-attachments-smoke, share-attachments-limit
scheduleWO  L21186-21251  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fetchTab, json, updateWOFields, logWOAudit, resetVendorNudgeClock, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woSkipSet, woJobLabel, smsGatedSend (+4)  tests: appointment-shift, owner-scheduled-fix, proposal-netting-instant-fee, wo-en-route (+1)
enRouteStatusOk  L21261-21263  function  tests: wo-en-route
enRouteMinutesSince  L21265-21268  function  tests: wo-en-route
woEnRoute  L21269-21301  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: json, ensureColumns, fetchTab, enRouteStatusOk, enRouteMinutesSince, fetchTabs, formatUnitLabel, tenantsForDispatch, isTenantNotifiable, woJobLabel, updateWOFields, reportFailure (+1)  tests: wo-en-route
queueNotification  L21315-21332  function async  tabs: Notification_Queue  calls: ensureTab, ensureColumns, sheetsRequest, nextSafeId, softFail  tests: send-failure-reports, wo-duplicate
processPendingNotifications  L21335-21387  function async  tabs: Notification_Queue, Owners, Properties, Tenants, Vendors, Work_Orders  calls: sheetsRequest, json, fetchTabs, fetchTab, col, smsGatedSend, sendSMS, logSMS, reportFailure  tests: scheduler
ensureVendorReqTab  L21409-21412  function async  tabs: Vendor_Requests  calls: ensureTab, ensureColumns  tests: sms-cost-d16, vendor-additional-work
vendorBillExistsForWO  L21413-21416  function async  tabs: Vendor_Bills  calls: fetchTab
createVendorNudgeClock  L21422-21439  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, updateRow, next9amET, addRow, softFail  tests: wo-duplicate
resetVendorNudgeClock  L21445-21455  function async  tabs: Vendor_Requests  calls: ensureVendorReqTab, fetchTab, next9amET, updateRow, softFail  tests: vendor-nudges, wo-duplicate
createVendorRequest  L21460-21497  function async  tabs: Properties, Units, Vendor_Requests, Vendors, Work_Orders  calls: json, ensureVendorReqTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, updateRow, addRow  tests: vendor-nudges, welcome-send
addonNudgeHold  L21500-21500  function  tests: sms-cost-d16, vendor-additional-work
processVendorNudges  L21505-21611  function async  tabs: Attachments, Properties, Units, Vendor_Requests, Vendors, Work_Orders  calls: ensureVendorReqTab, fetchTab, fetchConfig, findWO, updateRow, woIsSilent, addonNudgeHold, addRow, smsReportIfFailed, sendSMS, formatUnitLabel, woJobLabel (+2)  tests: scheduler, sms-cost-d16, vendor-additional-work, vendor-nudges (+2)
ensureVendorTaskTab  L21629-21632  function async  tabs: Vendor_Task_Requests  calls: ensureTab, ensureColumns  tests: vendor-task-requests
createVendorTaskRequest  L21642-21682  function async  tabs: Properties, Units, Vendor_Task_Requests, Vendors, Work_Orders  calls: json, ensureVendorTaskTab, fetchTab, findWO, formatUnitLabel, vendorPortalLink, smsGatedSend, addRow  tests: vendor-task-requests
listVendorTaskRequests  L21689-21704  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskDone  L21710-21721  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
listVendorTaskPendingReview  L21726-21730  function async  tabs: Vendor_Task_Requests  calls: ensureVendorTaskTab, fetchTab, json  tests: vendor-task-requests
markVendorTaskReviewed  L21734-21743  function async  tabs: Vendor_Task_Requests  calls: json, ensureVendorTaskTab, fetchTab, updateRow  tests: vendor-task-requests
getOwnerNotifications  L21753-21757  function async  tabs: Owners  calls: json, fetchTab
saveOwnerNotifications  L21759-21764  function async  tabs: Owners  calls: json, updateRow
shouldNotifyOwner  L21766-21775  function async  tabs: Owners, Properties  calls: fetchTabs  tests: owner-scheduled-fix, vendor-additional-work, wo-duplicate, wo-status-popup
addWishlistItem  L21777-21785  function async  tabs: Wishlist  calls: ensureColumns, sheetsRequest, nextSafeId, json  tests: devlog-tools
setWishlistStatus  L21791-21799  function async  tabs: Wishlist  calls: json, ensureColumns, updateRow
twilioSignatureBase  L21831-21841  function  tests: sms-inbound-signature
twilioSignatureCompute  L21842-21846  function async  calls: bytesToB64, twilioSignatureBase  tests: sms-inbound-signature
smsSigSame  L21848-21853  function  tests: sms-inbound-signature
twilioSignatureCheck  L21855-21861  function async  calls: smsSigSame, twilioSignatureCompute
smsSigReadMode  L21863-21870  function async  tabs: Config  calls: sheetsRequest
smsSigReport  L21872-21880  function async  calls: reportFailure
smsInboundSignatureGate  L21887-21913  function async  calls: twilioSignatureCheck, smsSigReadMode, smsSigReport  tests: sms-inbound-signature
handleInboundSMS  L21915-21952  function async  tabs: Tenants, Vendors, Work_Orders  calls: smsInboundSignatureGate, fetchTab, normalizePhone, smsLogRecord, smsIntakeLast4, smsIntakeKeyword, fetchConfig, smsIntakeOn, smsIntakeRoute, twilioResponse, updateStatus, logSMS (+3)  tests: sms-inbound-signature
smsEstimate  L21966-21977  function  tests: sms-cost-d16
smsBaseLetter  L21995-21999  function
smsSanitize  L22003-22020  function  calls: smsBaseLetter, smsEstimate  tests: sms-cost-d16
smsSanitizeText  L22021-22021  arrow  calls: smsSanitize
smsDestinationCheck  L22027-22033  function  tests: sms-cost-d16
smsMaskPhones  L22051-22057  function  tests: demo-guard, sms-cost-d16
smsErrorInfo  L22059-22064  function  calls: smsMaskPhones  tests: demo-guard, sms-cost-d16
smsHash  L22069-22069  function
smsDedupeKey  L22070-22070  function  calls: smsHash
smsDedupeCheck  L22072-22076  function
smsDedupeRemember  L22077-22080  function
mqFindDuplicate  L22084-22100  function  calls: normalizePhone  tests: sms-cost-d16
mqFindRecentNudge  L22102-22114  function  calls: normalizePhone  tests: sms-cost-d16
mqFindKnownBad  L22116-22126  function  calls: normalizePhone  tests: sms-cost-d16
smsLogHeaders  L22133-22143  function async  tabs: SMS_Logs  calls: ensureColumns, isMissingTabError, ensureTab, sheetsRequest
smsLogAppend  L22146-22154  function async  tabs: SMS_Logs  calls: smsLogHeaders, sheetsRequest
smsLogRecord  L22156-22161  function async  calls: smsMaskPhones, smsLogAppend, reportFailure  tests: sms-cost-d16
smsReportRegionBlocked  L22163-22166  function async  calls: reportFailure  tests: sms-cost-d16
woIsSilent  L22181-22181  function  tests: sms-cost-d16, vendor-additional-work, wo-silent-mode, wo-status-popup
woSilentBlocks  L22183-22188  function  tests: wo-silent-mode
woSilentCheck  L22191-22201  function async  tabs: Work_Orders  calls: woSilentBlocks, findWO, fetchTab, woIsSilent, reportFailure  tests: wo-silent-mode
smsGateEvalFor  L22204-22216  function  calls: smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags  tests: wo-silent-mode, wo-status-popup
woSkipSet  L22218-22218  function
woSilentSkipRecord  L22221-22234  function async  tabs: Message_Queue  calls: smsSanitizeText, addRow, normalizePhone, reportFailure, logMessageAudit
sendSMSRaw  L22250-22321  function async  calls: normalizePhone, smsSanitize, woSilentCheck, smsLogRecord, smsDestinationCheck, smsReportRegionBlocked, smsDedupeKey, smsDedupeCheck, demoGuardSend, smsDedupeRemember, isStaging, smsMaskPhones (+1)  tests: appointment-shift, bug-class-tripwires, demo-guard, demo-hub-screen (+11)
sendSMS  L22335-22345  function async  calls: fetchConfig, normalizePhone, smsIsOwnNumber, sendSMSRaw  tests: appointment-shift, asset-registry, asset-warranty, delivery-relay (+31)
alertPushTokenOk  L22372-22380  function
validateAdminNotifyBody  L22383-22397  function
adminNotifyCountToday  L22400-22403  function
scrubPhones  L22406-22408  function  tests: door-watchdog
adminNotify  L22410-22456  function async  calls: logTelemetry, scrubPhones, json, validateAdminNotifyBody, sheetsRequest, configFromValues, adminNotifyCountToday, setConfigKey, sendSMS  tests: sms-cost-d16
doorWdName  L22502-22505  function
doorWdList  L22506-22509  function
doorWdAge  L22510-22513  function
evaluateDoorHealth  L22518-22561  function  calls: doorWdName, doorWdAge  tests: door-watchdog
doorWdComposeAlert  L22564-22574  function  calls: doorWdList  tests: door-watchdog
doorWdComposeRecovered  L22575-22577  function  tests: door-watchdog
doorWdParseState  L22581-22594  function  tests: door-watchdog
doorWdPrune  L22595-22602  function  tests: door-watchdog
doorWdDecide  L22606-22613  function  calls: doorWdPrune  tests: door-watchdog
doorWdNextState  L22616-22623  function  calls: doorWdPrune  tests: door-watchdog
doorWdAttempt  L22626-22644  function async
fetchDoorHealth  L22646-22659  function async  calls: doorWdAttempt  tests: door-watchdog
doorWdReadConfig  L22661-22664  function async  calls: sheetsRequest, configFromValues
doorWdWriteState  L22666-22671  function async  calls: setConfigKey, configFromValues, sheetsRequest
runDoorWatchdogPass  L22676-22790  function async  calls: scrubPhones, fail, fetchDoorHealth, doorWdReadConfig, doorWdParseState, doorWdPrune, evaluateDoorHealth, doorWdDecide, smsLogRecord, doorWdAge, doorWdComposeAlert, doorWdComposeRecovered (+4)  tests: door-watchdog
doorWatchdogCron  L22795-22810  function async  calls: runDoorWatchdogPass, logTelemetry, softFail, alertAdminOnFailure  tests: door-watchdog, scheduler
doorWatchdogStatus  L22812-22831  function async  calls: fetchDoorHealth, doorWdReadConfig, doorWdParseState, scrubPhones, evaluateDoorHealth, doorWdComposeAlert, doorWdDecide, doorWdPrune, json  tests: door-watchdog
doorWatchdogTest  L22841-22883  function async  calls: isStaging, json, doorWdWriteState, scrubPhones, doorWdReadConfig, sendSMS, sendSMSRaw, runDoorWatchdogPass  tests: door-watchdog
ensureSmsInfra  L22895-22907  function async  tabs: Message_Queue  calls: ensureTab, ensureColumns  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, scope-addons (+6)
appendMissingTemplates  L23007-23021  function async  tabs: Message_Templates  calls: sheetsRequest  tests: estimate-sms
ensureMessageTemplates  L23022-23031  function async  tabs: Message_Templates  calls: ensureTab, ensureColumns, fetchTab, appendMissingTemplates, refreshUneditedTemplates  tests: estimate-sms
refreshUneditedTemplates  L23037-23053  function async  tabs: Message_Templates  calls: updateRowVerified, logTelemetry  tests: proposal-netting-instant-fee
renderTemplate  L23054-23056  function  tests: message-templates, sms-cost-d16, str-cal-impersonate, str-cleaning (+3)
getMessageTemplate  L23057-23061  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk (+1)
listMessageTemplates  L23063-23067  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab, json
updateMessageTemplate  L23069-23078  function async  tabs: Message_Templates  calls: json, updateRow
smsGateDecision  L23089-23112  function  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+10)
smsToggleOn  L23113-23113  arrow  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+9)
propToggleDef  L23132-23132  arrow  tests: fix-check, property-toggles
propToggleRaw  L23133-23133  arrow  tests: fix-check, property-toggles
propToggleOn  L23135-23138  function  calls: propToggleRaw, smsToggleOn  tests: fix-check, property-toggles, vendor-assign-email
propToggleStates  L23140-23142  function  calls: propToggleRaw, propToggleOn  tests: property-toggles
smsPropertyGateFlags  L23145-23153  function  calls: propToggleOn  tests: fix-check, mq-save-and-cron-storm, property-toggles, vendor-assign-email (+3)
propertyOwnerEmailOn  L23156-23159  function  calls: propToggleDef, propToggleOn  tests: property-toggles, vendor-additional-work
smsGateReasonsFor  L23176-23184  function  tests: property-toggles
smsGatePreview  L23190-23220  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, quietHoldUntil, isQuietHoursNow, nextQuietHoursEnd, smsGateReasonsFor  tests: property-toggles
ownerToggleApplyPlan  L23225-23250  function  calls: propToggleDef, propToggleRaw, propToggleOn  tests: property-toggles
propertyMergeFieldPlan  L23259-23272  function  tests: property-duplicate-sweep, property-toggles
propertyMergeWrites  L23274-23283  function  tests: property-duplicate-sweep, property-toggles
propertyRefTargets  L23313-23326  function  tests: property-duplicate-sweep, property-toggles
propertyRefTargetsCell  L23329-23332  function  tests: property-duplicate-sweep, property-toggles
propertyRefCellHits  L23333-23343  function  calls: propertyRefTargetsCell  tests: property-duplicate-sweep, property-toggles
propertyRefCellRepoint  L23344-23358  function  calls: propertyRefTargetsCell  tests: property-duplicate-sweep, property-toggles
tenantMovedOut  L23362-23367  function  tests: appointment-shift, fix-check, mq-save-and-cron-storm, property-toggles (+6)
tenantForQueuedText  L23371-23374  function  calls: normalizePhone, tenantMovedOut  tests: appointment-shift, property-toggles, sms-cost-d16, tenant-roster
mqRowsToObjects  L23377-23380  function  tests: sms-cost-d16
smsIsOwnNumber  L23382-23387  function  calls: normalizePhone  tests: sms-cost-d16
smsSendOutcome  L23391-23401  function  calls: smsErrorInfo, smsMaskPhones  tests: demo-guard, sms-cost-d16
pushB64uEnc  L23424-23424  function  tests: bug-class-tripwires, web-push
pushB64uDec  L23425-23425  function  tests: web-push
pushConcat  L23426-23426  function  tests: web-push
pushNormPlatform  L23427-23427  function  tests: web-push
pushEndpointOk  L23429-23432  function  tests: web-push
pushEncrypt  L23434-23451  function async  calls: pushB64uDec, pushConcat  tests: web-push
pushVapidKeys  L23452-23472  function async  tabs: Push_Keys  calls: ensureTab, fetchTab, pick, pushB64uEnc, addRow, invalidateTabCache  tests: web-push
pushVapidAuth  L23473-23480  function async  calls: pushVapidKeys, pushB64uEnc  tests: web-push
pushEnsureTabs  L23481-23481  function async  tabs: Push_Subscriptions  calls: ensureTab
pushDeviceOut  L23482-23484  function  calls: pushNormPlatform
pushMyRows  L23485-23488  function async  tabs: Push_Subscriptions  calls: pushEnsureTabs, invalidateTabCache, fetchTab
pushSendOne  L23490-23504  function async  calls: demoRegistry, demoBlockLog, pushEndpointOk, isStaging, pushEncrypt, pushVapidAuth  tests: demo-guard, demo-hub-screen, demo-slots
pushNotify  L23508-23528  function async  tabs: Push_Subscriptions  calls: pushMyRows, pushNormPlatform, pushSendOne, updateRow, invalidateTabCache  tests: intake-guided
pushRoute  L23530-23579  function async  tabs: Push_Subscriptions  calls: json, pushVapidKeys, pushMyRows, pushDeviceOut, pushEndpointOk, pushB64uDec, pushEnsureTabs, invalidateTabCache, fetchTab, pushNormPlatform, updateRowVerified, addRow (+2)  tests: vendor-write-scope
smsReportIfFailed  L23581-23586  function async  calls: smsSendOutcome, reportFailure  tests: sms-cost-d16
smsGatedSend  L23598-23808  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchConfig, normalizePhone, woSilentCheck, woSilentSkipRecord, ppResolveGateProperty, reportFailure, smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags, translateForVendorDetailed (+26)  tests: appointment-shift, estimate-sms, fi-urgent-send, fix-check (+32)
mqSendQueuedRow  L23815-23820  function async  calls: smsSendOutcome, mqSendQueuedRowInner  tests: property-toggles, queue-v3, sms-cost-d16
mqSendQueuedRowInner  L23821-23838  function async  calls: updateMessageQueueRow, smsSendOutcome, smsDestinationCheck, smsReportRegionBlocked, sendSMSRaw, smsMaskPhones, mqReportFailure, reportFailure
mqStuckSending  L23841-23847  function  tests: sms-cost-d16
mqReportFailure  L23855-23860  function async  calls: logTelemetry, alertAdminOnFailure  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+11)
updateMessageQueueRow  L23863-23904  function async  tabs: Message_Queue  calls: sheetsRequest, mqReportFailure, col  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+6)
listMessageQueue  L23909-23915  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchTab, json
releaseMessageQueue  L23924-23958  function async  tabs: Message_Queue, Owners, Properties, Tenants, Vendors  calls: json, ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, tenantForQueuedText, smsToggleOn, smsGateDecision, tenantMovedOut, smsPropertyGateFlags, updateMessageQueueRow, mqSendQueuedRow  tests: property-toggles, sms-cost-d16, welcome-send
processQuietHoursQueue  L23968-24031  function async  tabs: Message_Queue, Owners, Properties, Scopes, Tenants, Vendors  calls: ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, mqStuckSending, reportFailure, proposalSeenByOwner, updateMessageQueueRow, proposalStampSms, logTelemetry, isQuietHoursNow, nextQuietHoursEnd (+6)  tests: delivery-email-intake, delivery-job-po-prep, property-toggles, proposal-read-status-owner-sms (+3)
alertDebounceOk  L24067-24070  function  tests: deposit-paid-who-to-pay, failure-alert-dead-man-switch, send-failure-reports
isDeadManSwitchTripped  L24074-24077  function  tests: failure-alert-dead-man-switch, send-failure-reports
alertAdminOnFailure  L24079-24095  function async  calls: fetchConfig, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey  tests: append-id-race, door-watchdog, failure-alert-dead-man-switch, mq-save-and-cron-storm (+3)
callWithFailureAlert  L24100-24110  function async  calls: logTelemetry, alertAdminOnFailure, softFail  tests: failure-alert-dead-man-switch, tenant-submit-request
checkDeadManSwitch  L24115-24140  function async  calls: fetchConfig, readTelemetryRows, isDeadManSwitchTripped, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey, logTelemetry  tests: failure-alert-dead-man-switch, scheduler, send-failure-reports
failSevRank  L24190-24190  function  tests: deposit-paid-who-to-pay, digest-email, digest-soft-failure, failure-ledger (+4)
failNormalizeMessage  L24191-24194  function  tests: failure-ledger
failFingerprint  L24195-24195  function  calls: failNormalizeMessage  tests: failure-ledger
failSeverity  L24197-24205  function  tests: deposit-paid-who-to-pay, failure-ledger, failure-severity-date-missing, insp-billing (+4)
failTableSeverity  L24207-24211  function  tests: needs-attention-oct22
failBuildEvent  L24213-24223  function  calls: failSeverity  tests: failure-ledger
failRowsToObjects  L24224-24228  function  tests: digest-soft-failure, failures-open-cache, idea-mint, overnight-heartbeat
failLegacyAlerted  L24229-24237  function  tests: failure-ledger
failRollupPlan  L24241-24322  function  calls: failFingerprint, failSevRank, failTableSeverity, failSeverity  tests: failure-ledger, needs-attention-oct22
failTrim  L24323-24323  function  tests: idea-mint, receipt-recon-scan-cap
failFormatP0Sms  L24324-24328  function  calls: failTrim  tests: failure-ledger
failDigestPlan  L24330-24340  function  calls: schedEtParts, recent, failTrim  tests: failure-ledger
failEnsureTabs  L24347-24352  function async  tabs: Failure_Events, Failures  calls: ensureTab
reportFailure  L24354-24369  function async  tabs: Failure_Events  calls: failBuildEvent, failEnsureTabs, sheetsRequest  tests: activity-log, appointment-shift, asset-recall, asset-seed-delivery (+39)
softSeenOnce  L24377-24382  function  tests: soft-failure-helpers
softItem  L24383-24387  function  tests: soft-failure-helpers
softReport  L24389-24392  function async  calls: reportFailure  tests: soft-failure-helpers
softFail  L24394-24399  function async  calls: softItem, softSeenOnce, softReport  tests: auth-session-pin-failure-reports, door-watchdog, drive-property-folder, drive-std-filename (+22)
softNote  L24401-24407  function  calls: softItem, softSeenOnce, softReport  tests: read-fallbacks-failure-reports, silent-failure-lint, soft-failure-helpers
softFlush  L24409-24414  function async  calls: softReport  tests: repeat-units, soft-failure-helpers
fetchTabSoft  L24418-24426  function async  calls: fetchTab, isMissingTabError, softFail  tests: money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring (+3)
parseJsonCell  L24429-24437  function  calls: softNote  tests: combined-invoice, estimate-translation, fewer-sheets-reads, invoice-draft-summary (+20)
