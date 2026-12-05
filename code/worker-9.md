# worker-9 - worker.js lines 32044-35375
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

summarizeItemsCheap  L32044-32056  function async  calls: itemsSummarizePrompt, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: ai-bench
itemsSummarizePrompt  L32100-32102  function  tests: ai-bench
judgePromptText  L32104-32122  function  tests: ai-bench, judge-write-gate
aiBenchPrompt  L32124-32124  function  calls: itemsSummarizePrompt, judgePromptText
aiBenchCheck  L32126-32140  function  tests: ai-bench
aiBenchCost  L32142-32145  function  tests: ai-bench
aiBenchP50  L32146-32146  function
aiBenchSummarize  L32148-32162  function  calls: aiBenchP50  tests: ai-bench
adminAiBench  L32165-32220  function async  tabs: Ops_AI_Bench  calls: json, aiCreditCheck, aiBenchPrompt, callGemini, callClaude, aiBenchCheck, aiCreditIsPausedError, schedErrText, aiBenchCost, ensureTab, ensureColumns, sheetsRequest (+2)  tests: ai-bench
aiHouseFactsHits  L32232-32240  function  tests: ai-bench, ai-house-facts
aiHouseFactsText  L32243-32279  function  tests: ai-house-facts
aiHouseFacts  L32281-32290  function async  tabs: Properties, Units, Vendors  calls: fetchTabs, fetchConfig, aiHouseFactsText, aiHouseFactsHits  tests: ai-house-facts
aiHouseFactsSafe  L32292-32300  function async  calls: aiHouseFacts, schedErrText, logTelemetry  tests: ai-house-facts
aiCacheTest  L32303-32322  function async  calls: aiHouseFactsSafe, json, routeAI, schedErrText  tests: ai-house-facts
adminItemsSummarizeTest  L32341-32368  function async  calls: routeAICall, routeAIValid, json  tests: admin-items-summarize-test
backfillItemsSummary  L32375-32394  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, parseJsonCell, summarizeItemsCheap, updateRow, aiCreditIsPausedError  tests: json-cells-safe-failure-reports, qb-batch-and-reverse, scheduler
receiptsImageCheck  L32405-32432  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, softFail, _recoverReceiptSourceFile, json  tests: read-fallbacks-failure-reports
_recoverReceiptSourceFile  L32439-32447  function  tests: qb-batch-and-reverse, receipt-expense-path
qbBatchStatus  L32461-32466  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-recon-reassign-refund-search, receipt-split
qbBatchWaiting  L32468-32473  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbBatchSendable  L32476-32482  function  calls: qbBatchWaiting, qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchSubject  L32483-32483  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchWrite  L32485-32489  function async  tabs: Receipts  calls: updateRow  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchFresh  L32494-32498  function async  tabs: Receipts  calls: invalidateTabCache, fetchTab  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchStillDue  L32500-32504  function  calls: qbBatchSendable  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchClaimHeld  L32506-32509  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
sendReceiptsToQBEmail  L32521-32643  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchConfig, softFail, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchSendable, fetchTabSoft, qbBatchSubject, qbBatchFresh, qbBatchStillDue (+9)  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+1)
qbBatchHoursUntil  L32649-32655  function  calls: schedAtMinutes  tests: qb-batch-and-reverse
qbBatchEtDayMinutes  L32657-32667  function  tests: qb-batch-and-reverse
qbBatchListItem  L32669-32682  function  calls: qbBatchStatus  tests: qb-batch-and-reverse
qbBatchList  L32684-32709  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: fetchTab, json, fetchTabSoft, qbBatchWaiting, qbBatchListItem, qbBatchSubject, schedParseState, schedCell, schedReadConfigRows, schedEffective, qbBatchHoursUntil, schedEtParts (+1)  tests: qb-batch-and-reverse
qbBatchAction  L32712-32733  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchDeleteDone  L32735-32744  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchQueuedNote  L32746-32746  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbDeleteNeeded  L32748-32754  function  calls: qbBatchSubject  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
bytesToB64  L32757-32761  function  tests: bug-class-tripwires, qb-batch-and-reverse, receipt-expense-path, sms-inbound-signature (+1)
gmailSendEmailWithAttachment  L32769-32802  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: demo-guard, qb-batch-and-reverse, receipt-expense-path, str-cal-impersonate (+4)
gmailSendEmailMulti  L32806-32829  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: bug-class-tripwires, demo-guard, fi-urgent-send, vendor-assign-email
receiptApplyRefundDetection  L32848-32862  function  tests: receipt-refund
receiptExtract  L32864-32874  function async  calls: bytesToB64, routeAI, receiptApplyRefundDetection  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
statementExtract  L32884-32910  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: statement-import, statement-judge-wire
invoiceExtract  L32925-32956  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: vendor-invoice-extract
receiptImageExtractMultiple  L32963-32985  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
vendorBillReconcileReceipts  L32998-33031  function async  tabs: Receipts  calls: json, receiptImageExtractMultiple, fetchTab, softFail  tests: json-cells-gate-failure-reports
contactExtract  L33039-33063  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
contactCardExtractFromBody  L33067-33078  function async  calls: json, contactExtract
vendorSetupSubmit  L33088-33098  function async  tabs: Vendors  calls: json, ensureColumns, addRow
ooClean  L33129-33131  function  tests: owner-onboarding
ooDigits  L33132-33132  function  tests: owner-onboarding
ooPhoneOk  L33133-33136  function  calls: ooDigits  tests: owner-onboarding
ooEmailOk  L33137-33137  function  tests: owner-onboarding
ownerOnboardPinCheck  L33140-33148  function  tests: owner-onboarding, owner-pin-backfill
ownerOnboardInferMarket  L33150-33156  function  tests: owner-onboarding
ownerOnboardValidate  L33160-33267  function  calls: ooClean, ooPhoneOk, ooEmailOk, ownerOnboardPinCheck, ooDigits, tenantDatesError, rosterNormDate  tests: owner-onboarding
ooToken  L33269-33273  function
ooInviteState  L33274-33282  function  tests: owner-onboarding
ooFindInvite  L33283-33289  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab
ooInviteProblem  L33290-33295  function  tests: owner-onboarding
ownerOnboardInviteCreate  L33298-33313  function async  tabs: Owner_Invites  calls: ensureTab, ooToken, ooClean, ooDigits, addRow, softFail, json  tests: auth-session-pin-failure-reports
ownerOnboardInvites  L33316-33329  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab, json, ooInviteState
ownerOnboardInviteRevoke  L33332-33340  function async  tabs: Owner_Invites  calls: json, fetchTab, updateRow
ownerOnboardInfo  L33343-33349  function async  calls: ooFindInvite, ooInviteState, json, ooInviteProblem
ooPinTaken  L33352-33356  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchTabs  tests: owner-onboarding
ownerOnboardCheckPin  L33359-33371  function async  tabs: Owner_Invites  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, updateRow, ownerOnboardPinCheck, ooPinTaken
ownerOnboardSubmit  L33375-33524  function async  tabs: Keys, Owner_Invites, Owners, Properties, Tenants, Units  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, ownerOnboardValidate, ooPinTaken, fetchTab, normalizePhone, ooToken, updateRow, ensureColumns, addOwnerWithQBSync (+7)  tests: auth-session-pin-failure-reports
ownerPinPropose  L33537-33548  function  calls: ownerOnboardPinCheck  tests: owner-pin-backfill
ooPinHolders  L33550-33560  function async  calls: fetchTabs  tests: owner-pin-backfill
ownerPinSuggest  L33561-33580  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerPinPropose  tests: owner-pin-backfill
ownerPinSet  L33581-33607  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerOnboardPinCheck, updateRow  tests: owner-pin-backfill
vendorBillExtract  L33614-33627  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
autoLinkReceipt  L33630-33641  function async  tabs: Properties, Work_Orders  calls: fetchTab
receiptIntake  L33644-33668  function async  tabs: Receipts_Queue  calls: driveIdFromUrl, getAccessToken, driveDownload, json, receiptExtract, fetchConfig, softFail, autoLinkReceipt, ensureTab, addRow  tests: money-proposals-qb-link-failure-reports
receiptScan  L33672-33721  function async  tabs: Receipts_Queue  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, getAccessToken, json, findOrCreateFolder, setConfigKey, fetchTab, aiCreditErrorTextIsOutage, receiptIntake, aiCreditIsPausedError, schedErrText  tests: scheduler
listReceiptQueue  L33723-33727  function async  tabs: Receipts_Queue  calls: fetchTab, json
approveReceiptQueue  L33730-33753  function async  tabs: Receipts_Queue  calls: json, fetchTab, fetchConfig, driveIdFromUrl, getAccessToken, driveDownload, safe, uploadFileToDrive, updateRow, setConfigKey, softFail  tests: json-cells-safe-failure-reports
b64url  L33757-33757  function  tests: read-layer, second-sheets-identity, str-cal-impersonate
_last4  L33779-33779  function  tests: wo-share-send, wo-share
woShareAuth  L33783-33788  function async  calls: verifySessionToken  tests: vendor-invoice-extract, wo-share
woShareBuild  L33792-33821  function async  tabs: Properties, Units, Vendors, Work_Orders  calls: ensureColumns, fetchTabs, findWO, _last4, makeSessionToken, formatUnitLabel  tests: wo-share-send
woShareLink  L33824-33830  function async  calls: json, woShareBuild  tests: vendor-assign-email, vendor-portal-link, wo-share-send
woShareSend  L33839-33871  function async  calls: json, woShareBuild, plausiblyNonEnglish, translateForVendorDetailed, smsGatedSend, logTelemetry  tests: wo-share-send
woShareRevoke  L33874-33884  function async  tabs: Work_Orders  calls: json, ensureColumns, fetchTab, findWO, updateWOFields
woSharedUnlock  L33887-33917  function async  tabs: Vendors, Work_Orders  calls: json, verifySessionToken, fetchTabs, findWO, _last4, checkPinLockout, recordPinFailure, clearPinLockout, makeSessionToken
woSharedRead  L33920-33984  function async  tabs: Attachments, Keys, Master_Keys, Properties, Tenants, Units, Vendor_Bills, Vendors, Work_Orders  calls: woShareAuth, json, fetchTabs, fetchConfig, fetchMasterKeyHolders, findWO, parseJsonCell, enrichWO, maxPriceNum, fetchTab, translateText  tests: json-cells-safe-failure-reports, wo-max-price
woSharedUploadSession  L33988-34017  function async  tabs: Properties, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, createUploadSession  tests: shared-link-file-type
woSharedLogAttachment  L34020-34034  function async  calls: woShareAuth, json, logAttachment  tests: drive-std-filename, shared-link-file-type
woSharedStatus  L34037-34047  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, updateStatus
woSharedBillExtract  L34055-34069  function async  calls: woShareAuth, json, invoiceExtract  tests: vendor-invoice-extract
selfTestInvoiceExtract  L34083-34113  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
woSharedBill  L34117-34144  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, translateText, addVendorBill
woSharedReceipt  L34147-34158  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, translateText, addReceipt
mergeVendorChecklist  L34162-34172  function  calls: parseChecklistItems  tests: invoice-work-done, json-cells-gate-failure-reports
woSharedChecklist  L34175-34186  function async  tabs: Vendors, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, mergeVendorChecklist, saveChecklist  tests: invoice-work-done
woSharedNote  L34189-34199  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, addWONote
_b64urlBytes  L34202-34202  function  tests: fix-check, insp-billing, vendor-invoice-extract, wo-share
_b64urlToBytes  L34203-34203  function  tests: fix-check, vendor-invoice-extract, wo-share
_hmac  L34204-34204  function async  calls: _b64urlBytes  tests: appointment-shift, delivery-email-intake, fix-check, vendor-invoice-extract (+1)
makeSessionToken  L34205-34205  function async  calls: _b64urlBytes, _hmac  tests: fix-check, portal-admin-view, send-failure-reports, session-auth (+4)
verifySessionToken  L34206-34207  function async  calls: _hmac, _b64urlToBytes  tests: fix-check, queue-v2, session-auth, vendor-invoice-extract (+1)
fuWoLabel  L34210-34210  function  tests: fix-check
fuCap  L34244-34244  arrow
fuS  L34245-34245  arrow
fuClip  L34246-34246  arrow  calls: fuS
fuT  L34247-34247  arrow
fuAddDays  L34248-34248  function
fuDateLabel  L34252-34256  function  calls: fuS  tests: fix-check
fuSegmentScores  L34273-34281  function
fuBestType  L34282-34282  function
fuSplitSegments  L34284-34286  function  calls: fuS
fuFindObject  L34295-34299  function  calls: fuS
fuFindIn  L34303-34303  function  calls: fuS
fuFallbackLabel  L34306-34312  function  calls: fuS
fuLabelFor  L34313-34341  function  calls: fuFindObject, fuFindIn, fuS, fuFallbackLabel  tests: fix-check
classifyIssue  L34345-34371  function  calls: fuS, fuSplitSegments, fuSegmentScores, fuBestType, fuLabelFor  tests: fix-check
fuOpt  L34387-34387  function  calls: fuT
fuSafety  L34388-34388  function  calls: fuT
fuQuestionSpec  L34390-34461  function  calls: fuT, fuS, fuDateLabel, fuSafety, fuCap, fuOpt  tests: fix-check
fuValidateAnswer  L34463-34483  function  calls: fuS, fuClip  tests: fix-check
fuSuggestNext  L34488-34510  function  calls: fuS, fuParseJson, fuWoLabel  tests: fix-check
fuParseJson  L34511-34511  function  calls: fuS
fuResolveTenants  L34516-34538  function  calls: fuS, isTenantCurrent, tenantsForDispatch  tests: fix-check
fuGateVerdict  L34549-34561  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, isQuietHoursNow  tests: fix-check, property-toggles
fuFirstName  L34564-34564  arrow  calls: fuS
fuMessage  L34565-34573  function  tests: fix-check
fuOutgoing  L34575-34575  arrow  calls: withTenantStopNote
fuSha256  L34578-34578  function async  tests: fix-check, property-toggles
fuConstEq  L34579-34579  function
fuTokenCheck  L34581-34590  function async  calls: _hmac, fuConstEq, _b64urlToBytes  tests: fix-check
fuMintToken  L34591-34594  function async  calls: makeSessionToken  tests: fix-check
fuAddHash  L34596-34596  function  calls: fuS  tests: fix-check
fuHashMatches  L34597-34597  function  calls: fuS, fuConstEq  tests: fix-check
fuLinkFor  L34598-34601  function  calls: fuS, isStaging
fuEnsureTab  L34604-34607  function async  tabs: WO_Followups  calls: ensureTab, ensureColumns
fuReadAll  L34608-34611  function async  tabs: WO_Followups  calls: fetchTab, isMissingTabError
fuTelemetry  L34612-34615  function async  calls: logTelemetry  tests: fix-check
fuWrite  L34617-34626  function async  tabs: WO_Followups  calls: updateRow, fetchTab, fuS
fuCreate  L34627-34632  function async  tabs: WO_Followups  calls: addRow
fuAdminAlert  L34633-34645  function async  calls: getAdminSmsRecipient, smsGatedSend, fuS, fuTelemetry
fuAddress  L34646-34646  arrow  calls: fuS, formatUnitLabel
followupPreview  L34650-34691  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: fuS, json, fetchTabs, findWO, fuResolveTenants, classifyIssue, fuClip, fuLabelFor, fetchConfig, fuGateVerdict, fuQuestionSpec, fuAddress (+4)  tests: fix-check
followupSend  L34696-34753  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fuS, json, fuClip, fetchTabs, findWO, fuResolveTenants, fetchConfig, fuGateVerdict, fuEnsureTab, fuReadAll, fuWoLabel, fuCreate (+13)  tests: fix-check
fuSendOutcome  L34755-34762  function  tests: fix-check
followupLink  L34766-34776  function async  calls: fuS, json, fuReadAll, fuAddDays, fuMintToken, fuWrite, fuAddHash, fuSha256, fuLinkFor  tests: fix-check
followupClose  L34778-34786  function async  calls: fuS, json, fuReadAll, fuWrite, fuClip, logWOAudit  tests: fix-check
followupList  L34790-34801  function async  tabs: Work_Orders  calls: fuS, fuReadAll, fetchTab, findWO, fuSuggestNext, fuParseJson, json  tests: fix-check
fuAuth  L34805-34814  function async  calls: fuTokenCheck, fuS, fuReadAll, fuHashMatches, fuSha256
fuRowSpec  L34815-34815  arrow  calls: fuQuestionSpec
fixPage  L34817-34835  function async  tabs: Properties, Tenants, Units  calls: fuAuth, fetchConfig, fuS, fuTelemetry, json, fetchTab, fuFirstName, fuAddress, fuRowSpec, fuParseJson  tests: fix-check
fixAnswer  L34837-34873  function async  tabs: Work_Orders  calls: fuAuth, json, fuRowSpec, fuValidateAnswer, fuParseJson, fuWrite, fuTelemetry, fuAdminAlert, fuWoLabel, fuSuggestNext, fuS, fetchTab (+2)  tests: fix-check
fixUploadSession  L34876-34886  function async  tabs: Properties, Work_Orders  calls: fuAuth, json, fuS, fetchTab, findWO, createUploadSession, fuClip  tests: fix-check
fixLogAttachment  L34887-34899  function async  calls: fuAuth, json, fuClip, fuS, logAttachment, fuWrite  tests: fix-check
fuSweepDue  L34903-34906  function  calls: fuS  tests: fix-check
fuInReminderWindow  L34907-34907  function  calls: etHour  tests: fix-check
followupSweep  L34908-34956  function async  tabs: Owners, Properties, Tenants, Units  calls: fuReadAll, fuSweepDue, fuInReminderWindow, fetchTab, fetchConfig, fuWrite, fuS, fuGateVerdict, fuMintToken, fuLinkFor, fuAddHash, fuSha256 (+9)  tests: fix-check
schedRunFollowupSweep  L34957-34960  function async  calls: followupSweep  tests: fix-check
fuDigestLines  L34962-34980  function async  tabs: Work_Orders  calls: fuReadAll, fetchTab, fuSuggestNext, findWO, fuS, fuWoLabel, fuTelemetry  tests: digest-soft-failure, fix-check, repeat-units
ppStr  L35000-35000  arrow  tests: property-toggles
ppIdx  L35002-35002  arrow  tests: property-toggles
ppOwnerName  L35003-35003  arrow  calls: ppStr  tests: property-toggles
ppFail  L35004-35004  arrow async  calls: reportFailure  tests: property-toggles
ppAudit  L35005-35005  arrow async  calls: logTelemetry  tests: property-toggles
ppResolveGateProperty  L35010-35020  function async  tabs: Properties, Work_Orders  calls: ppStr, fetchTabs, findWO  tests: property-toggles, wo-combine, wo-duplicate, wo-split
propertyDetail  L35023-35054  function async  tabs: Owners, Properties, Tenants, Units  calls: ppStr, json, fetchTabs, propToggleStates, resolveTenantWOAccess, ppOwnerName, smsToggleOn  tests: property-toggles
ppWriteCells  L35058-35071  function async  calls: sheetsRequest, col, invalidateTabCache, ppStr  tests: property-toggles
propertyToggleSet  L35075-35096  function async  tabs: Properties  calls: ppStr, propToggleDef, json, fetchTab, propToggleRaw, ensureColumns, updateRowVerified, ppFail, ppAudit, propToggleOn  tests: property-toggles
propertyInfoSave  L35099-35119  function async  tabs: Owners, Properties  calls: ppStr, json, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
propertyUnitSave  L35122-35138  function async  tabs: Units  calls: ppStr, json, ensureColumns, fetchTab, updateRowVerified, ppFail, ppAudit  tests: property-toggles
ownerToggleApplyHandler  L35142-35179  function async  tabs: Owners, Properties  calls: ppStr, json, invalidateTabCache, fetchTabs, ownerToggleApplyPlan, fuSha256, ppOwnerName, smsToggleOn, ensureColumns, sheetsRequest, idColIndex, ppWriteCells (+2)  tests: property-toggles
propertyMarkDuplicate  L35183-35212  function async  tabs: Properties, Tenants, Units, Work_Orders  calls: ppStr, json, invalidateTabCache, fetchTabs, updateRowVerified, ppFail, ppAudit, ensureColumns, etTodayISO  tests: property-toggles
ppSheetRange  L35215-35215  arrow  tests: property-toggles
propertyMergeLoad  L35217-35229  function async  calls: sheetsRequest, ppSheetRange, propertyRefTargets  tests: property-toggles
ppRawObj  L35230-35230  arrow  calls: idColIndex  tests: property-toggles
propertyMergePlan  L35233-35280  function  calls: ppRawObj, ppStr, propertyMergeFieldPlan, propertyRefTargets, idColIndex, propertyRefCellHits, propertyRefCellRepoint, ppIdx  tests: property-toggles
ppMergeView  L35281-35281  arrow  tests: property-toggles
propertyMergeHandler  L35285-35333  function async  tabs: Properties  calls: ppStr, json, propertyMergeLoad, ppFail, propertyMergePlan, fuSha256, ppMergeView, propertyMergeWrites, ensureColumns, ppRawObj, updateRowVerified, ppWriteCells (+3)  tests: property-toggles
smsGatePreviewHandler  L35337-35355  function async  calls: ppStr, json, fetchConfig, fetchTabs, smsGatePreview, ppOwnerName, propertyOwnerEmailOn  tests: property-toggles
isPathAllowedForRole  L35375-35375  function  tests: fix-check, intake-guided, property-toggles, receipt-refund (+4)
