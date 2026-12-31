# worker-13 - worker.js lines 47735-52707
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

scopeJobToken  L47735-47739  function  calls: scopeJobLabelPart  tests: job-label
scopeInvoiceHead  L47744-47750  function  calls: scopeJobLabelProblem, scopeJobLabelWithWo, scopeSafeTitle  tests: job-label, scope-auto-bill
scopeWorkDoneForInvoice  L47754-47767  function async  tabs: Work_Orders  calls: findWO, fetchTab, workDoneBlock, workDoneWarnings  tests: invoice-work-done, scope-auto-bill
buildLaborDescription  L47769-47791  function  calls: englishOnly, laborEntryText, workDoneBlock, sanitizeCustomerText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+4)
laborDescriptionIsGeneric  L47796-47802  function  calls: englishOnly, isTrueish, laborEntryText  tests: invoice-wo1169-detail
invoiceSummaryNeeded  L47807-47816  function  calls: englishOnly, laborEntryText, workDoneBlock  tests: invoice-draft-summary
invoiceSummaryInputs  L47820-47829  function  calls: sanitizeCustomerText, englishOnly  tests: invoice-draft-summary
invoiceSummaryClean  L47833-47845  function  calls: looksLikeAccessDetail  tests: invoice-draft-summary
invoiceDraftSummary  L47849-47875  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, findWO, invoiceSummaryNeeded, invoiceSummaryInputs, routeAI, aiCreditIsPausedError, logTelemetry, invoiceSummaryClean  tests: invoice-draft-summary
invoiceDraftSummaryUse  L47879-47901  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, looksLikeAccessDetail, fetchTab, englishOnly, ensureColumns, updateRowVerified, logTelemetry  tests: invoice-draft-summary
invoiceInputsEnglish  L47913-47957  function async  tabs: Vendor_Bills  calls: englishOnly, plausiblyNonEnglish, vendorOriginalText, englishForInvoiceTexts, updateRowVerified, tagSpanishEnglish, softFail  tests: estimate-translation, vendor-invoice-english
invoiceEnglishWarnings  L47961-47965  function  tests: vendor-invoice-english
hubVisitLaborLines  L47973-48000  function  calls: isTrueish, laborEntryText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail
buildInvoiceLines  L48002-48101  function  calls: parseJsonCell, englishOnly, hubVisitLaborLines, buildLaborDescription  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+2)
driveShareAnyone  L48110-48113  function async  calls: driveShareAnyoneVerbose  tests: drive-file-check, drive-property-folder, share-attachments-limit, tenant-insurance
driveShareAnyoneVerbose  L48123-48147  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveIsSharedAnyone  L48152-48164  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveDownload  L48167-48175  function async  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-expense-path, receipt-recon-rescan-guard (+3)
driveIdFromUrl  L48178-48182  function  tests: send-failure-reports
qbUploadAttachable  L48185-48199  function async  calls: qbBase, qbFault
qbAttachReceipts  L48204-48230  function async  calls: parseJsonCell, getAccessToken, driveIdFromUrl, driveDownload, qbUploadAttachable  tests: json-cells-money-failure-reports
qbReadyQueue  L48237-48312  function async  tabs: Estimates, Invoice_Review, Work_Orders  calls: fetchTabs, addonRollsIntoParent, findWO, addonStandaloneBlock, json, sheetsQuotaBusyError  tests: combined-invoice, vendor-additional-work
qbSendStandaloneInvoice  L48327-48455  function async  tabs: Invoice_Review, Owners, Properties, Vendors  calls: fetchTabs, qbResolveBillTo, resolveTrade, softFail, englishOnly, propUnitText, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled, vendorTermDays, json (+10)  tests: money-receipts-qb-failure-reports, vendor-additional-work, vendor-invoice-english
money2  L48488-48492  function  tests: deposit-paid-who-to-pay, instant-fee-pad-credit-sweep, owner-nte, payables-old-unpaid-and-vendor-desc (+7)
instantFeeConfig  L48496-48515  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, scope-auto-bill, wo-deposit
clampFee  L48516-48516  arrow  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeePad  L48518-48523  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeeLegacyDeduction  L48526-48532  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantPayEnabled  L48535-48544  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, scope-auto-bill, wo-deposit
ensureFeeCreditTab  L48552-48560  function async  tabs: Instant_Fee_Credit  calls: sheetsRequest, ensureColumns  tests: config-cache, instant-fee-pad-credit-sweep
feeCreditRows  L48562-48565  function async  tabs: Instant_Fee_Credit  calls: fetchTab, isMissingTabError  tests: instant-fee-pad-credit-sweep
feeCreditBalanceOf  L48566-48569  function  calls: money2  tests: instant-fee-pad-credit-sweep
feeCreditBalance  L48570-48570  function async  calls: feeCreditBalanceOf, feeCreditRows
feeCreditApplyOnce  L48572-48586  function async  tabs: Instant_Fee_Credit  calls: ensureFeeCreditTab, feeCreditRows, feeCreditBalanceOf, money2, addRow, invalidateTabCache  tests: instant-fee-pad-credit-sweep
vendorFeeCreditAdd  L48588-48608  function async  tabs: Instant_Fee_Credit, Vendors  calls: money2, json, fetchTab, ensureFeeCreditTab, feeCreditBalance, addRow, invalidateTabCache
vendorFeeCreditGet  L48610-48616  function async  calls: json, feeCreditRows, feeCreditBalanceOf
instantPadFor  L48620-48625  function  calls: instantPayEnabled, instantFeePad  tests: instant-fee-pad-credit-sweep
resolveApprovalPad  L48627-48640  function async  tabs: Vendors  calls: fetchConfig, instantFeeConfig, fetchTab, instantPadFor  tests: instant-fee-pad-credit-sweep, vendor-work-needs-bill
propUnitText  L48643-48647  function  calls: formatUnitLabel  tests: demo-test-send, estimate-sms, money-bills-failure-reports, proposal-netting-instant-fee (+3)
proposalBillingState  L48653-48679  function  calls: money2, scopeVendorPayableSchedule  tests: deposit-paid-who-to-pay, instant-fee-pad-credit-sweep, proposal-netting-instant-fee, who-to-pay-clearing
proposalBilledElsewhere  L48689-48693  function  calls: money2  tests: deposit-paid-who-to-pay, who-to-pay-clearing
proposalReviewBillId  L48695-48699  function  tests: scope-auto-bill
proposalBillingSummaryRows  L48700-48721  function  calls: proposalBillingState, proposalBilledElsewhere, money2, proposalReviewBillId
scopeProposalBillingSummary  L48723-48726  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes  calls: fetchTabs, json, proposalBillingSummaryRows
proposalInvoicedStatus  L48729-48733  function
proposalSettleVendorBill  L48737-48751  function async  tabs: Vendor_Bills  calls: fetchTab, money2, updateRowVerified
proposalFullyBilledFollowUp  L48755-48795  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: invalidateTabCache, fetchTabs, proposalBillingSummaryRows, softFail, proposalInvoicedStatus, updateWOFields, findWO, fetchTab, logWOAudit, proposalSettleVendorBill
proposalInvoiceGroups  L48800-48816  function  calls: proposalBillingState, money2  tests: deposit-paid-who-to-pay, who-to-pay-clearing
proposalPaidVerdict  L48820-48829  function  tests: deposit-paid-who-to-pay, who-to-pay-clearing
proposalCandidatesForBill  L48836-48858  function  calls: proposalBillingState  tests: proposal-netting-instant-fee
proposalNettingPlan  L48863-48894  function  calls: money2  tests: proposal-netting-instant-fee
woDepositCredit  L48903-48919  function  calls: money2  tests: scope-auto-bill, wo-deposit
woDepositEstimateCap  L48921-48930  function  calls: money2  tests: wo-deposit
woDepositMarkApplied  L48933-48948  function async  tabs: Work_Orders  calls: ensureColumns, updateWOFields, invalidateTabCache, findWO, fetchTab, logTelemetry  tests: scope-auto-bill, wo-deposit
vendorBillAdjustments  L48953-49000  function  calls: money2, instantFeeLegacyDeduction  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, scope-auto-bill, vendor-backcharge (+1)
proposalBillingSweepRows  L49007-49038  function  calls: proposalBillingState, money2  tests: instant-fee-pad-credit-sweep
proposalBillingSweep  L49040-49046  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes  calls: fetchTab, isMissingTabError, proposalBillingSweepRows, json  tests: instant-fee-pad-credit-sweep
updateRowVerified  L49052-49062  function async  calls: updateRow, invalidateTabCache, fetchTab  tests: appointment-shift, asset-recall, asset-seed-delivery, bg-upload-server (+22)
nettingCandidateSummary  L49069-49078  function  calls: money2
qbResolveProposalNetting  L49087-49161  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: money2, isMissingTabError, fetchTab, logTelemetry, proposalCandidatesForBill, proposalNettingPlan, nettingCandidateSummary  tests: proposal-netting-instant-fee
qbPersistNettingDecision  L49165-49181  function async  tabs: Invoice_Review  calls: ensureColumns, updateRowVerified  tests: proposal-netting-instant-fee
qbProposalCloseOut  L49187-49228  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: ensureColumns, updateRowVerified, money2, fetchTab, findWO, updateWOFields, logTelemetry  tests: proposal-netting-instant-fee
qbProposalRevert  L49231-49256  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: updateRowVerified, fetchTab, updateWOFields, money2  tests: proposal-netting-instant-fee
qbCoreListsUnread  L49260-49266  function async  calls: softFail, json  tests: tab-read-survives-save, vendor-additional-work
qbSendInvoice  L49268-49925  function async  tabs: Estimates, Invoice_Review, Owners, Properties, Receipts, Time_Entries, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTab, json, fetchTabs, qbCoreListsUnread, qbSendStandaloneInvoice, findWO, qbResolveBillTo, resolveTrade, qbPropertyDisplayName, qbBillToNote, addonStandaloneBlock, qbGroupOpenRows (+56)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+8)
qbSendCombinedInvoice  L49936-50414  function async  tabs: Invoice_Review, Receipts  calls: fetchTab, invoiceInputsEnglish, invoiceEnglishWarnings, findWO, buildInvoiceLines, qbBillDocNumber, vendorTermDays, fetchConfig, instantFeeConfig, propUnitText, money2, qbResolveProposalNetting (+40)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+5)
ensureDeliveryTab  L50453-50463  function async  tabs: Deliveries  calls: sheetsRequest, ensureColumns  tests: config-cache, reads-soft-failure
deliveriesList  L50467-50494  function async  tabs: Deliveries, Properties, Tenants, Units  calls: ensureDeliveryTab, fetchTabSoft, json  tests: reads-soft-failure
deliveryAdd  L50498-50524  function async  tabs: Deliveries  calls: ensureDeliveryTab, createWorkOrder, addRow, json
deliveryRelay  L50532-50563  function async  tabs: Deliveries, Tenants  calls: json, ensureDeliveryTab, fetchTabs, sendSMS, gmailSendEmail, logSMS  tests: delivery-relay
deliveryEmailText  L50699-50708  function  tests: delivery-email-intake
deliverySenderDomain  L50712-50720  function  tests: delivery-email-intake
deliveryParseOrderNumber  L50722-50731  function  tests: delivery-email-intake
deliveryDetectKind  L50733-50740  function
deliveryParseJobRef  L50745-50767  function  tests: delivery-job-po-prep
deliveryParseItem  L50769-50778  function  tests: delivery-appliance-gate
deliveryApplianceVerdict  L50783-50830  function  tests: delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep
deliveryParseMakeModel  L50832-50861  function  tests: delivery-job-po-prep
deliveryParseAddress  L50863-50890  function  calls: build  tests: delivery-email-intake
deliveryIsoDate  L50893-50893  function
deliveryDayNum  L50894-50894  function
deliveryAddDays  L50895-50895  function  calls: deliveryDayNum, deliveryIsoDate
deliveryValidDate  L50896-50896  function
deliveryEtDate  L50898-50901  function  tests: asset-seed-delivery
deliveryInferYear  L50903-50912  function  calls: deliveryEtDate, deliveryDayNum, deliveryValidDate, deliveryIsoDate
deliveryDateCandidates  L50913-50934  function  calls: deliveryValidDate, deliveryIsoDate, deliveryInferYear
deliveryParseDate  L50936-50952  function  calls: deliveryDateCandidates, deliveryEtDate, deliveryAddDays  tests: delivery-email-intake
deliveryParseWindow  L50955-50973  function  tests: delivery-email-intake
deliveryWindowTimes  L50975-50980  function
deliveryParseStops  L50981-50986  function
deliveryParseEmail  L50991-51047  function  calls: deliveryEmailText, deliveryParseOrderNumber, deliveryDetectKind, deliveryParseItem, deliveryParseMakeModel, deliveryApplianceVerdict, deliveryParseAddress, deliveryParseJobRef, deliveryParseDate, deliveryParseWindow, deliveryParseStops  tests: delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep
deliveryNextStatus  L51051-51071  function  tests: delivery-email-intake, delivery-job-po-prep
deliveryPlainSms  L51074-51077  function  tests: delivery-email-intake
deliveryShortDate  L51078-51082  function
deliveryBrettText  L51084-51091  function  calls: deliveryShortDate, deliveryPlainSms  tests: delivery-email-intake
deliveryEtWallToUtc  L51096-51102  function  calls: nyOffsetMinutes  tests: delivery-email-intake
deliveryNoticeHoldUntil  L51103-51111  function  calls: etHour, deliveryEtWallToUtc, deliveryAddDays  tests: delivery-email-intake
deliveryCalendarObject  L51115-51136  function  calls: deliveryWindowTimes, deliveryAddDays, deliveryEtWallToUtc, nyOffsetMinutes  tests: delivery-email-intake
deliveryWindowHuman  L51140-51144  function  tests: delivery-email-intake
deliveryStreet  L51146-51146  function  tests: delivery-email-intake
deliveryLongDate  L51148-51152  function  tests: delivery-email-intake
deliverySmsSegments  L51154-51154  function  tests: delivery-email-intake
deliveryDateYY  L51156-51156  function  tests: delivery-email-intake
deliveryTenantText  L51159-51168  function  calls: deliveryWindowHuman, deliveryDateYY, deliveryPlainSms  tests: delivery-email-intake, delivery-job-po-prep
deliveryNormOrder  L51181-51181  arrow
deliveryRowNum  L51182-51182  arrow
deliveryKeyList  L51184-51184  function
deliverySawMessage  L51185-51190  function  calls: deliveryKeyList
deliverySeenAppend  L51191-51197  function  calls: deliveryKeyList
deliveryNoteAppend  L51198-51202  function  calls: deliveryEtDate  tests: asset-seed-delivery
deliveryEventSig  L51203-51203  function
deliveryMatchPlace  L51207-51218  function  calls: intakeMatchProperty, intakeResolveUnit, tenantsForDispatch
deliveryApplyWoRef  L51223-51249  function  calls: tenantsForDispatch
deliveryReadTabs  L51251-51257  function async  tabs: Deliveries, Properties, Tenants, Units  calls: invalidateTabCache, fetchTab, isMissingTabError, fetchTabs
deliveryTelemetry  L51259-51262  function async  calls: logTelemetry
deliveryRowUnsure  L51269-51273  function
ensureDeliveryIgnoredTab  L51274-51279  function async  tabs: Delivery_Ignored  calls: sheetsRequest, ensureColumns
deliveryIgnoredRead  L51280-51283  function async  tabs: Delivery_Ignored  calls: invalidateTabCache, fetchTab, isMissingTabError
deliveryIgnoredFind  L51285-51289  function  calls: deliveryKeyList, deliveryNormOrder, deliveryRowNum
deliveryIgnoredKeys  L51290-51294  function  calls: deliveryKeyList
deliveryIgnoredTouch  L51295-51297  function async  tabs: Delivery_Ignored  calls: updateRowVerified, deliveryIgnoredKeys
deliveryIgnoredRemember  L51299-51315  function async  tabs: Delivery_Ignored  calls: ensureDeliveryIgnoredTab, deliveryNormOrder, deliveryIgnoredRead, deliveryIgnoredFind, deliveryIgnoredTouch, addRow, deliveryIgnoredKeys, invalidateTabCache, fetchTab
deliveryEnsureWO  L51319-51349  function async  tabs: Deliveries, Work_Orders  calls: createWorkOrder, ensureColumns, updateWOFields, invalidateTabCache, fetchTab, updateRowVerified
deliveryRsvpToken  L51356-51359  function async  calls: _hmac
deliveryRsvpLink  L51360-51360  function
deliveryShortCode  L51366-51369  function async  calls: _hmac
deliveryLinkBase  L51371-51374  function
deliveryShortLink  L51375-51375  function async  calls: deliveryLinkBase, deliveryShortCode
deliveryShortVerify  L51376-51381  function async  calls: _hmac, deliveryCtEq
deliveryShortRedirect  L51383-51395  function async  calls: deliveryRsvpRate, deliveryShortVerify, go, deliveryRsvpToken, deliveryTelemetry
deliveryCtEq  L51396-51396  function  tests: delivery-email-intake
deliveryRsvpVerify  L51398-51403  function async  calls: _hmac, deliveryCtEq
deliveryRsvpExpired  L51405-51410  function  calls: deliveryAddDays
deliveryNoticeMode  L51413-51418  function
deliveryTenantNotice  L51424-51494  function async  tabs: Message_Queue, Owners  calls: deliveryNoticeMode, normalizePhone, fetchTab, isMissingTabError, deliveryShortLink, deliveryNoticeHoldUntil, tag, updateMessageQueueRow, deliveryStreet, deliveryPlainSms, renderTemplate, deliveryShortDate (+5)
deliveryRsvpRate  L51499-51505  function
deliveryRsvpTooMany  L51507-51507  function  calls: json
deliveryRsvpDead  L51508-51508  function  calls: json
deliveryRsvpCleanNote  L51509-51509  function
deliveryRsvpLoad  L51510-51523  function async  tabs: Deliveries  calls: deliveryRsvpRate, deliveryRsvpTooMany, deliveryRsvpVerify, deliveryRsvpDead, invalidateTabCache, fetchTab, isMissingTabError, deliveryRsvpExpired
deliveryRsvpClosed  L51524-51528  function
deliveryRsvpGet  L51529-51544  function async  tabs: Tenants  calls: deliveryRsvpLoad, fetchTab, deliveryRsvpClosed, json, deliveryLongDate, deliveryWindowHuman, deliveryStreet, deliveryTelemetry  tests: delivery-email-intake
deliveryRsvpPost  L51545-51602  function async  tabs: Deliveries, Properties  calls: deliveryRsvpLoad, deliveryRsvpRate, deliveryRsvpTooMany, json, deliveryRsvpClosed, isStaging, deliveryRsvpCleanNote, ensureDeliveryTab, configFromValues, sheetsRequest, normalizePhone, deliveryNoteAppend (+7)  tests: delivery-email-intake
googleJwksLoad  L51615-51638  function async  calls: deliveryAuthAlert
deliveryVerifyIdToken  L51640-51672  function async  calls: _b64urlToBytes, googleJwksLoad, fetchConfig, deliveryAuthAlert
deliveryLedgerOnce  L51674-51679  function async  calls: reportFailure
deliveryAuthAlert  L51680-51680  function  calls: deliveryLedgerOnce
deliveryCalEventBody  L51688-51695  function
deliveryCalFetch  L51696-51707  function async  calls: getCalendarAccessToken, smsMaskPhones
deliveryCalSync  L51709-51742  function async  calls: inspCalStaged, deliveryCalFetch, find, deliveryCalEventBody, deliveryLedgerOnce
deliveryEmailIntake  L51745-52186  function async  tabs: Deliveries, Intake_Queue, Work_Orders  calls: deliveryKeyList, json, configFromValues, sheetsRequest, deliverySenderDomain, deliveryParseEmail, deliveryReadTabs, normalizePhone, deliveryNormOrder, deliverySawMessage, deliveryEnsureWO, deliveryTelemetry (+32)  tests: delivery-email-intake
deliveryRowVerdict  L52193-52206  function  calls: deliveryParseItem, deliveryApplianceVerdict
deliveryRetireTel  L52207-52210  function async  calls: logTelemetry
deliveryRetireNonAppliance  L52211-52262  function async  tabs: Deliveries, Message_Queue, Work_Orders  calls: invalidateTabCache, fetchTab, isMissingTabError, json, brief, deliveryRowVerdict, deliveryRetireTel, fetchConfig, deliveryNoteAppend, deliveryCalendarObject, deliveryCalSync, updateMessageQueueRow (+2)
trashWeekKey  L52266-52273  function  tests: reads-soft-failure, trash
trashPastDeadline  L52277-52285  function  tests: reads-soft-failure, trash
buildTrashInvoiceLines  L52290-52325  function  tests: trash
trashDefaultItem  L52331-52351  function async  calls: fetchConfig, qbApi, qbDupId, setConfigKey
ensureTrashTabs  L52356-52372  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: sheetsRequest, ensureColumns  tests: config-cache
trashIsSkipped  L52376-52378  function  tests: reads-soft-failure, trash
trashMarkSkipped  L52382-52393  function async  tabs: Trash_Skips  calls: json, ensureTrashTabs, trashWeekKey, fetchTab, addRow
trashUnmarkSkipped  L52396-52403  function async  tabs: Trash_Skips  calls: json, trashWeekKey, fetchTab, updateRow
trashListProperties  L52405-52417  function async  tabs: Trash_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
trashAddProperty  L52419-52432  function async  tabs: Trash_Properties  calls: json, ensureTrashTabs, addRow
trashQbCustomers  L52435-52441  function async  calls: qbAccessToken, qbListEntities, json
trashQbItems  L52444-52454  function async  calls: qbAccessToken, qbApi, json
trashLogVisit  L52458-52504  function async  tabs: Trash_Properties, Trash_Visits  calls: json, ensureTrashTabs, fetchTab, trashWeekKey, updateRow, uploadBindDraft, addRow, logTelemetry
trashWeek  L52507-52533  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, json  tests: reads-soft-failure
trashUnbilled  L52539-52568  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, trashIsSkipped, trashPastDeadline, json  tests: reads-soft-failure
trashInvoice  L52572-52707  function async  tabs: Trash_Properties, Trash_Visits  calls: json, trashWeekKey, ensureTrashTabs, fetchTab, buildTrashInvoiceLines, qbAccessToken, qbApi, trashDefaultItem, qbFault, updateRow, getAccessToken, driveDownload (+1)
