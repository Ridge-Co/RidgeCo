# worker-10 - worker.js lines 35416-39020
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

vendorQBOnboardingFields  L35416-35426  function  tests: vendor-onboarding
qbSyncVendorOnboardingFields  L35434-35455  function async  calls: vendorQBOnboardingFields, qbApi, qbFault, logTelemetry
vendorOnboardingStatus  L35460-35478  function async  tabs: Vendors  calls: json, fetchTab, vendorOnboardingComplete
vendorOnboardingGaps  L35483-35495  function async  tabs: Vendors  calls: fetchTab, vendorOnboardingComplete, json
vendorCompleteOnboarding  L35503-35543  function async  tabs: Vendors  calls: json, ensureColumns, updateRow, fetchTab, qbVendorDisplayName, qbAccessToken, qbFindOrCreateVendor, logTelemetry, vendorOnboardingComplete
vendorPerfRows  L35551-35593  function  calls: vendorBillBillable  tests: vendor-suggest
vendorPerformance  L35594-35610  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchTabs, vendorPerfRows, json  tests: vendor-suggest
vendorTradeTokens  L35618-35620  function  tests: vendor-suggest
vendorSuggestWeights  L35621-35638  function  tests: vendor-suggest
rankVendorsForJob  L35640-35677  function  calls: vendorTradeTokens, norm  tests: vendor-suggest
vendorSuggest  L35678-35706  function async  tabs: Time_Entries, Vendor_Bills, Vendors, Work_Orders  calls: fetchConfig, json, fetchTabs, vendorSuggestWeights, vendorPerfRows, rankVendorsForJob, logTelemetry  tests: vendor-suggest
brettosTasksSummary  L35731-35782  function async  calls: json, getAccessToken
classifyArInvoice  L35795-35815  function  tests: ar-invoices
arHubContextIndex  L35826-35868  function  calls: act, ownerLabel  tests: ar-invoices-hub-context
arInvoices  L35870-35915  function async  tabs: Invoice_Review, Owners, Payment_Milestones, Properties, Scope_Signatures, Scopes, Vendor_Bills, Vendors, Work_Orders  calls: qbAccessToken, qbApi, classifyArInvoice, fetchTabs, arHubContextIndex, logTelemetry, json  tests: ar-invoices-hub-context, sheets-quota-stale-serve
arReminderLog  L35929-35938  function async  tabs: AR_Reminders  calls: ensureColumns, addRow, softFail  tests: ar-paylink-failures, scope-auto-bill
arRemind  L35940-35984  function async  calls: json, qbAccessToken, qbApi, qbBase, arReminderLog  tests: ar-paylink-failures
buildArReportGroups  L36011-36043  function  tests: ar-report-core
arQboOwnerMap  L36046-36051  function async  tabs: Owners  calls: fetchTab
arReportRollup  L36055-36080  function async  calls: qbAccessToken, qbApi, qbListEntities, buildArReportGroups, arQboOwnerMap
arReportPreview  L36085-36089  function async  calls: arReportRollup, json
buildArReportEmailHtml  L36091-36109  function  tests: scope-proposal-send
buildScopeProposalEmailHtml  L36112-36123  function  tests: job-label, proposal-read-status-owner-sms, scope-proposal-send
arReportLinkToken  L36128-36134  function async  tabs: Owners  calls: ensureColumns, fetchTab, makeSessionToken
arReportLinkAuth  L36136-36144  function async  tabs: Owners  calls: verifySessionToken, fetchTab  tests: ar-paylink-failures
arReportRevoke  L36148-36158  function async  tabs: Owners  calls: json, ensureColumns, fetchTab, updateRow
arReportSend  L36164-36207  function async  tabs: AR_Report_Log  calls: json, arReportRollup, arReportLinkToken, buildArReportEmailHtml, gmailSendEmail, ensureTab, addRow, softFail  tests: queue-v3
arReportOptInList  L36209-36213  function async  tabs: AR_Report_OptIn  calls: fetchTab, isMissingTabError
arReportOptInRead  L36215-36218  function async  calls: arReportOptInList, json
arReportSetOptIn  L36221-36237  function async  tabs: AR_Report_OptIn, Owners  calls: json, ensureTab, fetchTab, softFail, updateRow, addRow  tests: read-fallbacks-failure-reports
arReportView  L36242-36262  function async  tabs: Invoice_Review, Work_Orders  calls: arReportLinkAuth, json, arReportRollup, fetchTab
arReportPayLink  L36270-36318  function async  calls: arReportLinkAuth, json, qbAccessToken, qbApi, softFail, qbListEntities, qbBase, arReminderLog  tests: ar-paylink-failures
runWeeklyArReport  L36323-36334  function async  calls: fetchConfig, arReportOptInList, arReportSend, logTelemetry  tests: scheduler
gmailRefreshCandidates  L36350-36356  function  tests: scope-rc-materials
gmailAccessToken  L36357-36383  function async  calls: fetchConfig, gmailRefreshCandidates, googleTokenPost  tests: google-token-retry, insp-billing
gmailExpectedSender  L36395-36395  function
gmailCallbackUrl  L36396-36396  function
gmailIdTokenEmail  L36400-36407  function  tests: scope-rc-materials
gmailConnectUrl  L36408-36417  function async  calls: json, makeSessionToken, gmailCallbackUrl, gmailExpectedSender
gmailCallbackPage  L36418-36427  function  calls: esc
gmailOAuthCallback  L36428-36452  function async  calls: gmailCallbackPage, verifySessionToken, gmailCallbackUrl, gmailIdTokenEmail, gmailExpectedSender, setConfigKey, softFail  tests: auth-session-pin-failure-reports, google-token-retry
gmailTokenCheck  L36455-36459  function async  calls: gmailAccessToken, json
isSecretConfigKey  L36474-36480  function  tests: config-redaction, scheduler
isConfigRedactionPlaceholder  L36481-36483  function  tests: config-redaction, scheduler
redactConfigForToken  L36488-36512  function  calls: isSecretConfigKey, isConfigRedactionPlaceholder  tests: config-redaction
scrubSecretsDeep  L36518-36532  function  tests: config-redaction
scrubResponseForProdReadToken  L36533-36547  function async  calls: scrubSecretsDeep  tests: config-redaction, portal-money-firewall
portalMoneyKeyForbidden  L36569-36575  function  tests: attachments-scope, portal-money-firewall
scrubPortalMoneyDeep  L36577-36589  function  calls: portalMoneyKeyForbidden  tests: attachments-scope, portal-money-firewall
scrubPortalMoney  L36590-36594  function  calls: scrubPortalMoneyDeep  tests: attachments-scope, portal-money-firewall
portalAudienceOf  L36595-36605  function async  calls: verifySessionToken  tests: portal-money-firewall
firewallPortalMoney  L36606-36629  function async  calls: portalAudienceOf, scrubPortalMoney, reportFailure  tests: portal-money-firewall
_utf8B64url  L36631-36635  function  tests: config-redaction, insp-billing, insp-booking, str-cal-impersonate (+3)
gmailSendEmail  L36637-36674  function async  calls: woSilentCheck, demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, _utf8B64url  tests: appointment-shift, delivery-relay, demo-guard, digest-email (+21)
_escHtml  L36676-36676  function  tests: digest-email, insp-billing, owner-summary, qb-batch-and-reverse (+5)
summarizeItemsCheap  L36683-36695  function async  calls: itemsSummarizePrompt, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: ai-bench
itemsSummarizePrompt  L36739-36741  function  tests: ai-bench, selftest-ai-eval
judgePromptText  L36743-36761  function  tests: ai-bench, judge-write-gate
aiBenchPrompt  L36763-36763  function  calls: itemsSummarizePrompt, judgePromptText
aiBenchCheck  L36765-36779  function  tests: ai-bench
aiBenchCost  L36781-36784  function  tests: ai-bench
aiBenchP50  L36785-36785  function
aiBenchSummarize  L36787-36801  function  calls: aiBenchP50  tests: ai-bench
adminAiBench  L36804-36859  function async  tabs: Ops_AI_Bench  calls: json, aiCreditCheck, aiBenchPrompt, callGemini, callClaude, aiBenchCheck, aiCreditIsPausedError, schedErrText, aiBenchCost, ensureTab, ensureColumns, sheetsRequest (+2)  tests: ai-bench
aiHouseFactsHits  L36871-36879  function  tests: ai-bench, ai-house-facts
aiHouseFactsText  L36882-36918  function  calls: clean  tests: ai-house-facts
aiHouseFacts  L36920-36929  function async  tabs: Properties, Units, Vendors  calls: fetchTabs, fetchConfig, aiHouseFactsText, aiHouseFactsHits  tests: ai-house-facts, config-cache
aiHouseFactsSafe  L36931-36939  function async  calls: aiHouseFacts, schedErrText, logTelemetry  tests: ai-house-facts
aiCacheTest  L36942-36961  function async  calls: aiHouseFactsSafe, json, routeAI, schedErrText  tests: ai-house-facts
adminItemsSummarizeTest  L36980-37007  function async  calls: routeAICall, routeAIValid, json  tests: admin-items-summarize-test
backfillItemsSummary  L37014-37033  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, parseJsonCell, summarizeItemsCheap, updateRow, aiCreditIsPausedError  tests: json-cells-safe-failure-reports, qb-batch-and-reverse, scheduler
receiptsImageCheck  L37044-37071  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, softFail, _recoverReceiptSourceFile, json  tests: read-fallbacks-failure-reports
_recoverReceiptSourceFile  L37078-37086  function  tests: qb-batch-and-reverse, receipt-expense-path
qbBatchStatus  L37100-37105  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-recon-reassign-refund-search, receipt-split
qbBatchWaiting  L37107-37112  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbBatchSendable  L37115-37121  function  calls: qbBatchWaiting, qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchSubject  L37122-37122  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchWrite  L37124-37128  function async  tabs: Receipts  calls: updateRow  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchFresh  L37133-37137  function async  tabs: Receipts  calls: invalidateTabCache, fetchTab  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchStillDue  L37139-37143  function  calls: qbBatchSendable  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchClaimHeld  L37145-37148  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
sendReceiptsToQBEmail  L37160-37282  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchConfig, softFail, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchSendable, fetchTabSoft, qbBatchSubject, qbBatchFresh, qbBatchStillDue (+9)  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+1)
qbBatchHoursUntil  L37288-37294  function  calls: schedAtMinutes  tests: qb-batch-and-reverse
qbBatchEtDayMinutes  L37296-37306  function  tests: qb-batch-and-reverse
qbBatchListItem  L37308-37321  function  calls: qbBatchStatus  tests: qb-batch-and-reverse
qbBatchList  L37323-37348  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: fetchTab, json, fetchTabSoft, qbBatchWaiting, qbBatchListItem, qbBatchSubject, schedParseState, schedCell, schedReadConfigRows, schedEffective, qbBatchHoursUntil, schedEtParts (+2)  tests: qb-batch-and-reverse
qbBatchAction  L37351-37372  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchDeleteDone  L37374-37383  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchQueuedNote  L37385-37385  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbDeleteNeeded  L37387-37393  function  calls: qbBatchSubject  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
bytesToB64  L37396-37400  function  tests: bug-class-tripwires, plate-reader, qb-batch-and-reverse, receipt-expense-path (+2)
gmailSendEmailWithAttachment  L37408-37441  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: demo-guard, qb-batch-and-reverse, receipt-expense-path, str-cal-impersonate (+4)
gmailSendEmailMulti  L37445-37468  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: bug-class-tripwires, demo-guard, fi-urgent-send, vendor-assign-email
receiptApplyRefundDetection  L37487-37501  function  tests: receipt-refund
receiptExtract  L37503-37513  function async  calls: bytesToB64, routeAI, receiptApplyRefundDetection  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
statementExtract  L37523-37549  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: statement-import, statement-judge-wire
invoiceExtract  L37564-37595  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: vendor-invoice-extract
receiptImageExtractMultiple  L37602-37624  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
vendorBillReconcileReceipts  L37637-37670  function async  tabs: Receipts  calls: json, receiptImageExtractMultiple, fetchTab, softFail  tests: json-cells-gate-failure-reports
contactExtract  L37678-37702  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
contactCardExtractFromBody  L37706-37717  function async  calls: json, contactExtract  tests: vendor-setup-invite
vendorInviteState  L37733-37741  function  tests: vendor-setup-invite
vendorInviteProblem  L37743-37748  function  tests: vendor-setup-invite
vendorInviteTab  L37750-37750  function async  tabs: Vendor_Invites  calls: ensureTab  tests: vendor-setup-invite
vendorInviteFind  L37751-37757  function async  tabs: Vendor_Invites  calls: vendorInviteTab, fetchTab  tests: vendor-setup-invite
vendorInviteGate  L37759-37769  function async  calls: vendorInviteFind, softFail, json, vendorInviteState, vendorInviteProblem  tests: vendor-setup-invite
vendorSetupInviteCreate  L37772-37787  function async  tabs: Vendor_Invites  calls: vendorInviteTab, ooToken, ooClean, ooDigits, addRow, softFail, json  tests: vendor-setup-invite
vendorSetupInviteRevoke  L37790-37798  function async  tabs: Vendor_Invites  calls: json, fetchTab, updateRowVerified  tests: vendor-setup-invite
vendorSetupContactExtract  L37801-37814  function async  tabs: Vendor_Invites  calls: vendorInviteGate, json, updateRowVerified, softFail, contactCardExtractFromBody  tests: vendor-setup-invite
vendorSetupSubmit  L37817-37847  function async  tabs: Vendor_Invites, Vendors  calls: vendorInviteGate, ooClean, json, updateRowVerified, softFail, ooDigits, ensureColumns, addRow  tests: vendor-setup-invite
nteParse  L37877-37883  function  calls: money2  tests: owner-nte
nteDecision  L37886-37893  function  calls: nteParse, money2  tests: owner-nte
ownerUpdateWithNte  L37896-37920  function async  tabs: Owners  calls: updateRow, nteParse, json, fetchTab, updateRowVerified, softFail, logTelemetry  tests: owner-nte
ooClean  L37930-37932  function  tests: contact-role-collision, owner-onboarding, vendor-setup-invite
ooDigits  L37933-37933  function  tests: contact-role-collision, owner-onboarding, vendor-setup-invite
ooPhoneOk  L37934-37937  function  calls: ooDigits  tests: contact-role-collision, owner-onboarding
ooEmailOk  L37938-37938  function  tests: contact-role-collision, owner-onboarding
ownerOnboardPinCheck  L37941-37949  function  tests: contact-role-collision, owner-onboarding, owner-pin-backfill
ownerOnboardInferMarket  L37951-37957  function  tests: contact-role-collision, owner-onboarding
ownerOnboardValidate  L37961-38068  function  calls: ooClean, ooPhoneOk, ooEmailOk, ownerOnboardPinCheck, ooDigits, tenantDatesError, rosterNormDate  tests: contact-role-collision, owner-onboarding
ooToken  L38070-38074  function  tests: contact-role-collision, vendor-setup-invite
ooInviteState  L38075-38083  function  tests: contact-role-collision, owner-onboarding
ooFindInvite  L38084-38090  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab  tests: contact-role-collision
ooInviteProblem  L38091-38096  function  tests: contact-role-collision, owner-onboarding
ownerOnboardInviteCreate  L38099-38114  function async  tabs: Owner_Invites  calls: ensureTab, ooToken, ooClean, ooDigits, addRow, softFail, json  tests: auth-session-pin-failure-reports
ownerOnboardInvites  L38117-38130  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab, json, ooInviteState
ownerOnboardInviteRevoke  L38133-38141  function async  tabs: Owner_Invites  calls: json, fetchTab, updateRow
ownerOnboardInfo  L38144-38150  function async  calls: ooFindInvite, ooInviteState, json, ooInviteProblem
ooPinTaken  L38153-38157  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchTabs  tests: contact-role-collision, owner-onboarding
ownerOnboardCheckPin  L38160-38172  function async  tabs: Owner_Invites  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, updateRow, ownerOnboardPinCheck, ooPinTaken
contactCollisionsIn  L38181-38206  function  calls: normalizePhone  tests: contact-role-collision
contactRoleCollision  L38207-38210  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchTabs, contactCollisionsIn  tests: contact-role-collision
withContactCollisions  L38213-38228  function async  calls: contactRoleCollision, logTelemetry, json, softFail  tests: contact-role-collision, owner-nte, vendor-doc-expiry
ownerOnboardSubmit  L38229-38396  function async  tabs: Keys, Owner_Invites, Owners, Properties, Tenants, Units  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, ownerOnboardValidate, ooPinTaken, contactRoleCollision, ooToken, updateRow, fetchTab, ensureColumns, addOwnerWithQBSync (+8)  tests: auth-session-pin-failure-reports, contact-role-collision
ownerPinPropose  L38409-38420  function  calls: ownerOnboardPinCheck  tests: owner-pin-backfill
ooPinHolders  L38422-38432  function async  calls: fetchTabs  tests: owner-pin-backfill
ownerPinSuggest  L38433-38452  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerPinPropose  tests: owner-pin-backfill
ownerPinSet  L38453-38479  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerOnboardPinCheck, updateRow  tests: owner-pin-backfill
vendorBillExtract  L38486-38499  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
autoLinkReceipt  L38502-38513  function async  tabs: Properties, Work_Orders  calls: fetchTab
receiptIntake  L38516-38540  function async  tabs: Receipts_Queue  calls: driveIdFromUrl, getAccessToken, driveDownload, json, receiptExtract, fetchConfig, softFail, autoLinkReceipt, ensureTab, addRow  tests: money-proposals-qb-link-failure-reports
receiptScan  L38544-38593  function async  tabs: Receipts_Queue  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, getAccessToken, json, findOrCreateFolder, setConfigKey, fetchTab, aiCreditErrorTextIsOutage, receiptIntake, aiCreditIsPausedError, schedErrText  tests: scheduler
listReceiptQueue  L38595-38599  function async  tabs: Receipts_Queue  calls: fetchTab, json
approveReceiptQueue  L38602-38625  function async  tabs: Receipts_Queue  calls: json, fetchTab, fetchConfig, driveIdFromUrl, getAccessToken, driveDownload, safe, uploadFileToDrive, updateRow, setConfigKey, softFail  tests: json-cells-safe-failure-reports
b64url  L38629-38629  function  tests: google-token-retry, read-layer, second-sheets-identity, str-cal-impersonate
_last4  L38651-38651  function  tests: wo-share-send, wo-share
woShareAuth  L38655-38660  function async  calls: verifySessionToken  tests: vendor-invoice-extract, wo-share
woShareBuild  L38664-38693  function async  tabs: Properties, Units, Vendors, Work_Orders  calls: ensureColumns, fetchTabs, findWO, _last4, makeSessionToken, formatUnitLabel  tests: wo-share-send
woShareLink  L38696-38702  function async  calls: json, woShareBuild  tests: vendor-assign-email, vendor-portal-link, wo-share-send
woShareSend  L38711-38743  function async  calls: json, woShareBuild, plausiblyNonEnglish, translateForVendorDetailed, smsGatedSend, logTelemetry  tests: queue-v3, wo-share-send
woShareRevoke  L38746-38756  function async  tabs: Work_Orders  calls: json, ensureColumns, fetchTab, findWO, updateWOFields
woSharedUnlock  L38759-38789  function async  tabs: Vendors, Work_Orders  calls: json, verifySessionToken, fetchTabs, findWO, _last4, checkPinLockout, recordPinFailure, clearPinLockout, makeSessionToken
woSharedRead  L38792-38856  function async  tabs: Attachments, Keys, Master_Keys, Properties, Tenants, Units, Vendor_Bills, Vendors, Work_Orders  calls: woShareAuth, json, fetchTabs, fetchConfig, fetchMasterKeyHolders, findWO, parseJsonCell, enrichWO, maxPriceNum, fetchTab, translateText  tests: json-cells-safe-failure-reports, wo-max-price
woSharedUploadSession  L38860-38889  function async  tabs: Properties, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, createUploadSession  tests: shared-link-file-type
woSharedLogAttachment  L38892-38906  function async  calls: woShareAuth, json, logAttachment  tests: drive-std-filename, shared-link-file-type
woSharedStatus  L38909-38919  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, updateStatus
woSharedBillExtract  L38927-38941  function async  calls: woShareAuth, json, invoiceExtract  tests: vendor-invoice-extract
selfTestInvoiceExtract  L38955-38985  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
AI_EVAL_FLOWS.translate_en_es  L38996-38996  method async  calls: aiEvalClaudeText, translatePromptText  tests: selftest-ai-eval
AI_EVAL_FLOWS.translate_es_en  L38997-38997  method async  calls: aiEvalClaudeText, translatePromptText  tests: selftest-ai-eval
AI_EVAL_FLOWS.fi_reword  L38998-38998  method async  calls: aiEvalRoute, fiRewordPrompt, fiStr  tests: selftest-ai-eval
AI_EVAL_FLOWS.fi_route  L38999-39004  method async  calls: aiEvalRoute, fiBuildRoutePrompt  tests: selftest-ai-eval
AI_EVAL_FLOWS.items_summarize  L39005-39009  method async  calls: aiEvalRoute, itemsSummarizePrompt  tests: selftest-ai-eval
aiEvalRoute  L39011-39014  function async  calls: routeAI  tests: selftest-ai-eval
aiEvalClaudeText  L39015-39020  function async  calls: anthropicMessages  tests: selftest-ai-eval
