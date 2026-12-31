# worker-14 - worker.js lines 52746-55508
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

ensureInspTabs  L52746-52759  function async  calls: sheetsRequest, ensureColumns  tests: config-cache, insp-reopen-block
inspCustomersList  L52763-52767  function async  tabs: Insp_Customers  calls: fetchTabSoft, json  tests: reads-soft-failure
inspCustomerAdd  L52768-52777  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, addRow, normalizePhone
inspPropertiesList  L52780-52785  function async  tabs: Insp_Properties  calls: fetchTabSoft, json  tests: reads-soft-failure
inspPropertyAdd  L52786-52796  function async  tabs: Insp_Properties  calls: json, ensureInspTabs, addRow
inspUnitsList  L52800-52805  function async  tabs: Insp_Units  calls: fetchTabSoft, json  tests: reads-soft-failure
inspUnitAdd  L52806-52814  function async  tabs: Insp_Units  calls: json, ensureInspTabs, addRow, normalizePhone
inspAvailabilityGet  L52819-52828  function async  tabs: Insp_Availability_Rules, Insp_Blackouts  calls: fetchTabSoft, json  tests: reads-soft-failure
inspAvailabilityAdd  L52829-52837  function async  tabs: Insp_Availability_Rules  calls: json, ensureInspTabs, addRow
inspBlackoutAdd  L52851-52893  function async  tabs: Insp_Blackouts  calls: json, ensureInspTabs, addRow
normAddrStrict  L52928-52930  function  tests: bulk-import-address
firstPhone  L52939-52942  function  tests: bulk-import-csv-parse, tenant-roster
inspBulkImport  L52943-53019  function async  calls: json, ensureInspTabs, sheetsRequest, normalizePhone, firstPhone  tests: bulk-import-address
hubBulkImport  L53043-53218  function async  calls: json, sheetsRequest, normalizePhone, firstPhone, normAddrStrict, tenantDatesError, rosterNormDate, col  tests: bulk-import-address
proposalRegistry  L53240-53243  function  calls: softNote  tests: read-fallbacks-failure-reports
ensureProposalTab  L53245-53255  function async  tabs: Proposal_Signatures  calls: sheetsRequest, ensureColumns  tests: config-cache
proposalSign  L53260-53283  function async  tabs: Proposal_Signatures  calls: json, proposalRegistry, ensureProposalTab, fetchTab, addRow
proposalList  L53286-53303  function async  tabs: Proposal_Signatures  calls: ensureProposalTab, fetchTab, proposalRegistry, json
proposalBook  L53308-53411  function async  tabs: Owners, Properties, Proposal_Signatures, Vendors, Work_Orders  calls: json, ensureProposalTab, fetchTab, proposalRegistry, fetchTabs, findWO, qbResolveBillTo, qbOwnerDisplayName, qbBillToNote, qbAccessToken, qbFindOrCreateCustomer, qbApi (+3)  tests: scope-book
proposalUnbook  L53417-53436  function async  tabs: Proposal_Signatures  calls: json, ensureProposalTab, fetchTab, proposalRegistry, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, updateWOFields  tests: scope-unbook
json  L53438-53440  function  tests: activity-log, admin-share-attachments-smoke, agent-permissions, ai-bench (+247)
twilioResponse  L53441-53443  function
col  L53444-53448  function  tests: append-id-race, bg-upload-server, demo-guard, demo-hub-screen (+52)
normalizePhone  L53450-53460  function  tests: appointment-shift, buildium-notice-intake, bulk-import-csv-parse, contact-dedup-finder (+21)
formatPhoneDisplay  L53465-53469  function  tests: message-queue, wo-duplicate
SMS_MSG.tenantIntakeAck  L53484-53484  method
SMS_MSG.ownerJobReceived  L53485-53485  method  calls: smsShort  tests: demo-test-send
SMS_MSG.tenantJobReceived  L53486-53486  method  tests: demo-test-send, tenant-stop-note
SMS_MSG.tenantJobAssigned  L53487-53487  method  tests: demo-test-send
SMS_MSG.tenantJobScheduled  L53488-53488  method  tests: demo-test-send, wo-en-route
SMS_MSG.tenantJobCompleted  L53489-53489  method  tests: demo-test-send, wo-status-popup
SMS_MSG.ownerJobScheduled  L53490-53490  method  tests: demo-test-send, proposal-netting-instant-fee
SMS_MSG.ownerJobComplete  L53491-53491  method  tests: demo-test-send, wo-status-popup
smsShort  L53493-53496  function  tests: demo-test-send, sms-cost-d16, wo-duplicate, wo-status-popup
woJobLabel  L53497-53505  function  tests: appointment-shift, demo-test-send, owner-summary, proposal-netting-instant-fee (+7)
vendorPortalLink  L53518-53520  function  tests: sms-cost-d16, vendor-assign-email, vendor-portal-link, vendor-task-requests (+2)
inspErr  L53550-53550  function  tests: appointment-shift, google-token-retry, insp-book-wo-optional, insp-booking (+4)
inspDurationMin  L53556-53561  function  tests: appointment-shift, fi-visit-bookings, insp-booking
inspParseHHMM  L53563-53570  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtWallToMs  L53573-53583  function  calls: inspParseHHMM, nyOffsetMinutes  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDate  L53584-53584  function  tests: appointment-shift, insp-billing, insp-booking, insp-reopen-block (+4)
inspEtMinutes  L53585-53588  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDow  L53589-53589  function  tests: appointment-shift, insp-booking
inspFmtEt  L53590-53590  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspFmtEtTime  L53591-53591  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspBlackoutsCover  L53594-53612  function  calls: inspEtDate, inspEtDow, inspEtMinutes, inspParseHHMM  tests: insp-booking
inspEstimateDriveMin  L53614-53619  function  tests: insp-booking
inspPadDriveMin  L53620-53620  function  tests: insp-booking
inspBlockExpiryMs  L53625-53637  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspComputeSlots  L53652-53719  function  calls: inspEtWallToMs, inspBlockExpiryMs, inspBlackoutsCover, inspEtDate  tests: insp-booking
inspAdjacentDrive  L53721-53733  function  tests: insp-booking
inspEventsToBusy  L53736-53750  function  calls: inspEtWallToMs  tests: appointment-shift, insp-booking
calJwtClaim  L53757-53761  function  tests: google-token-retry, str-cal-impersonate
calDelegationHelp  L53763-53766  function  tests: google-token-retry, str-cal-impersonate
calBadUserHelp  L53767-53769  function  tests: google-token-retry, str-cal-impersonate
getCalendarAccessToken  L53770-53788  function async  calls: calJwtClaim, b64url, importPrivateKey, signRS256, googleTokenPost, inspErr, calDelegationHelp, calBadUserHelp  tests: google-token-retry, str-cal-impersonate, str-cleaning, str-pending (+1)
inspCalStaged  L53789-53789  function  calls: isStaging  tests: appointment-shift, str-cal-impersonate, str-cleaning, str-pending (+1)
inspCalendarId  L53790-53790  function async  tests: str-cal-impersonate
inspClassifyCalError  L53792-53799  function  calls: inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspCalFetch  L53800-53810  function async  calls: getCalendarAccessToken, inspCalendarId, inspClassifyCalError, inspErr  tests: appointment-shift, str-cal-impersonate
inspCalListEvents  L53811-53822  function async  calls: inspCalStaged, inspCalFetch, inspErr  tests: appointment-shift, str-cal-impersonate
inspBookingEventBody  L53823-53842  function  calls: inspSizeText  tests: appointment-shift
inspGeocode  L53846-53863  function async  calls: isStaging, inspErr  tests: str-cal-impersonate
inspRouteMatrix  L53864-53876  function async  calls: inspErr  tests: str-cal-impersonate
inspDriveMap  L53879-53904  function async  calls: inspEstimateDriveMin, inspRouteMatrix, inspAlert, inspPadDriveMin
inspAlert  L53908-53920  function async  calls: logTelemetry, fetchConfig, sendFailure, sendSMS, softFail, gmailSendEmail  tests: appointment-shift, insp-booking, insp-reopen-block, quota-calm (+2)
inspIsSheetsQuotaErr  L53927-53927  function  tests: insp-booking, quota-calm
inspIsTransientFeedErr  L53929-53929  function  tests: insp-booking, quota-calm
inspGuardFailure  L53930-53948  function async  calls: inspIsSheetsQuotaErr, inspIsTransientFeedErr, inspAlert, fetchConfig, failSetConfig, logTelemetry  tests: insp-booking, quota-calm
inspGuardRecovered  L53949-53953  function async  calls: failSetConfig, logTelemetry  tests: insp-booking
inspAddDays  L53965-53965  function  tests: insp-billing, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspIcsTime  L53966-53973  function  calls: inspEtWallToMs  tests: insp-booking
inspParseIcs  L53974-53990  function  calls: inspIcsTime  tests: insp-booking
inspStrFromApi  L53991-53994  function  calls: t  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEvDay  L53995-53995  function  calls: inspEtDate  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEventDays  L53997-54003  function  calls: inspStrEvDay, inspAddDays  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCleaningKind  L54005-54011  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrStays  L54013-54022  function  calls: inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCompute  L54024-54043  function  calls: inspStrCleaningKind, inspStrEventDays, inspAddDays  tests: insp-booking
inspStrDayText  L54044-54048  function  tests: insp-booking
inspStrConfig  L54049-54061  function  calls: isStaging, parseJsonCell  tests: insp-booking, json-cells-safe-failure-reports, str-cal-impersonate, str-cleaning (+2)
inspStrMask  L54062-54062  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrReadIcs  L54070-54088  function async  calls: inspErr, inspStrMask, inspParseIcs, inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrReadGoogle  L54089-54104  function async  calls: inspCalStaged, getCalendarAccessToken, inspEtWallToMs, inspAddDays, inspClassifyCalError, inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspStrStatus  L54107-54128  function async  calls: inspStrConfig, inspEtDate, inspAddDays, inspStrReadIcs, inspStrReadGoogle, inspStrStays, inspStrCompute  tests: insp-reopen-block
inspStrClosedOrThrow  L54129-54132  function async  calls: inspStrStatus, inspGuardFailure, inspErr  tests: insp-booking
inspStrDayInfo  L54133-54136  function  calls: inspStrDayText
inspStrBookingConflict  L54138-54143  function async  calls: inspStrStatus, inspEtDate, inspStrDayInfo  tests: appointment-shift, insp-booking
inspStrGuardStatusRoute  L54144-54154  function async  calls: fetchConfig, inspStrConfig, json, inspStrStatus, inspStrDayInfo, inspStrDayText, inspHandleErr
inspUplMask  L54159-54174  function  tests: insp-booking
inspUplBasic  L54176-54176  function  calls: _utf8B64url  tests: insp-booking
inspUplShape  L54177-54185  function  tests: insp-booking
inspUplProbe  L54186-54229  function async  calls: json, inspUplBasic, clean, inspUplMask, inspUplShape  tests: insp-booking
inspStrGuardConfigSave  L54230-54256  function async  calls: json, inspStrMask, fetchConfig, setConfigKey, inspStrGuardStatusRoute, inspHandleErr
inspSendBrettText  L54258-54267  function async  calls: sendSMS, gmailSendEmail, esc
inspStrGuardTick  L54270-54320  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: fetchConfig, inspStrConfig, inspStrStatus, inspGuardFailure, inspEtDate, inspDefaultBookByHours, fetchTabs, isMissingTabError, inspGuardRecovered, inspFmtEt, inspStrDayText, inspStrDayInfo (+8)  tests: insp-booking, scheduler
strErr  L54355-54355  function
strErrText  L54356-54356  function  tests: needs-attention-oct22, str-cal-impersonate
strBool  L54357-54357  function
strInt  L54358-54358  function
strCalAs  L54364-54368  function  tests: str-cal-impersonate
strSettings  L54370-54390  function  calls: strCalAs, strBool, strInt  tests: str-cal-impersonate, str-cleaning
strDaysBetween  L54393-54393  function  tests: str-cleaning, str-pending
strNextDate  L54396-54396  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strFmtDate  L54397-54400  function  tests: str-cleaning
strInSendWindow  L54401-54401  function  calls: inspEtMinutes  tests: str-cleaning, str-pending, str-swap-bulk
strBrettSmsOk  L54403-54403  function  calls: inspEtMinutes  tests: str-cleaning
strReplyWindow  L54406-54410  function  tests: str-cleaning
strReplyDeadlineMs  L54411-54418  function  calls: inspEtDate, strDaysBetween, strReplyWindow, inspAddDays, inspEtWallToMs  tests: str-cleaning
strWindowText  L54419-54419  function  calls: strReplyWindow
strPreLookback  L54426-54426  function  tests: str-cleaning
strIsHeld  L54428-54428  function  tests: str-cleaning
strWhyGone  L54430-54438  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strHoldCancel  L54440-54447  function async  calls: strFirst, strWhyGone, strSetTurnover, strLog, strRaiseAlert, strFmtDate
strClearHold  L54449-54452  function async  tabs: STR_Alerts  calls: strSetRow
strRestoreCancelled  L54454-54467  function async  calls: strFirst, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask, strRaiseAlert, strFmtDate
strCancelTurnover  L54469-54477  function async  calls: strSetOffer, strSetTurnover, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask
strAdminCancelDecision  L54479-54495  function async  calls: strHandlerCtx, json, strIsHeld, strSetTurnover, strLog, strCancelTurnover, strClearHold, strHandleErr  tests: str-cleaning
strBrettCancelled  L54500-54500  function
strCancelledCheck  L54502-54512  function async  calls: strFmtDate, strLog, strRaiseAlert
strCancelCleanPlan  L54514-54530  function async  calls: strRowToTask, strComputeViews, strFmtDate, strExternalCover, strFirst, strSendMode, strReach, strRenderText, strTokens, strInSendWindow, strNextWindowOpenMs
strAdminCancelClean  L54532-54564  function async  tabs: STR_Alerts  calls: strHandlerCtx, inspEtDate, json, strFmtDate, strReadFeed, strErrText, strCancelCleanPlan, strCleanText, strIsHeld, strCancelTurnover, strSetRow, strFirst (+3)  tests: str-cleaning
strTellNotNeeded  L54566-54577  function async  tabs: STR_Outbox  calls: strSendMode, strReach, strFirst, strRenderText, strTokens, strRowToTask, strInSendWindow, strSendCleanerText, strNextWindowOpenMs, strAddRow, strChangeId, strErrText
strAdminRestoreClean  L54579-54593  function async  tabs: STR_Offers  calls: strHandlerCtx, inspEtDate, json, strFmtDate, strBrettCancelled, strBatchSet, strErr, strSetTurnover, strLog, strHandleErr  tests: str-cleaning
strAlertStep  L54600-54600  function  tests: str-cleaning
strAlertBucket  L54601-54626  function  calls: inspEtDate, strIsHeld, strPendActive, strBackupPicture, strDaysBetween, strAlertStep
strAlertsOut  L54627-54632  function  calls: strAlertBucket, strIsHeld
strAdminMoveDate  L54640-54672  function async  tabs: STR_Turnovers  calls: strHandlerCtx, inspEtDate, json, strIsHeld, strFmtDate, strFirst, strSetTurnover, invalidateTabCache, fetchTab, strErr, strLog, strHandleErr  tests: str-cleaning
strBuildTasks  L54673-54699  function  calls: inspAddDays, strPreLookback, strDaysBetween  tests: str-cleaning
strExternalCover  L54702-54711  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-cleaning
strNextCleaner  L54714-54733  function  tests: str-cleaning, str-swap-bulk
strDesiredCalendar  L54736-54748  function  calls: strNextDate, strDaysBetween  tests: str-cleaning
strPlanCalendar  L54750-54762  function  tests: str-cleaning
strCalBody  L54763-54768  function  calls: inspEtWallToMs, inspAddDays  tests: str-cleaning
strBackupPicture  L54771-54779  function  tests: str-cleaning
strBackupLine  L54780-54786  function  tests: str-cleaning
strIcsFold  L54789-54789  function
strIcs  L54791-54803  function  calls: inspAddDays, inspIcsEsc  tests: str-cleaning
strNextLine  L54827-54830  function  calls: strNextDate
strTodayLines  L54831-54839  function  calls: strNextDate
strEnsureTabs  L54843-54856  function async  tabs: Vendors  calls: sheetsRequest, fetchTabs, ensureColumns  tests: needs-attention-oct22, str-pending, str-swap-bulk
strAddRows  L54859-54875  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, guardAppendedIds, strErrText, fetchTab
strAddRow  L54876-54876  function async  calls: strAddRows
strSetRow  L54877-54886  function async  calls: updateRow, strErr, strErrText, invalidateTabCache, fetchTab
strLog  L54887-54891  function async  tabs: STR_Log  calls: strAddRow, strErrText
strSystemAlert  L54894-54915  function async  calls: sheetsQuotaBusyText, sheetsQuotaBusyError, logTelemetry, fetchConfig, strSendBrett, softFail  tests: needs-attention-oct22, quota-calm, str-cleaning
strSendBrett  L54917-54928  function async  calls: sendSMS, sendFailure, gmailSendEmail, esc  tests: needs-attention-oct22, quota-calm
strCleanerView  L54931-54936  function
strLoad  L54937-54946  function async  tabs: STR_Alerts, STR_Availability, STR_Changes, STR_Cleaner_Pool, STR_Cleaners, STR_Offers, STR_Outbox, STR_Turnovers, Vendors  calls: invalidateTabCache, fetchTabs, strCleanerView, strIsPendRow
strRowToTask  L54947-54947  function
strCalClassify  L54951-54960  function  calls: inspErr, inspClassifyCalError  tests: str-cal-impersonate
strCalFetch  L54961-54971  function async  calls: inspErr, getCalendarAccessToken, strCalClassify  tests: str-cal-impersonate
strReadCleaningCal  L54972-54984  function async  calls: inspCalStaged, inspEtWallToMs, inspAddDays, strCalFetch, inspStrFromApi, inspErr  tests: str-cal-impersonate
strReadFeed  L54986-55003  function async  calls: inspStrConfig, strErr, inspEtDate, inspAddDays, strPreLookback, inspStrReadIcs, inspStrReadGoogle, strReadCleaningCal, inspStrStays
strTriedLine  L55006-55010  function
strRaiseAlert  L55012-55027  function async  tabs: STR_Alerts  calls: strSetRow, strAddRow
strDeliverAlerts  L55029-55047  function async  tabs: STR_Alerts  calls: strDaysBetween, inspEtDate, strBrettSmsOk, strSendBrett, strSystemAlert, strSetRow, strErrText
strEvalAlerts  L55049-55077  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strFmtDate, strTriedLine, strBackupLine, strBackupPicture, strRaiseAlert, strSetRow, strSendBrett, strErrText
strTokens  L55080-55083  function  calls: inspEtDate, strTodayLines, strFmtDate, strNextLine, strCleanerUrl
strCleanerUrl  L55084-55084  function
strRenderText  L55085-55090  function async  calls: getMessageTemplate, strErrText, renderTemplate
strTextCleaner  L55092-55092  function async  calls: strSendCleanerText, strRenderText
strSendCleanerText  L55094-55109  function async  calls: normalizePhone, smsGatedSend, strErrText
strSetOffer  L55110-55110  function async  tabs: STR_Offers  calls: strSetRow
strSetTurnover  L55111-55111  function async  tabs: STR_Turnovers  calls: strSetRow
strAdvanceTask  L55114-55185  function async  tabs: STR_Offers  calls: strRowToTask, inspEtDate, strIsPendRow, strSetOffer, strLog, strSystemAlert, strPendActive, strNextCleaner, strSetTurnover, strInSendWindow, strWindowText, strDaysBetween (+12)
strFirst  L55188-55188  function
strComputeViews  L55189-55197  function  calls: inspEtDate, strRowToTask, strExternalCover, strFirst
strSendFilledText  L55202-55210  function async  calls: strSetOffer, strTextCleaner, strTokens, strRowToTask, strCleanerUrl, strLog
strNotifyFilled  L55211-55222  function async  calls: strSetOffer, strInSendWindow, strSendFilledText, strErrText
strFilledCatchUp  L55223-55232  function async  calls: strInSendWindow, strSetOffer, strSendFilledText, strErrText
strAssign  L55234-55248  function async  tabs: STR_Turnovers  calls: invalidateTabCache, fetchTab, strErr, strFirst, strSetTurnover, strSetOffer, strLog
strAfterAssign  L55250-55269  function async  calls: strRowToTask, strNotifyFilled, strInSendWindow, strTextCleaner, strTokens, strComputeViews, strIcsForCleaner, strEsc, strFirst, strFmtDate, strNextDate, strCleanerUrl (+4)
strB64  L55270-55270  function  calls: _utf8B64url
strEsc  L55271-55271  function
strIcsForCleaner  L55272-55283  function  calls: strCleanerUrl, inspEtDate, strNextDate, strIcs
strCancelAssignment  L55286-55297  function async  tabs: STR_Offers  calls: strRowToTask, strDaysBetween, inspEtDate, strSetTurnover, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strSetMark  L55298-55304  function async  tabs: STR_Availability  calls: strSetRow, strAddRow
strReconcileCalendar  L55307-55330  function async  calls: inspEtDate, strDesiredCalendar, strPendingDesired, inspStrEvDay, strPlanCalendar, inspCalStaged, strErrText, strCalFetch, strCalBody, strCalAccessAlert, strCalAccessResolve, strSystemAlert  tests: str-cal-impersonate
strCalAccessAlert  L55334-55337  function async  calls: strRaiseAlert, strErrText
strCalAccessResolve  L55338-55342  function async  tabs: STR_Alerts  calls: strSetRow, strErrText
strCheckoutTexts  L55344-55368  function async  calls: inspEtDate, inspEtWallToMs, strInSendWindow, strSetTurnover, strTextCleaner, strTokens, strLog, strSystemAlert, strErrText
strBudgetLeft  L55375-55375  function
strDefer  L55376-55376  function
strTick  L55377-55479  function async  tabs: STR_Turnovers  calls: fetchConfig, strSettings, strEnsureTabs, strLoad, strReadFeed, strErrText, strSystemAlert, inspEtDate, strBuildTasks, strAddRows, strBrettCancelled, strCancelledCheck (+29)  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
schedRunStrCleaning  L55480-55487  function async  calls: schedStep, strTick, strSystemAlert, schedErrText  tests: str-cleaning
strHandleErr  L55490-55495  function async  calls: json, sheetsQuotaBusyError, strSystemAlert, strErrText  tests: needs-attention-oct22
strHandlerCtx  L55498-55503  function async  calls: fetchConfig, strSettings, strSheetsCount, strEnsureTabs, strLoad
strFindCleaner  L55504-55508  function
