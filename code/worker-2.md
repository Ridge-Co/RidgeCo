# worker-2 - worker.js lines 5121-9454
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

appendReceiptToInvoiceReview  L5121-5161  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+2)
receiptRowIsCustomerCard  L5170-5175  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
receiptReconConfirm  L5176-5259  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow, qbBatchQueuedNote  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling (+6)
receiptAttachOnly  L5280-5335  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, addReceipt, updateRow, qbBatchQueuedNote  tests: receipt-attach-only, receipt-customer-card-nonbilling
receiptSplitPlan  L5345-5382  function  tests: receipt-split
receiptReconSplit  L5386-5481  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, receiptSplitPlan, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, rollback, addReceipt, fail (+3)  tests: receipt-split
receiptReconCutoff  L5490-5493  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptBeforeCutoff  L5494-5497  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCutoffNote  L5498-5500  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconSkipBeforeCutoff  L5505-5514  function async  tabs: Receipt_Recon_Queue  calls: fetchConfig, receiptReconCutoff, fetchTab, receiptBeforeCutoff, json, updateRow, receiptCutoffNote  tests: receipt-recon-cutoff-unskip
receiptReconUnskip  L5518-5529  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-accuracy-wiring, receipt-recon-bulk-action, receipt-recon-cutoff-unskip
receiptReconSkip  L5532-5536  function async  tabs: Receipt_Recon_Queue  calls: json, updateRow  tests: receipt-recon-bulk-action
receiptReconConfirmDuplicate  L5545-5561  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-recon-bulk-action
receiptReconBulkAction  L5589-5625  function async  calls: json, receiptReconConfirmDuplicate, receiptReconConfirm, receiptReconUnskip, receiptReconSkip  tests: receipt-customer-card-nonbilling, receipt-recon-bulk-action
receiptReconRefundCandidates  L5633-5644  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, receiptRefundFindMatches  tests: receipt-refund
receiptReconRefundReverse  L5667-5725  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow  tests: money-receipts-qb-failure-reports, receipt-refund
findReceiptForQueueRow  L5749-5762  function async  tabs: Receipts  calls: fetchTab, _rcNorm  tests: qb-batch-and-reverse, receipt-split
removeReceiptFromInvoiceReview  L5775-5797  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-split
voidAttachmentForReceipt  L5804-5816  function async  tabs: Attachments  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-split
voidSplitReceiptsForQueueRow  L5826-5846  function async  tabs: Receipts  calls: fetchTab, qbBatchStatus, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: receipt-split
voidConfirmedReceiptForQueueRow  L5847-5868  function async  tabs: Receipt_Recon_Queue, Receipts  calls: ensureColumns, voidSplitReceiptsForQueueRow, findReceiptForQueueRow, qbBatchStatus, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
receiptReconReassign  L5875-5949  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, ensureColumns, findReceiptForQueueRow, qbBatchStatus, qbDeleteNeeded, updateRow, addReceipt, softFail, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, qbBatchQueuedNote  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-recon-reassign-refund-search
receiptReconMarkRefund  L5956-5966  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconMarkCustomerCard  L5972-5990  function async  tabs: Receipt_Recon_Queue  calls: json, receiptCardLast4Strict, fetchTab, ensureColumns, updateRow, receiptCardsChange  tests: receipt-accuracy-wiring
receiptCardsChange  L5994-6025  function async  calls: receiptCardLast4Strict, fetchConfig, receiptCardListFromCfg, receiptCardLabelsFromCfg, setConfigKey, receiptJsonFail  tests: receipt-accuracy-wiring
receiptReconCards  L6026-6030  function async  calls: receiptCardsChange, json  tests: receipt-accuracy-wiring
receiptReconCardsList  L6032-6036  function async  calls: receiptAccuracyCtx, json  tests: receipt-accuracy-wiring
receiptReconRulesList  L6042-6047  function async  calls: receiptLoadRules, json  tests: receipt-accuracy-wiring
receiptReconRuleSave  L6048-6088  function async  tabs: Properties, Receipt_Rules  calls: _rcNorm, json, fetchTab, _rcPropActive, receiptLoadRules, updateRow, addRow, receiptJsonFail  tests: receipt-accuracy-wiring
receiptJsonFail  L6090-6093  function async  calls: reportFailure  tests: receipt-json-report
receiptReconRuleDeactivate  L6094-6101  function async  tabs: Receipt_Rules  calls: json, receiptLoadRules, updateRow  tests: receipt-accuracy-wiring
receiptReconMarkRefundConfirmed  L6114-6130  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconUndo  L6144-6161  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, ensureColumns, updateRow  tests: qb-batch-and-reverse, receipt-split
receiptReconSearch  L6169-6209  function async  tabs: Properties, Receipts, Work_Orders  calls: json, fetchTab, _rcNorm, softFail, receiptIsNonBilling  tests: money-receipts-qb-failure-reports, receipt-customer-card-nonbilling, receipt-recon-reassign-refund-search
seedTestReceipt  L6220-6259  function async  tabs: Properties, Receipt_Recon_Queue, Work_Orders  calls: isStaging, json, fetchTab, ensureTab, ensureColumns, addRow
receiptDuplicatePurgeDue  L6266-6273  function  tests: receipt-reconciler-ui
purgeConfirmedDuplicateReceipts  L6280-6290  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, receiptDuplicatePurgeDue, updateRow  tests: qb-batch-and-reverse, scheduler
scopesTab  L6311-6311  function async  tabs: Scopes  calls: ensureTab  tests: push-approve-first, scope-ready-to-bill, scope-return-to-wo, vendor-additional-work (+1)
scopeParseItems  L6312-6312  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, push-approve-first, scope-addons, scope-ready-to-bill (+2)
scopeCleanVariants  L6319-6352  function  tests: scope-addons, scope-core, scope-price-override, scope-rc-materials
scopeCleanItems  L6353-6368  function  calls: scopeCleanVariants  tests: estimate-translation, scope-addons, scope-core, scope-rc-materials (+1)
scopeFind  L6369-6369  function async  tabs: Scopes  calls: fetchTab
scopeItemsFromEstimate  L6383-6406  function  calls: estimateLinesEnglish  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
scopeClaude  L6408-6413  function async  calls: anthropicMessages
scopeParseJSON  L6414-6414  function  tests: json-cells-safe-failure-reports, model-routing
scopeOcr  L6417-6424  function async  calls: bytesToB64, scopeClaude
scopeCreate  L6426-6437  function async  tabs: Scopes  calls: scopesTab, json, addRow
scopeList  L6457-6482  function async  tabs: Scopes, Work_Orders  calls: scopesTab, fetchTab, json, scopeParseItems  tests: approval-stage, scope-ready-to-bill
scopeAddr  L6490-6509  function async  tabs: Properties, Units  calls: fetchTab  tests: scope-addons, scope-rc-materials
scopeGet  L6511-6517  function async  calls: json, scopesTab, scopeFind, parseJsonCell, scopeParseItems  tests: json-cells-safe-failure-reports
scopeDriveList  L6520-6532  function async  calls: fetchConfig, getAccessToken, json
scopeIngest  L6535-6554  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, getAccessToken, driveDownload, scopeOcr, aiCreditIsPausedError, aiCreditPausedJson, parseJsonCell, updateRow  tests: json-cells-safe-failure-reports
scopeGenerate  L6557-6570  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
scopeCommand  L6573-6600  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
findVendorPricingLeak  L6617-6636  function  tests: estimate-translation, scope-rc-materials, scope-update-proposal-text-guard
scopeUpdate  L6638-6675  function async  tabs: Scopes  calls: json, scopesTab, scopeCleanItems, scopeCleanMaterialsPricing, ensureColumns, findVendorPricingLeak, updateRow
scopeSplit  L6678-6700  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, addRow, updateRow
scopeApprove  L6703-6710  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, updateRow
scopeToWO  L6715-6739  function async  tabs: Attachments, Scopes, Work_Orders  calls: json, scopesTab, scopeFind, scopeParseItems, createWorkOrder, ensureColumns, updateWOFields, fetchTab, updateRow  tests: wo-checklist-entry
woPushToScope  L6766-6940  function async  tabs: Estimates, Scopes, Work_Orders  calls: json, scopesTab, ensureColumns, fetchTab, findWO, softFail, plausiblyNonEnglish, translateBatchToEnglish, scopeParseItems, scopeItemsFromEstimate, updateRow, addRow (+5)  tests: approval-stage, estimate-translation, money-bills-failure-reports, push-approve-first (+3)
scopeReturnBlockers  L6966-6983  function  calls: live  tests: scope-return-to-wo
scopeReturnCheck  L6985-6992  function async
scopeReturnToWO  L6993-7156  function async  tabs: Estimates, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopesTab, scopeSigTab, paymentMilestonesTab, fetchTab, findWO, scopeReturnBlockers, scopeParseItems, ensureColumns, pick, updateRow, scopeReturnCheck (+5)  tests: build-index, scope-return-to-wo, slice
scopeEstimate  L7160-7202  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, plausiblyNonEnglish, translateBatchToEnglish, ensureColumns, updateRow, setApprovalStage, updateWOFields  tests: estimate-translation
scopeBackfillEligible  L7210-7212  function  tests: scope-wo-vendor-sync
adminGeminiContextUpdate  L7225-7230  function async  calls: json, setConfigKey
backfillScopeWOVendor  L7232-7249  function async  tabs: Scopes, Work_Orders  calls: fetchTab, softFail, scopeBackfillEligible, updateWOFields, json  tests: read-fallbacks-failure-reports
backfillReceiptAttachments  L7263-7303  function async  tabs: Attachments, Receipts  calls: fetchTab, softFail, ensureColumns, addRow, logTelemetry, json  tests: read-fallbacks-failure-reports
scopeItemsPricing  L7325-7399  function  calls: calcTieredEstimate  tests: scope-addons, scope-price-override, scope-rc-materials, scope-variants
scopeCleanMaterialsPricing  L7403-7410  function  tests: scope-rc-materials
scopeParseMaterialsPricing  L7411-7418  function  calls: scopeCleanMaterialsPricing  tests: scope-rc-materials
scopeProposal  L7425-7529  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, findVendorPricingLeak, scopeAddr, getPricingConfig, scopeParseMaterialsPricing, scopeItemsPricing, scopeMaxUpfrontPct, scopeParsePaymentSchedule, scopeValidatePaymentSchedule (+9)  tests: scope-addons, scope-core, scope-update-proposal-text-guard
scopeProposalLinkToken  L7539-7545  function async  tabs: Scopes  calls: ensureColumns, scopeFind, makeSessionToken
scopeProposalLinkAuth  L7546-7553  function async  calls: verifySessionToken, scopeFind  tests: proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalLink  L7557-7563  function async  calls: json, scopeFind, scopeProposalLinkToken
scopeProposalLinkRevoke  L7566-7572  function async  tabs: Scopes  calls: json, scopeFind, updateRow
classifyProposalHit  L7591-7595  function  tests: proposal-read-status-owner-sms
proposalSeenByOwner  L7600-7606  function  tests: proposal-read-status-owner-sms, sms-cost-d16
proposalRecordHit  L7608-7623  function async  tabs: Scopes  calls: classifyProposalHit, ensureColumns, updateRow, logTelemetry  tests: proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalPixel  L7626-7635  function async  calls: scopeProposalLinkAuth, proposalRecordHit, logTelemetry  tests: proposal-read-status-owner-sms
proposalStampSms  L7637-7646  function async  tabs: Scopes  calls: ensureColumns, updateRow, softFail, logTelemetry  tests: proposal-read-status-owner-sms, sms-cost-d16
proposalOwnerSms  L7651-7674  function async  calls: fetchConfig, normalizePhone, sendTemplatedSms, proposalStampSms, logTelemetry  tests: proposal-read-status-owner-sms
scopeProposalResolveRecipient  L7681-7685  function  tests: scope-proposal-send
scopeProposalSend  L7696-7760  function async  tabs: Owners, Properties, Proposal_Send_Log, Scopes  calls: json, scopeFind, fetchTabs, scopeProposalResolveRecipient, qbPropertyDisplayName, qbOwnerDisplayName, scopeProposalLinkToken, buildScopeProposalEmailHtml, gmailSendEmail, ensureTab, addRow, softFail (+3)  tests: owner-approvals, proposal-read-status-owner-sms, scope-proposal-send
scopeProposalPhotos  L7776-7791  function async  tabs: Attachments  calls: fetchTab, softFail  tests: read-fallbacks-failure-reports, scope-addons, scope-proposal-photos, scope-rc-materials
scopeProposalView  L7806-7849  function async  tabs: Payment_Milestones, Scope_Signatures  calls: scopeProposalLinkAuth, json, proposalRecordHit, scopeAddr, parseJsonCell, scopeProposalPhotos, scopeParsePaymentSchedule, scopeValidatePaymentSchedule, scopeMaxUpfrontPct, scopeComputeMilestoneAmounts, scopeDefaultPaymentSchedule, scopeSigTab (+2)  tests: json-cells-money-failure-reports, scope-addons, scope-proposal-note-leak, scope-rc-materials (+2)
scopeSigTab  L7859-7859  function async  tabs: Scope_Signatures  calls: ensureTab  tests: scope-addons, scope-rc-materials, scope-return-to-wo
scopeMaxUpfrontPct  L7878-7881  function async  calls: fetchConfig  tests: scope-addons, scope-rc-materials
scopeDefaultPaymentSchedule  L7882-7887  function  tests: payment-schedule, scope-addons, scope-rc-materials
scopeValidatePaymentSchedule  L7893-7927  function  tests: payment-schedule, scope-addons, scope-rc-materials, vendor-pay-rollover
scopeComputeMilestoneAmounts  L7931-7956  function  calls: isFlatRow  tests: payment-schedule, scope-addons, scope-rc-materials, vendor-pay-rollover
scopeAbsorberLabel  L7957-7957  function
scopeScheduleAddonProblem  L7962-7970  function  calls: isFlatRow, scopeComputeMilestoneAmounts  tests: scope-addons
scopeVendorPayableSchedule  L7990-8006  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, vendor-pay-rollover
scopeParsePaymentSchedule  L8007-8010  function  calls: parseJsonCell, scopeDefaultPaymentSchedule  tests: money-proposals-qb-link-failure-reports, scope-addons, scope-rc-materials
scopeSetPaymentSchedule  L8016-8026  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeMaxUpfrontPct, scopeValidatePaymentSchedule, ensureColumns, updateRow
paymentMilestonesTab  L8029-8029  function async  tabs: Payment_Milestones  calls: ensureTab  tests: deposit-paid-who-to-pay, scope-addons, scope-rc-materials, scope-return-to-wo (+2)
scopeProposalSign  L8037-8171  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeProposalLinkAuth, json, scopeSigTab, fetchTab, softFail, scopeParseItems, scopeValidatePaymentSchedule, scopeParsePaymentSchedule, scopeMaxUpfrontPct, scopeScheduleAddonProblem, scopeDefaultPaymentSchedule, logTelemetry (+9)  tests: approval-stage, estimate-sms, money-proposals-qb-link-failure-reports, scope-addons (+1)
scopeSigSkipIsInHouse  L8185-8185  function  tests: deposit-paid-who-to-pay, scope-bill-gap, who-to-pay-clearing
scopeSigBillGap  L8195-8204  function  calls: scopeSigSkipIsInHouse  tests: scope-bill-gap
scopeSigFinalBillGap  L8212-8221  function  calls: scopeSigSkipIsInHouse
scopeProposalSignedList  L8225-8284  function async  tabs: Payment_Milestones, Properties, Receipts, Scope_Signatures, Scopes, Vendors  calls: scopeSigTab, fetchTab, fetchTabSoft, paymentMilestonesTab, softFail, parseJsonCell, scopeSigVendorBillAmount, scopeSigBillGap, scopeSigFinalBillGap, scopeMaterialsBudgetSummary, json  tests: money-proposals-qb-link-failure-reports, pending-info
scopeMaterialsBudgetSummary  L8290-8303  function  calls: receiptIsNonBilling  tests: receipt-customer-card-nonbilling, scope-rc-materials
scopeCoveringSignature  L8313-8320  function  tests: scope-rc-materials
scopeCoveringSignatureForWO  L8321-8328  function async  tabs: Scope_Signatures, Scopes  calls: isMissingTabError, fetchTab, scopeCoveringSignature  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split (+1)
scopeSigTrade  L8334-8344  function  tests: scope-book
scopeSigVendorBillAmount  L8350-8353  function  tests: deposit-paid-who-to-pay, scope-book, who-to-pay-clearing
validateApprovalSource  L8379-8388  function  tests: vendor-standalone-billing-selfserve
vendorHasBillingPropertyAccess  L8393-8396  function  tests: vendor-standalone-billing-selfserve
computeStandaloneBillTotals  L8404-8418  function  tests: vendor-standalone-billing-selfserve
scopeSigResolveParties  L8420-8439  function async  tabs: Owners, Properties, Units, Vendors  calls: parseJsonCell, scopeParseItems, scopeSigTrade, fetchTabs, qbResolveBillTo, qbOwnerDisplayName, qbUnitLabel, qbPropertyDisplayName  tests: json-cells-money-failure-reports
setMilestonePendingInfo  L8460-8484  function async  tabs: Payment_Milestones  calls: json, paymentMilestonesTab, ensureColumns, fetchTab, updateRow  tests: pending-info
setMilestoneCustomerAmount  L8491-8545  function async  tabs: Payment_Milestones, Scope_Signatures  calls: json, money2, paymentMilestonesTab, fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: milestone-amount-and-deposit-link
scopeProposalBillMilestones  L8547-8777  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, paymentMilestonesTab, fetchTab, scopeSigResolveParties, scopeVendorPayableSchedule, scopeSafeTitle, scopeWorkDoneForInvoice, qbBillToNote, fetchConfig, instantFeeConfig, instantPayEnabled (+12)  tests: milestone-amount-and-deposit-link, pending-info, scope-wo-vendor-sync, wo-deposit
scopeProposalBook  L8779-8914  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeSafeTitle, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled (+8)  tests: pending-info, scope-wo-vendor-sync
scopeProposalUnbook  L8926-8958  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab, updateWOFields  tests: scope-unbook
scopeProposalBookFinal  L8977-9136  function async  tabs: Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, ensureColumns, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeWorkDoneForInvoice, scopeSafeTitle, fetchConfig, instantFeeConfig (+11)  tests: scope-book, wo-deposit
scopeProposalAdjustBill  L9156-9203  function async  tabs: Scope_Signatures  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbApi, qbFault  tests: receipt-refund
scopeProposalUnbookFinal  L9212-9237  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab
resolveHubHourlyRate  L9246-9258  function async  tabs: Owners, Properties, Work_Orders  calls: fetchTabs, findWO
addTimeEntry  L9260-9307  function async  tabs: Time_Entries, Vendors  calls: json, bidGroupWriteBlock, roundUpTo15, isInvoiceV2, invoiceV2Refuse, fetchTab, resolveHubHourlyRate, findRecentDuplicate, ensureColumns, addRow  tests: wo-duplicate
useTimeEntryNotes  L9315-9348  function async  tabs: Time_Entries  calls: json, logTelemetry, fetchTab, timeEntriesWithUsableNotes, ensureColumns, updateRowVerified  tests: invoice-wo1169-detail
listWOTenants  L9350-9355  function async  tabs: WO_Tenants  calls: json, fetchTab
addTenantToWO  L9357-9370  function async  tabs: Tenants, WO_Tenants, Work_Orders  calls: json, fetchTab, findWO, isBackgroundWO, addRow
removeTenantFromWO  L9372-9377  function async  tabs: WO_Tenants  calls: json, fetchTab, updateRow
respErrText  L9382-9385  function async
tenantMarkMovedOut  L9386-9438  function async  tabs: Tenants, Units, WO_Tenants, Work_Orders  calls: ensureColumns, updateRow, fail, respErrText, fetchTab, fetchTabs, logTelemetry
processMoveOut  L9440-9454  function async  calls: json, tenantMarkMovedOut
