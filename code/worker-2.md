# worker-2 - worker.js lines 5117-9450
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

appendReceiptToInvoiceReview  L5117-5157  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-attach-only, receipt-customer-card-nonbilling, receipt-expense-path (+2)
receiptRowIsCustomerCard  L5166-5171  function  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split
receiptReconConfirm  L5172-5255  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow, qbBatchQueuedNote  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-accuracy-wiring, receipt-customer-card-nonbilling (+6)
receiptAttachOnly  L5276-5331  function async  tabs: Receipt_Recon_Queue, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, addReceipt, updateRow, qbBatchQueuedNote  tests: receipt-attach-only, receipt-customer-card-nonbilling
receiptSplitPlan  L5341-5378  function  tests: receipt-split
receiptReconSplit  L5382-5477  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, receiptRowIsCustomerCard, softFail, receiptSplitPlan, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, rollback, addReceipt, fail (+3)  tests: receipt-split
receiptReconCutoff  L5486-5489  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptBeforeCutoff  L5490-5493  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptCutoffNote  L5494-5496  function  tests: receipt-accuracy-wiring, receipt-recon-cutoff-unskip, receipt-recon-rescan-guard, receipt-recon-scan-cap
receiptReconSkipBeforeCutoff  L5501-5510  function async  tabs: Receipt_Recon_Queue  calls: fetchConfig, receiptReconCutoff, fetchTab, receiptBeforeCutoff, json, updateRow, receiptCutoffNote  tests: receipt-recon-cutoff-unskip
receiptReconUnskip  L5514-5525  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-accuracy-wiring, receipt-recon-bulk-action, receipt-recon-cutoff-unskip
receiptReconSkip  L5528-5532  function async  tabs: Receipt_Recon_Queue  calls: json, updateRow  tests: receipt-recon-bulk-action
receiptReconConfirmDuplicate  L5541-5557  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, updateRow  tests: receipt-recon-bulk-action
receiptReconBulkAction  L5585-5621  function async  calls: json, receiptReconConfirmDuplicate, receiptReconConfirm, receiptReconUnskip, receiptReconSkip  tests: receipt-customer-card-nonbilling, receipt-recon-bulk-action
receiptReconRefundCandidates  L5629-5640  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, receiptRefundFindMatches  tests: receipt-refund
receiptReconRefundReverse  L5663-5721  function async  tabs: Receipt_Recon_Queue, Receipts  calls: json, fetchTab, softFail, addReceipt, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, updateRow  tests: money-receipts-qb-failure-reports, receipt-refund
findReceiptForQueueRow  L5745-5758  function async  tabs: Receipts  calls: fetchTab, _rcNorm  tests: qb-batch-and-reverse, receipt-split
removeReceiptFromInvoiceReview  L5771-5793  function async  tabs: Invoice_Review  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-split
voidAttachmentForReceipt  L5800-5812  function async  tabs: Attachments  calls: ensureColumns, fetchTab, updateRow  tests: qb-batch-and-reverse, receipt-split
voidSplitReceiptsForQueueRow  L5822-5842  function async  tabs: Receipts  calls: fetchTab, qbBatchStatus, ensureColumns, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: receipt-split
voidConfirmedReceiptForQueueRow  L5843-5864  function async  tabs: Receipt_Recon_Queue, Receipts  calls: ensureColumns, voidSplitReceiptsForQueueRow, findReceiptForQueueRow, qbBatchStatus, updateRow, removeReceiptFromInvoiceReview, voidAttachmentForReceipt, qbDeleteNeeded  tests: qb-batch-and-reverse, receipt-recon-reassign-refund-search, receipt-split
receiptReconReassign  L5871-5945  function async  tabs: Receipt_Recon_Queue, Receipts, Work_Orders  calls: json, fetchTab, ensureColumns, findReceiptForQueueRow, qbBatchStatus, qbDeleteNeeded, updateRow, addReceipt, softFail, scopeCoveringSignatureForWO, appendReceiptToInvoiceReview, qbBatchQueuedNote  tests: money-receipts-qb-failure-reports, qb-batch-and-reverse, receipt-recon-reassign-refund-search
receiptReconMarkRefund  L5952-5962  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, ensureColumns, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconMarkCustomerCard  L5968-5986  function async  tabs: Receipt_Recon_Queue  calls: json, receiptCardLast4Strict, fetchTab, ensureColumns, updateRow, receiptCardsChange  tests: receipt-accuracy-wiring
receiptCardsChange  L5990-6021  function async  calls: receiptCardLast4Strict, fetchConfig, receiptCardListFromCfg, receiptCardLabelsFromCfg, setConfigKey, receiptJsonFail  tests: receipt-accuracy-wiring
receiptReconCards  L6022-6026  function async  calls: receiptCardsChange, json  tests: receipt-accuracy-wiring
receiptReconCardsList  L6028-6032  function async  calls: receiptAccuracyCtx, json  tests: receipt-accuracy-wiring
receiptReconRulesList  L6038-6043  function async  calls: receiptLoadRules, json  tests: receipt-accuracy-wiring
receiptReconRuleSave  L6044-6084  function async  tabs: Properties, Receipt_Rules  calls: _rcNorm, json, fetchTab, _rcPropActive, receiptLoadRules, updateRow, addRow, receiptJsonFail  tests: receipt-accuracy-wiring
receiptJsonFail  L6086-6089  function async  calls: reportFailure  tests: receipt-json-report
receiptReconRuleDeactivate  L6090-6097  function async  tabs: Receipt_Rules  calls: json, receiptLoadRules, updateRow  tests: receipt-accuracy-wiring
receiptReconMarkRefundConfirmed  L6110-6126  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, updateRow  tests: receipt-recon-reassign-refund-search
receiptReconUndo  L6140-6157  function async  tabs: Receipt_Recon_Queue  calls: json, fetchTab, voidConfirmedReceiptForQueueRow, ensureColumns, updateRow  tests: qb-batch-and-reverse, receipt-split
receiptReconSearch  L6165-6205  function async  tabs: Properties, Receipts, Work_Orders  calls: json, fetchTab, _rcNorm, softFail, receiptIsNonBilling  tests: money-receipts-qb-failure-reports, receipt-customer-card-nonbilling, receipt-recon-reassign-refund-search
seedTestReceipt  L6216-6255  function async  tabs: Properties, Receipt_Recon_Queue, Work_Orders  calls: isStaging, json, fetchTab, ensureTab, ensureColumns, addRow
receiptDuplicatePurgeDue  L6262-6269  function  tests: receipt-reconciler-ui
purgeConfirmedDuplicateReceipts  L6276-6286  function async  tabs: Receipt_Recon_Queue  calls: fetchTab, json, receiptDuplicatePurgeDue, updateRow  tests: qb-batch-and-reverse, scheduler
scopesTab  L6307-6307  function async  tabs: Scopes  calls: ensureTab  tests: push-approve-first, scope-ready-to-bill, scope-return-to-wo, vendor-additional-work (+1)
scopeParseItems  L6308-6308  function  calls: parseJsonCell  tests: json-cells-money-failure-reports, push-approve-first, scope-addons, scope-ready-to-bill (+2)
scopeCleanVariants  L6315-6348  function  tests: scope-addons, scope-core, scope-price-override, scope-rc-materials
scopeCleanItems  L6349-6364  function  calls: scopeCleanVariants  tests: estimate-translation, scope-addons, scope-core, scope-rc-materials (+1)
scopeFind  L6365-6365  function async  tabs: Scopes  calls: fetchTab
scopeItemsFromEstimate  L6379-6402  function  calls: estimateLinesEnglish  tests: estimate-translation, push-approve-first, scope-return-to-wo, wo-push-to-scope
scopeClaude  L6404-6409  function async  calls: anthropicMessages
scopeParseJSON  L6410-6410  function  tests: json-cells-safe-failure-reports, model-routing
scopeOcr  L6413-6420  function async  calls: bytesToB64, scopeClaude
scopeCreate  L6422-6433  function async  tabs: Scopes  calls: scopesTab, json, addRow
scopeList  L6453-6478  function async  tabs: Scopes, Work_Orders  calls: scopesTab, fetchTab, json, scopeParseItems  tests: approval-stage, scope-ready-to-bill
scopeAddr  L6486-6505  function async  tabs: Properties, Units  calls: fetchTab  tests: scope-addons, scope-rc-materials
scopeGet  L6507-6513  function async  calls: json, scopesTab, scopeFind, parseJsonCell, scopeParseItems  tests: json-cells-safe-failure-reports
scopeDriveList  L6516-6528  function async  calls: fetchConfig, getAccessToken, json
scopeIngest  L6531-6550  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, getAccessToken, driveDownload, scopeOcr, aiCreditIsPausedError, aiCreditPausedJson, parseJsonCell, updateRow  tests: json-cells-safe-failure-reports
scopeGenerate  L6553-6566  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
scopeCommand  L6569-6596  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, scopeClaude, scopeParseJSON, scopeCleanItems, updateRow
findVendorPricingLeak  L6613-6632  function  tests: estimate-translation, scope-rc-materials, scope-update-proposal-text-guard
scopeUpdate  L6634-6671  function async  tabs: Scopes  calls: json, scopesTab, scopeCleanItems, scopeCleanMaterialsPricing, ensureColumns, findVendorPricingLeak, updateRow
scopeSplit  L6674-6696  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, addRow, updateRow
scopeApprove  L6699-6706  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, updateRow
scopeToWO  L6711-6735  function async  tabs: Attachments, Scopes, Work_Orders  calls: json, scopesTab, scopeFind, scopeParseItems, createWorkOrder, ensureColumns, updateWOFields, fetchTab, updateRow  tests: wo-checklist-entry
woPushToScope  L6762-6936  function async  tabs: Estimates, Scopes, Work_Orders  calls: json, scopesTab, ensureColumns, fetchTab, findWO, softFail, plausiblyNonEnglish, translateBatchToEnglish, scopeParseItems, scopeItemsFromEstimate, updateRow, addRow (+5)  tests: approval-stage, estimate-translation, money-bills-failure-reports, push-approve-first (+3)
scopeReturnBlockers  L6962-6979  function  calls: live  tests: scope-return-to-wo
scopeReturnCheck  L6981-6988  function async
scopeReturnToWO  L6989-7152  function async  tabs: Estimates, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopesTab, scopeSigTab, paymentMilestonesTab, fetchTab, findWO, scopeReturnBlockers, scopeParseItems, ensureColumns, pick, updateRow, scopeReturnCheck (+5)  tests: build-index, scope-return-to-wo, slice
scopeEstimate  L7156-7198  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, plausiblyNonEnglish, translateBatchToEnglish, ensureColumns, updateRow, setApprovalStage, updateWOFields  tests: estimate-translation
scopeBackfillEligible  L7206-7208  function  tests: scope-wo-vendor-sync
adminGeminiContextUpdate  L7221-7226  function async  calls: json, setConfigKey
backfillScopeWOVendor  L7228-7245  function async  tabs: Scopes, Work_Orders  calls: fetchTab, softFail, scopeBackfillEligible, updateWOFields, json  tests: read-fallbacks-failure-reports
backfillReceiptAttachments  L7259-7299  function async  tabs: Attachments, Receipts  calls: fetchTab, softFail, ensureColumns, addRow, logTelemetry, json  tests: read-fallbacks-failure-reports
scopeItemsPricing  L7321-7395  function  calls: calcTieredEstimate  tests: scope-addons, scope-price-override, scope-rc-materials, scope-variants
scopeCleanMaterialsPricing  L7399-7406  function  tests: scope-rc-materials
scopeParseMaterialsPricing  L7407-7414  function  calls: scopeCleanMaterialsPricing  tests: scope-rc-materials
scopeProposal  L7421-7525  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeParseItems, findVendorPricingLeak, scopeAddr, getPricingConfig, scopeParseMaterialsPricing, scopeItemsPricing, scopeMaxUpfrontPct, scopeParsePaymentSchedule, scopeValidatePaymentSchedule (+9)  tests: scope-addons, scope-core, scope-update-proposal-text-guard
scopeProposalLinkToken  L7535-7541  function async  tabs: Scopes  calls: ensureColumns, scopeFind, makeSessionToken
scopeProposalLinkAuth  L7542-7549  function async  calls: verifySessionToken, scopeFind  tests: proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalLink  L7553-7559  function async  calls: json, scopeFind, scopeProposalLinkToken
scopeProposalLinkRevoke  L7562-7568  function async  tabs: Scopes  calls: json, scopeFind, updateRow
classifyProposalHit  L7587-7591  function  tests: proposal-read-status-owner-sms
proposalSeenByOwner  L7596-7602  function  tests: proposal-read-status-owner-sms, sms-cost-d16
proposalRecordHit  L7604-7619  function async  tabs: Scopes  calls: classifyProposalHit, ensureColumns, updateRow, logTelemetry  tests: proposal-read-status-owner-sms, scope-addons, scope-rc-materials
scopeProposalPixel  L7622-7631  function async  calls: scopeProposalLinkAuth, proposalRecordHit, logTelemetry  tests: proposal-read-status-owner-sms
proposalStampSms  L7633-7642  function async  tabs: Scopes  calls: ensureColumns, updateRow, softFail, logTelemetry  tests: proposal-read-status-owner-sms, sms-cost-d16
proposalOwnerSms  L7647-7670  function async  calls: fetchConfig, normalizePhone, sendTemplatedSms, proposalStampSms, logTelemetry  tests: proposal-read-status-owner-sms
scopeProposalResolveRecipient  L7677-7681  function  tests: scope-proposal-send
scopeProposalSend  L7692-7756  function async  tabs: Owners, Properties, Proposal_Send_Log, Scopes  calls: json, scopeFind, fetchTabs, scopeProposalResolveRecipient, qbPropertyDisplayName, qbOwnerDisplayName, scopeProposalLinkToken, buildScopeProposalEmailHtml, gmailSendEmail, ensureTab, addRow, softFail (+3)  tests: owner-approvals, proposal-read-status-owner-sms, scope-proposal-send
scopeProposalPhotos  L7772-7787  function async  tabs: Attachments  calls: fetchTab, softFail  tests: read-fallbacks-failure-reports, scope-addons, scope-proposal-photos, scope-rc-materials
scopeProposalView  L7802-7845  function async  tabs: Payment_Milestones, Scope_Signatures  calls: scopeProposalLinkAuth, json, proposalRecordHit, scopeAddr, parseJsonCell, scopeProposalPhotos, scopeParsePaymentSchedule, scopeValidatePaymentSchedule, scopeMaxUpfrontPct, scopeComputeMilestoneAmounts, scopeDefaultPaymentSchedule, scopeSigTab (+2)  tests: json-cells-money-failure-reports, scope-addons, scope-proposal-note-leak, scope-rc-materials (+2)
scopeSigTab  L7855-7855  function async  tabs: Scope_Signatures  calls: ensureTab  tests: scope-addons, scope-rc-materials, scope-return-to-wo
scopeMaxUpfrontPct  L7874-7877  function async  calls: fetchConfig  tests: scope-addons, scope-rc-materials
scopeDefaultPaymentSchedule  L7878-7883  function  tests: payment-schedule, scope-addons, scope-rc-materials
scopeValidatePaymentSchedule  L7889-7923  function  tests: payment-schedule, scope-addons, scope-rc-materials, vendor-pay-rollover
scopeComputeMilestoneAmounts  L7927-7952  function  calls: isFlatRow  tests: payment-schedule, scope-addons, scope-rc-materials, vendor-pay-rollover
scopeAbsorberLabel  L7953-7953  function
scopeScheduleAddonProblem  L7958-7966  function  calls: isFlatRow, scopeComputeMilestoneAmounts  tests: scope-addons
scopeVendorPayableSchedule  L7986-8002  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, vendor-pay-rollover
scopeParsePaymentSchedule  L8003-8006  function  calls: parseJsonCell, scopeDefaultPaymentSchedule  tests: money-proposals-qb-link-failure-reports, scope-addons, scope-rc-materials
scopeSetPaymentSchedule  L8012-8022  function async  tabs: Scopes  calls: json, scopesTab, scopeFind, scopeMaxUpfrontPct, scopeValidatePaymentSchedule, ensureColumns, updateRow
paymentMilestonesTab  L8025-8025  function async  tabs: Payment_Milestones  calls: ensureTab  tests: deposit-paid-who-to-pay, scope-addons, scope-rc-materials, scope-return-to-wo (+2)
scopeProposalSign  L8033-8167  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: scopeProposalLinkAuth, json, scopeSigTab, fetchTab, softFail, scopeParseItems, scopeValidatePaymentSchedule, scopeParsePaymentSchedule, scopeMaxUpfrontPct, scopeScheduleAddonProblem, scopeDefaultPaymentSchedule, logTelemetry (+9)  tests: approval-stage, estimate-sms, money-proposals-qb-link-failure-reports, scope-addons (+1)
scopeSigSkipIsInHouse  L8181-8181  function  tests: deposit-paid-who-to-pay, scope-bill-gap, who-to-pay-clearing
scopeSigBillGap  L8191-8200  function  calls: scopeSigSkipIsInHouse  tests: scope-bill-gap
scopeSigFinalBillGap  L8208-8217  function  calls: scopeSigSkipIsInHouse
scopeProposalSignedList  L8221-8280  function async  tabs: Payment_Milestones, Properties, Receipts, Scope_Signatures, Scopes, Vendors  calls: scopeSigTab, fetchTab, fetchTabSoft, paymentMilestonesTab, softFail, parseJsonCell, scopeSigVendorBillAmount, scopeSigBillGap, scopeSigFinalBillGap, scopeMaterialsBudgetSummary, json  tests: money-proposals-qb-link-failure-reports, pending-info
scopeMaterialsBudgetSummary  L8286-8299  function  calls: receiptIsNonBilling  tests: receipt-customer-card-nonbilling, scope-rc-materials
scopeCoveringSignature  L8309-8316  function  tests: scope-rc-materials
scopeCoveringSignatureForWO  L8317-8324  function async  tabs: Scope_Signatures, Scopes  calls: isMissingTabError, fetchTab, scopeCoveringSignature  tests: qb-batch-and-reverse, receipt-customer-card-nonbilling, receipt-expense-path, receipt-split (+1)
scopeSigTrade  L8330-8340  function  tests: scope-book
scopeSigVendorBillAmount  L8346-8349  function  tests: deposit-paid-who-to-pay, scope-book, who-to-pay-clearing
validateApprovalSource  L8375-8384  function  tests: vendor-standalone-billing-selfserve
vendorHasBillingPropertyAccess  L8389-8392  function  tests: vendor-standalone-billing-selfserve
computeStandaloneBillTotals  L8400-8414  function  tests: vendor-standalone-billing-selfserve
scopeSigResolveParties  L8416-8435  function async  tabs: Owners, Properties, Units, Vendors  calls: parseJsonCell, scopeParseItems, scopeSigTrade, fetchTabs, qbResolveBillTo, qbOwnerDisplayName, qbUnitLabel, qbPropertyDisplayName  tests: json-cells-money-failure-reports
setMilestonePendingInfo  L8456-8480  function async  tabs: Payment_Milestones  calls: json, paymentMilestonesTab, ensureColumns, fetchTab, updateRow  tests: pending-info
setMilestoneCustomerAmount  L8487-8541  function async  tabs: Payment_Milestones, Scope_Signatures  calls: json, money2, paymentMilestonesTab, fetchTab, ensureColumns, updateRowVerified, logTelemetry  tests: milestone-amount-and-deposit-link
scopeProposalBillMilestones  L8543-8773  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, paymentMilestonesTab, fetchTab, scopeSigResolveParties, scopeVendorPayableSchedule, scopeSafeTitle, scopeWorkDoneForInvoice, qbBillToNote, fetchConfig, instantFeeConfig, instantPayEnabled (+12)  tests: milestone-amount-and-deposit-link, pending-info, scope-wo-vendor-sync, wo-deposit
scopeProposalBook  L8775-8910  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeSafeTitle, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled (+8)  tests: pending-info, scope-wo-vendor-sync
scopeProposalUnbook  L8922-8954  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab, updateWOFields  tests: scope-unbook
scopeProposalBookFinal  L8973-9132  function async  tabs: Scope_Signatures, Scopes, Work_Orders  calls: json, scopeSigTab, ensureColumns, fetchTab, scopesTab, scopeSigVendorBillAmount, scopeSigResolveParties, qbBillToNote, scopeWorkDoneForInvoice, scopeSafeTitle, fetchConfig, instantFeeConfig (+11)  tests: scope-book, wo-deposit
scopeProposalAdjustBill  L9152-9199  function async  tabs: Scope_Signatures  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbApi, qbFault  tests: receipt-refund
scopeProposalUnbookFinal  L9208-9233  function async  tabs: Scope_Signatures, Scopes  calls: json, scopeSigTab, fetchTab, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, scopesTab
resolveHubHourlyRate  L9242-9254  function async  tabs: Owners, Properties, Work_Orders  calls: fetchTabs, findWO
addTimeEntry  L9256-9303  function async  tabs: Time_Entries, Vendors  calls: json, bidGroupWriteBlock, roundUpTo15, isInvoiceV2, invoiceV2Refuse, fetchTab, resolveHubHourlyRate, findRecentDuplicate, ensureColumns, addRow  tests: wo-duplicate
useTimeEntryNotes  L9311-9344  function async  tabs: Time_Entries  calls: json, logTelemetry, fetchTab, timeEntriesWithUsableNotes, ensureColumns, updateRowVerified  tests: invoice-wo1169-detail
listWOTenants  L9346-9351  function async  tabs: WO_Tenants  calls: json, fetchTab
addTenantToWO  L9353-9366  function async  tabs: Tenants, WO_Tenants, Work_Orders  calls: json, fetchTab, findWO, isBackgroundWO, addRow
removeTenantFromWO  L9368-9373  function async  tabs: WO_Tenants  calls: json, fetchTab, updateRow
respErrText  L9378-9381  function async
tenantMarkMovedOut  L9382-9434  function async  tabs: Tenants, Units, WO_Tenants, Work_Orders  calls: ensureColumns, updateRow, fail, respErrText, fetchTab, fetchTabs, logTelemetry
processMoveOut  L9436-9450  function async  calls: json, tenantMarkMovedOut
