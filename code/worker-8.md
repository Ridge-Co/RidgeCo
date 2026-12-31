# worker-8 - worker.js lines 28103-31644
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

schedRunNext  L28103-28348  function async  calls: logTelemetry, schedErrText, schedReadConfigRows, schedParseState, schedCell, schedOpen, schedApplyOverrides, schedSeedFirstRun, schedStampFirstSeen, aiCreditPausedAtFromRows, schedDueJobs, schedCooldownPlan (+12)  tests: scheduler-store, scheduler
schedRunHandler  L28350-28355  function async  calls: schedRunNext, json  tests: scheduler
schedStatusHandler  L28356-28370  function async  calls: schedReadConfigRows, schedParseState, schedCell, json, schedErrText, schedEffective, aiCreditStateFromRows, schedStatus, aiCreditSchedPaused, failStatusForScheduler  tests: failure-ledger, scheduler
schedHealthSummary  L28372-28381  function async  calls: schedReadConfigRows, schedParseState, schedCell, aiCreditStateFromRows, schedStatus, schedEffective, schedErrText  tests: scheduler
schedUnexpectedCloudflareCron  L28384-28398  function async  calls: schedCell, schedReadConfigRows, schedErrText, logTelemetry, alertAdminOnFailure, setConfigKey  tests: scheduler
recurParseISO  L28420-28427  function  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurDayNum  L28428-28428  function  calls: recurParseISO  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurISOFromDayNum  L28429-28429  function  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurAddDays  L28430-28430  function  calls: recurISOFromDayNum, recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurWeekday  L28431-28431  function  calls: recurDayNum  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurDaysInMonth  L28432-28432  function  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurInSeason  L28433-28438  function  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurInt  L28439-28439  function  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurIsOccurrence  L28442-28471  function  calls: recurParseISO, recurDayNum, recurInSeason, recurInt, recurWeekday, recurDaysInMonth  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurLatestDue  L28473-28481  function  calls: recurInt, recurAddDays, recurIsOccurrence  tests: recurring-wo, scheduler, seasonal-pm-pack
recurNextOccurrences  L28483-28487  function  calls: recurIsOccurrence, recurAddDays  tests: pm-plans, recurring-wo, seasonal-pm-pack, template-checklists
recurTargets  L28489-28495  function  calls: parseJsonCell  tests: recurring-wo, scheduler, workdone-config-failure-reports
recurTargetKey  L28496-28496  function  tests: recurring-wo, scheduler
recurWOIsOpen  L28497-28497  function  tests: recurring-wo, scheduler
recurEtDateISO  L28498-28498  function  tests: pm-plans, scheduler
recurIsTrue  L28499-28499  function  tests: pm-plans, recurring-wo, scheduler, seasonal-pm-pack (+1)
recurSanitizeTemplateFields  L28503-28520  function  calls: recurInt, recurParseISO, recurIsTrue, maxPriceNum  tests: recurring-wo, seasonal-pm-pack, template-checklists, wo-max-price
recurEnsureCols  L28523-28528  function async  tabs: WO_Templates, Work_Orders  calls: ensureColumns  tests: seasonal-pm-pack, template-checklists
tplItemKey  L28538-28538  function  tests: template-checklists
tplChecklistClean  L28540-28567  function  calls: tplItemKey  tests: template-checklists
tplChecklistFields  L28569-28579  function  calls: tplChecklistClean  tests: template-checklists
checklistStampDone  L28581-28589  function  tests: checklist-merge, template-checklists
tplDay  L28590-28590  function  tests: template-checklists
tplTickDay  L28591-28591  function  tests: template-checklists
tplAddDays  L28592-28592  function  tests: template-checklists
checklistPlan  L28594-28663  function  calls: tplChecklistClean, tplItemKey, tplTickDay, tplDay, tplAddDays  tests: template-checklists
checklistPlanLoad  L28664-28669  function async  calls: fetchTab, checklistPlan, etTodayISO  tests: template-checklists
checklistPlanRoute  L28670-28680  function async  calls: checklistPlanLoad, reportFailure, json, softFail
recurChecklistDue  L28682-28694  function async  calls: tplChecklistClean, reportFailure, tplDay, etTodayISO, recurIsTrue, recurNextOccurrences, tplAddDays, checklistPlanLoad  tests: template-checklists
recurPostWO  L28695-28725  function async  calls: recurEnsureCols, recurIsTrue, recurChecklistDue, createWorkOrder, assignVendor  tests: recurring-wo, template-checklists, wo-max-price
processRecurringWorkOrders  L28727-28765  function async  tabs: WO_Templates, Work_Orders  calls: etHour, fetchTab, isMissingTabError, recurIsTrue, recurEnsureCols, recurEtDateISO, recurLatestDue, parseJsonCell, recurTargets, recurTargetKey, recurPostWO, updateRow  tests: json-cells-safe-failure-reports, recurring-wo, scheduler
recurPostNow  L28772-28803  function async  tabs: WO_Templates, Work_Orders  calls: json, recurEnsureCols, fetchTab, recurTargets, recurWOIsOpen, recurTargetKey, recurPostWO, updateRow
recurCopyTemplate  L28808-28822  function async  tabs: WO_Templates  calls: recurEnsureCols, fetchTab, json, tplChecklistClean, addRow  tests: template-checklists
recurPackKey  L28841-28841  function  tests: seasonal-pm-pack
recurPackRow  L28842-28845  function  calls: recurSanitizeTemplateFields  tests: seasonal-pm-pack
recurSeedSeasonalPack  L28848-28885  function async  tabs: WO_Templates  calls: fetchTab, schedErrText, logTelemetry, json, recurPackKey, recurEnsureCols, addRow, recurPackRow  tests: seasonal-pm-pack
recurLinkTemplate  L28889-28899  function async  tabs: WO_Templates  calls: json, recurEnsureCols, fetchTab, recurTargets, recurTargetKey, updateRow
recurPreview  L28903-28907  function async  calls: recurSanitizeTemplateFields, recurEtDateISO, json, recurNextOccurrences
pmParseIds  L28930-28938  function  tests: pm-plans
pmTargetsAfter  L28940-28946  function  calls: key  tests: pm-plans
pmFindDuplicate  L28948-28951  function  tests: pm-plans
pmPreviewVisits  L28953-28961  function  calls: recurDayNum, recurNextOccurrences, recurIsTrue  tests: pm-plans
pmSanitizePlan  L28963-28980  function  calls: pmParseIds, recurIsTrue  tests: pm-plans
pmLogLine  L28981-28981  function  calls: recurEtDateISO  tests: pm-plans
pmAppendLog  L28982-28982  function  tests: pm-plans
pmEnsureTabs  L28985-28993  function async  tabs: PM_Enrollments, PM_Plans  calls: ensureTab, ensureColumns, recurEnsureCols  tests: pm-plans
pmReadTab  L28995-28998  function async  calls: pmEnsureTabs, fetchTab, pmFail
pmFail  L28999-29002  function async  calls: logTelemetry  tests: pm-plans
pmListPlans  L29005-29008  function async  tabs: PM_Plans  calls: pmReadTab, json
pmListEnrollments  L29010-29024  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, recurEtDateISO, pmParseIds, pmPreviewVisits
pmSavePlan  L29028-29054  function async  tabs: PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmSanitizePlan, addRow, invalidateTabCache, updateRowVerified, logTelemetry
pmSeasonalPack  L29057-29079  function async  tabs: WO_Templates  calls: pmEnsureTabs, pmFail, json, fetchTab, recurEtDateISO, recurSanitizeTemplateFields, addRow, invalidateTabCache  tests: pm-plans
pmEnrollContext  L29081-29093  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmParseIds
pmEnrollPreview  L29096-29101  function async  calls: pmEnrollContext, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, json
pmEnroll  L29106-29128  function async  tabs: PM_Enrollments  calls: pmEnrollContext, json, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, recurParseISO, pmLogLine, addRow, invalidateTabCache, fetchTab, pmFail, pmApplyTargets (+1)  tests: pm-plans
pmApplyTargets  L29131-29144  function async  tabs: WO_Templates  calls: invalidateTabCache, fetchTab, pmTargetsAfter, recurTargets, updateRowVerified, pmFail  tests: pm-plans
pmHalfState  L29145-29150  function async  tabs: PM_Enrollments  calls: updateRowVerified, pmFail, json  tests: pm-plans
pmSetStatus  L29153-29173  function async  tabs: PM_Enrollments  calls: json, pmReadTab, pmEnrollContext, pmApplyTargets, pmHalfState, updateRowVerified, recurEtDateISO, pmAppendLog, pmLogLine, pmFail
listWOSnippets  L29175-29177  function async  tabs: WO_Snippets  calls: json, fetchTab  tests: pm-plans
translateMessageQueue  L29190-29216  function async  tabs: Message_Queue  calls: json, ensureSmsInfra, fetchTab, translateText, logTelemetry  tests: scope-addons
skipMessageQueue  L29217-29228  function async  calls: json, updateMessageQueueRow  tests: append-id-race
tenantManualUpdate  L29235-29260  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, fetchTabs, findWO, tenantsForDispatch, isBackgroundWO, smsGatedSend, logWOAudit  tests: delivery-relay
sendCustomMessage  L29272-29322  function async  calls: json, fetchTabs, findWO, smsGatedSend, logSMS, softFail  tests: queue-v3
logSMS  L29327-29329  function async  calls: smsLogRecord  tests: sms-cost-d16, wo-duplicate
etTodayISO  L29337-29337  function  tests: digest-soft-failure, owner-summary, property-duplicate-sweep, property-toggles (+3)
etStamp  L29338-29338  function  tests: digest-soft-failure, repeat-units
nyOffsetMinutes  L29346-29354  function  tests: appointment-shift, delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep (+13)
etHour  L29355-29359  function  tests: delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep, estimate-sms (+16)
isQuietHoursNow  L29362-29366  function  calls: etHour  tests: fix-check, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+8)
nextQuietHoursEnd  L29370-29380  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+7)
quietHoldUntil  L29383-29393  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+2)
next9amET  L29399-29409  function  calls: etHour, nyOffsetMinutes  tests: vendor-nudges
daysAgoISO  L29410-29410  function  tests: digest-soft-failure, repeat-units
activeRows  L29411-29411  function  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
buildDigest  L29413-29499  function async  tabs: Properties, Selftest_Results, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: etTodayISO, fetchTabSoft, demoHide, activeRows, daysAgoISO, computeTelemetryMetrics, readTelemetryRows, softFail, fetchConfig, parseJsonCell, __meterDaily, reportFailure (+11)  tests: digest-email, digest-soft-failure, quota-digest, repeat-units (+2)
staleWos  L29506-29522  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, json  tests: repeat-units
repeatTradeOf  L29535-29540  function  calls: resolveTrade  tests: repeat-units
repeatFailureUnits  L29542-29564  function  calls: isHiddenBidCopy, repeatTradeOf  tests: repeat-units
repeatUnitsResponse  L29566-29574  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, repeatFailureUnits, demoHide, json  tests: repeat-units
digestSelftestLines  L29582-29595  function  tests: digest-email
digestAttentionLines  L29597-29604  function  calls: failSevRank  tests: digest-email
quotaDigestLine  L29607-29614  function  tests: digest-email, digest-soft-failure, quota-digest, repeat-units
formatDigestText  L29615-29674  function  calls: quotaDigestLine  tests: digest-email, digest-soft-failure, repeat-units
digestSmsOk  L29677-29677  function  tests: digest-email
deliverDigest  L29679-29691  function async  calls: fetchConfig, formatDigestText, sendSMS, deliverDigestEmail, digestSmsOk  tests: deliver-review-gate, digest-email, digest-soft-failure, quota-digest (+1)
deliverDigestEmail  L29696-29705  function async  calls: gmailSendEmail, _escHtml  tests: digest-email
digestResponse  L29707-29722  function async  calls: buildDigest, deliverDigest, logTelemetry, json, formatDigestText
ensureTab  L29732-29742  function async  calls: sheetsRequest, isMissingTabError  tests: activity-log, ai-bench, ar-paylink-failures, asset-recall (+48)
logTelemetry  L29760-29801  function async  tabs: Ops_Telemetry  calls: reportFailure, ensureTab, ensureColumns, addRow  tests: admin-share-attachments-smoke, ai-bench, ai-house-facts, append-id-race (+86)
telemetryLog  L29805-29811  function async  calls: logTelemetry, json
aiCreditResetForTests  L29856-29856  function
AiCreditPausedError.constructor  L29859-29859  class-method  tests: ai-bench
sheetsQuotaBusyError  L29862-29865  function  tests: asset-outlook, asset-registry, asset-seed-delivery, asset-warranty (+11)
sheetsQuotaBusyText  L29872-29888  function  calls: sheetsQuotaBusyError, one  tests: deposit-paid-who-to-pay, quota-calm
schedErrorsAreQuotaBusy  L29894-29896  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
aiCreditIsPausedError  L29897-29897  function  tests: ai-bench, idea-mint, invoice-draft-summary, vendor-invoice-extract (+1)
aiCreditClassify  L29901-29910  function
aiCreditStateFromRows  L29912-29915  function  calls: schedCell  tests: overnight-heartbeat
aiCreditPausedAtFromRows  L29917-29917  function  calls: aiCreditStateFromRows
aiCreditAlertDue  L29919-29926  function
aiCreditAlertText  L29928-29937  function
aiCreditCheck  L29941-29970  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, logTelemetry  tests: ai-bench, quota-busy-and-flag-retry, receipt-recon-rescan-guard, receipt-recon-scan-cap
aiCreditWriteKeys  L29972-29985  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, configChanged, schedCell
aiCreditPausedMessage  L29986-29988  function
aiCreditPausedJson  L29990-29993  function  calls: json  tests: receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-judge-wire
aiFailOpenNote  L29996-30002  function async  calls: aiCreditIsPausedError, schedErrText, logTelemetry  tests: vendor-translation
aiCreditErrorTextIsOutage  L30005-30007  function  tests: recon-scan-config-error
aiCreditNotify  L30010-30027  function async  calls: adminNotify, schedErrText, schedCell, schedReadConfigRows, gmailSendEmail
aiCreditMaybeAlert  L30030-30052  function async  calls: aiCreditAlertDue, aiCreditWriteKeys, schedErrText, aiCreditAlertText, aiCreditNotify, logTelemetry, softFail
aiCreditTrip  L30055-30059  function  calls: aiCreditTripRun
aiCreditTripRun  L30060-30084  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, aiCreditMaybeAlert, aiCreditWriteKeys, logTelemetry
anthropicMessages  L30089-30113  function async  calls: aiCreditCheck, aiCreditPausedMessage, aiCreditClassify, aiCreditTrip  tests: estimate-translation, review-real-error, route-ai-prompt-cache, vendor-invoice-extract (+2)
aiCreditProbeCall  L30116-30123  function async  calls: anthropicMessages, aiCreditClassify, schedErrText
aiCreditResume  L30125-30129  function  calls: aiCreditResumeRun
aiCreditResumeRun  L30130-30150  function async  calls: aiCreditCheck, aiCreditProbeCall, logTelemetry, schedErrText, aiCreditWriteKeys
aiCreditResumeHandler  L30152-30155  function async  calls: aiCreditResume, json
aiCreditStatusOut  L30156-30159  function
aiCreditStatusHandler  L30161-30165  function async  calls: aiCreditCheck, json, aiCreditStatusOut
aiCreditHealthSummary  L30167-30171  function async  calls: aiCreditCheck
aiCreditSimulateHandler  L30175-30194  function async  calls: json, aiCreditWriteKeys, aiCreditResetForTests, anthropicMessages, aiCreditIsPausedError, schedErrText, aiCreditCheck, aiCreditStatusOut
aiCreditSchedPaused  L30198-30200  function
schedAiStep  L30202-30214  function async  calls: schedUnwrap, schedBadness, aiCreditIsPausedError, schedErrText  tests: qb-batch-and-reverse
schedRunAiCreditProbe  L30217-30237  function async  calls: aiCreditCheck, aiCreditResume, aiCreditNotify, aiCreditMaybeAlert
routeAIRetryable  L30303-30311  function  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAIFallbackEnabled  L30313-30319  function async  calls: fetchConfig  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAI  L30322-30405  function async  calls: routeAICall, routeAIValid, routeAIRetryable, routeAIFallbackEnabled, logTelemetry  tests: admin-items-summarize-test, ai-bench, ai-house-facts, asset-registry (+10)
routeAICall  L30407-30415  function async  calls: callGemini, callClaude  tests: admin-items-summarize-test, model-routing, selftest-ai-eval, vendor-invoice-extract
routeAITimeoutMs  L30418-30418  function  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAISignal  L30420-30420  function  calls: routeAITimeoutMs  tests: selftest-ai-eval, vendor-invoice-extract
routeAIFetchError  L30422-30427  function  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAIValid  L30432-30436  function  tests: admin-items-summarize-test, model-routing, selftest-ai-eval, vendor-invoice-extract
callGemini  L30439-30463  function async  calls: routeAISignal, routeAIFetchError  tests: admin-items-summarize-test, ai-bench, judge-write-gate, model-routing (+3)
callClaude  L30468-30501  function async  calls: anthropicMessages, routeAISignal, routeAIFetchError  tests: ai-bench, judge-write-gate, model-routing, route-ai-prompt-cache (+2)
modelRegistryInfo  L30505-30508  function  tests: client-quota-resilience, model-routing
judge  L30542-30598  function async  calls: judgePromptText, routeAI, logTelemetry  tests: ai-bench, judge-write-gate, plate-reader, statement-judge-wire (+1)
judgeRun  L30605-30615  function async  calls: judge, json
readTelemetryRows  L30629-30642  function async  tabs: Ops_Telemetry  calls: sheetsRequest, isMissingTabError  tests: digest-soft-failure, failure-alert-dead-man-switch, repeat-units, send-failure-reports
computeTelemetryMetrics  L30644-30692  function  tests: digest-soft-failure, repeat-units, telemetry-metrics-cost
llmReviewProposal  L30694-30730  function async  calls: anthropicMessages  tests: review-real-error
deliverReview  L30732-30754  function async  calls: fetchConfig, pct, sendSMS, deliverDigestEmail  tests: deliver-review-gate, digest-email, idea-mint
runWeeklyReview  L30756-30800  function async  tabs: Ops_Review_Log  calls: readTelemetryRows, computeTelemetryMetrics, llmReviewProposal, aiCreditIsPausedError, ideaMintReviewLine, sheetsRequest, deliverReview, ensureTab, ensureColumns, addRow, logTelemetry  tests: scheduler
opsApprove  L30888-30939  function async  tabs: Ops_Build_Queue  calls: json, queueTagCanon, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, findQueueMatch, queueResolveRisk, updateRow, addRow, queueTagFields  tests: ops-queue-build-trigger, ops-queue-scout-submit, ops-queue-upgrade, queue-how-line (+2)
opsQueueRead  L30941-31033  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, queueStuckInfo, queueBlockersRows, queueApplyBlockers, cleanPrNumber, ghPublicJson, queueChainHints, json, queuePageRows, queueLogRead, queueStepsParse (+2)  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
opsQueueUpdate  L31040-31094  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, snoozeUntilFromDays, cleanPrNumber, queueResolveRisk, updateRow  tests: ops-queue-upgrade, queue-v3
agentWrite  L31118-31171  function async  tabs: Ops_Build_Queue  calls: json, judge, ensureTab, ensureColumns, updateRow
queueBriefIsReal  L31195-31195  function  tests: ops-queue-prepare, queue-v3-merge
queuePreparePlan  L31198-31218  function  calls: queueStageOf, queueBriefIsReal  tests: ops-queue-prepare, queue-v3-merge
opsQueuePrepare  L31220-31244  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, queuePreparePlan, updateRowVerified, reportFailure  tests: ops-queue-prepare
opsQueueStatus  L31255-31292  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, validateQueueStatusReport, queueHeldBy, queueBlockersRows, cleanPrNumber, updateRow  tests: ops-queue-upgrade, queue-v3
validateQueueStatusReport  L31301-31306  function  tests: ops-queue-build-trigger, ops-queue-upgrade
opsQueueStartBuild  L31316-31411  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, queueBlockersRows, isEligibleForStartBuild, queueHeldBy, col, buildStartBuildRoutineText  tests: bug-class-tripwires
isEligibleForStartBuild  L31417-31422  function  tests: ops-queue-build-trigger
buildStartBuildRoutineText  L31428-31468  function  tests: ops-queue-build-trigger, ops-queue-upgrade
validateScoutSubmitItems  L31474-31486  function  calls: cleanPrNumber, queueTagCanon  tests: hub-improvements-sweep, ops-queue-scout-submit, ops-queue-upgrade, queue-v3-merge (+1)
buildScoutQueueRow  L31495-31519  function  calls: queueTagFields  tests: failure-ledger, hub-improvements-sweep, idea-mint, ops-queue-scout-submit (+4)
geminiScoutValidate  L31531-31553  function  tests: gemini-scout-import
geminiScoutToQueueItem  L31555-31565  function  tests: gemini-scout-import
geminiScoutParseState  L31567-31573  function  tests: gemini-scout-import
geminiScoutImport  L31575-31620  function async  calls: json, schedReadConfigRows, geminiScoutParseState, schedCell, reportFailure, etDateString, geminiScoutValidate, opsQueueScoutSubmit, setConfigKey  tests: gemini-scout-import
buildPrQueueRow  L31624-31635  function  calls: cleanPrNumber, queueTagFields  tests: hub-improvements-sweep, ops-queue-upgrade, queue-how-line, queue-v2 (+3)
queueTagFields  L31638-31644  function  calls: queueTagCanon  tests: queue-v4, queue-v5
