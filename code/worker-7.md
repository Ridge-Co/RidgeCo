# worker-7 - worker.js lines 24672-28102
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

smsSendOutcome  L24672-24682  function  calls: smsErrorInfo, smsMaskPhones  tests: demo-guard, sms-cost-d16
pushB64uEnc  L24705-24705  function  tests: bug-class-tripwires, web-push
pushB64uDec  L24706-24706  function  tests: web-push
pushConcat  L24707-24707  function  tests: web-push
pushNormPlatform  L24708-24708  function  tests: web-push
pushEndpointOk  L24710-24713  function  tests: web-push
pushEncrypt  L24715-24732  function async  calls: pushB64uDec, pushConcat  tests: web-push
pushVapidKeys  L24733-24753  function async  tabs: Push_Keys  calls: ensureTab, fetchTab, pick, pushB64uEnc, addRow, invalidateTabCache  tests: web-push
pushVapidAuth  L24754-24761  function async  calls: pushVapidKeys, pushB64uEnc  tests: web-push
pushEnsureTabs  L24762-24762  function async  tabs: Push_Subscriptions  calls: ensureTab
pushDeviceOut  L24763-24765  function  calls: pushNormPlatform
pushMyRows  L24766-24769  function async  tabs: Push_Subscriptions  calls: pushEnsureTabs, invalidateTabCache, fetchTab
pushSendOne  L24771-24785  function async  calls: demoRegistry, demoBlockLog, pushEndpointOk, isStaging, pushEncrypt, pushVapidAuth  tests: demo-guard, demo-hub-screen, demo-slots
pushNotify  L24789-24809  function async  tabs: Push_Subscriptions  calls: pushMyRows, pushNormPlatform, pushSendOne, updateRow, invalidateTabCache  tests: intake-guided, push-first
pushFirstDecide  L24816-24826  function  tests: push-first
pushRoute  L24828-24877  function async  tabs: Push_Subscriptions  calls: json, pushVapidKeys, pushMyRows, pushDeviceOut, pushEndpointOk, pushB64uDec, pushEnsureTabs, invalidateTabCache, fetchTab, pushNormPlatform, updateRowVerified, addRow (+2)  tests: vendor-write-scope
smsReportIfFailed  L24879-24884  function async  calls: smsSendOutcome, reportFailure  tests: sms-cost-d16
smsGatedSend  L24896-25134  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchConfig, normalizePhone, woSilentCheck, woSilentSkipRecord, ppResolveGateProperty, reportFailure, smsToggleOn, tenantMovedOut, smsGateDecision, smsPropertyGateFlags, translateForVendorDetailed (+28)  tests: appointment-shift, config-cache, estimate-sms, fi-urgent-send (+34)
mqDeliveryNoticeRetired  L25142-25152  function async  tabs: Deliveries  calls: fetchTab, isMissingTabError, logTelemetry
mqSendQueuedRow  L25154-25164  function async  calls: mqDeliveryNoticeRetired, updateMessageQueueRow, smsSendOutcome, mqSendQueuedRowInner  tests: property-toggles, queue-v3, sms-cost-d16
mqSendQueuedRowInner  L25165-25182  function async  calls: updateMessageQueueRow, smsSendOutcome, smsDestinationCheck, smsReportRegionBlocked, sendSMSRaw, smsMaskPhones, mqReportFailure, reportFailure
mqStuckSending  L25185-25191  function  tests: sms-cost-d16
mqReportFailure  L25199-25204  function async  calls: logTelemetry, alertAdminOnFailure  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+12)
updateMessageQueueRow  L25207-25248  function async  tabs: Message_Queue  calls: sheetsRequest, mqReportFailure, col  tests: append-id-race, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+7)
listMessageQueue  L25253-25259  function async  tabs: Message_Queue  calls: ensureSmsInfra, fetchTab, json
releaseMessageQueue  L25268-25303  function async  tabs: Message_Queue, Owners, Properties, Tenants, Vendors  calls: json, ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, tenantForQueuedText, smsToggleOn, smsGateDecision, tenantMovedOut, smsPropertyGateFlags, updateMessageQueueRow, mqSendQueuedRow  tests: property-toggles, sms-cost-d16, welcome-send
processQuietHoursQueue  L25313-25377  function async  tabs: Message_Queue, Owners, Properties, Scopes, Tenants, Vendors  calls: ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, mqStuckSending, reportFailure, proposalSeenByOwner, updateMessageQueueRow, proposalStampSms, logTelemetry, isQuietHoursNow, nextQuietHoursEnd (+6)  tests: delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep, property-toggles (+4)
alertDebounceOk  L25413-25416  function  tests: deposit-paid-who-to-pay, failure-alert-dead-man-switch, send-failure-reports
isDeadManSwitchTripped  L25420-25423  function  tests: failure-alert-dead-man-switch, send-failure-reports
alertAdminOnFailure  L25425-25441  function async  calls: fetchConfig, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey  tests: append-id-race, door-watchdog, failure-alert-dead-man-switch, mq-save-and-cron-storm (+4)
callWithFailureAlert  L25446-25456  function async  calls: logTelemetry, alertAdminOnFailure, softFail  tests: failure-alert-dead-man-switch, tenant-submit-request
checkDeadManSwitch  L25461-25486  function async  calls: fetchConfig, readTelemetryRows, isDeadManSwitchTripped, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey, logTelemetry  tests: failure-alert-dead-man-switch, scheduler, send-failure-reports
failSevRank  L25537-25537  function  tests: deposit-paid-who-to-pay, digest-email, digest-soft-failure, failure-ledger (+4)
failNormalizeMessage  L25538-25541  function  tests: failure-ledger
failFingerprint  L25542-25542  function  calls: failNormalizeMessage  tests: failure-ledger
failSeverity  L25544-25552  function  tests: deposit-paid-who-to-pay, failure-ledger, failure-severity-date-missing, insp-billing (+4)
failTableSeverity  L25554-25558  function  tests: needs-attention-oct22
failBuildEvent  L25560-25570  function  calls: failSeverity  tests: failure-ledger
failRowsToObjects  L25571-25575  function  tests: digest-soft-failure, failures-open-cache, idea-mint, overnight-heartbeat
failLegacyAlerted  L25576-25584  function  tests: failure-ledger
failRollupPlan  L25588-25669  function  calls: failFingerprint, failSevRank, failTableSeverity, failSeverity  tests: failure-ledger, needs-attention-oct22
failTrim  L25670-25670  function  tests: idea-mint, queue-how-line, receipt-recon-scan-cap
failFormatP0Sms  L25671-25675  function  calls: failTrim  tests: failure-ledger
failDigestPlan  L25677-25687  function  calls: schedEtParts, recent, failTrim  tests: failure-ledger
failEnsureTabs  L25694-25699  function async  tabs: Failure_Events, Failures  calls: ensureTab
reportFailure  L25701-25716  function async  tabs: Failure_Events  calls: failBuildEvent, failEnsureTabs, sheetsRequest  tests: activity-log, appointment-shift, asset-recall, asset-seed-delivery (+49)
softSeenOnce  L25724-25729  function  tests: soft-failure-helpers
softItem  L25730-25734  function  tests: soft-failure-helpers
softReport  L25736-25739  function async  calls: reportFailure  tests: soft-failure-helpers
softFail  L25741-25746  function async  calls: softItem, softSeenOnce, softReport  tests: ar-paylink-failures, auth-session-pin-failure-reports, checklist-merge, contact-role-collision (+33)
softNote  L25748-25754  function  calls: softItem, softSeenOnce, softReport  tests: read-fallbacks-failure-reports, silent-failure-lint, soft-failure-helpers
softFlush  L25756-25761  function async  calls: softReport  tests: repeat-units, soft-failure-helpers
fetchTabSoft  L25765-25773  function async  calls: fetchTab, isMissingTabError, softFail  tests: money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring (+3)
parseJsonCell  L25776-25784  function  calls: softNote  tests: checklist-merge, combined-invoice, estimate-translation, fewer-sheets-reads (+24)
tryWrite  L25787-25794  function async  calls: softFail  tests: soft-failure-helpers
safeJson  L25797-25805  function async  calls: softFail  tests: activity-log, bug-class-tripwires, do-rows-read, portal-admin-view (+2)
sendFailure  L25809-25816  function  tests: send-failure-reports
failSetConfig  L25818-25821  function async  calls: setConfigKey  tests: insp-billing, overnight-heartbeat, quota-calm
failSmsOk  L25822-25822  function
failConditions  L25825-25844  function async  calls: schedReadConfigRows, schedParseState, schedCell, schedEffective, schedStatus, failInvariantConditions  tests: failure-ledger
failRollupRun  L25847-25927  function async  tabs: Failure_Events, Failures  calls: failEnsureTabs, sheetsRequest, configFromValues, col, failRowsToObjects, failConditions, failRollupPlan, failLegacyAlerted, appendedRowNumber, failSetConfig, sendSMS, failFormatP0Sms (+5)  tests: failure-ledger, scheduler
failOpenCacheClear  L25936-25936  function  tests: failures-open-cache
failLedgerAll  L25939-25947  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failRowsToObjects  tests: digest-soft-failure, failures-open-cache
failOpenList  L25948-25961  function async  calls: failLedgerAll, json, failSevRank, configFromValues, sheetsRequest  tests: failure-ledger, failures-open-cache
failUpdate  L25963-25984  function async  tabs: Failures  calls: json, sheetsRequest, failRowsToObjects, col, failOpenCacheClear  tests: broker-failure-update, failure-ledger, failures-open-cache, insp-reopen-block (+2)
failReportEndpoint  L25987-26011  function async  calls: schedTokenOk, schedCell, schedReadConfigRows, json, reportFailure  tests: failure-ledger
failInvariantItems  L26030-26045  function  calls: watchHealthPlan, failTrim  tests: failure-ledger
watchHealthPlan  L26048-26072  function  calls: failTrim, ago  tests: failure-ledger
watchHealthCollect  L26074-26100  function async  calls: get  tests: failure-ledger
watchScoutNewest  L26102-26110  function  tests: failure-ledger
failDuplicateIds  L26112-26116  function  tests: failure-ledger
failMessageQueueStats  L26118-26132  function  tests: failure-ledger
failInvariantsCollect  L26134-26176  function async  tabs: Message_Queue, Ops_Build_Queue  calls: sheetsRequest, col, failDuplicateIds, isMissingTabError, note, watchScoutNewest, watchHealthCollect, failMessageQueueStats
failInvariantConditions  L26178-26198  function async  calls: failInvariantsCollect, failInvariantItems, failTrim, failSetConfig  tests: failure-ledger, sms-cost-d16
failQueuePlan  L26200-26212  function  tests: failure-ledger
failQueueItem  L26213-26222  function  calls: failTrim  tests: failure-ledger, queue-how-line
failQueueRun  L26224-26246  function async  tabs: Ops_Build_Queue  calls: failQueuePlan, ensureTab, ensureColumns, col, buildScoutQueueRow, failQueueItem, addRow, sheetsRequest
failQueueReconcilePlan  L26254-26290  function  tests: failure-ledger
failQueueReconcileRun  L26293-26334  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, failQueueReconcilePlan, updateQueueRowOrThrow, col  tests: failure-ledger
adminFailQueueReconcile  L26337-26345  function async  tabs: Failures  calls: sheetsRequest, failRowsToObjects, failQueueReconcileRun, json
failStatusSummary  L26349-26354  function  calls: failTrim  tests: failure-ledger
failStatusForScheduler  L26356-26361  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failStatusSummary, failRowsToObjects  tests: failure-ledger, scheduler
cronSweep  L26381-26413  function async  calls: __meterCronEnv, __cronEnv, schedReadConfigRows, json, schedErrText, schedParseState, schedCell, setConfigKey, logTelemetry  tests: cron-read-throttle, delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep (+3)
schedTokenOk  L26456-26467  function  tests: failure-ledger, gemini-scout-import, scheduler
schedReadConfigRows  L26471-26475  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest  tests: failure-ledger, gemini-scout-import, overnight-heartbeat, qb-batch-and-reverse (+4)
schedFindRow  L26476-26476  function  tests: failure-ledger, qb-sync-sliced
schedCell  L26477-26477  function  calls: schedFindRow  tests: failure-ledger, gemini-scout-import, overnight-heartbeat, qb-batch-and-reverse (+1)
schedAuthCheck  L26479-26492  function async  calls: __cacheFresh, schedTokenOk, schedCell, schedReadConfigRows
schedParseState  L26494-26502  function  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler-store (+1)
schedWriteState  L26503-26510  function async  calls: schedFindRow, sheetsRequest
schedWriteVerified  L26512-26518  function async  calls: schedWriteState, schedReadConfigRows, schedParseState, schedCell
schedStoreCall  L26538-26553  function async
schedStoreReport  L26555-26563  function async  calls: reportFailure, schedErrText
schedStoreFault  L26564-26564  arrow  calls: schedStoreReport, schedErrText
schedStateNewer  L26566-26569  function  tests: scheduler-store
schedMergeJobs  L26571-26577  function
schedCombine  L26579-26579  function  calls: schedStateNewer, schedMergeJobs
schedOpen  L26581-26626  function async  calls: schedCell, schedParseState, schedStoreReport, schedStoreCall, schedStoreFault, schedTakeover, schedCombine, schedStateNewer
schedTakeover  L26628-26636  function async  calls: schedParseState, schedCell, schedReadConfigRows
schedSave  L26640-26695  function async  calls: schedStoreCall, schedParseState, schedWriteState, schedErrText, schedStoreReport, schedStoreFault, schedReadConfigRows, schedTakeover, schedWriteVerified
schedReload  L26697-26722  function async  calls: schedStoreCall, schedStoreFault, schedParseState, schedReadConfigRows, schedCell, schedCombine, schedStoreReport
schedEtParts  L26725-26732  function  tests: failure-ledger, idea-mint, overnight-heartbeat, qb-batch-and-reverse (+4)
schedAtMinutes  L26733-26733  function  tests: qb-batch-and-reverse
schedQuietParse  L26736-26743  function
schedQuietNow  L26745-26751  function  calls: schedQuietParse, schedEtParts
schedQuietMinutesSinceEnd  L26753-26757  function  calls: schedQuietParse, schedQuietNow, schedEtParts
schedRunIdeaMint  L26807-26811  function async  calls: schedStep, ideaMintRun  tests: idea-mint
schedJobDue  L26814-26840  function  calls: schedQuietNow, schedEtParts, schedAtMinutes  tests: scheduler
schedDueJobs  L26842-26855  function  calls: schedJobDue, schedKindOf  tests: scheduler
schedKindOf  L26856-26856  function
schedSeedFirstRun  L26862-26873  function  calls: schedEtParts, schedAtMinutes
schedStampFirstSeen  L26881-26896  function  tests: scheduler
schedGrace  L26898-26910  function  calls: schedOverdueLimitMin  tests: scheduler
schedHumanEvery  L26923-26923  function  tests: qb-batch-and-reverse
schedOverdueLimitMin  L26924-26924  function  calls: schedHumanEvery
schedApplyOverrides  L26926-26975  function  calls: schedQuietParse  tests: qb-batch-and-reverse, scheduler
schedEffective  L26977-26980  function  calls: schedApplyOverrides  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler
schedExpected  L26981-26986  function  tests: scheduler
schedStatus  L26988-27038  function  calls: schedEtParts, schedExpected, schedOverdueLimitMin, schedGrace, schedQuietNow, schedQuietMinutesSinceEnd, schedAtMinutes  tests: failure-ledger, overnight-heartbeat, scheduler
schedErrText  L27041-27041  function  tests: ai-bench, ai-house-facts, deploy-gate, deposit-paid-who-to-pay (+17)
schedUnwrap  L27043-27050  function async  calls: schedErrText  tests: deposit-paid-who-to-pay, hub-improvements-sweep, qb-sync-sliced, quota-calm
schedBadness  L27051-27072  function  tests: deposit-paid-who-to-pay, hub-improvements-sweep, quota-calm, scheduler
schedBodyIsQuotaBusy  L27076-27085  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
schedStep  L27088-27099  function async  calls: schedUnwrap, schedBadness, schedBodyIsQuotaBusy, sheetsQuotaBusyText, schedErrText  tests: demo-slots, deposit-paid-who-to-pay, door-watchdog, failure-alert-dead-man-switch (+12)
schedRunDoorWatchdog  L27100-27104  function async  calls: schedStep, doorWatchdogCron  tests: door-watchdog
schedRunSweepMessages  L27106-27114  function async  calls: schedStep, processQuietHoursQueue, processPendingNotifications, processVendorNudges
schedRunSweepWork  L27115-27125  function async  calls: schedStep, processRecurringWorkOrders, processEstimateReminders, processIntakeEmergencyRecheck, processDepositPaidSweep, logTelemetry, schedErrText  tests: deposit-paid-who-to-pay, estimate-sms, recurring-wo
schedRunSweepChecks  L27126-27137  function async  calls: schedStep, maybeRunDailySelftest, checkDeadManSwitch, tasksWatchStep, tasksDailyStep, demoSweep, failRollupRun  tests: demo-slots, failure-alert-dead-man-switch, failure-ledger
schedRunInspGuard  L27138-27145  function async  calls: schedStep, inspStrGuardTick, inspGuardFailure, schedErrText  tests: insp-booking
schedRunDailyDigest  L27146-27166  function async  calls: buildDigest, schedErrText, deliverDigest, digestSmsOk, logTelemetry  tests: digest-email
schedRunDailyReceipts  L27167-27180  function async  calls: aiCreditCheck, aiCreditSchedPaused, schedAiStep, receiptScan, receiptReconScan
schedRunDailyReceiptsPost  L27181-27211  function async  calls: schedStep, sendReceiptsToQBEmail, schedAiStep, backfillItemsSummary, purgeConfirmedDuplicateReceipts  tests: qb-batch-and-reverse
schedRunDailyTurnover  L27212-27219  function async  calls: schedStep, releaseTurnoverByDate, rosterFlipDueMoveOuts
qbSyncReadProgress  L27225-27230  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: qb-sync-sliced
qbSyncWriteProgress  L27231-27239  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: qb-sync-sliced
schedRunDailyQbSync  L27241-27278  function async  calls: schedEtParts, qbSyncReadProgress, qbSyncWriteProgress, schedErrText, qbSyncPayments, schedUnwrap, logTelemetry  tests: deposit-paid-who-to-pay, qb-sync-sliced
schedRunWeeklyReview  L27279-27286  function async  calls: schedStep, runWeeklyReview, w9WeeklyStep
schedRunArReport  L27287-27291  function async  calls: schedStep, runWeeklyArReport
schedRunHubImprovements  L27294-27302  function async  calls: schedStep, hubImpPull, opsQueueSync, hubImpReconcile  tests: hub-improvements-sweep
schedRunCouncilDrain  L27305-27310  function async  calls: councilDrainRun  tests: council-drain
councilFileEnd  L27335-27340  function  tests: council-drain
councilPlanFiles  L27343-27358  function  calls: councilFileEnd  tests: council-drain
councilParseDigest  L27361-27401  function  calls: section, col, clean  tests: council-drain
councilParseShortlist  L27403-27410  function  tests: council-drain
councilBuildItem  L27412-27435  function  tests: council-drain
councilDrainRun  L27437-27543  function async  tabs: Watch_Council_Log  calls: fail, reportFailure, ensureTab, sheetsRequest, get, councilPlanFiles, councilParseDigest, councilParseShortlist, councilBuildItem, opsQueueScoutSubmit  tests: council-drain, scheduler
smsDcHasLink  L27580-27580  function  tests: sms-delivery-check
smsDcBucket  L27581-27581  function
smsDcLast4  L27582-27582  function
smsDcClassify  L27585-27617  function  calls: smsDcBucket, smsDcHasLink, smsDcLast4  tests: sms-cost-d16, sms-delivery-check
smsDcEvaluate  L27620-27632  function  tests: sms-delivery-check
smsDcParseState  L27635-27643  function  tests: sms-delivery-check
smsDcNextState  L27645-27651  function  tests: sms-delivery-check
smsDcCanRetire  L27652-27652  function  tests: sms-delivery-check
smsDcCompose  L27655-27677  function  calls: _escHtml, row, smsDcCanRetire  tests: sms-delivery-check
smsDcFetchMessages  L27680-27699  function async  tests: sms-delivery-check
smsDeliveryCheckPass  L27702-27754  function async  calls: schedReadConfigRows, schedErrText, configFromValues, fail, smsDcParseState, schedEtParts, smsDcClassify, smsDcEvaluate, smsDcNextState, smsDcCompose  tests: sms-delivery-check
schedRunSmsDeliveryCheck  L27755-27755  function async  calls: smsDeliveryCheckPass  tests: sms-delivery-check
hbAgo  L27766-27770  function  tests: overnight-heartbeat
hbHomeEvaluate  L27773-27788  function  calls: hbAgo  tests: overnight-heartbeat
hbJobRows  L27791-27805  function  calls: hbAgo  tests: overnight-heartbeat
hbBuildReport  L27807-27826  function  calls: hbJobRows  tests: overnight-heartbeat
hbRender  L27828-27842  function  calls: esc  tests: overnight-heartbeat
hbFetchHome  L27843-27855  function async  calls: schedErrText  tests: overnight-heartbeat
hbOpenCounts  L27856-27862  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, schedErrText, failRowsToObjects  tests: overnight-heartbeat
schedRunOvernightHeartbeat  L27864-27901  function async  calls: schedErrText, schedReadConfigRows, configFromValues, schedParseState, schedCell, fail, aiCreditStateFromRows, schedStatus, schedEffective, hbHomeEvaluate, hbFetchHome, hbBuildReport (+3)  tests: overnight-heartbeat
heartbeatLatest  L27903-27911  function async  calls: schedReadConfigRows, json, schedErrText, schedCell  tests: overnight-heartbeat
twilioBalancePlan  L27922-27929  function  tests: sms-cost-d16
twilioBalanceSnapshotPass  L27930-27955  function async  tabs: Twilio_Balance_Log  calls: schedEtParts, schedErrText, configFromValues, schedReadConfigRows, fail, ensureTab, fetchTab, twilioBalancePlan, addRow  tests: sms-cost-d16
schedRunTwilioBalanceLog  L27956-27956  function async  calls: twilioBalanceSnapshotPass  tests: sms-cost-d16
schedPfTab  L28001-28004  function async  calls: fetchTab, isMissingTabError
schedAgeSummary  L28005-28016  function
schedPreflight  L28017-28082  function async  tabs: Estimates, Message_Queue, Notification_Queue, Scopes, Vendor_Requests, WO_Templates, Work_Orders  calls: schedErrText, fail, schedPfTab, schedAgeSummary, etHour, etDateString, estimatesAwaitingDecision, recurIsTrue, recurEtDateISO, recurLatestDue, recurTargets, recurTargetKey  tests: scheduler-store
schedRand  L28084-28084  function
schedCooldownPlan  L28088-28094  function  tests: scheduler
schedCooldownNext  L28097-28102  function  tests: scheduler
