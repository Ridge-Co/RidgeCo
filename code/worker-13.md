# worker-13 - worker.js lines 49390-51668
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

proposalUnbook  L49390-49409  function async  tabs: Proposal_Signatures  calls: json, ensureProposalTab, fetchTab, proposalRegistry, qbAccessToken, qbDeleteInvoiceSafe, qbDeleteBillSafe, updateRow, updateWOFields  tests: scope-unbook
json  L49411-49413  function  tests: activity-log, admin-share-attachments-smoke, agent-permissions, ai-bench (+216)
twilioResponse  L49414-49416  function
col  L49417-49421  function  tests: append-id-race, bg-upload-server, demo-guard, demo-hub-screen (+44)
normalizePhone  L49423-49433  function  tests: appointment-shift, buildium-notice-intake, bulk-import-csv-parse, contact-dedup-finder (+18)
formatPhoneDisplay  L49438-49442  function  tests: message-queue, wo-duplicate
SMS_MSG.tenantIntakeAck  L49457-49457  method
SMS_MSG.ownerJobReceived  L49458-49458  method  calls: smsShort  tests: demo-test-send
SMS_MSG.tenantJobReceived  L49459-49459  method  tests: demo-test-send, tenant-stop-note
SMS_MSG.tenantJobAssigned  L49460-49460  method  tests: demo-test-send
SMS_MSG.tenantJobScheduled  L49461-49461  method  tests: demo-test-send, wo-en-route
SMS_MSG.tenantJobCompleted  L49462-49462  method  tests: demo-test-send, wo-status-popup
SMS_MSG.ownerJobScheduled  L49463-49463  method  tests: demo-test-send, proposal-netting-instant-fee
SMS_MSG.ownerJobComplete  L49464-49464  method  tests: demo-test-send, wo-status-popup
smsShort  L49466-49469  function  tests: demo-test-send, sms-cost-d16, wo-duplicate, wo-status-popup
woJobLabel  L49470-49478  function  tests: appointment-shift, demo-test-send, owner-summary, proposal-netting-instant-fee (+7)
vendorPortalLink  L49491-49493  function  tests: sms-cost-d16, vendor-assign-email, vendor-portal-link, vendor-task-requests (+1)
inspErr  L49523-49523  function  tests: appointment-shift, google-token-retry, insp-book-wo-optional, insp-booking (+4)
inspDurationMin  L49529-49534  function  tests: appointment-shift, fi-visit-bookings, insp-booking
inspParseHHMM  L49536-49543  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtWallToMs  L49546-49556  function  calls: inspParseHHMM, nyOffsetMinutes  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDate  L49557-49557  function  tests: appointment-shift, insp-billing, insp-booking, insp-reopen-block (+4)
inspEtMinutes  L49558-49561  function  tests: appointment-shift, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspEtDow  L49562-49562  function  tests: appointment-shift, insp-booking
inspFmtEt  L49563-49563  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspFmtEtTime  L49564-49564  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspBlackoutsCover  L49567-49585  function  calls: inspEtDate, inspEtDow, inspEtMinutes, inspParseHHMM  tests: insp-booking
inspEstimateDriveMin  L49587-49592  function  tests: insp-booking
inspPadDriveMin  L49593-49593  function  tests: insp-booking
inspBlockExpiryMs  L49598-49610  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspComputeSlots  L49625-49692  function  calls: inspEtWallToMs, inspBlockExpiryMs, inspBlackoutsCover, inspEtDate  tests: insp-booking
inspAdjacentDrive  L49694-49706  function  tests: insp-booking
inspEventsToBusy  L49709-49723  function  calls: inspEtWallToMs  tests: appointment-shift, insp-booking
calJwtClaim  L49730-49734  function  tests: google-token-retry, str-cal-impersonate
calDelegationHelp  L49736-49739  function  tests: google-token-retry, str-cal-impersonate
calBadUserHelp  L49740-49742  function  tests: google-token-retry, str-cal-impersonate
getCalendarAccessToken  L49743-49761  function async  calls: calJwtClaim, b64url, importPrivateKey, signRS256, googleTokenPost, inspErr, calDelegationHelp, calBadUserHelp  tests: google-token-retry, str-cal-impersonate, str-cleaning, str-pending (+1)
inspCalStaged  L49762-49762  function  calls: isStaging  tests: appointment-shift, str-cal-impersonate, str-cleaning, str-pending (+1)
inspCalendarId  L49763-49763  function async  tests: str-cal-impersonate
inspClassifyCalError  L49765-49772  function  calls: inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspCalFetch  L49773-49783  function async  calls: getCalendarAccessToken, inspCalendarId, inspClassifyCalError, inspErr  tests: appointment-shift, str-cal-impersonate
inspCalListEvents  L49784-49795  function async  calls: inspCalStaged, inspCalFetch, inspErr  tests: appointment-shift, str-cal-impersonate
inspBookingEventBody  L49796-49815  function  calls: inspSizeText  tests: appointment-shift
inspGeocode  L49819-49836  function async  calls: isStaging, inspErr  tests: str-cal-impersonate
inspRouteMatrix  L49837-49849  function async  calls: inspErr  tests: str-cal-impersonate
inspDriveMap  L49852-49877  function async  calls: inspEstimateDriveMin, inspRouteMatrix, inspAlert, inspPadDriveMin
inspAlert  L49881-49893  function async  calls: logTelemetry, fetchConfig, sendFailure, sendSMS, softFail, gmailSendEmail  tests: appointment-shift, insp-booking, insp-reopen-block, quota-calm (+2)
inspIsSheetsQuotaErr  L49900-49900  function  tests: insp-booking, quota-calm
inspIsTransientFeedErr  L49902-49902  function  tests: insp-booking, quota-calm
inspGuardFailure  L49903-49921  function async  calls: inspIsSheetsQuotaErr, inspIsTransientFeedErr, inspAlert, fetchConfig, failSetConfig, logTelemetry  tests: insp-booking, quota-calm
inspGuardRecovered  L49922-49926  function async  calls: failSetConfig, logTelemetry  tests: insp-booking
inspAddDays  L49938-49938  function  tests: insp-billing, insp-booking, insp-reopen-block, str-cal-impersonate (+3)
inspIcsTime  L49939-49946  function  calls: inspEtWallToMs  tests: insp-booking
inspParseIcs  L49947-49963  function  calls: inspIcsTime  tests: insp-booking
inspStrFromApi  L49964-49967  function  calls: t  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEvDay  L49968-49968  function  calls: inspEtDate  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrEventDays  L49970-49976  function  calls: inspStrEvDay, inspAddDays  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCleaningKind  L49978-49984  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrStays  L49986-49995  function  calls: inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrCompute  L49997-50016  function  calls: inspStrCleaningKind, inspStrEventDays, inspAddDays  tests: insp-booking
inspStrDayText  L50017-50021  function  tests: insp-booking
inspStrConfig  L50022-50034  function  calls: isStaging, parseJsonCell  tests: insp-booking, json-cells-safe-failure-reports, str-cal-impersonate, str-cleaning (+2)
inspStrMask  L50035-50035  function  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrReadIcs  L50043-50061  function async  calls: inspErr, inspStrMask, inspParseIcs, inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrReadGoogle  L50062-50077  function async  calls: inspCalStaged, getCalendarAccessToken, inspEtWallToMs, inspAddDays, inspClassifyCalError, inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspStrStatus  L50080-50101  function async  calls: inspStrConfig, inspEtDate, inspAddDays, inspStrReadIcs, inspStrReadGoogle, inspStrStays, inspStrCompute  tests: insp-reopen-block
inspStrClosedOrThrow  L50102-50105  function async  calls: inspStrStatus, inspGuardFailure, inspErr  tests: insp-booking
inspStrDayInfo  L50106-50109  function  calls: inspStrDayText
inspStrBookingConflict  L50111-50116  function async  calls: inspStrStatus, inspEtDate, inspStrDayInfo  tests: appointment-shift, insp-booking
inspStrGuardStatusRoute  L50117-50127  function async  calls: fetchConfig, inspStrConfig, json, inspStrStatus, inspStrDayInfo, inspStrDayText, inspHandleErr
inspUplMask  L50132-50147  function  tests: insp-booking
inspUplBasic  L50149-50149  function  calls: _utf8B64url  tests: insp-booking
inspUplShape  L50150-50158  function  tests: insp-booking
inspUplProbe  L50159-50202  function async  calls: json, inspUplBasic, inspUplMask, inspUplShape  tests: insp-booking
inspStrGuardConfigSave  L50203-50229  function async  calls: json, inspStrMask, fetchConfig, setConfigKey, inspStrGuardStatusRoute, inspHandleErr
inspSendBrettText  L50231-50240  function async  calls: sendSMS, gmailSendEmail, esc
inspStrGuardTick  L50243-50293  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: fetchConfig, inspStrConfig, inspStrStatus, inspGuardFailure, inspEtDate, inspDefaultBookByHours, fetchTabs, isMissingTabError, inspGuardRecovered, inspFmtEt, inspStrDayText, inspStrDayInfo (+8)  tests: insp-booking, scheduler
strErr  L50328-50328  function
strErrText  L50329-50329  function  tests: needs-attention-oct22, str-cal-impersonate
strBool  L50330-50330  function
strInt  L50331-50331  function
strCalAs  L50337-50341  function  tests: str-cal-impersonate
strSettings  L50343-50363  function  calls: strCalAs, strBool, strInt  tests: str-cal-impersonate, str-cleaning
strDaysBetween  L50366-50366  function  tests: str-cleaning, str-pending
strNextDate  L50369-50369  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strFmtDate  L50370-50373  function  tests: str-cleaning
strInSendWindow  L50374-50374  function  calls: inspEtMinutes  tests: str-cleaning, str-pending, str-swap-bulk
strBrettSmsOk  L50376-50376  function  calls: inspEtMinutes  tests: str-cleaning
strReplyWindow  L50379-50383  function  tests: str-cleaning
strReplyDeadlineMs  L50384-50391  function  calls: inspEtDate, strDaysBetween, strReplyWindow, inspAddDays, inspEtWallToMs  tests: str-cleaning
strWindowText  L50392-50392  function  calls: strReplyWindow
strPreLookback  L50399-50399  function  tests: str-cleaning
strIsHeld  L50401-50401  function  tests: str-cleaning
strWhyGone  L50403-50411  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strHoldCancel  L50413-50420  function async  calls: strFirst, strWhyGone, strSetTurnover, strLog, strRaiseAlert, strFmtDate
strClearHold  L50422-50425  function async  tabs: STR_Alerts  calls: strSetRow
strRestoreCancelled  L50427-50440  function async  calls: strFirst, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask, strRaiseAlert, strFmtDate
strCancelTurnover  L50442-50450  function async  calls: strSetOffer, strSetTurnover, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask
strAdminCancelDecision  L50452-50468  function async  calls: strHandlerCtx, json, strIsHeld, strSetTurnover, strLog, strCancelTurnover, strClearHold, strHandleErr  tests: str-cleaning
strAdminMoveDate  L50476-50508  function async  tabs: STR_Turnovers  calls: strHandlerCtx, inspEtDate, json, strIsHeld, strFmtDate, strFirst, strSetTurnover, invalidateTabCache, fetchTab, strErr, strLog, strHandleErr  tests: str-cleaning
strBuildTasks  L50509-50535  function  calls: inspAddDays, strPreLookback, strDaysBetween  tests: str-cleaning
strExternalCover  L50538-50547  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-cleaning
strNextCleaner  L50550-50569  function  tests: str-cleaning, str-swap-bulk
strDesiredCalendar  L50572-50584  function  calls: strNextDate, strDaysBetween  tests: str-cleaning
strPlanCalendar  L50586-50598  function  tests: str-cleaning
strCalBody  L50599-50604  function  calls: inspEtWallToMs, inspAddDays  tests: str-cleaning
strBackupPicture  L50607-50615  function  tests: str-cleaning
strBackupLine  L50616-50622  function  tests: str-cleaning
strIcsFold  L50625-50625  function
strIcs  L50627-50639  function  calls: inspAddDays, inspIcsEsc  tests: str-cleaning
strNextLine  L50662-50665  function  calls: strNextDate
strTodayLines  L50666-50674  function  calls: strNextDate
strEnsureTabs  L50678-50691  function async  tabs: Vendors  calls: sheetsRequest, fetchTabs, ensureColumns  tests: needs-attention-oct22, str-pending, str-swap-bulk
strAddRows  L50694-50710  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, guardAppendedIds, strErrText, fetchTab
strAddRow  L50711-50711  function async  calls: strAddRows
strSetRow  L50712-50721  function async  calls: updateRow, strErr, strErrText, invalidateTabCache, fetchTab
strLog  L50722-50726  function async  tabs: STR_Log  calls: strAddRow, strErrText
strSystemAlert  L50729-50750  function async  calls: sheetsQuotaBusyText, sheetsQuotaBusyError, logTelemetry, fetchConfig, strSendBrett, softFail  tests: needs-attention-oct22, quota-calm, str-cleaning
strSendBrett  L50752-50763  function async  calls: sendSMS, sendFailure, gmailSendEmail, esc  tests: needs-attention-oct22, quota-calm
strCleanerView  L50766-50771  function
strLoad  L50772-50781  function async  tabs: STR_Alerts, STR_Availability, STR_Changes, STR_Cleaner_Pool, STR_Cleaners, STR_Offers, STR_Outbox, STR_Turnovers, Vendors  calls: invalidateTabCache, fetchTabs, strCleanerView, strIsPendRow
strRowToTask  L50782-50782  function
strCalClassify  L50786-50795  function  calls: inspErr, inspClassifyCalError  tests: str-cal-impersonate
strCalFetch  L50796-50806  function async  calls: inspErr, getCalendarAccessToken, strCalClassify  tests: str-cal-impersonate
strReadCleaningCal  L50807-50819  function async  calls: inspCalStaged, inspEtWallToMs, inspAddDays, strCalFetch, inspStrFromApi, inspErr  tests: str-cal-impersonate
strReadFeed  L50821-50838  function async  calls: inspStrConfig, strErr, inspEtDate, inspAddDays, strPreLookback, inspStrReadIcs, inspStrReadGoogle, strReadCleaningCal, inspStrStays
strTriedLine  L50841-50845  function
strRaiseAlert  L50847-50862  function async  tabs: STR_Alerts  calls: strSetRow, strAddRow
strDeliverAlerts  L50864-50882  function async  tabs: STR_Alerts  calls: strDaysBetween, inspEtDate, strBrettSmsOk, strSendBrett, strSystemAlert, strSetRow, strErrText
strEvalAlerts  L50884-50912  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strFmtDate, strTriedLine, strBackupLine, strBackupPicture, strRaiseAlert, strSetRow, strSendBrett, strErrText
strTokens  L50915-50918  function  calls: inspEtDate, strTodayLines, strFmtDate, strNextLine, strCleanerUrl
strCleanerUrl  L50919-50919  function
strRenderText  L50920-50925  function async  calls: getMessageTemplate, strErrText, renderTemplate
strTextCleaner  L50927-50927  function async  calls: strSendCleanerText, strRenderText
strSendCleanerText  L50929-50944  function async  calls: normalizePhone, smsGatedSend, strErrText
strSetOffer  L50945-50945  function async  tabs: STR_Offers  calls: strSetRow
strSetTurnover  L50946-50946  function async  tabs: STR_Turnovers  calls: strSetRow
strAdvanceTask  L50949-51020  function async  tabs: STR_Offers  calls: strRowToTask, inspEtDate, strIsPendRow, strSetOffer, strLog, strSystemAlert, strPendActive, strNextCleaner, strSetTurnover, strInSendWindow, strWindowText, strDaysBetween (+12)
strFirst  L51023-51023  function
strComputeViews  L51024-51032  function  calls: inspEtDate, strRowToTask, strExternalCover, strFirst
strSendFilledText  L51037-51045  function async  calls: strSetOffer, strTextCleaner, strTokens, strRowToTask, strCleanerUrl, strLog
strNotifyFilled  L51046-51057  function async  calls: strSetOffer, strInSendWindow, strSendFilledText, strErrText
strFilledCatchUp  L51058-51067  function async  calls: strInSendWindow, strSetOffer, strSendFilledText, strErrText
strAssign  L51069-51083  function async  tabs: STR_Turnovers  calls: invalidateTabCache, fetchTab, strErr, strFirst, strSetTurnover, strSetOffer, strLog
strAfterAssign  L51085-51104  function async  calls: strRowToTask, strNotifyFilled, strInSendWindow, strTextCleaner, strTokens, strComputeViews, strIcsForCleaner, strEsc, strFirst, strFmtDate, strNextDate, strCleanerUrl (+4)
strB64  L51105-51105  function  calls: _utf8B64url
strEsc  L51106-51106  function
strIcsForCleaner  L51107-51118  function  calls: strCleanerUrl, inspEtDate, strNextDate, strIcs
strCancelAssignment  L51121-51132  function async  tabs: STR_Offers  calls: strRowToTask, strDaysBetween, inspEtDate, strSetTurnover, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strSetMark  L51133-51139  function async  tabs: STR_Availability  calls: strSetRow, strAddRow
strReconcileCalendar  L51142-51165  function async  calls: inspEtDate, strDesiredCalendar, strPendingDesired, inspStrEvDay, strPlanCalendar, inspCalStaged, strErrText, strCalFetch, strCalBody, strCalAccessAlert, strCalAccessResolve, strSystemAlert  tests: str-cal-impersonate
strCalAccessAlert  L51169-51172  function async  calls: strRaiseAlert, strErrText
strCalAccessResolve  L51173-51177  function async  tabs: STR_Alerts  calls: strSetRow, strErrText
strCheckoutTexts  L51179-51203  function async  calls: inspEtDate, inspEtWallToMs, strInSendWindow, strSetTurnover, strTextCleaner, strTokens, strLog, strSystemAlert, strErrText
strBudgetLeft  L51210-51210  function
strDefer  L51211-51211  function
strTick  L51212-51311  function async  tabs: STR_Turnovers  calls: fetchConfig, strSettings, strEnsureTabs, strLoad, strReadFeed, strErrText, strSystemAlert, inspEtDate, strBuildTasks, strAddRows, strRestoreCancelled, strIsHeld (+27)  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
schedRunStrCleaning  L51312-51319  function async  calls: schedStep, strTick, strSystemAlert, schedErrText  tests: str-cleaning
strHandleErr  L51322-51327  function async  calls: json, sheetsQuotaBusyError, strSystemAlert, strErrText  tests: needs-attention-oct22
strHandlerCtx  L51330-51335  function async  calls: fetchConfig, strSettings, strSheetsCount, strEnsureTabs, strLoad
strFindCleaner  L51336-51340  function
STR_BAD_LINK  L51341-51341  arrow  calls: json
strCleanerPage  L51345-51363  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, strComputeViews, strDaysBetween, strFmtDate, strNextDate, strPendingForCleaner, crewSwitchOn, json, strFirst (+1)  tests: str-cleaning, str-pending
strAlertsNow  L51367-51370  function async  calls: strEvalAlerts, strComputeViews, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strOfferRespond  L51371-51403  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, json, strPendingRespond, strRowToTask, strFmtDate, strSetOffer, strLog, strAdvanceTask, strErrText, strSystemAlert (+5)  tests: str-cleaning, str-pending
strCleanerMark  L51406-51446  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, json, strDaysBetween, strFmtDate, strSetMark, strLog, strPendingMarkOut, strSetOffer, strAdvanceTask (+9)  tests: str-cleaning, str-pending, str-swap-bulk
strCleanerCancel  L51449-51467  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strPendingRelease, strPendingAdvance, strAlertsNow, json, strFmtDate, strCancelAssignment, strAdvanceTask, strErrText, strSystemAlert (+1)  tests: str-cleaning, str-pending
strCleanerIcs  L51470-51475  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strIcsForCleaner, strComputeViews, strHandleErr  tests: str-cleaning, str-pending
strSettingsOut  L51478-51482  function  calls: strSettings  tests: str-cal-impersonate
strCleanerOut  L51483-51486  function  calls: strCleanerUrl
strAdminState  L51487-51503  function async  tabs: STR_Log  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, inspEtDate, strFmtDate, strDaysBetween, strNextDate, strBackupPicture, strBuildTasks, fetchTab, json (+6)  tests: str-cleaning, str-pending, str-swap-bulk
strPhone10  L51504-51504  function  calls: normalizePhone
strAdminCleanerSave  L51506-51538  function async  tabs: STR_Cleaner_Pool, STR_Cleaners, Vendors  calls: strHandlerCtx, json, strPhone10, normalizePhone, addRow, strErr, strAddRow, inspRandToken, inspEtDate, strSetRow, strLog, strLoad (+2)  tests: str-cleaning
strAdminNewLink  L51539-51547  function async  tabs: STR_Cleaners  calls: strHandlerCtx, json, strSetRow, inspRandToken, strLog, crewForgetStr, strLoad, strCleanerOut, strHandleErr
strAdminConfig  L51549-51569  function async  tabs: Config  calls: json, inspCalStaged, fetchConfig, getCalendarAccessToken, strCalCheckLog, strErrText, setConfigKey, strErr, invalidateTabCache, strSettingsOut, strHandleErr  tests: str-cal-impersonate, str-cleaning
strCalCheckLog  L51571-51574  function async  calls: logTelemetry, strErrText
strCalCheck  L51577-51600  function async  calls: strCalAs, strCalCheckLog, inspCalStaged, getCalendarAccessToken, strErrText, strCalFetch  tests: str-cal-impersonate
strAdminCalendarCheck  L51602-51611  function async  tabs: STR_Alerts  calls: fetchConfig, strCalCheck, strEnsureTabs, fetchTab, strSetRow, strErrText, json, strHandleErr  tests: str-cal-impersonate
strAdminAssign  L51613-51639  function async  calls: strHandlerCtx, json, strSetTurnover, strLog, strAssign, strAfterAssign, strEvalAlerts, strComputeViews, strDeliverAlerts, strErrText, strSystemAlert, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strAdminOfferNow  L51641-51656  function async  calls: strHandlerCtx, json, strSetOffer, strSetTurnover, strLog, strAdvanceTask, strHandleErr  tests: str-cleaning
strAdminAlertAck  L51657-51663  function async  tabs: STR_Alerts  calls: strHandlerCtx, json, strSetRow, strLog, strHandleErr  tests: str-cleaning
strAdminRun  L51665-51668  function async  calls: strTick, json, strHandleErr
