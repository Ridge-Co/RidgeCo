# worker-6 - worker.js lines 21291-24648
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

woIsSilent  L21291-21291  function  tests: sms-cost-d16, vendor-additional-work, wo-silent-mode, wo-status-popup
woSilentBlocks  L21293-21298  function  tests: wo-silent-mode
woSilentCheck  L21301-21311  function async  tabs: Work_Orders  calls: woSilentBlocks, findWO, fetchTab, woIsSilent, reportFailure  tests: wo-silent-mode
smsGateEvalFor  L21314-21326  function  calls: smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags  tests: wo-silent-mode, wo-status-popup
woSkipSet  L21328-21328  function
woSilentSkipRecord  L21331-21344  function async  tabs: Message_Queue  calls: smsSanitizeText, addRow, normalizePhone, reportFailure, logMessageAudit
sendSMSRaw  L21360-21431  function async  calls: normalizePhone, smsSanitize, woSilentCheck, smsLogRecord, smsDestinationCheck, smsReportRegionBlocked, smsDedupeKey, smsDedupeCheck, demoGuardSend, smsDedupeRemember, isStaging, smsMaskPhones (+1)  tests: appointment-shift, bug-class-tripwires, demo-guard, demo-hub-screen (+11)
sendSMS  L21445-21455  function async  calls: fetchConfig, normalizePhone, smsIsOwnNumber, sendSMSRaw  tests: appointment-shift, asset-registry, delivery-relay, deposit-paid-who-to-pay (+28)
alertPushTokenOk  L21482-21490  function
validateAdminNotifyBody  L21493-21507  function
adminNotifyCountToday  L21510-21513  function
scrubPhones  L21516-21518  function  tests: door-watchdog
adminNotify  L21520-21566  function async  calls: logTelemetry, scrubPhones, json, validateAdminNotifyBody, sheetsRequest, configFromValues, adminNotifyCountToday, setConfigKey, sendSMS  tests: sms-cost-d16
doorWdName  L21612-21615  function
doorWdList  L21616-21619  function
doorWdAge  L21620-21623  function
evaluateDoorHealth  L21628-21671  function  calls: doorWdName, doorWdAge  tests: door-watchdog
doorWdComposeAlert  L21674-21684  function  calls: doorWdList  tests: door-watchdog
doorWdComposeRecovered  L21685-21687  function  tests: door-watchdog
doorWdParseState  L21691-21704  function  tests: door-watchdog
doorWdPrune  L21705-21712  function  tests: door-watchdog
doorWdDecide  L21716-21723  function  calls: doorWdPrune  tests: door-watchdog
doorWdNextState  L21726-21733  function  calls: doorWdPrune  tests: door-watchdog
doorWdAttempt  L21736-21754  function async
fetchDoorHealth  L21756-21769  function async  calls: doorWdAttempt  tests: door-watchdog
doorWdReadConfig  L21771-21774  function async  calls: sheetsRequest, configFromValues
doorWdWriteState  L21776-21781  function async  calls: setConfigKey, configFromValues, sheetsRequest
runDoorWatchdogPass  L21786-21900  function async  calls: scrubPhones, fail, fetchDoorHealth, doorWdReadConfig, doorWdParseState, doorWdPrune, evaluateDoorHealth, doorWdDecide, smsLogRecord, doorWdAge, doorWdComposeAlert, doorWdComposeRecovered (+4)  tests: door-watchdog
doorWatchdogCron  L21905-21920  function async  calls: runDoorWatchdogPass, logTelemetry, softFail, alertAdminOnFailure  tests: door-watchdog, scheduler
doorWatchdogStatus  L21922-21941  function async  calls: fetchDoorHealth, doorWdReadConfig, doorWdParseState, scrubPhones, evaluateDoorHealth, doorWdComposeAlert, doorWdDecide, doorWdPrune, json  tests: door-watchdog
doorWatchdogTest  L21951-21993  function async  calls: isStaging, json, doorWdWriteState, scrubPhones, doorWdReadConfig, sendSMS, sendSMSRaw, runDoorWatchdogPass  tests: door-watchdog
ensureSmsInfra  L22005-22017  function async  tabs: Message_Queue  calls: ensureTab, ensureColumns  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, scope-addons (+6)
appendMissingTemplates  L22114-22128  function async  tabs: Message_Templates  calls: sheetsRequest  tests: estimate-sms
ensureMessageTemplates  L22129-22138  function async  tabs: Message_Templates  calls: ensureTab, ensureColumns, fetchTab, appendMissingTemplates, refreshUneditedTemplates  tests: estimate-sms
refreshUneditedTemplates  L22144-22160  function async  tabs: Message_Templates  calls: updateRowVerified, logTelemetry  tests: proposal-netting-instant-fee
renderTemplate  L22161-22163  function  tests: message-templates, sms-cost-d16, str-cal-impersonate, str-cleaning (+3)
getMessageTemplate  L22164-22168  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk (+1)
listMessageTemplates  L22170-22174  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab, json
updateMessageTemplate  L22176-22185  function async  tabs: Message_Templates  calls: json, updateRow
smsGateDecision  L22196-22219  function  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+10)
smsToggleOn  L22220-22220  arrow  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+9)
propToggleDef  L22239-22239  arrow  tests: fix-check, property-toggles
propToggleRaw  L22240-22240  arrow  tests: fix-check, property-toggles
propToggleOn  L22242-22245  function  calls: propToggleRaw, smsToggleOn  tests: fix-check, property-toggles, vendor-assign-email
propToggleStates  L22247-22249  function  calls: propToggleRaw, propToggleOn  tests: property-toggles
smsPropertyGateFlags  L22252-22260  function  calls: propToggleOn  tests: fix-check, mq-save-and-cron-storm, property-toggles, vendor-assign-email (+3)
propertyOwnerEmailOn  L22263-22266  function  calls: propToggleDef, propToggleOn  tests: property-toggles, vendor-additional-work
smsGateReasonsFor  L22283-22291  function  tests: property-toggles
smsGatePreview  L22297-22327  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, quietHoldUntil, isQuietHoursNow, nextQuietHoursEnd, smsGateReasonsFor  tests: property-toggles
ownerToggleApplyPlan  L22332-22357  function  calls: propToggleDef, propToggleRaw, propToggleOn  tests: property-toggles
propertyMergeFieldPlan  L22366-22379  function  tests: property-toggles
propertyMergeWrites  L22381-22390  function  tests: property-toggles
propertyRefTargets  L22413-22426  function  tests: property-toggles
propertyRefCellHits  L22428-22432  function  tests: property-toggles
propertyRefCellRepoint  L22433-22440  function  tests: property-toggles
tenantMovedOut  L22444-22449  function  tests: appointment-shift, fix-check, mq-save-and-cron-storm, property-toggles (+6)
tenantForQueuedText  L22453-22456  function  calls: normalizePhone, tenantMovedOut  tests: appointment-shift, property-toggles, sms-cost-d16, tenant-roster
mqRowsToObjects  L22459-22462  function  tests: sms-cost-d16
smsIsOwnNumber  L22464-22469  function  calls: normalizePhone  tests: sms-cost-d16
smsSendOutcome  L22473-22483  function  calls: smsErrorInfo, smsMaskPhones  tests: demo-guard, sms-cost-d16
pushB64uEnc  L22506-22506  function  tests: bug-class-tripwires, web-push
pushB64uDec  L22507-22507  function  tests: web-push
pushConcat  L22508-22508  function  tests: web-push
pushNormPlatform  L22509-22509  function  tests: web-push
pushEndpointOk  L22511-22514  function  tests: web-push
pushEncrypt  L22516-22533  function async  calls: pushB64uDec, pushConcat  tests: web-push
pushVapidKeys  L22534-22554  function async  tabs: Push_Keys  calls: ensureTab, fetchTab, pick, pushB64uEnc, addRow, invalidateTabCache  tests: web-push
pushVapidAuth  L22555-22562  function async  calls: pushVapidKeys, pushB64uEnc  tests: web-push
pushEnsureTabs  L22563-22563  function async  tabs: Push_Subscriptions  calls: ensureTab
pushDeviceOut  L22564-22566  function  calls: pushNormPlatform
pushMyRows  L22567-22570  function async  tabs: Push_Subscriptions  calls: pushEnsureTabs, invalidateTabCache, fetchTab
pushSendOne  L22572-22586  function async  calls: demoRegistry, demoBlockLog, pushEndpointOk, isStaging, pushEncrypt, pushVapidAuth  tests: demo-guard, demo-hub-screen, demo-slots
pushNotify  L22590-22610  function async  tabs: Push_Subscriptions  calls: pushMyRows, pushNormPlatform, pushSendOne, updateRow, invalidateTabCache  tests: intake-guided
pushRoute  L22612-22661  function async  tabs: Push_Subscriptions  calls: json, pushVapidKeys, pushMyRows, pushDeviceOut, pushEndpointOk, pushB64uDec, pushEnsureTabs, invalidateTabCache, fetchTab, pushNormPlatform, updateRowVerified, addRow (+2)  tests: vendor-write-scope
smsReportIfFailed  L22663-22668  function async  calls: smsSendOutcome, reportFailure  tests: sms-cost-d16
smsGatedSend  L22680-22890  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchConfig, normalizePhone, woSilentCheck, woSilentSkipRecord, ppResolveGateProperty, reportFailure, smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags, translateForVendorDetailed (+26)  tests: appointment-shift, estimate-sms, fi-urgent-send, fix-check (+31)
mqSendQueuedRow  L22897-22902  function async  calls: smsSendOutcome, mqSendQueuedRowInner  tests: property-toggles, sms-cost-d16
mqSendQueuedRowInner  L22903-22920  function async  calls: updateMessageQueueRow, smsSendOutcome, smsDestinationCheck, smsReportRegionBlocked, sendSMSRaw, smsMaskPhones, mqReportFailure, reportFailure
mqStuckSending  L22923-22929  function  tests: sms-cost-d16
mqReportFailure  L22937-22942  function async  calls: logTelemetry, alertAdminOnFailure  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+11)
updateMessageQueueRow  L22945-22986  function async  tabs: Message_Queue  calls: sheetsRequest, mqReportFailure, col  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+6)
listMessageQueue  L22991-22997  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchTab, json
releaseMessageQueue  L23006-23040  function async  tabs: Message_Queue, Owners, Properties, Tenants, Vendors  calls: json, ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, tenantForQueuedText, smsToggleOn, smsGateDecision, tenantMovedOut, smsPropertyGateFlags, updateMessageQueueRow, mqSendQueuedRow  tests: property-toggles, sms-cost-d16, welcome-send
processQuietHoursQueue  L23050-23113  function async  tabs: Message_Queue, Owners, Properties, Scopes, Tenants, Vendors  calls: ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, mqStuckSending, reportFailure, proposalSeenByOwner, updateMessageQueueRow, proposalStampSms, logTelemetry, isQuietHoursNow, nextQuietHoursEnd (+6)  tests: delivery-email-intake, delivery-job-po-prep, property-toggles, proposal-read-status-owner-sms (+3)
alertDebounceOk  L23149-23152  function  tests: deposit-paid-who-to-pay, failure-alert-dead-man-switch, send-failure-reports
isDeadManSwitchTripped  L23156-23159  function  tests: failure-alert-dead-man-switch, send-failure-reports
alertAdminOnFailure  L23161-23177  function async  calls: fetchConfig, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey  tests: append-id-race, door-watchdog, failure-alert-dead-man-switch, mq-save-and-cron-storm (+3)
callWithFailureAlert  L23182-23192  function async  calls: logTelemetry, alertAdminOnFailure, softFail  tests: failure-alert-dead-man-switch, tenant-submit-request
checkDeadManSwitch  L23197-23222  function async  calls: fetchConfig, readTelemetryRows, isDeadManSwitchTripped, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey, logTelemetry  tests: failure-alert-dead-man-switch, scheduler, send-failure-reports
failSevRank  L23268-23268  function  tests: deposit-paid-who-to-pay, digest-email, digest-soft-failure, failure-ledger (+4)
failNormalizeMessage  L23269-23272  function  tests: failure-ledger
failFingerprint  L23273-23273  function  calls: failNormalizeMessage  tests: failure-ledger
failSeverity  L23275-23283  function  tests: deposit-paid-who-to-pay, failure-ledger, failure-severity-date-missing, insp-billing (+4)
failTableSeverity  L23285-23289  function  tests: needs-attention-oct22
failBuildEvent  L23291-23301  function  calls: failSeverity  tests: failure-ledger
failRowsToObjects  L23302-23306  function  tests: digest-soft-failure, failures-open-cache, overnight-heartbeat
failLegacyAlerted  L23307-23315  function  tests: failure-ledger
failRollupPlan  L23319-23400  function  calls: failFingerprint, failSevRank, failTableSeverity, failSeverity  tests: failure-ledger, needs-attention-oct22
failTrim  L23401-23401  function  tests: receipt-recon-scan-cap
failFormatP0Sms  L23402-23406  function  calls: failTrim  tests: failure-ledger
failDigestPlan  L23408-23418  function  calls: schedEtParts, recent, failTrim  tests: failure-ledger
failEnsureTabs  L23425-23430  function async  tabs: Failure_Events, Failures  calls: ensureTab
reportFailure  L23432-23447  function async  tabs: Failure_Events  calls: failBuildEvent, failEnsureTabs, sheetsRequest  tests: activity-log, appointment-shift, build-version-stamp, digest-soft-failure (+34)
softSeenOnce  L23455-23460  function  tests: soft-failure-helpers
softItem  L23461-23465  function  tests: soft-failure-helpers
softReport  L23467-23470  function async  calls: reportFailure  tests: soft-failure-helpers
softFail  L23472-23477  function async  calls: softItem, softSeenOnce, softReport  tests: auth-session-pin-failure-reports, door-watchdog, drive-property-folder, drive-std-filename (+20)
softNote  L23479-23485  function  calls: softItem, softSeenOnce, softReport  tests: read-fallbacks-failure-reports, silent-failure-lint, soft-failure-helpers
softFlush  L23487-23492  function async  calls: softReport  tests: repeat-units, soft-failure-helpers
fetchTabSoft  L23496-23504  function async  calls: fetchTab, isMissingTabError, softFail  tests: money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring (+3)
parseJsonCell  L23507-23515  function  calls: softNote  tests: combined-invoice, estimate-translation, fewer-sheets-reads, invoice-draft-summary (+19)
tryWrite  L23518-23525  function async  calls: softFail  tests: soft-failure-helpers
safeJson  L23528-23536  function async  calls: softFail  tests: activity-log, bug-class-tripwires, portal-admin-view, soft-failure-helpers (+1)
sendFailure  L23540-23547  function  tests: send-failure-reports
failSetConfig  L23549-23552  function async  calls: setConfigKey  tests: insp-billing, overnight-heartbeat, quota-calm
failSmsOk  L23553-23553  function
failConditions  L23556-23575  function async  calls: schedReadConfigRows, schedParseState, schedCell, schedEffective, schedStatus, failInvariantConditions  tests: failure-ledger
failRollupRun  L23578-23658  function async  tabs: Failure_Events, Failures  calls: failEnsureTabs, sheetsRequest, configFromValues, col, failRowsToObjects, failConditions, failRollupPlan, failLegacyAlerted, appendedRowNumber, failSetConfig, sendSMS, failFormatP0Sms (+5)  tests: failure-ledger, scheduler
failOpenCacheClear  L23667-23667  function  tests: failures-open-cache
failLedgerAll  L23670-23678  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failRowsToObjects  tests: digest-soft-failure, failures-open-cache
failOpenList  L23679-23692  function async  calls: failLedgerAll, json, failSevRank, configFromValues, sheetsRequest  tests: failure-ledger, failures-open-cache
failUpdate  L23694-23715  function async  tabs: Failures  calls: json, sheetsRequest, failRowsToObjects, col, failOpenCacheClear  tests: broker-failure-update, failure-ledger, failures-open-cache, insp-reopen-block (+2)
failReportEndpoint  L23718-23742  function async  calls: schedTokenOk, schedCell, schedReadConfigRows, json, reportFailure  tests: failure-ledger
failInvariantItems  L23761-23776  function  calls: watchHealthPlan, failTrim  tests: failure-ledger
watchHealthPlan  L23779-23803  function  calls: failTrim, ago  tests: failure-ledger
watchHealthCollect  L23805-23831  function async  calls: get  tests: failure-ledger
watchScoutNewest  L23833-23841  function  tests: failure-ledger
failDuplicateIds  L23843-23847  function  tests: failure-ledger
failMessageQueueStats  L23849-23863  function  tests: failure-ledger
failInvariantsCollect  L23865-23907  function async  tabs: Message_Queue, Ops_Build_Queue  calls: sheetsRequest, col, failDuplicateIds, isMissingTabError, note, watchScoutNewest, watchHealthCollect, failMessageQueueStats
failInvariantConditions  L23909-23929  function async  calls: failInvariantsCollect, failInvariantItems, failTrim, failSetConfig  tests: failure-ledger, sms-cost-d16
failQueuePlan  L23931-23943  function  tests: failure-ledger
failQueueItem  L23944-23952  function  calls: failTrim  tests: failure-ledger
failQueueRun  L23954-23976  function async  tabs: Ops_Build_Queue  calls: failQueuePlan, ensureTab, ensureColumns, col, buildScoutQueueRow, failQueueItem, addRow, sheetsRequest
failQueueReconcilePlan  L23984-24020  function  tests: failure-ledger
failQueueReconcileRun  L24023-24064  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, failQueueReconcilePlan, updateQueueRowOrThrow, col  tests: failure-ledger
adminFailQueueReconcile  L24067-24075  function async  tabs: Failures  calls: sheetsRequest, failRowsToObjects, failQueueReconcileRun, json
failStatusSummary  L24079-24084  function  calls: failTrim  tests: failure-ledger
failStatusForScheduler  L24086-24091  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failStatusSummary, failRowsToObjects  tests: failure-ledger, scheduler
cronSweep  L24111-24143  function async  calls: __meterCronEnv, __cronEnv, schedReadConfigRows, json, schedErrText, schedParseState, schedCell, setConfigKey, logTelemetry  tests: cron-read-throttle, delivery-email-intake, delivery-job-po-prep, failure-alert-dead-man-switch (+2)
schedTokenOk  L24186-24197  function  tests: failure-ledger, scheduler
schedReadConfigRows  L24201-24205  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, qb-sync-sliced (+3)
schedFindRow  L24206-24206  function  tests: failure-ledger, qb-sync-sliced
schedCell  L24207-24207  function  calls: schedFindRow  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, qb-sync-sliced
schedAuthCheck  L24209-24214  function async  calls: schedTokenOk, schedCell, schedReadConfigRows
schedParseState  L24216-24224  function  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler
schedWriteState  L24225-24232  function async  calls: schedFindRow, sheetsRequest
schedWriteVerified  L24234-24240  function async  calls: schedWriteState, schedReadConfigRows, schedParseState, schedCell
schedEtParts  L24243-24250  function  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, qb-sync-sliced (+3)
schedAtMinutes  L24251-24251  function  tests: qb-batch-and-reverse
schedQuietParse  L24254-24261  function
schedQuietNow  L24263-24269  function  calls: schedQuietParse, schedEtParts
schedQuietMinutesSinceEnd  L24271-24275  function  calls: schedQuietParse, schedQuietNow, schedEtParts
schedJobDue  L24317-24343  function  calls: schedQuietNow, schedEtParts, schedAtMinutes  tests: scheduler
schedDueJobs  L24345-24358  function  calls: schedJobDue, schedKindOf  tests: scheduler
schedKindOf  L24359-24359  function
schedSeedFirstRun  L24365-24376  function  calls: schedEtParts, schedAtMinutes
schedStampFirstSeen  L24384-24399  function  tests: scheduler
schedGrace  L24401-24413  function  calls: schedOverdueLimitMin  tests: scheduler
schedHumanEvery  L24426-24426  function  tests: qb-batch-and-reverse
schedOverdueLimitMin  L24427-24427  function  calls: schedHumanEvery
schedApplyOverrides  L24429-24478  function  calls: schedQuietParse  tests: qb-batch-and-reverse, scheduler
schedEffective  L24480-24483  function  calls: schedApplyOverrides  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler
schedExpected  L24484-24489  function  tests: scheduler
schedStatus  L24491-24541  function  calls: schedEtParts, schedExpected, schedOverdueLimitMin, schedGrace, schedQuietNow, schedQuietMinutesSinceEnd, schedAtMinutes  tests: failure-ledger, overnight-heartbeat, scheduler
schedErrText  L24544-24544  function  tests: ai-bench, ai-house-facts, deposit-paid-who-to-pay, digest-email (+15)
schedUnwrap  L24546-24553  function async  calls: schedErrText  tests: deposit-paid-who-to-pay, hub-improvements-sweep, qb-sync-sliced, quota-calm
schedBadness  L24554-24575  function  tests: deposit-paid-who-to-pay, hub-improvements-sweep, quota-calm, scheduler
schedBodyIsQuotaBusy  L24579-24588  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
schedStep  L24591-24602  function async  calls: schedUnwrap, schedBadness, schedBodyIsQuotaBusy, sheetsQuotaBusyText, schedErrText  tests: demo-slots, deposit-paid-who-to-pay, door-watchdog, failure-alert-dead-man-switch (+10)
schedRunDoorWatchdog  L24603-24607  function async  calls: schedStep, doorWatchdogCron  tests: door-watchdog
schedRunSweepMessages  L24609-24617  function async  calls: schedStep, processQuietHoursQueue, processPendingNotifications, processVendorNudges
schedRunSweepWork  L24618-24628  function async  calls: schedStep, processRecurringWorkOrders, processEstimateReminders, processIntakeEmergencyRecheck, processDepositPaidSweep, logTelemetry, schedErrText  tests: deposit-paid-who-to-pay, estimate-sms, recurring-wo
schedRunSweepChecks  L24629-24640  function async  calls: schedStep, maybeRunDailySelftest, checkDeadManSwitch, tasksWatchStep, tasksDailyStep, demoSweep, failRollupRun  tests: demo-slots, failure-alert-dead-man-switch, failure-ledger
schedRunInspGuard  L24641-24648  function async  calls: schedStep, inspStrGuardTick, inspGuardFailure, schedErrText  tests: insp-booking
