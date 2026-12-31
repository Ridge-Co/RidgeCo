# worker-9 - worker.js lines 31647-35405
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

findQueuePrMatch  L31647-31657  function  calls: cleanPrNumber  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v2, queue-v3-merge (+2)
findQueueBriefPathMatch  L31660-31664  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
opsQueueScoutSubmit  L31687-31794  function async  tabs: Ops_Build_Queue, Ops_Review_Log  calls: validateScoutSubmitItems, json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, getShippedIndex, findQueuePrMatch, cleanPrNumber, buildPrQueueRow, addRow, findQueueBriefPathMatch (+4)  tests: council-drain, gemini-scout-import, hub-improvements-sweep, idea-mint (+3)
ideaMintTags  L31808-31816  function  tests: idea-mint
ideaMintWeekKey  L31821-31830  function  calls: schedEtParts  tests: idea-mint
ideaMintFixCandidates  L31833-31855  function  calls: failTrim  tests: idea-mint
ideaMintAdoptCandidates  L31858-31879  function  calls: failTrim  tests: idea-mint
ideaMintIsDup  L31882-31882  function  calls: findQueueMatch
ideaMintPlan  L31886-31907  function  calls: ideaMintIsDup, take, ideaMintFixCandidates, ideaMintAdoptCandidates  tests: idea-mint
ideaMintParseBuildOn  L31910-31918  function  calls: failTrim  tests: idea-mint, queue-how-line
ideaMintRun  L31922-31966  function async  tabs: Ops_Build_Queue, Ops_Review_Log  calls: ideaMintWeekKey, ensureColumns, sheetsRequest, failRowsToObjects, isMissingTabError, ghPublicJson, ideaMintFixCandidates, routeAI, ideaMintParseBuildOn, aiCreditIsPausedError, ideaMintPlan, ideaMintRecord (+2)  tests: idea-mint
ideaMintRecord  L31968-31975  function async  tabs: Ops_Review_Log  calls: addRow, logTelemetry
ideaMintReviewLine  L31977-31981  function  calls: ideaMintWeekKey  tests: idea-mint
queueTokens  L31992-32004  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueDice  L32007-32012  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueSimilarity  L32020-32033  function  calls: queueTokens, queueDice  tests: hub-improvements-sweep, ops-queue-upgrade
findQueueMatch  L32038-32050  function  calls: queueSimilarity  tests: fi-field-inspection, hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
isSnoozed  L32053-32056  function  tests: ops-queue-prepare, ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade (+6)
snoozeUntilFromDays  L32059-32065  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3-merge (+3)
buildShippedIndex  L32070-32080  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade
findShippedMatch  L32084-32095  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
getShippedIndex  L32099-32108  function async  calls: buildShippedIndex  tests: hub-improvements-sweep, ops-queue-upgrade, queue-v3-merge
prStateToBuildState  L32112-32117  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-how-line, queue-sync-github-401 (+4)
matchPrToItem  L32121-32129  function  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2 (+1)
cleanPrNumber  L32132-32135  function  tests: hub-improvements-sweep, ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade (+8)
githubTokenShape  L32146-32160  function async  tests: ops-queue-upgrade, queue-sync-github-401
ghErrText  L32162-32166  function async  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghTokenRejected  L32167-32170  function async  calls: githubTokenShape  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghPublicJson  L32171-32194  function async  calls: ghTokenRejected, ghErrText  tests: gh-public-json-403-token-fallback, hub-improvements-sweep, idea-mint, ops-queue-upgrade (+5)
updateQueueRowOrThrow  L32202-32206  function async  tabs: Ops_Build_Queue  calls: updateRow  tests: failure-ledger, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+3)
opsQueueSync  L32207-32326  function async  tabs: Ops_Build_Queue  calls: ensureTab, ensureColumns, sheetsRequest, queueStuckInfo, cleanPrNumber, queueStageOf, queueDeployStep, ghPublicJson, matchPrToItem, prStateToBuildState, queueSyncStageFields, updateQueueRowOrThrow (+7)  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+4)
queueLegacyStage  L32358-32366  function  calls: isSnoozed  tests: ops-queue-prepare, ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade (+6)
queueStageOf  L32370-32375  function  calls: queueLegacyStage  tests: ops-queue-prepare, ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade (+8)
queueStuckInfo  L32378-32384  function  calls: queueStageOf  tests: ops-queue-read-all-active, ops-queue-slim-read, ops-queue-upgrade, queue-how-line (+7)
queueLogAppend  L32387-32392  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3-merge (+3)
queueRiskGuard  L32442-32555  function  tests: queue-how-line, queue-v2, queue-v3
queueRiskGuardText  L32558-32562  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3
queueRowText  L32563-32566  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3
queueResolveRisk  L32571-32576  function  tests: ops-queue-upgrade, queue-how-line, queue-v2, queue-v3-merge (+3)
queueTagCanon  L32595-32604  function  tests: queue-v4, queue-v5
queueStepKey  L32607-32612  function  tests: queue-v4, queue-v5
queueStepsParse  L32615-32622  function  calls: queueStepKey  tests: queue-v4, queue-v5
queueStepsNormalize  L32627-32644  function  calls: queueStepKey  tests: queue-v4, queue-v5
queueStepsWithTicks  L32648-32658  function  calls: queueStepKey  tests: queue-v4, queue-v5
queueStepTick  L32663-32678  function  tests: queue-v4, queue-v5
queueValuesToObjects  L32681-32685  function  tests: queue-v2, queue-v4, queue-v5
queuePhaseInfo  L32688-32691  function  tests: queue-v3-merge, queue-v4
queueChainHints  L32696-32712  function  calls: cleanPrNumber, queuePhaseInfo  tests: queue-v3-merge, queue-v4
queuePageRows  L32717-32728  function  tests: queue-v4
queueAttachPrItems  L32732-32749  function  calls: cleanPrNumber, queueStageOf  tests: queue-v2, queue-v4, queue-v5
queueOrphanPrItems  L32753-32771  function  calls: cleanPrNumber  tests: queue-v2, queue-v4, queue-v5
queueLogAppendRows  L32775-32784  function async  calls: ensureTab, ensureColumns, sheetsRequest, invalidateTabCache, queueValuesToObjects  tests: queue-v4, queue-v5
queueLogRead  L32785-32788  function async  calls: queueValuesToObjects, sheetsRequest, isMissingTabError  tests: queue-v4, queue-v5
queueTickId  L32789-32789  function  tests: queue-v4, queue-v5
queueStagePlan  L32795-33048  function  calls: queueStageOf, cleanPrNumber, queueResolveRisk, queueTagCanon, queueBlockerIds, queueCanHold, queueLogAppend, queueStepsParse, queueStepsNormalize, queueStepsWithTicks, queueStepTick, set (+1)  tests: queue-how-line, queue-v2, queue-v3-merge, queue-v3 (+2)
queueActorOf  L33051-33057  function  tests: queue-how-line, queue-v2, queue-v3
opsQueueStage  L33065-33155  function async  tabs: Ops_Build_Queue  calls: json, queueLogRead, ensureColumns, sheetsRequest, idColIndex, queueBlockersRows, queueHeldBy, queueStagePlan, ghPublicJson, col, queueTickId, queueLogAppendRows (+2)  tests: queue-v2, queue-v4, queue-v5
queueBlockerIds  L33168-33168  function  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
queueHeldBy  L33171-33175  function  calls: queueBlockerIds  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
queueCanHold  L33178-33178  function  calls: cleanPrNumber  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
queueApplyBlockers  L33181-33189  function  calls: queueHeldBy, queueCanHold  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
queueTotals  L33192-33196  function  tests: queue-v4, queue-v5
queueLearned  L33199-33208  function  tests: queue-v4, queue-v5
diMergePr  L33211-33215  function  tests: queue-v4, queue-v5
queueBlockersRows  L33218-33224  function async  tabs: Queue_Blockers  calls: queueValuesToObjects, sheetsRequest, isMissingTabError  tests: queue-v2, queue-v4, queue-v5
queueBlockersGet  L33227-33238  function async  tabs: Ops_Build_Queue  calls: queueBlockersRows, queueValuesToObjects, sheetsRequest, queueStageOf, queueBlockerIds, json, queueLearned  tests: queue-v5
queueBlockersWrite  L33241-33283  function async  tabs: Queue_Blockers  calls: json, ensureTab, ensureColumns, invalidateTabCache, sheetsRequest, queueBlockersRows, updateRow, reportFailure  tests: queue-v5
diStatusNorm  L33307-33310  function  tests: queue-v4, queue-v5
diLogState  L33313-33322  function  tests: queue-v4, queue-v5
diAnswerWaiting  L33325-33330  function  calls: diStatusNorm  tests: queue-v4, queue-v5
diLatestIso  L33334-33338  function  tests: queue-v4
diCardStuck  L33342-33357  function  calls: diStatusNorm, diAnswerWaiting  tests: queue-v4
diMirrorMerge  L33361-33410  function  calls: diStatusNorm, queueStepsNormalize, queueTagCanon, diLatestIso, tag, diAnswerWaiting, queueStepsWithTicks  tests: queue-v4
diCardView  L33413-33421  function  calls: queueStepsParse, queueStepsWithTicks, diCardStuck, diStatusNorm, diAnswerWaiting  tests: queue-v4
diAnswerPlan  L33425-33453  function  calls: diStatusNorm, queueStepsParse, queueStepsWithTicks, queueStepTick, diAnswerWaiting  tests: queue-v4, queue-v5
diCardsRead  L33456-33468  function async  tabs: Decision_Inbox_Mirror  calls: queueValuesToObjects, sheetsRequest, isMissingTabError, json, diLogState, queueLogRead, diStatusNorm, diCardView  tests: queue-v4
diMirrorWrite  L33471-33498  function async  tabs: Decision_Inbox_Mirror  calls: json, ensureTab, ensureColumns, invalidateTabCache, sheetsRequest, diLogState, queueLogRead, diMirrorMerge, queueValuesToObjects, col, reportFailure, diCardStuck  tests: queue-v4
diAnswerWrite  L33502-33569  function async  tabs: Decision_Inbox_Mirror, Ops_Build_Queue  calls: json, invalidateTabCache, queueValuesToObjects, sheetsRequest, isMissingTabError, diMergePr, diLogState, queueLogRead, diAnswerPlan, queueTickId, queueLogAppendRows, reportFailure (+4)  tests: queue-v4, queue-v5
opsQueueRiskCheck  L33574-33622  function async  tabs: Ops_Build_Queue  calls: json, cleanPrNumber, ghPublicJson, queueRiskGuard, queueRiskGuardText, ensureColumns, fetchTab, updateRow, reportFailure  tests: queue-v2, queue-v3
queueSyncStageFields  L33625-33646  function  calls: queueStageOf, queueLogAppend  tests: ops-queue-upgrade, queue-how-line, queue-sync-github-401, queue-sync-github-403 (+3)
queueDeployVerdict  L33650-33660  function  tests: ops-queue-upgrade, queue-v2, queue-v3
queueDeployStep  L33664-33683  function async  calls: buildVersion, queueDeployVerdict, cleanPrNumber, queueLogAppend, updateQueueRowOrThrow, reportFailure  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2 (+2)
schedRunQueueSync  L33687-33691  function async  calls: schedStep, opsQueueSync  tests: queue-v2
hubImpObjs  L33711-33715  function  tests: hub-improvements-sweep
hubImpPickNew  L33720-33734  function  tests: hub-improvements-sweep
hubImpQueueItem  L33738-33748  function  tests: hub-improvements-sweep
hubImpPlan  L33752-33822  function  calls: cleanPrNumber  tests: hub-improvements-sweep
hubImpUpdate  L33824-33827  function async  tabs: Hub_Improvements  calls: updateRow  tests: hub-improvements-sweep
hubImpAdd  L33828-33831  function async  tabs: Hub_Improvements  calls: addRow  tests: hub-improvements-sweep
hubImpReadBrettos  L33834-33845  function async  calls: getAccessToken, hubImpObjs  tests: hub-improvements-sweep
hubImpReadTasks  L33846-33851  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpReadApplied  L33853-33858  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpPull  L33861-33902  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, hubImpReadTasks, fetchTab, hubImpPickNew, hubImpAdd, opsQueueScoutSubmit  tests: hub-improvements-sweep, scheduler
hubImpReconcile  L33905-33940  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, fetchTab, hubImpReadApplied, cleanPrNumber, prStateToBuildState, ghPublicJson, hubImpPlan, hubImpUpdate  tests: hub-improvements-sweep, scheduler
opsTelemetryRead  L33952-33956  function async  calls: readTelemetryRows, json, computeTelemetryMetrics
opsReviewLogRead  L33960-33971  function async  tabs: Ops_Review_Log  calls: sheetsRequest, isMissingTabError, json
opsReviewRun  L33976-33979  function async  calls: json, runWeeklyReview
selftestAssertEndpoint  L34053-34130  function  tests: selftest
selftestCallEndpoint  L34137-34178  function async  tabs: Invoices, Keys, Master_Keys, Notification_Queue, Owners, Properties, Returns, SMS_Logs, Tenants, Units, Vendor_Requests, Vendors, Wishlist  calls: health, json, buildVersion, getConfig, getSheet, getWorkOrdersList, listVendorTaskRequests, listMessageQueue, listMessageTemplates, listVendorBills, qbReadyQueue, listReceiptQueue (+12)  tests: selftest
selftestRunOneEndpointCheck  L34181-34195  function async  calls: selftestCallEndpoint, selftestAssertEndpoint  tests: deploy-gate
selftestRunEndpointChecks  L34196-34200  function async  calls: selftestRunOneEndpointCheck
selftestCheckPinFormatAndDedup  L34208-34246  function  tests: demo-slots, selftest
selftestCheckWoDuplicateIds  L34252-34265  function  tests: selftest
selftestCheckPaymentSourceColumn  L34270-34273  function  tests: selftest
selftestSummarizeVendorBillsQbReachable  L34280-34289  function  tests: selftest
selftestRunGoldenChecks  L34291-34328  function async  tabs: Owner_Users, Owners, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, selftestCheckPinFormatAndDedup, fetchTab, selftestCheckWoDuplicateIds, sheetsRequest, selftestCheckPaymentSourceColumn, qbFindBills, selftestSummarizeVendorBillsQbReachable  tests: deploy-gate, selftest
selftestAggregateResults  L34332-34338  function  tests: deploy-gate, selftest-slice, selftest
selftestComposeDigest  L34342-34355  function  tests: deploy-gate, selftest-slice, selftest
selftestRecordResult  L34363-34372  function async  tabs: Selftest_Results  calls: ensureTab, ensureColumns, addRow  tests: deploy-gate, selftest-slice
selftestDeliverDigest  L34384-34400  function async  calls: fetchConfig, gmailSendEmail, _escHtml  tests: deploy-gate, selftest-slice
selftestTelemetryNotes  L34406-34418  function  tests: deploy-gate, selftest-slice
selftestFinish  L34423-34449  function async  calls: selftestAggregateResults, selftestComposeDigest, selftestDeliverDigest, schedErrText, selftestRecordResult, selftestTelemetryNotes, logTelemetry  tests: deploy-gate, selftest-slice
selftestRun  L34451-34459  function async  calls: selftestRunEndpointChecks, selftestRunGoldenChecks, selftestFinish  tests: selftest-slice, selftest
selftestReadProgress  L34477-34483  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: selftest-slice
selftestWriteProgress  L34484-34492  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: selftest-slice
selftestRunSlice  L34495-34529  function async  calls: now, selftestReadProgress, selftestWriteProgress, selftestRunOneEndpointCheck, selftestRunGoldenChecks, selftestFinish, schedErrText  tests: deploy-gate, selftest-slice
deployGateIsTransient  L34543-34545  function  tests: deploy-gate
deployGateVerdict  L34547-34551  function  calls: deployGateIsTransient  tests: deploy-gate
deployGateShortFailures  L34553-34555  function  tests: deploy-gate
deployGateRecord  L34557-34566  function async  tabs: Deploy_Gate_Log  calls: ensureTab, ensureColumns, addRow, deployGateShortFailures  tests: deploy-gate
selfTestDeployGate  L34569-34623  function async  calls: json, __cronEnv, buildVersion, selftestReadProgress, selftestWriteProgress, selftestRunOneEndpointCheck, deployGateIsTransient, selftestRunGoldenChecks, selftestRunSlice, deployGateShortFailures, deployGateVerdict, schedErrText  tests: deploy-gate, selftest-slice
selftestRunEndpoint  L34630-34632  function async  calls: json, selftestRun
maybeRunDailySelftest  L34638-34650  function async  tabs: Selftest_Results  calls: etHour, etTodayISO, fetchTab, isMissingTabError, selftestRunSlice  tests: failure-alert-dead-man-switch, scheduler, selftest
arAging  L34656-34690  function async  calls: qbAccessToken, qbApi, json
ownerSummaryDay  L34705-34712  function  tests: owner-summary
ownerSummaryNiceDate  L34714-34719  function  tests: owner-summary
ownerSummaryPrevMonth  L34721-34725  function  tests: owner-summary
ownerSummaryMonthLabel  L34726-34729  function  tests: owner-summary
ownerSummaryCollect  L34732-34755  function  calls: isHiddenBidCopy, woHiddenFromOwner, woJobLabel, ownerSummaryDay, row  tests: owner-summary, wo-who-gets-messages
ownerSummaryHtml  L34757-34772  function  calls: ownerSummaryNiceDate, section  tests: owner-summary
ownerSummaryScrub  L34775-34786  function  tests: owner-summary
ownerSummaryBuildDraft  L34789-34796  function  calls: ownerSummaryCollect, ownerSummaryScrub, ownerSummaryMonthLabel, ownerSummaryHtml  tests: owner-summary
ownerSummaryOn  L34797-34797  function  tests: owner-summary
ownerSummaryTabRows  L34799-34804  function async  tabs: Owner_Summaries  calls: ensureTab, ensureColumns, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryAddVerified  L34806-34814  function async  tabs: Owner_Summaries  calls: addRow, schedErrText, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryView  L34815-34820  function  calls: schedErrText  tests: owner-summary
ownerSummaryBuild  L34824-34865  function async  tabs: Owner_Summaries, Owners, Properties, Work_Orders  calls: etTodayISO, ownerSummaryPrevMonth, json, ensureColumns, invalidateTabCache, fetchTabs, ownerSummaryTabRows, ownerSummaryOn, ownerSummaryBuildDraft, updateRowVerified, ownerSummaryAddVerified, schedErrText (+1)  tests: owner-summary
ownerSummaryList  L34867-34873  function async  tabs: Owners  calls: ownerSummaryPrevMonth, etTodayISO, fetchTab, ownerSummaryTabRows, isStaging, json, ownerSummaryView  tests: owner-summary
ownerSummaryRowOrError  L34874-34879  function async  calls: ownerSummaryTabRows, json  tests: owner-summary
ownerSummarySave  L34881-34894  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified  tests: owner-summary
ownerSummarySkip  L34896-34902  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, updateRowVerified  tests: owner-summary
ownerSummaryTestSend  L34904-34915  function async  calls: ownerSummaryRowOrError, ownerSummaryScrub, json, fetchConfig, gmailSendEmail  tests: owner-summary
ownerSummarySend  L34918-34946  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified, gmailSendEmail, schedErrText, logTelemetry, reportFailure  tests: owner-summary, queue-v3
w9Threshold  L34958-34962  function  tests: w9-check
w9Enabled  L34963-34963  function  tests: w9-check
w9CheckCompute  L34966-34996  function  tests: w9-check
w9QbQueryAll  L34998-35008  function async  calls: qbApi
w9Check  L35010-35023  function async  tabs: Vendors  calls: etDateString, fetchConfig, w9Threshold, w9Enabled, fetchTab, qbAccessToken, w9QbQueryAll, w9CheckCompute, schedErrText  tests: config-cache, w9-check
w9CheckRoute  L35025-35028  function async  calls: w9Check, json  tests: w9-check
w9EmailText  L35030-35037  function  tests: w9-check
w9WeeklyStep  L35039-35048  function async  calls: w9Check, w9EmailText, logTelemetry, fetchConfig, gmailSendEmail, _escHtml  tests: w9-check
vendorOnboardingComplete  L35071-35082  function  tests: qbo-vendor-sync, vendor-onboarding
vendorDocDayNumber  L35091-35101  function  tests: vendor-doc-expiry
vendorDocDateWords  L35102-35106  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocOne  L35109-35116  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocStatus  L35120-35138  function  calls: vendorDocOne, vendorDocDateWords  tests: vendor-doc-expiry
vendorDocDigestLines  L35141-35151  function  calls: vendorDocStatus  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
assignVendorWithDocCheck  L35154-35175  function async  tabs: Vendors  calls: assignVendor, softFail, fetchTab, vendorDocStatus, etTodayISO, logWOAudit, json  tests: vendor-doc-expiry
vendorUpdateLoggingDocs  L35179-35201  function async  tabs: Vendors  calls: fetchTab, softFail, updateRow, logTelemetry, json  tests: vendor-doc-expiry
qbAddrToString  L35210-35215  function  tests: qbo-vendor-sync
qbVendorHubFields  L35218-35225  function  calls: qbAddrToString  tests: qbo-vendor-sync
vendorQboFillPlan  L35231-35244  function  calls: qbVendorHubFields, vendorOnboardingComplete  tests: qbo-vendor-sync
vendorQboMatch  L35248-35259  function  calls: qbMatchEntity  tests: qbo-vendor-sync
qbVendorFullList  L35263-35280  function async  calls: qbApi, qbFault
_landed  L35282-35284  function async
syncVendorsFromQbo  L35288-35364  function async  tabs: Vendors  calls: json, qbAccessToken, qbVendorFullList, fetchTab, ensureColumns, qbVendorDisplayName, vendorQboMatch, qbMappingClash, vendorQboFillPlan, vendorOnboardingComplete, updateRow, _landed (+2)
autoMatchVendorToQbo  L35370-35405  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, qbAccessToken, qbLookupExisting, qbMappingClash, logTelemetry, qbApi, qbFault, vendorQboFillPlan, ensureColumns, updateRow, _landed
