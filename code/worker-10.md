# worker-10 - worker.js lines 35762-38955
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

_utf8B64url  L35762-35766  function  tests: config-redaction, insp-billing, insp-booking, str-cal-impersonate (+3)
gmailSendEmail  L35768-35805  function async  calls: woSilentCheck, demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, _utf8B64url  tests: appointment-shift, delivery-relay, demo-guard, digest-email (+21)
_escHtml  L35807-35807  function  tests: digest-email, insp-billing, owner-summary, qb-batch-and-reverse (+5)
summarizeItemsCheap  L35814-35826  function async  calls: itemsSummarizePrompt, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: ai-bench
itemsSummarizePrompt  L35870-35872  function  tests: ai-bench, selftest-ai-eval
judgePromptText  L35874-35892  function  tests: ai-bench, judge-write-gate
aiBenchPrompt  L35894-35894  function  calls: itemsSummarizePrompt, judgePromptText
aiBenchCheck  L35896-35910  function  tests: ai-bench
aiBenchCost  L35912-35915  function  tests: ai-bench
aiBenchP50  L35916-35916  function
aiBenchSummarize  L35918-35932  function  calls: aiBenchP50  tests: ai-bench
adminAiBench  L35935-35990  function async  tabs: Ops_AI_Bench  calls: json, aiCreditCheck, aiBenchPrompt, callGemini, callClaude, aiBenchCheck, aiCreditIsPausedError, schedErrText, aiBenchCost, ensureTab, ensureColumns, sheetsRequest (+2)  tests: ai-bench
aiHouseFactsHits  L36002-36010  function  tests: ai-bench, ai-house-facts
aiHouseFactsText  L36013-36049  function  calls: clean  tests: ai-house-facts
aiHouseFacts  L36051-36060  function async  tabs: Properties, Units, Vendors  calls: fetchTabs, fetchConfig, aiHouseFactsText, aiHouseFactsHits  tests: ai-house-facts
aiHouseFactsSafe  L36062-36070  function async  calls: aiHouseFacts, schedErrText, logTelemetry  tests: ai-house-facts
aiCacheTest  L36073-36092  function async  calls: aiHouseFactsSafe, json, routeAI, schedErrText  tests: ai-house-facts
adminItemsSummarizeTest  L36111-36138  function async  calls: routeAICall, routeAIValid, json  tests: admin-items-summarize-test
backfillItemsSummary  L36145-36164  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, parseJsonCell, summarizeItemsCheap, updateRow, aiCreditIsPausedError  tests: json-cells-safe-failure-reports, qb-batch-and-reverse, scheduler
receiptsImageCheck  L36175-36202  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, softFail, _recoverReceiptSourceFile, json  tests: read-fallbacks-failure-reports
_recoverReceiptSourceFile  L36209-36217  function  tests: qb-batch-and-reverse, receipt-expense-path
qbBatchStatus  L36231-36236  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-recon-reassign-refund-search, receipt-split
qbBatchWaiting  L36238-36243  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbBatchSendable  L36246-36252  function  calls: qbBatchWaiting, qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchSubject  L36253-36253  function  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchWrite  L36255-36259  function async  tabs: Receipts  calls: updateRow  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchFresh  L36264-36268  function async  tabs: Receipts  calls: invalidateTabCache, fetchTab  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchStillDue  L36270-36274  function  calls: qbBatchSendable  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
qbBatchClaimHeld  L36276-36279  function  calls: qbBatchStatus  tests: qb-batch-and-reverse, receipt-expense-path, receipt-split
sendReceiptsToQBEmail  L36291-36413  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchConfig, softFail, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchSendable, fetchTabSoft, qbBatchSubject, qbBatchFresh, qbBatchStillDue (+9)  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+1)
qbBatchHoursUntil  L36419-36425  function  calls: schedAtMinutes  tests: qb-batch-and-reverse
qbBatchEtDayMinutes  L36427-36437  function  tests: qb-batch-and-reverse
qbBatchListItem  L36439-36452  function  calls: qbBatchStatus  tests: qb-batch-and-reverse
qbBatchList  L36454-36479  function async  tabs: Properties, Receipt_Recon_Queue, Receipts, Work_Orders  calls: fetchTab, json, fetchTabSoft, qbBatchWaiting, qbBatchListItem, qbBatchSubject, schedParseState, schedCell, schedReadConfigRows, schedEffective, qbBatchHoursUntil, schedEtParts (+1)  tests: qb-batch-and-reverse
qbBatchAction  L36482-36503  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWaiting, qbBatchStatus, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchDeleteDone  L36505-36514  function async  tabs: Receipts  calls: json, ensureColumns, fetchTab, qbBatchWrite  tests: qb-batch-and-reverse
qbBatchQueuedNote  L36516-36516  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
qbDeleteNeeded  L36518-36524  function  calls: qbBatchSubject  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
bytesToB64  L36527-36531  function  tests: bug-class-tripwires, plate-reader, qb-batch-and-reverse, receipt-expense-path (+2)
gmailSendEmailWithAttachment  L36539-36572  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: demo-guard, qb-batch-and-reverse, receipt-expense-path, str-cal-impersonate (+4)
gmailSendEmailMulti  L36576-36599  function async  calls: demoGuardEmail, isStaging, gmailSendEmail, gmailAccessToken, _utf8B64url  tests: bug-class-tripwires, demo-guard, fi-urgent-send, vendor-assign-email
receiptApplyRefundDetection  L36618-36632  function  tests: receipt-refund
receiptExtract  L36634-36644  function async  calls: bytesToB64, routeAI, receiptApplyRefundDetection  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
statementExtract  L36654-36680  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: statement-import, statement-judge-wire
invoiceExtract  L36695-36726  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote  tests: vendor-invoice-extract
receiptImageExtractMultiple  L36733-36755  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
vendorBillReconcileReceipts  L36768-36801  function async  tabs: Receipts  calls: json, receiptImageExtractMultiple, fetchTab, softFail  tests: json-cells-gate-failure-reports
contactExtract  L36809-36833  function async  calls: bytesToB64, routeAI, aiCreditIsPausedError, aiFailOpenNote
contactCardExtractFromBody  L36837-36848  function async  calls: json, contactExtract
vendorSetupSubmit  L36858-36868  function async  tabs: Vendors  calls: json, ensureColumns, addRow
nteParse  L36898-36904  function  calls: money2  tests: owner-nte
nteDecision  L36907-36914  function  calls: nteParse, money2  tests: owner-nte
ownerUpdateWithNte  L36917-36941  function async  tabs: Owners  calls: updateRow, nteParse, json, fetchTab, updateRowVerified, softFail, logTelemetry  tests: owner-nte
ooClean  L36951-36953  function  tests: contact-role-collision, owner-onboarding
ooDigits  L36954-36954  function  tests: contact-role-collision, owner-onboarding
ooPhoneOk  L36955-36958  function  calls: ooDigits  tests: contact-role-collision, owner-onboarding
ooEmailOk  L36959-36959  function  tests: contact-role-collision, owner-onboarding
ownerOnboardPinCheck  L36962-36970  function  tests: contact-role-collision, owner-onboarding, owner-pin-backfill
ownerOnboardInferMarket  L36972-36978  function  tests: contact-role-collision, owner-onboarding
ownerOnboardValidate  L36982-37089  function  calls: ooClean, ooPhoneOk, ooEmailOk, ownerOnboardPinCheck, ooDigits, tenantDatesError, rosterNormDate  tests: contact-role-collision, owner-onboarding
ooToken  L37091-37095  function  tests: contact-role-collision
ooInviteState  L37096-37104  function  tests: contact-role-collision, owner-onboarding
ooFindInvite  L37105-37111  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab  tests: contact-role-collision
ooInviteProblem  L37112-37117  function  tests: contact-role-collision, owner-onboarding
ownerOnboardInviteCreate  L37120-37135  function async  tabs: Owner_Invites  calls: ensureTab, ooToken, ooClean, ooDigits, addRow, softFail, json  tests: auth-session-pin-failure-reports
ownerOnboardInvites  L37138-37151  function async  tabs: Owner_Invites  calls: ensureTab, fetchTab, json, ooInviteState
ownerOnboardInviteRevoke  L37154-37162  function async  tabs: Owner_Invites  calls: json, fetchTab, updateRow
ownerOnboardInfo  L37165-37171  function async  calls: ooFindInvite, ooInviteState, json, ooInviteProblem
ooPinTaken  L37174-37178  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchTabs  tests: contact-role-collision, owner-onboarding
ownerOnboardCheckPin  L37181-37193  function async  tabs: Owner_Invites  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, updateRow, ownerOnboardPinCheck, ooPinTaken
contactCollisionsIn  L37202-37227  function  calls: normalizePhone  tests: contact-role-collision
contactRoleCollision  L37228-37231  function async  tabs: Owner_Users, Owners, Tenants, Vendors  calls: fetchTabs, contactCollisionsIn  tests: contact-role-collision
withContactCollisions  L37234-37249  function async  calls: contactRoleCollision, logTelemetry, json, softFail  tests: contact-role-collision, owner-nte, vendor-doc-expiry
ownerOnboardSubmit  L37250-37417  function async  tabs: Keys, Owner_Invites, Owners, Properties, Tenants, Units  calls: ooFindInvite, ooInviteState, json, ooInviteProblem, ownerOnboardValidate, ooPinTaken, contactRoleCollision, ooToken, updateRow, fetchTab, ensureColumns, addOwnerWithQBSync (+8)  tests: auth-session-pin-failure-reports, contact-role-collision
ownerPinPropose  L37430-37441  function  calls: ownerOnboardPinCheck  tests: owner-pin-backfill
ooPinHolders  L37443-37453  function async  calls: fetchTabs  tests: owner-pin-backfill
ownerPinSuggest  L37454-37473  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerPinPropose  tests: owner-pin-backfill
ownerPinSet  L37474-37500  function async  tabs: Owners  calls: json, fetchTab, ooPinHolders, ownerOnboardPinCheck, updateRow  tests: owner-pin-backfill
vendorBillExtract  L37507-37520  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
autoLinkReceipt  L37523-37534  function async  tabs: Properties, Work_Orders  calls: fetchTab
receiptIntake  L37537-37561  function async  tabs: Receipts_Queue  calls: driveIdFromUrl, getAccessToken, driveDownload, json, receiptExtract, fetchConfig, softFail, autoLinkReceipt, ensureTab, addRow  tests: money-proposals-qb-link-failure-reports
receiptScan  L37565-37614  function async  tabs: Receipts_Queue  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, getAccessToken, json, findOrCreateFolder, setConfigKey, fetchTab, aiCreditErrorTextIsOutage, receiptIntake, aiCreditIsPausedError, schedErrText  tests: scheduler
listReceiptQueue  L37616-37620  function async  tabs: Receipts_Queue  calls: fetchTab, json
approveReceiptQueue  L37623-37646  function async  tabs: Receipts_Queue  calls: json, fetchTab, fetchConfig, driveIdFromUrl, getAccessToken, driveDownload, safe, uploadFileToDrive, updateRow, setConfigKey, softFail  tests: json-cells-safe-failure-reports
b64url  L37650-37650  function  tests: google-token-retry, read-layer, second-sheets-identity, str-cal-impersonate
_last4  L37672-37672  function  tests: wo-share-send, wo-share
woShareAuth  L37676-37681  function async  calls: verifySessionToken  tests: vendor-invoice-extract, wo-share
woShareBuild  L37685-37714  function async  tabs: Properties, Units, Vendors, Work_Orders  calls: ensureColumns, fetchTabs, findWO, _last4, makeSessionToken, formatUnitLabel  tests: wo-share-send
woShareLink  L37717-37723  function async  calls: json, woShareBuild  tests: vendor-assign-email, vendor-portal-link, wo-share-send
woShareSend  L37732-37764  function async  calls: json, woShareBuild, plausiblyNonEnglish, translateForVendorDetailed, smsGatedSend, logTelemetry  tests: queue-v3, wo-share-send
woShareRevoke  L37767-37777  function async  tabs: Work_Orders  calls: json, ensureColumns, fetchTab, findWO, updateWOFields
woSharedUnlock  L37780-37810  function async  tabs: Vendors, Work_Orders  calls: json, verifySessionToken, fetchTabs, findWO, _last4, checkPinLockout, recordPinFailure, clearPinLockout, makeSessionToken
woSharedRead  L37813-37877  function async  tabs: Attachments, Keys, Master_Keys, Properties, Tenants, Units, Vendor_Bills, Vendors, Work_Orders  calls: woShareAuth, json, fetchTabs, fetchConfig, fetchMasterKeyHolders, findWO, parseJsonCell, enrichWO, maxPriceNum, fetchTab, translateText  tests: json-cells-safe-failure-reports, wo-max-price
woSharedUploadSession  L37881-37910  function async  tabs: Properties, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, createUploadSession  tests: shared-link-file-type
woSharedLogAttachment  L37913-37927  function async  calls: woShareAuth, json, logAttachment  tests: drive-std-filename, shared-link-file-type
woSharedStatus  L37930-37940  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, updateStatus
woSharedBillExtract  L37948-37962  function async  calls: woShareAuth, json, invoiceExtract  tests: vendor-invoice-extract
selfTestInvoiceExtract  L37976-38006  function async  calls: json, invoiceExtract  tests: vendor-invoice-extract
AI_EVAL_FLOWS.translate_en_es  L38017-38017  method async  calls: aiEvalClaudeText, translatePromptText  tests: selftest-ai-eval
AI_EVAL_FLOWS.translate_es_en  L38018-38018  method async  calls: aiEvalClaudeText, translatePromptText  tests: selftest-ai-eval
AI_EVAL_FLOWS.fi_reword  L38019-38019  method async  calls: aiEvalRoute, fiRewordPrompt, fiStr  tests: selftest-ai-eval
AI_EVAL_FLOWS.fi_route  L38020-38025  method async  calls: aiEvalRoute, fiBuildRoutePrompt  tests: selftest-ai-eval
AI_EVAL_FLOWS.items_summarize  L38026-38030  method async  calls: aiEvalRoute, itemsSummarizePrompt  tests: selftest-ai-eval
aiEvalRoute  L38032-38035  function async  calls: routeAI  tests: selftest-ai-eval
aiEvalClaudeText  L38036-38041  function async  calls: anthropicMessages  tests: selftest-ai-eval
selfTestAiEval  L38042-38063  function async  calls: json, aiCreditIsPausedError  tests: selftest-ai-eval
woSharedBill  L38069-38105  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, softFail, translateText, addVendorBill  tests: shared-bill-scope
woSharedReceipt  L38108-38119  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, translateText, addReceipt
mergeVendorChecklist  L38122-38124  function  calls: mergeChecklist, parseChecklistItems  tests: checklist-merge, invoice-work-done
woSharedChecklist  L38127-38136  function async  tabs: Vendors, Work_Orders  calls: woShareAuth, json, fetchTab, findWO, saveChecklist  tests: invoice-work-done
woSharedNote  L38139-38149  function async  tabs: Vendors  calls: woShareAuth, json, fetchTab, addWONote
_b64urlBytes  L38152-38152  function  tests: fix-check, insp-billing, vendor-invoice-extract, wo-share
_b64urlToBytes  L38153-38153  function  tests: fix-check, vendor-invoice-extract, wo-share
_hmac  L38154-38154  function async  calls: _b64urlBytes  tests: appointment-shift, delivery-email-intake, fix-check, vendor-invoice-extract (+1)
makeSessionToken  L38155-38155  function async  calls: _b64urlBytes, _hmac  tests: fix-check, portal-admin-view, send-failure-reports, session-auth (+4)
verifySessionToken  L38156-38157  function async  calls: _hmac, _b64urlToBytes  tests: fix-check, queue-v2, queue-v3, session-auth (+2)
fuWoLabel  L38160-38160  function  tests: fix-check
fuCap  L38194-38194  arrow
fuS  L38195-38195  arrow
fuClip  L38196-38196  arrow  calls: fuS
fuT  L38197-38197  arrow
fuAddDays  L38198-38198  function
fuDateLabel  L38202-38206  function  calls: fuS  tests: fix-check
fuSegmentScores  L38223-38231  function
fuBestType  L38232-38232  function
fuSplitSegments  L38234-38236  function  calls: fuS
fuFindObject  L38245-38249  function  calls: fuS
fuFindIn  L38253-38253  function  calls: fuS
fuFallbackLabel  L38256-38262  function  calls: fuS
fuLabelFor  L38263-38291  function  calls: fuFindObject, fuFindIn, fuS, fuFallbackLabel  tests: fix-check
classifyIssue  L38295-38321  function  calls: fuS, fuSplitSegments, fuSegmentScores, fuBestType, fuLabelFor  tests: fix-check
fuOpt  L38337-38337  function  calls: fuT
fuSafety  L38338-38338  function  calls: fuT
fuQuestionSpec  L38340-38411  function  calls: fuT, fuS, fuDateLabel, fuSafety, fuCap, fuOpt  tests: fix-check
fuValidateAnswer  L38413-38433  function  calls: fuS, fuClip  tests: fix-check
fuSuggestNext  L38438-38460  function  calls: fuS, fuParseJson, fuWoLabel  tests: fix-check
fuParseJson  L38461-38461  function  calls: fuS
fuResolveTenants  L38466-38488  function  calls: fuS, isTenantCurrent, tenantsForDispatch  tests: fix-check
fuGateVerdict  L38499-38511  function  calls: smsGateDecision, smsToggleOn, tenantMovedOut, smsPropertyGateFlags, normalizePhone, isQuietHoursNow  tests: fix-check, property-toggles
fuFirstName  L38514-38514  arrow  calls: fuS
fuMessage  L38515-38523  function  tests: fix-check
fuOutgoing  L38525-38525  arrow  calls: withTenantStopNote
fuSha256  L38528-38528  function async  tests: fix-check, property-duplicate-sweep, property-toggles
fuConstEq  L38529-38529  function
fuTokenCheck  L38531-38540  function async  calls: _hmac, fuConstEq, _b64urlToBytes  tests: fix-check
fuMintToken  L38541-38544  function async  calls: makeSessionToken  tests: fix-check
fuAddHash  L38546-38546  function  calls: fuS  tests: fix-check
fuHashMatches  L38547-38547  function  calls: fuS, fuConstEq  tests: fix-check
fuLinkFor  L38548-38551  function  calls: fuS, isStaging
fuEnsureTab  L38554-38557  function async  tabs: WO_Followups  calls: ensureTab, ensureColumns
fuReadAll  L38558-38561  function async  tabs: WO_Followups  calls: fetchTab, isMissingTabError
fuTelemetry  L38562-38565  function async  calls: logTelemetry  tests: fix-check
fuWrite  L38567-38576  function async  tabs: WO_Followups  calls: updateRow, fetchTab, fuS
fuCreate  L38577-38582  function async  tabs: WO_Followups  calls: addRow
fuAdminAlert  L38583-38595  function async  calls: getAdminSmsRecipient, smsGatedSend, fuS, fuTelemetry
fuAddress  L38596-38596  arrow  calls: fuS, formatUnitLabel
followupPreview  L38600-38641  function async  tabs: Owners, Properties, Tenants, Units, Vendors, Work_Orders  calls: fuS, json, fetchTabs, findWO, fuResolveTenants, classifyIssue, fuClip, fuLabelFor, fetchConfig, fuGateVerdict, fuQuestionSpec, fuAddress (+4)  tests: fix-check
followupSend  L38646-38703  function async  tabs: Owners, Properties, Tenants, Units, Work_Orders  calls: fuS, json, fuClip, fetchTabs, findWO, fuResolveTenants, fetchConfig, fuGateVerdict, fuEnsureTab, fuReadAll, fuWoLabel, fuCreate (+13)  tests: fix-check
fuSendOutcome  L38705-38712  function  tests: fix-check
followupLink  L38716-38726  function async  calls: fuS, json, fuReadAll, fuAddDays, fuMintToken, fuWrite, fuAddHash, fuSha256, fuLinkFor  tests: fix-check
followupClose  L38728-38736  function async  calls: fuS, json, fuReadAll, fuWrite, fuClip, logWOAudit  tests: fix-check
followupList  L38740-38751  function async  tabs: Work_Orders  calls: fuS, fuReadAll, fetchTab, findWO, fuSuggestNext, fuParseJson, json  tests: fix-check
fuAuth  L38755-38764  function async  calls: fuTokenCheck, fuS, fuReadAll, fuHashMatches, fuSha256
fuRowSpec  L38765-38765  arrow  calls: fuQuestionSpec
fixPage  L38767-38785  function async  tabs: Properties, Tenants, Units  calls: fuAuth, fetchConfig, fuS, fuTelemetry, json, fetchTab, fuFirstName, fuAddress, fuRowSpec, fuParseJson  tests: fix-check
fixAnswer  L38787-38823  function async  tabs: Work_Orders  calls: fuAuth, json, fuRowSpec, fuValidateAnswer, fuParseJson, fuWrite, fuTelemetry, fuAdminAlert, fuWoLabel, fuSuggestNext, fuS, fetchTab (+2)  tests: fix-check
fixUploadSession  L38826-38836  function async  tabs: Properties, Work_Orders  calls: fuAuth, json, fuS, fetchTab, findWO, createUploadSession, fuClip  tests: fix-check
fixLogAttachment  L38837-38849  function async  calls: fuAuth, json, fuClip, fuS, logAttachment, fuWrite  tests: fix-check
fuSweepDue  L38853-38856  function  calls: fuS  tests: fix-check
fuInReminderWindow  L38857-38857  function  calls: etHour  tests: fix-check
followupSweep  L38858-38906  function async  tabs: Owners, Properties, Tenants, Units  calls: fuReadAll, fuSweepDue, fuInReminderWindow, fetchTab, fetchConfig, fuWrite, fuS, fuGateVerdict, fuMintToken, fuLinkFor, fuAddHash, fuSha256 (+9)  tests: fix-check
schedRunFollowupSweep  L38907-38910  function async  calls: followupSweep  tests: fix-check
fuDigestLines  L38912-38930  function async  tabs: Work_Orders  calls: fuReadAll, fetchTab, fuSuggestNext, findWO, fuS, fuWoLabel, fuTelemetry  tests: digest-soft-failure, fix-check, repeat-units
ppStr  L38950-38950  arrow  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
ppIdx  L38952-38952  arrow  tests: property-duplicate-sweep, property-toggles
ppOwnerName  L38953-38953  arrow  calls: ppStr  tests: property-toggles
ppFail  L38954-38954  arrow async  calls: reportFailure  tests: merged-property-leftovers, property-duplicate-sweep, property-toggles
ppAudit  L38955-38955  arrow async  calls: logTelemetry  tests: property-duplicate-sweep, property-toggles
