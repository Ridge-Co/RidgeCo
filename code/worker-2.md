# worker-2 - worker.js lines 4847-8887
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

receiptPropertyHint  L4847-4861  function  calls: receiptWORef, matchReceiptCandidates, _rcPropActive, receiptUnitHint  tests: receipt-accuracy-wiring, receipt-accuracy
rankReceiptWOs  L4873-4893  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
receiptCardStatus  L4897-4904  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptCardLast4Strict  L4906-4906  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptIsVendorInvoice  L4911-4915  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcStoreKey  L4922-4926  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
_rcInvKey  L4927-4927  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptDupSignals  L4928-4953  function  calls: _rcStoreKey, _rcInvKey  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptRuleDecision  L4959-4978  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptIsDuplicate  L4982-4986  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-refund, receipt-suggest-core, receipt-suggest
receiptRefundFindMatches  L4996-5038  function  calls: _rcNorm  tests: receipt-refund
receiptDuplicatesAtProperty  L5050-5070  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-duplicate-checker, receipt-recon-rescan-guard
qbInvoiceCandidatesByDate  L5076-5084  function  tests: receipt-duplicate-checker
receiptSuggestCore  L5093-5168  function  calls: receiptIsVendorInvoice, receiptPropertyHint, receiptCardStatus, rankReceiptWOs, receiptIsDuplicate  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap (+2)
receiptCustomerCards  L5173-5176  function async  calls: fetchConfig  tests: receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCardListFromCfg  L5182-5182  function  tests: receipt-accuracy-wiring
receiptCardLabelsFromCfg  L5183-5183  function  calls: parseJsonCell  tests: json-cells-safe-failure-reports, receipt-accuracy-wiring
receiptAccuracyCtx  L5184-5196  function async  tabs: Units  calls: fetchConfig, schedErrText, receiptCardListFromCfg, receiptCardLabelsFromCfg, fetchTab  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptLoadRules  L5199-5203  function async  tabs: Receipt_Rules  calls: ensureTab, fetchTab, isMissingTabError, schedErrText  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptSuggest  L5207-5221  function async  tabs: Properties, Receipts, Work_Orders  calls: receiptAccuracyCtx, fetchTabs, receiptSuggestCore, json  tests: receipt-accuracy-wiring
receiptReconGmailIdFromDescription  L5251-5254  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconEntrySource  L5260-5262  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconFindRescanMatches  L5271-5296  function  calls: receiptDupSignals  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-import
statementLineMatch  L5318-5390  function  calls: _rcNorm  tests: statement-import, statement-judge-wire
statementJudgeEvidence  L5399-5411  function  tests: statement-judge-wire
statementWindowCount  L5412-5432  function  tests: statement-judge-wire
receiptReconScan  L5436-5588  function async  tabs: Properties, Receipt_Recon_Queue, Receipt_Rules, Receipts, Work_Orders  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, softFail, getAccessToken, ensureTab, ensureColumns, json, fetchTab, receiptReconIsConfigError, aiCreditErrorTextIsOutage, setConfigKey (+22)  tests: money-receipts-qb-failure-reports, receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap (+3)
receiptReconIsConfigError  L5594-5596  function  tests: receipt-accuracy-wiring, receipt-recon-scan-cap, recon-scan-config-error
receiptReconImportStatement  L5608-5748  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, getAccessToken, driveDownload, statementExtract, aiCreditPausedJson, ensureTab, ensureColumns, fetchTabs, statementLineMatch, statementJudgeEvidence, statementWindowCount, judge (+2)  tests: statement-import, statement-judge-wire
listReceiptReconQueue  L5751-5786  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, json, schedErrText, receiptDupSignals, parseJsonCell  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-recon-reassign-refund-search
appendReceiptToInvoiceReview  L5799-5839  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+2)
receiptRowIsCustomerCard  L5848-5853  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
receiptReconConfirm  L5854-5937  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow, qbBatchQueuedNote  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling (+6)
receiptAttachOnly  L5958-6013  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, addReceipt, updateRow, qbBatchQueuedNote  tests: receipt-attach-only, receipt-customer-card-nonbilling
receiptSplitPlan  L6023-6060  function  tests: receipt-split
receiptReconSplit  L6064-6159  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, receiptSplitPlan, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, rollback, addReceipt, fail (+3)  tests: receipt-split
receiptReconCutoff  L6168-6171  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptBeforeCutoff  L6172-6175  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCutoffNote  L6176-6178  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconSkipBeforeCutoff  L6183-6192  function async  tabs: Receipt_Recon_Queue  calls: fetchConfig, receiptReconCutoff, fetchTab, receiptBeforeCutoff, json, updateRow, receiptCutoffNote  tests: receipt-recon-cutoff-unskip
receiptReconUnskip  L6196-6207  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-accuracy-wiring, receipt-recon-bulk-action, receipt-recon-cutoff-unskip
receiptReconSkip  L6210-6214  function async  tabs: Receipt_Recon_Queue  calls: json, updateRow  tests: receipt-recon-bulk-action
receiptReconConfirmDuplicate  L6223-6239  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-recon-bulk-action
receiptReconBulkAction  L6267-6303  function async  calls: json, receiptReconConfirmDuplicate, receiptReconConfirm, receiptReconUnskip, receiptReconSkip  tests: receipt-customer-card-nonbilling, receipt-recon-bulk-action
receiptReconRefundCandidates  L6311-6322  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, receiptRefundFindMatches  tests: receipt-refund
receiptReconRefundReverse  L6345-6403  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow  tests: money-receipts-qb-failure-reports, receipt-refund
findReceiptForQueueRow  L6427-6440  function async  tabs: Receipts  calls: fetchTab, _rcNorm  tests: qb-batch-and-reverse, receipt-split
removeReceiptFromInvoiceReview  L6453-6475  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-split
voidAttachmentForReceipt  L6482-6494  function async  tabs: Attachments  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-reassign-attachment-void, receipt-split
voidSplitReceiptsForQueueRow  L6504-6524  function async  tabs: Receipts  calls: fetchTab, qbBatchStatus, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: receipt-split
voidConfirmedReceiptForQueueRow  L6525-6546  function async  tabs: Receipt_Recon_Queue, Receipts  calls: ensureColumns, voidSplitReceiptsForQueueRow, findReceiptForQueueRow, qbBatchStatus, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
receiptReconReassign  L6553-6632  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, ensureColumns, findReceiptForQueueRow, qbBatchStatus, qbDeleteNeeded, updateRow, voidAttachmentForReceipt, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview (+1)  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-reassign-attachment-void, receipt-recon-reassign-refund-search
receiptReconMarkRefund  L6639-6649  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconMarkCustomerCard  L6655-6673  function async  tabs: Receipt_Recon_Queue  calls: json, receiptCardLast4Strict, fetchTab, ensureColumns, updateRow, receiptCardsChange  tests: receipt-accuracy-wiring
receiptCardsChange  L6677-6708  function async  calls: receiptCardLast4Strict, fetchConfig, receiptCardListFromCfg, receiptCardLabelsFromCfg, setConfigKey, receiptJsonFail  tests: receipt-accuracy-wiring
receiptReconCards  L6709-6713  function async  calls: receiptCardsChange, json  tests: receipt-accuracy-wiring
receiptReconCardsList  L6715-6719  function async  calls: receiptAccuracyCtx, json  tests: receipt-accuracy-wiring
receiptReconRulesList  L6725-6730  function async  calls: receiptLoadRules, json  tests: receipt-accuracy-wiring
receiptReconRuleSave  L6731-6771  function async  tabs: Properties, Receipt_Rules  calls: _rcNorm, json, fetchTab, _rcPropActive, receiptLoadRules, updateRow, addRow, receiptJsonFail  tests: receipt-accuracy-wiring
receiptJsonFail  L6773-6776  function async  calls: reportFailure  tests: receipt-json-report
receiptReconRuleDeactivate  L6777-6784  function async  tabs: Receipt_Rules  calls: json, receiptLoadRules, updateRow  tests: receipt-accuracy-wiring
receiptReconMarkRefundConfirmed  L6797-6813  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconUndo  L6827-6844  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, ensureColumns, updateRow  tests: qb-batch-and-reverse, receipt-split
receiptReconSearch  L6852-6892  function async  tabs: Properties, Receipts, Work_Orders  calls: json, fetchTab, _rcNorm, softFail, receiptIsNonBilling  tests: money-receipts-qb-failure-reports, receipt-customer-card-nonbilling, receipt-recon-reassign-refund-search
seedTestReceipt  L6903-6942  function async  tabs: Properties, Receipt_Recon_Queue, Work_Orders  calls: isStaging, json, fetchTab, ensureTab, ensureColumns, addRow
receiptDuplicatePurgeDue  L6949-6956  function  tests: receipt-reconciler-ui
purgeConfirmedDuplicateReceipts  L6963-6973  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, receiptDuplicatePurgeDue, updateRow  tests: qb-batch-and-reverse, scheduler
scopesTab  L6994-6994  function async  tabs: Scopes  calls: ensureTab  tests: push-approve-first, scope-ready-to-bill, scope-return-to-wo, vendor-additional-work (+1)
scopeParseItems  L6995-6995  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, push-approve-first, scope-addons, scope-ready-to-bill (+2)
scopeCleanVariants  L7002-7035  function  tests: scope-addons, scope-core, scope-price-override, scope-rc-materials
scopeCleanItems  L7036-7051  function  calls: scopeCleanVariants  tests: estimate-translation, scope-addons, scope-core, scope-rc-materials (+1)
scopeFind  L7052-7052  function async  tabs: Scopes  calls: fetchTab
scopeItemsFromEstimate  L7066-7089  function  calls: estimateLinesEnglish  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
scopeClaude  L7091-7096  function async  calls: anthropicMessages
scopeParseJSON  L7097-7097  function  tests: json-cells-safe-failure-reports, model-routing
scopeOcr  L7100-7107  function async  calls: bytesToB64, scopeClaude
scopeCreate  L7109-7120  function async  tabs: Scopes  calls: scopesTab, json, addRow
scopeList  L7140-7165  function async  tabs: Scopes, Work_Orders  calls: scopesTab, fetchTab, json, scopeParseItems  tests: approval-stage, scope-ready-to-bill
scopeAddr  L7173-7192  function async  tabs: Properties, Units  calls: fetchTab  tests: scope-addons, scope-rc-materials
scopeGet  L7194-7200  function async  calls: json, scopesTab, scopeFind, parseJsonCell, scopeParseItems  tests: json-cells-safe-failure-reports
scopeDriveList  L7203-7215  function async  calls: fetchConfig, getAccessToken, json
scopeIngest  L7218-7237  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, getAccessToken, driveDownload, scopeOcr, aiCreditIsPausedError, aiCreditPausedJson, parseJsonCell, updateRow  tests: json-cells-safe-failure-reports
scopeGenerate  L7240-7253  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
scopeCommand  L7256-7283  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
findVendorPricingLeak  L7300-7319  function  tests: estimate-translation, scope-rc-materials, scope-update-proposal-text-guard
scopeUpdate  L7321-7358  function async  tabs: Scopes  calls: json, scopesTab, scopeCleanItems, scopeCleanMaterialsPricing, ensureColumns, findVendorPricingLeak, updateRow
scopeSplit  L7361-7383  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, addRow, updateRow
scopeApprove  L7386-7393  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, updateRow
scopeToWO  L7398-7422  function async  tabs: Attachments, Scopes, Work_Orders  calls: json, scopesTab, scopeFind, scopeParseItems, createWorkOrder, ensureColumns, updateWOFields, fetchTab, updateRow  tests: wo-checklist-entry
woPushToScope  L7449-7623  function async  tabs: Estimates, Scopes, Work_Orders  calls: json, scopesTab, ensureColumns, fetchTab, findWO, softFail, plausiblyNonEnglish, translateBatchToEnglish, scopeParseItems, scopeItemsFromEstimate, updateRow, addRow (+5)  tests: approval-stage, estimate-translation, money-bills-failure-reports, push-approve-first (+3)
scopeReturnBlockers  L7649-7666  function  calls: live  tests: scope-return-to-wo
scopeReturnCheck  L7668-7675  function async
scopeReturnToWO  L7676-7839  function async  tabs: Estimates, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopesTab, scopeSigTab, paymentMilestonesTab, fetchTab, findWO, scopeReturnBlockers, scopeParseItems, ensureColumns, pick, updateRow, scopeReturnCheck (+5)  tests: build-index, scope-return-to-wo, slice
scopeEstimate  L7843-7885  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, plausiblyNonEnglish, translateBatchToEnglish, ensureColumns, updateRow, setApprovalStage, updateWOFields  tests: estimate-translation
scopeBackfillEligible  L7893-7895  function  tests: scope-wo-vendor-sync
adminGeminiContextUpdate  L7908-7913  function async  calls: json, setConfigKey
backfillScopeWOVendor  L7915-7932  function async  tabs: Scopes, Work_Orders  calls: fetchTab, softFail, scopeBackfillEligible, updateWOFields, json  tests: read-fallbacks-failure-reports
backfillReceiptAttachments  L7946-7986  function async  tabs: Attachments, Receipts  calls: fetchTab, softFail, ensureColumns, addRow, logTelemetry, json  tests: read-fallbacks-failure-reports
scopeItemsPricing  L8008-8082  function  calls: calcTieredEstimate  tests: scope-addons, scope-price-override, scope-rc-materials, scope-variants
scopeCleanMaterialsPricing  L8086-8093  function  tests: scope-rc-materials
scopeParseMaterialsPricing  L8094-8101  function  calls: scopeCleanMaterialsPricing  tests: scope-rc-materials
scopeProposal  L8108-8212  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, findVendorPricingLeak, scopeAddr, getPricingConfig, scopeParseMaterialsPricing, scopeItemsPricing, scopeMaxUpfrontPct, scopeParsePaymentSchedule, scopeValidatePaymentSchedule (+9)  tests: scope-addons, scope-core, scope-update-proposal-text-guard
scopeProposalLinkToken  L8222-8228  function async  tabs: Scopes  calls: ensureColumns, scopeFind, makeSessionToken
scopeProposalLinkAuth  L8229-8236  function async  calls: verifySessionToken, scopeFind  tests: proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalLink  L8240-8246  function async  calls: json, scopeFind, scopeProposalLinkToken
scopeProposalLinkRevoke  L8249-8255  function async  tabs: Scopes  calls: json, scopeFind, updateRow
classifyProposalHit  L8274-8278  function  tests: proposal-read-status-owner-sms
proposalSeenByOwner  L8283-8289  function  tests: proposal-read-status-owner-sms, sms-cost-d16
proposalRecordHit  L8291-8306  function async  tabs: Scopes  calls: classifyProposalHit, ensureColumns, updateRow, logTelemetry  tests: proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalPixel  L8309-8318  function async  calls: scopeProposalLinkAuth, proposalRecordHit, logTelemetry  tests: proposal-read-status-owner-sms
proposalStampSms  L8320-8329  function async  tabs: Scopes  calls: ensureColumns, updateRow, softFail, logTelemetry  tests: proposal-read-status-owner-sms, sms-cost-d16
proposalOwnerSms  L8334-8357  function async  calls: fetchConfig, normalizePhone, sendTemplatedSms, proposalStampSms, logTelemetry  tests: proposal-read-status-owner-sms
scopeProposalResolveRecipient  L8364-8368  function  tests: scope-proposal-send
scopeProposalSend  L8379-8443  function async  tabs: Owners, Properties, Proposal_Send_Log, Scopes  calls: json, scopeFind, fetchTabs, scopeProposalResolveRecipient, qbPropertyDisplayName, qbOwnerDisplayName, scopeProposalLinkToken, buildScopeProposalEmailHtml, gmailSendEmail, ensureTab, addRow, softFail (+3)  tests: owner-approvals, proposal-read-status-owner-sms, queue-v3, scope-proposal-send
scopeProposalPhotos  L8459-8474  function async  tabs: Attachments  calls: fetchTab, softFail  tests: read-fallbacks-failure-reports, scope-addons, scope-proposal-photos, scope-rc-materials
scopeProposalView  L8489-8532  function async  tabs: Payment_Milestones, Scope_Signatures  calls: scopeProposalLinkAuth, json, proposalRecordHit, scopeAddr, parseJsonCell, scopeProposalPhotos, scopeParsePaymentSchedule, scopeValidatePaymentSchedule, scopeMaxUpfrontPct, scopeComputeMilestoneAmounts, scopeDefaultPaymentSchedule, scopeSigTab (+2)  tests: json-cells-money-failure-reports, scope-addons, scope-proposal-note-leak, scope-rc-materials (+2)
scopeSigTab  L8542-8542  function async  tabs: Scope_Signatures  calls: ensureTab  tests: scope-addons, scope-rc-materials, scope-return-to-wo
scopeMaxUpfrontPct  L8561-8564  function async  calls: fetchConfig  tests: scope-addons, scope-rc-materials
scopeDefaultPaymentSchedule  L8565-8570  function  tests: payment-schedule, scope-addons, scope-rc-materials
scopeValidatePaymentSchedule  L8576-8610  function  tests: payment-schedule, scope-addons, scope-rc-materials, vendor-pay-rollover
scopeComputeMilestoneAmounts  L8614-8639  function  calls: isFlatRow  tests: payment-schedule, scope-addons, scope-rc-materials, vendor-pay-rollover
scopeAbsorberLabel  L8640-8640  function
scopeScheduleAddonProblem  L8645-8653  function  calls: isFlatRow, scopeComputeMilestoneAmounts  tests: scope-addons
scopeVendorPayableSchedule  L8673-8689  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, vendor-pay-rollover
scopeParsePaymentSchedule  L8690-8693  function  calls: parseJsonCell, scopeDefaultPaymentSchedule  tests: money-proposals-qb-link-failure-reports, scope-addons, scope-rc-materials
scopeSetPaymentSchedule  L8699-8709  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeMaxUpfrontPct, scopeValidatePaymentSchedule, ensureColumns, updateRow
paymentMilestonesTab  L8712-8712  function async  tabs: Payment_Milestones  calls: ensureTab  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, scope-addons, scope-rc-materials (+3)
scopeProposalSign  L8720-8854  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeProposalLinkAuth, json, scopeSigTab, fetchTab, softFail, scopeParseItems, scopeValidatePaymentSchedule, scopeParsePaymentSchedule, scopeMaxUpfrontPct, scopeScheduleAddonProblem, scopeDefaultPaymentSchedule, logTelemetry (+9)  tests: approval-stage, estimate-sms, money-proposals-qb-link-failure-reports, scope-addons (+1)
scopeSigSkipIsInHouse  L8868-8868  function  tests: deposit-paid-who-to-pay, payables-old-unpaid-and-vendor-desc, scope-bill-gap, who-to-pay-clearing
scopeSigBillGap  L8878-8887  function  calls: scopeSigSkipIsInHouse  tests: scope-bill-gap
