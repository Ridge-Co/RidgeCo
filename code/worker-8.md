# worker-8 - worker.js lines 28086-31834
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

pmParseIds  L28086-28094  function  tests: pm-plans
pmTargetsAfter  L28096-28102  function  tests: pm-plans
pmFindDuplicate  L28104-28107  function  tests: pm-plans
pmPreviewVisits  L28109-28117  function  calls: recurDayNum, recurNextOccurrences, recurIsTrue  tests: pm-plans
pmSanitizePlan  L28119-28136  function  calls: pmParseIds, recurIsTrue  tests: pm-plans
pmLogLine  L28137-28137  function  calls: recurEtDateISO  tests: pm-plans
pmAppendLog  L28138-28138  function  tests: pm-plans
pmEnsureTabs  L28141-28149  function async  tabs: PM_Enrollments, PM_Plans  calls: ensureTab, ensureColumns, recurEnsureCols  tests: pm-plans
pmReadTab  L28151-28154  function async  calls: pmEnsureTabs, fetchTab, pmFail
pmFail  L28155-28158  function async  calls: logTelemetry  tests: pm-plans
pmListPlans  L28161-28164  function async  tabs: PM_Plans  calls: pmReadTab, json
pmListEnrollments  L28166-28180  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, recurEtDateISO, pmParseIds, pmPreviewVisits
pmSavePlan  L28184-28210  function async  tabs: PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmSanitizePlan, addRow, invalidateTabCache, updateRowVerified, logTelemetry
pmSeasonalPack  L28213-28235  function async  tabs: WO_Templates  calls: pmEnsureTabs, pmFail, json, fetchTab, recurEtDateISO, recurSanitizeTemplateFields, addRow, invalidateTabCache  tests: pm-plans
pmEnrollContext  L28237-28249  function async  tabs: PM_Enrollments, PM_Plans, WO_Templates  calls: pmReadTab, json, fetchTab, pmFail, pmParseIds
pmEnrollPreview  L28252-28257  function async  calls: pmEnrollContext, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, json
pmEnroll  L28262-28284  function async  tabs: PM_Enrollments  calls: pmEnrollContext, json, pmFindDuplicate, pmPreviewVisits, recurEtDateISO, recurParseISO, pmLogLine, addRow, invalidateTabCache, fetchTab, pmFail, pmApplyTargets (+1)  tests: pm-plans
pmApplyTargets  L28287-28300  function async  tabs: WO_Templates  calls: invalidateTabCache, fetchTab, pmTargetsAfter, recurTargets, updateRowVerified, pmFail  tests: pm-plans
pmHalfState  L28301-28306  function async  tabs: PM_Enrollments  calls: updateRowVerified, pmFail, json  tests: pm-plans
pmSetStatus  L28309-28329  function async  tabs: PM_Enrollments  calls: json, pmReadTab, pmEnrollContext, pmApplyTargets, pmHalfState, updateRowVerified, recurEtDateISO, pmAppendLog, pmLogLine, pmFail
listWOSnippets  L28331-28333  function async  tabs: WO_Snippets  calls: json, fetchTab  tests: pm-plans
translateMessageQueue  L28346-28372  function async  tabs: Message_Queue  calls: json, ensureSmsInfra, fetchTab, translateText, logTelemetry  tests: scope-addons
skipMessageQueue  L28373-28384  function async  calls: json, updateMessageQueueRow  tests: append-id-race
tenantManualUpdate  L28391-28416  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: json, fetchTabs, findWO, tenantsForDispatch, isBackgroundWO, smsGatedSend, logWOAudit  tests: delivery-relay
sendCustomMessage  L28428-28478  function async  calls: json, fetchTabs, findWO, smsGatedSend, logSMS, softFail  tests: queue-v3
logSMS  L28483-28485  function async  calls: smsLogRecord  tests: sms-cost-d16, wo-duplicate
etTodayISO  L28493-28493  function  tests: digest-soft-failure, owner-summary, property-duplicate-sweep, property-toggles (+2)
etStamp  L28494-28494  function  tests: digest-soft-failure, repeat-units
nyOffsetMinutes  L28502-28510  function  tests: appointment-shift, delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep (+13)
etHour  L28511-28515  function  tests: delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep, estimate-sms (+16)
isQuietHoursNow  L28518-28522  function  calls: etHour  tests: fix-check, mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms (+8)
nextQuietHoursEnd  L28526-28536  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+7)
quietHoldUntil  L28539-28549  function  calls: etHour, nyOffsetMinutes  tests: mq-save-and-cron-storm, property-toggles, proposal-read-status-owner-sms, push-first (+2)
next9amET  L28555-28565  function  calls: etHour, nyOffsetMinutes  tests: vendor-nudges
daysAgoISO  L28566-28566  function  tests: digest-soft-failure, repeat-units
activeRows  L28567-28567  function  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
buildDigest  L28569-28655  function async  tabs: Properties, Selftest_Results, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: etTodayISO, fetchTabSoft, demoHide, activeRows, daysAgoISO, computeTelemetryMetrics, readTelemetryRows, softFail, fetchConfig, parseJsonCell, __meterDaily, reportFailure (+11)  tests: digest-email, digest-soft-failure, quota-digest, repeat-units (+2)
staleWos  L28662-28678  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, json  tests: repeat-units
repeatTradeOf  L28691-28696  function  calls: resolveTrade  tests: repeat-units
repeatFailureUnits  L28698-28720  function  calls: isHiddenBidCopy, repeatTradeOf  tests: repeat-units
repeatUnitsResponse  L28722-28730  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, repeatFailureUnits, demoHide, json  tests: repeat-units
digestSelftestLines  L28738-28751  function  tests: digest-email
digestAttentionLines  L28753-28760  function  calls: failSevRank  tests: digest-email
quotaDigestLine  L28763-28770  function  tests: digest-email, digest-soft-failure, quota-digest, repeat-units
formatDigestText  L28771-28830  function  calls: quotaDigestLine  tests: digest-email, digest-soft-failure, repeat-units
digestSmsOk  L28833-28833  function  tests: digest-email
deliverDigest  L28835-28847  function async  calls: fetchConfig, formatDigestText, sendSMS, deliverDigestEmail, digestSmsOk  tests: deliver-review-gate, digest-email, digest-soft-failure, quota-digest (+1)
deliverDigestEmail  L28852-28861  function async  calls: gmailSendEmail, _escHtml  tests: digest-email
digestResponse  L28863-28878  function async  calls: buildDigest, deliverDigest, logTelemetry, json, formatDigestText
ensureTab  L28888-28898  function async  calls: sheetsRequest, isMissingTabError  tests: activity-log, ai-bench, ar-paylink-failures, asset-recall (+47)
logTelemetry  L28916-28957  function async  tabs: Ops_Telemetry  calls: reportFailure, ensureTab, ensureColumns, addRow  tests: admin-share-attachments-smoke, ai-bench, ai-house-facts, append-id-race (+84)
telemetryLog  L28961-28967  function async  calls: logTelemetry, json
aiCreditResetForTests  L29012-29012  function
AiCreditPausedError.constructor  L29015-29015  class-method  tests: ai-bench
sheetsQuotaBusyError  L29018-29021  function  tests: asset-outlook, asset-registry, asset-seed-delivery, asset-warranty (+11)
sheetsQuotaBusyText  L29028-29044  function  calls: sheetsQuotaBusyError, one  tests: deposit-paid-who-to-pay, quota-calm
schedErrorsAreQuotaBusy  L29050-29052  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
aiCreditIsPausedError  L29053-29053  function  tests: ai-bench, idea-mint, invoice-draft-summary, vendor-invoice-extract (+1)
aiCreditClassify  L29057-29066  function
aiCreditStateFromRows  L29068-29071  function  calls: schedCell  tests: overnight-heartbeat
aiCreditPausedAtFromRows  L29073-29073  function  calls: aiCreditStateFromRows
aiCreditAlertDue  L29075-29082  function
aiCreditAlertText  L29084-29093  function
aiCreditCheck  L29097-29126  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, logTelemetry  tests: ai-bench, quota-busy-and-flag-retry, receipt-recon-rescan-guard, receipt-recon-scan-cap
aiCreditWriteKeys  L29128-29140  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell
aiCreditPausedMessage  L29141-29143  function
aiCreditPausedJson  L29145-29148  function  calls: json  tests: receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-judge-wire
aiFailOpenNote  L29151-29157  function async  calls: aiCreditIsPausedError, schedErrText, logTelemetry  tests: vendor-translation
aiCreditErrorTextIsOutage  L29160-29162  function  tests: recon-scan-config-error
aiCreditNotify  L29165-29182  function async  calls: adminNotify, schedErrText, schedCell, schedReadConfigRows, gmailSendEmail
aiCreditMaybeAlert  L29185-29207  function async  calls: aiCreditAlertDue, aiCreditWriteKeys, schedErrText, aiCreditAlertText, aiCreditNotify, logTelemetry, softFail
aiCreditTrip  L29210-29214  function  calls: aiCreditTripRun
aiCreditTripRun  L29215-29239  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, aiCreditMaybeAlert, aiCreditWriteKeys, logTelemetry
anthropicMessages  L29244-29268  function async  calls: aiCreditCheck, aiCreditPausedMessage, aiCreditClassify, aiCreditTrip  tests: estimate-translation, review-real-error, route-ai-prompt-cache, vendor-invoice-extract (+2)
aiCreditProbeCall  L29271-29278  function async  calls: anthropicMessages, aiCreditClassify, schedErrText
aiCreditResume  L29280-29284  function  calls: aiCreditResumeRun
aiCreditResumeRun  L29285-29305  function async  calls: aiCreditCheck, aiCreditProbeCall, logTelemetry, schedErrText, aiCreditWriteKeys
aiCreditResumeHandler  L29307-29310  function async  calls: aiCreditResume, json
aiCreditStatusOut  L29311-29314  function
aiCreditStatusHandler  L29316-29320  function async  calls: aiCreditCheck, json, aiCreditStatusOut
aiCreditHealthSummary  L29322-29326  function async  calls: aiCreditCheck
aiCreditSimulateHandler  L29330-29349  function async  calls: json, aiCreditWriteKeys, aiCreditResetForTests, anthropicMessages, aiCreditIsPausedError, schedErrText, aiCreditCheck, aiCreditStatusOut
aiCreditSchedPaused  L29353-29355  function
schedAiStep  L29357-29369  function async  calls: schedUnwrap, schedBadness, aiCreditIsPausedError, schedErrText  tests: qb-batch-and-reverse
schedRunAiCreditProbe  L29372-29392  function async  calls: aiCreditCheck, aiCreditResume, aiCreditNotify, aiCreditMaybeAlert
routeAIRetryable  L29458-29466  function  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAIFallbackEnabled  L29468-29474  function async  calls: fetchConfig  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAI  L29477-29560  function async  calls: routeAICall, routeAIValid, routeAIRetryable, routeAIFallbackEnabled, logTelemetry  tests: admin-items-summarize-test, ai-bench, ai-house-facts, asset-registry (+10)
routeAICall  L29562-29570  function async  calls: callGemini, callClaude  tests: admin-items-summarize-test, model-routing, selftest-ai-eval, vendor-invoice-extract
routeAITimeoutMs  L29573-29573  function  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAISignal  L29575-29575  function  calls: routeAITimeoutMs  tests: selftest-ai-eval, vendor-invoice-extract
routeAIFetchError  L29577-29582  function  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAIValid  L29587-29591  function  tests: admin-items-summarize-test, model-routing, selftest-ai-eval, vendor-invoice-extract
callGemini  L29594-29618  function async  calls: routeAISignal, routeAIFetchError  tests: admin-items-summarize-test, ai-bench, judge-write-gate, model-routing (+3)
callClaude  L29623-29656  function async  calls: anthropicMessages, routeAISignal, routeAIFetchError  tests: ai-bench, judge-write-gate, model-routing, route-ai-prompt-cache (+2)
modelRegistryInfo  L29660-29663  function  tests: client-quota-resilience, model-routing
judge  L29697-29753  function async  calls: judgePromptText, routeAI, logTelemetry  tests: ai-bench, judge-write-gate, plate-reader, statement-judge-wire (+1)
judgeRun  L29760-29770  function async  calls: judge, json
readTelemetryRows  L29784-29797  function async  tabs: Ops_Telemetry  calls: sheetsRequest, isMissingTabError  tests: digest-soft-failure, failure-alert-dead-man-switch, repeat-units, send-failure-reports
computeTelemetryMetrics  L29799-29847  function  tests: digest-soft-failure, repeat-units, telemetry-metrics-cost
llmReviewProposal  L29849-29885  function async  calls: anthropicMessages  tests: review-real-error
deliverReview  L29887-29909  function async  calls: fetchConfig, pct, sendSMS, deliverDigestEmail  tests: deliver-review-gate, digest-email, idea-mint
runWeeklyReview  L29911-29955  function async  tabs: Ops_Review_Log  calls: readTelemetryRows, computeTelemetryMetrics, llmReviewProposal, aiCreditIsPausedError, ideaMintReviewLine, sheetsRequest, deliverReview, ensureTab, ensureColumns, addRow, logTelemetry  tests: scheduler
opsApprove  L30043-30094  function async  tabs: Ops_Build_Queue  calls: json, queueTagCanon, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, findQueueMatch, queueResolveRisk, updateRow, addRow, queueTagFields  tests: ops-queue-build-trigger, ops-queue-scout-submit, ops-queue-upgrade, queue-how-line (+2)
opsQueueRead  L30096-30188  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, queueStuckInfo, queueBlockersRows, queueApplyBlockers, cleanPrNumber, ghPublicJson, queueChainHints, json, queuePageRows, queueLogRead, queueStepsParse (+2)  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
opsQueueUpdate  L30195-30249  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, snoozeUntilFromDays, cleanPrNumber, queueResolveRisk, updateRow  tests: ops-queue-upgrade, queue-v3
agentWrite  L30273-30326  function async  tabs: Ops_Build_Queue  calls: json, judge, ensureTab, ensureColumns, updateRow
queuePreparePlan  L30345-30361  function  calls: queueStageOf  tests: ops-queue-prepare, queue-v3-merge
opsQueuePrepare  L30363-30387  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, queuePreparePlan, updateRowVerified, reportFailure  tests: ops-queue-prepare
opsQueueStatus  L30398-30435  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, validateQueueStatusReport, queueHeldBy, queueBlockersRows, cleanPrNumber, updateRow  tests: ops-queue-upgrade, queue-v3
validateQueueStatusReport  L30444-30449  function  tests: ops-queue-build-trigger, ops-queue-upgrade
opsQueueStartBuild  L30459-30554  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, queueBlockersRows, isEligibleForStartBuild, queueHeldBy, col, buildStartBuildRoutineText  tests: bug-class-tripwires
isEligibleForStartBuild  L30560-30565  function  tests: ops-queue-build-trigger
buildStartBuildRoutineText  L30571-30611  function  tests: ops-queue-build-trigger, ops-queue-upgrade
validateScoutSubmitItems  L30617-30629  function  calls: cleanPrNumber, queueTagCanon  tests: hub-improvements-sweep, ops-queue-scout-submit, ops-queue-upgrade, queue-v3-merge (+1)
buildScoutQueueRow  L30638-30662  function  calls: queueTagFields  tests: failure-ledger, hub-improvements-sweep, idea-mint, ops-queue-scout-submit (+4)
geminiScoutValidate  L30674-30696  function  tests: gemini-scout-import
geminiScoutToQueueItem  L30698-30708  function  tests: gemini-scout-import
geminiScoutParseState  L30710-30716  function  tests: gemini-scout-import
geminiScoutImport  L30718-30763  function async  calls: json, schedReadConfigRows, geminiScoutParseState, schedCell, reportFailure, etDateString, geminiScoutValidate, opsQueueScoutSubmit, setConfigKey  tests: gemini-scout-import
buildPrQueueRow  L30767-30778  function  calls: cleanPrNumber, queueTagFields  tests: hub-improvements-sweep, ops-queue-upgrade, queue-how-line, queue-v2 (+3)
queueTagFields  L30781-30787  function  calls: queueTagCanon  tests: queue-v4, queue-v5
findQueuePrMatch  L30790-30800  function  calls: cleanPrNumber  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v2, queue-v3-merge (+2)
findQueueBriefPathMatch  L30803-30807  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
opsQueueScoutSubmit  L30830-30937  function async  tabs: Ops_Build_Queue, Ops_Review_Log  calls: validateScoutSubmitItems, json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, getShippedIndex, findQueuePrMatch, cleanPrNumber, buildPrQueueRow, addRow, findQueueBriefPathMatch (+4)  tests: council-drain, gemini-scout-import, hub-improvements-sweep, idea-mint (+3)
ideaMintTags  L30951-30959  function  tests: idea-mint
ideaMintWeekKey  L30964-30973  function  calls: schedEtParts  tests: idea-mint
ideaMintFixCandidates  L30976-30998  function  calls: failTrim  tests: idea-mint
ideaMintAdoptCandidates  L31001-31022  function  calls: failTrim  tests: idea-mint
ideaMintIsDup  L31025-31025  function  calls: findQueueMatch
ideaMintPlan  L31029-31050  function  calls: ideaMintIsDup, ideaMintFixCandidates, ideaMintAdoptCandidates  tests: idea-mint
ideaMintParseBuildOn  L31053-31061  function  calls: failTrim  tests: idea-mint, queue-how-line
ideaMintRun  L31065-31109  function async  tabs: Ops_Build_Queue, Ops_Review_Log  calls: ideaMintWeekKey, ensureColumns, sheetsRequest, failRowsToObjects, isMissingTabError, ghPublicJson, ideaMintFixCandidates, routeAI, ideaMintParseBuildOn, aiCreditIsPausedError, ideaMintPlan, ideaMintRecord (+2)  tests: idea-mint
ideaMintRecord  L31111-31118  function async  tabs: Ops_Review_Log  calls: addRow, logTelemetry
ideaMintReviewLine  L31120-31124  function  calls: ideaMintWeekKey  tests: idea-mint
queueTokens  L31135-31147  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueDice  L31150-31155  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueSimilarity  L31163-31176  function  calls: queueTokens, queueDice  tests: hub-improvements-sweep, ops-queue-upgrade
findQueueMatch  L31181-31193  function  calls: queueSimilarity  tests: fi-field-inspection, hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
isSnoozed  L31196-31199  function  tests: ops-queue-prepare, ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade (+6)
snoozeUntilFromDays  L31202-31208  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3-merge (+3)
buildShippedIndex  L31213-31223  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade
findShippedMatch  L31227-31238  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
getShippedIndex  L31242-31251  function async  calls: buildShippedIndex  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
prStateToBuildState  L31255-31260  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-how-line, queue-sync-github-401 (+4)
matchPrToItem  L31264-31272  function  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2 (+1)
cleanPrNumber  L31275-31278  function  tests: hub-improvements-sweep, ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade (+8)
githubTokenShape  L31289-31303  function async  tests: ops-queue-upgrade, queue-sync-github-401
ghErrText  L31305-31309  function async  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghTokenRejected  L31310-31313  function async  calls: githubTokenShape  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghPublicJson  L31314-31337  function async  calls: ghTokenRejected, ghErrText  tests: gh-public-json-403-token-fallback, hub-improvements-sweep, idea-mint, ops-queue-upgrade (+5)
updateQueueRowOrThrow  L31345-31349  function async  tabs: Ops_Build_Queue  calls: updateRow  tests: failure-ledger, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+3)
opsQueueSync  L31350-31469  function async  tabs: Ops_Build_Queue  calls: ensureTab, ensureColumns, sheetsRequest, queueStuckInfo, cleanPrNumber, queueStageOf, queueDeployStep, ghPublicJson, matchPrToItem, prStateToBuildState, queueSyncStageFields, updateQueueRowOrThrow (+7)  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+4)
queueLegacyStage  L31501-31509  function  calls: isSnoozed  tests: ops-queue-prepare, ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade (+6)
queueStageOf  L31513-31518  function  calls: queueLegacyStage  tests: ops-queue-prepare, ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade (+8)
queueStuckInfo  L31521-31527  function  calls: queueStageOf  tests: ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade, queue-how-line (+7)
queueLogAppend  L31530-31535  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3-merge (+3)
queueRiskGuard  L31585-31698  function  tests: queue-how-line, queue-v2, queue-v3
queueRiskGuardText  L31701-31705  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3
queueRowText  L31706-31709  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3
queueResolveRisk  L31714-31719  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3-merge (+3)
queueTagCanon  L31738-31747  function  tests: queue-v4, queue-v5
queueStepKey  L31750-31755  function  tests: queue-v4, queue-v5
queueStepsParse  L31758-31765  function  calls: queueStepKey  tests: queue-v4, queue-v5
queueStepsNormalize  L31770-31787  function  calls: queueStepKey  tests: queue-v4, queue-v5
queueStepsWithTicks  L31791-31801  function  calls: queueStepKey  tests: queue-v4, queue-v5
queueStepTick  L31806-31821  function  tests: queue-v4, queue-v5
queueValuesToObjects  L31824-31828  function  tests: queue-v2, queue-v4, queue-v5
queuePhaseInfo  L31831-31834  function  tests: queue-v3-merge, queue-v4
