# worker-12 - worker.js lines 45644-49067
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

deliveryReadTabs  L45644-45650  function async  tabs: Deliveries, Properties, Tenants, Units  calls: invalidateTabCache, fetchTab, isMissingTabError, fetchTabs
deliveryTelemetry  L45652-45655  function async  calls: logTelemetry
deliveryEnsureWO  L45659-45689  function async  tabs: Deliveries, Work_Orders  calls: createWorkOrder, ensureColumns, updateWOFields, invalidateTabCache, fetchTab, updateRowVerified
deliveryRsvpToken  L45696-45699  function async  calls: _hmac
deliveryRsvpLink  L45700-45700  function
deliveryShortCode  L45706-45709  function async  calls: _hmac
deliveryLinkBase  L45711-45714  function
deliveryShortLink  L45715-45715  function async  calls: deliveryLinkBase, deliveryShortCode
deliveryShortVerify  L45716-45721  function async  calls: _hmac, deliveryCtEq
deliveryShortRedirect  L45723-45735  function async  calls: deliveryRsvpRate, deliveryShortVerify, go, deliveryRsvpToken, deliveryTelemetry
deliveryCtEq  L45736-45736  function  tests: delivery-email-intake
deliveryRsvpVerify  L45738-45743  function async  calls: _hmac, deliveryCtEq
deliveryRsvpExpired  L45745-45750  function  calls: deliveryAddDays
deliveryNoticeMode  L45753-45758  function
deliveryTenantNotice  L45764-45834  function async  tabs: Message_Queue, Owners  calls: deliveryNoticeMode, normalizePhone, fetchTab, isMissingTabError, deliveryShortLink, deliveryNoticeHoldUntil, updateMessageQueueRow, deliveryStreet, deliveryPlainSms, renderTemplate, deliveryShortDate, deliveryWindowHuman (+4)
deliveryRsvpRate  L45839-45845  function
deliveryRsvpTooMany  L45847-45847  function  calls: json
deliveryRsvpDead  L45848-45848  function  calls: json
deliveryRsvpCleanNote  L45849-45849  function
deliveryRsvpLoad  L45850-45863  function async  tabs: Deliveries  calls: deliveryRsvpRate, deliveryRsvpTooMany, deliveryRsvpVerify, deliveryRsvpDead, invalidateTabCache, fetchTab, isMissingTabError, deliveryRsvpExpired
deliveryRsvpClosed  L45864-45868  function
deliveryRsvpGet  L45869-45884  function async  tabs: Tenants  calls: deliveryRsvpLoad, fetchTab, deliveryRsvpClosed, json, deliveryLongDate, deliveryWindowHuman, deliveryStreet, deliveryTelemetry  tests: delivery-email-intake
deliveryRsvpPost  L45885-45942  function async  tabs: Deliveries, Properties  calls: deliveryRsvpLoad, deliveryRsvpRate, deliveryRsvpTooMany, json, deliveryRsvpClosed, isStaging, deliveryRsvpCleanNote, ensureDeliveryTab, configFromValues, sheetsRequest, normalizePhone, deliveryNoteAppend (+7)  tests: delivery-email-intake
googleJwksLoad  L45955-45978  function async  calls: deliveryAuthAlert
deliveryVerifyIdToken  L45980-46012  function async  calls: _b64urlToBytes, googleJwksLoad, fetchConfig, deliveryAuthAlert
deliveryLedgerOnce  L46014-46019  function async  calls: reportFailure
deliveryAuthAlert  L46020-46020  function  calls: deliveryLedgerOnce
deliveryCalEventBody  L46028-46035  function
deliveryCalFetch  L46036-46047  function async  calls: getCalendarAccessToken, smsMaskPhones
deliveryCalSync  L46049-46082  function async  calls: inspCalStaged, deliveryCalFetch, find, deliveryCalEventBody, deliveryLedgerOnce
deliveryEmailIntake  L46085-46449  function async  tabs: Deliveries, Intake_Queue, Work_Orders  calls: deliveryKeyList, json, configFromValues, sheetsRequest, deliverySenderDomain, deliveryParseEmail, deliveryReadTabs, normalizePhone, deliveryNormOrder, deliverySawMessage, deliveryEnsureWO, deliveryTelemetry (+24)  tests: delivery-email-intake
trashWeekKey  L46454-46461  function  tests: reads-soft-failure, trash
trashPastDeadline  L46465-46473  function  tests: reads-soft-failure, trash
buildTrashInvoiceLines  L46478-46513  function  tests: trash
trashDefaultItem  L46519-46539  function async  calls: fetchConfig, qbApi, qbDupId, setConfigKey
ensureTrashTabs  L46544-46557  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: sheetsRequest, ensureColumns
trashIsSkipped  L46561-46563  function  tests: reads-soft-failure, trash
trashMarkSkipped  L46567-46578  function async  tabs: Trash_Skips  calls: json, ensureTrashTabs, trashWeekKey, fetchTab, addRow
trashUnmarkSkipped  L46581-46588  function async  tabs: Trash_Skips  calls: json, trashWeekKey, fetchTab, updateRow
trashListProperties  L46590-46602  function async  tabs: Trash_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
trashAddProperty  L46604-46617  function async  tabs: Trash_Properties  calls: json, ensureTrashTabs, addRow
trashQbCustomers  L46620-46626  function async  calls: qbAccessToken, qbListEntities, json
trashQbItems  L46629-46639  function async  calls: qbAccessToken, qbApi, json
trashLogVisit  L46643-46689  function async  tabs: Trash_Properties, Trash_Visits  calls: json, ensureTrashTabs, fetchTab, trashWeekKey, updateRow, uploadBindDraft, addRow, logTelemetry
trashWeek  L46692-46718  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, json  tests: reads-soft-failure
trashUnbilled  L46724-46753  function async  tabs: Trash_Properties, Trash_Skips, Trash_Visits  calls: trashWeekKey, fetchTabSoft, trashIsSkipped, trashPastDeadline, json  tests: reads-soft-failure
trashInvoice  L46757-46892  function async  tabs: Trash_Properties, Trash_Visits  calls: json, trashWeekKey, ensureTrashTabs, fetchTab, buildTrashInvoiceLines, qbAccessToken, qbApi, trashDefaultItem, qbFault, updateRow, getAccessToken, driveDownload (+1)
ensureInspTabs  L46931-46941  function async  calls: sheetsRequest, ensureColumns  tests: insp-reopen-block
inspCustomersList  L46945-46949  function async  tabs: Insp_Customers  calls: fetchTabSoft, json  tests: reads-soft-failure
inspCustomerAdd  L46950-46959  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, addRow, normalizePhone
inspPropertiesList  L46962-46967  function async  tabs: Insp_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
inspPropertyAdd  L46968-46978  function async  tabs: Insp_Properties  calls: json, ensureInspTabs, addRow
inspUnitsList  L46982-46987  function async  tabs: Insp_Units  calls: fetchTabSoft, json  tests: reads-soft-failure
inspUnitAdd  L46988-46996  function async  tabs: Insp_Units  calls: json, ensureInspTabs, addRow, normalizePhone
inspAvailabilityGet  L47001-47010  function async  tabs: Insp_Availability_Rules, Insp_Blackouts  calls: fetchTabSoft, json  tests: reads-soft-failure
inspAvailabilityAdd  L47011-47019  function async  tabs: Insp_Availability_Rules  calls: json, ensureInspTabs, addRow
inspBlackoutAdd  L47033-47075  function async  tabs: Insp_Blackouts  calls: json, ensureInspTabs, addRow
normAddrStrict  L47110-47112  function  tests: bulk-import-address
firstPhone  L47121-47124  function  tests: bulk-import-csv-parse, tenant-roster
inspBulkImport  L47125-47201  function async  calls: json, ensureInspTabs, sheetsRequest, normalizePhone, firstPhone  tests: bulk-import-address
hubBulkImport  L47225-47400  function async  calls: json, sheetsRequest, normalizePhone, firstPhone, normAddrStrict, tenantDatesError, rosterNormDate, col  tests: bulk-import-address
proposalRegistry  L47422-47425  function  calls: softNote  tests: read-fallbacks-failure-reports
ensureProposalTab  L47427-47434  function async  tabs: Proposal_Signatures  calls: sheetsRequest, ensureColumns
proposalSign  L47439-47462  function async  tabs: Proposal_Signatures  calls: json, proposalRegistry, ensureProposalTab, fetchTab, addRow
proposalList  L47465-47482  function async  tabs: Proposal_Signatures  calls: ensureProposalTab, fetchTab, proposalRegistry, json
proposalBook  L47487-47590  function async  tabs: Owners, Properties, Proposal_Signatures, Vendors, Work_Orders  calls: json, ensureProposalTab, fetchTab, proposalRegistry, fetchTabs, findWO, qbResolveBillTo, qbOwnerDisplayName, qbBillToNote, qbAccessToken, qbFindOrCreateCustomer, qbApi (+3)  tests: scope-book
proposalUnbook  L47596-47615  function async  tabs: Proposal_Signatures  calls: json, ensureProposalTab, fetchTab, proposalRegistry, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, updateWOFields  tests: scope-unbook
json  L47617-47619  function  tests: activity-log, admin-share-attachments-smoke, ai-bench, ai-house-facts (+187)
twilioResponse  L47620-47622  function
col  L47623-47627  function  tests: append-id-race, bg-upload-server, demo-guard, demo-hub-screen (+39)
normalizePhone  L47629-47639  function  tests: appointment-shift, buildium-notice-intake, bulk-import-csv-parse, demo-guard (+16)
formatPhoneDisplay  L47644-47648  function  tests: message-queue, wo-duplicate
SMS_MSG.tenantIntakeAck  L47663-47663  method
SMS_MSG.ownerJobReceived  L47664-47664  method  calls: smsShort  tests: demo-test-send
SMS_MSG.tenantJobReceived  L47665-47665  method  tests: demo-test-send, tenant-stop-note
SMS_MSG.tenantJobAssigned  L47666-47666  method  tests: demo-test-send
SMS_MSG.tenantJobScheduled  L47667-47667  method  tests: demo-test-send, wo-en-route
SMS_MSG.tenantJobCompleted  L47668-47668  method  tests: demo-test-send, wo-status-popup
SMS_MSG.ownerJobScheduled  L47669-47669  method  tests: demo-test-send, proposal-netting-instant-fee
SMS_MSG.ownerJobComplete  L47670-47670  method  tests: demo-test-send, wo-status-popup
smsShort  L47672-47675  function  tests: demo-test-send, sms-cost-d16, wo-duplicate, wo-status-popup
woJobLabel  L47676-47684  function  tests: appointment-shift, demo-test-send, owner-summary, proposal-netting-instant-fee (+7)
vendorPortalLink  L47697-47699  function  tests: sms-cost-d16, vendor-assign-email, vendor-portal-link, vendor-task-requests (+1)
inspErr  L47729-47729  function  tests: appointment-shift, insp-book-wo-optional, insp-booking, str-cal-impersonate (+3)
inspDurationMin  L47735-47740  function  tests: appointment-shift, fi-visit-bookings, insp-booking
inspParseHHMM  L47742-47749  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtWallToMs  L47752-47762  function  calls: inspParseHHMM, nyOffsetMinutes  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDate  L47763-47763  function  tests: appointment-shift, insp-billing, insp-booking, insp-reopen-block (+4)
inspEtMinutes  L47764-47767  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDow  L47768-47768  function  tests: appointment-shift, insp-booking
inspFmtEt  L47769-47769  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspFmtEtTime  L47770-47770  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspBlackoutsCover  L47773-47791  function  calls: inspEtDate, inspEtDow, inspEtMinutes, inspParseHHMM  tests: insp-booking
inspEstimateDriveMin  L47793-47798  function  tests: insp-booking
inspPadDriveMin  L47799-47799  function  tests: insp-booking
inspBlockExpiryMs  L47804-47816  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspComputeSlots  L47831-47898  function  calls: inspEtWallToMs, inspBlockExpiryMs, inspBlackoutsCover, inspEtDate  tests: insp-booking
inspAdjacentDrive  L47900-47912  function  tests: insp-booking
inspEventsToBusy  L47915-47929  function  calls: inspEtWallToMs  tests: appointment-shift, insp-booking
calJwtClaim  L47936-47940  function  tests: str-cal-impersonate
calDelegationHelp  L47942-47945  function  tests: str-cal-impersonate
calBadUserHelp  L47946-47948  function  tests: str-cal-impersonate
getCalendarAccessToken  L47949-47966  function async  calls: calJwtClaim, b64url, importPrivateKey, signRS256, inspErr, calDelegationHelp, calBadUserHelp  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspCalStaged  L47967-47967  function  calls: isStaging  tests: appointment-shift, str-cal-impersonate, str-cleaning, str-pending (+1)
inspCalendarId  L47968-47968  function async  tests: str-cal-impersonate
inspClassifyCalError  L47970-47977  function  calls: inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspCalFetch  L47978-47988  function async  calls: getCalendarAccessToken, inspCalendarId, inspClassifyCalError, inspErr  tests: appointment-shift, str-cal-impersonate
inspCalListEvents  L47989-48000  function async  calls: inspCalStaged, inspCalFetch, inspErr  tests: appointment-shift, str-cal-impersonate
inspBookingEventBody  L48001-48020  function  calls: inspSizeText  tests: appointment-shift
inspGeocode  L48024-48041  function async  calls: isStaging, inspErr  tests: str-cal-impersonate
inspRouteMatrix  L48042-48054  function async  calls: inspErr  tests: str-cal-impersonate
inspDriveMap  L48057-48082  function async  calls: inspEstimateDriveMin, inspRouteMatrix, inspAlert, inspPadDriveMin
inspAlert  L48086-48098  function async  calls: logTelemetry, fetchConfig, sendFailure, sendSMS, softFail, gmailSendEmail  tests: appointment-shift, insp-booking, insp-reopen-block, quota-calm (+2)
inspIsSheetsQuotaErr  L48105-48105  function  tests: insp-booking, quota-calm
inspIsTransientFeedErr  L48107-48107  function  tests: insp-booking, quota-calm
inspGuardFailure  L48108-48126  function async  calls: inspIsSheetsQuotaErr, inspIsTransientFeedErr, inspAlert, fetchConfig, failSetConfig, logTelemetry  tests: insp-booking, quota-calm
inspGuardRecovered  L48127-48131  function async  calls: failSetConfig, logTelemetry  tests: insp-booking
inspAddDays  L48143-48143  function  tests: insp-billing, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspIcsTime  L48144-48151  function  calls: inspEtWallToMs  tests: insp-booking
inspParseIcs  L48152-48168  function  calls: inspIcsTime  tests: insp-booking
inspStrFromApi  L48169-48172  function  calls: t  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEvDay  L48173-48173  function  calls: inspEtDate  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEventDays  L48175-48181  function  calls: inspStrEvDay, inspAddDays  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCleaningKind  L48183-48189  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrStays  L48191-48200  function  calls: inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCompute  L48202-48221  function  calls: inspStrCleaningKind, inspStrEventDays, inspAddDays  tests: insp-booking
inspStrDayText  L48222-48226  function  tests: insp-booking
inspStrConfig  L48227-48239  function  calls: isStaging, parseJsonCell  tests: insp-booking, json-cells-safe-failure-reports, str-cal-impersonate, str-cleaning (+2)
inspStrMask  L48240-48240  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrReadIcs  L48248-48266  function async  calls: inspErr, inspStrMask, inspParseIcs, inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrReadGoogle  L48267-48282  function async  calls: inspCalStaged, getCalendarAccessToken, inspEtWallToMs, inspAddDays, inspClassifyCalError, inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspStrStatus  L48285-48306  function async  calls: inspStrConfig, inspEtDate, inspAddDays, inspStrReadIcs, inspStrReadGoogle, inspStrStays, inspStrCompute  tests: insp-reopen-block
inspStrClosedOrThrow  L48307-48310  function async  calls: inspStrStatus, inspGuardFailure, inspErr  tests: insp-booking
inspStrDayInfo  L48311-48314  function  calls: inspStrDayText
inspStrBookingConflict  L48316-48321  function async  calls: inspStrStatus, inspEtDate, inspStrDayInfo  tests: appointment-shift, insp-booking
inspStrGuardStatusRoute  L48322-48332  function async  calls: fetchConfig, inspStrConfig, json, inspStrStatus, inspStrDayInfo, inspStrDayText, inspHandleErr
inspUplMask  L48337-48352  function  tests: insp-booking
inspUplBasic  L48354-48354  function  calls: _utf8B64url  tests: insp-booking
inspUplShape  L48355-48363  function  tests: insp-booking
inspUplProbe  L48364-48407  function async  calls: json, inspUplBasic, inspUplMask, inspUplShape  tests: insp-booking
inspStrGuardConfigSave  L48408-48434  function async  calls: json, inspStrMask, fetchConfig, setConfigKey, inspStrGuardStatusRoute, inspHandleErr
inspSendBrettText  L48436-48445  function async  calls: sendSMS, gmailSendEmail, esc
inspStrGuardTick  L48448-48498  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: fetchConfig, inspStrConfig, inspStrStatus, inspGuardFailure, inspEtDate, inspDefaultBookByHours, fetchTabs, isMissingTabError, inspGuardRecovered, inspFmtEt, inspStrDayText, inspStrDayInfo (+8)  tests: insp-booking, scheduler
strErr  L48533-48533  function
strErrText  L48534-48534  function  tests: needs-attention-oct22, str-cal-impersonate
strBool  L48535-48535  function
strInt  L48536-48536  function
strCalAs  L48542-48546  function  tests: str-cal-impersonate
strSettings  L48548-48568  function  calls: strCalAs, strBool, strInt  tests: str-cal-impersonate, str-cleaning
strDaysBetween  L48571-48571  function  tests: str-cleaning, str-pending
strNextDate  L48574-48574  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strFmtDate  L48575-48578  function  tests: str-cleaning
strInSendWindow  L48579-48579  function  calls: inspEtMinutes  tests: str-cleaning, str-pending, str-swap-bulk
strBrettSmsOk  L48581-48581  function  calls: inspEtMinutes  tests: str-cleaning
strReplyWindow  L48584-48588  function  tests: str-cleaning
strReplyDeadlineMs  L48589-48596  function  calls: inspEtDate, strDaysBetween, strReplyWindow, inspAddDays, inspEtWallToMs  tests: str-cleaning
strWindowText  L48597-48597  function  calls: strReplyWindow
strPreLookback  L48604-48604  function  tests: str-cleaning
strIsHeld  L48606-48606  function  tests: str-cleaning
strWhyGone  L48608-48616  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strHoldCancel  L48618-48625  function async  calls: strFirst, strWhyGone, strSetTurnover, strLog, strRaiseAlert, strFmtDate
strClearHold  L48627-48630  function async  tabs: STR_Alerts  calls: strSetRow
strRestoreCancelled  L48632-48645  function async  calls: strFirst, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask, strRaiseAlert, strFmtDate
strCancelTurnover  L48647-48655  function async  calls: strSetOffer, strSetTurnover, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask
strAdminCancelDecision  L48657-48673  function async  calls: strHandlerCtx, json, strIsHeld, strSetTurnover, strLog, strCancelTurnover, strClearHold, strHandleErr  tests: str-cleaning
strAdminMoveDate  L48681-48713  function async  tabs: STR_Turnovers  calls: strHandlerCtx, inspEtDate, json, strIsHeld, strFmtDate, strFirst, strSetTurnover, invalidateTabCache, fetchTab, strErr, strLog, strHandleErr  tests: str-cleaning
strBuildTasks  L48714-48740  function  calls: inspAddDays, strPreLookback, strDaysBetween  tests: str-cleaning
strExternalCover  L48743-48752  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-cleaning
strNextCleaner  L48755-48774  function  tests: str-cleaning, str-swap-bulk
strDesiredCalendar  L48777-48789  function  calls: strNextDate, strDaysBetween  tests: str-cleaning
strPlanCalendar  L48791-48803  function  tests: str-cleaning
strCalBody  L48804-48809  function  calls: inspEtWallToMs, inspAddDays  tests: str-cleaning
strBackupPicture  L48812-48820  function  tests: str-cleaning
strBackupLine  L48821-48827  function  tests: str-cleaning
strIcsFold  L48830-48830  function
strIcs  L48832-48844  function  calls: inspAddDays, inspIcsEsc  tests: str-cleaning
strNextLine  L48867-48870  function  calls: strNextDate
strTodayLines  L48871-48879  function  calls: strNextDate
strEnsureTabs  L48883-48896  function async  tabs: Vendors  calls: sheetsRequest, fetchTabs, ensureColumns  tests: needs-attention-oct22, str-pending, str-swap-bulk
strAddRows  L48899-48915  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, guardAppendedIds, strErrText, fetchTab
strAddRow  L48916-48916  function async  calls: strAddRows
strSetRow  L48917-48926  function async  calls: updateRow, strErr, strErrText, invalidateTabCache, fetchTab
strLog  L48927-48931  function async  tabs: STR_Log  calls: strAddRow, strErrText
strSystemAlert  L48934-48955  function async  calls: sheetsQuotaBusyText, sheetsQuotaBusyError, logTelemetry, fetchConfig, strSendBrett, softFail  tests: needs-attention-oct22, quota-calm, str-cleaning
strSendBrett  L48957-48968  function async  calls: sendSMS, gmailSendEmail, esc  tests: needs-attention-oct22, quota-calm
strCleanerView  L48971-48976  function
strLoad  L48977-48986  function async  tabs: STR_Alerts, STR_Availability, STR_Changes, STR_Cleaner_Pool, STR_Cleaners, STR_Offers, STR_Outbox, STR_Turnovers, Vendors  calls: invalidateTabCache, fetchTabs, strCleanerView, strIsPendRow
strRowToTask  L48987-48987  function
strCalClassify  L48991-49000  function  calls: inspErr, inspClassifyCalError  tests: str-cal-impersonate
strCalFetch  L49001-49011  function async  calls: inspErr, getCalendarAccessToken, strCalClassify  tests: str-cal-impersonate
strReadCleaningCal  L49012-49024  function async  calls: inspCalStaged, inspEtWallToMs, inspAddDays, strCalFetch, inspStrFromApi, inspErr  tests: str-cal-impersonate
strReadFeed  L49026-49043  function async  calls: inspStrConfig, strErr, inspEtDate, inspAddDays, strPreLookback, inspStrReadIcs, inspStrReadGoogle, strReadCleaningCal, inspStrStays
strTriedLine  L49046-49050  function
strRaiseAlert  L49052-49067  function async  tabs: STR_Alerts  calls: strSetRow, strAddRow
