# worker-9 - worker.js lines 31839-35760
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

queueChainHints  L31839-31855  function  calls: cleanPrNumber, queuePhaseInfo  tests: queue-v3-merge, queue-v4
queuePageRows  L31860-31871  function  tests: queue-v4
queueAttachPrItems  L31875-31892  function  calls: cleanPrNumber, queueStageOf  tests: queue-v4, queue-v5
queueOrphanPrItems  L31896-31914  function  calls: cleanPrNumber  tests: queue-v2, queue-v4, queue-v5
queueLogAppendRows  L31918-31927  function async  calls: ensureTab, ensureColumns, sheetsRequest, invalidateTabCache, queueValuesToObjects  tests: queue-v4, queue-v5
queueLogRead  L31928-31931  function async  calls: queueValuesToObjects, sheetsRequest, isMissingTabError  tests: queue-v4, queue-v5
queueTickId  L31932-31932  function  tests: queue-v4, queue-v5
queueStagePlan  L31938-32191  function  calls: queueStageOf, cleanPrNumber, queueResolveRisk, queueTagCanon, queueBlockerIds, queueCanHold, queueLogAppend, queueStepsParse, queueStepsNormalize, queueStepsWithTicks, queueStepTick, set (+1)  tests: queue-how-line, queue-v2, queue-v3-merge, queue-v3 (+2)
queueActorOf  L32194-32200  function  tests: queue-how-line, queue-v2, queue-v3
opsQueueStage  L32208-32298  function async  tabs: Ops_Build_Queue  calls: json, queueLogRead, ensureColumns, sheetsRequest, idColIndex, queueBlockersRows, queueHeldBy, queueStagePlan, ghPublicJson, col, queueTickId, queueLogAppendRows (+2)  tests: queue-v2, queue-v4, queue-v5
queueBlockerIds  L32311-32311  function  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
queueHeldBy  L32314-32318  function  calls: queueBlockerIds  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
queueCanHold  L32321-32321  function  calls: cleanPrNumber  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
queueApplyBlockers  L32324-32332  function  calls: queueHeldBy, queueCanHold  tests: ops-queue-read-all-active, ops-queue-slim-read, queue-v2, queue-v3-merge (+2)
queueTotals  L32335-32339  function  tests: queue-v4, queue-v5
queueLearned  L32342-32351  function  tests: queue-v4, queue-v5
diMergePr  L32354-32358  function  tests: queue-v4, queue-v5
queueBlockersRows  L32361-32367  function async  tabs: Queue_Blockers  calls: queueValuesToObjects, sheetsRequest, isMissingTabError  tests: queue-v2, queue-v4, queue-v5
queueBlockersGet  L32370-32381  function async  tabs: Ops_Build_Queue  calls: queueBlockersRows, queueValuesToObjects, sheetsRequest, queueStageOf, queueBlockerIds, json, queueLearned  tests: queue-v5
queueBlockersWrite  L32384-32426  function async  tabs: Queue_Blockers  calls: json, ensureTab, ensureColumns, invalidateTabCache, sheetsRequest, queueBlockersRows, updateRow, reportFailure  tests: queue-v5
diStatusNorm  L32450-32453  function  tests: queue-v4, queue-v5
diLogState  L32456-32465  function  tests: queue-v4, queue-v5
diAnswerWaiting  L32468-32473  function  calls: diStatusNorm  tests: queue-v4, queue-v5
diLatestIso  L32477-32481  function  tests: queue-v4
diCardStuck  L32485-32500  function  calls: diStatusNorm, diAnswerWaiting  tests: queue-v4
diMirrorMerge  L32504-32553  function  calls: diStatusNorm, queueStepsNormalize, queueTagCanon, diLatestIso, diAnswerWaiting, queueStepsWithTicks  tests: queue-v4
diCardView  L32556-32564  function  calls: queueStepsParse, queueStepsWithTicks, diCardStuck, diStatusNorm, diAnswerWaiting  tests: queue-v4
diAnswerPlan  L32568-32596  function  calls: diStatusNorm, queueStepsParse, queueStepsWithTicks, queueStepTick, diAnswerWaiting  tests: queue-v4, queue-v5
diCardsRead  L32599-32611  function async  tabs: Decision_Inbox_Mirror  calls: queueValuesToObjects, sheetsRequest, isMissingTabError, json, diLogState, queueLogRead, diStatusNorm, diCardView  tests: queue-v4
diMirrorWrite  L32614-32641  function async  tabs: Decision_Inbox_Mirror  calls: json, ensureTab, ensureColumns, invalidateTabCache, sheetsRequest, diLogState, queueLogRead, diMirrorMerge, queueValuesToObjects, col, reportFailure, diCardStuck  tests: queue-v4
diAnswerWrite  L32645-32712  function async  tabs: Decision_Inbox_Mirror, Ops_Build_Queue  calls: json, invalidateTabCache, queueValuesToObjects, sheetsRequest, isMissingTabError, diMergePr, diLogState, queueLogRead, diAnswerPlan, queueTickId, queueLogAppendRows, reportFailure (+4)  tests: queue-v4, queue-v5
opsQueueRiskCheck  L32717-32765  function async  tabs: Ops_Build_Queue  calls: json, cleanPrNumber, ghPublicJson, queueRiskGuard, queueRiskGuardText, ensureColumns, fetchTab, updateRow, reportFailure  tests: queue-v2, queue-v3
queueSyncStageFields  L32768-32789  function  calls: queueStageOf, queueLogAppend  tests: ops-queue-upgrade, queue-how-line, queue-sync-github-401, queue-sync-github-403 (+3)
queueDeployVerdict  L32793-32803  function  tests: ops-queue-upgrade, queue-v2, queue-v3
queueDeployStep  L32807-32826  function async  calls: buildVersion, queueDeployVerdict, cleanPrNumber, queueLogAppend, updateQueueRowOrThrow, reportFailure  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2 (+2)
schedRunQueueSync  L32830-32834  function async  calls: schedStep, opsQueueSync  tests: queue-v2
hubImpObjs  L32854-32858  function  tests: hub-improvements-sweep
hubImpPickNew  L32863-32877  function  tests: hub-improvements-sweep
hubImpQueueItem  L32881-32891  function  tests: hub-improvements-sweep
hubImpPlan  L32895-32965  function  calls: cleanPrNumber  tests: hub-improvements-sweep
hubImpUpdate  L32967-32970  function async  tabs: Hub_Improvements  calls: updateRow  tests: hub-improvements-sweep
hubImpAdd  L32971-32974  function async  tabs: Hub_Improvements  calls: addRow  tests: hub-improvements-sweep
hubImpReadBrettos  L32977-32988  function async  calls: getAccessToken, hubImpObjs  tests: hub-improvements-sweep
hubImpReadTasks  L32989-32994  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpReadApplied  L32996-33001  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpPull  L33004-33045  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, hubImpReadTasks, fetchTab, hubImpPickNew, hubImpAdd, opsQueueScoutSubmit  tests: hub-improvements-sweep, scheduler
hubImpReconcile  L33048-33083  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, fetchTab, hubImpReadApplied, cleanPrNumber, prStateToBuildState, ghPublicJson, hubImpPlan, hubImpUpdate  tests: hub-improvements-sweep, scheduler
opsTelemetryRead  L33095-33099  function async  calls: readTelemetryRows, json, computeTelemetryMetrics
opsReviewLogRead  L33103-33114  function async  tabs: Ops_Review_Log  calls: sheetsRequest, isMissingTabError, json
opsReviewRun  L33119-33122  function async  calls: json, runWeeklyReview
selftestAssertEndpoint  L33196-33273  function  tests: selftest
selftestCallEndpoint  L33280-33321  function async  tabs: Invoices, Keys, Master_Keys, Notification_Queue, Owners, Properties, Returns, SMS_Logs, Tenants, Units, Vendor_Requests, Vendors, Wishlist  calls: health, json, buildVersion, getConfig, getSheet, getWorkOrdersList, listVendorTaskRequests, listMessageQueue, listMessageTemplates, listVendorBills, qbReadyQueue, listReceiptQueue (+12)  tests: selftest
selftestRunOneEndpointCheck  L33324-33338  function async  calls: selftestCallEndpoint, selftestAssertEndpoint  tests: deploy-gate
selftestRunEndpointChecks  L33339-33343  function async  calls: selftestRunOneEndpointCheck
selftestCheckPinFormatAndDedup  L33351-33389  function  tests: demo-slots, selftest
selftestCheckWoDuplicateIds  L33395-33408  function  tests: selftest
selftestCheckPaymentSourceColumn  L33413-33416  function  tests: selftest
selftestSummarizeVendorBillsQbReachable  L33423-33432  function  tests: selftest
selftestRunGoldenChecks  L33434-33471  function async  tabs: Owner_Users, Owners, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, selftestCheckPinFormatAndDedup, fetchTab, selftestCheckWoDuplicateIds, sheetsRequest, selftestCheckPaymentSourceColumn, qbFindBills, selftestSummarizeVendorBillsQbReachable  tests: deploy-gate, selftest
selftestAggregateResults  L33475-33481  function  tests: deploy-gate, selftest-slice, selftest
selftestComposeDigest  L33485-33498  function  tests: deploy-gate, selftest-slice, selftest
selftestRecordResult  L33506-33515  function async  tabs: Selftest_Results  calls: ensureTab, ensureColumns, addRow  tests: deploy-gate, selftest-slice
selftestDeliverDigest  L33527-33543  function async  calls: fetchConfig, gmailSendEmail, _escHtml  tests: deploy-gate, selftest-slice
selftestTelemetryNotes  L33549-33561  function  tests: deploy-gate, selftest-slice
selftestFinish  L33566-33592  function async  calls: selftestAggregateResults, selftestComposeDigest, selftestDeliverDigest, schedErrText, selftestRecordResult, selftestTelemetryNotes, logTelemetry  tests: deploy-gate, selftest-slice
selftestRun  L33594-33602  function async  calls: selftestRunEndpointChecks, selftestRunGoldenChecks, selftestFinish  tests: selftest-slice, selftest
selftestReadProgress  L33617-33623  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: selftest-slice
selftestWriteProgress  L33624-33632  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: selftest-slice
selftestRunSlice  L33635-33666  function async  calls: now, selftestReadProgress, selftestWriteProgress, selftestRunOneEndpointCheck, selftestRunGoldenChecks, selftestFinish, schedErrText  tests: deploy-gate, selftest-slice
deployGateIsTransient  L33680-33682  function  tests: deploy-gate
deployGateVerdict  L33684-33688  function  calls: deployGateIsTransient  tests: deploy-gate
deployGateShortFailures  L33690-33692  function  tests: deploy-gate
deployGateRecord  L33694-33703  function async  tabs: Deploy_Gate_Log  calls: ensureTab, ensureColumns, addRow, deployGateShortFailures  tests: deploy-gate
selfTestDeployGate  L33706-33758  function async  calls: json, buildVersion, selftestReadProgress, selftestWriteProgress, selftestRunOneEndpointCheck, deployGateIsTransient, selftestRunGoldenChecks, selftestRunSlice, deployGateShortFailures, deployGateVerdict, schedErrText  tests: deploy-gate
selftestRunEndpoint  L33765-33767  function async  calls: json, selftestRun
maybeRunDailySelftest  L33773-33785  function async  tabs: Selftest_Results  calls: etHour, etTodayISO, fetchTab, isMissingTabError, selftestRunSlice  tests: failure-alert-dead-man-switch, scheduler, selftest
arAging  L33791-33825  function async  calls: qbAccessToken, qbApi, json
ownerSummaryDay  L33840-33847  function  tests: owner-summary
ownerSummaryNiceDate  L33849-33854  function  tests: owner-summary
ownerSummaryPrevMonth  L33856-33860  function  tests: owner-summary
ownerSummaryMonthLabel  L33861-33864  function  tests: owner-summary
ownerSummaryCollect  L33867-33890  function  calls: isHiddenBidCopy, woHiddenFromOwner, woJobLabel, ownerSummaryDay, row  tests: owner-summary, wo-who-gets-messages
ownerSummaryHtml  L33892-33907  function  calls: ownerSummaryNiceDate, section  tests: owner-summary
ownerSummaryScrub  L33910-33921  function  tests: owner-summary
ownerSummaryBuildDraft  L33924-33931  function  calls: ownerSummaryCollect, ownerSummaryScrub, ownerSummaryMonthLabel, ownerSummaryHtml  tests: owner-summary
ownerSummaryOn  L33932-33932  function  tests: owner-summary
ownerSummaryTabRows  L33934-33939  function async  tabs: Owner_Summaries  calls: ensureTab, ensureColumns, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryAddVerified  L33941-33949  function async  tabs: Owner_Summaries  calls: addRow, schedErrText, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryView  L33950-33955  function  calls: schedErrText  tests: owner-summary
ownerSummaryBuild  L33959-34000  function async  tabs: Owner_Summaries, Owners, Properties, Work_Orders  calls: etTodayISO, ownerSummaryPrevMonth, json, ensureColumns, invalidateTabCache, fetchTabs, ownerSummaryTabRows, ownerSummaryOn, ownerSummaryBuildDraft, updateRowVerified, ownerSummaryAddVerified, schedErrText (+1)  tests: owner-summary
ownerSummaryList  L34002-34008  function async  tabs: Owners  calls: ownerSummaryPrevMonth, etTodayISO, fetchTab, ownerSummaryTabRows, isStaging, json, ownerSummaryView  tests: owner-summary
ownerSummaryRowOrError  L34009-34014  function async  calls: ownerSummaryTabRows, json  tests: owner-summary
ownerSummarySave  L34016-34029  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified  tests: owner-summary
ownerSummarySkip  L34031-34037  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, updateRowVerified  tests: owner-summary
ownerSummaryTestSend  L34039-34050  function async  calls: ownerSummaryRowOrError, ownerSummaryScrub, json, fetchConfig, gmailSendEmail  tests: owner-summary
ownerSummarySend  L34053-34081  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified, gmailSendEmail, schedErrText, logTelemetry, reportFailure  tests: owner-summary, queue-v3
w9Threshold  L34093-34097  function  tests: w9-check
w9Enabled  L34098-34098  function  tests: w9-check
w9CheckCompute  L34101-34131  function  tests: w9-check
w9QbQueryAll  L34133-34143  function async  calls: qbApi
w9Check  L34145-34158  function async  tabs: Vendors  calls: etDateString, fetchConfig, w9Threshold, w9Enabled, fetchTab, qbAccessToken, w9QbQueryAll, w9CheckCompute, schedErrText  tests: w9-check
w9CheckRoute  L34160-34163  function async  calls: w9Check, json  tests: w9-check
w9EmailText  L34165-34172  function  tests: w9-check
w9WeeklyStep  L34174-34183  function async  calls: w9Check, w9EmailText, logTelemetry, fetchConfig, gmailSendEmail, _escHtml  tests: w9-check
vendorOnboardingComplete  L34206-34217  function  tests: qbo-vendor-sync, vendor-onboarding
vendorDocDayNumber  L34226-34236  function  tests: vendor-doc-expiry
vendorDocDateWords  L34237-34241  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocOne  L34244-34251  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocStatus  L34255-34273  function  calls: vendorDocOne, vendorDocDateWords  tests: vendor-doc-expiry
vendorDocDigestLines  L34276-34286  function  calls: vendorDocStatus  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
assignVendorWithDocCheck  L34289-34310  function async  tabs: Vendors  calls: assignVendor, softFail, fetchTab, vendorDocStatus, etTodayISO, logWOAudit, json  tests: vendor-doc-expiry
vendorUpdateLoggingDocs  L34314-34336  function async  tabs: Vendors  calls: fetchTab, softFail, updateRow, logTelemetry, json  tests: vendor-doc-expiry
qbAddrToString  L34345-34350  function  tests: qbo-vendor-sync
qbVendorHubFields  L34353-34360  function  calls: qbAddrToString  tests: qbo-vendor-sync
vendorQboFillPlan  L34366-34379  function  calls: qbVendorHubFields, vendorOnboardingComplete  tests: qbo-vendor-sync
vendorQboMatch  L34383-34394  function  calls: qbMatchEntity  tests: qbo-vendor-sync
qbVendorFullList  L34398-34415  function async  calls: qbApi, qbFault
_landed  L34417-34419  function async
syncVendorsFromQbo  L34423-34499  function async  tabs: Vendors  calls: json, qbAccessToken, qbVendorFullList, fetchTab, ensureColumns, qbVendorDisplayName, vendorQboMatch, qbMappingClash, vendorQboFillPlan, vendorOnboardingComplete, updateRow, _landed (+1)
autoMatchVendorToQbo  L34505-34540  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, qbAccessToken, qbLookupExisting, qbMappingClash, logTelemetry, qbApi, qbFault, vendorQboFillPlan, ensureColumns, updateRow, _landed
vendorQBOnboardingFields  L34551-34561  function  tests: vendor-onboarding
qbSyncVendorOnboardingFields  L34569-34590  function async  calls: vendorQBOnboardingFields, qbApi, qbFault, logTelemetry
vendorOnboardingStatus  L34595-34613  function async  tabs: Vendors  calls: json, fetchTab, vendorOnboardingComplete
vendorOnboardingGaps  L34618-34630  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, json
vendorCompleteOnboarding  L34638-34678  function async  tabs: Vendors  calls: json, ensureColumns, updateRow, fetchTab, qbVendorDisplayName, qbAccessToken, qbFindOrCreateVendor, logTelemetry, vendorOnboardingComplete
vendorPerfRows  L34686-34728  function  calls: vendorBillBillable  tests: vendor-suggest
vendorPerformance  L34729-34745  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, vendorPerfRows, json  tests: vendor-suggest
vendorTradeTokens  L34753-34755  function  tests: vendor-suggest
vendorSuggestWeights  L34756-34773  function  tests: vendor-suggest
rankVendorsForJob  L34775-34812  function  calls: vendorTradeTokens  tests: vendor-suggest
vendorSuggest  L34813-34841  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchConfig, json, fetchTabs, vendorSuggestWeights, vendorPerfRows, rankVendorsForJob, logTelemetry  tests: vendor-suggest
brettosTasksSummary  L34866-34917  function async  calls: json, getAccessToken
classifyArInvoice  L34930-34950  function  tests: ar-invoices
arHubContextIndex  L34961-35003  function  calls: act, ownerLabel  tests: ar-invoices-hub-context
arInvoices  L35005-35050  function async  tabs: Invoice_Review, Owners, Payment_Milestones, Properties, Scope_Signatures, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: qbAccessToken, qbApi, classifyArInvoice, fetchTabs, arHubContextIndex, logTelemetry, json  tests: ar-invoices-hub-context, sheets-quota-stale-serve
arReminderLog  L35064-35073  function async  tabs: AR_Reminders  calls: ensureColumns, addRow, softFail  tests: ar-paylink-failures, scope-auto-bill
arRemind  L35075-35119  function async  calls: json, qbAccessToken, qbApi, qbBase, arReminderLog  tests: ar-paylink-failures
buildArReportGroups  L35146-35178  function  tests: ar-report-core
arQboOwnerMap  L35181-35186  function async  tabs: Owners  calls: fetchTab
arReportRollup  L35190-35215  function async  calls: qbAccessToken, qbApi, qbListEntities, buildArReportGroups, arQboOwnerMap
arReportPreview  L35220-35224  function async  calls: arReportRollup, json
buildArReportEmailHtml  L35226-35244  function  tests: scope-proposal-send
buildScopeProposalEmailHtml  L35247-35258  function  tests: job-label, proposal-read-status-owner-sms, scope-proposal-send
arReportLinkToken  L35263-35269  function async  tabs: Owners  calls: ensureColumns, fetchTab, makeSessionToken
arReportLinkAuth  L35271-35279  function async  tabs: Owners  calls: verifySessionToken, fetchTab  tests: ar-paylink-failures
arReportRevoke  L35283-35293  function async  tabs: Owners  calls: json, ensureColumns, fetchTab, updateRow
arReportSend  L35299-35342  function async  tabs: AR_Report_Log  calls: json, arReportRollup, arReportLinkToken, buildArReportEmailHtml, gmailSendEmail, ensureTab, addRow, softFail  tests: queue-v3
arReportOptInList  L35344-35348  function async  tabs: AR_Report_OptIn  calls: fetchTab, isMissingTabError
arReportOptInRead  L35350-35353  function async  calls: arReportOptInList, json
arReportSetOptIn  L35356-35372  function async  tabs: AR_Report_OptIn, Owners  calls: json, ensureTab, fetchTab, softFail, updateRow, addRow  tests: read-fallbacks-failure-reports
arReportView  L35377-35397  function async  tabs: Invoice_Review, Work_Orders  calls: arReportLinkAuth, json, arReportRollup, fetchTab
arReportPayLink  L35405-35453  function async  calls: arReportLinkAuth, json, qbAccessToken, qbApi, softFail, qbListEntities, qbBase, arReminderLog  tests: ar-paylink-failures
runWeeklyArReport  L35458-35469  function async  calls: fetchConfig, arReportOptInList, arReportSend, logTelemetry  tests: scheduler
gmailRefreshCandidates  L35485-35491  function  tests: scope-rc-materials
gmailAccessToken  L35492-35518  function async  calls: fetchConfig, gmailRefreshCandidates, googleTokenPost  tests: google-token-retry, insp-billing
gmailExpectedSender  L35530-35530  function
gmailCallbackUrl  L35531-35531  function
gmailIdTokenEmail  L35535-35542  function  tests: scope-rc-materials
gmailConnectUrl  L35543-35552  function async  calls: json, makeSessionToken, gmailCallbackUrl, gmailExpectedSender
gmailCallbackPage  L35553-35562  function  calls: esc
gmailOAuthCallback  L35563-35587  function async  calls: gmailCallbackPage, verifySessionToken, gmailCallbackUrl, gmailIdTokenEmail, gmailExpectedSender, setConfigKey, softFail  tests: auth-session-pin-failure-reports, google-token-retry
gmailTokenCheck  L35590-35594  function async  calls: gmailAccessToken, json
isSecretConfigKey  L35609-35615  function  tests: config-redaction, scheduler
isConfigRedactionPlaceholder  L35616-35618  function  tests: config-redaction, scheduler
redactConfigForToken  L35623-35647  function  calls: isSecretConfigKey, isConfigRedactionPlaceholder  tests: config-redaction
scrubSecretsDeep  L35652-35666  function  tests: config-redaction
scrubResponseForProdReadToken  L35667-35678  function async  calls: scrubSecretsDeep  tests: config-redaction, portal-money-firewall
portalMoneyKeyForbidden  L35700-35706  function  tests: attachments-scope, portal-money-firewall
scrubPortalMoneyDeep  L35708-35720  function  calls: portalMoneyKeyForbidden  tests: attachments-scope, portal-money-firewall
scrubPortalMoney  L35721-35725  function  calls: scrubPortalMoneyDeep  tests: attachments-scope, portal-money-firewall
portalAudienceOf  L35726-35736  function async  calls: verifySessionToken  tests: portal-money-firewall
firewallPortalMoney  L35737-35760  function async  calls: portalAudienceOf, scrubPortalMoney, reportFailure  tests: portal-money-firewall
