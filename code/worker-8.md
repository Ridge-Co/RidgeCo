# worker-8 - worker.js lines 27541-31642
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

repeatTradeOf  L27541-27546  function  calls: resolveTrade  tests: repeat-units
repeatFailureUnits  L27548-27570  function  calls: isHiddenBidCopy, repeatTradeOf  tests: repeat-units
repeatUnitsResponse  L27572-27580  function async  tabs: Work_Orders  calls: fetchTab, isMissingTabError, repeatFailureUnits, demoHide, json  tests: repeat-units
digestSelftestLines  L27588-27601  function  tests: digest-email
digestAttentionLines  L27603-27610  function  calls: failSevRank  tests: digest-email
quotaDigestLine  L27613-27620  function  tests: digest-email, digest-soft-failure, quota-digest, repeat-units
formatDigestText  L27621-27680  function  calls: quotaDigestLine  tests: digest-email, digest-soft-failure, repeat-units
digestSmsOk  L27683-27683  function  tests: digest-email
deliverDigest  L27685-27697  function async  calls: fetchConfig, formatDigestText, sendSMS, deliverDigestEmail, digestSmsOk  tests: deliver-review-gate, digest-email, digest-soft-failure, quota-digest (+1)
deliverDigestEmail  L27702-27711  function async  calls: gmailSendEmail, _escHtml  tests: digest-email
digestResponse  L27713-27728  function async  calls: buildDigest, deliverDigest, logTelemetry, json, formatDigestText
ensureTab  L27738-27748  function async  calls: sheetsRequest, isMissingTabError  tests: activity-log, ai-bench, asset-recall, asset-registry (+39)
logTelemetry  L27766-27807  function async  tabs: Ops_Telemetry  calls: reportFailure, ensureTab, ensureColumns, addRow  tests: admin-share-attachments-smoke, ai-bench, ai-house-facts, append-id-race (+80)
telemetryLog  L27811-27817  function async  calls: logTelemetry, json
aiCreditResetForTests  L27862-27862  function
AiCreditPausedError.constructor  L27865-27865  class-method  tests: ai-bench
sheetsQuotaBusyError  L27868-27871  function  tests: asset-outlook, asset-registry, asset-seed-delivery, asset-warranty (+10)
sheetsQuotaBusyText  L27878-27894  function  calls: sheetsQuotaBusyError  tests: deposit-paid-who-to-pay, quota-calm
schedErrorsAreQuotaBusy  L27900-27902  function  calls: sheetsQuotaBusyText  tests: deposit-paid-who-to-pay, quota-calm
aiCreditIsPausedError  L27903-27903  function  tests: ai-bench, idea-mint, invoice-draft-summary, vendor-invoice-extract (+1)
aiCreditClassify  L27907-27916  function
aiCreditStateFromRows  L27918-27921  function  calls: schedCell  tests: overnight-heartbeat
aiCreditPausedAtFromRows  L27923-27923  function  calls: aiCreditStateFromRows
aiCreditAlertDue  L27925-27932  function
aiCreditAlertText  L27934-27943  function
aiCreditCheck  L27947-27976  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, logTelemetry  tests: ai-bench, quota-busy-and-flag-retry, receipt-recon-rescan-guard, receipt-recon-scan-cap
aiCreditWriteKeys  L27978-27990  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell
aiCreditPausedMessage  L27991-27993  function
aiCreditPausedJson  L27995-27998  function  calls: json  tests: receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-judge-wire
aiFailOpenNote  L28001-28007  function async  calls: aiCreditIsPausedError, schedErrText, logTelemetry  tests: vendor-translation
aiCreditErrorTextIsOutage  L28010-28012  function  tests: recon-scan-config-error
aiCreditNotify  L28015-28032  function async  calls: adminNotify, schedErrText, schedCell, schedReadConfigRows, gmailSendEmail
aiCreditMaybeAlert  L28035-28057  function async  calls: aiCreditAlertDue, aiCreditWriteKeys, schedErrText, aiCreditAlertText, aiCreditNotify, logTelemetry, softFail
aiCreditTrip  L28060-28064  function  calls: aiCreditTripRun
aiCreditTripRun  L28065-28089  function async  calls: aiCreditStateFromRows, schedReadConfigRows, schedErrText, aiCreditMaybeAlert, aiCreditWriteKeys, logTelemetry
anthropicMessages  L28094-28118  function async  calls: aiCreditCheck, aiCreditPausedMessage, aiCreditClassify, aiCreditTrip  tests: estimate-translation, review-real-error, route-ai-prompt-cache, vendor-invoice-extract (+2)
aiCreditProbeCall  L28121-28128  function async  calls: anthropicMessages, aiCreditClassify, schedErrText
aiCreditResume  L28130-28134  function  calls: aiCreditResumeRun
aiCreditResumeRun  L28135-28155  function async  calls: aiCreditCheck, aiCreditProbeCall, logTelemetry, schedErrText, aiCreditWriteKeys
aiCreditResumeHandler  L28157-28160  function async  calls: aiCreditResume, json
aiCreditStatusOut  L28161-28164  function
aiCreditStatusHandler  L28166-28170  function async  calls: aiCreditCheck, json, aiCreditStatusOut
aiCreditHealthSummary  L28172-28176  function async  calls: aiCreditCheck
aiCreditSimulateHandler  L28180-28199  function async  calls: json, aiCreditWriteKeys, aiCreditResetForTests, anthropicMessages, aiCreditIsPausedError, schedErrText, aiCreditCheck, aiCreditStatusOut
aiCreditSchedPaused  L28203-28205  function
schedAiStep  L28207-28219  function async  calls: schedUnwrap, schedBadness, aiCreditIsPausedError, schedErrText  tests: qb-batch-and-reverse
schedRunAiCreditProbe  L28222-28242  function async  calls: aiCreditCheck, aiCreditResume, aiCreditNotify, aiCreditMaybeAlert
routeAIRetryable  L28308-28316  function  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAIFallbackEnabled  L28318-28324  function async  calls: fetchConfig  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAI  L28327-28408  function async  calls: routeAICall, routeAIValid, routeAIRetryable, routeAIFallbackEnabled, logTelemetry  tests: admin-items-summarize-test, ai-bench, ai-house-facts, asset-registry (+9)
routeAICall  L28410-28418  function async  calls: callGemini, callClaude  tests: admin-items-summarize-test, model-routing, selftest-ai-eval, vendor-invoice-extract
routeAITimeoutMs  L28421-28421  function  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAISignal  L28423-28423  function  calls: routeAITimeoutMs  tests: selftest-ai-eval, vendor-invoice-extract
routeAIFetchError  L28425-28430  function  tests: model-routing, selftest-ai-eval, vendor-invoice-extract
routeAIValid  L28435-28439  function  tests: admin-items-summarize-test, model-routing, selftest-ai-eval, vendor-invoice-extract
callGemini  L28442-28463  function async  calls: routeAISignal, routeAIFetchError  tests: admin-items-summarize-test, ai-bench, judge-write-gate, model-routing (+3)
callClaude  L28468-28501  function async  calls: anthropicMessages, routeAISignal, routeAIFetchError  tests: ai-bench, judge-write-gate, model-routing, route-ai-prompt-cache (+2)
modelRegistryInfo  L28505-28508  function  tests: client-quota-resilience, model-routing
judge  L28542-28598  function async  calls: judgePromptText, routeAI, logTelemetry  tests: ai-bench, judge-write-gate, statement-judge-wire, who-to-pay-clearing
judgeRun  L28605-28615  function async  calls: judge, json
readTelemetryRows  L28629-28642  function async  tabs: Ops_Telemetry  calls: sheetsRequest, isMissingTabError  tests: digest-soft-failure, failure-alert-dead-man-switch, repeat-units, send-failure-reports
computeTelemetryMetrics  L28644-28684  function  tests: digest-soft-failure, repeat-units, telemetry-metrics-cost
llmReviewProposal  L28686-28722  function async  calls: anthropicMessages  tests: review-real-error
deliverReview  L28724-28746  function async  calls: fetchConfig, pct, sendSMS, deliverDigestEmail  tests: deliver-review-gate, digest-email, idea-mint
runWeeklyReview  L28748-28792  function async  tabs: Ops_Review_Log  calls: readTelemetryRows, computeTelemetryMetrics, llmReviewProposal, aiCreditIsPausedError, ideaMintReviewLine, sheetsRequest, deliverReview, ensureTab, ensureColumns, addRow, logTelemetry  tests: scheduler
opsApprove  L28867-28913  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, findQueueMatch, queueResolveRisk, updateRow, addRow  tests: ops-queue-build-trigger, ops-queue-scout-submit, ops-queue-upgrade, queue-v2
opsQueueRead  L28915-28963  function async  tabs: Ops_Build_Queue  calls: sheetsRequest, isMissingTabError, queueStuckInfo, cleanPrNumber, ghPublicJson, json  tests: ops-queue-read-all-active, queue-v2, queue-v3-merge, queue-v3
opsQueueUpdate  L28970-29024  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, snoozeUntilFromDays, cleanPrNumber, queueResolveRisk, updateRow  tests: ops-queue-upgrade, queue-v3
agentWrite  L29048-29097  function async  tabs: Ops_Build_Queue  calls: json, judge, ensureTab, ensureColumns, updateRow
queuePreparePlan  L29116-29132  function  calls: queueStageOf  tests: ops-queue-prepare, queue-v3-merge
opsQueuePrepare  L29134-29158  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, queuePreparePlan, updateRowVerified, reportFailure  tests: ops-queue-prepare
opsQueueStatus  L29169-29202  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, validateQueueStatusReport, cleanPrNumber, updateRow  tests: ops-queue-upgrade, queue-v3
validateQueueStatusReport  L29211-29216  function  tests: ops-queue-build-trigger, ops-queue-upgrade
opsQueueStartBuild  L29226-29318  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isEligibleForStartBuild, col, buildStartBuildRoutineText  tests: bug-class-tripwires
isEligibleForStartBuild  L29324-29329  function  tests: ops-queue-build-trigger
buildStartBuildRoutineText  L29335-29375  function  tests: ops-queue-build-trigger, ops-queue-upgrade
validateScoutSubmitItems  L29381-29390  function  calls: cleanPrNumber  tests: hub-improvements-sweep, ops-queue-scout-submit, ops-queue-upgrade, queue-v3-merge
buildScoutQueueRow  L29399-29421  function  tests: failure-ledger, hub-improvements-sweep, idea-mint, ops-queue-scout-submit (+2)
buildPrQueueRow  L29425-29435  function  calls: cleanPrNumber  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
findQueuePrMatch  L29438-29448  function  calls: cleanPrNumber  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
findQueueBriefPathMatch  L29451-29455  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
opsQueueScoutSubmit  L29478-29576  function async  tabs: Ops_Build_Queue, Ops_Review_Log  calls: validateScoutSubmitItems, json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, getShippedIndex, findQueuePrMatch, cleanPrNumber, buildPrQueueRow, addRow, findQueueBriefPathMatch (+4)  tests: hub-improvements-sweep, idea-mint, ops-queue-scout-submit, ops-queue-upgrade (+1)
ideaMintWeekKey  L29590-29599  function  calls: schedEtParts  tests: idea-mint
ideaMintFixCandidates  L29602-29623  function  calls: failTrim  tests: idea-mint
ideaMintAdoptCandidates  L29626-29646  function  calls: failTrim  tests: idea-mint
ideaMintIsDup  L29649-29649  function  calls: findQueueMatch
ideaMintPlan  L29653-29674  function  calls: ideaMintIsDup, ideaMintFixCandidates, ideaMintAdoptCandidates  tests: idea-mint
ideaMintParseBuildOn  L29677-29683  function  calls: failTrim  tests: idea-mint
ideaMintRun  L29687-29731  function async  tabs: Ops_Build_Queue, Ops_Review_Log  calls: ideaMintWeekKey, ensureColumns, sheetsRequest, failRowsToObjects, isMissingTabError, ghPublicJson, ideaMintFixCandidates, routeAI, ideaMintParseBuildOn, aiCreditIsPausedError, ideaMintPlan, ideaMintRecord (+1)  tests: idea-mint
ideaMintRecord  L29733-29740  function async  tabs: Ops_Review_Log  calls: addRow, logTelemetry
ideaMintReviewLine  L29742-29746  function  calls: ideaMintWeekKey  tests: idea-mint
queueTokens  L29757-29769  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueDice  L29772-29777  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueSimilarity  L29785-29798  function  calls: queueTokens, queueDice  tests: hub-improvements-sweep, ops-queue-upgrade
findQueueMatch  L29803-29815  function  calls: queueSimilarity  tests: fi-field-inspection, hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
isSnoozed  L29818-29821  function  tests: ops-queue-prepare, ops-queue-read-all-active, ops-queue-upgrade, queue-v2 (+2)
snoozeUntilFromDays  L29824-29830  function  tests: ops-queue-upgrade, queue-v2, queue-v3-merge, queue-v3
buildShippedIndex  L29835-29845  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade
findShippedMatch  L29849-29860  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
getShippedIndex  L29864-29873  function async  calls: buildShippedIndex  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
prStateToBuildState  L29877-29882  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+2)
matchPrToItem  L29886-29894  function  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2
cleanPrNumber  L29897-29900  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+3)
githubTokenShape  L29911-29925  function async  tests: ops-queue-upgrade, queue-sync-github-401
ghErrText  L29927-29931  function async  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghTokenRejected  L29932-29935  function async  calls: githubTokenShape  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghPublicJson  L29936-29959  function async  calls: ghTokenRejected, ghErrText  tests: gh-public-json-403-token-fallback, hub-improvements-sweep, idea-mint, ops-queue-upgrade (+4)
updateQueueRowOrThrow  L29967-29971  function async  tabs: Ops_Build_Queue  calls: updateRow  tests: failure-ledger, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+2)
opsQueueSync  L29972-30059  function async  tabs: Ops_Build_Queue  calls: ensureTab, ensureColumns, sheetsRequest, queueStuckInfo, cleanPrNumber, queueStageOf, queueDeployStep, ghPublicJson, matchPrToItem, prStateToBuildState, queueSyncStageFields, updateQueueRowOrThrow (+2)  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+3)
queueLegacyStage  L30090-30098  function  calls: isSnoozed  tests: ops-queue-prepare, ops-queue-read-all-active, ops-queue-upgrade, queue-v2 (+2)
queueStageOf  L30102-30107  function  calls: queueLegacyStage  tests: ops-queue-prepare, ops-queue-read-all-active, ops-queue-upgrade, queue-sync-github-401 (+4)
queueStuckInfo  L30110-30116  function  calls: queueStageOf  tests: ops-queue-read-all-active, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+3)
queueLogAppend  L30119-30124  function  tests: ops-queue-upgrade, queue-v2, queue-v3-merge, queue-v3
queueRiskGuard  L30174-30287  function  tests: queue-v2, queue-v3
queueRiskGuardText  L30290-30294  function  tests: ops-queue-upgrade, queue-v2, queue-v3
queueRowText  L30295-30298  function  tests: ops-queue-upgrade, queue-v2, queue-v3
queueResolveRisk  L30303-30308  function  tests: ops-queue-upgrade, queue-v2, queue-v3-merge, queue-v3
queueStagePlan  L30313-30490  function  calls: queueStageOf, cleanPrNumber, queueResolveRisk, set, snoozeUntilFromDays, queueLogAppend  tests: queue-v2, queue-v3-merge, queue-v3
queueActorOf  L30493-30499  function  tests: queue-v2, queue-v3
opsQueueStage  L30507-30575  function async  tabs: Ops_Build_Queue  calls: json, ensureColumns, sheetsRequest, idColIndex, queueStagePlan, ghPublicJson, col, invalidateTabCache, reportFailure  tests: queue-v2
opsQueueRiskCheck  L30580-30628  function async  tabs: Ops_Build_Queue  calls: json, cleanPrNumber, ghPublicJson, queueRiskGuard, queueRiskGuardText, ensureColumns, fetchTab, updateRow, reportFailure  tests: queue-v2, queue-v3
queueSyncStageFields  L30631-30652  function  calls: queueStageOf, queueLogAppend  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2 (+1)
queueDeployVerdict  L30656-30666  function  tests: ops-queue-upgrade, queue-v2, queue-v3
queueDeployStep  L30670-30689  function async  calls: buildVersion, queueDeployVerdict, cleanPrNumber, queueLogAppend, updateQueueRowOrThrow, reportFailure  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2 (+1)
schedRunQueueSync  L30693-30697  function async  calls: schedStep, opsQueueSync  tests: queue-v2
hubImpObjs  L30717-30721  function  tests: hub-improvements-sweep
hubImpPickNew  L30726-30740  function  tests: hub-improvements-sweep
hubImpQueueItem  L30744-30754  function  tests: hub-improvements-sweep
hubImpPlan  L30758-30828  function  calls: cleanPrNumber  tests: hub-improvements-sweep
hubImpUpdate  L30830-30833  function async  tabs: Hub_Improvements  calls: updateRow  tests: hub-improvements-sweep
hubImpAdd  L30834-30837  function async  tabs: Hub_Improvements  calls: addRow  tests: hub-improvements-sweep
hubImpReadBrettos  L30840-30851  function async  calls: getAccessToken, hubImpObjs  tests: hub-improvements-sweep
hubImpReadTasks  L30852-30857  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpReadApplied  L30859-30864  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpPull  L30867-30908  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, hubImpReadTasks, fetchTab, hubImpPickNew, hubImpAdd, opsQueueScoutSubmit  tests: hub-improvements-sweep, scheduler
hubImpReconcile  L30911-30946  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, fetchTab, hubImpReadApplied, cleanPrNumber, prStateToBuildState, ghPublicJson, hubImpPlan, hubImpUpdate  tests: hub-improvements-sweep, scheduler
opsTelemetryRead  L30958-30962  function async  calls: readTelemetryRows, json, computeTelemetryMetrics
opsReviewLogRead  L30966-30977  function async  tabs: Ops_Review_Log  calls: sheetsRequest, isMissingTabError, json
opsReviewRun  L30982-30985  function async  calls: json, runWeeklyReview
selftestAssertEndpoint  L31059-31136  function  tests: selftest
selftestCallEndpoint  L31143-31184  function async  tabs: Invoices, Keys, Master_Keys, Notification_Queue, Owners, Properties, Returns, SMS_Logs, Tenants, Units, Vendor_Requests, Vendors, Wishlist  calls: health, json, buildVersion, getConfig, getSheet, getWorkOrdersList, listVendorTaskRequests, listMessageQueue, listMessageTemplates, listVendorBills, qbReadyQueue, listReceiptQueue (+12)  tests: selftest
selftestRunOneEndpointCheck  L31187-31201  function async  calls: selftestCallEndpoint, selftestAssertEndpoint  tests: deploy-gate
selftestRunEndpointChecks  L31202-31206  function async  calls: selftestRunOneEndpointCheck
selftestCheckPinFormatAndDedup  L31214-31246  function  tests: demo-slots, selftest
selftestCheckWoDuplicateIds  L31252-31265  function  tests: selftest
selftestCheckPaymentSourceColumn  L31270-31273  function  tests: selftest
selftestSummarizeVendorBillsQbReachable  L31280-31289  function  tests: selftest
selftestRunGoldenChecks  L31291-31328  function async  tabs: Owner_Users, Owners, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, selftestCheckPinFormatAndDedup, fetchTab, selftestCheckWoDuplicateIds, sheetsRequest, selftestCheckPaymentSourceColumn, qbFindBills, selftestSummarizeVendorBillsQbReachable  tests: deploy-gate, selftest
selftestAggregateResults  L31332-31338  function  tests: deploy-gate, selftest-slice, selftest
selftestComposeDigest  L31342-31355  function  tests: deploy-gate, selftest-slice, selftest
selftestRecordResult  L31363-31372  function async  tabs: Selftest_Results  calls: ensureTab, ensureColumns, addRow  tests: deploy-gate, selftest-slice
selftestDeliverDigest  L31384-31400  function async  calls: fetchConfig, gmailSendEmail, _escHtml  tests: deploy-gate, selftest-slice
selftestTelemetryNotes  L31406-31418  function  tests: deploy-gate, selftest-slice
selftestFinish  L31423-31449  function async  calls: selftestAggregateResults, selftestComposeDigest, selftestDeliverDigest, schedErrText, selftestRecordResult, selftestTelemetryNotes, logTelemetry  tests: deploy-gate, selftest-slice
selftestRun  L31451-31459  function async  calls: selftestRunEndpointChecks, selftestRunGoldenChecks, selftestFinish  tests: selftest-slice, selftest
selftestReadProgress  L31474-31480  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: selftest-slice
selftestWriteProgress  L31481-31489  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: selftest-slice
selftestRunSlice  L31492-31523  function async  calls: now, selftestReadProgress, selftestWriteProgress, selftestRunOneEndpointCheck, selftestRunGoldenChecks, selftestFinish, schedErrText  tests: deploy-gate, selftest-slice
deployGateIsTransient  L31537-31539  function  tests: deploy-gate
deployGateVerdict  L31541-31545  function  calls: deployGateIsTransient  tests: deploy-gate
deployGateShortFailures  L31547-31549  function  tests: deploy-gate
deployGateRecord  L31551-31560  function async  tabs: Deploy_Gate_Log  calls: ensureTab, ensureColumns, addRow, deployGateShortFailures  tests: deploy-gate
selfTestDeployGate  L31563-31615  function async  calls: json, buildVersion, selftestReadProgress, selftestWriteProgress, selftestRunOneEndpointCheck, deployGateIsTransient, selftestRunGoldenChecks, selftestRunSlice, deployGateShortFailures, deployGateVerdict, schedErrText  tests: deploy-gate
selftestRunEndpoint  L31622-31624  function async  calls: json, selftestRun
maybeRunDailySelftest  L31630-31642  function async  tabs: Selftest_Results  calls: etHour, etTodayISO, fetchTab, isMissingTabError, selftestRunSlice  tests: failure-alert-dead-man-switch, scheduler, selftest
