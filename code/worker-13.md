# worker-13 - worker.js lines 49069-51510
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

strDeliverAlerts  L49069-49087  function async  tabs: STR_Alerts  calls: strDaysBetween, inspEtDate, strBrettSmsOk, strSendBrett, strSystemAlert, strSetRow, strErrText
strEvalAlerts  L49089-49117  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strFmtDate, strTriedLine, strBackupLine, strBackupPicture, strRaiseAlert, strSetRow, strSendBrett, strErrText
strTokens  L49120-49123  function  calls: inspEtDate, strTodayLines, strFmtDate, strNextLine, strCleanerUrl
strCleanerUrl  L49124-49124  function
strRenderText  L49125-49130  function async  calls: getMessageTemplate, strErrText, renderTemplate
strTextCleaner  L49132-49132  function async  calls: strSendCleanerText, strRenderText
strSendCleanerText  L49134-49149  function async  calls: normalizePhone, smsGatedSend, strErrText
strSetOffer  L49150-49150  function async  tabs: STR_Offers  calls: strSetRow
strSetTurnover  L49151-49151  function async  tabs: STR_Turnovers  calls: strSetRow
strAdvanceTask  L49154-49225  function async  tabs: STR_Offers  calls: strRowToTask, inspEtDate, strIsPendRow, strSetOffer, strLog, strSystemAlert, strPendActive, strNextCleaner, strSetTurnover, strInSendWindow, strWindowText, strDaysBetween (+12)
strFirst  L49228-49228  function
strComputeViews  L49229-49237  function  calls: inspEtDate, strRowToTask, strExternalCover, strFirst
strSendFilledText  L49242-49250  function async  calls: strSetOffer, strTextCleaner, strTokens, strRowToTask, strCleanerUrl, strLog
strNotifyFilled  L49251-49262  function async  calls: strSetOffer, strInSendWindow, strSendFilledText, strErrText
strFilledCatchUp  L49263-49272  function async  calls: strInSendWindow, strSetOffer, strSendFilledText, strErrText
strAssign  L49274-49288  function async  tabs: STR_Turnovers  calls: invalidateTabCache, fetchTab, strErr, strFirst, strSetTurnover, strSetOffer, strLog
strAfterAssign  L49290-49309  function async  calls: strRowToTask, strNotifyFilled, strInSendWindow, strTextCleaner, strTokens, strComputeViews, strIcsForCleaner, strEsc, strFirst, strFmtDate, strNextDate, strCleanerUrl (+4)
strB64  L49310-49310  function  calls: _utf8B64url
strEsc  L49311-49311  function
strIcsForCleaner  L49312-49323  function  calls: strCleanerUrl, inspEtDate, strNextDate, strIcs
strCancelAssignment  L49326-49337  function async  tabs: STR_Offers  calls: strRowToTask, strDaysBetween, inspEtDate, strSetTurnover, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strSetMark  L49338-49344  function async  tabs: STR_Availability  calls: strSetRow, strAddRow
strReconcileCalendar  L49347-49370  function async  calls: inspEtDate, strDesiredCalendar, strPendingDesired, inspStrEvDay, strPlanCalendar, inspCalStaged, strErrText, strCalFetch, strCalBody, strCalAccessAlert, strCalAccessResolve, strSystemAlert  tests: str-cal-impersonate
strCalAccessAlert  L49374-49377  function async  calls: strRaiseAlert, strErrText
strCalAccessResolve  L49378-49382  function async  tabs: STR_Alerts  calls: strSetRow, strErrText
strCheckoutTexts  L49384-49408  function async  calls: inspEtDate, inspEtWallToMs, strInSendWindow, strSetTurnover, strTextCleaner, strTokens, strLog, strSystemAlert, strErrText
strBudgetLeft  L49415-49415  function
strDefer  L49416-49416  function
strTick  L49417-49516  function async  tabs: STR_Turnovers  calls: fetchConfig, strSettings, strEnsureTabs, strLoad, strReadFeed, strErrText, strSystemAlert, inspEtDate, strBuildTasks, strAddRows, strRestoreCancelled, strIsHeld (+27)  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
schedRunStrCleaning  L49517-49524  function async  calls: schedStep, strTick, strSystemAlert, schedErrText  tests: str-cleaning
strHandleErr  L49527-49532  function async  calls: json, sheetsQuotaBusyError, strSystemAlert, strErrText  tests: needs-attention-oct22
strHandlerCtx  L49535-49540  function async  calls: fetchConfig, strSettings, strSheetsCount, strEnsureTabs, strLoad
strFindCleaner  L49541-49545  function
STR_BAD_LINK  L49546-49546  arrow  calls: json
strCleanerPage  L49550-49566  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, strComputeViews, strDaysBetween, strFmtDate, strNextDate, strPendingForCleaner, json, strFirst, strHandleErr  tests: str-cleaning, str-pending
strAlertsNow  L49570-49573  function async  calls: strEvalAlerts, strComputeViews, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strOfferRespond  L49574-49606  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, json, strPendingRespond, strRowToTask, strFmtDate, strSetOffer, strLog, strAdvanceTask, strErrText, strSystemAlert (+5)  tests: str-cleaning, str-pending
strCleanerMark  L49609-49649  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, json, strDaysBetween, strFmtDate, strSetMark, strLog, strPendingMarkOut, strSetOffer, strAdvanceTask (+9)  tests: str-cleaning, str-pending, str-swap-bulk
strCleanerCancel  L49652-49670  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strPendingRelease, strPendingAdvance, strAlertsNow, json, strFmtDate, strCancelAssignment, strAdvanceTask, strErrText, strSystemAlert (+1)  tests: str-cleaning, str-pending
strCleanerIcs  L49673-49678  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strIcsForCleaner, strComputeViews, strHandleErr  tests: str-cleaning, str-pending
strSettingsOut  L49681-49685  function  calls: strSettings  tests: str-cal-impersonate
strCleanerOut  L49686-49689  function  calls: strCleanerUrl
strAdminState  L49690-49706  function async  tabs: STR_Log  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, inspEtDate, strFmtDate, strDaysBetween, strNextDate, strBackupPicture, strBuildTasks, fetchTab, json (+6)  tests: str-cleaning, str-pending, str-swap-bulk
strPhone10  L49707-49707  function  calls: normalizePhone
strAdminCleanerSave  L49709-49741  function async  tabs: STR_Cleaner_Pool, STR_Cleaners, Vendors  calls: strHandlerCtx, json, strPhone10, normalizePhone, addRow, strErr, strAddRow, inspRandToken, inspEtDate, strSetRow, strLog, strLoad (+2)  tests: str-cleaning
strAdminNewLink  L49742-49749  function async  tabs: STR_Cleaners  calls: strHandlerCtx, json, strSetRow, inspRandToken, strLog, strLoad, strCleanerOut, strHandleErr
strAdminConfig  L49751-49771  function async  tabs: Config  calls: json, inspCalStaged, fetchConfig, getCalendarAccessToken, strCalCheckLog, strErrText, setConfigKey, strErr, invalidateTabCache, strSettingsOut, strHandleErr  tests: str-cal-impersonate, str-cleaning
strCalCheckLog  L49773-49776  function async  calls: logTelemetry, strErrText
strCalCheck  L49779-49802  function async  calls: strCalAs, strCalCheckLog, inspCalStaged, getCalendarAccessToken, strErrText, strCalFetch  tests: str-cal-impersonate
strAdminCalendarCheck  L49804-49813  function async  tabs: STR_Alerts  calls: fetchConfig, strCalCheck, strEnsureTabs, fetchTab, strSetRow, strErrText, json, strHandleErr  tests: str-cal-impersonate
strAdminAssign  L49815-49841  function async  calls: strHandlerCtx, json, strSetTurnover, strLog, strAssign, strAfterAssign, strEvalAlerts, strComputeViews, strDeliverAlerts, strErrText, strSystemAlert, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strAdminOfferNow  L49843-49858  function async  calls: strHandlerCtx, json, strSetOffer, strSetTurnover, strLog, strAdvanceTask, strHandleErr  tests: str-cleaning
strAdminAlertAck  L49859-49865  function async  tabs: STR_Alerts  calls: strHandlerCtx, json, strSetRow, strLog, strHandleErr  tests: str-cleaning
strAdminRun  L49867-49870  function async  calls: strTick, json, strHandleErr
strAdminPreview  L49871-49879  function async  calls: strHandlerCtx, inspAddDays, inspEtDate, strRenderText, strTokens, strDateList, json, strHandleErr  tests: str-cleaning
strDigestHtml  L49882-49892  function  calls: inspEtDate, strCleanerUrl, strDaysBetween, strEsc, strFmtDate, strFirst
strRunDigest  L49893-49914  function async  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, strIcsForCleaner, strDigestHtml, strFmtDate, inspEtDate, gmailSendEmailWithAttachment, strB64, gmailSendEmail, strSystemAlert  tests: str-cleaning, str-pending
schedRunStrDigest  L49915-49918  function async  calls: schedStep, strRunDigest  tests: str-cleaning
strHash  L49932-49932  function  tests: str-pending, str-swap-bulk
strCleanText  L49934-49934  function  tests: str-pending, str-swap-bulk
strNorm  L49935-49935  function
strMatchCleaner  L49937-49942  function  calls: strNorm  tests: str-pending, str-swap-bulk
strDateList  L49943-49943  function  calls: strFmtDate
strNextWindowOpenMs  L49945-49945  function  calls: inspEtDate, inspEtMinutes, inspEtWallToMs, inspAddDays
strReach  L49946-49946  function
strSendMode  L49947-49947  function
strOutboxDates  L49948-49948  function
strChangeId  L49949-49949  function
strExternalEvents  L49953-49963  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-pending, str-swap-bulk
strBatchSet  L49967-49992  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, col, fetchTab, strErrText  tests: str-pending, str-swap-bulk
strMarkBatch  L49995-50014  function async  tabs: STR_Availability  calls: strBatchSet, strErrText, strAddRows
strChangeReq  L50017-50042  function  calls: strErr, strDaysBetween
strCoverTitle  L50043-50043  arrow  calls: strDesiredCalendar
strChangeBuild  L50046-50167  function async  calls: inspEtDate, strErr, strFirst, inspStrEvDay, strSendMode, strInSendWindow, strNextWindowOpenMs, strComputeViews, strBuildTasks, strFmtDate, strDaysBetween, strExternalEvents (+8)
strRenderRecipient  L50169-50174  function async  calls: strRenderText, strTokens, strDateList, strFirst
strPlanPublic  L50175-50178  function
strChangeFeed  L50181-50184  function async  calls: strReadFeed, strErr, strErrText
strChangePreview  L50185-50191  function async  calls: strChangeReq, strHandlerCtx, strChangeFeed, strChangeBuild, strChangeId, json, strPlanPublic, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strSheetsCount  L50196-50196  function
strSubUsed  L50197-50197  function  calls: strSheetsCount
strRoom  L50198-50198  function  calls: strSubUsed
strFresh  L50199-50199  function async  calls: strLoad
strPause  L50205-50205  arrow
strPackItem  L50209-50215  function
strUnpackItem  L50216-50221  function
strNewState  L50222-50225  function
strCalManual  L50228-50228  arrow
strCalOps  L50229-50237  function  calls: strCalFetch, strNextDate, strCalBody
strOkItems  L50238-50238  arrow
strStageSheets  L50241-50286  function async  tabs: STR_Offers, STR_Turnovers  calls: strPause, invalidateTabCache, fetchTab, fail, strBatchSet, strErrText, strAddRows, strMarkBatch, strGiveUpUnverified
strGiveUpUnverified  L50288-50300  function
strStageAudit  L50303-50308  function async  tabs: STR_Log  calls: strAddRows, strErrText
strStageCalendar  L50311-50360  function async  calls: strOkItems, strCalOps, strSubUsed, strErrText, strReadCleaningCal, inspStrEvDay
strStageQueue  L50363-50389  function async  tabs: STR_Outbox  calls: strOkItems, strInSendWindow, strNextWindowOpenMs, strRenderRecipient, strAddRows, strErrText
strStageSend  L50392-50398  function async  calls: strFresh, strOutboxDrain, strInSendWindow
strSwapEmail  L50401-50410  function async  calls: strComputeViews, strIcsForCleaner, strEsc, strFmtDate, strNextDate, strFirst, strCleanerUrl, gmailSendEmailWithAttachment, strB64, strErrText
strStageEmail  L50411-50418  function async  calls: strOkItems, strFresh, strSwapEmail
strStageAlerts  L50421-50429  function async  calls: strOkItems, strFresh, strAlertsNow
strChangeSummaryText  L50432-50446  function
strByIdAsc  L50447-50447  arrow
strReplay  L50448-50452  function  calls: json
strChangeApply  L50453-50483  function async  tabs: STR_Changes  calls: strErr, strHandlerCtx, fetchTab, strChangeContinue, strReplay, strChangeReq, strChangeFeed, strChangeBuild, strCleanText, strAddRow, strNewState, strSetRow (+2)  tests: str-pending, str-swap-bulk
strChangeContinue  L50484-50517  function async  tabs: STR_Changes  calls: strErr, strErrText, strRoom, strStageFinish, strGiveUpUnverified, json, strSetRow
strStageFinish  L50518-50550  function async  tabs: STR_Changes, STR_Log  calls: strFresh, strFmtDate, inspEtDate, strChangeSummaryText, logTelemetry, strSystemAlert, strAddRows, strErrText, strSetRow
strOutboxDrain  L50554-50576  function async  tabs: STR_Outbox  calls: strInSendWindow, strSystemAlert, strRoom, strSetRow, strSendCleanerText, strLog, strErrText  tests: str-pending, str-swap-bulk
strIsPendRow  L50586-50586  function
strPendActive  L50587-50587  function
strPendKey  L50588-50588  function
strManualHold  L50589-50589  function
strPendFillLink  L50590-50590  function
strLiveOffer  L50591-50591  function
strPendingStatus  L50594-50607  function  calls: strFirst, strLiveOffer
strPendingPublic  L50608-50618  function  calls: inspEtDate, strPendingStatus, strPendActive, strNextCleaner, strLiveOffer, strFmtDate, strDaysBetween, strFirst, strInSendWindow, strBackupPicture
strPendingDesired  L50621-50629  function  calls: strFirst
strPendingAlerts  L50633-50648  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strTriedLine, strFmtDate, strRaiseAlert, strPendActive, strSetRow, strErrText
strPendingConvert  L50656-50702  function async  tabs: STR_Offers  calls: strFmtDate, strPendActive, strSetTurnover, strLog, strFirst, strAssign, strRaiseAlert, strSetOffer, strAddRow
strPendingCalFix  L50706-50734  function async  calls: strSetTurnover, inspCalStaged, strCalFetch, strErr, strFmtDate, strDesiredCalendar, inspEtDate, strCalBody
strPendingSendText  L50737-50756  function async  calls: strSystemAlert, strFmtDate, strFirst, strSetTurnover, strLog, strInSendWindow, strReach, strSendCleanerText, strTextCleaner, strTokens, strRowToTask
strPendingSendMail  L50757-50769  function async  calls: strSetTurnover, strSwapEmail, strLog, strSystemAlert
strPendingDrain  L50772-50784  function async  calls: strBudgetLeft, strDefer, strRoom, strPendingSendText, strErrText, strSystemAlert, strPendingSendMail, strPendingCalFix, strFmtDate
strPendingExpire  L50787-50795  function async  calls: strPendActive, strSetOffer, strSetTurnover, strLog
strPendingTick  L50798-50830  function async  calls: inspEtDate, strPendingExpire, strErrText, strManualHold, strBudgetLeft, strDefer, strPendingConvert, strFmtDate, strSystemAlert, strDaysBetween, strRaiseAlert, strPendingDrain (+1)
strPendingRelease  L50833-50845  function async  tabs: STR_Offers  calls: strDaysBetween, inspEtDate, strSetTurnover, strSetOffer, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strPendingAdvance  L50847-50850  function async  calls: strSubUsed, strAdvanceTask, strErrText, strSystemAlert
strPendingMarkOut  L50852-50860  function async  calls: strPendActive, strPendingRelease, strPendingAdvance, strSetOffer, strRoom, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strPendingRespond  L50862-50902  function async  tabs: STR_Turnovers  calls: strFmtDate, strPendActive, json, strSetOffer, strLog, strPendingAdvance, strAlertsNow, invalidateTabCache, fetchTab, strSetTurnover, strErr, strTextCleaner (+8)
strPendingPlan  L50905-50935  function async  calls: inspEtDate, strCleanText, strErr, strFmtDate, strDaysBetween, strPendActive, strPendingStatus, strReadFeed, strBuildTasks, strExternalCover, strErrText, strPendKey (+6)
strAdminPendingPreview  L50936-50939  function async  calls: strHandlerCtx, strPendingPlan, json, strHandleErr  tests: str-pending
strAdminPendingCreate  L50940-50961  function async  tabs: STR_Turnovers  calls: strHandlerCtx, strPendingPlan, strErr, strCleanText, strAddRow, invalidateTabCache, fetchTab, strIsPendRow, strPendActive, strSetTurnover, json, strLog (+7)  tests: str-pending
strPendingCreateMessage  L50962-50970  function
strAdminPendingSendNow  L50972-50983  function async  calls: strHandlerCtx, strPendActive, json, strFirst, strSetOffer, strLog, strAdvanceTask, strAlertsNow, strPendingStatus, strHandleErr  tests: str-pending
strAdminPendingCancel  L50985-51007  function async  calls: strHandlerCtx, json, strPendActive, strPendingStatus, strReach, strRenderText, strTokens, strRowToTask, strFirst, strInSendWindow, strCleanText, strErr (+8)  tests: str-pending
strAdminPendingConvert  L51010-51032  function async  tabs: STR_Turnovers  calls: strHandlerCtx, json, strPendActive, strPendingStatus, inspEtDate, inspAddDays, strAddRow, strLog, strSetTurnover, strPendingConvert, strPendingDrain, strRoom (+4)  tests: str-pending
strPendingForCleaner  L51035-51044  function  calls: strPendActive, strDaysBetween, strFmtDate
strPendingBoard  L51045-51047  function  calls: strPendActive, strPendingPublic
inspEnsureTabsOnce  L51053-51053  function async  calls: ensureInspTabs  tests: appointment-shift
inspRandToken  L51054-51054  function  calls: _b64urlBytes  tests: appointment-shift, insp-billing, str-cal-impersonate, str-cleaning (+2)
inspApproveToken  L51055-51055  function async  calls: _hmac
inspVerifyApproveToken  L51056-51061  function async  calls: inspApproveToken
inspBookUrl  L51062-51062  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspCustomerByToken  L51063-51067  function async  tabs: Insp_Customers  calls: fetchTab  tests: insp-booking
inspPublicBooking  L51068-51071  function  calls: inspFmtEt, inspFmtEtTime, inspGoogleCalUrl
inspCleanInput  L51072-51080  function  calls: inspErr
inspSizeVal  L51085-51094  function  calls: inspErr
inspCleanSize  L51095-51098  function  calls: inspSizeVal  tests: fi-visit-bookings
inspSizeText  L51100-51105  function  tests: appointment-shift, fi-visit-bookings
inspKeyMin  L51107-51107  function  tests: appointment-shift
inspPackSlackMin  L51108-51108  function  tests: insp-booking
inspBlockWindowEndMs  L51109-51109  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspDefaultBookByHours  L51110-51110  function  tests: insp-reopen-block
inspAvailability  L51112-51175  function async  tabs: Insp_Blackouts, Insp_Bookings, Insp_Open_Blocks  calls: inspEnsureTabsOnce, inspAlert, inspErr, inspGeocode, inspDurationMin, fetchConfig, inspStrClosedOrThrow, fetchTab, inspCalListEvents, inspEventsToBusy, inspEtWallToMs, inspBlockWindowEndMs (+6)
inspSlotOut  L51176-51176  function  calls: inspEtDate, inspFmtEtTime, inspFmtEt
inspHandleErr  L51177-51180  function  calls: json
inspBookInfo  L51183-51197  function async  tabs: Insp_Open_Blocks  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspEtDate, inspDefaultBookByHours, fetchConfig, inspBlockExpiryMs, inspFmtEtTime, inspEtWallToMs, inspBlockWindowEndMs, inspFmtEt (+2)
inspBookSlots  L51198-51207  function async  calls: inspCustomerByToken, json, inspCleanInput, inspAvailability, inspAlert, inspHandleErr
inspBookingWoInput  L51210-51216  function  calls: insbNormWO, inspErr  tests: insp-book-wo-optional
inspBookRequest  L51217-51306  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, inspCleanInput, inspCleanSize, normalizePhone, inspErr, inspBookingWoInput, insbEnsureColumns, fetchTab, insbNormWO, insbWoInUse, inspAvailability (+19)
inspReconcileKeyPickup  L51311-51354  function async  tabs: Insp_Bookings  calls: inspKeyMin, inspCalStaged, fetchTab, inspEtDate, inspEtWallToMs, inspCalFetch, inspFmtEtTime, inspEventsToBusy, inspCalListEvents, inspFmtEt, inspAlert  tests: appointment-shift
inspNotifyBrett  L51356-51366  function async  calls: sendSMS, inspFmtEt, inspFmtEtTime, gmailSendEmail, inspAlert
inspIcsEsc  L51371-51371  function  tests: appointment-shift, insp-booking, str-cal-impersonate, str-cleaning (+2)
inspIcsStamp  L51372-51372  function  tests: appointment-shift, insp-booking
inspIcsFold  L51373-51373  function  tests: appointment-shift, insp-booking
inspSenderAddr  L51374-51374  function  tests: appointment-shift
inspIcs  L51376-51392  function  calls: inspIcsStamp, inspIcsEsc, inspBookUrl  tests: appointment-shift, insp-booking
inspGoogleCalUrl  L51393-51397  function  calls: inspIcsStamp, inspBookUrl  tests: appointment-shift, insp-booking
inspB64Wrapped  L51398-51398  function  calls: _utf8B64url  tests: insp-booking
inspBuildInviteMime  L51400-51409  function  calls: inspB64Wrapped  tests: insp-booking
inspSendPartnerEmail  L51410-51421  function async  calls: gmailSendEmail, demoGuardEmail, isStaging, gmailAccessToken, inspBuildInviteMime, inspSenderAddr, _utf8B64url  tests: appointment-shift, demo-guard, insp-booking
inspPartnerEmailHtml  L51422-51430  function  calls: esc, btn, inspGoogleCalUrl
inspNotifyPartner  L51431-51455  function async  calls: inspFmtEt, inspFmtEtTime, inspBookUrl, sendSMS, gmailSendEmail, inspPartnerEmailHtml, inspSendPartnerEmail, inspIcs, inspSenderAddr, plain, inspAlert  tests: insp-booking
inspBookingByManage  L51456-51460  function async  tabs: Insp_Bookings  calls: fetchTab  tests: insp-booking
inspBookStatus  L51461-51465  function async  calls: inspBookingByManage, json, inspPublicBooking
inspBookMine  L51468-51478  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspPublicBooking, inspBookUrl  tests: insp-booking
inspBookIcs  L51480-51485  function async  calls: inspBookingByManage, json, inspIcs  tests: insp-booking
inspBookCancel  L51486-51494  function async  calls: inspBookingByManage, json, inspFinishBooking, inspHandleErr
inspApprovalInfo  L51496-51510  function async  tabs: Insp_Bookings  calls: inspVerifyApproveToken, json, fetchTab, inspFindConflicts, fetchConfig, inspStrBookingConflict, inspAdminBooking
