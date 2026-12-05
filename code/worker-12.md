# worker-12 - worker.js lines 45640-49063
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

deliveryReadTabs  L45640-45646  function async  tabs: Deliveries, Properties, Tenants, Units  calls: invalidateTabCache, fetchTab, isMissingTabError, fetchTabs
deliveryTelemetry  L45648-45651  function async  calls: logTelemetry
deliveryEnsureWO  L45655-45685  function async  tabs: Deliveries, Work_Orders  calls: createWorkOrder, ensureColumns, updateWOFields, invalidateTabCache, fetchTab, updateRowVerified
deliveryRsvpToken  L45692-45695  function async  calls: _hmac
deliveryRsvpLink  L45696-45696  function
deliveryShortCode  L45702-45705  function async  calls: _hmac
deliveryLinkBase  L45707-45710  function
deliveryShortLink  L45711-45711  function async  calls: deliveryLinkBase, deliveryShortCode
deliveryShortVerify  L45712-45717  function async  calls: _hmac, deliveryCtEq
deliveryShortRedirect  L45719-45731  function async  calls: deliveryRsvpRate, deliveryShortVerify, go, deliveryRsvpToken, deliveryTelemetry
deliveryCtEq  L45732-45732  function  tests: delivery-email-intake
deliveryRsvpVerify  L45734-45739  function async  calls: _hmac, deliveryCtEq
deliveryRsvpExpired  L45741-45746  function  calls: deliveryAddDays
deliveryNoticeMode  L45749-45754  function
deliveryTenantNotice  L45760-45830  function async  tabs: Message_Queue, Owners  calls: deliveryNoticeMode, normalizePhone, fetchTab, isMissingTabError, deliveryShortLink, deliveryNoticeHoldUntil, updateMessageQueueRow, deliveryStreet, deliveryPlainSms, renderTemplate, deliveryShortDate, deliveryWindowHuman (+4)
deliveryRsvpRate  L45835-45841  function
deliveryRsvpTooMany  L45843-45843  function  calls: json
deliveryRsvpDead  L45844-45844  function  calls: json
deliveryRsvpCleanNote  L45845-45845  function
deliveryRsvpLoad  L45846-45859  function async  tabs: Deliveries  calls: deliveryRsvpRate, deliveryRsvpTooMany, deliveryRsvpVerify, deliveryRsvpDead, invalidateTabCache, fetchTab, isMissingTabError, deliveryRsvpExpired
deliveryRsvpClosed  L45860-45864  function
deliveryRsvpGet  L45865-45880  function async  tabs: Tenants  calls: deliveryRsvpLoad, fetchTab, deliveryRsvpClosed, json, deliveryLongDate, deliveryWindowHuman, deliveryStreet, deliveryTelemetry  tests: delivery-email-intake
deliveryRsvpPost  L45881-45938  function async  tabs: Deliveries, Properties  calls: deliveryRsvpLoad, deliveryRsvpRate, deliveryRsvpTooMany, json, deliveryRsvpClosed, isStaging, deliveryRsvpCleanNote, ensureDeliveryTab, configFromValues, sheetsRequest, normalizePhone, deliveryNoteAppend (+7)  tests: delivery-email-intake
googleJwksLoad  L45951-45974  function async  calls: deliveryAuthAlert
deliveryVerifyIdToken  L45976-46008  function async  calls: _b64urlToBytes, googleJwksLoad, fetchConfig, deliveryAuthAlert
deliveryLedgerOnce  L46010-46015  function async  calls: reportFailure
deliveryAuthAlert  L46016-46016  function  calls: deliveryLedgerOnce
deliveryCalEventBody  L46024-46031  function
deliveryCalFetch  L46032-46043  function async  calls: getCalendarAccessToken, smsMaskPhones
deliveryCalSync  L46045-46078  function async  calls: inspCalStaged, deliveryCalFetch, find, deliveryCalEventBody, deliveryLedgerOnce
deliveryEmailIntake  L46081-46445  function async  tabs: Deliveries, Intake_Queue, Work_Orders  calls: deliveryKeyList, json, configFromValues, sheetsRequest, deliverySenderDomain, deliveryParseEmail, deliveryReadTabs, normalizePhone, deliveryNormOrder, deliverySawMessage, deliveryEnsureWO, deliveryTelemetry (+24)  tests: delivery-email-intake
trashWeekKey  L46450-46457  function  tests: reads-soft-failure, trash
trashPastDeadline  L46461-46469  function  tests: reads-soft-failure, trash
buildTrashInvoiceLines  L46474-46509  function  tests: trash
trashDefaultItem  L46515-46535  function async  calls: fetchConfig, qbApi, qbDupId, setConfigKey
ensureTrashTabs  L46540-46553  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: sheetsRequest, ensureColumns
trashIsSkipped  L46557-46559  function  tests: reads-soft-failure, trash
trashMarkSkipped  L46563-46574  function async  tabs: Trash_Skips  calls: json, ensureTrashTabs, trashWeekKey, fetchTab, addRow
trashUnmarkSkipped  L46577-46584  function async  tabs: Trash_Skips  calls: json, trashWeekKey, fetchTab, updateRow
trashListProperties  L46586-46598  function async  tabs: Trash_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
trashAddProperty  L46600-46613  function async  tabs: Trash_Properties  calls: json, ensureTrashTabs, addRow
trashQbCustomers  L46616-46622  function async  calls: qbAccessToken, qbListEntities, json
trashQbItems  L46625-46635  function async  calls: qbAccessToken, qbApi, json
trashLogVisit  L46639-46685  function async  tabs: Trash_Properties, Trash_Visits  calls: json, ensureTrashTabs, fetchTab, trashWeekKey, updateRow, uploadBindDraft, addRow, logTelemetry
trashWeek  L46688-46714  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, json  tests: reads-soft-failure
trashUnbilled  L46720-46749  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, trashIsSkipped, trashPastDeadline, json  tests: reads-soft-failure
trashInvoice  L46753-46888  function async  tabs: Trash_Properties, Trash_Visits  calls: json, trashWeekKey, ensureTrashTabs, fetchTab, buildTrashInvoiceLines, qbAccessToken, qbApi, trashDefaultItem, qbFault, updateRow, getAccessToken, driveDownload (+1)
ensureInspTabs  L46927-46937  function async  calls: sheetsRequest, ensureColumns  tests: insp-reopen-block
inspCustomersList  L46941-46945  function async  tabs: Insp_Customers  calls: fetchTabSoft, json  tests: reads-soft-failure
inspCustomerAdd  L46946-46955  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, addRow, normalizePhone
inspPropertiesList  L46958-46963  function async  tabs: Insp_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
inspPropertyAdd  L46964-46974  function async  tabs: Insp_Properties  calls: json, ensureInspTabs, addRow
inspUnitsList  L46978-46983  function async  tabs: Insp_Units  calls: fetchTabSoft, json  tests: reads-soft-failure
inspUnitAdd  L46984-46992  function async  tabs: Insp_Units  calls: json, ensureInspTabs, addRow, normalizePhone
inspAvailabilityGet  L46997-47006  function async  tabs: Insp_Availability_Rules, Insp_Blackouts  calls: fetchTabSoft, json  tests: reads-soft-failure
inspAvailabilityAdd  L47007-47015  function async  tabs: Insp_Availability_Rules  calls: json, ensureInspTabs, addRow
inspBlackoutAdd  L47029-47071  function async  tabs: Insp_Blackouts  calls: json, ensureInspTabs, addRow
normAddrStrict  L47106-47108  function  tests: bulk-import-address
firstPhone  L47117-47120  function  tests: bulk-import-csv-parse, tenant-roster
inspBulkImport  L47121-47197  function async  calls: json, ensureInspTabs, sheetsRequest, normalizePhone, firstPhone  tests: bulk-import-address
hubBulkImport  L47221-47396  function async  calls: json, sheetsRequest, normalizePhone, firstPhone, normAddrStrict, tenantDatesError, rosterNormDate, col  tests: bulk-import-address
proposalRegistry  L47418-47421  function  calls: softNote  tests: read-fallbacks-failure-reports
ensureProposalTab  L47423-47430  function async  tabs: Proposal_Signatures  calls: sheetsRequest, ensureColumns
proposalSign  L47435-47458  function async  tabs: Proposal_Signatures  calls: json, proposalRegistry, ensureProposalTab, fetchTab, addRow
proposalList  L47461-47478  function async  tabs: Proposal_Signatures  calls: ensureProposalTab, fetchTab, proposalRegistry, json
proposalBook  L47483-47586  function async  tabs: Owners, Properties, Proposal_Signatures, Vendors, Work_Orders  calls: json, ensureProposalTab, fetchTab, proposalRegistry, fetchTabs, findWO, qbResolveBillTo, qbOwnerDisplayName, qbBillToNote, qbAccessToken, qbFindOrCreateCustomer, qbApi (+3)  tests: scope-book
proposalUnbook  L47592-47611  function async  tabs: Proposal_Signatures  calls: json, ensureProposalTab, fetchTab, proposalRegistry, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, updateWOFields  tests: scope-unbook
json  L47613-47615  function  tests: activity-log, admin-share-attachments-smoke, ai-bench, ai-house-facts (+186)
twilioResponse  L47616-47618  function
col  L47619-47623  function  tests: append-id-race, bg-upload-server, demo-guard, demo-hub-screen (+39)
normalizePhone  L47625-47635  function  tests: appointment-shift, buildium-notice-intake, bulk-import-csv-parse, demo-guard (+16)
formatPhoneDisplay  L47640-47644  function  tests: message-queue, wo-duplicate
SMS_MSG.tenantIntakeAck  L47659-47659  method
SMS_MSG.ownerJobReceived  L47660-47660  method  calls: smsShort  tests: demo-test-send
SMS_MSG.tenantJobReceived  L47661-47661  method  tests: demo-test-send, tenant-stop-note
SMS_MSG.tenantJobAssigned  L47662-47662  method  tests: demo-test-send
SMS_MSG.tenantJobScheduled  L47663-47663  method  tests: demo-test-send, wo-en-route
SMS_MSG.tenantJobCompleted  L47664-47664  method  tests: demo-test-send, wo-status-popup
SMS_MSG.ownerJobScheduled  L47665-47665  method  tests: demo-test-send, proposal-netting-instant-fee
SMS_MSG.ownerJobComplete  L47666-47666  method  tests: demo-test-send, wo-status-popup
smsShort  L47668-47671  function  tests: demo-test-send, sms-cost-d16, wo-duplicate, wo-status-popup
woJobLabel  L47672-47680  function  tests: appointment-shift, demo-test-send, owner-summary, proposal-netting-instant-fee (+7)
vendorPortalLink  L47693-47695  function  tests: sms-cost-d16, vendor-assign-email, vendor-portal-link, vendor-task-requests (+1)
inspErr  L47725-47725  function  tests: appointment-shift, insp-book-wo-optional, insp-booking, str-cal-impersonate (+3)
inspDurationMin  L47731-47736  function  tests: appointment-shift, fi-visit-bookings, insp-booking
inspParseHHMM  L47738-47745  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtWallToMs  L47748-47758  function  calls: inspParseHHMM, nyOffsetMinutes  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDate  L47759-47759  function  tests: appointment-shift, insp-billing, insp-booking, insp-reopen-block (+4)
inspEtMinutes  L47760-47763  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDow  L47764-47764  function  tests: appointment-shift, insp-booking
inspFmtEt  L47765-47765  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspFmtEtTime  L47766-47766  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspBlackoutsCover  L47769-47787  function  calls: inspEtDate, inspEtDow, inspEtMinutes, inspParseHHMM  tests: insp-booking
inspEstimateDriveMin  L47789-47794  function  tests: insp-booking
inspPadDriveMin  L47795-47795  function  tests: insp-booking
inspBlockExpiryMs  L47800-47812  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspComputeSlots  L47827-47894  function  calls: inspEtWallToMs, inspBlockExpiryMs, inspBlackoutsCover, inspEtDate  tests: insp-booking
inspAdjacentDrive  L47896-47908  function  tests: insp-booking
inspEventsToBusy  L47911-47925  function  calls: inspEtWallToMs  tests: appointment-shift, insp-booking
calJwtClaim  L47932-47936  function  tests: str-cal-impersonate
calDelegationHelp  L47938-47941  function  tests: str-cal-impersonate
calBadUserHelp  L47942-47944  function  tests: str-cal-impersonate
getCalendarAccessToken  L47945-47962  function async  calls: calJwtClaim, b64url, importPrivateKey, signRS256, inspErr, calDelegationHelp, calBadUserHelp  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspCalStaged  L47963-47963  function  calls: isStaging  tests: appointment-shift, str-cal-impersonate, str-cleaning, str-pending (+1)
inspCalendarId  L47964-47964  function async  tests: str-cal-impersonate
inspClassifyCalError  L47966-47973  function  calls: inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspCalFetch  L47974-47984  function async  calls: getCalendarAccessToken, inspCalendarId, inspClassifyCalError, inspErr  tests: appointment-shift, str-cal-impersonate
inspCalListEvents  L47985-47996  function async  calls: inspCalStaged, inspCalFetch, inspErr  tests: appointment-shift, str-cal-impersonate
inspBookingEventBody  L47997-48016  function  calls: inspSizeText  tests: appointment-shift
inspGeocode  L48020-48037  function async  calls: isStaging, inspErr  tests: str-cal-impersonate
inspRouteMatrix  L48038-48050  function async  calls: inspErr  tests: str-cal-impersonate
inspDriveMap  L48053-48078  function async  calls: inspEstimateDriveMin, inspRouteMatrix, inspAlert, inspPadDriveMin
inspAlert  L48082-48094  function async  calls: logTelemetry, fetchConfig, sendFailure, sendSMS, softFail, gmailSendEmail  tests: appointment-shift, insp-booking, insp-reopen-block, quota-calm (+2)
inspIsSheetsQuotaErr  L48101-48101  function  tests: insp-booking, quota-calm
inspIsTransientFeedErr  L48103-48103  function  tests: insp-booking, quota-calm
inspGuardFailure  L48104-48122  function async  calls: inspIsSheetsQuotaErr, inspIsTransientFeedErr, inspAlert, fetchConfig, failSetConfig, logTelemetry  tests: insp-booking, quota-calm
inspGuardRecovered  L48123-48127  function async  calls: failSetConfig, logTelemetry  tests: insp-booking
inspAddDays  L48139-48139  function  tests: insp-billing, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspIcsTime  L48140-48147  function  calls: inspEtWallToMs  tests: insp-booking
inspParseIcs  L48148-48164  function  calls: inspIcsTime  tests: insp-booking
inspStrFromApi  L48165-48168  function  calls: t  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEvDay  L48169-48169  function  calls: inspEtDate  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEventDays  L48171-48177  function  calls: inspStrEvDay, inspAddDays  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCleaningKind  L48179-48185  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrStays  L48187-48196  function  calls: inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCompute  L48198-48217  function  calls: inspStrCleaningKind, inspStrEventDays, inspAddDays  tests: insp-booking
inspStrDayText  L48218-48222  function  tests: insp-booking
inspStrConfig  L48223-48235  function  calls: isStaging, parseJsonCell  tests: insp-booking, json-cells-safe-failure-reports, str-cal-impersonate, str-cleaning (+2)
inspStrMask  L48236-48236  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrReadIcs  L48244-48262  function async  calls: inspErr, inspStrMask, inspParseIcs, inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrReadGoogle  L48263-48278  function async  calls: inspCalStaged, getCalendarAccessToken, inspEtWallToMs, inspAddDays, inspClassifyCalError, inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspStrStatus  L48281-48302  function async  calls: inspStrConfig, inspEtDate, inspAddDays, inspStrReadIcs, inspStrReadGoogle, inspStrStays, inspStrCompute  tests: insp-reopen-block
inspStrClosedOrThrow  L48303-48306  function async  calls: inspStrStatus, inspGuardFailure, inspErr  tests: insp-booking
inspStrDayInfo  L48307-48310  function  calls: inspStrDayText
inspStrBookingConflict  L48312-48317  function async  calls: inspStrStatus, inspEtDate, inspStrDayInfo  tests: appointment-shift, insp-booking
inspStrGuardStatusRoute  L48318-48328  function async  calls: fetchConfig, inspStrConfig, json, inspStrStatus, inspStrDayInfo, inspStrDayText, inspHandleErr
inspUplMask  L48333-48348  function  tests: insp-booking
inspUplBasic  L48350-48350  function  calls: _utf8B64url  tests: insp-booking
inspUplShape  L48351-48359  function  tests: insp-booking
inspUplProbe  L48360-48403  function async  calls: json, inspUplBasic, inspUplMask, inspUplShape  tests: insp-booking
inspStrGuardConfigSave  L48404-48430  function async  calls: json, inspStrMask, fetchConfig, setConfigKey, inspStrGuardStatusRoute, inspHandleErr
inspSendBrettText  L48432-48441  function async  calls: sendSMS, gmailSendEmail, esc
inspStrGuardTick  L48444-48494  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: fetchConfig, inspStrConfig, inspStrStatus, inspGuardFailure, inspEtDate, inspDefaultBookByHours, fetchTabs, isMissingTabError, inspGuardRecovered, inspFmtEt, inspStrDayText, inspStrDayInfo (+8)  tests: insp-booking, scheduler
strErr  L48529-48529  function
strErrText  L48530-48530  function  tests: needs-attention-oct22, str-cal-impersonate
strBool  L48531-48531  function
strInt  L48532-48532  function
strCalAs  L48538-48542  function  tests: str-cal-impersonate
strSettings  L48544-48564  function  calls: strCalAs, strBool, strInt  tests: str-cal-impersonate, str-cleaning
strDaysBetween  L48567-48567  function  tests: str-cleaning, str-pending
strNextDate  L48570-48570  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strFmtDate  L48571-48574  function  tests: str-cleaning
strInSendWindow  L48575-48575  function  calls: inspEtMinutes  tests: str-cleaning, str-pending, str-swap-bulk
strBrettSmsOk  L48577-48577  function  calls: inspEtMinutes  tests: str-cleaning
strReplyWindow  L48580-48584  function  tests: str-cleaning
strReplyDeadlineMs  L48585-48592  function  calls: inspEtDate, strDaysBetween, strReplyWindow, inspAddDays, inspEtWallToMs  tests: str-cleaning
strWindowText  L48593-48593  function  calls: strReplyWindow
strPreLookback  L48600-48600  function  tests: str-cleaning
strIsHeld  L48602-48602  function  tests: str-cleaning
strWhyGone  L48604-48612  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strHoldCancel  L48614-48621  function async  calls: strFirst, strWhyGone, strSetTurnover, strLog, strRaiseAlert, strFmtDate
strClearHold  L48623-48626  function async  tabs: STR_Alerts  calls: strSetRow
strRestoreCancelled  L48628-48641  function async  calls: strFirst, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask, strRaiseAlert, strFmtDate
strCancelTurnover  L48643-48651  function async  calls: strSetOffer, strSetTurnover, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask
strAdminCancelDecision  L48653-48669  function async  calls: strHandlerCtx, json, strIsHeld, strSetTurnover, strLog, strCancelTurnover, strClearHold, strHandleErr  tests: str-cleaning
strAdminMoveDate  L48677-48709  function async  tabs: STR_Turnovers  calls: strHandlerCtx, inspEtDate, json, strIsHeld, strFmtDate, strFirst, strSetTurnover, invalidateTabCache, fetchTab, strErr, strLog, strHandleErr  tests: str-cleaning
strBuildTasks  L48710-48736  function  calls: inspAddDays, strPreLookback, strDaysBetween  tests: str-cleaning
strExternalCover  L48739-48748  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-cleaning
strNextCleaner  L48751-48770  function  tests: str-cleaning, str-swap-bulk
strDesiredCalendar  L48773-48785  function  calls: strNextDate, strDaysBetween  tests: str-cleaning
strPlanCalendar  L48787-48799  function  tests: str-cleaning
strCalBody  L48800-48805  function  calls: inspEtWallToMs, inspAddDays  tests: str-cleaning
strBackupPicture  L48808-48816  function  tests: str-cleaning
strBackupLine  L48817-48823  function  tests: str-cleaning
strIcsFold  L48826-48826  function
strIcs  L48828-48840  function  calls: inspAddDays, inspIcsEsc  tests: str-cleaning
strNextLine  L48863-48866  function  calls: strNextDate
strTodayLines  L48867-48875  function  calls: strNextDate
strEnsureTabs  L48879-48892  function async  tabs: Vendors  calls: sheetsRequest, fetchTabs, ensureColumns  tests: needs-attention-oct22, str-pending, str-swap-bulk
strAddRows  L48895-48911  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, guardAppendedIds, strErrText, fetchTab
strAddRow  L48912-48912  function async  calls: strAddRows
strSetRow  L48913-48922  function async  calls: updateRow, strErr, strErrText, invalidateTabCache, fetchTab
strLog  L48923-48927  function async  tabs: STR_Log  calls: strAddRow, strErrText
strSystemAlert  L48930-48951  function async  calls: sheetsQuotaBusyText, sheetsQuotaBusyError, logTelemetry, fetchConfig, strSendBrett, softFail  tests: needs-attention-oct22, quota-calm, str-cleaning
strSendBrett  L48953-48964  function async  calls: sendSMS, gmailSendEmail, esc  tests: needs-attention-oct22, quota-calm
strCleanerView  L48967-48972  function
strLoad  L48973-48982  function async  tabs: STR_Alerts, STR_Availability, STR_Changes, STR_Cleaner_Pool, STR_Cleaners, STR_Offers, STR_Outbox, STR_Turnovers, Vendors  calls: invalidateTabCache, fetchTabs, strCleanerView, strIsPendRow
strRowToTask  L48983-48983  function
strCalClassify  L48987-48996  function  calls: inspErr, inspClassifyCalError  tests: str-cal-impersonate
strCalFetch  L48997-49007  function async  calls: inspErr, getCalendarAccessToken, strCalClassify  tests: str-cal-impersonate
strReadCleaningCal  L49008-49020  function async  calls: inspCalStaged, inspEtWallToMs, inspAddDays, strCalFetch, inspStrFromApi, inspErr  tests: str-cal-impersonate
strReadFeed  L49022-49039  function async  calls: inspStrConfig, strErr, inspEtDate, inspAddDays, strPreLookback, inspStrReadIcs, inspStrReadGoogle, strReadCleaningCal, inspStrStays
strTriedLine  L49042-49046  function
strRaiseAlert  L49048-49063  function async  tabs: STR_Alerts  calls: strSetRow, strAddRow
