# worker-9 - worker.js lines 31648-35399
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

arAging  L31648-31682  function async  calls: qbAccessToken, qbApi, json
ownerSummaryDay  L31697-31704  function  tests: owner-summary
ownerSummaryNiceDate  L31706-31711  function  tests: owner-summary
ownerSummaryPrevMonth  L31713-31717  function  tests: owner-summary
ownerSummaryMonthLabel  L31718-31721  function  tests: owner-summary
ownerSummaryCollect  L31724-31747  function  calls: isHiddenBidCopy, woJobLabel, ownerSummaryDay, row  tests: owner-summary
ownerSummaryHtml  L31749-31764  function  calls: ownerSummaryNiceDate, section  tests: owner-summary
ownerSummaryScrub  L31767-31778  function  tests: owner-summary
ownerSummaryBuildDraft  L31781-31788  function  calls: ownerSummaryCollect, ownerSummaryScrub, ownerSummaryMonthLabel, ownerSummaryHtml  tests: owner-summary
ownerSummaryOn  L31789-31789  function  tests: owner-summary
ownerSummaryTabRows  L31791-31796  function async  tabs: Owner_Summaries  calls: ensureTab, ensureColumns, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryAddVerified  L31798-31806  function async  tabs: Owner_Summaries  calls: addRow, schedErrText, invalidateTabCache, fetchTab  tests: owner-summary
ownerSummaryView  L31807-31812  function  calls: schedErrText  tests: owner-summary
ownerSummaryBuild  L31816-31857  function async  tabs: Owner_Summaries, Owners, Properties, Work_Orders  calls: etTodayISO, ownerSummaryPrevMonth, json, ensureColumns, invalidateTabCache, fetchTabs, ownerSummaryTabRows, ownerSummaryOn, ownerSummaryBuildDraft, updateRowVerified, ownerSummaryAddVerified, schedErrText (+1)  tests: owner-summary
ownerSummaryList  L31859-31865  function async  tabs: Owners  calls: ownerSummaryPrevMonth, etTodayISO, fetchTab, ownerSummaryTabRows, isStaging, json, ownerSummaryView  tests: owner-summary
ownerSummaryRowOrError  L31866-31871  function async  calls: ownerSummaryTabRows, json  tests: owner-summary
ownerSummarySave  L31873-31886  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified  tests: owner-summary
ownerSummarySkip  L31888-31894  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, updateRowVerified  tests: owner-summary
ownerSummaryTestSend  L31896-31907  function async  calls: ownerSummaryRowOrError, ownerSummaryScrub, json, fetchConfig, gmailSendEmail  tests: owner-summary
ownerSummarySend  L31910-31938  function async  tabs: Owner_Summaries  calls: ownerSummaryRowOrError, json, ownerSummaryScrub, updateRowVerified, gmailSendEmail, schedErrText, logTelemetry, reportFailure  tests: owner-summary, queue-v3
w9Threshold  L31950-31954  function  tests: w9-check
w9Enabled  L31955-31955  function  tests: w9-check
w9CheckCompute  L31958-31988  function  tests: w9-check
w9QbQueryAll  L31990-32000  function async  calls: qbApi
w9Check  L32002-32015  function async  tabs: Vendors  calls: etDateString, fetchConfig, w9Threshold, w9Enabled, fetchTab, qbAccessToken, w9QbQueryAll, w9CheckCompute, schedErrText  tests: w9-check
w9CheckRoute  L32017-32020  function async  calls: w9Check, json  tests: w9-check
w9EmailText  L32022-32029  function  tests: w9-check
w9WeeklyStep  L32031-32040  function async  calls: w9Check, w9EmailText, logTelemetry, fetchConfig, gmailSendEmail, _escHtml  tests: w9-check
vendorOnboardingComplete  L32063-32074  function  tests: qbo-vendor-sync, vendor-onboarding
vendorDocDayNumber  L32083-32093  function  tests: vendor-doc-expiry
vendorDocDateWords  L32094-32098  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocOne  L32101-32108  function  calls: vendorDocDayNumber  tests: vendor-doc-expiry
vendorDocStatus  L32112-32130  function  calls: vendorDocOne, vendorDocDateWords  tests: vendor-doc-expiry
vendorDocDigestLines  L32133-32143  function  calls: vendorDocStatus  tests: digest-soft-failure, repeat-units, vendor-doc-expiry
assignVendorWithDocCheck  L32146-32167  function async  tabs: Vendors  calls: assignVendor, softFail, fetchTab, vendorDocStatus, etTodayISO, logWOAudit, json  tests: vendor-doc-expiry
vendorUpdateLoggingDocs  L32171-32193  function async  tabs: Vendors  calls: fetchTab, softFail, updateRow, logTelemetry, json  tests: vendor-doc-expiry
qbAddrToString  L32202-32207  function  tests: qbo-vendor-sync
qbVendorHubFields  L32210-32217  function  calls: qbAddrToString  tests: qbo-vendor-sync
vendorQboFillPlan  L32223-32236  function  calls: qbVendorHubFields, vendorOnboardingComplete  tests: qbo-vendor-sync
vendorQboMatch  L32240-32251  function  calls: qbMatchEntity  tests: qbo-vendor-sync
qbVendorFullList  L32255-32272  function async  calls: qbApi, qbFault
_landed  L32274-32276  function async
syncVendorsFromQbo  L32280-32356  function async  tabs: Vendors  calls: json, qbAccessToken, qbVendorFullList, fetchTab, ensureColumns, qbVendorDisplayName, vendorQboMatch, qbMappingClash, vendorQboFillPlan, vendorOnboardingComplete, updateRow, _landed (+1)
autoMatchVendorToQbo  L32362-32397  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, qbAccessToken, qbLookupExisting, qbMappingClash, logTelemetry, qbApi, qbFault, vendorQboFillPlan, ensureColumns, updateRow, _landed
vendorQBOnboardingFields  L32408-32418  function  tests: vendor-onboarding
qbSyncVendorOnboardingFields  L32426-32447  function async  calls: vendorQBOnboardingFields, qbApi, qbFault, logTelemetry
vendorOnboardingStatus  L32452-32470  function async  tabs: Vendors  calls: json, fetchTab, vendorOnboardingComplete
vendorOnboardingGaps  L32475-32487  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, json
vendorCompleteOnboarding  L32495-32535  function async  tabs: Vendors  calls: json, ensureColumns, updateRow, fetchTab, qbVendorDisplayName, qbAccessToken, qbFindOrCreateVendor, logTelemetry, vendorOnboardingComplete
vendorPerfRows  L32543-32585  function  calls: vendorBillBillable  tests: vendor-suggest
vendorPerformance  L32586-32602  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, vendorPerfRows, json  tests: vendor-suggest
vendorTradeTokens  L32610-32612  function  tests: vendor-suggest
vendorSuggestWeights  L32613-32630  function  tests: vendor-suggest
rankVendorsForJob  L32632-32669  function  calls: vendorTradeTokens  tests: vendor-suggest
vendorSuggest  L32670-32698  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchConfig, json, fetchTabs, vendorSuggestWeights, vendorPerfRows, rankVendorsForJob, logTelemetry  tests: vendor-suggest
brettosTasksSummary  L32723-32774  function async  calls: json, getAccessToken
classifyArInvoice  L32787-32807  function  tests: ar-invoices
arHubContextIndex  L32818-32860  function  calls: act, ownerLabel  tests: ar-invoices-hub-context
arInvoices  L32862-32907  function async  tabs: Invoice_Review, Owners, Payment_Milestones, Properties, Scope_Signatures, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: qbAccessToken, qbApi, classifyArInvoice, fetchTabs, arHubContextIndex, logTelemetry, json  tests: ar-invoices-hub-context, sheets-quota-stale-serve
arRemind  L32920-32963  function async  tabs: AR_Reminders  calls: json, qbAccessToken, qbApi, qbBase, ensureTab, ensureColumns, addRow, softFail
buildArReportGroups  L32990-33022  function  tests: ar-report-core
arQboOwnerMap  L33025-33030  function async  tabs: Owners  calls: fetchTab
arReportRollup  L33034-33059  function async  calls: qbAccessToken, qbApi, qbListEntities, buildArReportGroups, arQboOwnerMap
arReportPreview  L33064-33068  function async  calls: arReportRollup, json
buildArReportEmailHtml  L33070-33088  function  tests: scope-proposal-send
buildScopeProposalEmailHtml  L33091-33100  function  tests: proposal-read-status-owner-sms, scope-proposal-send
arReportLinkToken  L33105-33111  function async  tabs: Owners  calls: ensureColumns, fetchTab, makeSessionToken
arReportLinkAuth  L33113-33121  function async  tabs: Owners  calls: verifySessionToken, fetchTab
arReportRevoke  L33125-33135  function async  tabs: Owners  calls: json, ensureColumns, fetchTab, updateRow
arReportSend  L33141-33184  function async  tabs: AR_Report_Log  calls: json, arReportRollup, arReportLinkToken, buildArReportEmailHtml, gmailSendEmail, ensureTab, addRow, softFail  tests: queue-v3
arReportOptInList  L33186-33190  function async  tabs: AR_Report_OptIn  calls: fetchTab, isMissingTabError
arReportOptInRead  L33192-33195  function async  calls: arReportOptInList, json
arReportSetOptIn  L33198-33214  function async  tabs: AR_Report_OptIn, Owners  calls: json, ensureTab, fetchTab, softFail, updateRow, addRow  tests: read-fallbacks-failure-reports
arReportView  L33219-33239  function async  tabs: Invoice_Review, Work_Orders  calls: arReportLinkAuth, json, arReportRollup, fetchTab
arReportPayLink  L33247-33277  function async  calls: arReportLinkAuth, json, qbAccessToken, qbApi, qbListEntities, qbBase
runWeeklyArReport  L33282-33293  function async  calls: fetchConfig, arReportOptInList, arReportSend, logTelemetry  tests: scheduler
gmailRefreshCandidates  L33309-33315  function  tests: scope-rc-materials
gmailAccessToken  L33316-33342  function async  calls: fetchConfig, gmailRefreshCandidates, googleTokenPost  tests: google-token-retry, insp-billing
gmailExpectedSender  L33354-33354  function
gmailCallbackUrl  L33355-33355  function
gmailIdTokenEmail  L33359-33366  function  tests: scope-rc-materials
gmailConnectUrl  L33367-33376  function async  calls: json, makeSessionToken, gmailCallbackUrl, gmailExpectedSender
gmailCallbackPage  L33377-33386  function  calls: esc
gmailOAuthCallback  L33387-33411  function async  calls: gmailCallbackPage, verifySessionToken, gmailCallbackUrl, gmailIdTokenEmail, gmailExpectedSender, setConfigKey, softFail  tests: auth-session-pin-failure-reports, google-token-retry
gmailTokenCheck  L33414-33418  function async  calls: gmailAccessToken, json
isSecretConfigKey  L33433-33439  function  tests: config-redaction, scheduler
isConfigRedactionPlaceholder  L33440-33442  function  tests: config-redaction, scheduler
redactConfigForToken  L33447-33471  function  calls: isSecretConfigKey, isConfigRedactionPlaceholder  tests: config-redaction
scrubSecretsDeep  L33476-33490  function  tests: config-redaction
scrubResponseForProdReadToken  L33491-33502  function async  calls: scrubSecretsDeep  tests: config-redaction, portal-money-firewall
portalMoneyKeyForbidden  L33524-33530  function  tests: attachments-scope, portal-money-firewall
scrubPortalMoneyDeep  L33532-33544  function  calls: portalMoneyKeyForbidden  tests: attachments-scope, portal-money-firewall
scrubPortalMoney  L33545-33549  function  calls: scrubPortalMoneyDeep  tests: attachments-scope, portal-money-firewall
portalAudienceOf  L33550-33560  function async  calls: verifySessionToken  tests: portal-money-firewall
firewallPortalMoney  L33561-33584  function async  calls: portalAudienceOf, scrubPortalMoney, reportFailure  tests: portal-money-firewall
_utf8B64url  L33586-33590  function  tests: config-redaction, insp-billing, insp-booking, str-cal-impersonate (+3)
gmailSendEmail  L33592-33629  function async  calls: woSilentCheck, demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, _utf8B64url  tests: appointment-shift, delivery-relay, demo-guard, digest-email (+20)
_escHtml  L33631-33631  function  tests: digest-email, insp-billing, owner-summary, qb-batch-and-reverse (+5)
summarizeItemsCheap  L33638-33650  function async  calls: itemsSummarizePrompt, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: ai-bench
itemsSummarizePrompt  L33694-33696  function  tests: ai-bench, selftest-ai-eval
judgePromptText  L33698-33716  function  tests: ai-bench, judge-write-gate
aiBenchPrompt  L33718-33718  function  calls: itemsSummarizePrompt, judgePromptText
aiBenchCheck  L33720-33734  function  tests: ai-bench
aiBenchCost  L33736-33739  function  tests: ai-bench
aiBenchP50  L33740-33740  function
aiBenchSummarize  L33742-33756  function  calls: aiBenchP50  tests: ai-bench
adminAiBench  L33759-33814  function async  tabs: Ops_AI_Bench  calls: json, aiCreditCheck, aiBenchPrompt, callGemini, callClaude, aiBenchCheck, aiCreditIsPausedError, schedErrText, aiBenchCost, ensureTab, ensureColumns, sheetsRequest (+2)  tests: ai-bench
aiHouseFactsHits  L33826-33834  function  tests: ai-bench, ai-house-facts
aiHouseFactsText  L33837-33873  function  tests: ai-house-facts
aiHouseFacts  L33875-33884  function async  tabs: Properties, Units, Vendors  calls: fetchTabs, fetchConfig, aiHouseFactsText, aiHouseFactsHits  tests: ai-house-facts
aiHouseFactsSafe  L33886-33894  function async  calls: aiHouseFacts, schedErrText, logTelemetry  tests: ai-house-facts
aiCacheTest  L33897-33916  function async  calls: aiHouseFactsSafe, json, routeAI, schedErrText  tests: ai-house-facts
adminItemsSummarizeTest  L33935-33962  function async  calls: routeAICall, routeAIValid, json  tests: admin-items-summarize-test
backfillItemsSummary  L33969-33988  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, parseJsonCell, summarizeItemsCheap, updateRow, aiCreditIsPausedError  tests: json-cells-safe-failure-reports, qb-batch-and-reverse, scheduler
receiptsImageCheck  L33999-34026  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, softFail, _recoverReceiptSourceFile, json  tests: read-fallbacks-failure-reports
_recoverReceiptSourceFile  L34033-34041  function  tests: qb-batch-and-reverse, receipt-expense-path
qbBatchStatus  L34055-34060  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-recon-reassign-refund-search, receipt-split
qbBatchWaiting  L34062-34067  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbBatchSendable  L34070-34076  function  calls: qbBatchWaiting, qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchSubject  L34077-34077  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchWrite  L34079-34083  function async  tabs: Receipts  calls: updateRow  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchFresh  L34088-34092  function async  tabs: Receipts  calls: invalidateTabCache, fetchTab  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchStillDue  L34094-34098  function  calls: qbBatchSendable  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchClaimHeld  L34100-34103  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
sendReceiptsToQBEmail  L34115-34237  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchConfig, softFail, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchSendable, fetchTabSoft, qbBatchSubject, qbBatchFresh, qbBatchStillDue (+9)  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+1)
qbBatchHoursUntil  L34243-34249  function  calls: schedAtMinutes  tests: qb-batch-and-reverse
qbBatchEtDayMinutes  L34251-34261  function  tests: qb-batch-and-reverse
qbBatchListItem  L34263-34276  function  calls: qbBatchStatus  tests: qb-batch-and-reverse
qbBatchList  L34278-34303  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: fetchTab, json, fetchTabSoft, qbBatchWaiting, qbBatchListItem, qbBatchSubject, schedParseState, schedCell, schedReadConfigRows, schedEffective, qbBatchHoursUntil, schedEtParts (+1)  tests: qb-batch-and-reverse
qbBatchAction  L34306-34327  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchDeleteDone  L34329-34338  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchQueuedNote  L34340-34340  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbDeleteNeeded  L34342-34348  function  calls: qbBatchSubject  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
bytesToB64  L34351-34355  function  tests: bug-class-tripwires, qb-batch-and-reverse, receipt-expense-path, sms-inbound-signature (+1)
gmailSendEmailWithAttachment  L34363-34396  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: demo-guard, qb-batch-and-reverse, receipt-expense-path, str-cal-impersonate (+4)
gmailSendEmailMulti  L34400-34423  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: bug-class-tripwires, demo-guard, fi-urgent-send, vendor-assign-email
receiptApplyRefundDetection  L34442-34456  function  tests: receipt-refund
receiptExtract  L34458-34468  function async  calls: bytesToB64, routeAI, receiptApplyRefundDetection  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
statementExtract  L34478-34504  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: statement-import, statement-judge-wire
invoiceExtract  L34519-34550  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: vendor-invoice-extract
receiptImageExtractMultiple  L34557-34579  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
vendorBillReconcileReceipts  L34592-34625  function async  tabs: Receipts  calls: json, receiptImageExtractMultiple, fetchTab, softFail  tests: json-cells-gate-failure-reports
contactExtract  L34633-34657  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
contactCardExtractFromBody  L34661-34672  function async  calls: json, contactExtract
vendorSetupSubmit  L34682-34692  function async  tabs: Vendors  calls: json, ensureColumns, addRow
nteParse  L34722-34728  function  calls: money2  tests: owner-nte
nteDecision  L34731-34738  function  calls: nteParse, money2  tests: owner-nte
ownerUpdateWithNte  L34741-34765  function async  tabs: Owners  calls: updateRow, nteParse, json, fetchTab, updateRowVerified, softFail, logTelemetry  tests: owner-nte
ooClean  L34775-34777  function  tests: owner-onboarding
ooDigits  L34778-34778  function  tests: owner-onboarding
ooPhoneOk  L34779-34782  function  calls: ooDigits  tests: owner-onboarding
ooEmailOk  L34783-34783  function  tests: owner-onboarding
ownerOnboardPinCheck  L34786-34794  function  tests: owner-onboarding, owner-pin-backfill
ownerOnboardInferMarket  L34796-34802  function  tests: owner-onboarding
ownerOnboardValidate  L34806-34913  function  calls: ooClean, ooPhoneOk, ooEmailOk, ownerOnboardPinCheck, ooDigits, tenantDatesError, rosterNormDate  tests: owner-onboarding
ooToken  L34915-34919  function
ooInviteState  L34920-34928  function  tests: owner-onboarding
ooFindInvite  L34929-34935  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab
ooInviteProblem  L34936-34941  function  tests: owner-onboarding
ownerOnboardInviteCreate  L34944-34959  function async  tabs: Owner_Invites  calls: ensureTab, ooToken, ooClean, ooDigits, addRow, softFail, json  tests: auth-session-pin-failure-reports
ownerOnboardInvites  L34962-34975  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab, json, ooInviteState
ownerOnboardInviteRevoke  L34978-34986  function async  tabs: Owner_Invites  calls: json, fetchTab, updateRow
ownerOnboardInfo  L34989-34995  function async  calls: ooFindInvite, ooInviteState, json, ooInviteProblem
ooPinTaken  L34998-35002  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchTabs  tests: owner-onboarding
ownerOnboardCheckPin  L35005-35017  function async  tabs: Owner_Invites  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, updateRow, ownerOnboardPinCheck, ooPinTaken
ownerOnboardSubmit  L35021-35170  function async  tabs: Keys, Owner_Invites, Owners, Properties, Tenants, Units  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, ownerOnboardValidate, ooPinTaken, fetchTab, normalizePhone, ooToken, updateRow, ensureColumns, addOwnerWithQBSync (+7)  tests: auth-session-pin-failure-reports
ownerPinPropose  L35183-35194  function  calls: ownerOnboardPinCheck  tests: owner-pin-backfill
ooPinHolders  L35196-35206  function async  calls: fetchTabs  tests: owner-pin-backfill
ownerPinSuggest  L35207-35226  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerPinPropose  tests: owner-pin-backfill
ownerPinSet  L35227-35253  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerOnboardPinCheck, updateRow  tests: owner-pin-backfill
vendorBillExtract  L35260-35273  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
autoLinkReceipt  L35276-35287  function async  tabs: Properties, Work_Orders  calls: fetchTab
receiptIntake  L35290-35314  function async  tabs: Receipts_Queue  calls: driveIdFromUrl, getAccessToken, driveDownload, json, receiptExtract, fetchConfig, softFail, autoLinkReceipt, ensureTab, addRow  tests: money-proposals-qb-link-failure-reports
receiptScan  L35318-35367  function async  tabs: Receipts_Queue  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, getAccessToken, json, findOrCreateFolder, setConfigKey, fetchTab, aiCreditErrorTextIsOutage, receiptIntake, aiCreditIsPausedError, schedErrText  tests: scheduler
listReceiptQueue  L35369-35373  function async  tabs: Receipts_Queue  calls: fetchTab, json
approveReceiptQueue  L35376-35399  function async  tabs: Receipts_Queue  calls: json, fetchTab, fetchConfig, driveIdFromUrl, getAccessToken, driveDownload, safe, uploadFileToDrive, updateRow, setConfigKey, softFail  tests: json-cells-safe-failure-reports
