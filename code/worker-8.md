# worker-8 - worker.js lines 28106-32041
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

opsQueueStatus  L28106-28139  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, validateQueueStatusReport, cleanPrNumber, updateRow  tests: ops-queue-upgrade
validateQueueStatusReport  L28148-28153  function  tests: ops-queue-build-trigger, ops-queue-upgrade
opsQueueStartBuild  L28163-28255  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isEligibleForStartBuild, col, buildStartBuildRoutineText  tests: bug-class-tripwires
isEligibleForStartBuild  L28261-28266  function  tests: ops-queue-build-trigger
buildStartBuildRoutineText  L28272-28312  function  tests: ops-queue-build-trigger, ops-queue-upgrade
validateScoutSubmitItems  L28318-28322  function  tests: hub-improvements-sweep, ops-queue-scout-submit, ops-queue-upgrade
buildScoutQueueRow  L28331-28351  function  tests: failure-ledger, hub-improvements-sweep, ops-queue-scout-submit, ops-queue-upgrade
opsQueueScoutSubmit  L28374-28459  function async  tabs: Ops_Build_Queue, Ops_Review_Log  calls: validateScoutSubmitItems, json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, getShippedIndex, findQueueMatch, buildScoutQueueRow, findShippedMatch, addRow, updateQueueRowOrThrow  tests: hub-improvements-sweep, ops-queue-scout-submit, ops-queue-upgrade
queueTokens  L28470-28482  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueDice  L28485-28490  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueSimilarity  L28498-28511  function  calls: queueTokens, queueDice  tests: hub-improvements-sweep, ops-queue-upgrade
findQueueMatch  L28516-28528  function  calls: queueSimilarity  tests: fi-field-inspection, hub-improvements-sweep, ops-queue-upgrade
isSnoozed  L28531-28534  function  tests: ops-queue-read-all-active, ops-queue-upgrade, queue-v2
snoozeUntilFromDays  L28537-28543  function  tests: ops-queue-upgrade, queue-v2
buildShippedIndex  L28548-28558  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade
findShippedMatch  L28562-28573  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade
getShippedIndex  L28577-28586  function async  calls: buildShippedIndex  tests: hub-improvements-sweep, ops-queue-upgrade
prStateToBuildState  L28590-28595  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
matchPrToItem  L28599-28607  function  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2
cleanPrNumber  L28610-28613  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
githubTokenShape  L28624-28638  function async  tests: ops-queue-upgrade, queue-sync-github-401
ghErrText  L28640-28644  function async  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghTokenRejected  L28645-28648  function async  calls: githubTokenShape  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghPublicJson  L28649-28672  function async  calls: ghTokenRejected, ghErrText  tests: gh-public-json-403-token-fallback, hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401 (+2)
updateQueueRowOrThrow  L28680-28684  function async  tabs: Ops_Build_Queue  calls: updateRow  tests: failure-ledger, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
opsQueueSync  L28685-28772  function async  tabs: Ops_Build_Queue  calls: ensureTab, ensureColumns, sheetsRequest, queueStuckInfo, cleanPrNumber, queueStageOf, queueDeployStep, ghPublicJson, matchPrToItem, prStateToBuildState, queueSyncStageFields, updateQueueRowOrThrow (+2)  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+2)
queueLegacyStage  L28800-28808  function  calls: isSnoozed  tests: ops-queue-read-all-active, ops-queue-upgrade, queue-v2
queueStageOf  L28812-28817  function  calls: queueLegacyStage  tests: ops-queue-read-all-active, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
queueStuckInfo  L28820-28826  function  calls: queueStageOf  tests: ops-queue-read-all-active, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
queueLogAppend  L28829-28834  function  tests: ops-queue-upgrade, queue-v2
queueRiskGuard  L28862-28885  function  tests: queue-v2
queueRiskGuardText  L28888-28892  function  tests: ops-queue-upgrade, queue-v2
queueRowText  L28893-28896  function  tests: ops-queue-upgrade, queue-v2
queueResolveRisk  L28900-28906  function  calls: queueRiskGuardText, queueRowText  tests: ops-queue-upgrade, queue-v2
queueStagePlan  L28911-29026  function  calls: queueStageOf, cleanPrNumber, queueResolveRisk, queueRiskGuardText, queueRowText, set, snoozeUntilFromDays, queueLogAppend  tests: queue-v2
queueActorOf  L29029-29035  function  tests: queue-v2
opsQueueStage  L29043-29111  function async  tabs: Ops_Build_Queue  calls: json, ensureColumns, sheetsRequest, idColIndex, queueStagePlan, ghPublicJson, col, invalidateTabCache, reportFailure  tests: queue-v2
opsQueueRiskCheck  L29116-29141  function async  calls: json, cleanPrNumber, ghPublicJson, queueRiskGuard, queueRiskGuardText  tests: queue-v2
queueSyncStageFields  L29144-29163  function  calls: queueStageOf, queueLogAppend  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2
queueDeployVerdict  L29167-29177  function  tests: ops-queue-upgrade, queue-v2
queueDeployStep  L29181-29199  function async  calls: buildVersion, queueDeployVerdict, cleanPrNumber, queueLogAppend, updateQueueRowOrThrow, reportFailure  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2
schedRunQueueSync  L29203-29207  function async  calls: schedStep, opsQueueSync  tests: queue-v2
hubImpObjs  L29227-29231  function  tests: hub-improvements-sweep
hubImpPickNew  L29236-29250  function  tests: hub-improvements-sweep
hubImpQueueItem  L29254-29264  function  tests: hub-improvements-sweep
hubImpPlan  L29268-29338  function  calls: cleanPrNumber  tests: hub-improvements-sweep
hubImpUpdate  L29340-29343  function async  tabs: Hub_Improvements  calls: updateRow  tests: hub-improvements-sweep
hubImpAdd  L29344-29347  function async  tabs: Hub_Improvements  calls: addRow  tests: hub-improvements-sweep
hubImpReadBrettos  L29350-29361  function async  calls: getAccessToken, hubImpObjs  tests: hub-improvements-sweep
hubImpReadTasks  L29362-29367  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpReadApplied  L29369-29374  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpPull  L29377-29418  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, hubImpReadTasks, fetchTab, hubImpPickNew, hubImpAdd, opsQueueScoutSubmit  tests: hub-improvements-sweep, scheduler
hubImpReconcile  L29421-29456  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, fetchTab, hubImpReadApplied, cleanPrNumber, prStateToBuildState, ghPublicJson, hubImpPlan, hubImpUpdate  tests: hub-improvements-sweep, scheduler
opsTelemetryRead  L29468-29472  function async  calls: readTelemetryRows, json, computeTelemetryMetrics
opsReviewLogRead  L29476-29487  function async  tabs: Ops_Review_Log  calls: sheetsRequest, isMissingTabError, json
opsReviewRun  L29492-29495  function async  calls: json, runWeeklyReview
selftestAssertEndpoint  L29569-29646  function  tests: selftest
selftestCallEndpoint  L29653-29694  function async  tabs: Invoices, Keys, Master_Keys, Notification_Queue, Owners, Properties, Returns, SMS_Logs, Tenants, Units, Vendor_Requests, Vendors, Wishlist  calls: health, json, buildVersion, getConfig, getSheet, getWorkOrdersList, listVendorTaskRequests, listMessageQueue, listMessageTemplates, listVendorBills, qbReadyQueue, listReceiptQueue (+12)  tests: selftest
selftestRunOneEndpointCheck  L29697-29711  function async  calls: selftestCallEndpoint, selftestAssertEndpoint
selftestRunEndpointChecks  L29712-29716  function async  calls: selftestRunOneEndpointCheck
selftestCheckPinFormatAndDedup  L29724-29756  function  tests: demo-slots, selftest
selftestCheckWoDuplicateIds  L29762-29775  function  tests: selftest
selftestCheckPaymentSourceColumn  L29780-29783  function  tests: selftest
selftestSummarizeVendorBillsQbReachable  L29790-29799  function  tests: selftest
selftestRunGoldenChecks  L29801-29838  function async  tabs: Owner_Users, Owners, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, selftestCheckPinFormatAndDedup, fetchTab, selftestCheckWoDuplicateIds, sheetsRequest, selftestCheckPaymentSourceColumn, qbFindBills, selftestSummarizeVendorBillsQbReachable  tests: selftest
selftestAggregateResults  L29842-29848  function  tests: selftest-slice, selftest
selftestComposeDigest  L29852-29865  function  tests: selftest-slice, selftest
selftestRecordResult  L29873-29882  function async  tabs: Selftest_Results  calls: ensureTab, ensureColumns, addRow  tests: selftest-slice
selftestDeliverDigest  L29894-29910  function async  calls: fetchConfig, gmailSendEmail, _escHtml  tests: selftest-slice
selftestTelemetryNotes  L29916-29928  function  tests: selftest-slice
selftestFinish  L29933-29953  function async  calls: selftestAggregateResults, selftestComposeDigest, selftestDeliverDigest, schedErrText, selftestRecordResult, logTelemetry, selftestTelemetryNotes  tests: selftest-slice
selftestRun  L29955-29963  function async  calls: selftestRunEndpointChecks, selftestRunGoldenChecks, selftestFinish  tests: selftest
selftestReadProgress  L29978-29983  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: selftest-slice
selftestWriteProgress  L29984-29991  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: selftest-slice
selftestRunSlice  L29993-30023  function async  calls: now, selftestReadProgress, selftestWriteProgress, selftestRunOneEndpointCheck, selftestRunGoldenChecks, selftestFinish, schedErrText  tests: selftest-slice
selftestRunEndpoint  L30030-30032  function async  calls: json, selftestRun
maybeRunDailySelftest  L30038-30050  function async  tabs: Selftest_Results  calls: etHour, etTodayISO, fetchTab, isMissingTabError, selftestRunSlice  tests: failure-alert-dead-man-switch, scheduler, selftest
arAging  L30056-30090  function async  calls: qbAccessToken, qbApi, json
ownerSummaryDay  L30105-30112  function  tests: owner-summary
ownerSummaryNiceDate  L30114-30119  function  tests: owner-summary
ownerSummaryPrevMonth  L30121-30125  function  tests: owner-summary
ownerSummaryMonthLabel  L30126-30129  function  tests: owner-summary
ownerSummaryCollect  L30132-30155  function  calls: isHiddenBidCopy, woJobLabel, ownerSummaryDay, row  tests: owner-summary
ownerSummaryHtml  L30157-30172  function  calls: ownerSummaryNiceDate, section  tests: owner-summary
ownerSummaryScrub  L30175-30186  function  tests: owner-summary
ownerSummaryBuildDraft  L30189-30196  function  calls: ownerSummaryCollect, ownerSummaryScrub, ownerSummaryMonthLabel, ownerSummaryHtml  tests: owner-summary
ownerSummaryOn  L30197-30197  function  tests: owner-summary
ownerSummaryTabRows  L30199-30204  function async  tabs: Owner_Summaries  calls: ensureTab, ensureColumns, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryAddVerified  L30206-30214  function async  tabs: Owner_Summaries  calls: addRow, schedErrText, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryView  L30215-30220  function  calls: schedErrText  tests: owner-summary
ownerSummaryBuild  L30224-30265  function async  tabs: Owner_Summaries, Owners, Properties, Work_Orders  calls: etTodayISO, ownerSummaryPrevMonth, json, ensureColumns, invalidateTabCache, fetchTabs, ownerSummaryTabRows, ownerSummaryOn, ownerSummaryBuildDraft, updateRowVerified, ownerSummaryAddVerified, schedErrText (+1)  tests: owner-summary
ownerSummaryList  L30267-30273  function async  tabs: Owners  calls: ownerSummaryPrevMonth, etTodayISO, fetchTab, ownerSummaryTabRows, isStaging, json, ownerSummaryView  tests: owner-summary
ownerSummaryRowOrError  L30274-30279  function async  calls: ownerSummaryTabRows, json  tests: owner-summary
ownerSummarySave  L30281-30294  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified  tests: owner-summary
ownerSummarySkip  L30296-30302  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, updateRowVerified  tests: owner-summary
ownerSummaryTestSend  L30304-30315  function async  calls: ownerSummaryRowOrError, ownerSummaryScrub, json, fetchConfig, gmailSendEmail  tests: owner-summary
ownerSummarySend  L30318-30346  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified, gmailSendEmail, schedErrText, logTelemetry, reportFailure  tests: owner-summary
w9Threshold  L30358-30362  function  tests: w9-check
w9Enabled  L30363-30363  function  tests: w9-check
w9CheckCompute  L30366-30396  function  tests: w9-check
w9QbQueryAll  L30398-30408  function async  calls: qbApi
w9Check  L30410-30423  function async  tabs: Vendors  calls: etDateString, fetchConfig, w9Threshold, w9Enabled, fetchTab, qbAccessToken, w9QbQueryAll, w9CheckCompute, schedErrText  tests: w9-check
w9CheckRoute  L30425-30428  function async  calls: w9Check, json  tests: w9-check
w9EmailText  L30430-30437  function  tests: w9-check
w9WeeklyStep  L30439-30448  function async  calls: w9Check, w9EmailText, logTelemetry, fetchConfig, gmailSendEmail, _escHtml  tests: w9-check
vendorOnboardingComplete  L30471-30482  function  tests: qbo-vendor-sync, vendor-onboarding
vendorDocDayNumber  L30491-30501  function  tests: vendor-doc-expiry
vendorDocDateWords  L30502-30506  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocOne  L30509-30516  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocStatus  L30520-30538  function  calls: vendorDocOne, vendorDocDateWords  tests: vendor-doc-expiry
vendorDocDigestLines  L30541-30551  function  calls: vendorDocStatus  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
assignVendorWithDocCheck  L30554-30575  function async  tabs: Vendors  calls: assignVendor, softFail, fetchTab, vendorDocStatus, etTodayISO, logWOAudit, json  tests: vendor-doc-expiry
vendorUpdateLoggingDocs  L30579-30601  function async  tabs: Vendors  calls: fetchTab, softFail, updateRow, logTelemetry, json  tests: vendor-doc-expiry
qbAddrToString  L30610-30615  function  tests: qbo-vendor-sync
qbVendorHubFields  L30618-30625  function  calls: qbAddrToString  tests: qbo-vendor-sync
vendorQboFillPlan  L30631-30644  function  calls: qbVendorHubFields, vendorOnboardingComplete  tests: qbo-vendor-sync
vendorQboMatch  L30648-30659  function  calls: qbMatchEntity  tests: qbo-vendor-sync
qbVendorFullList  L30663-30680  function async  calls: qbApi, qbFault
_landed  L30682-30684  function async
syncVendorsFromQbo  L30688-30764  function async  tabs: Vendors  calls: json, qbAccessToken, qbVendorFullList, fetchTab, ensureColumns, qbVendorDisplayName, vendorQboMatch, qbMappingClash, vendorQboFillPlan, vendorOnboardingComplete, updateRow, _landed (+1)
autoMatchVendorToQbo  L30770-30805  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, qbAccessToken, qbLookupExisting, qbMappingClash, logTelemetry, qbApi, qbFault, vendorQboFillPlan, ensureColumns, updateRow, _landed
vendorQBOnboardingFields  L30816-30826  function  tests: vendor-onboarding
qbSyncVendorOnboardingFields  L30834-30855  function async  calls: vendorQBOnboardingFields, qbApi, qbFault, logTelemetry
vendorOnboardingStatus  L30860-30878  function async  tabs: Vendors  calls: json, fetchTab, vendorOnboardingComplete
vendorOnboardingGaps  L30883-30895  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, json
vendorCompleteOnboarding  L30903-30943  function async  tabs: Vendors  calls: json, ensureColumns, updateRow, fetchTab, qbVendorDisplayName, qbAccessToken, qbFindOrCreateVendor, logTelemetry, vendorOnboardingComplete
vendorPerfRows  L30951-30993  function  calls: vendorBillBillable  tests: vendor-suggest
vendorPerformance  L30994-31010  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, vendorPerfRows, json  tests: vendor-suggest
vendorTradeTokens  L31018-31020  function  tests: vendor-suggest
vendorSuggestWeights  L31021-31038  function  tests: vendor-suggest
rankVendorsForJob  L31040-31077  function  calls: vendorTradeTokens  tests: vendor-suggest
vendorSuggest  L31078-31106  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchConfig, json, fetchTabs, vendorSuggestWeights, vendorPerfRows, rankVendorsForJob, logTelemetry  tests: vendor-suggest
brettosTasksSummary  L31131-31182  function async  calls: json, getAccessToken
classifyArInvoice  L31195-31215  function  tests: ar-invoices
arHubContextIndex  L31226-31268  function  calls: act, ownerLabel  tests: ar-invoices-hub-context
arInvoices  L31270-31315  function async  tabs: Invoice_Review, Owners, Payment_Milestones, Properties, Scope_Signatures, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: qbAccessToken, qbApi, classifyArInvoice, fetchTabs, arHubContextIndex, logTelemetry, json  tests: ar-invoices-hub-context, sheets-quota-stale-serve
arRemind  L31328-31371  function async  tabs: AR_Reminders  calls: json, qbAccessToken, qbApi, qbBase, ensureTab, ensureColumns, addRow, softFail
buildArReportGroups  L31398-31430  function  tests: ar-report-core
arQboOwnerMap  L31433-31438  function async  tabs: Owners  calls: fetchTab
arReportRollup  L31442-31467  function async  calls: qbAccessToken, qbApi, qbListEntities, buildArReportGroups, arQboOwnerMap
arReportPreview  L31472-31476  function async  calls: arReportRollup, json
buildArReportEmailHtml  L31478-31496  function  tests: scope-proposal-send
buildScopeProposalEmailHtml  L31499-31508  function  tests: proposal-read-status-owner-sms, scope-proposal-send
arReportLinkToken  L31513-31519  function async  tabs: Owners  calls: ensureColumns, fetchTab, makeSessionToken
arReportLinkAuth  L31521-31529  function async  tabs: Owners  calls: verifySessionToken, fetchTab
arReportRevoke  L31533-31543  function async  tabs: Owners  calls: json, ensureColumns, fetchTab, updateRow
arReportSend  L31549-31592  function async  tabs: AR_Report_Log  calls: json, arReportRollup, arReportLinkToken, buildArReportEmailHtml, gmailSendEmail, ensureTab, addRow, softFail
arReportOptInList  L31594-31598  function async  tabs: AR_Report_OptIn  calls: fetchTab, isMissingTabError
arReportOptInRead  L31600-31603  function async  calls: arReportOptInList, json
arReportSetOptIn  L31606-31622  function async  tabs: AR_Report_OptIn, Owners  calls: json, ensureTab, fetchTab, softFail, updateRow, addRow  tests: read-fallbacks-failure-reports
arReportView  L31627-31647  function async  tabs: Invoice_Review, Work_Orders  calls: arReportLinkAuth, json, arReportRollup, fetchTab
arReportPayLink  L31655-31685  function async  calls: arReportLinkAuth, json, qbAccessToken, qbApi, qbListEntities, qbBase
runWeeklyArReport  L31690-31701  function async  calls: fetchConfig, arReportOptInList, arReportSend, logTelemetry  tests: scheduler
gmailRefreshCandidates  L31717-31723  function  tests: scope-rc-materials
gmailAccessToken  L31724-31752  function async  calls: fetchConfig, gmailRefreshCandidates  tests: insp-billing
gmailExpectedSender  L31764-31764  function
gmailCallbackUrl  L31765-31765  function
gmailIdTokenEmail  L31769-31776  function  tests: scope-rc-materials
gmailConnectUrl  L31777-31786  function async  calls: json, makeSessionToken, gmailCallbackUrl, gmailExpectedSender
gmailCallbackPage  L31787-31796  function  calls: esc
gmailOAuthCallback  L31797-31821  function async  calls: gmailCallbackPage, verifySessionToken, gmailCallbackUrl, gmailIdTokenEmail, gmailExpectedSender, setConfigKey, softFail  tests: auth-session-pin-failure-reports
gmailTokenCheck  L31824-31828  function async  calls: gmailAccessToken, json
isSecretConfigKey  L31843-31849  function  tests: config-redaction, scheduler
isConfigRedactionPlaceholder  L31850-31852  function  tests: config-redaction, scheduler
redactConfigForToken  L31857-31881  function  calls: isSecretConfigKey, isConfigRedactionPlaceholder  tests: config-redaction
scrubSecretsDeep  L31886-31900  function  tests: config-redaction
scrubResponseForProdReadToken  L31901-31912  function async  calls: scrubSecretsDeep  tests: config-redaction, portal-money-firewall
portalMoneyKeyForbidden  L31934-31940  function  tests: attachments-scope, portal-money-firewall
scrubPortalMoneyDeep  L31942-31954  function  calls: portalMoneyKeyForbidden  tests: attachments-scope, portal-money-firewall
scrubPortalMoney  L31955-31959  function  calls: scrubPortalMoneyDeep  tests: attachments-scope, portal-money-firewall
portalAudienceOf  L31960-31970  function async  calls: verifySessionToken  tests: portal-money-firewall
firewallPortalMoney  L31971-31994  function async  calls: portalAudienceOf, scrubPortalMoney, reportFailure  tests: portal-money-firewall
_utf8B64url  L31996-32000  function  tests: config-redaction, insp-billing, insp-booking, str-cal-impersonate (+3)
gmailSendEmail  L32002-32039  function async  calls: woSilentCheck, demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, _utf8B64url  tests: appointment-shift, delivery-relay, demo-guard, digest-email (+19)
_escHtml  L32041-32041  function  tests: digest-email, insp-billing, owner-summary, qb-batch-and-reverse (+5)
