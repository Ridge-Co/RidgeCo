# worker-12 - worker.js lines 44157-49384
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

sanitizeCustomerText  L44157-44159  function  calls: looksLikeAccessDetail  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+6)
parseChecklistItems  L44161-44172  function  calls: parseJsonCell  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+5)
checklistItemPastTense  L44176-44189  function  calls: clPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
workDoneFromChecklist  L44193-44202  function  calls: parseChecklistItems, looksLikeAccessDetail, checklistItemPastTense  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
workDoneBlock  L44205-44208  function  calls: workDoneFromChecklist  tests: combined-invoice, estimate-translation, invoice-draft-summary, invoice-hours (+4)
workDoneWarnings  L44211-44218  function  calls: workDoneFromChecklist  tests: invoice-work-done, workdone-config-failure-reports
scopeSafeTitle  L44222-44226  function  calls: looksLikeAccessDetail  tests: invoice-work-done
scopeWorkDoneForInvoice  L44230-44243  function async  tabs: Work_Orders  calls: findWO, fetchTab, workDoneBlock, workDoneWarnings  tests: invoice-work-done
buildLaborDescription  L44245-44260  function  calls: englishOnly, laborEntryText, workDoneBlock, sanitizeCustomerText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+3)
laborDescriptionIsGeneric  L44265-44271  function  calls: englishOnly, isTrueish, laborEntryText  tests: invoice-wo1169-detail
invoiceSummaryNeeded  L44276-44285  function  calls: englishOnly, laborEntryText, workDoneBlock  tests: invoice-draft-summary
invoiceSummaryInputs  L44289-44298  function  calls: sanitizeCustomerText, englishOnly  tests: invoice-draft-summary
invoiceSummaryClean  L44302-44314  function  calls: looksLikeAccessDetail  tests: invoice-draft-summary
invoiceDraftSummary  L44318-44344  function async  tabs: Invoice_Review, Time_Entries, Vendor_Bills, Work_Orders  calls: json, fetchTabs, findWO, invoiceSummaryNeeded, invoiceSummaryInputs, routeAI, aiCreditIsPausedError, logTelemetry, invoiceSummaryClean  tests: invoice-draft-summary
invoiceDraftSummaryUse  L44348-44370  function async  tabs: Invoice_Review, Vendor_Bills  calls: json, looksLikeAccessDetail, fetchTab, englishOnly, ensureColumns, updateRowVerified, logTelemetry  tests: invoice-draft-summary
invoiceInputsEnglish  L44377-44391  function async  calls: englishOnly, plausiblyNonEnglish, translateBatchToEnglish  tests: estimate-translation
hubVisitLaborLines  L44399-44426  function  calls: isTrueish, laborEntryText  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail
buildInvoiceLines  L44428-44527  function  calls: parseJsonCell, englishOnly, hubVisitLaborLines, buildLaborDescription  tests: combined-invoice, estimate-translation, invoice-hours, invoice-wo1169-detail (+2)
driveShareAnyone  L44536-44539  function async  calls: driveShareAnyoneVerbose  tests: drive-file-check, drive-property-folder, share-attachments-limit, tenant-insurance
driveShareAnyoneVerbose  L44549-44573  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveIsSharedAnyone  L44578-44590  function async  tests: admin-share-attachments-smoke, share-attachments-limit
driveDownload  L44593-44601  function async  tests: qb-batch-and-reverse, receipt-accuracy-wiring, receipt-expense-path, receipt-recon-rescan-guard (+3)
driveIdFromUrl  L44604-44608  function  tests: send-failure-reports
qbUploadAttachable  L44611-44625  function async  calls: qbBase, qbFault
qbAttachReceipts  L44630-44656  function async  calls: parseJsonCell, getAccessToken, driveIdFromUrl, driveDownload, qbUploadAttachable  tests: json-cells-money-failure-reports
qbReadyQueue  L44663-44735  function async  tabs: Estimates, Invoice_Review, Work_Orders  calls: fetchTabs, addonRollsIntoParent, findWO, addonStandaloneBlock, json, sheetsQuotaBusyError  tests: combined-invoice, vendor-additional-work
qbSendStandaloneInvoice  L44750-44878  function async  tabs: Invoice_Review, Owners, Properties, Vendors  calls: fetchTabs, qbResolveBillTo, resolveTrade, softFail, propUnitText, fetchConfig, instantFeeConfig, vendorBillAdjustments, instantPayEnabled, vendorTermDays, json, qbPropertyDisplayName (+9)  tests: money-receipts-qb-failure-reports, vendor-additional-work
money2  L44911-44915  function  tests: instant-fee-pad-credit-sweep, owner-nte, payables-old-unpaid-and-vendor-desc, proposal-netting-instant-fee (+5)
instantFeeConfig  L44919-44938  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
clampFee  L44939-44939  arrow  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeePad  L44941-44946  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantFeeLegacyDeduction  L44949-44955  function  calls: money2, clampFee  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
instantPayEnabled  L44958-44967  function  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, wo-deposit
ensureFeeCreditTab  L44975-44980  function async  tabs: Instant_Fee_Credit  calls: sheetsRequest, ensureColumns  tests: instant-fee-pad-credit-sweep
feeCreditRows  L44982-44985  function async  tabs: Instant_Fee_Credit  calls: fetchTab, isMissingTabError  tests: instant-fee-pad-credit-sweep
feeCreditBalanceOf  L44986-44989  function  calls: money2  tests: instant-fee-pad-credit-sweep
feeCreditBalance  L44990-44990  function async  calls: feeCreditBalanceOf, feeCreditRows
feeCreditApplyOnce  L44992-45006  function async  tabs: Instant_Fee_Credit  calls: ensureFeeCreditTab, feeCreditRows, feeCreditBalanceOf, money2, addRow, invalidateTabCache  tests: instant-fee-pad-credit-sweep
vendorFeeCreditAdd  L45008-45028  function async  tabs: Instant_Fee_Credit, Vendors  calls: money2, json, fetchTab, ensureFeeCreditTab, feeCreditBalance, addRow, invalidateTabCache
vendorFeeCreditGet  L45030-45036  function async  calls: json, feeCreditRows, feeCreditBalanceOf
instantPadFor  L45040-45045  function  calls: instantPayEnabled, instantFeePad  tests: instant-fee-pad-credit-sweep
resolveApprovalPad  L45047-45060  function async  tabs: Vendors  calls: fetchConfig, instantFeeConfig, fetchTab, instantPadFor  tests: instant-fee-pad-credit-sweep
propUnitText  L45063-45067  function  calls: formatUnitLabel  tests: demo-test-send, estimate-sms, money-bills-failure-reports, proposal-netting-instant-fee (+3)
proposalBillingState  L45073-45099  function  calls: money2, scopeVendorPayableSchedule  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee
proposalCandidatesForBill  L45106-45128  function  calls: proposalBillingState  tests: proposal-netting-instant-fee
proposalNettingPlan  L45133-45164  function  calls: money2  tests: proposal-netting-instant-fee
woDepositCredit  L45173-45189  function  calls: money2  tests: wo-deposit
woDepositEstimateCap  L45191-45200  function  calls: money2  tests: wo-deposit
woDepositMarkApplied  L45203-45218  function async  tabs: Work_Orders  calls: ensureColumns, updateWOFields, invalidateTabCache, findWO, fetchTab, logTelemetry  tests: wo-deposit
vendorBillAdjustments  L45223-45270  function  calls: money2, instantFeeLegacyDeduction  tests: instant-fee-pad-credit-sweep, proposal-netting-instant-fee, vendor-backcharge, wo-deposit
proposalBillingSweepRows  L45277-45308  function  calls: proposalBillingState, money2  tests: instant-fee-pad-credit-sweep
proposalBillingSweep  L45310-45316  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes  calls: fetchTab, isMissingTabError, proposalBillingSweepRows, json  tests: instant-fee-pad-credit-sweep
updateRowVerified  L45322-45332  function async  calls: updateRow, invalidateTabCache, fetchTab  tests: appointment-shift, asset-recall, asset-seed-delivery, bg-upload-server (+19)
nettingCandidateSummary  L45339-45348  function  calls: money2
qbResolveProposalNetting  L45357-45431  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: money2, isMissingTabError, fetchTab, logTelemetry, proposalCandidatesForBill, proposalNettingPlan, nettingCandidateSummary  tests: proposal-netting-instant-fee
qbPersistNettingDecision  L45435-45451  function async  tabs: Invoice_Review  calls: ensureColumns, updateRowVerified  tests: proposal-netting-instant-fee
qbProposalCloseOut  L45457-45498  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: ensureColumns, updateRowVerified, money2, fetchTab, findWO, updateWOFields, logTelemetry  tests: proposal-netting-instant-fee
qbProposalRevert  L45501-45526  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: updateRowVerified, fetchTab, updateWOFields, money2  tests: proposal-netting-instant-fee
qbSendInvoice  L45528-46180  function async  tabs: Estimates, Invoice_Review, Owners, Properties, Receipts, Time_Entries, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTab, json, fetchTabs, qbSendStandaloneInvoice, findWO, qbResolveBillTo, resolveTrade, qbBillToNote, addonStandaloneBlock, qbGroupOpenRows, scopeCoveringSignatureForWO, qbSendCombinedInvoice (+54)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+5)
qbSendCombinedInvoice  L46191-46668  function async  tabs: Invoice_Review, Receipts  calls: fetchTab, invoiceInputsEnglish, findWO, buildInvoiceLines, qbBillDocNumber, vendorTermDays, fetchConfig, instantFeeConfig, propUnitText, money2, qbResolveProposalNetting, json (+39)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+4)
ensureDeliveryTab  L46707-46714  function async  tabs: Deliveries  calls: sheetsRequest, ensureColumns  tests: reads-soft-failure
deliveriesList  L46718-46745  function async  tabs: Deliveries, Properties, Tenants, Units  calls: ensureDeliveryTab, fetchTabSoft, json  tests: reads-soft-failure
deliveryAdd  L46749-46775  function async  tabs: Deliveries  calls: ensureDeliveryTab, createWorkOrder, addRow, json
deliveryRelay  L46783-46814  function async  tabs: Deliveries, Tenants  calls: json, ensureDeliveryTab, fetchTabs, sendSMS, gmailSendEmail, logSMS  tests: delivery-relay
deliveryEmailText  L46934-46943  function  tests: delivery-email-intake
deliverySenderDomain  L46947-46955  function  tests: delivery-email-intake
deliveryParseOrderNumber  L46957-46966  function  tests: delivery-email-intake
deliveryDetectKind  L46968-46975  function
deliveryParseJobRef  L46980-47002  function  tests: delivery-job-po-prep
deliveryParseItem  L47004-47011  function
deliveryParseMakeModel  L47013-47042  function  tests: delivery-job-po-prep
deliveryParseAddress  L47044-47071  function  calls: build  tests: delivery-email-intake
deliveryIsoDate  L47074-47074  function
deliveryDayNum  L47075-47075  function
deliveryAddDays  L47076-47076  function  calls: deliveryDayNum, deliveryIsoDate
deliveryValidDate  L47077-47077  function
deliveryEtDate  L47079-47082  function  tests: asset-seed-delivery
deliveryInferYear  L47084-47093  function  calls: deliveryEtDate, deliveryDayNum, deliveryValidDate, deliveryIsoDate
deliveryDateCandidates  L47094-47115  function  calls: deliveryValidDate, deliveryIsoDate, deliveryInferYear
deliveryParseDate  L47117-47133  function  calls: deliveryDateCandidates, deliveryEtDate, deliveryAddDays  tests: delivery-email-intake
deliveryParseWindow  L47136-47154  function  tests: delivery-email-intake
deliveryWindowTimes  L47156-47161  function
deliveryParseStops  L47162-47167  function
deliveryParseEmail  L47172-47227  function  calls: deliveryEmailText, deliveryParseOrderNumber, deliveryDetectKind, deliveryParseItem, deliveryParseMakeModel, deliveryParseAddress, deliveryParseJobRef, deliveryParseDate, deliveryParseWindow, deliveryParseStops  tests: delivery-email-intake, delivery-job-po-prep
deliveryNextStatus  L47231-47251  function  tests: delivery-email-intake, delivery-job-po-prep
deliveryPlainSms  L47254-47257  function  tests: delivery-email-intake
deliveryShortDate  L47258-47262  function
deliveryBrettText  L47264-47271  function  calls: deliveryShortDate, deliveryPlainSms  tests: delivery-email-intake
deliveryEtWallToUtc  L47276-47282  function  calls: nyOffsetMinutes  tests: delivery-email-intake
deliveryNoticeHoldUntil  L47283-47291  function  calls: etHour, deliveryEtWallToUtc, deliveryAddDays  tests: delivery-email-intake
deliveryCalendarObject  L47295-47316  function  calls: deliveryWindowTimes, deliveryAddDays, deliveryEtWallToUtc, nyOffsetMinutes  tests: delivery-email-intake
deliveryWindowHuman  L47320-47324  function  tests: delivery-email-intake
deliveryStreet  L47326-47326  function  tests: delivery-email-intake
deliveryLongDate  L47328-47332  function  tests: delivery-email-intake
deliverySmsSegments  L47334-47334  function  tests: delivery-email-intake
deliveryDateYY  L47336-47336  function  tests: delivery-email-intake
deliveryTenantText  L47339-47348  function  calls: deliveryWindowHuman, deliveryDateYY, deliveryPlainSms  tests: delivery-email-intake, delivery-job-po-prep
deliveryNormOrder  L47361-47361  arrow
deliveryRowNum  L47362-47362  arrow
deliveryKeyList  L47364-47364  function
deliverySawMessage  L47365-47370  function  calls: deliveryKeyList
deliverySeenAppend  L47371-47377  function  calls: deliveryKeyList
deliveryNoteAppend  L47378-47382  function  calls: deliveryEtDate  tests: asset-seed-delivery
deliveryEventSig  L47383-47383  function
deliveryMatchPlace  L47387-47398  function  calls: intakeMatchProperty, intakeResolveUnit, tenantsForDispatch
deliveryApplyWoRef  L47403-47429  function  calls: tenantsForDispatch
deliveryReadTabs  L47431-47437  function async  tabs: Deliveries, Properties, Tenants, Units  calls: invalidateTabCache, fetchTab, isMissingTabError, fetchTabs
deliveryTelemetry  L47439-47442  function async  calls: logTelemetry
deliveryEnsureWO  L47446-47476  function async  tabs: Deliveries, Work_Orders  calls: createWorkOrder, ensureColumns, updateWOFields, invalidateTabCache, fetchTab, updateRowVerified
deliveryRsvpToken  L47483-47486  function async  calls: _hmac
deliveryRsvpLink  L47487-47487  function
deliveryShortCode  L47493-47496  function async  calls: _hmac
deliveryLinkBase  L47498-47501  function
deliveryShortLink  L47502-47502  function async  calls: deliveryLinkBase, deliveryShortCode
deliveryShortVerify  L47503-47508  function async  calls: _hmac, deliveryCtEq
deliveryShortRedirect  L47510-47522  function async  calls: deliveryRsvpRate, deliveryShortVerify, go, deliveryRsvpToken, deliveryTelemetry
deliveryCtEq  L47523-47523  function  tests: delivery-email-intake
deliveryRsvpVerify  L47525-47530  function async  calls: _hmac, deliveryCtEq
deliveryRsvpExpired  L47532-47537  function  calls: deliveryAddDays
deliveryNoticeMode  L47540-47545  function
deliveryTenantNotice  L47551-47621  function async  tabs: Message_Queue, Owners  calls: deliveryNoticeMode, normalizePhone, fetchTab, isMissingTabError, deliveryShortLink, deliveryNoticeHoldUntil, updateMessageQueueRow, deliveryStreet, deliveryPlainSms, renderTemplate, deliveryShortDate, deliveryWindowHuman (+4)
deliveryRsvpRate  L47626-47632  function
deliveryRsvpTooMany  L47634-47634  function  calls: json
deliveryRsvpDead  L47635-47635  function  calls: json
deliveryRsvpCleanNote  L47636-47636  function
deliveryRsvpLoad  L47637-47650  function async  tabs: Deliveries  calls: deliveryRsvpRate, deliveryRsvpTooMany, deliveryRsvpVerify, deliveryRsvpDead, invalidateTabCache, fetchTab, isMissingTabError, deliveryRsvpExpired
deliveryRsvpClosed  L47651-47655  function
deliveryRsvpGet  L47656-47671  function async  tabs: Tenants  calls: deliveryRsvpLoad, fetchTab, deliveryRsvpClosed, json, deliveryLongDate, deliveryWindowHuman, deliveryStreet, deliveryTelemetry  tests: delivery-email-intake
deliveryRsvpPost  L47672-47729  function async  tabs: Deliveries, Properties  calls: deliveryRsvpLoad, deliveryRsvpRate, deliveryRsvpTooMany, json, deliveryRsvpClosed, isStaging, deliveryRsvpCleanNote, ensureDeliveryTab, configFromValues, sheetsRequest, normalizePhone, deliveryNoteAppend (+7)  tests: delivery-email-intake
googleJwksLoad  L47742-47765  function async  calls: deliveryAuthAlert
deliveryVerifyIdToken  L47767-47799  function async  calls: _b64urlToBytes, googleJwksLoad, fetchConfig, deliveryAuthAlert
deliveryLedgerOnce  L47801-47806  function async  calls: reportFailure
deliveryAuthAlert  L47807-47807  function  calls: deliveryLedgerOnce
deliveryCalEventBody  L47815-47822  function
deliveryCalFetch  L47823-47834  function async  calls: getCalendarAccessToken, smsMaskPhones
deliveryCalSync  L47836-47869  function async  calls: inspCalStaged, deliveryCalFetch, find, deliveryCalEventBody, deliveryLedgerOnce
deliveryEmailIntake  L47872-48243  function async  tabs: Deliveries, Intake_Queue, Work_Orders  calls: deliveryKeyList, json, configFromValues, sheetsRequest, deliverySenderDomain, deliveryParseEmail, deliveryReadTabs, normalizePhone, deliveryNormOrder, deliverySawMessage, deliveryEnsureWO, deliveryTelemetry (+26)  tests: delivery-email-intake
trashWeekKey  L48248-48255  function  tests: reads-soft-failure, trash
trashPastDeadline  L48259-48267  function  tests: reads-soft-failure, trash
buildTrashInvoiceLines  L48272-48307  function  tests: trash
trashDefaultItem  L48313-48333  function async  calls: fetchConfig, qbApi, qbDupId, setConfigKey
ensureTrashTabs  L48338-48351  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: sheetsRequest, ensureColumns
trashIsSkipped  L48355-48357  function  tests: reads-soft-failure, trash
trashMarkSkipped  L48361-48372  function async  tabs: Trash_Skips  calls: json, ensureTrashTabs, trashWeekKey, fetchTab, addRow
trashUnmarkSkipped  L48375-48382  function async  tabs: Trash_Skips  calls: json, trashWeekKey, fetchTab, updateRow
trashListProperties  L48384-48396  function async  tabs: Trash_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
trashAddProperty  L48398-48411  function async  tabs: Trash_Properties  calls: json, ensureTrashTabs, addRow
trashQbCustomers  L48414-48420  function async  calls: qbAccessToken, qbListEntities, json
trashQbItems  L48423-48433  function async  calls: qbAccessToken, qbApi, json
trashLogVisit  L48437-48483  function async  tabs: Trash_Properties, Trash_Visits  calls: json, ensureTrashTabs, fetchTab, trashWeekKey, updateRow, uploadBindDraft, addRow, logTelemetry
trashWeek  L48486-48512  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, json  tests: reads-soft-failure
trashUnbilled  L48518-48547  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, trashIsSkipped, trashPastDeadline, json  tests: reads-soft-failure
trashInvoice  L48551-48686  function async  tabs: Trash_Properties, Trash_Visits  calls: json, trashWeekKey, ensureTrashTabs, fetchTab, buildTrashInvoiceLines, qbAccessToken, qbApi, trashDefaultItem, qbFault, updateRow, getAccessToken, driveDownload (+1)
ensureInspTabs  L48725-48735  function async  calls: sheetsRequest, ensureColumns  tests: insp-reopen-block
inspCustomersList  L48739-48743  function async  tabs: Insp_Customers  calls: fetchTabSoft, json  tests: reads-soft-failure
inspCustomerAdd  L48744-48753  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, addRow, normalizePhone
inspPropertiesList  L48756-48761  function async  tabs: Insp_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
inspPropertyAdd  L48762-48772  function async  tabs: Insp_Properties  calls: json, ensureInspTabs, addRow
inspUnitsList  L48776-48781  function async  tabs: Insp_Units  calls: fetchTabSoft, json  tests: reads-soft-failure
inspUnitAdd  L48782-48790  function async  tabs: Insp_Units  calls: json, ensureInspTabs, addRow, normalizePhone
inspAvailabilityGet  L48795-48804  function async  tabs: Insp_Availability_Rules, Insp_Blackouts  calls: fetchTabSoft, json  tests: reads-soft-failure
inspAvailabilityAdd  L48805-48813  function async  tabs: Insp_Availability_Rules  calls: json, ensureInspTabs, addRow
inspBlackoutAdd  L48827-48869  function async  tabs: Insp_Blackouts  calls: json, ensureInspTabs, addRow
normAddrStrict  L48904-48906  function  tests: bulk-import-address
firstPhone  L48915-48918  function  tests: bulk-import-csv-parse, tenant-roster
inspBulkImport  L48919-48995  function async  calls: json, ensureInspTabs, sheetsRequest, normalizePhone, firstPhone  tests: bulk-import-address
hubBulkImport  L49019-49194  function async  calls: json, sheetsRequest, normalizePhone, firstPhone, normAddrStrict, tenantDatesError, rosterNormDate, col  tests: bulk-import-address
proposalRegistry  L49216-49219  function  calls: softNote  tests: read-fallbacks-failure-reports
ensureProposalTab  L49221-49228  function async  tabs: Proposal_Signatures  calls: sheetsRequest, ensureColumns
proposalSign  L49233-49256  function async  tabs: Proposal_Signatures  calls: json, proposalRegistry, ensureProposalTab, fetchTab, addRow
proposalList  L49259-49276  function async  tabs: Proposal_Signatures  calls: ensureProposalTab, fetchTab, proposalRegistry, json
proposalBook  L49281-49384  function async  tabs: Owners, Properties, Proposal_Signatures, Vendors, Work_Orders  calls: json, ensureProposalTab, fetchTab, proposalRegistry, fetchTabs, findWO, qbResolveBillTo, qbOwnerDisplayName, qbBillToNote, qbAccessToken, qbFindOrCreateCustomer, qbApi (+3)  tests: scope-book
