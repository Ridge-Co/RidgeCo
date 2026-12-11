# worker-9 - worker.js lines 32048-35379
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

summarizeItemsCheap  L32048-32060  function async  calls: itemsSummarizePrompt, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: ai-bench
itemsSummarizePrompt  L32104-32106  function  tests: ai-bench
judgePromptText  L32108-32126  function  tests: ai-bench, judge-write-gate
aiBenchPrompt  L32128-32128  function  calls: itemsSummarizePrompt, judgePromptText
aiBenchCheck  L32130-32144  function  tests: ai-bench
aiBenchCost  L32146-32149  function  tests: ai-bench
aiBenchP50  L32150-32150  function
aiBenchSummarize  L32152-32166  function  calls: aiBenchP50  tests: ai-bench
adminAiBench  L32169-32224  function async  tabs: Ops_AI_Bench  calls: json, aiCreditCheck, aiBenchPrompt, callGemini, callClaude, aiBenchCheck, aiCreditIsPausedError, schedErrText, aiBenchCost, ensureTab, ensureColumns, sheetsRequest (+2)  tests: ai-bench
aiHouseFactsHits  L32236-32244  function  tests: ai-bench, ai-house-facts
aiHouseFactsText  L32247-32283  function  tests: ai-house-facts
aiHouseFacts  L32285-32294  function async  tabs: Properties, Units, Vendors  calls: fetchTabs, fetchConfig, aiHouseFactsText, aiHouseFactsHits  tests: ai-house-facts
aiHouseFactsSafe  L32296-32304  function async  calls: aiHouseFacts, schedErrText, logTelemetry  tests: ai-house-facts
aiCacheTest  L32307-32326  function async  calls: aiHouseFactsSafe, json, routeAI, schedErrText  tests: ai-house-facts
adminItemsSummarizeTest  L32345-32372  function async  calls: routeAICall, routeAIValid, json  tests: admin-items-summarize-test
backfillItemsSummary  L32379-32398  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, parseJsonCell, summarizeItemsCheap, updateRow, aiCreditIsPausedError  tests: json-cells-safe-failure-reports, qb-batch-and-reverse, scheduler
receiptsImageCheck  L32409-32436  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, softFail, _recoverReceiptSourceFile, json  tests: read-fallbacks-failure-reports
_recoverReceiptSourceFile  L32443-32451  function  tests: qb-batch-and-reverse, receipt-expense-path
qbBatchStatus  L32465-32470  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-recon-reassign-refund-search, receipt-split
qbBatchWaiting  L32472-32477  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbBatchSendable  L32480-32486  function  calls: qbBatchWaiting, qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchSubject  L32487-32487  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchWrite  L32489-32493  function async  tabs: Receipts  calls: updateRow  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchFresh  L32498-32502  function async  tabs: Receipts  calls: invalidateTabCache, fetchTab  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchStillDue  L32504-32508  function  calls: qbBatchSendable  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchClaimHeld  L32510-32513  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
sendReceiptsToQBEmail  L32525-32647  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchConfig, softFail, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchSendable, fetchTabSoft, qbBatchSubject, qbBatchFresh, qbBatchStillDue (+9)  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+1)
qbBatchHoursUntil  L32653-32659  function  calls: schedAtMinutes  tests: qb-batch-and-reverse
qbBatchEtDayMinutes  L32661-32671  function  tests: qb-batch-and-reverse
qbBatchListItem  L32673-32686  function  calls: qbBatchStatus  tests: qb-batch-and-reverse
qbBatchList  L32688-32713  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: fetchTab, json, fetchTabSoft, qbBatchWaiting, qbBatchListItem, qbBatchSubject, schedParseState, schedCell, schedReadConfigRows, schedEffective, qbBatchHoursUntil, schedEtParts (+1)  tests: qb-batch-and-reverse
qbBatchAction  L32716-32737  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchDeleteDone  L32739-32748  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchQueuedNote  L32750-32750  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbDeleteNeeded  L32752-32758  function  calls: qbBatchSubject  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
bytesToB64  L32761-32765  function  tests: bug-class-tripwires, qb-batch-and-reverse, receipt-expense-path, sms-inbound-signature (+1)
gmailSendEmailWithAttachment  L32773-32806  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: demo-guard, qb-batch-and-reverse, receipt-expense-path, str-cal-impersonate (+4)
gmailSendEmailMulti  L32810-32833  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: bug-class-tripwires, demo-guard, fi-urgent-send, vendor-assign-email
receiptApplyRefundDetection  L32852-32866  function  tests: receipt-refund
receiptExtract  L32868-32878  function async  calls: bytesToB64, routeAI, receiptApplyRefundDetection  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
statementExtract  L32888-32914  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: statement-import, statement-judge-wire
invoiceExtract  L32929-32960  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: vendor-invoice-extract
receiptImageExtractMultiple  L32967-32989  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
vendorBillReconcileReceipts  L33002-33035  function async  tabs: Receipts  calls: json, receiptImageExtractMultiple, fetchTab, softFail  tests: json-cells-gate-failure-reports
contactExtract  L33043-33067  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
contactCardExtractFromBody  L33071-33082  function async  calls: json, contactExtract
vendorSetupSubmit  L33092-33102  function async  tabs: Vendors  calls: json, ensureColumns, addRow
ooClean  L33133-33135  function  tests: owner-onboarding
ooDigits  L33136-33136  function  tests: owner-onboarding
ooPhoneOk  L33137-33140  function  calls: ooDigits  tests: owner-onboarding
ooEmailOk  L33141-33141  function  tests: owner-onboarding
ownerOnboardPinCheck  L33144-33152  function  tests: owner-onboarding, owner-pin-backfill
ownerOnboardInferMarket  L33154-33160  function  tests: owner-onboarding
ownerOnboardValidate  L33164-33271  function  calls: ooClean, ooPhoneOk, ooEmailOk, ownerOnboardPinCheck, ooDigits, tenantDatesError, rosterNormDate  tests: owner-onboarding
ooToken  L33273-33277  function
ooInviteState  L33278-33286  function  tests: owner-onboarding
ooFindInvite  L33287-33293  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab
ooInviteProblem  L33294-33299  function  tests: owner-onboarding
ownerOnboardInviteCreate  L33302-33317  function async  tabs: Owner_Invites  calls: ensureTab, ooToken, ooClean, ooDigits, addRow, softFail, json  tests: auth-session-pin-failure-reports
ownerOnboardInvites  L33320-33333  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab, json, ooInviteState
ownerOnboardInviteRevoke  L33336-33344  function async  tabs: Owner_Invites  calls: json, fetchTab, updateRow
ownerOnboardInfo  L33347-33353  function async  calls: ooFindInvite, ooInviteState, json, ooInviteProblem
ooPinTaken  L33356-33360  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchTabs  tests: owner-onboarding
ownerOnboardCheckPin  L33363-33375  function async  tabs: Owner_Invites  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, updateRow, ownerOnboardPinCheck, ooPinTaken
ownerOnboardSubmit  L33379-33528  function async  tabs: Keys, Owner_Invites, Owners, Properties, Tenants, Units  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, ownerOnboardValidate, ooPinTaken, fetchTab, normalizePhone, ooToken, updateRow, ensureColumns, addOwnerWithQBSync (+7)  tests: auth-session-pin-failure-reports
ownerPinPropose  L33541-33552  function  calls: ownerOnboardPinCheck  tests: owner-pin-backfill
ooPinHolders  L33554-33564  function async  calls: fetchTabs  tests: owner-pin-backfill
ownerPinSuggest  L33565-33584  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerPinPropose  tests: owner-pin-backfill
ownerPinSet  L33585-33611  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerOnboardPinCheck, updateRow  tests: owner-pin-backfill
vendorBillExtract  L33618-33631  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
autoLinkReceipt  L33634-33645  function async  tabs: Properties, Work_Orders  calls: fetchTab
receiptIntake  L33648-33672  function async  tabs: Receipts_Queue  calls: driveIdFromUrl, getAccessToken, driveDownload, json, receiptExtract, fetchConfig, softFail, autoLinkReceipt, ensureTab, addRow  tests: money-proposals-qb-link-failure-reports
receiptScan  L33676-33725  function async  tabs: Receipts_Queue  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, getAccessToken, json, findOrCreateFolder, setConfigKey, fetchTab, aiCreditErrorTextIsOutage, receiptIntake, aiCreditIsPausedError, schedErrText  tests: scheduler
listReceiptQueue  L33727-33731  function async  tabs: Receipts_Queue  calls: fetchTab, json
approveReceiptQueue  L33734-33757  function async  tabs: Receipts_Queue  calls: json, fetchTab, fetchConfig, driveIdFromUrl, getAccessToken, driveDownload, safe, uploadFileToDrive, updateRow, setConfigKey, softFail  tests: json-cells-safe-failure-reports
b64url  L33761-33761  function  tests: read-layer, second-sheets-identity, str-cal-impersonate
_last4  L33783-33783  function  tests: wo-share-send, wo-share
woShareAuth  L33787-33792  function async  calls: verifySessionToken  tests: vendor-invoice-extract, wo-share
woShareBuild  L33796-33825  function async  tabs: Properties, Units, Vendors, Work_Orders  calls: ensureColumns, fetchTabs, findWO, _last4, makeSessionToken, formatUnitLabel  tests: wo-share-send
woShareLink  L33828-33834  function async  calls: json, woShareBuild  tests: vendor-assign-email, vendor-portal-link, wo-share-send
woShareSend  L33843-33875  function async  calls: json, woShareBuild, plausiblyNonEnglish, translateForVendorDetailed, smsGatedSend, logTelemetry  tests: wo-share-send
woShareRevoke  L33878-33888  function async  tabs: Work_Orders  calls: json, ensureColumns, fetchTab, findWO, updateWOFields
woSharedUnlock  L33891-33921  function async  tabs: Vendors, Work_Orders  calls: json, verifySessionToken, fetchTabs, findWO, _last4, checkPinLockout, recordPinFailure, clearPinLockout, makeSessionToken
woSharedRead  L33924-33988  function async  tabs: Attachments, Keys, Master_Keys, Properties, Tenants, Units, Vendor_Bills, Vendors, Work_Orders  calls: woShareAuth, json, fetchTabs, fetchConfig, fetchMasterKeyHolders, findWO, parseJsonCell, enrichWO, maxPriceNum, fetchTab, translateText  tests: json-cells-safe-failure-reports, wo-max-price
woSharedUploadSession  L33992-34021  function async  tabs: Properties, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, createUploadSession  tests: shared-link-file-type
woSharedLogAttachment  L34024-34038  function async  calls: woShareAuth, json, logAttachment  tests: drive-std-filename, shared-link-file-type
woSharedStatus  L34041-34051  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, updateStatus
woSharedBillExtract  L34059-34073  function async  calls: woShareAuth, json, invoiceExtract  tests: vendor-invoice-extract
selfTestInvoiceExtract  L34087-34117  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
woSharedBill  L34121-34148  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, translateText, addVendorBill
woSharedReceipt  L34151-34162  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, translateText, addReceipt
mergeVendorChecklist  L34166-34176  function  calls: parseChecklistItems  tests: invoice-work-done, json-cells-gate-failure-reports
woSharedChecklist  L34179-34190  function async  tabs: Vendors, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, mergeVendorChecklist, saveChecklist  tests: invoice-work-done
woSharedNote  L34193-34203  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, addWONote
_b64urlBytes  L34206-34206  function  tests: fix-check, insp-billing, vendor-invoice-extract, wo-share
_b64urlToBytes  L34207-34207  function  tests: fix-check, vendor-invoice-extract, wo-share
_hmac  L34208-34208  function async  calls: _b64urlBytes  tests: appointment-shift, delivery-email-intake, fix-check, vendor-invoice-extract (+1)
makeSessionToken  L34209-34209  function async  calls: _b64urlBytes, _hmac  tests: fix-check, portal-admin-view, send-failure-reports, session-auth (+4)
verifySessionToken  L34210-34211  function async  calls: _hmac, _b64urlToBytes  tests: fix-check, queue-v2, session-auth, vendor-invoice-extract (+1)
fuWoLabel  L34214-34214  function  tests: fix-check
fuCap  L34248-34248  arrow
fuS  L34249-34249  arrow
fuClip  L34250-34250  arrow  calls: fuS
fuT  L34251-34251  arrow
fuAddDays  L34252-34252  function
fuDateLabel  L34256-34260  function  calls: fuS  tests: fix-check
fuSegmentScores  L34277-34285  function
fuBestType  L34286-34286  function
fuSplitSegments  L34288-34290  function  calls: fuS
fuFindObject  L34299-34303  function  calls: fuS
fuFindIn  L34307-34307  function  calls: fuS
fuFallbackLabel  L34310-34316  function  calls: fuS
fuLabelFor  L34317-34345  function  calls: fuFindObject, fuFindIn, fuS, fuFallbackLabel  tests: fix-check
classifyIssue  L34349-34375  function  calls: fuS, fuSplitSegments, fuSegmentScores, fuBestType, fuLabelFor  tests: fix-check
fuOpt  L34391-34391  function  calls: fuT
fuSafety  L34392-34392  function  calls: fuT
fuQuestionSpec  L34394-34465  function  calls: fuT, fuS, fuDateLabel, fuSafety, fuCap, fuOpt  tests: fix-check
fuValidateAnswer  L34467-34487  function  calls: fuS, fuClip  tests: fix-check
fuSuggestNext  L34492-34514  function  calls: fuS, fuParseJson, fuWoLabel  tests: fix-check
fuParseJson  L34515-34515  function  calls: fuS
fuResolveTenants  L34520-34542  function  calls: fuS, isTenantCurrent, tenantsForDispatch  tests: fix-check
fuGateVerdict  L34553-34565  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, isQuietHoursNow  tests: fix-check, property-toggles
fuFirstName  L34568-34568  arrow  calls: fuS
fuMessage  L34569-34577  function  tests: fix-check
fuOutgoing  L34579-34579  arrow  calls: withTenantStopNote
fuSha256  L34582-34582  function async  tests: fix-check, property-toggles
fuConstEq  L34583-34583  function
fuTokenCheck  L34585-34594  function async  calls: _hmac, fuConstEq, _b64urlToBytes  tests: fix-check
fuMintToken  L34595-34598  function async  calls: makeSessionToken  tests: fix-check
fuAddHash  L34600-34600  function  calls: fuS  tests: fix-check
fuHashMatches  L34601-34601  function  calls: fuS, fuConstEq  tests: fix-check
fuLinkFor  L34602-34605  function  calls: fuS, isStaging
fuEnsureTab  L34608-34611  function async  tabs: WO_Followups  calls: ensureTab, ensureColumns
fuReadAll  L34612-34615  function async  tabs: WO_Followups  calls: fetchTab, isMissingTabError
fuTelemetry  L34616-34619  function async  calls: logTelemetry  tests: fix-check
fuWrite  L34621-34630  function async  tabs: WO_Followups  calls: updateRow, fetchTab, fuS
fuCreate  L34631-34636  function async  tabs: WO_Followups  calls: addRow
fuAdminAlert  L34637-34649  function async  calls: getAdminSmsRecipient, smsGatedSend, fuS, fuTelemetry
fuAddress  L34650-34650  arrow  calls: fuS, formatUnitLabel
followupPreview  L34654-34695  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: fuS, json, fetchTabs, findWO, fuResolveTenants, classifyIssue, fuClip, fuLabelFor, fetchConfig, fuGateVerdict, fuQuestionSpec, fuAddress (+4)  tests: fix-check
followupSend  L34700-34757  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fuS, json, fuClip, fetchTabs, findWO, fuResolveTenants, fetchConfig, fuGateVerdict, fuEnsureTab, fuReadAll, fuWoLabel, fuCreate (+13)  tests: fix-check
fuSendOutcome  L34759-34766  function  tests: fix-check
followupLink  L34770-34780  function async  calls: fuS, json, fuReadAll, fuAddDays, fuMintToken, fuWrite, fuAddHash, fuSha256, fuLinkFor  tests: fix-check
followupClose  L34782-34790  function async  calls: fuS, json, fuReadAll, fuWrite, fuClip, logWOAudit  tests: fix-check
followupList  L34794-34805  function async  tabs: Work_Orders  calls: fuS, fuReadAll, fetchTab, findWO, fuSuggestNext, fuParseJson, json  tests: fix-check
fuAuth  L34809-34818  function async  calls: fuTokenCheck, fuS, fuReadAll, fuHashMatches, fuSha256
fuRowSpec  L34819-34819  arrow  calls: fuQuestionSpec
fixPage  L34821-34839  function async  tabs: Properties, Tenants, Units  calls: fuAuth, fetchConfig, fuS, fuTelemetry, json, fetchTab, fuFirstName, fuAddress, fuRowSpec, fuParseJson  tests: fix-check
fixAnswer  L34841-34877  function async  tabs: Work_Orders  calls: fuAuth, json, fuRowSpec, fuValidateAnswer, fuParseJson, fuWrite, fuTelemetry, fuAdminAlert, fuWoLabel, fuSuggestNext, fuS, fetchTab (+2)  tests: fix-check
fixUploadSession  L34880-34890  function async  tabs: Properties, Work_Orders  calls: fuAuth, json, fuS, fetchTab, findWO, createUploadSession, fuClip  tests: fix-check
fixLogAttachment  L34891-34903  function async  calls: fuAuth, json, fuClip, fuS, logAttachment, fuWrite  tests: fix-check
fuSweepDue  L34907-34910  function  calls: fuS  tests: fix-check
fuInReminderWindow  L34911-34911  function  calls: etHour  tests: fix-check
followupSweep  L34912-34960  function async  tabs: Owners, Properties, Tenants, Units  calls: fuReadAll, fuSweepDue, fuInReminderWindow, fetchTab, fetchConfig, fuWrite, fuS, fuGateVerdict, fuMintToken, fuLinkFor, fuAddHash, fuSha256 (+9)  tests: fix-check
schedRunFollowupSweep  L34961-34964  function async  calls: followupSweep  tests: fix-check
fuDigestLines  L34966-34984  function async  tabs: Work_Orders  calls: fuReadAll, fetchTab, fuSuggestNext, findWO, fuS, fuWoLabel, fuTelemetry  tests: digest-soft-failure, fix-check, repeat-units
ppStr  L35004-35004  arrow  tests: property-toggles
ppIdx  L35006-35006  arrow  tests: property-toggles
ppOwnerName  L35007-35007  arrow  calls: ppStr  tests: property-toggles
ppFail  L35008-35008  arrow async  calls: reportFailure  tests: property-toggles
ppAudit  L35009-35009  arrow async  calls: logTelemetry  tests: property-toggles
ppResolveGateProperty  L35014-35024  function async  tabs: Properties, Work_Orders  calls: ppStr, fetchTabs, findWO  tests: property-toggles, wo-combine, wo-duplicate, wo-split
propertyDetail  L35027-35058  function async  tabs: Owners, Properties, Tenants, Units  calls: ppStr, json, fetchTabs, propToggleStates, resolveTenantWOAccess, ppOwnerName, smsToggleOn  tests: property-toggles
ppWriteCells  L35062-35075  function async  calls: sheetsRequest, col, invalidateTabCache, ppStr  tests: property-toggles
propertyToggleSet  L35079-35100  function async  tabs: Properties  calls: ppStr, propToggleDef, json, fetchTab, propToggleRaw, ensureColumns, updateRowVerified, ppFail, ppAudit, propToggleOn  tests: property-toggles
propertyInfoSave  L35103-35123  function async  tabs: Owners, Properties  calls: ppStr, json, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
propertyUnitSave  L35126-35142  function async  tabs: Units  calls: ppStr, json, ensureColumns, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
ownerToggleApplyHandler  L35146-35183  function async  tabs: Owners, Properties  calls: ppStr, json, invalidateTabCache, fetchTabs, ownerToggleApplyPlan, fuSha256, ppOwnerName, smsToggleOn, ensureColumns, sheetsRequest, idColIndex, ppWriteCells (+2)  tests: property-toggles
propertyMarkDuplicate  L35187-35216  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: ppStr, json, invalidateTabCache, fetchTabs, updateRowVerified, ppFail, ppAudit, ensureColumns, etTodayISO  tests: property-toggles
ppSheetRange  L35219-35219  arrow  tests: property-toggles
propertyMergeLoad  L35221-35233  function async  calls: sheetsRequest, ppSheetRange, propertyRefTargets  tests: property-toggles
ppRawObj  L35234-35234  arrow  calls: idColIndex  tests: property-toggles
propertyMergePlan  L35237-35284  function  calls: ppRawObj, ppStr, propertyMergeFieldPlan, propertyRefTargets, idColIndex, propertyRefCellHits, propertyRefCellRepoint, ppIdx  tests: property-toggles
ppMergeView  L35285-35285  arrow  tests: property-toggles
propertyMergeHandler  L35289-35337  function async  tabs: Properties  calls: ppStr, json, propertyMergeLoad, ppFail, propertyMergePlan, fuSha256, ppMergeView, propertyMergeWrites, ensureColumns, ppRawObj, updateRowVerified, ppWriteCells (+3)  tests: property-toggles
smsGatePreviewHandler  L35341-35359  function async  calls: ppStr, json, fetchConfig, fetchTabs, smsGatePreview, ppOwnerName, propertyOwnerEmailOn  tests: property-toggles
isPathAllowedForRole  L35379-35379  function  tests: fix-check, intake-guided, property-toggles, receipt-refund (+4)
