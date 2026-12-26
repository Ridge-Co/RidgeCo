# worker-2 - worker.js lines 4855-8924
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

receiptWORef  L4855-4879  function  calls: _rcWoNum, _rcPropActive, _rcWoOpenOn  tests: receipt-accuracy-wiring
receiptPropertyHint  L4883-4897  function  calls: receiptWORef, matchReceiptCandidates, _rcPropActive, receiptUnitHint  tests: receipt-accuracy-wiring, receipt-accuracy
rankReceiptWOs  L4909-4929  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
receiptCardStatus  L4933-4940  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptCardLast4Strict  L4942-4942  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptIsVendorInvoice  L4947-4951  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcStoreKey  L4958-4962  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
_rcInvKey  L4963-4963  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptDupSignals  L4964-4989  function  calls: _rcStoreKey, _rcInvKey  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptRuleDecision  L4995-5014  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptIsDuplicate  L5018-5022  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-refund, receipt-suggest-core, receipt-suggest
receiptRefundFindMatches  L5032-5074  function  calls: _rcNorm  tests: receipt-refund
receiptDuplicatesAtProperty  L5086-5106  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-duplicate-checker, receipt-recon-rescan-guard
qbInvoiceCandidatesByDate  L5112-5120  function  tests: receipt-duplicate-checker
receiptSuggestCore  L5129-5204  function  calls: receiptIsVendorInvoice, receiptPropertyHint, receiptCardStatus, rankReceiptWOs, receiptIsDuplicate  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap (+2)
receiptCustomerCards  L5209-5212  function async  calls: fetchConfig  tests: receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCardListFromCfg  L5218-5218  function  tests: receipt-accuracy-wiring
receiptCardLabelsFromCfg  L5219-5219  function  calls: parseJsonCell  tests: json-cells-safe-failure-reports, receipt-accuracy-wiring
receiptAccuracyCtx  L5220-5232  function async  tabs: Units  calls: fetchConfig, schedErrText, receiptCardListFromCfg, receiptCardLabelsFromCfg, fetchTab  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptLoadRules  L5235-5239  function async  tabs: Receipt_Rules  calls: ensureTab, fetchTab, isMissingTabError, schedErrText  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptSuggest  L5243-5257  function async  tabs: Properties, Receipts, Work_Orders  calls: receiptAccuracyCtx, fetchTabs, receiptSuggestCore, json  tests: receipt-accuracy-wiring
receiptReconGmailIdFromDescription  L5287-5290  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconEntrySource  L5296-5298  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconFindRescanMatches  L5307-5332  function  calls: receiptDupSignals  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-import
statementLineMatch  L5354-5426  function  calls: _rcNorm  tests: statement-import, statement-judge-wire
statementJudgeEvidence  L5435-5447  function  tests: statement-judge-wire
statementWindowCount  L5448-5468  function  tests: statement-judge-wire
receiptReconScan  L5472-5624  function async  tabs: Properties, Receipt_Recon_Queue, Receipt_Rules, Receipts, Work_Orders  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, softFail, getAccessToken, ensureTab, ensureColumns, json, fetchTab, receiptReconIsConfigError, aiCreditErrorTextIsOutage, setConfigKey (+22)  tests: money-receipts-qb-failure-reports, receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap (+3)
receiptReconIsConfigError  L5630-5632  function  tests: receipt-accuracy-wiring, receipt-recon-scan-cap, recon-scan-config-error
receiptReconImportStatement  L5644-5784  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, getAccessToken, driveDownload, statementExtract, aiCreditPausedJson, ensureTab, ensureColumns, fetchTabs, statementLineMatch, statementJudgeEvidence, statementWindowCount, judge (+2)  tests: statement-import, statement-judge-wire
listReceiptReconQueue  L5787-5822  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, json, schedErrText, receiptDupSignals, parseJsonCell  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-recon-reassign-refund-search
appendReceiptToInvoiceReview  L5835-5875  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+2)
receiptRowIsCustomerCard  L5884-5889  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
receiptReconConfirm  L5890-5973  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow, qbBatchQueuedNote  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling (+6)
receiptAttachOnly  L5994-6049  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, addReceipt, updateRow, qbBatchQueuedNote  tests: receipt-attach-only, receipt-customer-card-nonbilling
receiptSplitPlan  L6059-6096  function  tests: receipt-split
receiptReconSplit  L6100-6195  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, receiptSplitPlan, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, rollback, addReceipt, fail (+3)  tests: receipt-split
receiptReconCutoff  L6204-6207  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptBeforeCutoff  L6208-6211  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCutoffNote  L6212-6214  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconSkipBeforeCutoff  L6219-6228  function async  tabs: Receipt_Recon_Queue  calls: fetchConfig, receiptReconCutoff, fetchTab, receiptBeforeCutoff, json, updateRow, receiptCutoffNote  tests: receipt-recon-cutoff-unskip
receiptReconUnskip  L6232-6243  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-accuracy-wiring, receipt-recon-bulk-action, receipt-recon-cutoff-unskip
receiptReconSkip  L6246-6250  function async  tabs: Receipt_Recon_Queue  calls: json, updateRow  tests: receipt-recon-bulk-action
receiptReconConfirmDuplicate  L6259-6275  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-recon-bulk-action
receiptReconBulkAction  L6303-6339  function async  calls: json, receiptReconConfirmDuplicate, receiptReconConfirm, receiptReconUnskip, receiptReconSkip  tests: receipt-customer-card-nonbilling, receipt-recon-bulk-action
receiptReconRefundCandidates  L6347-6358  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, receiptRefundFindMatches  tests: receipt-refund
receiptReconRefundReverse  L6381-6439  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow  tests: money-receipts-qb-failure-reports, receipt-refund
findReceiptForQueueRow  L6463-6476  function async  tabs: Receipts  calls: fetchTab, _rcNorm  tests: qb-batch-and-reverse, receipt-split
removeReceiptFromInvoiceReview  L6489-6511  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-split
voidAttachmentForReceipt  L6518-6530  function async  tabs: Attachments  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-reassign-attachment-void, receipt-split
voidSplitReceiptsForQueueRow  L6540-6560  function async  tabs: Receipts  calls: fetchTab, qbBatchStatus, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: receipt-split
voidConfirmedReceiptForQueueRow  L6561-6582  function async  tabs: Receipt_Recon_Queue, Receipts  calls: ensureColumns, voidSplitReceiptsForQueueRow, findReceiptForQueueRow, qbBatchStatus, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
receiptReconReassign  L6589-6668  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, ensureColumns, findReceiptForQueueRow, qbBatchStatus, qbDeleteNeeded, updateRow, voidAttachmentForReceipt, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview (+1)  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-reassign-attachment-void, receipt-recon-reassign-refund-search
receiptReconMarkRefund  L6675-6685  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconMarkCustomerCard  L6691-6709  function async  tabs: Receipt_Recon_Queue  calls: json, receiptCardLast4Strict, fetchTab, ensureColumns, updateRow, receiptCardsChange  tests: receipt-accuracy-wiring
receiptCardsChange  L6713-6744  function async  calls: receiptCardLast4Strict, fetchConfig, receiptCardListFromCfg, receiptCardLabelsFromCfg, setConfigKey, receiptJsonFail  tests: receipt-accuracy-wiring
receiptReconCards  L6745-6749  function async  calls: receiptCardsChange, json  tests: receipt-accuracy-wiring
receiptReconCardsList  L6751-6755  function async  calls: receiptAccuracyCtx, json  tests: receipt-accuracy-wiring
receiptReconRulesList  L6761-6766  function async  calls: receiptLoadRules, json  tests: receipt-accuracy-wiring
receiptReconRuleSave  L6767-6807  function async  tabs: Properties, Receipt_Rules  calls: _rcNorm, json, fetchTab, _rcPropActive, receiptLoadRules, updateRow, addRow, receiptJsonFail  tests: receipt-accuracy-wiring
receiptJsonFail  L6809-6812  function async  calls: reportFailure  tests: receipt-json-report
receiptReconRuleDeactivate  L6813-6820  function async  tabs: Receipt_Rules  calls: json, receiptLoadRules, updateRow  tests: receipt-accuracy-wiring
receiptReconMarkRefundConfirmed  L6833-6849  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconUndo  L6863-6880  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, ensureColumns, updateRow  tests: qb-batch-and-reverse, receipt-split
receiptReconSearch  L6888-6928  function async  tabs: Properties, Receipts, Work_Orders  calls: json, fetchTab, _rcNorm, softFail, receiptIsNonBilling  tests: money-receipts-qb-failure-reports, receipt-customer-card-nonbilling, receipt-recon-reassign-refund-search
seedTestReceipt  L6939-6978  function async  tabs: Properties, Receipt_Recon_Queue, Work_Orders  calls: isStaging, json, fetchTab, ensureTab, ensureColumns, addRow
receiptDuplicatePurgeDue  L6985-6992  function  tests: receipt-reconciler-ui
purgeConfirmedDuplicateReceipts  L6999-7009  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, receiptDuplicatePurgeDue, updateRow  tests: qb-batch-and-reverse, scheduler
scopesTab  L7030-7030  function async  tabs: Scopes  calls: ensureTab  tests: push-approve-first, scope-ready-to-bill, scope-return-to-wo, vendor-additional-work (+1)
scopeParseItems  L7031-7031  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, push-approve-first, scope-addons, scope-ready-to-bill (+2)
scopeCleanVariants  L7038-7071  function  tests: scope-addons, scope-core, scope-price-override, scope-rc-materials
scopeCleanItems  L7072-7087  function  calls: scopeCleanVariants  tests: estimate-translation, scope-addons, scope-core, scope-rc-materials (+1)
scopeFind  L7088-7088  function async  tabs: Scopes  calls: fetchTab  tests: job-label
scopeItemsFromEstimate  L7102-7125  function  calls: estimateLinesEnglish  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
scopeClaude  L7127-7132  function async  calls: anthropicMessages
scopeParseJSON  L7133-7133  function  tests: json-cells-safe-failure-reports, model-routing
scopeOcr  L7136-7143  function async  calls: bytesToB64, scopeClaude
scopeCreate  L7145-7156  function async  tabs: Scopes  calls: scopesTab, json, addRow
scopeList  L7176-7201  function async  tabs: Scopes, Work_Orders  calls: scopesTab, fetchTab, json, scopeParseItems  tests: approval-stage, scope-ready-to-bill
scopeAddr  L7209-7228  function async  tabs: Properties, Units  calls: fetchTab  tests: job-label, scope-addons, scope-rc-materials
scopeGet  L7230-7236  function async  calls: json, scopesTab, scopeFind, parseJsonCell, scopeParseItems  tests: json-cells-safe-failure-reports
scopeDriveList  L7239-7251  function async  calls: fetchConfig, getAccessToken, json
scopeIngest  L7254-7273  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, getAccessToken, driveDownload, scopeOcr, aiCreditIsPausedError, aiCreditPausedJson, parseJsonCell, updateRow  tests: json-cells-safe-failure-reports
scopeGenerate  L7276-7289  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
scopeCommand  L7292-7319  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
findVendorPricingLeak  L7336-7355  function  tests: estimate-translation, scope-rc-materials, scope-update-proposal-text-guard
scopeUpdate  L7357-7400  function async  tabs: Scopes  calls: json, scopesTab, scopeCleanItems, scopeCleanMaterialsPricing, ensureColumns, scopeJobLabelProblem, findVendorPricingLeak, updateRow
scopeSplit  L7403-7425  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, addRow, updateRow
scopeApprove  L7428-7435  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, updateRow
scopeToWO  L7440-7464  function async  tabs: Attachments, Scopes, Work_Orders  calls: json, scopesTab, scopeFind, scopeParseItems, createWorkOrder, ensureColumns, updateWOFields, fetchTab, updateRow  tests: wo-checklist-entry
woPushToScope  L7491-7665  function async  tabs: Estimates, Scopes, Work_Orders  calls: json, scopesTab, ensureColumns, fetchTab, findWO, softFail, plausiblyNonEnglish, translateBatchToEnglish, scopeParseItems, scopeItemsFromEstimate, updateRow, addRow (+5)  tests: approval-stage, estimate-translation, money-bills-failure-reports, push-approve-first (+3)
scopeReturnBlockers  L7691-7708  function  calls: live  tests: scope-return-to-wo
scopeReturnCheck  L7710-7717  function async
scopeReturnToWO  L7718-7881  function async  tabs: Estimates, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopesTab, scopeSigTab, paymentMilestonesTab, fetchTab, findWO, scopeReturnBlockers, scopeParseItems, ensureColumns, pick, updateRow, scopeReturnCheck (+5)  tests: build-index, scope-return-to-wo, slice
scopeEstimate  L7885-7927  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, plausiblyNonEnglish, translateBatchToEnglish, ensureColumns, updateRow, setApprovalStage, updateWOFields  tests: estimate-translation
scopeBackfillEligible  L7935-7937  function  tests: scope-wo-vendor-sync
adminGeminiContextUpdate  L7950-7955  function async  calls: json, setConfigKey
backfillScopeWOVendor  L7957-7974  function async  tabs: Scopes, Work_Orders  calls: fetchTab, softFail, scopeBackfillEligible, updateWOFields, json  tests: read-fallbacks-failure-reports
backfillReceiptAttachments  L7988-8028  function async  tabs: Attachments, Receipts  calls: fetchTab, softFail, ensureColumns, addRow, logTelemetry, json  tests: read-fallbacks-failure-reports
scopeItemsPricing  L8050-8124  function  calls: calcTieredEstimate  tests: scope-addons, scope-price-override, scope-rc-materials, scope-variants
scopeCleanMaterialsPricing  L8128-8135  function  tests: scope-rc-materials
scopeParseMaterialsPricing  L8136-8143  function  calls: scopeCleanMaterialsPricing  tests: scope-rc-materials
scopeProposal  L8150-8254  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, findVendorPricingLeak, scopeAddr, getPricingConfig, scopeParseMaterialsPricing, scopeItemsPricing, scopeMaxUpfrontPct, scopeParsePaymentSchedule, scopeValidatePaymentSchedule (+9)  tests: scope-addons, scope-core, scope-update-proposal-text-guard
scopeProposalLinkToken  L8264-8270  function async  tabs: Scopes  calls: ensureColumns, scopeFind, makeSessionToken  tests: job-label
scopeProposalLinkAuth  L8271-8278  function async  calls: verifySessionToken, scopeFind  tests: job-label, proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalLink  L8282-8288  function async  calls: json, scopeFind, scopeProposalLinkToken
scopeProposalLinkRevoke  L8291-8297  function async  tabs: Scopes  calls: json, scopeFind, updateRow
classifyProposalHit  L8316-8320  function  tests: proposal-read-status-owner-sms
proposalSeenByOwner  L8325-8331  function  tests: proposal-read-status-owner-sms, sms-cost-d16
proposalRecordHit  L8333-8348  function async  tabs: Scopes  calls: classifyProposalHit, ensureColumns, updateRow, logTelemetry  tests: job-label, proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalPixel  L8351-8360  function async  calls: scopeProposalLinkAuth, proposalRecordHit, logTelemetry  tests: proposal-read-status-owner-sms
proposalStampSms  L8362-8371  function async  tabs: Scopes  calls: ensureColumns, updateRow, softFail, logTelemetry  tests: job-label, proposal-read-status-owner-sms, sms-cost-d16
proposalOwnerSms  L8376-8399  function async  calls: fetchConfig, normalizePhone, sendTemplatedSms, proposalStampSms, logTelemetry  tests: job-label, proposal-read-status-owner-sms
scopeProposalResolveRecipient  L8406-8410  function  tests: job-label, scope-proposal-send
scopeProposalSend  L8421-8499  function async  tabs: Owners, Properties, Proposal_Send_Log, Scopes, Work_Orders  calls: json, scopeFind, scopeJobLabelProblem, fetchTabs, scopeProposalResolveRecipient, qbPropertyDisplayName, qbOwnerDisplayName, findWO, fetchTab, softFail, scopeJobLabel, scopeJobLabelWithWo (+8)  tests: job-label, owner-approvals, proposal-read-status-owner-sms, queue-v3 (+1)
scopeProposalPhotos  L8515-8530  function async  tabs: Attachments  calls: fetchTab, softFail  tests: job-label, read-fallbacks-failure-reports, scope-addons, scope-proposal-photos (+1)
scopeProposalView  L8545-8594  function async  tabs: Payment_Milestones, Scope_Signatures, Work_Orders  calls: scopeProposalLinkAuth, json, proposalRecordHit, scopeAddr, parseJsonCell, scopeProposalPhotos, scopeParsePaymentSchedule, scopeValidatePaymentSchedule, scopeMaxUpfrontPct, scopeComputeMilestoneAmounts, scopeDefaultPaymentSchedule, scopeSigTab (+5)  tests: job-label, json-cells-money-failure-reports, scope-addons, scope-auto-bill (+4)
scopeSigTab  L8604-8604  function async  tabs: Scope_Signatures  calls: ensureTab  tests: job-label, scope-addons, scope-auto-bill, scope-rc-materials (+1)
scopeMaxUpfrontPct  L8623-8626  function async  calls: fetchConfig  tests: job-label, scope-addons, scope-rc-materials
scopeDefaultPaymentSchedule  L8627-8632  function  tests: job-label, payment-schedule, scope-addons, scope-rc-materials
scopeValidatePaymentSchedule  L8638-8672  function  tests: job-label, payment-schedule, scope-addons, scope-rc-materials (+1)
scopeComputeMilestoneAmounts  L8676-8701  function  calls: isFlatRow  tests: job-label, payment-schedule, scope-addons, scope-rc-materials (+1)
scopeAbsorberLabel  L8702-8702  function
scopeScheduleAddonProblem  L8707-8715  function  calls: isFlatRow, scopeComputeMilestoneAmounts  tests: scope-addons
scopeVendorPayableSchedule  L8735-8751  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, scope-auto-bill, vendor-pay-rollover
scopeParsePaymentSchedule  L8752-8755  function  calls: parseJsonCell, scopeDefaultPaymentSchedule  tests: job-label, money-proposals-qb-link-failure-reports, scope-addons, scope-rc-materials
scopeSetPaymentSchedule  L8761-8771  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeMaxUpfrontPct, scopeValidatePaymentSchedule, ensureColumns, updateRow
paymentMilestonesTab  L8774-8774  function async  tabs: Payment_Milestones  calls: ensureTab  tests: deposit-paid-who-to-pay, job-label, payables-old-unpaid-and-vendor-desc, scope-addons (+5)
scopeProposalSign  L8782-8924  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeProposalLinkAuth, json, scopeSigTab, fetchTab, softFail, scopeParseItems, scopeValidatePaymentSchedule, scopeParsePaymentSchedule, scopeMaxUpfrontPct, scopeScheduleAddonProblem, scopeDefaultPaymentSchedule, logTelemetry (+11)  tests: approval-stage, estimate-sms, money-proposals-qb-link-failure-reports, scope-addons (+2)
