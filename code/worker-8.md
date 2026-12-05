# worker-8 - worker.js lines 28102-32037
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

opsQueueStatus  L28102-28135  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, validateQueueStatusReport, cleanPrNumber, updateRow  tests: ops-queue-upgrade
validateQueueStatusReport  L28144-28149  function  tests: ops-queue-build-trigger, ops-queue-upgrade
opsQueueStartBuild  L28159-28251  function async  tabs: Ops_Build_Queue  calls: json, ensureTab, ensureColumns, sheetsRequest, isEligibleForStartBuild, col, buildStartBuildRoutineText  tests: bug-class-tripwires
isEligibleForStartBuild  L28257-28262  function  tests: ops-queue-build-trigger
buildStartBuildRoutineText  L28268-28308  function  tests: ops-queue-build-trigger, ops-queue-upgrade
validateScoutSubmitItems  L28314-28318  function  tests: hub-improvements-sweep, ops-queue-scout-submit, ops-queue-upgrade
buildScoutQueueRow  L28327-28347  function  tests: failure-ledger, hub-improvements-sweep, ops-queue-scout-submit, ops-queue-upgrade
opsQueueScoutSubmit  L28370-28455  function async  tabs: Ops_Build_Queue, Ops_Review_Log  calls: validateScoutSubmitItems, json, ensureTab, ensureColumns, sheetsRequest, isMissingTabError, getShippedIndex, findQueueMatch, buildScoutQueueRow, findShippedMatch, addRow, updateQueueRowOrThrow  tests: hub-improvements-sweep, ops-queue-scout-submit, ops-queue-upgrade
queueTokens  L28466-28478  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueDice  L28481-28486  function  tests: hub-improvements-sweep, ops-queue-upgrade, wo-similar
queueSimilarity  L28494-28507  function  calls: queueTokens, queueDice  tests: hub-improvements-sweep, ops-queue-upgrade
findQueueMatch  L28512-28524  function  calls: queueSimilarity  tests: fi-field-inspection, hub-improvements-sweep, ops-queue-upgrade
isSnoozed  L28527-28530  function  tests: ops-queue-read-all-active, ops-queue-upgrade, queue-v2
snoozeUntilFromDays  L28533-28539  function  tests: ops-queue-upgrade, queue-v2
buildShippedIndex  L28544-28554  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade
findShippedMatch  L28558-28569  function  calls: queueTokens  tests: hub-improvements-sweep, ops-queue-upgrade
getShippedIndex  L28573-28582  function async  calls: buildShippedIndex  tests: hub-improvements-sweep, ops-queue-upgrade
prStateToBuildState  L28586-28591  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
matchPrToItem  L28595-28603  function  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2
cleanPrNumber  L28606-28609  function  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
githubTokenShape  L28620-28634  function async  tests: ops-queue-upgrade, queue-sync-github-401
ghErrText  L28636-28640  function async  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghTokenRejected  L28641-28644  function async  calls: githubTokenShape  tests: gh-public-json-403-token-fallback, ops-queue-upgrade, queue-sync-github-401
ghPublicJson  L28645-28668  function async  calls: ghTokenRejected, ghErrText  tests: gh-public-json-403-token-fallback, hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401 (+2)
updateQueueRowOrThrow  L28676-28680  function async  tabs: Ops_Build_Queue  calls: updateRow  tests: failure-ledger, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
opsQueueSync  L28681-28768  function async  tabs: Ops_Build_Queue  calls: ensureTab, ensureColumns, sheetsRequest, queueStuckInfo, cleanPrNumber, queueStageOf, queueDeployStep, ghPublicJson, matchPrToItem, prStateToBuildState, queueSyncStageFields, updateQueueRowOrThrow (+2)  tests: hub-improvements-sweep, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+2)
queueLegacyStage  L28796-28804  function  calls: isSnoozed  tests: ops-queue-read-all-active, ops-queue-upgrade, queue-v2
queueStageOf  L28808-28813  function  calls: queueLegacyStage  tests: ops-queue-read-all-active, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
queueStuckInfo  L28816-28822  function  calls: queueStageOf  tests: ops-queue-read-all-active, ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403 (+1)
queueLogAppend  L28825-28830  function  tests: ops-queue-upgrade, queue-v2
queueRiskGuard  L28858-28881  function  tests: queue-v2
queueRiskGuardText  L28884-28888  function  tests: ops-queue-upgrade, queue-v2
queueRowText  L28889-28892  function  tests: ops-queue-upgrade, queue-v2
queueResolveRisk  L28896-28902  function  calls: queueRiskGuardText, queueRowText  tests: ops-queue-upgrade, queue-v2
queueStagePlan  L28907-29022  function  calls: queueStageOf, cleanPrNumber, queueResolveRisk, queueRiskGuardText, queueRowText, set, snoozeUntilFromDays, queueLogAppend  tests: queue-v2
queueActorOf  L29025-29031  function  tests: queue-v2
opsQueueStage  L29039-29107  function async  tabs: Ops_Build_Queue  calls: json, ensureColumns, sheetsRequest, idColIndex, queueStagePlan, ghPublicJson, col, invalidateTabCache, reportFailure  tests: queue-v2
opsQueueRiskCheck  L29112-29137  function async  calls: json, cleanPrNumber, ghPublicJson, queueRiskGuard, queueRiskGuardText  tests: queue-v2
queueSyncStageFields  L29140-29159  function  calls: queueStageOf, queueLogAppend  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2
queueDeployVerdict  L29163-29173  function  tests: ops-queue-upgrade, queue-v2
queueDeployStep  L29177-29195  function async  calls: buildVersion, queueDeployVerdict, cleanPrNumber, queueLogAppend, updateQueueRowOrThrow, reportFailure  tests: ops-queue-upgrade, queue-sync-github-401, queue-sync-github-403, queue-v2
schedRunQueueSync  L29199-29203  function async  calls: schedStep, opsQueueSync  tests: queue-v2
hubImpObjs  L29223-29227  function  tests: hub-improvements-sweep
hubImpPickNew  L29232-29246  function  tests: hub-improvements-sweep
hubImpQueueItem  L29250-29260  function  tests: hub-improvements-sweep
hubImpPlan  L29264-29334  function  calls: cleanPrNumber  tests: hub-improvements-sweep
hubImpUpdate  L29336-29339  function async  tabs: Hub_Improvements  calls: updateRow  tests: hub-improvements-sweep
hubImpAdd  L29340-29343  function async  tabs: Hub_Improvements  calls: addRow  tests: hub-improvements-sweep
hubImpReadBrettos  L29346-29357  function async  calls: getAccessToken, hubImpObjs  tests: hub-improvements-sweep
hubImpReadTasks  L29358-29363  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpReadApplied  L29365-29370  function async  calls: hubImpReadBrettos  tests: hub-improvements-sweep
hubImpPull  L29373-29414  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, hubImpReadTasks, fetchTab, hubImpPickNew, hubImpAdd, opsQueueScoutSubmit  tests: hub-improvements-sweep, scheduler
hubImpReconcile  L29417-29452  function async  tabs: Hub_Improvements, Ops_Build_Queue  calls: ensureTab, ensureColumns, fetchTab, hubImpReadApplied, cleanPrNumber, prStateToBuildState, ghPublicJson, hubImpPlan, hubImpUpdate  tests: hub-improvements-sweep, scheduler
opsTelemetryRead  L29464-29468  function async  calls: readTelemetryRows, json, computeTelemetryMetrics
opsReviewLogRead  L29472-29483  function async  tabs: Ops_Review_Log  calls: sheetsRequest, isMissingTabError, json
opsReviewRun  L29488-29491  function async  calls: json, runWeeklyReview
selftestAssertEndpoint  L29565-29642  function  tests: selftest
selftestCallEndpoint  L29649-29690  function async  tabs: Invoices, Keys, Master_Keys, Notification_Queue, Owners, Properties, Returns, SMS_Logs, Tenants, Units, Vendor_Requests, Vendors, Wishlist  calls: health, json, buildVersion, getConfig, getSheet, getWorkOrdersList, listVendorTaskRequests, listMessageQueue, listMessageTemplates, listVendorBills, qbReadyQueue, listReceiptQueue (+12)  tests: selftest
selftestRunOneEndpointCheck  L29693-29707  function async  calls: selftestCallEndpoint, selftestAssertEndpoint
selftestRunEndpointChecks  L29708-29712  function async  calls: selftestRunOneEndpointCheck
selftestCheckPinFormatAndDedup  L29720-29752  function  tests: demo-slots, selftest
selftestCheckWoDuplicateIds  L29758-29771  function  tests: selftest
selftestCheckPaymentSourceColumn  L29776-29779  function  tests: selftest
selftestSummarizeVendorBillsQbReachable  L29786-29795  function  tests: selftest
selftestRunGoldenChecks  L29797-29834  function async  tabs: Owner_Users, Owners, Tenants, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, selftestCheckPinFormatAndDedup, fetchTab, selftestCheckWoDuplicateIds, sheetsRequest, selftestCheckPaymentSourceColumn, qbFindBills, selftestSummarizeVendorBillsQbReachable  tests: selftest
selftestAggregateResults  L29838-29844  function  tests: selftest-slice, selftest
selftestComposeDigest  L29848-29861  function  tests: selftest-slice, selftest
selftestRecordResult  L29869-29878  function async  tabs: Selftest_Results  calls: ensureTab, ensureColumns, addRow  tests: selftest-slice
selftestDeliverDigest  L29890-29906  function async  calls: fetchConfig, gmailSendEmail, _escHtml  tests: selftest-slice
selftestTelemetryNotes  L29912-29924  function  tests: selftest-slice
selftestFinish  L29929-29949  function async  calls: selftestAggregateResults, selftestComposeDigest, selftestDeliverDigest, schedErrText, selftestRecordResult, logTelemetry, selftestTelemetryNotes  tests: selftest-slice
selftestRun  L29951-29959  function async  calls: selftestRunEndpointChecks, selftestRunGoldenChecks, selftestFinish  tests: selftest
selftestReadProgress  L29974-29979  function async  calls: schedCell, schedReadConfigRows, schedErrText  tests: selftest-slice
selftestWriteProgress  L29980-29987  function async  calls: schedReadConfigRows, schedFindRow, sheetsRequest, schedCell  tests: selftest-slice
selftestRunSlice  L29989-30019  function async  calls: now, selftestReadProgress, selftestWriteProgress, selftestRunOneEndpointCheck, selftestRunGoldenChecks, selftestFinish, schedErrText  tests: selftest-slice
selftestRunEndpoint  L30026-30028  function async  calls: json, selftestRun
maybeRunDailySelftest  L30034-30046  function async  tabs: Selftest_Results  calls: etHour, etTodayISO, fetchTab, isMissingTabError, selftestRunSlice  tests: failure-alert-dead-man-switch, scheduler, selftest
arAging  L30052-30086  function async  calls: qbAccessToken, qbApi, json
ownerSummaryDay  L30101-30108  function  tests: owner-summary
ownerSummaryNiceDate  L30110-30115  function  tests: owner-summary
ownerSummaryPrevMonth  L30117-30121  function  tests: owner-summary
ownerSummaryMonthLabel  L30122-30125  function  tests: owner-summary
ownerSummaryCollect  L30128-30151  function  calls: isHiddenBidCopy, woJobLabel, ownerSummaryDay, row  tests: owner-summary
ownerSummaryHtml  L30153-30168  function  calls: ownerSummaryNiceDate, section  tests: owner-summary
ownerSummaryScrub  L30171-30182  function  tests: owner-summary
ownerSummaryBuildDraft  L30185-30192  function  calls: ownerSummaryCollect, ownerSummaryScrub, ownerSummaryMonthLabel, ownerSummaryHtml  tests: owner-summary
ownerSummaryOn  L30193-30193  function  tests: owner-summary
ownerSummaryTabRows  L30195-30200  function async  tabs: Owner_Summaries  calls: ensureTab, ensureColumns, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryAddVerified  L30202-30210  function async  tabs: Owner_Summaries  calls: addRow, schedErrText, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryView  L30211-30216  function  calls: schedErrText  tests: owner-summary
ownerSummaryBuild  L30220-30261  function async  tabs: Owner_Summaries, Owners, Properties, Work_Orders  calls: etTodayISO, ownerSummaryPrevMonth, json, ensureColumns, invalidateTabCache, fetchTabs, ownerSummaryTabRows, ownerSummaryOn, ownerSummaryBuildDraft, updateRowVerified, ownerSummaryAddVerified, schedErrText (+1)  tests: owner-summary
ownerSummaryList  L30263-30269  function async  tabs: Owners  calls: ownerSummaryPrevMonth, etTodayISO, fetchTab, ownerSummaryTabRows, isStaging, json, ownerSummaryView  tests: owner-summary
ownerSummaryRowOrError  L30270-30275  function async  calls: ownerSummaryTabRows, json  tests: owner-summary
ownerSummarySave  L30277-30290  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified  tests: owner-summary
ownerSummarySkip  L30292-30298  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, updateRowVerified  tests: owner-summary
ownerSummaryTestSend  L30300-30311  function async  calls: ownerSummaryRowOrError, ownerSummaryScrub, json, fetchConfig, gmailSendEmail  tests: owner-summary
ownerSummarySend  L30314-30342  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified, gmailSendEmail, schedErrText, logTelemetry, reportFailure  tests: owner-summary
w9Threshold  L30354-30358  function  tests: w9-check
w9Enabled  L30359-30359  function  tests: w9-check
w9CheckCompute  L30362-30392  function  tests: w9-check
w9QbQueryAll  L30394-30404  function async  calls: qbApi
w9Check  L30406-30419  function async  tabs: Vendors  calls: etDateString, fetchConfig, w9Threshold, w9Enabled, fetchTab, qbAccessToken, w9QbQueryAll, w9CheckCompute, schedErrText  tests: w9-check
w9CheckRoute  L30421-30424  function async  calls: w9Check, json  tests: w9-check
w9EmailText  L30426-30433  function  tests: w9-check
w9WeeklyStep  L30435-30444  function async  calls: w9Check, w9EmailText, logTelemetry, fetchConfig, gmailSendEmail, _escHtml  tests: w9-check
vendorOnboardingComplete  L30467-30478  function  tests: qbo-vendor-sync, vendor-onboarding
vendorDocDayNumber  L30487-30497  function  tests: vendor-doc-expiry
vendorDocDateWords  L30498-30502  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocOne  L30505-30512  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocStatus  L30516-30534  function  calls: vendorDocOne, vendorDocDateWords  tests: vendor-doc-expiry
vendorDocDigestLines  L30537-30547  function  calls: vendorDocStatus  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
assignVendorWithDocCheck  L30550-30571  function async  tabs: Vendors  calls: assignVendor, softFail, fetchTab, vendorDocStatus, etTodayISO, logWOAudit, json  tests: vendor-doc-expiry
vendorUpdateLoggingDocs  L30575-30597  function async  tabs: Vendors  calls: fetchTab, softFail, updateRow, logTelemetry, json  tests: vendor-doc-expiry
qbAddrToString  L30606-30611  function  tests: qbo-vendor-sync
qbVendorHubFields  L30614-30621  function  calls: qbAddrToString  tests: qbo-vendor-sync
vendorQboFillPlan  L30627-30640  function  calls: qbVendorHubFields, vendorOnboardingComplete  tests: qbo-vendor-sync
vendorQboMatch  L30644-30655  function  calls: qbMatchEntity  tests: qbo-vendor-sync
qbVendorFullList  L30659-30676  function async  calls: qbApi, qbFault
_landed  L30678-30680  function async
syncVendorsFromQbo  L30684-30760  function async  tabs: Vendors  calls: json, qbAccessToken, qbVendorFullList, fetchTab, ensureColumns, qbVendorDisplayName, vendorQboMatch, qbMappingClash, vendorQboFillPlan, vendorOnboardingComplete, updateRow, _landed (+1)
autoMatchVendorToQbo  L30766-30801  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, qbAccessToken, qbLookupExisting, qbMappingClash, logTelemetry, qbApi, qbFault, vendorQboFillPlan, ensureColumns, updateRow, _landed
vendorQBOnboardingFields  L30812-30822  function  tests: vendor-onboarding
qbSyncVendorOnboardingFields  L30830-30851  function async  calls: vendorQBOnboardingFields, qbApi, qbFault, logTelemetry
vendorOnboardingStatus  L30856-30874  function async  tabs: Vendors  calls: json, fetchTab, vendorOnboardingComplete
vendorOnboardingGaps  L30879-30891  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, json
vendorCompleteOnboarding  L30899-30939  function async  tabs: Vendors  calls: json, ensureColumns, updateRow, fetchTab, qbVendorDisplayName, qbAccessToken, qbFindOrCreateVendor, logTelemetry, vendorOnboardingComplete
vendorPerfRows  L30947-30989  function  calls: vendorBillBillable  tests: vendor-suggest
vendorPerformance  L30990-31006  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, vendorPerfRows, json  tests: vendor-suggest
vendorTradeTokens  L31014-31016  function  tests: vendor-suggest
vendorSuggestWeights  L31017-31034  function  tests: vendor-suggest
rankVendorsForJob  L31036-31073  function  calls: vendorTradeTokens  tests: vendor-suggest
vendorSuggest  L31074-31102  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchConfig, json, fetchTabs, vendorSuggestWeights, vendorPerfRows, rankVendorsForJob, logTelemetry  tests: vendor-suggest
brettosTasksSummary  L31127-31178  function async  calls: json, getAccessToken
classifyArInvoice  L31191-31211  function  tests: ar-invoices
arHubContextIndex  L31222-31264  function  calls: act, ownerLabel  tests: ar-invoices-hub-context
arInvoices  L31266-31311  function async  tabs: Invoice_Review, Owners, Payment_Milestones, Properties, Scope_Signatures, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: qbAccessToken, qbApi, classifyArInvoice, fetchTabs, arHubContextIndex, logTelemetry, json  tests: ar-invoices-hub-context, sheets-quota-stale-serve
arRemind  L31324-31367  function async  tabs: AR_Reminders  calls: json, qbAccessToken, qbApi, qbBase, ensureTab, ensureColumns, addRow, softFail
buildArReportGroups  L31394-31426  function  tests: ar-report-core
arQboOwnerMap  L31429-31434  function async  tabs: Owners  calls: fetchTab
arReportRollup  L31438-31463  function async  calls: qbAccessToken, qbApi, qbListEntities, buildArReportGroups, arQboOwnerMap
arReportPreview  L31468-31472  function async  calls: arReportRollup, json
buildArReportEmailHtml  L31474-31492  function  tests: scope-proposal-send
buildScopeProposalEmailHtml  L31495-31504  function  tests: proposal-read-status-owner-sms, scope-proposal-send
arReportLinkToken  L31509-31515  function async  tabs: Owners  calls: ensureColumns, fetchTab, makeSessionToken
arReportLinkAuth  L31517-31525  function async  tabs: Owners  calls: verifySessionToken, fetchTab
arReportRevoke  L31529-31539  function async  tabs: Owners  calls: json, ensureColumns, fetchTab, updateRow
arReportSend  L31545-31588  function async  tabs: AR_Report_Log  calls: json, arReportRollup, arReportLinkToken, buildArReportEmailHtml, gmailSendEmail, ensureTab, addRow, softFail
arReportOptInList  L31590-31594  function async  tabs: AR_Report_OptIn  calls: fetchTab, isMissingTabError
arReportOptInRead  L31596-31599  function async  calls: arReportOptInList, json
arReportSetOptIn  L31602-31618  function async  tabs: AR_Report_OptIn, Owners  calls: json, ensureTab, fetchTab, softFail, updateRow, addRow  tests: read-fallbacks-failure-reports
arReportView  L31623-31643  function async  tabs: Invoice_Review, Work_Orders  calls: arReportLinkAuth, json, arReportRollup, fetchTab
arReportPayLink  L31651-31681  function async  calls: arReportLinkAuth, json, qbAccessToken, qbApi, qbListEntities, qbBase
runWeeklyArReport  L31686-31697  function async  calls: fetchConfig, arReportOptInList, arReportSend, logTelemetry  tests: scheduler
gmailRefreshCandidates  L31713-31719  function  tests: scope-rc-materials
gmailAccessToken  L31720-31748  function async  calls: fetchConfig, gmailRefreshCandidates  tests: insp-billing
gmailExpectedSender  L31760-31760  function
gmailCallbackUrl  L31761-31761  function
gmailIdTokenEmail  L31765-31772  function  tests: scope-rc-materials
gmailConnectUrl  L31773-31782  function async  calls: json, makeSessionToken, gmailCallbackUrl, gmailExpectedSender
gmailCallbackPage  L31783-31792  function  calls: esc
gmailOAuthCallback  L31793-31817  function async  calls: gmailCallbackPage, verifySessionToken, gmailCallbackUrl, gmailIdTokenEmail, gmailExpectedSender, setConfigKey, softFail  tests: auth-session-pin-failure-reports
gmailTokenCheck  L31820-31824  function async  calls: gmailAccessToken, json
isSecretConfigKey  L31839-31845  function  tests: config-redaction, scheduler
isConfigRedactionPlaceholder  L31846-31848  function  tests: config-redaction, scheduler
redactConfigForToken  L31853-31877  function  calls: isSecretConfigKey, isConfigRedactionPlaceholder  tests: config-redaction
scrubSecretsDeep  L31882-31896  function  tests: config-redaction
scrubResponseForProdReadToken  L31897-31908  function async  calls: scrubSecretsDeep  tests: config-redaction, portal-money-firewall
portalMoneyKeyForbidden  L31930-31936  function  tests: attachments-scope, portal-money-firewall
scrubPortalMoneyDeep  L31938-31950  function  calls: portalMoneyKeyForbidden  tests: attachments-scope, portal-money-firewall
scrubPortalMoney  L31951-31955  function  calls: scrubPortalMoneyDeep  tests: attachments-scope, portal-money-firewall
portalAudienceOf  L31956-31966  function async  calls: verifySessionToken  tests: portal-money-firewall
firewallPortalMoney  L31967-31990  function async  calls: portalAudienceOf, scrubPortalMoney, reportFailure  tests: portal-money-firewall
_utf8B64url  L31992-31996  function  tests: config-redaction, insp-billing, insp-booking, str-cal-impersonate (+3)
gmailSendEmail  L31998-32035  function async  calls: woSilentCheck, demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, _utf8B64url  tests: appointment-shift, delivery-relay, demo-guard, digest-email (+19)
_escHtml  L32037-32037  function  tests: digest-email, insp-billing, owner-summary, qb-batch-and-reverse (+5)
