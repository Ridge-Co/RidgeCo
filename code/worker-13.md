# worker-13 - worker.js lines 47860-52709
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

qbProposalCloseOut  L47860-47901  function async  tabs: Invoice_Review, Payment_Milestones, Scope_Signatures, Scopes, Work_Orders  calls: ensureColumns, updateRowVerified, money2, fetchTab, findWO, updateWOFields, logTelemetry  tests: proposal-netting-instant-fee
qbProposalRevert  L47904-47929  function async  tabs: Payment_Milestones, Scope_Signatures, Scopes  calls: updateRowVerified, fetchTab, updateWOFields, money2  tests: proposal-netting-instant-fee
qbSendInvoice  L47931-48584  function async  tabs: Estimates, Invoice_Review, Owners, Properties, Receipts, Time_Entries, Units, Vendor_Bills, Vendors, Work_Orders  calls: fetchTab, json, fetchTabs, qbSendStandaloneInvoice, findWO, qbResolveBillTo, resolveTrade, qbBillToNote, addonStandaloneBlock, qbGroupOpenRows, scopeCoveringSignatureForWO, qbSendCombinedInvoice (+55)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+6)
qbSendCombinedInvoice  L48595-49073  function async  tabs: Invoice_Review, Receipts  calls: fetchTab, invoiceInputsEnglish, invoiceEnglishWarnings, findWO, buildInvoiceLines, qbBillDocNumber, vendorTermDays, fetchConfig, instantFeeConfig, propUnitText, money2, qbResolveProposalNetting (+40)  tests: combined-invoice, instant-fee-pad-credit-sweep, money-receipts-qb-failure-reports, pending-info (+5)
ensureDeliveryTab  L49112-49119  function async  tabs: Deliveries  calls: sheetsRequest, ensureColumns  tests: reads-soft-failure
deliveriesList  L49123-49150  function async  tabs: Deliveries, Properties, Tenants, Units  calls: ensureDeliveryTab, fetchTabSoft, json  tests: reads-soft-failure
deliveryAdd  L49154-49180  function async  tabs: Deliveries  calls: ensureDeliveryTab, createWorkOrder, addRow, json
deliveryRelay  L49188-49219  function async  tabs: Deliveries, Tenants  calls: json, ensureDeliveryTab, fetchTabs, sendSMS, gmailSendEmail, logSMS  tests: delivery-relay
deliveryEmailText  L49355-49364  function  tests: delivery-email-intake
deliverySenderDomain  L49368-49376  function  tests: delivery-email-intake
deliveryParseOrderNumber  L49378-49387  function  tests: delivery-email-intake
deliveryDetectKind  L49389-49396  function
deliveryParseJobRef  L49401-49423  function  tests: delivery-job-po-prep
deliveryParseItem  L49425-49434  function  tests: delivery-appliance-gate
deliveryApplianceVerdict  L49439-49486  function  tests: delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep
deliveryParseMakeModel  L49488-49517  function  tests: delivery-job-po-prep
deliveryParseAddress  L49519-49546  function  calls: build  tests: delivery-email-intake
deliveryIsoDate  L49549-49549  function
deliveryDayNum  L49550-49550  function
deliveryAddDays  L49551-49551  function  calls: deliveryDayNum, deliveryIsoDate
deliveryValidDate  L49552-49552  function
deliveryEtDate  L49554-49557  function  tests: asset-seed-delivery
deliveryInferYear  L49559-49568  function  calls: deliveryEtDate, deliveryDayNum, deliveryValidDate, deliveryIsoDate
deliveryDateCandidates  L49569-49590  function  calls: deliveryValidDate, deliveryIsoDate, deliveryInferYear
deliveryParseDate  L49592-49608  function  calls: deliveryDateCandidates, deliveryEtDate, deliveryAddDays  tests: delivery-email-intake
deliveryParseWindow  L49611-49629  function  tests: delivery-email-intake
deliveryWindowTimes  L49631-49636  function
deliveryParseStops  L49637-49642  function
deliveryParseEmail  L49647-49703  function  calls: deliveryEmailText, deliveryParseOrderNumber, deliveryDetectKind, deliveryParseItem, deliveryParseMakeModel, deliveryApplianceVerdict, deliveryParseAddress, deliveryParseJobRef, deliveryParseDate, deliveryParseWindow, deliveryParseStops  tests: delivery-appliance-gate, delivery-email-intake, delivery-job-po-prep
deliveryNextStatus  L49707-49727  function  tests: delivery-email-intake, delivery-job-po-prep
deliveryPlainSms  L49730-49733  function  tests: delivery-email-intake
deliveryShortDate  L49734-49738  function
deliveryBrettText  L49740-49747  function  calls: deliveryShortDate, deliveryPlainSms  tests: delivery-email-intake
deliveryEtWallToUtc  L49752-49758  function  calls: nyOffsetMinutes  tests: delivery-email-intake
deliveryNoticeHoldUntil  L49759-49767  function  calls: etHour, deliveryEtWallToUtc, deliveryAddDays  tests: delivery-email-intake
deliveryCalendarObject  L49771-49792  function  calls: deliveryWindowTimes, deliveryAddDays, deliveryEtWallToUtc, nyOffsetMinutes  tests: delivery-email-intake
deliveryWindowHuman  L49796-49800  function  tests: delivery-email-intake
deliveryStreet  L49802-49802  function  tests: delivery-email-intake
deliveryLongDate  L49804-49808  function  tests: delivery-email-intake
deliverySmsSegments  L49810-49810  function  tests: delivery-email-intake
deliveryDateYY  L49812-49812  function  tests: delivery-email-intake
deliveryTenantText  L49815-49824  function  calls: deliveryWindowHuman, deliveryDateYY, deliveryPlainSms  tests: delivery-email-intake, delivery-job-po-prep
deliveryNormOrder  L49837-49837  arrow
deliveryRowNum  L49838-49838  arrow
deliveryKeyList  L49840-49840  function
deliverySawMessage  L49841-49846  function  calls: deliveryKeyList
deliverySeenAppend  L49847-49853  function  calls: deliveryKeyList
deliveryNoteAppend  L49854-49858  function  calls: deliveryEtDate  tests: asset-seed-delivery
deliveryEventSig  L49859-49859  function
deliveryMatchPlace  L49863-49874  function  calls: intakeMatchProperty, intakeResolveUnit, tenantsForDispatch
deliveryApplyWoRef  L49879-49905  function  calls: tenantsForDispatch
deliveryReadTabs  L49907-49913  function async  tabs: Deliveries, Properties, Tenants, Units  calls: invalidateTabCache, fetchTab, isMissingTabError, fetchTabs
deliveryTelemetry  L49915-49918  function async  calls: logTelemetry
deliveryRowUnsure  L49925-49929  function
ensureDeliveryIgnoredTab  L49930-49935  function async  tabs: Delivery_Ignored  calls: sheetsRequest, ensureColumns
deliveryIgnoredRead  L49936-49939  function async  tabs: Delivery_Ignored  calls: invalidateTabCache, fetchTab, isMissingTabError
deliveryIgnoredFind  L49941-49945  function  calls: deliveryKeyList, deliveryNormOrder, deliveryRowNum
deliveryIgnoredKeys  L49946-49950  function  calls: deliveryKeyList
deliveryIgnoredTouch  L49951-49953  function async  tabs: Delivery_Ignored  calls: updateRowVerified, deliveryIgnoredKeys
deliveryIgnoredRemember  L49955-49971  function async  tabs: Delivery_Ignored  calls: ensureDeliveryIgnoredTab, deliveryNormOrder, deliveryIgnoredRead, deliveryIgnoredFind, deliveryIgnoredTouch, addRow, deliveryIgnoredKeys, invalidateTabCache, fetchTab
deliveryEnsureWO  L49975-50005  function async  tabs: Deliveries, Work_Orders  calls: createWorkOrder, ensureColumns, updateWOFields, invalidateTabCache, fetchTab, updateRowVerified
deliveryRsvpToken  L50012-50015  function async  calls: _hmac
deliveryRsvpLink  L50016-50016  function
deliveryShortCode  L50022-50025  function async  calls: _hmac
deliveryLinkBase  L50027-50030  function
deliveryShortLink  L50031-50031  function async  calls: deliveryLinkBase, deliveryShortCode
deliveryShortVerify  L50032-50037  function async  calls: _hmac, deliveryCtEq
deliveryShortRedirect  L50039-50051  function async  calls: deliveryRsvpRate, deliveryShortVerify, go, deliveryRsvpToken, deliveryTelemetry
deliveryCtEq  L50052-50052  function  tests: delivery-email-intake
deliveryRsvpVerify  L50054-50059  function async  calls: _hmac, deliveryCtEq
deliveryRsvpExpired  L50061-50066  function  calls: deliveryAddDays
deliveryNoticeMode  L50069-50074  function
deliveryTenantNotice  L50080-50150  function async  tabs: Message_Queue, Owners  calls: deliveryNoticeMode, normalizePhone, fetchTab, isMissingTabError, deliveryShortLink, deliveryNoticeHoldUntil, updateMessageQueueRow, deliveryStreet, deliveryPlainSms, renderTemplate, deliveryShortDate, deliveryWindowHuman (+4)
deliveryRsvpRate  L50155-50161  function
deliveryRsvpTooMany  L50163-50163  function  calls: json
deliveryRsvpDead  L50164-50164  function  calls: json
deliveryRsvpCleanNote  L50165-50165  function
deliveryRsvpLoad  L50166-50179  function async  tabs: Deliveries  calls: deliveryRsvpRate, deliveryRsvpTooMany, deliveryRsvpVerify, deliveryRsvpDead, invalidateTabCache, fetchTab, isMissingTabError, deliveryRsvpExpired
deliveryRsvpClosed  L50180-50184  function
deliveryRsvpGet  L50185-50200  function async  tabs: Tenants  calls: deliveryRsvpLoad, fetchTab, deliveryRsvpClosed, json, deliveryLongDate, deliveryWindowHuman, deliveryStreet, deliveryTelemetry  tests: delivery-email-intake
deliveryRsvpPost  L50201-50258  function async  tabs: Deliveries, Properties  calls: deliveryRsvpLoad, deliveryRsvpRate, deliveryRsvpTooMany, json, deliveryRsvpClosed, isStaging, deliveryRsvpCleanNote, ensureDeliveryTab, configFromValues, sheetsRequest, normalizePhone, deliveryNoteAppend (+7)  tests: delivery-email-intake
googleJwksLoad  L50271-50294  function async  calls: deliveryAuthAlert
deliveryVerifyIdToken  L50296-50328  function async  calls: _b64urlToBytes, googleJwksLoad, fetchConfig, deliveryAuthAlert
deliveryLedgerOnce  L50330-50335  function async  calls: reportFailure
deliveryAuthAlert  L50336-50336  function  calls: deliveryLedgerOnce
deliveryCalEventBody  L50344-50351  function
deliveryCalFetch  L50352-50363  function async  calls: getCalendarAccessToken, smsMaskPhones
deliveryCalSync  L50365-50398  function async  calls: inspCalStaged, deliveryCalFetch, find, deliveryCalEventBody, deliveryLedgerOnce
deliveryEmailIntake  L50401-50842  function async  tabs: Deliveries, Intake_Queue, Work_Orders  calls: deliveryKeyList, json, configFromValues, sheetsRequest, deliverySenderDomain, deliveryParseEmail, deliveryReadTabs, normalizePhone, deliveryNormOrder, deliverySawMessage, deliveryEnsureWO, deliveryTelemetry (+31)  tests: delivery-email-intake
deliveryRowVerdict  L50849-50862  function  calls: deliveryParseItem, deliveryApplianceVerdict
deliveryRetireTel  L50863-50866  function async  calls: logTelemetry
deliveryRetireNonAppliance  L50867-50918  function async  tabs: Deliveries, Message_Queue, Work_Orders  calls: invalidateTabCache, fetchTab, isMissingTabError, json, brief, deliveryRowVerdict, deliveryRetireTel, fetchConfig, deliveryNoteAppend, deliveryCalendarObject, deliveryCalSync, updateMessageQueueRow (+2)
trashWeekKey  L50922-50929  function  tests: reads-soft-failure, trash
trashPastDeadline  L50933-50941  function  tests: reads-soft-failure, trash
buildTrashInvoiceLines  L50946-50981  function  tests: trash
trashDefaultItem  L50987-51007  function async  calls: fetchConfig, qbApi, qbDupId, setConfigKey
ensureTrashTabs  L51012-51025  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: sheetsRequest, ensureColumns
trashIsSkipped  L51029-51031  function  tests: reads-soft-failure, trash
trashMarkSkipped  L51035-51046  function async  tabs: Trash_Skips  calls: json, ensureTrashTabs, trashWeekKey, fetchTab, addRow
trashUnmarkSkipped  L51049-51056  function async  tabs: Trash_Skips  calls: json, trashWeekKey, fetchTab, updateRow
trashListProperties  L51058-51070  function async  tabs: Trash_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
trashAddProperty  L51072-51085  function async  tabs: Trash_Properties  calls: json, ensureTrashTabs, addRow
trashQbCustomers  L51088-51094  function async  calls: qbAccessToken, qbListEntities, json
trashQbItems  L51097-51107  function async  calls: qbAccessToken, qbApi, json
trashLogVisit  L51111-51157  function async  tabs: Trash_Properties, Trash_Visits  calls: json, ensureTrashTabs, fetchTab, trashWeekKey, updateRow, uploadBindDraft, addRow, logTelemetry
trashWeek  L51160-51186  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, json  tests: reads-soft-failure
trashUnbilled  L51192-51221  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, trashIsSkipped, trashPastDeadline, json  tests: reads-soft-failure
trashInvoice  L51225-51360  function async  tabs: Trash_Properties, Trash_Visits  calls: json, trashWeekKey, ensureTrashTabs, fetchTab, buildTrashInvoiceLines, qbAccessToken, qbApi, trashDefaultItem, qbFault, updateRow, getAccessToken, driveDownload (+1)
ensureInspTabs  L51399-51409  function async  calls: sheetsRequest, ensureColumns  tests: insp-reopen-block
inspCustomersList  L51413-51417  function async  tabs: Insp_Customers  calls: fetchTabSoft, json  tests: reads-soft-failure
inspCustomerAdd  L51418-51427  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, addRow, normalizePhone
inspPropertiesList  L51430-51435  function async  tabs: Insp_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
inspPropertyAdd  L51436-51446  function async  tabs: Insp_Properties  calls: json, ensureInspTabs, addRow
inspUnitsList  L51450-51455  function async  tabs: Insp_Units  calls: fetchTabSoft, json  tests: reads-soft-failure
inspUnitAdd  L51456-51464  function async  tabs: Insp_Units  calls: json, ensureInspTabs, addRow, normalizePhone
inspAvailabilityGet  L51469-51478  function async  tabs: Insp_Availability_Rules, Insp_Blackouts  calls: fetchTabSoft, json  tests: reads-soft-failure
inspAvailabilityAdd  L51479-51487  function async  tabs: Insp_Availability_Rules  calls: json, ensureInspTabs, addRow
inspBlackoutAdd  L51501-51543  function async  tabs: Insp_Blackouts  calls: json, ensureInspTabs, addRow
normAddrStrict  L51578-51580  function  tests: bulk-import-address
firstPhone  L51589-51592  function  tests: bulk-import-csv-parse, tenant-roster
inspBulkImport  L51593-51669  function async  calls: json, ensureInspTabs, sheetsRequest, normalizePhone, firstPhone  tests: bulk-import-address
hubBulkImport  L51693-51868  function async  calls: json, sheetsRequest, normalizePhone, firstPhone, normAddrStrict, tenantDatesError, rosterNormDate, col  tests: bulk-import-address
proposalRegistry  L51890-51893  function  calls: softNote  tests: read-fallbacks-failure-reports
ensureProposalTab  L51895-51902  function async  tabs: Proposal_Signatures  calls: sheetsRequest, ensureColumns
proposalSign  L51907-51930  function async  tabs: Proposal_Signatures  calls: json, proposalRegistry, ensureProposalTab, fetchTab, addRow
proposalList  L51933-51950  function async  tabs: Proposal_Signatures  calls: ensureProposalTab, fetchTab, proposalRegistry, json
proposalBook  L51955-52058  function async  tabs: Owners, Properties, Proposal_Signatures, Vendors, Work_Orders  calls: json, ensureProposalTab, fetchTab, proposalRegistry, fetchTabs, findWO, qbResolveBillTo, qbOwnerDisplayName, qbBillToNote, qbAccessToken, qbFindOrCreateCustomer, qbApi (+3)  tests: scope-book
proposalUnbook  L52064-52083  function async  tabs: Proposal_Signatures  calls: json, ensureProposalTab, fetchTab, proposalRegistry, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, updateWOFields  tests: scope-unbook
json  L52085-52087  function  tests: activity-log, admin-share-attachments-smoke, agent-permissions, ai-bench (+234)
twilioResponse  L52088-52090  function
col  L52091-52095  function  tests: append-id-race, bg-upload-server, demo-guard, demo-hub-screen (+49)
normalizePhone  L52097-52107  function  tests: appointment-shift, buildium-notice-intake, bulk-import-csv-parse, contact-dedup-finder (+21)
formatPhoneDisplay  L52112-52116  function  tests: message-queue, wo-duplicate
SMS_MSG.tenantIntakeAck  L52131-52131  method
SMS_MSG.ownerJobReceived  L52132-52132  method  calls: smsShort  tests: demo-test-send
SMS_MSG.tenantJobReceived  L52133-52133  method  tests: demo-test-send, tenant-stop-note
SMS_MSG.tenantJobAssigned  L52134-52134  method  tests: demo-test-send
SMS_MSG.tenantJobScheduled  L52135-52135  method  tests: demo-test-send, wo-en-route
SMS_MSG.tenantJobCompleted  L52136-52136  method  tests: demo-test-send, wo-status-popup
SMS_MSG.ownerJobScheduled  L52137-52137  method  tests: demo-test-send, proposal-netting-instant-fee
SMS_MSG.ownerJobComplete  L52138-52138  method  tests: demo-test-send, wo-status-popup
smsShort  L52140-52143  function  tests: demo-test-send, sms-cost-d16, wo-duplicate, wo-status-popup
woJobLabel  L52144-52152  function  tests: appointment-shift, demo-test-send, owner-summary, proposal-netting-instant-fee (+7)
vendorPortalLink  L52165-52167  function  tests: sms-cost-d16, vendor-assign-email, vendor-portal-link, vendor-task-requests (+1)
inspErr  L52197-52197  function  tests: appointment-shift, google-token-retry, insp-book-wo-optional, insp-booking (+4)
inspDurationMin  L52203-52208  function  tests: appointment-shift, fi-visit-bookings, insp-booking
inspParseHHMM  L52210-52217  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtWallToMs  L52220-52230  function  calls: inspParseHHMM, nyOffsetMinutes  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDate  L52231-52231  function  tests: appointment-shift, insp-billing, insp-booking, insp-reopen-block (+4)
inspEtMinutes  L52232-52235  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDow  L52236-52236  function  tests: appointment-shift, insp-booking
inspFmtEt  L52237-52237  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspFmtEtTime  L52238-52238  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspBlackoutsCover  L52241-52259  function  calls: inspEtDate, inspEtDow, inspEtMinutes, inspParseHHMM  tests: insp-booking
inspEstimateDriveMin  L52261-52266  function  tests: insp-booking
inspPadDriveMin  L52267-52267  function  tests: insp-booking
inspBlockExpiryMs  L52272-52284  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspComputeSlots  L52299-52366  function  calls: inspEtWallToMs, inspBlockExpiryMs, inspBlackoutsCover, inspEtDate  tests: insp-booking
inspAdjacentDrive  L52368-52380  function  tests: insp-booking
inspEventsToBusy  L52383-52397  function  calls: inspEtWallToMs  tests: appointment-shift, insp-booking
calJwtClaim  L52404-52408  function  tests: google-token-retry, str-cal-impersonate
calDelegationHelp  L52410-52413  function  tests: google-token-retry, str-cal-impersonate
calBadUserHelp  L52414-52416  function  tests: google-token-retry, str-cal-impersonate
getCalendarAccessToken  L52417-52435  function async  calls: calJwtClaim, b64url, importPrivateKey, signRS256, googleTokenPost, inspErr, calDelegationHelp, calBadUserHelp  tests: google-token-retry, str-cal-impersonate, str-cleaning, str-pending (+1)
inspCalStaged  L52436-52436  function  calls: isStaging  tests: appointment-shift, str-cal-impersonate, str-cleaning, str-pending (+1)
inspCalendarId  L52437-52437  function async  tests: str-cal-impersonate
inspClassifyCalError  L52439-52446  function  calls: inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspCalFetch  L52447-52457  function async  calls: getCalendarAccessToken, inspCalendarId, inspClassifyCalError, inspErr  tests: appointment-shift, str-cal-impersonate
inspCalListEvents  L52458-52469  function async  calls: inspCalStaged, inspCalFetch, inspErr  tests: appointment-shift, str-cal-impersonate
inspBookingEventBody  L52470-52489  function  calls: inspSizeText  tests: appointment-shift
inspGeocode  L52493-52510  function async  calls: isStaging, inspErr  tests: str-cal-impersonate
inspRouteMatrix  L52511-52523  function async  calls: inspErr  tests: str-cal-impersonate
inspDriveMap  L52526-52551  function async  calls: inspEstimateDriveMin, inspRouteMatrix, inspAlert, inspPadDriveMin
inspAlert  L52555-52567  function async  calls: logTelemetry, fetchConfig, sendFailure, sendSMS, softFail, gmailSendEmail  tests: appointment-shift, insp-booking, insp-reopen-block, quota-calm (+2)
inspIsSheetsQuotaErr  L52574-52574  function  tests: insp-booking, quota-calm
inspIsTransientFeedErr  L52576-52576  function  tests: insp-booking, quota-calm
inspGuardFailure  L52577-52595  function async  calls: inspIsSheetsQuotaErr, inspIsTransientFeedErr, inspAlert, fetchConfig, failSetConfig, logTelemetry  tests: insp-booking, quota-calm
inspGuardRecovered  L52596-52600  function async  calls: failSetConfig, logTelemetry  tests: insp-booking
inspAddDays  L52612-52612  function  tests: insp-billing, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspIcsTime  L52613-52620  function  calls: inspEtWallToMs  tests: insp-booking
inspParseIcs  L52621-52637  function  calls: inspIcsTime  tests: insp-booking
inspStrFromApi  L52638-52641  function  calls: t  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEvDay  L52642-52642  function  calls: inspEtDate  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEventDays  L52644-52650  function  calls: inspStrEvDay, inspAddDays  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCleaningKind  L52652-52658  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrStays  L52660-52669  function  calls: inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCompute  L52671-52690  function  calls: inspStrCleaningKind, inspStrEventDays, inspAddDays  tests: insp-booking
inspStrDayText  L52691-52695  function  tests: insp-booking
inspStrConfig  L52696-52708  function  calls: isStaging, parseJsonCell  tests: insp-booking, json-cells-safe-failure-reports, str-cal-impersonate, str-cleaning (+2)
inspStrMask  L52709-52709  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
