# worker-7 - worker.js lines 24440-27528
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

tryWrite  L24440-24447  function async  calls: softFail  tests: soft-failure-helpers
safeJson  L24450-24458  function async  calls: softFail  tests: activity-log, bug-class-tripwires, portal-admin-view, soft-failure-helpers (+1)
sendFailure  L24462-24469  function  tests: send-failure-reports
failSetConfig  L24471-24474  function async  calls: setConfigKey  tests: insp-billing, overnight-heartbeat, quota-calm
failSmsOk  L24475-24475  function
failConditions  L24478-24497  function async  calls: schedReadConfigRows, schedParseState, schedCell, schedEffective, schedStatus, failInvariantConditions  tests: failure-ledger
failRollupRun  L24500-24580  function async  tabs: Failure_Events, Failures  calls: failEnsureTabs, sheetsRequest, configFromValues, col, failRowsToObjects, failConditions, failRollupPlan, failLegacyAlerted, appendedRowNumber, failSetConfig, sendSMS, failFormatP0Sms (+5)  tests: failure-ledger, scheduler
failOpenCacheClear  L24589-24589  function  tests: failures-open-cache
failLedgerAll  L24592-24600  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failRowsToObjects  tests: digest-soft-failure, failures-open-cache
failOpenList  L24601-24614  function async  calls: failLedgerAll, json, failSevRank, configFromValues, sheetsRequest  tests: failure-ledger, failures-open-cache
failUpdate  L24616-24637  function async  tabs: Failures  calls: json, sheetsRequest, failRowsToObjects, col, failOpenCacheClear  tests: broker-failure-update, failure-ledger, failures-open-cache, insp-reopen-block (+2)
failReportEndpoint  L24640-24664  function async  calls: schedTokenOk, schedCell, schedReadConfigRows, json, reportFailure  tests: failure-ledger
failInvariantItems  L24683-24698  function  calls: watchHealthPlan, failTrim  tests: failure-ledger
watchHealthPlan  L24701-24725  function  calls: failTrim, ago  tests: failure-ledger
watchHealthCollect  L24727-24753  function async  calls: get  tests: failure-ledger
watchScoutNewest  L24755-24763  function  tests: failure-ledger
failDuplicateIds  L24765-24769  function  tests: failure-ledger
failMessageQueueStats  L24771-24785  function  tests: failure-ledger
failInvariantsCollect  L24787-24829  function async  tabs: Message_Queue, Ops_Build_Queue  calls: sheetsRequest, col, failDuplicateIds, isMissingTabError, note, watchScoutNewest, watchHealthCollect, failMessageQueueStats
failInvariantConditions  L24831-24851  function async  calls: failInvariantsCollect, failInvariantItems, failTrim, failSetConfig  tests: failure-ledger, sms-cost-d16
failQueuePlan  L24853-24865  function  tests: failure-ledger
failQueueItem  L24866-24874  function  calls: failTrim  tests: failure-ledger
failQueueRun  L24876-24898  function async  tabs: Ops_Build_Queue  calls: failQueuePlan, ensureTab, ensureColumns, col, buildScoutQueueRow, failQueueItem, addRow, sheetsRequest
failQueueReconcilePlan  L24906-24942  function  tests: failure-ledger
failQueueReconcileRun  L24945-24986  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, failQueueReconcilePlan, updateQueueRowOrThrow, col  tests: failure-ledger
adminFailQueueReconcile  L24989-24997  function async  tabs: Failures  calls: sheetsRequest, failRowsToObjects, failQueueReconcileRun, json
failStatusSummary  L25001-25006  function  calls: failTrim  tests: failure-ledger
failStatusForScheduler  L25008-25013  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failStatusSummary, failRowsToObjects  tests: failure-ledger, scheduler
cronSweep  L25033-25065  function async  calls: __meterCronEnv, __cronEnv, schedReadConfigRows, json, schedErrText, schedParseState, schedCell, setConfigKey, logTelemetry  tests: cron-read-throttle, delivery-email-intake, delivery-job-po-prep, failure-alert-dead-man-switch (+2)
schedTokenOk  L25108-25119  function  tests: failure-ledger, scheduler
schedReadConfigRows  L25123-25127  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, qb-sync-sliced (+3)
schedFindRow  L25128-25128  function  tests: failure-ledger, qb-sync-sliced
schedCell  L25129-25129  function  calls: schedFindRow  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, qb-sync-sliced
schedAuthCheck  L25131-25136  function async  calls: schedTokenOk, schedCell, schedReadConfigRows
schedParseState  L25138-25146  function  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler
schedWriteState  L25147-25154  function async  calls: schedFindRow, sheetsRequest
schedWriteVerified  L25156-25162  function async  calls: schedWriteState, schedReadConfigRows, schedParseState, schedCell
schedEtParts  L25165-25172  function  tests: failure-ledger, idea-mint, overnight-heartbeat, qb-batch-and-reverse (+4)
schedAtMinutes  L25173-25173  function  tests: qb-batch-and-reverse
schedQuietParse  L25176-25183  function
schedQuietNow  L25185-25191  function  calls: schedQuietParse, schedEtParts
schedQuietMinutesSinceEnd  L25193-25197  function  calls: schedQuietParse, schedQuietNow, schedEtParts
schedRunIdeaMint  L25241-25245  function async  calls: schedStep, ideaMintRun  tests: idea-mint
schedJobDue  L25248-25274  function  calls: schedQuietNow, schedEtParts, schedAtMinutes  tests: scheduler
schedDueJobs  L25276-25289  function  calls: schedJobDue, schedKindOf  tests: scheduler
schedKindOf  L25290-25290  function
schedSeedFirstRun  L25296-25307  function  calls: schedEtParts, schedAtMinutes
schedStampFirstSeen  L25315-25330  function  tests: scheduler
schedGrace  L25332-25344  function  calls: schedOverdueLimitMin  tests: scheduler
schedHumanEvery  L25357-25357  function  tests: qb-batch-and-reverse
schedOverdueLimitMin  L25358-25358  function  calls: schedHumanEvery
schedApplyOverrides  L25360-25409  function  calls: schedQuietParse  tests: qb-batch-and-reverse, scheduler
schedEffective  L25411-25414  function  calls: schedApplyOverrides  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler
schedExpected  L25415-25420  function  tests: scheduler
schedStatus  L25422-25472  function  calls: schedEtParts, schedExpected, schedOverdueLimitMin, schedGrace, schedQuietNow, schedQuietMinutesSinceEnd, schedAtMinutes  tests: failure-ledger, overnight-heartbeat, scheduler
schedErrText  L25475-25475  function  tests: ai-bench, ai-house-facts, deploy-gate, deposit-paid-who-to-pay (+17)
schedUnwrap  L25477-25484  function async  calls: schedErrText  tests: deposit-paid-who-to-pay, hub-improvements-sweep, qb-sync-sliced, quota-calm
schedBadness  L25485-25506  function  tests: deposit-paid-who-to-pay, hub-improvements-sweep, quota-calm, scheduler
schedBodyIsQuotaBusy  L25510-25519  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
schedStep  L25522-25533  function async  calls: schedUnwrap, schedBadness, schedBodyIsQuotaBusy, sheetsQuotaBusyText, schedErrText  tests: demo-slots, deposit-paid-who-to-pay, door-watchdog, failure-alert-dead-man-switch (+11)
schedRunDoorWatchdog  L25534-25538  function async  calls: schedStep, doorWatchdogCron  tests: door-watchdog
schedRunSweepMessages  L25540-25548  function async  calls: schedStep, processQuietHoursQueue, processPendingNotifications, processVendorNudges
schedRunSweepWork  L25549-25559  function async  calls: schedStep, processRecurringWorkOrders, processEstimateReminders, processIntakeEmergencyRecheck, processDepositPaidSweep, logTelemetry, schedErrText  tests: deposit-paid-who-to-pay, estimate-sms, recurring-wo
schedRunSweepChecks  L25560-25571  function async  calls: schedStep, maybeRunDailySelftest, checkDeadManSwitch, tasksWatchStep, tasksDailyStep, demoSweep, failRollupRun  tests: demo-slots, failure-alert-dead-man-switch, failure-ledger
schedRunInspGuard  L25572-25579  function async  calls: schedStep, inspStrGuardTick, inspGuardFailure, schedErrText  tests: insp-booking
schedRunDailyDigest  L25580-25600  function async  calls: buildDigest, schedErrText, deliverDigest, digestSmsOk, logTelemetry  tests: digest-email
schedRunDailyReceipts  L25601-25614  function async  calls: aiCreditCheck, aiCreditSchedPaused, schedAiStep, receiptScan, receiptReconScan
schedRunDailyReceiptsPost  L25615-25645  function async  calls: schedStep, sendReceiptsToQBEmail, schedAiStep, backfillItemsSummary, purgeConfirmedDuplicateReceipts  tests: qb-batch-and-reverse
schedRunDailyTurnover  L25646-25653  function async  calls: schedStep, releaseTurnoverByDate, rosterFlipDueMoveOuts
qbSyncReadProgress  L25659-25664  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: qb-sync-sliced
qbSyncWriteProgress  L25665-25673  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: qb-sync-sliced
schedRunDailyQbSync  L25675-25712  function async  calls: schedEtParts, qbSyncReadProgress, qbSyncWriteProgress, schedErrText, qbSyncPayments, schedUnwrap, logTelemetry  tests: deposit-paid-who-to-pay, qb-sync-sliced
schedRunWeeklyReview  L25713-25720  function async  calls: schedStep, runWeeklyReview, w9WeeklyStep
schedRunArReport  L25721-25725  function async  calls: schedStep, runWeeklyArReport
schedRunHubImprovements  L25728-25736  function async  calls: schedStep, hubImpPull, opsQueueSync, hubImpReconcile  tests: hub-improvements-sweep
smsDcHasLink  L25774-25774  function  tests: sms-delivery-check
smsDcBucket  L25775-25775  function
smsDcLast4  L25776-25776  function
smsDcClassify  L25779-25811  function  calls: smsDcBucket, smsDcHasLink, smsDcLast4  tests: sms-cost-d16, sms-delivery-check
smsDcEvaluate  L25814-25826  function  tests: sms-delivery-check
smsDcParseState  L25829-25837  function  tests: sms-delivery-check
smsDcNextState  L25839-25845  function  tests: sms-delivery-check
smsDcCanRetire  L25846-25846  function  tests: sms-delivery-check
smsDcCompose  L25849-25871  function  calls: _escHtml, row, smsDcCanRetire  tests: sms-delivery-check
smsDcFetchMessages  L25874-25893  function async  tests: sms-delivery-check
smsDeliveryCheckPass  L25896-25948  function async  calls: schedReadConfigRows, schedErrText, configFromValues, fail, smsDcParseState, schedEtParts, smsDcClassify, smsDcEvaluate, smsDcNextState, smsDcCompose  tests: sms-delivery-check
schedRunSmsDeliveryCheck  L25949-25949  function async  calls: smsDeliveryCheckPass  tests: sms-delivery-check
hbAgo  L25960-25964  function  tests: overnight-heartbeat
hbHomeEvaluate  L25967-25982  function  calls: hbAgo  tests: overnight-heartbeat
hbJobRows  L25985-25999  function  calls: hbAgo  tests: overnight-heartbeat
hbBuildReport  L26001-26020  function  calls: hbJobRows  tests: overnight-heartbeat
hbRender  L26022-26036  function  calls: esc  tests: overnight-heartbeat
hbFetchHome  L26037-26049  function async  calls: schedErrText  tests: overnight-heartbeat
hbOpenCounts  L26050-26056  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, schedErrText, failRowsToObjects  tests: overnight-heartbeat
schedRunOvernightHeartbeat  L26058-26095  function async  calls: schedErrText, schedReadConfigRows, configFromValues, schedParseState, schedCell, fail, aiCreditStateFromRows, schedStatus, schedEffective, hbHomeEvaluate, hbFetchHome, hbBuildReport (+3)  tests: overnight-heartbeat
heartbeatLatest  L26097-26105  function async  calls: schedReadConfigRows, json, schedErrText, schedCell  tests: overnight-heartbeat
twilioBalancePlan  L26116-26123  function  tests: sms-cost-d16
twilioBalanceSnapshotPass  L26124-26149  function async  tabs: Twilio_Balance_Log  calls: schedEtParts, schedErrText, configFromValues, schedReadConfigRows, fail, ensureTab, fetchTab, twilioBalancePlan, addRow  tests: sms-cost-d16
schedRunTwilioBalanceLog  L26150-26150  function async  calls: twilioBalanceSnapshotPass  tests: sms-cost-d16
schedPfTab  L26189-26192  function async  calls: fetchTab, isMissingTabError
schedAgeSummary  L26193-26204  function
schedPreflight  L26205-26270  function async  tabs: Estimates, Message_Queue, Notification_Queue, Scopes, Vendor_Requests, WO_Templates, Work_Orders  calls: schedErrText, fail, schedPfTab, schedAgeSummary, etHour, etDateString, estimatesAwaitingDecision, recurIsTrue, recurEtDateISO, recurLatestDue, recurTargets, recurTargetKey
schedRand  L26272-26272  function
schedCooldownPlan  L26276-26282  function  tests: scheduler
schedCooldownNext  L26285-26290  function  tests: scheduler
schedRunNext  L26291-26522  function async  calls: logTelemetry, schedErrText, schedReadConfigRows, schedParseState, schedCell, schedApplyOverrides, schedSeedFirstRun, schedStampFirstSeen, aiCreditPausedAtFromRows, schedDueJobs, schedCooldownPlan, schedStatus (+10)  tests: scheduler
schedRunHandler  L26524-26529  function async  calls: schedRunNext, json  tests: scheduler
schedStatusHandler  L26530-26544  function async  calls: schedReadConfigRows, schedParseState, schedCell, json, schedErrText, schedEffective, aiCreditStateFromRows, schedStatus, aiCreditSchedPaused, failStatusForScheduler  tests: failure-ledger, scheduler
schedHealthSummary  L26546-26555  function async  calls: schedReadConfigRows, schedParseState, schedCell, aiCreditStateFromRows, schedStatus, schedEffective, schedErrText  tests: scheduler
schedUnexpectedCloudflareCron  L26558-26572  function async  calls: schedCell, schedReadConfigRows, schedErrText, logTelemetry, alertAdminOnFailure, setConfigKey  tests: scheduler
recurParseISO  L26594-26601  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurDayNum  L26602-26602  function  calls: recurParseISO  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurISOFromDayNum  L26603-26603  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurAddDays  L26604-26604  function  calls: recurISOFromDayNum, recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurWeekday  L26605-26605  function  calls: recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurDaysInMonth  L26606-26606  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurInSeason  L26607-26612  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurInt  L26613-26613  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurIsOccurrence  L26616-26645  function  calls: recurParseISO, recurDayNum, recurInSeason, recurInt, recurWeekday, recurDaysInMonth  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurLatestDue  L26647-26655  function  calls: recurInt, recurAddDays, recurIsOccurrence  tests: recurring-wo, scheduler, seasonal-pm-pack
recurNextOccurrences  L26657-26661  function  calls: recurIsOccurrence, recurAddDays  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurTargets  L26663-26669  function  calls: parseJsonCell  tests: recurring-wo, scheduler, workdone-config-failure-reports
recurTargetKey  L26670-26670  function  tests: recurring-wo, scheduler
recurWOIsOpen  L26671-26671  function  tests: recurring-wo, scheduler
recurEtDateISO  L26672-26672  function  tests: pm-plans, scheduler
recurIsTrue  L26673-26673  function  tests: pm-plans, recurring-wo, scheduler, seasonal-pm-pack
recurSanitizeTemplateFields  L26677-26694  function  calls: recurInt, recurParseISO, recurIsTrue, maxPriceNum  tests: recurring-wo, seasonal-pm-pack, wo-max-price
recurEnsureCols  L26697-26702  function async  tabs: WO_Templates, Work_Orders  calls: ensureColumns  tests: seasonal-pm-pack
recurPostWO  L26706-26734  function async  calls: recurEnsureCols, recurIsTrue, createWorkOrder, assignVendor  tests: recurring-wo, wo-max-price
processRecurringWorkOrders  L26736-26774  function async  tabs: WO_Templates, Work_Orders  calls: etHour, fetchTab, isMissingTabError, recurIsTrue, recurEnsureCols, recurEtDateISO, recurLatestDue, parseJsonCell, recurTargets, recurTargetKey, recurPostWO, updateRow  tests: json-cells-safe-failure-reports, recurring-wo, scheduler
recurPostNow  L26781-26812  function async  tabs: WO_Templates, Work_Orders  calls: json, recurEnsureCols, fetchTab, recurTargets, recurWOIsOpen, recurTargetKey, recurPostWO, updateRow
recurCopyTemplate  L26817-26828  function async  tabs: WO_Templates  calls: recurEnsureCols, fetchTab, json, addRow
recurPackKey  L26847-26847  function  tests: seasonal-pm-pack
recurPackRow  L26848-26851  function  calls: recurSanitizeTemplateFields  tests: seasonal-pm-pack
recurSeedSeasonalPack  L26854-26891  function async  tabs: WO_Templates  calls: fetchTab, schedErrText, logTelemetry, json, recurPackKey, recurEnsureCols, addRow, recurPackRow  tests: seasonal-pm-pack
recurLinkTemplate  L26895-26905  function async  tabs: WO_Templates  calls: json, recurEnsureCols, fetchTab, recurTargets, recurTargetKey, updateRow
recurPreview  L26909-26913  function async  calls: recurSanitizeTemplateFields, recurEtDateISO, json, recurNextOccurrences
pmParseIds  L26936-26944  function  tests: pm-plans
pmTargetsAfter  L26946-26952  function  tests: pm-plans
pmFindDuplicate  L26954-26957  function  tests: pm-plans
pmPreviewVisits  L26959-26967  function  calls: recurDayNum, recurNextOccurrences, recurIsTrue  tests: pm-plans
pmSanitizePlan  L26969-26986  function  calls: pmParseIds, recurIsTrue  tests: pm-plans
pmLogLine  L26987-26987  function  calls: recurEtDateISO  tests: pm-plans
pmAppendLog  L26988-26988  function  tests: pm-plans
pmEnsureTabs  L26991-26999  function async  tabs: PM_Enrollments, PM_Plans  calls: ensureTab, ensureColumns, recurEnsureCols  tests: pm-plans
pmReadTab  L27001-27004  function async  calls: pmEnsureTabs, fetchTab, pmFail
pmFail  L27005-27008  function async  calls: logTelemetry  tests: pm-plans
pmListPlans  L27011-27014  function async  tabs: PM_Plans  calls: pmReadTab, json
pmListEnrollments  L27016-27030  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, recurEtDateISO, pmParseIds, pmPreviewVisits
pmSavePlan  L27034-27060  function async  tabs: PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmSanitizePlan, addRow, invalidateTabCache, updateRowVerified, logTelemetry
pmSeasonalPack  L27063-27085  function async  tabs: WO_Templates  calls: pmEnsureTabs, pmFail, json, fetchTab, recurEtDateISO, recurSanitizeTemplateFields, addRow, invalidateTabCache  tests: pm-plans
pmEnrollContext  L27087-27099  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmParseIds
pmEnrollPreview  L27102-27107  function async  calls: pmEnrollContext, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, json
pmEnroll  L27112-27134  function async  tabs: PM_Enrollments  calls: pmEnrollContext, json, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, recurParseISO, pmLogLine, addRow, invalidateTabCache, fetchTab, pmFail, pmApplyTargets (+1)  tests: pm-plans
pmApplyTargets  L27137-27150  function async  tabs: WO_Templates  calls: invalidateTabCache, fetchTab, pmTargetsAfter, recurTargets, updateRowVerified, pmFail  tests: pm-plans
pmHalfState  L27151-27156  function async  tabs: PM_Enrollments  calls: updateRowVerified, pmFail, json  tests: pm-plans
pmSetStatus  L27159-27179  function async  tabs: PM_Enrollments  calls: json, pmReadTab, pmEnrollContext, pmApplyTargets, pmHalfState, updateRowVerified, recurEtDateISO, pmAppendLog, pmLogLine, pmFail
listWOSnippets  L27181-27183  function async  tabs: WO_Snippets  calls: json, fetchTab  tests: pm-plans
translateMessageQueue  L27196-27222  function async  tabs: Message_Queue  calls: json, ensureSmsInfra, fetchTab, translateText, logTelemetry  tests: scope-addons
skipMessageQueue  L27223-27234  function async  calls: json, updateMessageQueueRow  tests: append-id-race
tenantManualUpdate  L27241-27266  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, fetchTabs, findWO, tenantsForDispatch, isBackgroundWO, smsGatedSend, logWOAudit  tests: delivery-relay
sendCustomMessage  L27278-27328  function async  calls: json, fetchTabs, findWO, smsGatedSend, logSMS, softFail  tests: queue-v3
logSMS  L27333-27335  function async  calls: smsLogRecord  tests: sms-cost-d16, wo-duplicate
etTodayISO  L27343-27343  function  tests: digest-soft-failure, owner-summary, property-duplicate-sweep, property-toggles (+2)
etStamp  L27344-27344  function  tests: digest-soft-failure, repeat-units
nyOffsetMinutes  L27352-27360  function  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fix-check (+12)
etHour  L27361-27365  function  tests: delivery-email-intake, delivery-job-po-prep, estimate-sms, fix-check (+14)
isQuietHoursNow  L27368-27372  function  calls: etHour  tests: fix-check, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+7)
nextQuietHoursEnd  L27376-27386  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, quiet-hours (+6)
quietHoldUntil  L27389-27399  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, sms-cost-d16 (+1)
next9amET  L27405-27415  function  calls: etHour, nyOffsetMinutes  tests: vendor-nudges
daysAgoISO  L27416-27416  function  tests: digest-soft-failure, repeat-units
activeRows  L27417-27417  function  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
buildDigest  L27419-27505  function async  tabs: Properties, Selftest_Results, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: etTodayISO, fetchTabSoft, demoHide, activeRows, daysAgoISO, computeTelemetryMetrics, readTelemetryRows, softFail, fetchConfig, parseJsonCell, __meterDaily, reportFailure (+11)  tests: digest-email, digest-soft-failure, quota-digest, repeat-units (+2)
staleWos  L27512-27528  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, json  tests: repeat-units
