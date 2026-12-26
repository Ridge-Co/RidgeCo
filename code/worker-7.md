# worker-7 - worker.js lines 24818-28063
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

releaseMessageQueue  L24818-24853  function async  tabs: Message_Queue, Owners, Properties, Tenants, Vendors  calls: json, ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, tenantForQueuedText, smsToggleOn, smsGateDecision, tenantMovedOut, smsPropertyGateFlags, updateMessageQueueRow, mqSendQueuedRow  tests: property-toggles, sms-cost-d16, welcome-send
processQuietHoursQueue  L24863-24927  function async  tabs: Message_Queue, Owners, Properties, Scopes, Tenants, Vendors  calls: ensureSmsInfra, fetchConfig, normalizePhone, fetchTab, mqStuckSending, reportFailure, proposalSeenByOwner, updateMessageQueueRow, proposalStampSms, logTelemetry, isQuietHoursNow, nextQuietHoursEnd (+6)  tests: delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep, property-toggles (+4)
alertDebounceOk  L24963-24966  function  tests: deposit-paid-who-to-pay, failure-alert-dead-man-switch, send-failure-reports
isDeadManSwitchTripped  L24970-24973  function  tests: failure-alert-dead-man-switch, send-failure-reports
alertAdminOnFailure  L24975-24991  function async  calls: fetchConfig, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey  tests: append-id-race, door-watchdog, failure-alert-dead-man-switch, mq-save-and-cron-storm (+3)
callWithFailureAlert  L24996-25006  function async  calls: logTelemetry, alertAdminOnFailure, softFail  tests: failure-alert-dead-man-switch, tenant-submit-request
checkDeadManSwitch  L25011-25036  function async  calls: fetchConfig, readTelemetryRows, isDeadManSwitchTripped, alertDebounceOk, sendFailure, sendSMS, softFail, setConfigKey, logTelemetry  tests: failure-alert-dead-man-switch, scheduler, send-failure-reports
failSevRank  L25087-25087  function  tests: deposit-paid-who-to-pay, digest-email, digest-soft-failure, failure-ledger (+4)
failNormalizeMessage  L25088-25091  function  tests: failure-ledger
failFingerprint  L25092-25092  function  calls: failNormalizeMessage  tests: failure-ledger
failSeverity  L25094-25102  function  tests: deposit-paid-who-to-pay, failure-ledger, failure-severity-date-missing, insp-billing (+4)
failTableSeverity  L25104-25108  function  tests: needs-attention-oct22
failBuildEvent  L25110-25120  function  calls: failSeverity  tests: failure-ledger
failRowsToObjects  L25121-25125  function  tests: digest-soft-failure, failures-open-cache, idea-mint, overnight-heartbeat
failLegacyAlerted  L25126-25134  function  tests: failure-ledger
failRollupPlan  L25138-25219  function  calls: failFingerprint, failSevRank, failTableSeverity, failSeverity  tests: failure-ledger, needs-attention-oct22
failTrim  L25220-25220  function  tests: idea-mint, queue-how-line, receipt-recon-scan-cap
failFormatP0Sms  L25221-25225  function  calls: failTrim  tests: failure-ledger
failDigestPlan  L25227-25237  function  calls: schedEtParts, recent, failTrim  tests: failure-ledger
failEnsureTabs  L25244-25249  function async  tabs: Failure_Events, Failures  calls: ensureTab
reportFailure  L25251-25266  function async  tabs: Failure_Events  calls: failBuildEvent, failEnsureTabs, sheetsRequest  tests: activity-log, appointment-shift, asset-recall, asset-seed-delivery (+47)
softSeenOnce  L25274-25279  function  tests: soft-failure-helpers
softItem  L25280-25284  function  tests: soft-failure-helpers
softReport  L25286-25289  function async  calls: reportFailure  tests: soft-failure-helpers
softFail  L25291-25296  function async  calls: softItem, softSeenOnce, softReport  tests: ar-paylink-failures, auth-session-pin-failure-reports, checklist-merge, contact-role-collision (+29)
softNote  L25298-25304  function  calls: softItem, softSeenOnce, softReport  tests: read-fallbacks-failure-reports, silent-failure-lint, soft-failure-helpers
softFlush  L25306-25311  function async  calls: softReport  tests: repeat-units, soft-failure-helpers
fetchTabSoft  L25315-25323  function async  calls: fetchTab, isMissingTabError, softFail  tests: money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring (+3)
parseJsonCell  L25326-25334  function  calls: softNote  tests: checklist-merge, combined-invoice, estimate-translation, fewer-sheets-reads (+24)
tryWrite  L25337-25344  function async  calls: softFail  tests: soft-failure-helpers
safeJson  L25347-25355  function async  calls: softFail  tests: activity-log, bug-class-tripwires, portal-admin-view, soft-failure-helpers (+1)
sendFailure  L25359-25366  function  tests: send-failure-reports
failSetConfig  L25368-25371  function async  calls: setConfigKey  tests: insp-billing, overnight-heartbeat, quota-calm
failSmsOk  L25372-25372  function
failConditions  L25375-25394  function async  calls: schedReadConfigRows, schedParseState, schedCell, schedEffective, schedStatus, failInvariantConditions  tests: failure-ledger
failRollupRun  L25397-25477  function async  tabs: Failure_Events, Failures  calls: failEnsureTabs, sheetsRequest, configFromValues, col, failRowsToObjects, failConditions, failRollupPlan, failLegacyAlerted, appendedRowNumber, failSetConfig, sendSMS, failFormatP0Sms (+5)  tests: failure-ledger, scheduler
failOpenCacheClear  L25486-25486  function  tests: failures-open-cache
failLedgerAll  L25489-25497  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failRowsToObjects  tests: digest-soft-failure, failures-open-cache
failOpenList  L25498-25511  function async  calls: failLedgerAll, json, failSevRank, configFromValues, sheetsRequest  tests: failure-ledger, failures-open-cache
failUpdate  L25513-25534  function async  tabs: Failures  calls: json, sheetsRequest, failRowsToObjects, col, failOpenCacheClear  tests: broker-failure-update, failure-ledger, failures-open-cache, insp-reopen-block (+2)
failReportEndpoint  L25537-25561  function async  calls: schedTokenOk, schedCell, schedReadConfigRows, json, reportFailure  tests: failure-ledger
failInvariantItems  L25580-25595  function  calls: watchHealthPlan, failTrim  tests: failure-ledger
watchHealthPlan  L25598-25622  function  calls: failTrim, ago  tests: failure-ledger
watchHealthCollect  L25624-25650  function async  calls: get  tests: failure-ledger
watchScoutNewest  L25652-25660  function  tests: failure-ledger
failDuplicateIds  L25662-25666  function  tests: failure-ledger
failMessageQueueStats  L25668-25682  function  tests: failure-ledger
failInvariantsCollect  L25684-25726  function async  tabs: Message_Queue, Ops_Build_Queue  calls: sheetsRequest, col, failDuplicateIds, isMissingTabError, note, watchScoutNewest, watchHealthCollect, failMessageQueueStats
failInvariantConditions  L25728-25748  function async  calls: failInvariantsCollect, failInvariantItems, failTrim, failSetConfig  tests: failure-ledger, sms-cost-d16
failQueuePlan  L25750-25762  function  tests: failure-ledger
failQueueItem  L25763-25772  function  calls: failTrim  tests: failure-ledger, queue-how-line
failQueueRun  L25774-25796  function async  tabs: Ops_Build_Queue  calls: failQueuePlan, ensureTab, ensureColumns, col, buildScoutQueueRow, failQueueItem, addRow, sheetsRequest
failQueueReconcilePlan  L25804-25840  function  tests: failure-ledger
failQueueReconcileRun  L25843-25884  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, failQueueReconcilePlan, updateQueueRowOrThrow, col  tests: failure-ledger
adminFailQueueReconcile  L25887-25895  function async  tabs: Failures  calls: sheetsRequest, failRowsToObjects, failQueueReconcileRun, json
failStatusSummary  L25899-25904  function  calls: failTrim  tests: failure-ledger
failStatusForScheduler  L25906-25911  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, failStatusSummary, failRowsToObjects  tests: failure-ledger, scheduler
cronSweep  L25931-25963  function async  calls: __meterCronEnv, __cronEnv, schedReadConfigRows, json, schedErrText, schedParseState, schedCell, setConfigKey, logTelemetry  tests: cron-read-throttle, delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep (+3)
schedTokenOk  L26006-26017  function  tests: failure-ledger, gemini-scout-import, scheduler
schedReadConfigRows  L26021-26025  function async  tabs: Config  calls: invalidateTabCache, sheetsRequest  tests: failure-ledger, gemini-scout-import, overnight-heartbeat, qb-batch-and-reverse (+4)
schedFindRow  L26026-26026  function  tests: failure-ledger, qb-sync-sliced
schedCell  L26027-26027  function  calls: schedFindRow  tests: failure-ledger, gemini-scout-import, overnight-heartbeat, qb-batch-and-reverse (+1)
schedAuthCheck  L26029-26034  function async  calls: schedTokenOk, schedCell, schedReadConfigRows
schedParseState  L26036-26044  function  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler
schedWriteState  L26045-26052  function async  calls: schedFindRow, sheetsRequest
schedWriteVerified  L26054-26060  function async  calls: schedWriteState, schedReadConfigRows, schedParseState, schedCell
schedEtParts  L26063-26070  function  tests: failure-ledger, idea-mint, overnight-heartbeat, qb-batch-and-reverse (+4)
schedAtMinutes  L26071-26071  function  tests: qb-batch-and-reverse
schedQuietParse  L26074-26081  function
schedQuietNow  L26083-26089  function  calls: schedQuietParse, schedEtParts
schedQuietMinutesSinceEnd  L26091-26095  function  calls: schedQuietParse, schedQuietNow, schedEtParts
schedRunIdeaMint  L26145-26149  function async  calls: schedStep, ideaMintRun  tests: idea-mint
schedJobDue  L26152-26178  function  calls: schedQuietNow, schedEtParts, schedAtMinutes  tests: scheduler
schedDueJobs  L26180-26193  function  calls: schedJobDue, schedKindOf  tests: scheduler
schedKindOf  L26194-26194  function
schedSeedFirstRun  L26200-26211  function  calls: schedEtParts, schedAtMinutes
schedStampFirstSeen  L26219-26234  function  tests: scheduler
schedGrace  L26236-26248  function  calls: schedOverdueLimitMin  tests: scheduler
schedHumanEvery  L26261-26261  function  tests: qb-batch-and-reverse
schedOverdueLimitMin  L26262-26262  function  calls: schedHumanEvery
schedApplyOverrides  L26264-26313  function  calls: schedQuietParse  tests: qb-batch-and-reverse, scheduler
schedEffective  L26315-26318  function  calls: schedApplyOverrides  tests: failure-ledger, overnight-heartbeat, qb-batch-and-reverse, scheduler
schedExpected  L26319-26324  function  tests: scheduler
schedStatus  L26326-26376  function  calls: schedEtParts, schedExpected, schedOverdueLimitMin, schedGrace, schedQuietNow, schedQuietMinutesSinceEnd, schedAtMinutes  tests: failure-ledger, overnight-heartbeat, scheduler
schedErrText  L26379-26379  function  tests: ai-bench, ai-house-facts, deploy-gate, deposit-paid-who-to-pay (+17)
schedUnwrap  L26381-26388  function async  calls: schedErrText  tests: deposit-paid-who-to-pay, hub-improvements-sweep, qb-sync-sliced, quota-calm
schedBadness  L26389-26410  function  tests: deposit-paid-who-to-pay, hub-improvements-sweep, quota-calm, scheduler
schedBodyIsQuotaBusy  L26414-26423  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
schedStep  L26426-26437  function async  calls: schedUnwrap, schedBadness, schedBodyIsQuotaBusy, sheetsQuotaBusyText, schedErrText  tests: demo-slots, deposit-paid-who-to-pay, door-watchdog, failure-alert-dead-man-switch (+12)
schedRunDoorWatchdog  L26438-26442  function async  calls: schedStep, doorWatchdogCron  tests: door-watchdog
schedRunSweepMessages  L26444-26452  function async  calls: schedStep, processQuietHoursQueue, processPendingNotifications, processVendorNudges
schedRunSweepWork  L26453-26463  function async  calls: schedStep, processRecurringWorkOrders, processEstimateReminders, processIntakeEmergencyRecheck, processDepositPaidSweep, logTelemetry, schedErrText  tests: deposit-paid-who-to-pay, estimate-sms, recurring-wo
schedRunSweepChecks  L26464-26475  function async  calls: schedStep, maybeRunDailySelftest, checkDeadManSwitch, tasksWatchStep, tasksDailyStep, demoSweep, failRollupRun  tests: demo-slots, failure-alert-dead-man-switch, failure-ledger
schedRunInspGuard  L26476-26483  function async  calls: schedStep, inspStrGuardTick, inspGuardFailure, schedErrText  tests: insp-booking
schedRunDailyDigest  L26484-26504  function async  calls: buildDigest, schedErrText, deliverDigest, digestSmsOk, logTelemetry  tests: digest-email
schedRunDailyReceipts  L26505-26518  function async  calls: aiCreditCheck, aiCreditSchedPaused, schedAiStep, receiptScan, receiptReconScan
schedRunDailyReceiptsPost  L26519-26549  function async  calls: schedStep, sendReceiptsToQBEmail, schedAiStep, backfillItemsSummary, purgeConfirmedDuplicateReceipts  tests: qb-batch-and-reverse
schedRunDailyTurnover  L26550-26557  function async  calls: schedStep, releaseTurnoverByDate, rosterFlipDueMoveOuts
qbSyncReadProgress  L26563-26568  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: qb-sync-sliced
qbSyncWriteProgress  L26569-26577  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: qb-sync-sliced
schedRunDailyQbSync  L26579-26616  function async  calls: schedEtParts, qbSyncReadProgress, qbSyncWriteProgress, schedErrText, qbSyncPayments, schedUnwrap, logTelemetry  tests: deposit-paid-who-to-pay, qb-sync-sliced
schedRunWeeklyReview  L26617-26624  function async  calls: schedStep, runWeeklyReview, w9WeeklyStep
schedRunArReport  L26625-26629  function async  calls: schedStep, runWeeklyArReport
schedRunHubImprovements  L26632-26640  function async  calls: schedStep, hubImpPull, opsQueueSync, hubImpReconcile  tests: hub-improvements-sweep
schedRunCouncilDrain  L26643-26648  function async  calls: councilDrainRun  tests: council-drain
councilFileEnd  L26673-26678  function  tests: council-drain
councilPlanFiles  L26681-26696  function  calls: councilFileEnd  tests: council-drain
councilParseDigest  L26699-26739  function  calls: section, col, clean  tests: council-drain
councilParseShortlist  L26741-26748  function  tests: council-drain
councilBuildItem  L26750-26773  function  tests: council-drain
councilDrainRun  L26775-26881  function async  tabs: Watch_Council_Log  calls: fail, reportFailure, ensureTab, sheetsRequest, get, councilPlanFiles, councilParseDigest, councilParseShortlist, councilBuildItem, opsQueueScoutSubmit  tests: council-drain, scheduler
smsDcHasLink  L26918-26918  function  tests: sms-delivery-check
smsDcBucket  L26919-26919  function
smsDcLast4  L26920-26920  function
smsDcClassify  L26923-26955  function  calls: smsDcBucket, smsDcHasLink, smsDcLast4  tests: sms-cost-d16, sms-delivery-check
smsDcEvaluate  L26958-26970  function  tests: sms-delivery-check
smsDcParseState  L26973-26981  function  tests: sms-delivery-check
smsDcNextState  L26983-26989  function  tests: sms-delivery-check
smsDcCanRetire  L26990-26990  function  tests: sms-delivery-check
smsDcCompose  L26993-27015  function  calls: _escHtml, row, smsDcCanRetire  tests: sms-delivery-check
smsDcFetchMessages  L27018-27037  function async  tests: sms-delivery-check
smsDeliveryCheckPass  L27040-27092  function async  calls: schedReadConfigRows, schedErrText, configFromValues, fail, smsDcParseState, schedEtParts, smsDcClassify, smsDcEvaluate, smsDcNextState, smsDcCompose  tests: sms-delivery-check
schedRunSmsDeliveryCheck  L27093-27093  function async  calls: smsDeliveryCheckPass  tests: sms-delivery-check
hbAgo  L27104-27108  function  tests: overnight-heartbeat
hbHomeEvaluate  L27111-27126  function  calls: hbAgo  tests: overnight-heartbeat
hbJobRows  L27129-27143  function  calls: hbAgo  tests: overnight-heartbeat
hbBuildReport  L27145-27164  function  calls: hbJobRows  tests: overnight-heartbeat
hbRender  L27166-27180  function  calls: esc  tests: overnight-heartbeat
hbFetchHome  L27181-27193  function async  calls: schedErrText  tests: overnight-heartbeat
hbOpenCounts  L27194-27200  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, schedErrText, failRowsToObjects  tests: overnight-heartbeat
schedRunOvernightHeartbeat  L27202-27239  function async  calls: schedErrText, schedReadConfigRows, configFromValues, schedParseState, schedCell, fail, aiCreditStateFromRows, schedStatus, schedEffective, hbHomeEvaluate, hbFetchHome, hbBuildReport (+3)  tests: overnight-heartbeat
heartbeatLatest  L27241-27249  function async  calls: schedReadConfigRows, json, schedErrText, schedCell  tests: overnight-heartbeat
twilioBalancePlan  L27260-27267  function  tests: sms-cost-d16
twilioBalanceSnapshotPass  L27268-27293  function async  tabs: Twilio_Balance_Log  calls: schedEtParts, schedErrText, configFromValues, schedReadConfigRows, fail, ensureTab, fetchTab, twilioBalancePlan, addRow  tests: sms-cost-d16
schedRunTwilioBalanceLog  L27294-27294  function async  calls: twilioBalanceSnapshotPass  tests: sms-cost-d16
schedPfTab  L27339-27342  function async  calls: fetchTab, isMissingTabError
schedAgeSummary  L27343-27354  function
schedPreflight  L27355-27420  function async  tabs: Estimates, Message_Queue, Notification_Queue, Scopes, Vendor_Requests, WO_Templates, Work_Orders  calls: schedErrText, fail, schedPfTab, schedAgeSummary, etHour, etDateString, estimatesAwaitingDecision, recurIsTrue, recurEtDateISO, recurLatestDue, recurTargets, recurTargetKey
schedRand  L27422-27422  function
schedCooldownPlan  L27426-27432  function  tests: scheduler
schedCooldownNext  L27435-27440  function  tests: scheduler
schedRunNext  L27441-27672  function async  calls: logTelemetry, schedErrText, schedReadConfigRows, schedParseState, schedCell, schedApplyOverrides, schedSeedFirstRun, schedStampFirstSeen, aiCreditPausedAtFromRows, schedDueJobs, schedCooldownPlan, schedStatus (+10)  tests: scheduler
schedRunHandler  L27674-27679  function async  calls: schedRunNext, json  tests: scheduler
schedStatusHandler  L27680-27694  function async  calls: schedReadConfigRows, schedParseState, schedCell, json, schedErrText, schedEffective, aiCreditStateFromRows, schedStatus, aiCreditSchedPaused, failStatusForScheduler  tests: failure-ledger, scheduler
schedHealthSummary  L27696-27705  function async  calls: schedReadConfigRows, schedParseState, schedCell, aiCreditStateFromRows, schedStatus, schedEffective, schedErrText  tests: scheduler
schedUnexpectedCloudflareCron  L27708-27722  function async  calls: schedCell, schedReadConfigRows, schedErrText, logTelemetry, alertAdminOnFailure, setConfigKey  tests: scheduler
recurParseISO  L27744-27751  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurDayNum  L27752-27752  function  calls: recurParseISO  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurISOFromDayNum  L27753-27753  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurAddDays  L27754-27754  function  calls: recurISOFromDayNum, recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurWeekday  L27755-27755  function  calls: recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurDaysInMonth  L27756-27756  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurInSeason  L27757-27762  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurInt  L27763-27763  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurIsOccurrence  L27766-27795  function  calls: recurParseISO, recurDayNum, recurInSeason, recurInt, recurWeekday, recurDaysInMonth  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurLatestDue  L27797-27805  function  calls: recurInt, recurAddDays, recurIsOccurrence  tests: recurring-wo, scheduler, seasonal-pm-pack
recurNextOccurrences  L27807-27811  function  calls: recurIsOccurrence, recurAddDays  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurTargets  L27813-27819  function  calls: parseJsonCell  tests: recurring-wo, scheduler, workdone-config-failure-reports
recurTargetKey  L27820-27820  function  tests: recurring-wo, scheduler
recurWOIsOpen  L27821-27821  function  tests: recurring-wo, scheduler
recurEtDateISO  L27822-27822  function  tests: pm-plans, scheduler
recurIsTrue  L27823-27823  function  tests: pm-plans, recurring-wo, scheduler, seasonal-pm-pack
recurSanitizeTemplateFields  L27827-27844  function  calls: recurInt, recurParseISO, recurIsTrue, maxPriceNum  tests: recurring-wo, seasonal-pm-pack, wo-max-price
recurEnsureCols  L27847-27852  function async  tabs: WO_Templates, Work_Orders  calls: ensureColumns  tests: seasonal-pm-pack
recurPostWO  L27856-27884  function async  calls: recurEnsureCols, recurIsTrue, createWorkOrder, assignVendor  tests: recurring-wo, wo-max-price
processRecurringWorkOrders  L27886-27924  function async  tabs: WO_Templates, Work_Orders  calls: etHour, fetchTab, isMissingTabError, recurIsTrue, recurEnsureCols, recurEtDateISO, recurLatestDue, parseJsonCell, recurTargets, recurTargetKey, recurPostWO, updateRow  tests: json-cells-safe-failure-reports, recurring-wo, scheduler
recurPostNow  L27931-27962  function async  tabs: WO_Templates, Work_Orders  calls: json, recurEnsureCols, fetchTab, recurTargets, recurWOIsOpen, recurTargetKey, recurPostWO, updateRow
recurCopyTemplate  L27967-27978  function async  tabs: WO_Templates  calls: recurEnsureCols, fetchTab, json, addRow
recurPackKey  L27997-27997  function  tests: seasonal-pm-pack
recurPackRow  L27998-28001  function  calls: recurSanitizeTemplateFields  tests: seasonal-pm-pack
recurSeedSeasonalPack  L28004-28041  function async  tabs: WO_Templates  calls: fetchTab, schedErrText, logTelemetry, json, recurPackKey, recurEnsureCols, addRow, recurPackRow  tests: seasonal-pm-pack
recurLinkTemplate  L28045-28055  function async  tabs: WO_Templates  calls: json, recurEnsureCols, fetchTab, recurTargets, recurTargetKey, updateRow
recurPreview  L28059-28063  function async  calls: recurSanitizeTemplateFields, recurEtDateISO, json, recurNextOccurrences
