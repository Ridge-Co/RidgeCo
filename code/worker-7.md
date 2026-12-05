# worker-7 - worker.js lines 24649-28091
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

schedRunDailyDigest  L24649-24669  function async  calls: buildDigest, schedErrText, deliverDigest, digestSmsOk, logTelemetry  tests: digest-email
schedRunDailyReceipts  L24670-24683  function async  calls: aiCreditCheck, aiCreditSchedPaused, schedAiStep, receiptScan, receiptReconScan
schedRunDailyReceiptsPost  L24684-24714  function async  calls: schedStep, sendReceiptsToQBEmail, schedAiStep, backfillItemsSummary, purgeConfirmedDuplicateReceipts  tests: qb-batch-and-reverse
schedRunDailyTurnover  L24715-24722  function async  calls: schedStep, releaseTurnoverByDate, rosterFlipDueMoveOuts
qbSyncReadProgress  L24728-24733  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: qb-sync-sliced
qbSyncWriteProgress  L24734-24742  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: qb-sync-sliced
schedRunDailyQbSync  L24744-24781  function async  calls: schedEtParts, qbSyncReadProgress, qbSyncWriteProgress, schedErrText, qbSyncPayments, schedUnwrap, logTelemetry  tests: deposit-paid-who-to-pay, qb-sync-sliced
schedRunWeeklyReview  L24782-24789  function async  calls: schedStep, runWeeklyReview, w9WeeklyStep
schedRunArReport  L24790-24794  function async  calls: schedStep, runWeeklyArReport
schedRunHubImprovements  L24797-24805  function async  calls: schedStep, hubImpPull, opsQueueSync, hubImpReconcile  tests: hub-improvements-sweep
smsDcHasLink  L24843-24843  function  tests: sms-delivery-check
smsDcBucket  L24844-24844  function
smsDcLast4  L24845-24845  function
smsDcClassify  L24848-24880  function  calls: smsDcBucket, smsDcHasLink, smsDcLast4  tests: sms-cost-d16, sms-delivery-check
smsDcEvaluate  L24883-24895  function  tests: sms-delivery-check
smsDcParseState  L24898-24906  function  tests: sms-delivery-check
smsDcNextState  L24908-24914  function  tests: sms-delivery-check
smsDcCanRetire  L24915-24915  function  tests: sms-delivery-check
smsDcCompose  L24918-24940  function  calls: _escHtml, row, smsDcCanRetire  tests: sms-delivery-check
smsDcFetchMessages  L24943-24962  function async  tests: sms-delivery-check
smsDeliveryCheckPass  L24965-25017  function async  calls: schedReadConfigRows, schedErrText, configFromValues, fail, smsDcParseState, schedEtParts, smsDcClassify, smsDcEvaluate, smsDcNextState, smsDcCompose  tests: sms-delivery-check
schedRunSmsDeliveryCheck  L25018-25018  function async  calls: smsDeliveryCheckPass  tests: sms-delivery-check
hbAgo  L25029-25033  function  tests: overnight-heartbeat
hbHomeEvaluate  L25036-25051  function  calls: hbAgo  tests: overnight-heartbeat
hbJobRows  L25054-25068  function  calls: hbAgo  tests: overnight-heartbeat
hbBuildReport  L25070-25089  function  calls: hbJobRows  tests: overnight-heartbeat
hbRender  L25091-25105  function  calls: esc  tests: overnight-heartbeat
hbFetchHome  L25106-25118  function async  calls: schedErrText  tests: overnight-heartbeat
hbOpenCounts  L25119-25125  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, schedErrText, failRowsToObjects  tests: overnight-heartbeat
schedRunOvernightHeartbeat  L25127-25164  function async  calls: schedErrText, schedReadConfigRows, configFromValues, schedParseState, schedCell, fail, aiCreditStateFromRows, schedStatus, schedEffective, hbHomeEvaluate, hbFetchHome, hbBuildReport (+3)  tests: overnight-heartbeat
heartbeatLatest  L25166-25174  function async  calls: schedReadConfigRows, json, schedErrText, schedCell  tests: overnight-heartbeat
twilioBalancePlan  L25185-25192  function  tests: sms-cost-d16
twilioBalanceSnapshotPass  L25193-25218  function async  tabs: Twilio_Balance_Log  calls: schedEtParts, schedErrText, configFromValues, schedReadConfigRows, fail, ensureTab, fetchTab, twilioBalancePlan, addRow  tests: sms-cost-d16
schedRunTwilioBalanceLog  L25219-25219  function async  calls: twilioBalanceSnapshotPass  tests: sms-cost-d16
schedPfTab  L25255-25258  function async  calls: fetchTab, isMissingTabError
schedAgeSummary  L25259-25270  function
schedPreflight  L25271-25336  function async  tabs: Estimates, Message_Queue, Notification_Queue, Scopes, Vendor_Requests, WO_Templates, Work_Orders  calls: schedErrText, fail, schedPfTab, schedAgeSummary, etHour, etDateString, estimatesAwaitingDecision, recurIsTrue, recurEtDateISO, recurLatestDue, recurTargets, recurTargetKey
schedRand  L25338-25338  function
schedCooldownPlan  L25342-25348  function  tests: scheduler
schedCooldownNext  L25351-25356  function  tests: scheduler
schedRunNext  L25357-25588  function async  calls: logTelemetry, schedErrText, schedReadConfigRows, schedParseState, schedCell, schedApplyOverrides, schedSeedFirstRun, schedStampFirstSeen, aiCreditPausedAtFromRows, schedDueJobs, schedCooldownPlan, schedStatus (+10)  tests: scheduler
schedRunHandler  L25590-25595  function async  calls: schedRunNext, json  tests: scheduler
schedStatusHandler  L25596-25610  function async  calls: schedReadConfigRows, schedParseState, schedCell, json, schedErrText, schedEffective, aiCreditStateFromRows, schedStatus, aiCreditSchedPaused, failStatusForScheduler  tests: failure-ledger, scheduler
schedHealthSummary  L25612-25621  function async  calls: schedReadConfigRows, schedParseState, schedCell, aiCreditStateFromRows, schedStatus, schedEffective, schedErrText  tests: scheduler
schedUnexpectedCloudflareCron  L25624-25638  function async  calls: schedCell, schedReadConfigRows, schedErrText, logTelemetry, alertAdminOnFailure, setConfigKey  tests: scheduler
recurParseISO  L25660-25667  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurDayNum  L25668-25668  function  calls: recurParseISO  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurISOFromDayNum  L25669-25669  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurAddDays  L25670-25670  function  calls: recurISOFromDayNum, recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurWeekday  L25671-25671  function  calls: recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurDaysInMonth  L25672-25672  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurInSeason  L25673-25678  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurInt  L25679-25679  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurIsOccurrence  L25682-25711  function  calls: recurParseISO, recurDayNum, recurInSeason, recurInt, recurWeekday, recurDaysInMonth  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurLatestDue  L25713-25721  function  calls: recurInt, recurAddDays, recurIsOccurrence  tests: recurring-wo, scheduler, seasonal-pm-pack
recurNextOccurrences  L25723-25727  function  calls: recurIsOccurrence, recurAddDays  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurTargets  L25729-25735  function  calls: parseJsonCell  tests: recurring-wo, scheduler, workdone-config-failure-reports
recurTargetKey  L25736-25736  function  tests: recurring-wo, scheduler
recurWOIsOpen  L25737-25737  function  tests: recurring-wo, scheduler
recurEtDateISO  L25738-25738  function  tests: pm-plans, scheduler
recurIsTrue  L25739-25739  function  tests: pm-plans, recurring-wo, scheduler, seasonal-pm-pack
recurSanitizeTemplateFields  L25743-25760  function  calls: recurInt, recurParseISO, recurIsTrue, maxPriceNum  tests: recurring-wo, seasonal-pm-pack, wo-max-price
recurEnsureCols  L25763-25768  function async  tabs: WO_Templates, Work_Orders  calls: ensureColumns  tests: seasonal-pm-pack
recurPostWO  L25772-25800  function async  calls: recurEnsureCols, recurIsTrue, createWorkOrder, assignVendor  tests: recurring-wo, wo-max-price
processRecurringWorkOrders  L25802-25840  function async  tabs: WO_Templates, Work_Orders  calls: etHour, fetchTab, isMissingTabError, recurIsTrue, recurEnsureCols, recurEtDateISO, recurLatestDue, parseJsonCell, recurTargets, recurTargetKey, recurPostWO, updateRow  tests: json-cells-safe-failure-reports, recurring-wo, scheduler
recurPostNow  L25847-25878  function async  tabs: WO_Templates, Work_Orders  calls: json, recurEnsureCols, fetchTab, recurTargets, recurWOIsOpen, recurTargetKey, recurPostWO, updateRow
recurCopyTemplate  L25883-25894  function async  tabs: WO_Templates  calls: recurEnsureCols, fetchTab, json, addRow
recurPackKey  L25913-25913  function  tests: seasonal-pm-pack
recurPackRow  L25914-25917  function  calls: recurSanitizeTemplateFields  tests: seasonal-pm-pack
recurSeedSeasonalPack  L25920-25957  function async  tabs: WO_Templates  calls: fetchTab, schedErrText, logTelemetry, json, recurPackKey, recurEnsureCols, addRow, recurPackRow  tests: seasonal-pm-pack
recurLinkTemplate  L25961-25971  function async  tabs: WO_Templates  calls: json, recurEnsureCols, fetchTab, recurTargets, recurTargetKey, updateRow
recurPreview  L25975-25979  function async  calls: recurSanitizeTemplateFields, recurEtDateISO, json, recurNextOccurrences
pmParseIds  L26002-26010  function  tests: pm-plans
pmTargetsAfter  L26012-26018  function  tests: pm-plans
pmFindDuplicate  L26020-26023  function  tests: pm-plans
pmPreviewVisits  L26025-26033  function  calls: recurDayNum, recurNextOccurrences, recurIsTrue  tests: pm-plans
pmSanitizePlan  L26035-26052  function  calls: pmParseIds, recurIsTrue  tests: pm-plans
pmLogLine  L26053-26053  function  calls: recurEtDateISO  tests: pm-plans
pmAppendLog  L26054-26054  function  tests: pm-plans
pmEnsureTabs  L26057-26065  function async  tabs: PM_Enrollments, PM_Plans  calls: ensureTab, ensureColumns, recurEnsureCols  tests: pm-plans
pmReadTab  L26067-26070  function async  calls: pmEnsureTabs, fetchTab, pmFail
pmFail  L26071-26074  function async  calls: logTelemetry  tests: pm-plans
pmListPlans  L26077-26080  function async  tabs: PM_Plans  calls: pmReadTab, json
pmListEnrollments  L26082-26096  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, recurEtDateISO, pmParseIds, pmPreviewVisits
pmSavePlan  L26100-26126  function async  tabs: PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmSanitizePlan, addRow, invalidateTabCache, updateRowVerified, logTelemetry
pmSeasonalPack  L26129-26151  function async  tabs: WO_Templates  calls: pmEnsureTabs, pmFail, json, fetchTab, recurEtDateISO, recurSanitizeTemplateFields, addRow, invalidateTabCache  tests: pm-plans
pmEnrollContext  L26153-26165  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmParseIds
pmEnrollPreview  L26168-26173  function async  calls: pmEnrollContext, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, json
pmEnroll  L26178-26200  function async  tabs: PM_Enrollments  calls: pmEnrollContext, json, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, recurParseISO, pmLogLine, addRow, invalidateTabCache, fetchTab, pmFail, pmApplyTargets (+1)  tests: pm-plans
pmApplyTargets  L26203-26216  function async  tabs: WO_Templates  calls: invalidateTabCache, fetchTab, pmTargetsAfter, recurTargets, updateRowVerified, pmFail  tests: pm-plans
pmHalfState  L26217-26222  function async  tabs: PM_Enrollments  calls: updateRowVerified, pmFail, json  tests: pm-plans
pmSetStatus  L26225-26245  function async  tabs: PM_Enrollments  calls: json, pmReadTab, pmEnrollContext, pmApplyTargets, pmHalfState, updateRowVerified, recurEtDateISO, pmAppendLog, pmLogLine, pmFail
listWOSnippets  L26247-26249  function async  tabs: WO_Snippets  calls: json, fetchTab  tests: pm-plans
translateMessageQueue  L26262-26288  function async  tabs: Message_Queue  calls: json, ensureSmsInfra, fetchTab, translateText, logTelemetry  tests: scope-addons
skipMessageQueue  L26289-26300  function async  calls: json, updateMessageQueueRow  tests: append-id-race
tenantManualUpdate  L26307-26332  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, fetchTabs, findWO, tenantsForDispatch, isBackgroundWO, smsGatedSend, logWOAudit  tests: delivery-relay
sendCustomMessage  L26344-26394  function async  calls: json, fetchTabs, findWO, smsGatedSend, logSMS, softFail
logSMS  L26399-26401  function async  calls: smsLogRecord  tests: sms-cost-d16, wo-duplicate
etTodayISO  L26409-26409  function  tests: digest-soft-failure, owner-summary, property-toggles, repeat-units (+1)
etStamp  L26410-26410  function  tests: digest-soft-failure, repeat-units
nyOffsetMinutes  L26418-26426  function  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fix-check (+12)
etHour  L26427-26431  function  tests: delivery-email-intake, delivery-job-po-prep, estimate-sms, fix-check (+14)
isQuietHoursNow  L26434-26438  function  calls: etHour  tests: fix-check, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+7)
nextQuietHoursEnd  L26442-26452  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, quiet-hours (+6)
quietHoldUntil  L26455-26465  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, sms-cost-d16 (+1)
next9amET  L26471-26481  function  calls: etHour, nyOffsetMinutes  tests: vendor-nudges
daysAgoISO  L26482-26482  function  tests: digest-soft-failure, repeat-units
activeRows  L26483-26483  function  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
buildDigest  L26485-26571  function async  tabs: Properties, Selftest_Results, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: etTodayISO, fetchTabSoft, demoHide, activeRows, daysAgoISO, computeTelemetryMetrics, readTelemetryRows, softFail, fetchConfig, parseJsonCell, __meterDaily, reportFailure (+11)  tests: digest-email, digest-soft-failure, quota-digest, repeat-units (+2)
staleWos  L26578-26594  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, json  tests: repeat-units
repeatTradeOf  L26607-26612  function  calls: resolveTrade  tests: repeat-units
repeatFailureUnits  L26614-26636  function  calls: isHiddenBidCopy, repeatTradeOf  tests: repeat-units
repeatUnitsResponse  L26638-26646  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, repeatFailureUnits, demoHide, json  tests: repeat-units
digestSelftestLines  L26654-26667  function  tests: digest-email
digestAttentionLines  L26669-26676  function  calls: failSevRank  tests: digest-email
quotaDigestLine  L26679-26686  function  tests: digest-email, digest-soft-failure, quota-digest, repeat-units
formatDigestText  L26687-26746  function  calls: quotaDigestLine  tests: digest-email, digest-soft-failure, repeat-units
digestSmsOk  L26749-26749  function  tests: digest-email
deliverDigest  L26751-26763  function async  calls: fetchConfig, formatDigestText, sendSMS, deliverDigestEmail, digestSmsOk  tests: deliver-review-gate, digest-email, digest-soft-failure, quota-digest (+1)
deliverDigestEmail  L26768-26777  function async  calls: gmailSendEmail, _escHtml  tests: digest-email
digestResponse  L26779-26794  function async  calls: buildDigest, deliverDigest, logTelemetry, json, formatDigestText
ensureTab  L26804-26814  function async  calls: sheetsRequest, isMissingTabError  tests: activity-log, ai-bench, asset-registry, failure-ledger (+32)
logTelemetry  L26832-26873  function async  tabs: Ops_Telemetry  calls: reportFailure, ensureTab, ensureColumns, addRow  tests: admin-share-attachments-smoke, ai-bench, ai-house-facts, append-id-race (+69)
telemetryLog  L26877-26883  function async  calls: logTelemetry, json
aiCreditResetForTests  L26928-26928  function
AiCreditPausedError.constructor  L26931-26931  class-method  tests: ai-bench
sheetsQuotaBusyError  L26934-26937  function  tests: asset-registry, deposit-paid-who-to-pay, ensure-columns-report, fi-photo-quota (+7)
sheetsQuotaBusyText  L26944-26960  function  calls: sheetsQuotaBusyError  tests: deposit-paid-who-to-pay, quota-calm
schedErrorsAreQuotaBusy  L26966-26968  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
aiCreditIsPausedError  L26969-26969  function  tests: ai-bench, invoice-draft-summary, vendor-invoice-extract, wo-push-to-scope
aiCreditClassify  L26973-26982  function
aiCreditStateFromRows  L26984-26987  function  calls: schedCell  tests: overnight-heartbeat
aiCreditPausedAtFromRows  L26989-26989  function  calls: aiCreditStateFromRows
aiCreditAlertDue  L26991-26998  function
aiCreditAlertText  L27000-27009  function
aiCreditCheck  L27013-27042  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, logTelemetry  tests: ai-bench, quota-busy-and-flag-retry, receipt-recon-rescan-guard, receipt-recon-scan-cap
aiCreditWriteKeys  L27044-27056  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell
aiCreditPausedMessage  L27057-27059  function
aiCreditPausedJson  L27061-27064  function  calls: json  tests: receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-judge-wire
aiFailOpenNote  L27067-27073  function async  calls: aiCreditIsPausedError, schedErrText, logTelemetry  tests: vendor-translation
aiCreditErrorTextIsOutage  L27076-27078  function  tests: recon-scan-config-error
aiCreditNotify  L27081-27098  function async  calls: adminNotify, schedErrText, schedCell, schedReadConfigRows, gmailSendEmail
aiCreditMaybeAlert  L27101-27123  function async  calls: aiCreditAlertDue, aiCreditWriteKeys, schedErrText, aiCreditAlertText, aiCreditNotify, logTelemetry, softFail
aiCreditTrip  L27126-27130  function  calls: aiCreditTripRun
aiCreditTripRun  L27131-27155  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, aiCreditMaybeAlert, aiCreditWriteKeys, logTelemetry
anthropicMessages  L27160-27184  function async  calls: aiCreditCheck, aiCreditPausedMessage, aiCreditClassify, aiCreditTrip  tests: estimate-translation, review-real-error, route-ai-prompt-cache, vendor-invoice-extract (+2)
aiCreditProbeCall  L27187-27194  function async  calls: anthropicMessages, aiCreditClassify, schedErrText
aiCreditResume  L27196-27200  function  calls: aiCreditResumeRun
aiCreditResumeRun  L27201-27221  function async  calls: aiCreditCheck, aiCreditProbeCall, logTelemetry, schedErrText, aiCreditWriteKeys
aiCreditResumeHandler  L27223-27226  function async  calls: aiCreditResume, json
aiCreditStatusOut  L27227-27230  function
aiCreditStatusHandler  L27232-27236  function async  calls: aiCreditCheck, json, aiCreditStatusOut
aiCreditHealthSummary  L27238-27242  function async  calls: aiCreditCheck
aiCreditSimulateHandler  L27246-27265  function async  calls: json, aiCreditWriteKeys, aiCreditResetForTests, anthropicMessages, aiCreditIsPausedError, schedErrText, aiCreditCheck, aiCreditStatusOut
aiCreditSchedPaused  L27269-27271  function
schedAiStep  L27273-27285  function async  calls: schedUnwrap, schedBadness, aiCreditIsPausedError, schedErrText  tests: qb-batch-and-reverse
schedRunAiCreditProbe  L27288-27308  function async  calls: aiCreditCheck, aiCreditResume, aiCreditNotify, aiCreditMaybeAlert
routeAI  L27369-27429  function async  calls: routeAICall, routeAIValid, logTelemetry  tests: admin-items-summarize-test, ai-bench, ai-house-facts, asset-registry (+6)
routeAICall  L27431-27439  function async  calls: callGemini, callClaude  tests: admin-items-summarize-test, vendor-invoice-extract
routeAIValid  L27444-27448  function  tests: admin-items-summarize-test, model-routing, vendor-invoice-extract
callGemini  L27451-27469  function async  tests: admin-items-summarize-test, ai-bench, judge-write-gate, model-routing (+2)
callClaude  L27474-27504  function async  calls: anthropicMessages  tests: ai-bench, judge-write-gate, model-routing, route-ai-prompt-cache (+1)
modelRegistryInfo  L27508-27511  function  tests: client-quota-resilience, model-routing
judge  L27545-27601  function async  calls: judgePromptText, routeAI, logTelemetry  tests: ai-bench, judge-write-gate, statement-judge-wire, who-to-pay-clearing
judgeRun  L27608-27618  function async  calls: judge, json
readTelemetryRows  L27632-27645  function async  tabs: Ops_Telemetry  calls: sheetsRequest, isMissingTabError  tests: digest-soft-failure, failure-alert-dead-man-switch, repeat-units, send-failure-reports
computeTelemetryMetrics  L27647-27687  function  tests: digest-soft-failure, repeat-units, telemetry-metrics-cost
llmReviewProposal  L27689-27725  function async  calls: anthropicMessages  tests: review-real-error
deliverReview  L27727-27749  function async  calls: fetchConfig, pct, sendSMS, deliverDigestEmail  tests: deliver-review-gate, digest-email
runWeeklyReview  L27751-27792  function async  tabs: Ops_Review_Log  calls: readTelemetryRows, computeTelemetryMetrics, llmReviewProposal, aiCreditIsPausedError, deliverReview, ensureTab, ensureColumns, addRow, logTelemetry  tests: scheduler
opsApprove  L27856-27902  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, findQueueMatch, queueResolveRisk, updateRow, addRow  tests: ops-queue-build-trigger, ops-queue-scout-submit, ops-queue-upgrade, queue-v2
opsQueueRead  L27904-27931  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, queueStuckInfo, json  tests: ops-queue-read-all-active, queue-v2
opsQueueUpdate  L27938-27991  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, snoozeUntilFromDays, cleanPrNumber, updateRow  tests: ops-queue-upgrade
agentWrite  L28015-28064  function async  tabs: Ops_Build_Queue  calls: json, judge, ensureTab, ensureColumns, updateRow
opsQueuePrepare  L28074-28091  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, updateRow
