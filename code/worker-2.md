# worker-2 - worker.js lines 4921-8885
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

_rcUnitKey  L4921-4925  function  calls: _rcNorm  tests: receipt-accuracy-wiring
receiptUnitHint  L4929-4951  function  calls: _rcUnitKey, _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcWoNum  L4957-4957  function  tests: receipt-accuracy-wiring
_rcWoOpenOn  L4958-4965  function  tests: receipt-accuracy-wiring
receiptWORef  L4966-4990  function  calls: _rcWoNum, _rcPropActive, _rcWoOpenOn  tests: receipt-accuracy-wiring
receiptPropertyHint  L4994-5008  function  calls: receiptWORef, matchReceiptCandidates, _rcPropActive, receiptUnitHint  tests: receipt-accuracy-wiring, receipt-accuracy
rankReceiptWOs  L5020-5040  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-refund, receipt-suggest-core (+1)
receiptCardStatus  L5044-5051  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptCardLast4Strict  L5053-5053  function  tests: receipt-accuracy-wiring, receipt-accuracy
receiptIsVendorInvoice  L5058-5062  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy
_rcStoreKey  L5069-5073  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
_rcInvKey  L5074-5074  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptDupSignals  L5075-5100  function  calls: _rcStoreKey, _rcInvKey  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptRuleDecision  L5106-5125  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptIsDuplicate  L5129-5133  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-refund, receipt-suggest-core, receipt-suggest
receiptRefundFindMatches  L5143-5185  function  calls: _rcNorm  tests: receipt-refund
receiptDuplicatesAtProperty  L5197-5217  function  calls: _rcNorm  tests: receipt-accuracy-wiring, receipt-duplicate-checker, receipt-recon-rescan-guard
qbInvoiceCandidatesByDate  L5223-5231  function  tests: receipt-duplicate-checker
receiptSuggestCore  L5240-5315  function  calls: receiptIsVendorInvoice, receiptPropertyHint, receiptCardStatus, rankReceiptWOs, receiptIsDuplicate  tests: receipt-accuracy-wiring, receipt-accuracy, receipt-recon-rescan-guard, receipt-recon-scan-cap (+2)
receiptCustomerCards  L5320-5323  function async  calls: fetchConfig  tests: config-cache, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCardListFromCfg  L5329-5329  function  tests: receipt-accuracy-wiring
receiptCardLabelsFromCfg  L5330-5330  function  calls: parseJsonCell  tests: json-cells-safe-failure-reports, receipt-accuracy-wiring
receiptAccuracyCtx  L5331-5343  function async  tabs: Units  calls: fetchConfig, schedErrText, receiptCardListFromCfg, receiptCardLabelsFromCfg, fetchTab  tests: config-cache, receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptLoadRules  L5346-5350  function async  tabs: Receipt_Rules  calls: ensureTab, fetchTab, isMissingTabError, schedErrText  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptSuggest  L5354-5368  function async  tabs: Properties, Receipts, Work_Orders  calls: receiptAccuracyCtx, fetchTabs, receiptSuggestCore, json  tests: receipt-accuracy-wiring
receiptReconGmailIdFromDescription  L5398-5401  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconEntrySource  L5407-5409  function  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconFindRescanMatches  L5418-5443  function  calls: receiptDupSignals  tests: receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap, statement-import
statementLineMatch  L5465-5537  function  calls: _rcNorm  tests: statement-import, statement-judge-wire
statementJudgeEvidence  L5546-5558  function  tests: statement-judge-wire
statementWindowCount  L5559-5579  function  tests: statement-judge-wire
receiptReconScan  L5583-5735  function async  tabs: Properties, Receipt_Recon_Queue, Receipt_Rules, Receipts, Work_Orders  calls: aiCreditCheck, aiCreditPausedJson, fetchConfig, softFail, getAccessToken, ensureTab, ensureColumns, json, fetchTab, receiptReconIsConfigError, aiCreditErrorTextIsOutage, setConfigKey (+22)  tests: money-receipts-qb-failure-reports, receipt-accuracy-wiring, receipt-recon-rescan-guard, receipt-recon-scan-cap (+3)
receiptReconIsConfigError  L5741-5743  function  tests: receipt-accuracy-wiring, receipt-recon-scan-cap, recon-scan-config-error
receiptReconImportStatement  L5755-5895  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, getAccessToken, driveDownload, statementExtract, aiCreditPausedJson, ensureTab, ensureColumns, fetchTabs, statementLineMatch, statementJudgeEvidence, statementWindowCount, judge (+2)  tests: statement-import, statement-judge-wire
listReceiptReconQueue  L5898-5933  function async  tabs: Receipt_Recon_Queue, Receipts  calls: fetchTab, json, schedErrText, receiptDupSignals, parseJsonCell  tests: money-proposals-qb-link-failure-reports, receipt-accuracy-wiring, receipt-recon-reassign-refund-search
appendReceiptToInvoiceReview  L5946-5986  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+2)
receiptRowIsCustomerCard  L5995-6000  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
receiptReconConfirm  L6001-6084  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow, qbBatchQueuedNote  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling (+6)
receiptAttachOnly  L6105-6160  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, addReceipt, updateRow, qbBatchQueuedNote  tests: receipt-attach-only, receipt-customer-card-nonbilling
receiptSplitPlan  L6170-6207  function  tests: receipt-split
receiptReconSplit  L6211-6306  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, receiptSplitPlan, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, rollback, addReceipt, fail (+3)  tests: receipt-split
receiptReconCutoff  L6315-6318  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptBeforeCutoff  L6319-6322  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCutoffNote  L6323-6325  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconSkipBeforeCutoff  L6330-6339  function async  tabs: Receipt_Recon_Queue  calls: fetchConfig, receiptReconCutoff, fetchTab, receiptBeforeCutoff, json, updateRow, receiptCutoffNote  tests: receipt-recon-cutoff-unskip
receiptReconUnskip  L6343-6354  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-accuracy-wiring, receipt-recon-bulk-action, receipt-recon-cutoff-unskip
receiptReconSkip  L6357-6361  function async  tabs: Receipt_Recon_Queue  calls: json, updateRow  tests: receipt-recon-bulk-action
receiptReconConfirmDuplicate  L6370-6386  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-recon-bulk-action
receiptReconBulkAction  L6414-6450  function async  calls: json, receiptReconConfirmDuplicate, receiptReconConfirm, receiptReconUnskip, receiptReconSkip  tests: receipt-customer-card-nonbilling, receipt-recon-bulk-action
receiptReconRefundCandidates  L6458-6469  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, receiptRefundFindMatches  tests: receipt-refund
receiptReconRefundReverse  L6492-6550  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow  tests: money-receipts-qb-failure-reports, receipt-refund
findReceiptForQueueRow  L6574-6587  function async  tabs: Receipts  calls: fetchTab, _rcNorm  tests: qb-batch-and-reverse, receipt-split
removeReceiptFromInvoiceReview  L6600-6622  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-split
voidAttachmentForReceipt  L6629-6641  function async  tabs: Attachments  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-reassign-attachment-void, receipt-split
voidSplitReceiptsForQueueRow  L6651-6671  function async  tabs: Receipts  calls: fetchTab, qbBatchStatus, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: receipt-split
voidConfirmedReceiptForQueueRow  L6672-6693  function async  tabs: Receipt_Recon_Queue, Receipts  calls: ensureColumns, voidSplitReceiptsForQueueRow, findReceiptForQueueRow, qbBatchStatus, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
receiptReconReassign  L6700-6779  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, ensureColumns, findReceiptForQueueRow, qbBatchStatus, qbDeleteNeeded, updateRow, voidAttachmentForReceipt, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview (+1)  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-reassign-attachment-void, receipt-recon-reassign-refund-search
receiptReconMarkRefund  L6786-6796  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconMarkCustomerCard  L6802-6820  function async  tabs: Receipt_Recon_Queue  calls: json, receiptCardLast4Strict, fetchTab, ensureColumns, updateRow, receiptCardsChange  tests: receipt-accuracy-wiring
receiptCardsChange  L6824-6855  function async  calls: receiptCardLast4Strict, fetchConfig, receiptCardListFromCfg, receiptCardLabelsFromCfg, setConfigKey, receiptJsonFail  tests: receipt-accuracy-wiring
receiptReconCards  L6856-6860  function async  calls: receiptCardsChange, json  tests: receipt-accuracy-wiring
receiptReconCardsList  L6862-6866  function async  calls: receiptAccuracyCtx, json  tests: receipt-accuracy-wiring
receiptReconRulesList  L6872-6877  function async  calls: receiptLoadRules, json  tests: receipt-accuracy-wiring
receiptReconRuleSave  L6878-6918  function async  tabs: Properties, Receipt_Rules  calls: _rcNorm, json, fetchTab, _rcPropActive, receiptLoadRules, updateRow, addRow, receiptJsonFail  tests: receipt-accuracy-wiring
receiptJsonFail  L6920-6923  function async  calls: reportFailure  tests: receipt-json-report
receiptReconRuleDeactivate  L6924-6931  function async  tabs: Receipt_Rules  calls: json, receiptLoadRules, updateRow  tests: receipt-accuracy-wiring
receiptReconMarkRefundConfirmed  L6944-6960  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconUndo  L6974-6991  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, ensureColumns, updateRow  tests: qb-batch-and-reverse, receipt-split
receiptReconSearch  L6999-7039  function async  tabs: Properties, Receipts, Work_Orders  calls: json, fetchTab, _rcNorm, softFail, receiptIsNonBilling  tests: money-receipts-qb-failure-reports, receipt-customer-card-nonbilling, receipt-recon-reassign-refund-search
seedTestReceipt  L7050-7089  function async  tabs: Properties, Receipt_Recon_Queue, Work_Orders  calls: isStaging, json, fetchTab, ensureTab, ensureColumns, addRow
receiptDuplicatePurgeDue  L7096-7103  function  tests: receipt-reconciler-ui
purgeConfirmedDuplicateReceipts  L7110-7120  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, receiptDuplicatePurgeDue, updateRow  tests: qb-batch-and-reverse, scheduler
scopesTab  L7141-7141  function async  tabs: Scopes  calls: ensureTab  tests: push-approve-first, scope-ready-to-bill, scope-return-to-wo, vendor-additional-work (+1)
scopeParseItems  L7142-7142  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, push-approve-first, scope-addons, scope-ready-to-bill (+2)
scopeCleanVariants  L7149-7182  function  tests: scope-addons, scope-core, scope-price-override, scope-rc-materials
scopeCleanItems  L7183-7198  function  calls: scopeCleanVariants  tests: estimate-translation, scope-addons, scope-core, scope-rc-materials (+1)
scopeFind  L7199-7199  function async  tabs: Scopes  calls: fetchTab  tests: job-label
scopeItemsFromEstimate  L7213-7236  function  calls: estimateLinesEnglish  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
scopeClaude  L7238-7243  function async  calls: anthropicMessages
scopeParseJSON  L7244-7244  function  tests: json-cells-safe-failure-reports, model-routing
scopeOcr  L7247-7254  function async  calls: bytesToB64, scopeClaude
scopeCreate  L7256-7267  function async  tabs: Scopes  calls: scopesTab, json, addRow
scopeList  L7287-7312  function async  tabs: Scopes, Work_Orders  calls: scopesTab, fetchTab, json, scopeParseItems  tests: approval-stage, scope-ready-to-bill
scopeAddr  L7320-7339  function async  tabs: Properties, Units  calls: fetchTab  tests: job-label, scope-addons, scope-rc-materials
scopeGet  L7341-7347  function async  calls: json, scopesTab, scopeFind, parseJsonCell, scopeParseItems  tests: json-cells-safe-failure-reports
scopeDriveList  L7350-7362  function async  calls: fetchConfig, getAccessToken, json  tests: config-cache
scopeIngest  L7365-7384  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, getAccessToken, driveDownload, scopeOcr, aiCreditIsPausedError, aiCreditPausedJson, parseJsonCell, updateRow  tests: json-cells-safe-failure-reports
scopeGenerate  L7387-7400  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
scopeCommand  L7403-7430  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
findVendorPricingLeak  L7447-7466  function  tests: estimate-translation, scope-rc-materials, scope-update-proposal-text-guard
scopeUpdate  L7468-7511  function async  tabs: Scopes  calls: json, scopesTab, scopeCleanItems, scopeCleanMaterialsPricing, ensureColumns, scopeJobLabelProblem, findVendorPricingLeak, updateRow
scopeSplit  L7514-7536  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, addRow, updateRow
scopeApprove  L7539-7546  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, updateRow
scopeToWO  L7551-7575  function async  tabs: Attachments, Scopes, Work_Orders  calls: json, scopesTab, scopeFind, scopeParseItems, createWorkOrder, ensureColumns, updateWOFields, fetchTab, updateRow  tests: wo-checklist-entry
woPushToScope  L7602-7776  function async  tabs: Estimates, Scopes, Work_Orders  calls: json, scopesTab, ensureColumns, fetchTab, findWO, softFail, plausiblyNonEnglish, translateBatchToEnglish, scopeParseItems, scopeItemsFromEstimate, updateRow, addRow (+5)  tests: approval-stage, estimate-translation, money-bills-failure-reports, push-approve-first (+3)
scopeReturnBlockers  L7802-7819  function  calls: live  tests: scope-return-to-wo
scopeReturnCheck  L7821-7828  function async
scopeReturnToWO  L7829-7992  function async  tabs: Estimates, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopesTab, scopeSigTab, paymentMilestonesTab, fetchTab, findWO, scopeReturnBlockers, scopeParseItems, ensureColumns, pick, updateRow, scopeReturnCheck (+5)  tests: build-index, scope-return-to-wo, slice
scopeEstimate  L7996-8038  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, plausiblyNonEnglish, translateBatchToEnglish, ensureColumns, updateRow, setApprovalStage, updateWOFields  tests: estimate-translation
scopeBackfillEligible  L8046-8048  function  tests: scope-wo-vendor-sync
adminGeminiContextUpdate  L8061-8066  function async  calls: json, setConfigKey
backfillScopeWOVendor  L8068-8085  function async  tabs: Scopes, Work_Orders  calls: fetchTab, softFail, scopeBackfillEligible, updateWOFields, json  tests: read-fallbacks-failure-reports
backfillReceiptAttachments  L8099-8139  function async  tabs: Attachments, Receipts  calls: fetchTab, softFail, ensureColumns, addRow, logTelemetry, json  tests: read-fallbacks-failure-reports
scopeItemsPricing  L8161-8235  function  calls: calcTieredEstimate  tests: scope-addons, scope-price-override, scope-rc-materials, scope-variants
scopeCleanMaterialsPricing  L8239-8246  function  tests: scope-rc-materials
scopeParseMaterialsPricing  L8247-8254  function  calls: scopeCleanMaterialsPricing  tests: scope-rc-materials
scopeProposal  L8261-8365  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, findVendorPricingLeak, scopeAddr, getPricingConfig, scopeParseMaterialsPricing, scopeItemsPricing, scopeMaxUpfrontPct, scopeParsePaymentSchedule, scopeValidatePaymentSchedule (+9)  tests: scope-addons, scope-core, scope-update-proposal-text-guard
scopeProposalLinkToken  L8375-8381  function async  tabs: Scopes  calls: ensureColumns, scopeFind, makeSessionToken  tests: job-label
scopeProposalLinkAuth  L8382-8389  function async  calls: verifySessionToken, scopeFind  tests: job-label, proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalLink  L8393-8399  function async  calls: json, scopeFind, scopeProposalLinkToken
scopeProposalLinkRevoke  L8402-8408  function async  tabs: Scopes  calls: json, scopeFind, updateRow
classifyProposalHit  L8427-8431  function  tests: proposal-read-status-owner-sms
proposalSeenByOwner  L8436-8442  function  tests: proposal-read-status-owner-sms, sms-cost-d16
proposalRecordHit  L8444-8459  function async  tabs: Scopes  calls: classifyProposalHit, ensureColumns, updateRow, logTelemetry  tests: job-label, proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalPixel  L8462-8471  function async  calls: scopeProposalLinkAuth, proposalRecordHit, logTelemetry  tests: proposal-read-status-owner-sms
proposalStampSms  L8473-8482  function async  tabs: Scopes  calls: ensureColumns, updateRow, softFail, logTelemetry  tests: job-label, proposal-read-status-owner-sms, sms-cost-d16
proposalOwnerSms  L8487-8510  function async  calls: fetchConfig, normalizePhone, sendTemplatedSms, proposalStampSms, logTelemetry  tests: job-label, proposal-read-status-owner-sms
scopeProposalResolveRecipient  L8517-8521  function  tests: job-label, scope-proposal-send
scopeProposalSend  L8532-8610  function async  tabs: Owners, Properties, Proposal_Send_Log, Scopes, Work_Orders  calls: json, scopeFind, scopeJobLabelProblem, fetchTabs, scopeProposalResolveRecipient, qbPropertyDisplayName, qbOwnerDisplayName, findWO, fetchTab, softFail, scopeJobLabel, scopeJobLabelWithWo (+8)  tests: job-label, owner-approvals, proposal-read-status-owner-sms, queue-v3 (+1)
scopeProposalPhotos  L8626-8641  function async  tabs: Attachments  calls: fetchTab, softFail  tests: job-label, read-fallbacks-failure-reports, scope-addons, scope-proposal-photos (+1)
scopeProposalView  L8656-8705  function async  tabs: Payment_Milestones, Scope_Signatures, Work_Orders  calls: scopeProposalLinkAuth, json, proposalRecordHit, scopeAddr, parseJsonCell, scopeProposalPhotos, scopeParsePaymentSchedule, scopeValidatePaymentSchedule, scopeMaxUpfrontPct, scopeComputeMilestoneAmounts, scopeDefaultPaymentSchedule, scopeSigTab (+5)  tests: job-label, json-cells-money-failure-reports, scope-addons, scope-auto-bill (+4)
scopeSigTab  L8715-8715  function async  tabs: Scope_Signatures  calls: ensureTab  tests: job-label, scope-addons, scope-auto-bill, scope-rc-materials (+1)
scopeMaxUpfrontPct  L8734-8737  function async  calls: fetchConfig  tests: job-label, scope-addons, scope-rc-materials
scopeDefaultPaymentSchedule  L8738-8743  function  tests: job-label, payment-schedule, scope-addons, scope-rc-materials
scopeValidatePaymentSchedule  L8749-8783  function  tests: job-label, payment-schedule, scope-addons, scope-rc-materials (+1)
scopeComputeMilestoneAmounts  L8787-8812  function  calls: isFlatRow  tests: job-label, payment-schedule, scope-addons, scope-rc-materials (+1)
scopeAbsorberLabel  L8813-8813  function
scopeScheduleAddonProblem  L8818-8826  function  calls: isFlatRow, scopeComputeMilestoneAmounts  tests: scope-addons
scopeVendorPayableSchedule  L8846-8862  function  tests: deposit-paid-who-to-pay, instant-fee-pad-credit-sweep, proposal-netting-instant-fee, scope-auto-bill (+2)
scopeParsePaymentSchedule  L8863-8866  function  calls: parseJsonCell, scopeDefaultPaymentSchedule  tests: job-label, money-proposals-qb-link-failure-reports, scope-addons, scope-rc-materials
scopeSetPaymentSchedule  L8872-8882  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeMaxUpfrontPct, scopeValidatePaymentSchedule, ensureColumns, updateRow
paymentMilestonesTab  L8885-8885  function async  tabs: Payment_Milestones  calls: ensureTab  tests: deposit-paid-who-to-pay, job-label, payables-old-unpaid-and-vendor-desc, scope-addons (+6)
