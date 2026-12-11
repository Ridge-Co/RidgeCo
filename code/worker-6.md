# worker-6 - worker.js lines 21295-24652
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

woIsSilent  L21295-21295  function  tests: sms-cost-d16, vendor-additional-work, wo-silent-mode, wo-status-popup
woSilentBlocks  L21297-21302  function  tests: wo-silent-mode
woSilentCheck  L21305-21315  function async  tabs: Work_Orders  calls: woSilentBlocks, findWO, fetchTab, woIsSilent, reportFailure  tests: wo-silent-mode
smsGateEvalFor  L21318-21330  function  calls: smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags  tests: wo-silent-mode, wo-status-popup
woSkipSet  L21332-21332  function
woSilentSkipRecord  L21335-21348  function async  tabs: Message_Queue  calls: smsSanitizeText, addRow, normalizePhone, reportFailure, logMessageAudit
sendSMSRaw  L21364-21435  function async  calls: normalizePhone, smsSanitize, woSilentCheck, smsLogRecord, smsDestinationCheck, smsReportRegionBlocked, smsDedupeKey, smsDedupeCheck, demoGuardSend, smsDedupeRemember, isStaging, smsMaskPhones (+1)  tests: appointment-shift, bug-class-tripwires, demo-guard, demo-hub-screen (+11)
sendSMS  L21449-21459  function async  calls: fetchConfig, normalizePhone, smsIsOwnNumber, sendSMSRaw  tests: appointment-shift, asset-registry, delivery-relay, deposit-paid-who-to-pay (+28)
alertPushTokenOk  L21486-21494  function
validateAdminNotifyBody  L21497-21511  function
adminNotifyCountToday  L21514-21517  function
scrubPhones  L21520-21522  function  tests: door-watchdog
adminNotify  L21524-21570  function async  calls: logTelemetry, scrubPhones, json, validateAdminNotifyBody, sheetsRequest, configFromValues, adminNotifyCountToday, setConfigKey, sendSMS  tests: sms-cost-d16
doorWdName  L21616-21619  function
doorWdList  L21620-21623  function
doorWdAge  L21624-21627  function
evaluateDoorHealth  L21632-21675  function  calls: doorWdName, doorWdAge  tests: door-watchdog
doorWdComposeAlert  L21678-21688  function  calls: doorWdList  tests: door-watchdog
doorWdComposeRecovered  L21689-21691  function  tests: door-watchdog
doorWdParseState  L21695-21708  function  tests: door-watchdog
doorWdPrune  L21709-21716  function  tests: door-watchdog
doorWdDecide  L21720-21727  function  calls: doorWdPrune  tests: door-watchdog
doorWdNextState  L21730-21737  function  calls: doorWdPrune  tests: door-watchdog
doorWdAttempt  L21740-21758  function async
fetchDoorHealth  L21760-21773  function async  calls: doorWdAttempt  tests: door-watchdog
doorWdReadConfig  L21775-21778  function async  calls: sheetsRequest, configFromValues
doorWdWriteState  L21780-21785  function async  calls: setConfigKey, configFromValues, sheetsRequest
runDoorWatchdogPass  L21790-21904  function async  calls: scrubPhones, fail, fetchDoorHealth, doorWdReadConfig, doorWdParseState, doorWdPrune, evaluateDoorHealth, doorWdDecide, smsLogRecord, doorWdAge, doorWdComposeAlert, doorWdComposeRecovered (+4)  tests: door-watchdog
doorWatchdogCron  L21909-21924  function async  calls: runDoorWatchdogPass, logTelemetry, softFail, alertAdminOnFailure  tests: door-watchdog, scheduler
doorWatchdogStatus  L21926-21945  function async  calls: fetchDoorHealth, doorWdReadConfig, doorWdParseState, scrubPhones, evaluateDoorHealth, doorWdComposeAlert, doorWdDecide, doorWdPrune, json  tests: door-watchdog
doorWatchdogTest  L21955-21997  function async  calls: isStaging, json, doorWdWriteState, scrubPhones, doorWdReadConfig, sendSMS, sendSMSRaw, runDoorWatchdogPass  tests: door-watchdog
ensureSmsInfra  L22009-22021  function async  tabs: Message_Queue  calls: ensureTab, ensureColumns  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, scope-addons (+6)
appendMissingTemplates  L22118-22132  function async  tabs: Message_Templates  calls: sheetsRequest  tests: estimate-sms
ensureMessageTemplates  L22133-22142  function async  tabs: Message_Templates  calls: ensureTab, ensureColumns, fetchTab, appendMissingTemplates, refreshUneditedTemplates  tests: estimate-sms
refreshUneditedTemplates  L22148-22164  function async  tabs: Message_Templates  calls: updateRowVerified, logTelemetry  tests: proposal-netting-instant-fee
renderTemplate  L22165-22167  function  tests: message-templates, sms-cost-d16, str-cal-impersonate, str-cleaning (+3)
getMessageTemplate  L22168-22172  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk (+1)
listMessageTemplates  L22174-22178  function async  tabs: Message_Templates  calls: ensureMessageTemplates, fetchTab, json
updateMessageTemplate  L22180-22189  function async  tabs: Message_Templates  calls: json, updateRow
smsGateDecision  L22200-22223  function  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+10)
smsToggleOn  L22224-22224  arrow  tests: fix-check, message-queue, mq-save-and-cron-storm, property-toggles (+9)
propToggleDef  L22243-22243  arrow  tests: fix-check, property-toggles
propToggleRaw  L22244-22244  arrow  tests: fix-check, property-toggles
propToggleOn  L22246-22249  function  calls: propToggleRaw, smsToggleOn  tests: fix-check, property-toggles, vendor-assign-email
propToggleStates  L22251-22253  function  calls: propToggleRaw, propToggleOn  tests: property-toggles
smsPropertyGateFlags  L22256-22264  function  calls: propToggleOn  tests: fix-check, mq-save-and-cron-storm, property-toggles, vendor-assign-email (+3)
propertyOwnerEmailOn  L22267-22270  function  calls: propToggleDef, propToggleOn  tests: property-toggles, vendor-additional-work
smsGateReasonsFor  L22287-22295  function  tests: property-toggles
smsGatePreview  L22301-22331  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, quietHoldUntil, isQuietHoursNow, nextQuietHoursEnd, smsGateReasonsFor  tests: property-toggles
ownerToggleApplyPlan  L22336-22361  function  calls: propToggleDef, propToggleRaw, propToggleOn  tests: property-toggles
propertyMergeFieldPlan  L22370-22383  function  tests: property-toggles
propertyMergeWrites  L22385-22394  function  tests: property-toggles
propertyRefTargets  L22417-22430  function  tests: property-toggles
propertyRefCellHits  L22432-22436  function  tests: property-toggles
propertyRefCellRepoint  L22437-22444  function  tests: property-toggles
tenantMovedOut  L22448-22453  function  tests: appointment-shift, fix-check, mq-save-and-cron-storm, property-toggles (+6)
tenantForQueuedText  L22457-22460  function  calls: normalizePhone, tenantMovedOut  tests: appointment-shift, property-toggles, sms-cost-d16, tenant-roster
mqRowsToObjects  L22463-22466  function  tests: sms-cost-d16
smsIsOwnNumber  L22468-22473  function  calls: normalizePhone  tests: sms-cost-d16
smsSendOutcome  L22477-22487  function  calls: smsErrorInfo, smsMaskPhones  tests: demo-guard, sms-cost-d16
pushB64uEnc  L22510-22510  function  tests: bug-class-tripwires, web-push
pushB64uDec  L22511-22511  function  tests: web-push
pushConcat  L22512-22512  function  tests: web-push
pushNormPlatform  L22513-22513  function  tests: web-push
pushEndpointOk  L22515-22518  function  tests: web-push
pushEncrypt  L22520-22537  function async  calls: pushB64uDec, pushConcat  tests: web-push
pushVapidKeys  L22538-22558  function async  tabs: Push_Keys  calls: ensureTab, fetchTab, pick, pushB64uEnc, addRow, invalidateTabCache  tests: web-push
pushVapidAuth  L22559-22566  function async  calls: pushVapidKeys, pushB64uEnc  tests: web-push
pushEnsureTabs  L22567-22567  function async  tabs: Push_Subscriptions  calls: ensureTab
pushDeviceOut  L22568-22570  function  calls: pushNormPlatform
pushMyRows  L22571-22574  function async  tabs: Push_Subscriptions  calls: pushEnsureTabs, invalidateTabCache, fetchTab
pushSendOne  L22576-22590  function async  calls: demoRegistry, demoBlockLog, pushEndpointOk, isStaging, pushEncrypt, pushVapidAuth  tests: demo-guard, demo-hub-screen, demo-slots
pushNotify  L22594-22614  function async  tabs: Push_Subscriptions  calls: pushMyRows, pushNormPlatform, pushSendOne, updateRow, invalidateTabCache  tests: intake-guided
pushRoute  L22616-22665  function async  tabs: Push_Subscriptions  calls: json, pushVapidKeys, pushMyRows, pushDeviceOut, pushEndpointOk, pushB64uDec, pushEnsureTabs, invalidateTabCache, fetchTab, pushNormPlatform, updateRowVerified, addRow (+2)  tests: vendor-write-scope
smsReportIfFailed  L22667-22672  function async  calls: smsSendOutcome, reportFailure  tests: sms-cost-d16
smsGatedSend  L22684-22894  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchConfig, normalizePhone, woSilentCheck, woSilentSkipRecord, ppResolveGateProperty, reportFailure, smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags, translateForVendorDetailed (+26)  tests: appointment-shift, estimate-sms, fi-urgent-send, fix-check (+31)
mqSendQueuedRow  L22901-22906  function async  calls: smsSendOutcome, mqSendQueuedRowInner  tests: property-toggles, sms-cost-d16
mqSendQueuedRowInner  L22907-22924  function async  calls: updateMessageQueueRow, smsSendOutcome, smsDestinationCheck, smsReportRegionBlocked, sendSMSRaw, smsMaskPhones, mqReportFailure, reportFailure
mqStuckSending  L22927-22933  function  tests: sms-cost-d16
mqReportFailure  L22941-22946  function async  calls: logTelemetry, alertAdminOnFailure  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+11)
updateMessageQueueRow  L22949-22990  function async  tabs: Message_Queue  calls: sheetsRequest, mqReportFailure, col  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+6)
listMessageQueue  L22995-23001  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchTab, json
releaseMessageQueue  L23010-23044  function async  tabs: Message_Queue, Owners, Properties, Tenants, Vendors  calls: json, ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, tenantForQueuedText, smsToggleOn, smsGateDecision, tenantMovedOut, smsPropertyGateFlags, updateMessageQueueRow, mqSendQueuedRow  tests: property-toggles, sms-cost-d16, welcome-send
processQuietHoursQueue  L23054-23117  function async  tabs: Message_Queue, Owners, Properties, Scopes, Tenants, Vendors  calls: ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, mqStuckSending, reportFailure, proposalSeenByOwner, updateMessageQueueRow, proposalStampSms, logTelemetry, isQuietHoursNow, nextQuietHoursEnd (+6)  tests: delivery-email-intake, delivery-job-po-prep, property-toggles, proposal-read-status-owner-sms (+3)
alertDebounceOk  L23153-23156  function  tests: deposit-paid-who-to-pay, failure-alert-dead-man-switch, send-failure-reports
isDeadManSwitchTripped  L23160-23163  function  tests: failure-alert-dead-man-switch, send-failure-reports
alertAdminOnFailure  L23165-23181  function async  calls: fetchConfig, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey  tests: append-id-race, door-watchdog, failure-alert-dead-man-switch, mq-save-and-cron-storm (+3)
callWithFailureAlert  L23186-23196  function async  calls: logTelemetry, alertAdminOnFailure, softFail  tests: failure-alert-dead-man-switch, tenant-submit-request
checkDeadManSwitch  L23201-23226  function async  calls: fetchConfig, readTelemetryRows, isDeadManSwitchTripped, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey, logTelemetry  tests: failure-alert-dead-man-switch, scheduler, send-failure-reports
failSevRank  L23272-23272  function  tests: deposit-paid-who-to-pay, digest-email, digest-soft-failure, failure-ledger (+4)
failNormalizeMessage  L23273-23276  function  tests: failure-ledger
failFingerprint  L23277-23277  function  calls: failNormalizeMessage  tests: failure-ledger
failSeverity  L23279-23287  function  tests: deposit-paid-who-to-pay, failure-ledger, failure-severity-date-missing, insp-billing (+4)
failTableSeverity  L23289-23293  function  tests: needs-attention-oct22
failBuildEvent  L23295-23305  function  calls: failSeverity  tests: failure-ledger
failRowsToObjects  L23306-23310  function  tests: digest-soft-failure, failures-open-cache, overnight-heartbeat
failLegacyAlerted  L23311-23319  function  tests: failure-ledger
failRollupPlan  L23323-23404  function  calls: failFingerprint, failSevRank, failTableSeverity, failSeverity  tests: failure-ledger, needs-attention-oct22
failTrim  L23405-23405  function  tests: receipt-recon-scan-cap
failFormatP0Sms  L23406-23410  function  calls: failTrim  tests: failure-ledger
failDigestPlan  L23412-23422  function  calls: schedEtParts, recent, failTrim  tests: failure-ledger
failEnsureTabs  L23429-23434  function async  tabs: Failure_Events, Failures  calls: ensureTab
reportFailure  L23436-23451  function async  tabs: Failure_Events  calls: failBuildEvent, failEnsureTabs, sheetsRequest  tests: activity-log, appointment-shift, build-version-stamp, digest-soft-failure (+34)
softSeenOnce  L23459-23464  function  tests: soft-failure-helpers
softItem  L23465-23469  function  tests: soft-failure-helpers
softReport  L23471-23474  function async  calls: reportFailure  tests: soft-failure-helpers
softFail  L23476-23481  function async  calls: softItem, softSeenOnce, softReport  tests: auth-session-pin-failure-reports, door-watchdog, drive-property-folder, drive-std-filename (+20)
softNote  L23483-23489  function  calls: softItem, softSeenOnce, softReport  tests: read-fallbacks-failure-reports, silent-failure-lint, soft-failure-helpers
softFlush  L23491-23496  function async  calls: softReport  tests: repeat-units, soft-failure-helpers
fetchTabSoft  L23500-23508  function async  calls: fetchTab, isMissingTabError, softFail  tests: money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring (+3)
parseJsonCell  L23511-23519  function  calls: softNote  tests: combined-invoice, estimate-translation, fewer-sheets-reads, invoice-draft-summary (+19)
tryWrite  L23522-23529  function async  calls: softFail  tests: soft-failure-helpers
safeJson  L23532-23540  function async  calls: softFail  tests: activity-log, bug-class-tripwires, portal-admin-view, soft-failure-helpers (+1)
sendFailure  L23544-23551  function  tests: send-failure-reports
failSetConfig  L23553-23556  function async  calls: setConfigKey  tests: insp-billing, overnight-heartbeat, quota-calm
failSmsOk  L23557-23557  function
failConditions  L23560-23579  function async  calls: schedReadConfigRows, schedParseState, schedCell, schedEffective, schedStatus, failInvariantConditions  tests: failure-ledger
failRollupRun  L23582-23662  function async  tabs: Failure_Events, Failures  calls: failEnsureTabs, sheetsRequest, configFromValues, col, failRowsToObjects, failConditions, failRollupPlan, failLegacyAlerted, appendedRowNumber, failSetConfig, sendSMS, failFormatP0Sms (+5)  tests: failure-ledger, scheduler
failOpenCacheClear  L23671-23671  function  tests: failures-open-cache
failLedgerAll  L23674-23682  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failRowsToObjects  tests: digest-soft-failure, failures-open-cache
failOpenList  L23683-23696  function async  calls: failLedgerAll, json, failSevRank, configFromValues, sheetsRequest  tests: failure-ledger, failures-open-cache
failUpdate  L23698-23719  function async  tabs: Failures  calls: json, sheetsRequest, failRowsToObjects, col, failOpenCacheClear  tests: broker-failure-update, failure-ledger, failures-open-cache, insp-reopen-block (+2)
failReportEndpoint  L23722-23746  function async  calls: schedTokenOk, schedCell, schedReadConfigRows, json, reportFailure  tests: failure-ledger
failInvariantItems  L23765-23780  function  calls: watchHealthPlan, failTrim  tests: failure-ledger
watchHealthPlan  L23783-23807  function  calls: failTrim, ago  tests: failure-ledger
watchHealthCollect  L23809-23835  function async  calls: get  tests: failure-ledger
watchScoutNewest  L23837-23845  function  tests: failure-ledger
failDuplicateIds  L23847-23851  function  tests: failure-ledger
failMessageQueueStats  L23853-23867  function  tests: failure-ledger
failInvariantsCollect  L23869-23911  function async  tabs: Message_Queue, Ops_Build_Queue  calls: sheetsRequest, col, failDuplicateIds, isMissingTabError, note, watchScoutNewest, watchHealthCollect, failMessageQueueStats
failInvariantConditions  L23913-23933  function async  calls: failInvariantsCollect, failInvariantItems, failTrim, failSetConfig  tests: failure-ledger, sms-cost-d16
failQueuePlan  L23935-23947  function  tests: failure-ledger
failQueueItem  L23948-23956  function  calls: failTrim  tests: failure-ledger
failQueueRun  L23958-23980  function async  tabs: Ops_Build_Queue  calls: failQueuePlan, ensureTab, ensureColumns, col, buildScoutQueueRow, failQueueItem, addRow, sheetsRequest
failQueueReconcilePlan  L23988-24024  function  tests: failure-ledger
failQueueReconcileRun  L24027-24068  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, failQueueReconcilePlan, updateQueueRowOrThrow, col  tests: failure-ledger
adminFailQueueReconcile  L24071-24079  function async  tabs: Failures  calls: sheetsRequest, failRowsToObjects, failQueueReconcileRun, json
failStatusSummary  L24083-24088  function  calls: failTrim  tests: failure-ledger
failStatusForScheduler  L24090-24095  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failStatusSummary, failRowsToObjects  tests: failure-ledger, scheduler
cronSweep  L24115-24147  function async  calls: __meterCronEnv, __cronEnv, schedReadConfigRows, json, schedErrText, schedParseState, schedCell, setConfigKey, logTelemetry  tests: cron-read-throttle, delivery-email-intake, delivery-job-po-prep, failure-alert-dead-man-switch (+2)
schedTokenOk  L24190-24201  function  tests: failure-ledger, scheduler
schedReadConfigRows  L24205-24209  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, qb-sync-sliced (+3)
schedFindRow  L24210-24210  function  tests: failure-ledger, qb-sync-sliced
schedCell  L24211-24211  function  calls: schedFindRow  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, qb-sync-sliced
schedAuthCheck  L24213-24218  function async  calls: schedTokenOk, schedCell, schedReadConfigRows
schedParseState  L24220-24228  function  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler
schedWriteState  L24229-24236  function async  calls: schedFindRow, sheetsRequest
schedWriteVerified  L24238-24244  function async  calls: schedWriteState, schedReadConfigRows, schedParseState, schedCell
schedEtParts  L24247-24254  function  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, qb-sync-sliced (+3)
schedAtMinutes  L24255-24255  function  tests: qb-batch-and-reverse
schedQuietParse  L24258-24265  function
schedQuietNow  L24267-24273  function  calls: schedQuietParse, schedEtParts
schedQuietMinutesSinceEnd  L24275-24279  function  calls: schedQuietParse, schedQuietNow, schedEtParts
schedJobDue  L24321-24347  function  calls: schedQuietNow, schedEtParts, schedAtMinutes  tests: scheduler
schedDueJobs  L24349-24362  function  calls: schedJobDue, schedKindOf  tests: scheduler
schedKindOf  L24363-24363  function
schedSeedFirstRun  L24369-24380  function  calls: schedEtParts, schedAtMinutes
schedStampFirstSeen  L24388-24403  function  tests: scheduler
schedGrace  L24405-24417  function  calls: schedOverdueLimitMin  tests: scheduler
schedHumanEvery  L24430-24430  function  tests: qb-batch-and-reverse
schedOverdueLimitMin  L24431-24431  function  calls: schedHumanEvery
schedApplyOverrides  L24433-24482  function  calls: schedQuietParse  tests: qb-batch-and-reverse, scheduler
schedEffective  L24484-24487  function  calls: schedApplyOverrides  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler
schedExpected  L24488-24493  function  tests: scheduler
schedStatus  L24495-24545  function  calls: schedEtParts, schedExpected, schedOverdueLimitMin, schedGrace, schedQuietNow, schedQuietMinutesSinceEnd, schedAtMinutes  tests: failure-ledger, overnight-heartbeat, scheduler
schedErrText  L24548-24548  function  tests: ai-bench, ai-house-facts, deposit-paid-who-to-pay, digest-email (+15)
schedUnwrap  L24550-24557  function async  calls: schedErrText  tests: deposit-paid-who-to-pay, hub-improvements-sweep, qb-sync-sliced, quota-calm
schedBadness  L24558-24579  function  tests: deposit-paid-who-to-pay, hub-improvements-sweep, quota-calm, scheduler
schedBodyIsQuotaBusy  L24583-24592  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
schedStep  L24595-24606  function async  calls: schedUnwrap, schedBadness, schedBodyIsQuotaBusy, sheetsQuotaBusyText, schedErrText  tests: demo-slots, deposit-paid-who-to-pay, door-watchdog, failure-alert-dead-man-switch (+10)
schedRunDoorWatchdog  L24607-24611  function async  calls: schedStep, doorWatchdogCron  tests: door-watchdog
schedRunSweepMessages  L24613-24621  function async  calls: schedStep, processQuietHoursQueue, processPendingNotifications, processVendorNudges
schedRunSweepWork  L24622-24632  function async  calls: schedStep, processRecurringWorkOrders, processEstimateReminders, processIntakeEmergencyRecheck, processDepositPaidSweep, logTelemetry, schedErrText  tests: deposit-paid-who-to-pay, estimate-sms, recurring-wo
schedRunSweepChecks  L24633-24644  function async  calls: schedStep, maybeRunDailySelftest, checkDeadManSwitch, tasksWatchStep, tasksDailyStep, demoSweep, failRollupRun  tests: demo-slots, failure-alert-dead-man-switch, failure-ledger
schedRunInspGuard  L24645-24652  function async  calls: schedStep, inspStrGuardTick, inspGuardFailure, schedErrText  tests: insp-booking
