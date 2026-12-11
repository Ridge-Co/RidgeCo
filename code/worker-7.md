# worker-7 - worker.js lines 24653-28095
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

schedRunDailyDigest  L24653-24673  function async  calls: buildDigest, schedErrText, deliverDigest, digestSmsOk, logTelemetry  tests: digest-email
schedRunDailyReceipts  L24674-24687  function async  calls: aiCreditCheck, aiCreditSchedPaused, schedAiStep, receiptScan, receiptReconScan
schedRunDailyReceiptsPost  L24688-24718  function async  calls: schedStep, sendReceiptsToQBEmail, schedAiStep, backfillItemsSummary, purgeConfirmedDuplicateReceipts  tests: qb-batch-and-reverse
schedRunDailyTurnover  L24719-24726  function async  calls: schedStep, releaseTurnoverByDate, rosterFlipDueMoveOuts
qbSyncReadProgress  L24732-24737  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: qb-sync-sliced
qbSyncWriteProgress  L24738-24746  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: qb-sync-sliced
schedRunDailyQbSync  L24748-24785  function async  calls: schedEtParts, qbSyncReadProgress, qbSyncWriteProgress, schedErrText, qbSyncPayments, schedUnwrap, logTelemetry  tests: deposit-paid-who-to-pay, qb-sync-sliced
schedRunWeeklyReview  L24786-24793  function async  calls: schedStep, runWeeklyReview, w9WeeklyStep
schedRunArReport  L24794-24798  function async  calls: schedStep, runWeeklyArReport
schedRunHubImprovements  L24801-24809  function async  calls: schedStep, hubImpPull, opsQueueSync, hubImpReconcile  tests: hub-improvements-sweep
smsDcHasLink  L24847-24847  function  tests: sms-delivery-check
smsDcBucket  L24848-24848  function
smsDcLast4  L24849-24849  function
smsDcClassify  L24852-24884  function  calls: smsDcBucket, smsDcHasLink, smsDcLast4  tests: sms-cost-d16, sms-delivery-check
smsDcEvaluate  L24887-24899  function  tests: sms-delivery-check
smsDcParseState  L24902-24910  function  tests: sms-delivery-check
smsDcNextState  L24912-24918  function  tests: sms-delivery-check
smsDcCanRetire  L24919-24919  function  tests: sms-delivery-check
smsDcCompose  L24922-24944  function  calls: _escHtml, row, smsDcCanRetire  tests: sms-delivery-check
smsDcFetchMessages  L24947-24966  function async  tests: sms-delivery-check
smsDeliveryCheckPass  L24969-25021  function async  calls: schedReadConfigRows, schedErrText, configFromValues, fail, smsDcParseState, schedEtParts, smsDcClassify, smsDcEvaluate, smsDcNextState, smsDcCompose  tests: sms-delivery-check
schedRunSmsDeliveryCheck  L25022-25022  function async  calls: smsDeliveryCheckPass  tests: sms-delivery-check
hbAgo  L25033-25037  function  tests: overnight-heartbeat
hbHomeEvaluate  L25040-25055  function  calls: hbAgo  tests: overnight-heartbeat
hbJobRows  L25058-25072  function  calls: hbAgo  tests: overnight-heartbeat
hbBuildReport  L25074-25093  function  calls: hbJobRows  tests: overnight-heartbeat
hbRender  L25095-25109  function  calls: esc  tests: overnight-heartbeat
hbFetchHome  L25110-25122  function async  calls: schedErrText  tests: overnight-heartbeat
hbOpenCounts  L25123-25129  function async  tabs: Failures  calls: sheetsRequest, isMissingTabError, schedErrText, failRowsToObjects  tests: overnight-heartbeat
schedRunOvernightHeartbeat  L25131-25168  function async  calls: schedErrText, schedReadConfigRows, configFromValues, schedParseState, schedCell, fail, aiCreditStateFromRows, schedStatus, schedEffective, hbHomeEvaluate, hbFetchHome, hbBuildReport (+3)  tests: overnight-heartbeat
heartbeatLatest  L25170-25178  function async  calls: schedReadConfigRows, json, schedErrText, schedCell  tests: overnight-heartbeat
twilioBalancePlan  L25189-25196  function  tests: sms-cost-d16
twilioBalanceSnapshotPass  L25197-25222  function async  tabs: Twilio_Balance_Log  calls: schedEtParts, schedErrText, configFromValues, schedReadConfigRows, fail, ensureTab, fetchTab, twilioBalancePlan, addRow  tests: sms-cost-d16
schedRunTwilioBalanceLog  L25223-25223  function async  calls: twilioBalanceSnapshotPass  tests: sms-cost-d16
schedPfTab  L25259-25262  function async  calls: fetchTab, isMissingTabError
schedAgeSummary  L25263-25274  function
schedPreflight  L25275-25340  function async  tabs: Estimates, Message_Queue, Notification_Queue, Scopes, Vendor_Requests, WO_Templates, Work_Orders  calls: schedErrText, fail, schedPfTab, schedAgeSummary, etHour, etDateString, estimatesAwaitingDecision, recurIsTrue, recurEtDateISO, recurLatestDue, recurTargets, recurTargetKey
schedRand  L25342-25342  function
schedCooldownPlan  L25346-25352  function  tests: scheduler
schedCooldownNext  L25355-25360  function  tests: scheduler
schedRunNext  L25361-25592  function async  calls: logTelemetry, schedErrText, schedReadConfigRows, schedParseState, schedCell, schedApplyOverrides, schedSeedFirstRun, schedStampFirstSeen, aiCreditPausedAtFromRows, schedDueJobs, schedCooldownPlan, schedStatus (+10)  tests: scheduler
schedRunHandler  L25594-25599  function async  calls: schedRunNext, json  tests: scheduler
schedStatusHandler  L25600-25614  function async  calls: schedReadConfigRows, schedParseState, schedCell, json, schedErrText, schedEffective, aiCreditStateFromRows, schedStatus, aiCreditSchedPaused, failStatusForScheduler  tests: failure-ledger, scheduler
schedHealthSummary  L25616-25625  function async  calls: schedReadConfigRows, schedParseState, schedCell, aiCreditStateFromRows, schedStatus, schedEffective, schedErrText  tests: scheduler
schedUnexpectedCloudflareCron  L25628-25642  function async  calls: schedCell, schedReadConfigRows, schedErrText, logTelemetry, alertAdminOnFailure, setConfigKey  tests: scheduler
recurParseISO  L25664-25671  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurDayNum  L25672-25672  function  calls: recurParseISO  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurISOFromDayNum  L25673-25673  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurAddDays  L25674-25674  function  calls: recurISOFromDayNum, recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurWeekday  L25675-25675  function  calls: recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurDaysInMonth  L25676-25676  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurInSeason  L25677-25682  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurInt  L25683-25683  function  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurIsOccurrence  L25686-25715  function  calls: recurParseISO, recurDayNum, recurInSeason, recurInt, recurWeekday, recurDaysInMonth  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurLatestDue  L25717-25725  function  calls: recurInt, recurAddDays, recurIsOccurrence  tests: recurring-wo, scheduler, seasonal-pm-pack
recurNextOccurrences  L25727-25731  function  calls: recurIsOccurrence, recurAddDays  tests: pm-plans, recurring-wo, seasonal-pm-pack
recurTargets  L25733-25739  function  calls: parseJsonCell  tests: recurring-wo, scheduler, workdone-config-failure-reports
recurTargetKey  L25740-25740  function  tests: recurring-wo, scheduler
recurWOIsOpen  L25741-25741  function  tests: recurring-wo, scheduler
recurEtDateISO  L25742-25742  function  tests: pm-plans, scheduler
recurIsTrue  L25743-25743  function  tests: pm-plans, recurring-wo, scheduler, seasonal-pm-pack
recurSanitizeTemplateFields  L25747-25764  function  calls: recurInt, recurParseISO, recurIsTrue, maxPriceNum  tests: recurring-wo, seasonal-pm-pack, wo-max-price
recurEnsureCols  L25767-25772  function async  tabs: WO_Templates, Work_Orders  calls: ensureColumns  tests: seasonal-pm-pack
recurPostWO  L25776-25804  function async  calls: recurEnsureCols, recurIsTrue, createWorkOrder, assignVendor  tests: recurring-wo, wo-max-price
processRecurringWorkOrders  L25806-25844  function async  tabs: WO_Templates, Work_Orders  calls: etHour, fetchTab, isMissingTabError, recurIsTrue, recurEnsureCols, recurEtDateISO, recurLatestDue, parseJsonCell, recurTargets, recurTargetKey, recurPostWO, updateRow  tests: json-cells-safe-failure-reports, recurring-wo, scheduler
recurPostNow  L25851-25882  function async  tabs: WO_Templates, Work_Orders  calls: json, recurEnsureCols, fetchTab, recurTargets, recurWOIsOpen, recurTargetKey, recurPostWO, updateRow
recurCopyTemplate  L25887-25898  function async  tabs: WO_Templates  calls: recurEnsureCols, fetchTab, json, addRow
recurPackKey  L25917-25917  function  tests: seasonal-pm-pack
recurPackRow  L25918-25921  function  calls: recurSanitizeTemplateFields  tests: seasonal-pm-pack
recurSeedSeasonalPack  L25924-25961  function async  tabs: WO_Templates  calls: fetchTab, schedErrText, logTelemetry, json, recurPackKey, recurEnsureCols, addRow, recurPackRow  tests: seasonal-pm-pack
recurLinkTemplate  L25965-25975  function async  tabs: WO_Templates  calls: json, recurEnsureCols, fetchTab, recurTargets, recurTargetKey, updateRow
recurPreview  L25979-25983  function async  calls: recurSanitizeTemplateFields, recurEtDateISO, json, recurNextOccurrences
pmParseIds  L26006-26014  function  tests: pm-plans
pmTargetsAfter  L26016-26022  function  tests: pm-plans
pmFindDuplicate  L26024-26027  function  tests: pm-plans
pmPreviewVisits  L26029-26037  function  calls: recurDayNum, recurNextOccurrences, recurIsTrue  tests: pm-plans
pmSanitizePlan  L26039-26056  function  calls: pmParseIds, recurIsTrue  tests: pm-plans
pmLogLine  L26057-26057  function  calls: recurEtDateISO  tests: pm-plans
pmAppendLog  L26058-26058  function  tests: pm-plans
pmEnsureTabs  L26061-26069  function async  tabs: PM_Enrollments, PM_Plans  calls: ensureTab, ensureColumns, recurEnsureCols  tests: pm-plans
pmReadTab  L26071-26074  function async  calls: pmEnsureTabs, fetchTab, pmFail
pmFail  L26075-26078  function async  calls: logTelemetry  tests: pm-plans
pmListPlans  L26081-26084  function async  tabs: PM_Plans  calls: pmReadTab, json
pmListEnrollments  L26086-26100  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, recurEtDateISO, pmParseIds, pmPreviewVisits
pmSavePlan  L26104-26130  function async  tabs: PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmSanitizePlan, addRow, invalidateTabCache, updateRowVerified, logTelemetry
pmSeasonalPack  L26133-26155  function async  tabs: WO_Templates  calls: pmEnsureTabs, pmFail, json, fetchTab, recurEtDateISO, recurSanitizeTemplateFields, addRow, invalidateTabCache  tests: pm-plans
pmEnrollContext  L26157-26169  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmParseIds
pmEnrollPreview  L26172-26177  function async  calls: pmEnrollContext, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, json
pmEnroll  L26182-26204  function async  tabs: PM_Enrollments  calls: pmEnrollContext, json, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, recurParseISO, pmLogLine, addRow, invalidateTabCache, fetchTab, pmFail, pmApplyTargets (+1)  tests: pm-plans
pmApplyTargets  L26207-26220  function async  tabs: WO_Templates  calls: invalidateTabCache, fetchTab, pmTargetsAfter, recurTargets, updateRowVerified, pmFail  tests: pm-plans
pmHalfState  L26221-26226  function async  tabs: PM_Enrollments  calls: updateRowVerified, pmFail, json  tests: pm-plans
pmSetStatus  L26229-26249  function async  tabs: PM_Enrollments  calls: json, pmReadTab, pmEnrollContext, pmApplyTargets, pmHalfState, updateRowVerified, recurEtDateISO, pmAppendLog, pmLogLine, pmFail
listWOSnippets  L26251-26253  function async  tabs: WO_Snippets  calls: json, fetchTab  tests: pm-plans
translateMessageQueue  L26266-26292  function async  tabs: Message_Queue  calls: json, ensureSmsInfra, fetchTab, translateText, logTelemetry  tests: scope-addons
skipMessageQueue  L26293-26304  function async  calls: json, updateMessageQueueRow  tests: append-id-race
tenantManualUpdate  L26311-26336  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, fetchTabs, findWO, tenantsForDispatch, isBackgroundWO, smsGatedSend, logWOAudit  tests: delivery-relay
sendCustomMessage  L26348-26398  function async  calls: json, fetchTabs, findWO, smsGatedSend, logSMS, softFail
logSMS  L26403-26405  function async  calls: smsLogRecord  tests: sms-cost-d16, wo-duplicate
etTodayISO  L26413-26413  function  tests: digest-soft-failure, owner-summary, property-toggles, repeat-units (+1)
etStamp  L26414-26414  function  tests: digest-soft-failure, repeat-units
nyOffsetMinutes  L26422-26430  function  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fix-check (+12)
etHour  L26431-26435  function  tests: delivery-email-intake, delivery-job-po-prep, estimate-sms, fix-check (+14)
isQuietHoursNow  L26438-26442  function  calls: etHour  tests: fix-check, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+7)
nextQuietHoursEnd  L26446-26456  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, quiet-hours (+6)
quietHoldUntil  L26459-26469  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, sms-cost-d16 (+1)
next9amET  L26475-26485  function  calls: etHour, nyOffsetMinutes  tests: vendor-nudges
daysAgoISO  L26486-26486  function  tests: digest-soft-failure, repeat-units
activeRows  L26487-26487  function  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
buildDigest  L26489-26575  function async  tabs: Properties, Selftest_Results, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: etTodayISO, fetchTabSoft, demoHide, activeRows, daysAgoISO, computeTelemetryMetrics, readTelemetryRows, softFail, fetchConfig, parseJsonCell, __meterDaily, reportFailure (+11)  tests: digest-email, digest-soft-failure, quota-digest, repeat-units (+2)
staleWos  L26582-26598  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, json  tests: repeat-units
repeatTradeOf  L26611-26616  function  calls: resolveTrade  tests: repeat-units
repeatFailureUnits  L26618-26640  function  calls: isHiddenBidCopy, repeatTradeOf  tests: repeat-units
repeatUnitsResponse  L26642-26650  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, repeatFailureUnits, demoHide, json  tests: repeat-units
digestSelftestLines  L26658-26671  function  tests: digest-email
digestAttentionLines  L26673-26680  function  calls: failSevRank  tests: digest-email
quotaDigestLine  L26683-26690  function  tests: digest-email, digest-soft-failure, quota-digest, repeat-units
formatDigestText  L26691-26750  function  calls: quotaDigestLine  tests: digest-email, digest-soft-failure, repeat-units
digestSmsOk  L26753-26753  function  tests: digest-email
deliverDigest  L26755-26767  function async  calls: fetchConfig, formatDigestText, sendSMS, deliverDigestEmail, digestSmsOk  tests: deliver-review-gate, digest-email, digest-soft-failure, quota-digest (+1)
deliverDigestEmail  L26772-26781  function async  calls: gmailSendEmail, _escHtml  tests: digest-email
digestResponse  L26783-26798  function async  calls: buildDigest, deliverDigest, logTelemetry, json, formatDigestText
ensureTab  L26808-26818  function async  calls: sheetsRequest, isMissingTabError  tests: activity-log, ai-bench, asset-registry, failure-ledger (+32)
logTelemetry  L26836-26877  function async  tabs: Ops_Telemetry  calls: reportFailure, ensureTab, ensureColumns, addRow  tests: admin-share-attachments-smoke, ai-bench, ai-house-facts, append-id-race (+69)
telemetryLog  L26881-26887  function async  calls: logTelemetry, json
aiCreditResetForTests  L26932-26932  function
AiCreditPausedError.constructor  L26935-26935  class-method  tests: ai-bench
sheetsQuotaBusyError  L26938-26941  function  tests: asset-registry, deposit-paid-who-to-pay, ensure-columns-report, fi-photo-quota (+7)
sheetsQuotaBusyText  L26948-26964  function  calls: sheetsQuotaBusyError  tests: deposit-paid-who-to-pay, quota-calm
schedErrorsAreQuotaBusy  L26970-26972  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
aiCreditIsPausedError  L26973-26973  function  tests: ai-bench, invoice-draft-summary, vendor-invoice-extract, wo-push-to-scope
aiCreditClassify  L26977-26986  function
aiCreditStateFromRows  L26988-26991  function  calls: schedCell  tests: overnight-heartbeat
aiCreditPausedAtFromRows  L26993-26993  function  calls: aiCreditStateFromRows
aiCreditAlertDue  L26995-27002  function
aiCreditAlertText  L27004-27013  function
aiCreditCheck  L27017-27046  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, logTelemetry  tests: ai-bench, quota-busy-and-flag-retry, receipt-recon-rescan-guard, receipt-recon-scan-cap
aiCreditWriteKeys  L27048-27060  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell
aiCreditPausedMessage  L27061-27063  function
aiCreditPausedJson  L27065-27068  function  calls: json  tests: receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-judge-wire
aiFailOpenNote  L27071-27077  function async  calls: aiCreditIsPausedError, schedErrText, logTelemetry  tests: vendor-translation
aiCreditErrorTextIsOutage  L27080-27082  function  tests: recon-scan-config-error
aiCreditNotify  L27085-27102  function async  calls: adminNotify, schedErrText, schedCell, schedReadConfigRows, gmailSendEmail
aiCreditMaybeAlert  L27105-27127  function async  calls: aiCreditAlertDue, aiCreditWriteKeys, schedErrText, aiCreditAlertText, aiCreditNotify, logTelemetry, softFail
aiCreditTrip  L27130-27134  function  calls: aiCreditTripRun
aiCreditTripRun  L27135-27159  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, aiCreditMaybeAlert, aiCreditWriteKeys, logTelemetry
anthropicMessages  L27164-27188  function async  calls: aiCreditCheck, aiCreditPausedMessage, aiCreditClassify, aiCreditTrip  tests: estimate-translation, review-real-error, route-ai-prompt-cache, vendor-invoice-extract (+2)
aiCreditProbeCall  L27191-27198  function async  calls: anthropicMessages, aiCreditClassify, schedErrText
aiCreditResume  L27200-27204  function  calls: aiCreditResumeRun
aiCreditResumeRun  L27205-27225  function async  calls: aiCreditCheck, aiCreditProbeCall, logTelemetry, schedErrText, aiCreditWriteKeys
aiCreditResumeHandler  L27227-27230  function async  calls: aiCreditResume, json
aiCreditStatusOut  L27231-27234  function
aiCreditStatusHandler  L27236-27240  function async  calls: aiCreditCheck, json, aiCreditStatusOut
aiCreditHealthSummary  L27242-27246  function async  calls: aiCreditCheck
aiCreditSimulateHandler  L27250-27269  function async  calls: json, aiCreditWriteKeys, aiCreditResetForTests, anthropicMessages, aiCreditIsPausedError, schedErrText, aiCreditCheck, aiCreditStatusOut
aiCreditSchedPaused  L27273-27275  function
schedAiStep  L27277-27289  function async  calls: schedUnwrap, schedBadness, aiCreditIsPausedError, schedErrText  tests: qb-batch-and-reverse
schedRunAiCreditProbe  L27292-27312  function async  calls: aiCreditCheck, aiCreditResume, aiCreditNotify, aiCreditMaybeAlert
routeAI  L27373-27433  function async  calls: routeAICall, routeAIValid, logTelemetry  tests: admin-items-summarize-test, ai-bench, ai-house-facts, asset-registry (+6)
routeAICall  L27435-27443  function async  calls: callGemini, callClaude  tests: admin-items-summarize-test, vendor-invoice-extract
routeAIValid  L27448-27452  function  tests: admin-items-summarize-test, model-routing, vendor-invoice-extract
callGemini  L27455-27473  function async  tests: admin-items-summarize-test, ai-bench, judge-write-gate, model-routing (+2)
callClaude  L27478-27508  function async  calls: anthropicMessages  tests: ai-bench, judge-write-gate, model-routing, route-ai-prompt-cache (+1)
modelRegistryInfo  L27512-27515  function  tests: client-quota-resilience, model-routing
judge  L27549-27605  function async  calls: judgePromptText, routeAI, logTelemetry  tests: ai-bench, judge-write-gate, statement-judge-wire, who-to-pay-clearing
judgeRun  L27612-27622  function async  calls: judge, json
readTelemetryRows  L27636-27649  function async  tabs: Ops_Telemetry  calls: sheetsRequest, isMissingTabError  tests: digest-soft-failure, failure-alert-dead-man-switch, repeat-units, send-failure-reports
computeTelemetryMetrics  L27651-27691  function  tests: digest-soft-failure, repeat-units, telemetry-metrics-cost
llmReviewProposal  L27693-27729  function async  calls: anthropicMessages  tests: review-real-error
deliverReview  L27731-27753  function async  calls: fetchConfig, pct, sendSMS, deliverDigestEmail  tests: deliver-review-gate, digest-email
runWeeklyReview  L27755-27796  function async  tabs: Ops_Review_Log  calls: readTelemetryRows, computeTelemetryMetrics, llmReviewProposal, aiCreditIsPausedError, deliverReview, ensureTab, ensureColumns, addRow, logTelemetry  tests: scheduler
opsApprove  L27860-27906  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, findQueueMatch, queueResolveRisk, updateRow, addRow  tests: ops-queue-build-trigger, ops-queue-scout-submit, ops-queue-upgrade, queue-v2
opsQueueRead  L27908-27935  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, queueStuckInfo, json  tests: ops-queue-read-all-active, queue-v2
opsQueueUpdate  L27942-27995  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, snoozeUntilFromDays, cleanPrNumber, updateRow  tests: ops-queue-upgrade
agentWrite  L28019-28068  function async  tabs: Ops_Build_Queue  calls: json, judge, ensureTab, ensureColumns, updateRow
opsQueuePrepare  L28078-28095  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, updateRow
