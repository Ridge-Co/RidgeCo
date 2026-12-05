# worker-13 - worker.js lines 49065-51506
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

strDeliverAlerts  L49065-49083  function async  tabs: STR_Alerts  calls: strDaysBetween, inspEtDate, strBrettSmsOk, strSendBrett, strSystemAlert, strSetRow, strErrText
strEvalAlerts  L49085-49113  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strFmtDate, strTriedLine, strBackupLine, strBackupPicture, strRaiseAlert, strSetRow, strSendBrett, strErrText
strTokens  L49116-49119  function  calls: inspEtDate, strTodayLines, strFmtDate, strNextLine, strCleanerUrl
strCleanerUrl  L49120-49120  function
strRenderText  L49121-49126  function async  calls: getMessageTemplate, strErrText, renderTemplate
strTextCleaner  L49128-49128  function async  calls: strSendCleanerText, strRenderText
strSendCleanerText  L49130-49145  function async  calls: normalizePhone, smsGatedSend, strErrText
strSetOffer  L49146-49146  function async  tabs: STR_Offers  calls: strSetRow
strSetTurnover  L49147-49147  function async  tabs: STR_Turnovers  calls: strSetRow
strAdvanceTask  L49150-49221  function async  tabs: STR_Offers  calls: strRowToTask, inspEtDate, strIsPendRow, strSetOffer, strLog, strSystemAlert, strPendActive, strNextCleaner, strSetTurnover, strInSendWindow, strWindowText, strDaysBetween (+12)
strFirst  L49224-49224  function
strComputeViews  L49225-49233  function  calls: inspEtDate, strRowToTask, strExternalCover, strFirst
strSendFilledText  L49238-49246  function async  calls: strSetOffer, strTextCleaner, strTokens, strRowToTask, strCleanerUrl, strLog
strNotifyFilled  L49247-49258  function async  calls: strSetOffer, strInSendWindow, strSendFilledText, strErrText
strFilledCatchUp  L49259-49268  function async  calls: strInSendWindow, strSetOffer, strSendFilledText, strErrText
strAssign  L49270-49284  function async  tabs: STR_Turnovers  calls: invalidateTabCache, fetchTab, strErr, strFirst, strSetTurnover, strSetOffer, strLog
strAfterAssign  L49286-49305  function async  calls: strRowToTask, strNotifyFilled, strInSendWindow, strTextCleaner, strTokens, strComputeViews, strIcsForCleaner, strEsc, strFirst, strFmtDate, strNextDate, strCleanerUrl (+4)
strB64  L49306-49306  function  calls: _utf8B64url
strEsc  L49307-49307  function
strIcsForCleaner  L49308-49319  function  calls: strCleanerUrl, inspEtDate, strNextDate, strIcs
strCancelAssignment  L49322-49333  function async  tabs: STR_Offers  calls: strRowToTask, strDaysBetween, inspEtDate, strSetTurnover, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strSetMark  L49334-49340  function async  tabs: STR_Availability  calls: strSetRow, strAddRow
strReconcileCalendar  L49343-49366  function async  calls: inspEtDate, strDesiredCalendar, strPendingDesired, inspStrEvDay, strPlanCalendar, inspCalStaged, strErrText, strCalFetch, strCalBody, strCalAccessAlert, strCalAccessResolve, strSystemAlert  tests: str-cal-impersonate
strCalAccessAlert  L49370-49373  function async  calls: strRaiseAlert, strErrText
strCalAccessResolve  L49374-49378  function async  tabs: STR_Alerts  calls: strSetRow, strErrText
strCheckoutTexts  L49380-49404  function async  calls: inspEtDate, inspEtWallToMs, strInSendWindow, strSetTurnover, strTextCleaner, strTokens, strLog, strSystemAlert, strErrText
strBudgetLeft  L49411-49411  function
strDefer  L49412-49412  function
strTick  L49413-49512  function async  tabs: STR_Turnovers  calls: fetchConfig, strSettings, strEnsureTabs, strLoad, strReadFeed, strErrText, strSystemAlert, inspEtDate, strBuildTasks, strAddRows, strRestoreCancelled, strIsHeld (+27)  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
schedRunStrCleaning  L49513-49520  function async  calls: schedStep, strTick, strSystemAlert, schedErrText  tests: str-cleaning
strHandleErr  L49523-49528  function async  calls: json, sheetsQuotaBusyError, strSystemAlert, strErrText  tests: needs-attention-oct22
strHandlerCtx  L49531-49536  function async  calls: fetchConfig, strSettings, strSheetsCount, strEnsureTabs, strLoad
strFindCleaner  L49537-49541  function
STR_BAD_LINK  L49542-49542  arrow  calls: json
strCleanerPage  L49546-49562  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, strComputeViews, strDaysBetween, strFmtDate, strNextDate, strPendingForCleaner, json, strFirst, strHandleErr  tests: str-cleaning, str-pending
strAlertsNow  L49566-49569  function async  calls: strEvalAlerts, strComputeViews, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strOfferRespond  L49570-49602  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, json, strPendingRespond, strRowToTask, strFmtDate, strSetOffer, strLog, strAdvanceTask, strErrText, strSystemAlert (+5)  tests: str-cleaning, str-pending
strCleanerMark  L49605-49645  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, json, strDaysBetween, strFmtDate, strSetMark, strLog, strPendingMarkOut, strSetOffer, strAdvanceTask (+9)  tests: str-cleaning, str-pending, str-swap-bulk
strCleanerCancel  L49648-49666  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strPendingRelease, strPendingAdvance, strAlertsNow, json, strFmtDate, strCancelAssignment, strAdvanceTask, strErrText, strSystemAlert (+1)  tests: str-cleaning, str-pending
strCleanerIcs  L49669-49674  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strIcsForCleaner, strComputeViews, strHandleErr  tests: str-cleaning, str-pending
strSettingsOut  L49677-49681  function  calls: strSettings  tests: str-cal-impersonate
strCleanerOut  L49682-49685  function  calls: strCleanerUrl
strAdminState  L49686-49702  function async  tabs: STR_Log  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, inspEtDate, strFmtDate, strDaysBetween, strNextDate, strBackupPicture, strBuildTasks, fetchTab, json (+6)  tests: str-cleaning, str-pending, str-swap-bulk
strPhone10  L49703-49703  function  calls: normalizePhone
strAdminCleanerSave  L49705-49737  function async  tabs: STR_Cleaner_Pool, STR_Cleaners, Vendors  calls: strHandlerCtx, json, strPhone10, normalizePhone, addRow, strErr, strAddRow, inspRandToken, inspEtDate, strSetRow, strLog, strLoad (+2)  tests: str-cleaning
strAdminNewLink  L49738-49745  function async  tabs: STR_Cleaners  calls: strHandlerCtx, json, strSetRow, inspRandToken, strLog, strLoad, strCleanerOut, strHandleErr
strAdminConfig  L49747-49767  function async  tabs: Config  calls: json, inspCalStaged, fetchConfig, getCalendarAccessToken, strCalCheckLog, strErrText, setConfigKey, strErr, invalidateTabCache, strSettingsOut, strHandleErr  tests: str-cal-impersonate, str-cleaning
strCalCheckLog  L49769-49772  function async  calls: logTelemetry, strErrText
strCalCheck  L49775-49798  function async  calls: strCalAs, strCalCheckLog, inspCalStaged, getCalendarAccessToken, strErrText, strCalFetch  tests: str-cal-impersonate
strAdminCalendarCheck  L49800-49809  function async  tabs: STR_Alerts  calls: fetchConfig, strCalCheck, strEnsureTabs, fetchTab, strSetRow, strErrText, json, strHandleErr  tests: str-cal-impersonate
strAdminAssign  L49811-49837  function async  calls: strHandlerCtx, json, strSetTurnover, strLog, strAssign, strAfterAssign, strEvalAlerts, strComputeViews, strDeliverAlerts, strErrText, strSystemAlert, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strAdminOfferNow  L49839-49854  function async  calls: strHandlerCtx, json, strSetOffer, strSetTurnover, strLog, strAdvanceTask, strHandleErr  tests: str-cleaning
strAdminAlertAck  L49855-49861  function async  tabs: STR_Alerts  calls: strHandlerCtx, json, strSetRow, strLog, strHandleErr  tests: str-cleaning
strAdminRun  L49863-49866  function async  calls: strTick, json, strHandleErr
strAdminPreview  L49867-49875  function async  calls: strHandlerCtx, inspAddDays, inspEtDate, strRenderText, strTokens, strDateList, json, strHandleErr  tests: str-cleaning
strDigestHtml  L49878-49888  function  calls: inspEtDate, strCleanerUrl, strDaysBetween, strEsc, strFmtDate, strFirst
strRunDigest  L49889-49910  function async  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, strIcsForCleaner, strDigestHtml, strFmtDate, inspEtDate, gmailSendEmailWithAttachment, strB64, gmailSendEmail, strSystemAlert  tests: str-cleaning, str-pending
schedRunStrDigest  L49911-49914  function async  calls: schedStep, strRunDigest  tests: str-cleaning
strHash  L49928-49928  function  tests: str-pending, str-swap-bulk
strCleanText  L49930-49930  function  tests: str-pending, str-swap-bulk
strNorm  L49931-49931  function
strMatchCleaner  L49933-49938  function  calls: strNorm  tests: str-pending, str-swap-bulk
strDateList  L49939-49939  function  calls: strFmtDate
strNextWindowOpenMs  L49941-49941  function  calls: inspEtDate, inspEtMinutes, inspEtWallToMs, inspAddDays
strReach  L49942-49942  function
strSendMode  L49943-49943  function
strOutboxDates  L49944-49944  function
strChangeId  L49945-49945  function
strExternalEvents  L49949-49959  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-pending, str-swap-bulk
strBatchSet  L49963-49988  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, col, fetchTab, strErrText  tests: str-pending, str-swap-bulk
strMarkBatch  L49991-50010  function async  tabs: STR_Availability  calls: strBatchSet, strErrText, strAddRows
strChangeReq  L50013-50038  function  calls: strErr, strDaysBetween
strCoverTitle  L50039-50039  arrow  calls: strDesiredCalendar
strChangeBuild  L50042-50163  function async  calls: inspEtDate, strErr, strFirst, inspStrEvDay, strSendMode, strInSendWindow, strNextWindowOpenMs, strComputeViews, strBuildTasks, strFmtDate, strDaysBetween, strExternalEvents (+8)
strRenderRecipient  L50165-50170  function async  calls: strRenderText, strTokens, strDateList, strFirst
strPlanPublic  L50171-50174  function
strChangeFeed  L50177-50180  function async  calls: strReadFeed, strErr, strErrText
strChangePreview  L50181-50187  function async  calls: strChangeReq, strHandlerCtx, strChangeFeed, strChangeBuild, strChangeId, json, strPlanPublic, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strSheetsCount  L50192-50192  function
strSubUsed  L50193-50193  function  calls: strSheetsCount
strRoom  L50194-50194  function  calls: strSubUsed
strFresh  L50195-50195  function async  calls: strLoad
strPause  L50201-50201  arrow
strPackItem  L50205-50211  function
strUnpackItem  L50212-50217  function
strNewState  L50218-50221  function
strCalManual  L50224-50224  arrow
strCalOps  L50225-50233  function  calls: strCalFetch, strNextDate, strCalBody
strOkItems  L50234-50234  arrow
strStageSheets  L50237-50282  function async  tabs: STR_Offers, STR_Turnovers  calls: strPause, invalidateTabCache, fetchTab, fail, strBatchSet, strErrText, strAddRows, strMarkBatch, strGiveUpUnverified
strGiveUpUnverified  L50284-50296  function
strStageAudit  L50299-50304  function async  tabs: STR_Log  calls: strAddRows, strErrText
strStageCalendar  L50307-50356  function async  calls: strOkItems, strCalOps, strSubUsed, strErrText, strReadCleaningCal, inspStrEvDay
strStageQueue  L50359-50385  function async  tabs: STR_Outbox  calls: strOkItems, strInSendWindow, strNextWindowOpenMs, strRenderRecipient, strAddRows, strErrText
strStageSend  L50388-50394  function async  calls: strFresh, strOutboxDrain, strInSendWindow
strSwapEmail  L50397-50406  function async  calls: strComputeViews, strIcsForCleaner, strEsc, strFmtDate, strNextDate, strFirst, strCleanerUrl, gmailSendEmailWithAttachment, strB64, strErrText
strStageEmail  L50407-50414  function async  calls: strOkItems, strFresh, strSwapEmail
strStageAlerts  L50417-50425  function async  calls: strOkItems, strFresh, strAlertsNow
strChangeSummaryText  L50428-50442  function
strByIdAsc  L50443-50443  arrow
strReplay  L50444-50448  function  calls: json
strChangeApply  L50449-50479  function async  tabs: STR_Changes  calls: strErr, strHandlerCtx, fetchTab, strChangeContinue, strReplay, strChangeReq, strChangeFeed, strChangeBuild, strCleanText, strAddRow, strNewState, strSetRow (+2)  tests: str-pending, str-swap-bulk
strChangeContinue  L50480-50513  function async  tabs: STR_Changes  calls: strErr, strErrText, strRoom, strStageFinish, strGiveUpUnverified, json, strSetRow
strStageFinish  L50514-50546  function async  tabs: STR_Changes, STR_Log  calls: strFresh, strFmtDate, inspEtDate, strChangeSummaryText, logTelemetry, strSystemAlert, strAddRows, strErrText, strSetRow
strOutboxDrain  L50550-50572  function async  tabs: STR_Outbox  calls: strInSendWindow, strSystemAlert, strRoom, strSetRow, strSendCleanerText, strLog, strErrText  tests: str-pending, str-swap-bulk
strIsPendRow  L50582-50582  function
strPendActive  L50583-50583  function
strPendKey  L50584-50584  function
strManualHold  L50585-50585  function
strPendFillLink  L50586-50586  function
strLiveOffer  L50587-50587  function
strPendingStatus  L50590-50603  function  calls: strFirst, strLiveOffer
strPendingPublic  L50604-50614  function  calls: inspEtDate, strPendingStatus, strPendActive, strNextCleaner, strLiveOffer, strFmtDate, strDaysBetween, strFirst, strInSendWindow, strBackupPicture
strPendingDesired  L50617-50625  function  calls: strFirst
strPendingAlerts  L50629-50644  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strTriedLine, strFmtDate, strRaiseAlert, strPendActive, strSetRow, strErrText
strPendingConvert  L50652-50698  function async  tabs: STR_Offers  calls: strFmtDate, strPendActive, strSetTurnover, strLog, strFirst, strAssign, strRaiseAlert, strSetOffer, strAddRow
strPendingCalFix  L50702-50730  function async  calls: strSetTurnover, inspCalStaged, strCalFetch, strErr, strFmtDate, strDesiredCalendar, inspEtDate, strCalBody
strPendingSendText  L50733-50752  function async  calls: strSystemAlert, strFmtDate, strFirst, strSetTurnover, strLog, strInSendWindow, strReach, strSendCleanerText, strTextCleaner, strTokens, strRowToTask
strPendingSendMail  L50753-50765  function async  calls: strSetTurnover, strSwapEmail, strLog, strSystemAlert
strPendingDrain  L50768-50780  function async  calls: strBudgetLeft, strDefer, strRoom, strPendingSendText, strErrText, strSystemAlert, strPendingSendMail, strPendingCalFix, strFmtDate
strPendingExpire  L50783-50791  function async  calls: strPendActive, strSetOffer, strSetTurnover, strLog
strPendingTick  L50794-50826  function async  calls: inspEtDate, strPendingExpire, strErrText, strManualHold, strBudgetLeft, strDefer, strPendingConvert, strFmtDate, strSystemAlert, strDaysBetween, strRaiseAlert, strPendingDrain (+1)
strPendingRelease  L50829-50841  function async  tabs: STR_Offers  calls: strDaysBetween, inspEtDate, strSetTurnover, strSetOffer, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strPendingAdvance  L50843-50846  function async  calls: strSubUsed, strAdvanceTask, strErrText, strSystemAlert
strPendingMarkOut  L50848-50856  function async  calls: strPendActive, strPendingRelease, strPendingAdvance, strSetOffer, strRoom, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strPendingRespond  L50858-50898  function async  tabs: STR_Turnovers  calls: strFmtDate, strPendActive, json, strSetOffer, strLog, strPendingAdvance, strAlertsNow, invalidateTabCache, fetchTab, strSetTurnover, strErr, strTextCleaner (+8)
strPendingPlan  L50901-50931  function async  calls: inspEtDate, strCleanText, strErr, strFmtDate, strDaysBetween, strPendActive, strPendingStatus, strReadFeed, strBuildTasks, strExternalCover, strErrText, strPendKey (+6)
strAdminPendingPreview  L50932-50935  function async  calls: strHandlerCtx, strPendingPlan, json, strHandleErr  tests: str-pending
strAdminPendingCreate  L50936-50957  function async  tabs: STR_Turnovers  calls: strHandlerCtx, strPendingPlan, strErr, strCleanText, strAddRow, invalidateTabCache, fetchTab, strIsPendRow, strPendActive, strSetTurnover, json, strLog (+7)  tests: str-pending
strPendingCreateMessage  L50958-50966  function
strAdminPendingSendNow  L50968-50979  function async  calls: strHandlerCtx, strPendActive, json, strFirst, strSetOffer, strLog, strAdvanceTask, strAlertsNow, strPendingStatus, strHandleErr  tests: str-pending
strAdminPendingCancel  L50981-51003  function async  calls: strHandlerCtx, json, strPendActive, strPendingStatus, strReach, strRenderText, strTokens, strRowToTask, strFirst, strInSendWindow, strCleanText, strErr (+8)  tests: str-pending
strAdminPendingConvert  L51006-51028  function async  tabs: STR_Turnovers  calls: strHandlerCtx, json, strPendActive, strPendingStatus, inspEtDate, inspAddDays, strAddRow, strLog, strSetTurnover, strPendingConvert, strPendingDrain, strRoom (+4)  tests: str-pending
strPendingForCleaner  L51031-51040  function  calls: strPendActive, strDaysBetween, strFmtDate
strPendingBoard  L51041-51043  function  calls: strPendActive, strPendingPublic
inspEnsureTabsOnce  L51049-51049  function async  calls: ensureInspTabs  tests: appointment-shift
inspRandToken  L51050-51050  function  calls: _b64urlBytes  tests: appointment-shift, insp-billing, str-cal-impersonate, str-cleaning (+2)
inspApproveToken  L51051-51051  function async  calls: _hmac
inspVerifyApproveToken  L51052-51057  function async  calls: inspApproveToken
inspBookUrl  L51058-51058  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspCustomerByToken  L51059-51063  function async  tabs: Insp_Customers  calls: fetchTab  tests: insp-booking
inspPublicBooking  L51064-51067  function  calls: inspFmtEt, inspFmtEtTime, inspGoogleCalUrl
inspCleanInput  L51068-51076  function  calls: inspErr
inspSizeVal  L51081-51090  function  calls: inspErr
inspCleanSize  L51091-51094  function  calls: inspSizeVal  tests: fi-visit-bookings
inspSizeText  L51096-51101  function  tests: appointment-shift, fi-visit-bookings
inspKeyMin  L51103-51103  function  tests: appointment-shift
inspPackSlackMin  L51104-51104  function  tests: insp-booking
inspBlockWindowEndMs  L51105-51105  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspDefaultBookByHours  L51106-51106  function  tests: insp-reopen-block
inspAvailability  L51108-51171  function async  tabs: Insp_Blackouts, Insp_Bookings, Insp_Open_Blocks  calls: inspEnsureTabsOnce, inspAlert, inspErr, inspGeocode, inspDurationMin, fetchConfig, inspStrClosedOrThrow, fetchTab, inspCalListEvents, inspEventsToBusy, inspEtWallToMs, inspBlockWindowEndMs (+6)
inspSlotOut  L51172-51172  function  calls: inspEtDate, inspFmtEtTime, inspFmtEt
inspHandleErr  L51173-51176  function  calls: json
inspBookInfo  L51179-51193  function async  tabs: Insp_Open_Blocks  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspEtDate, inspDefaultBookByHours, fetchConfig, inspBlockExpiryMs, inspFmtEtTime, inspEtWallToMs, inspBlockWindowEndMs, inspFmtEt (+2)
inspBookSlots  L51194-51203  function async  calls: inspCustomerByToken, json, inspCleanInput, inspAvailability, inspAlert, inspHandleErr
inspBookingWoInput  L51206-51212  function  calls: insbNormWO, inspErr  tests: insp-book-wo-optional
inspBookRequest  L51213-51302  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, inspCleanInput, inspCleanSize, normalizePhone, inspErr, inspBookingWoInput, insbEnsureColumns, fetchTab, insbNormWO, insbWoInUse, inspAvailability (+19)
inspReconcileKeyPickup  L51307-51350  function async  tabs: Insp_Bookings  calls: inspKeyMin, inspCalStaged, fetchTab, inspEtDate, inspEtWallToMs, inspCalFetch, inspFmtEtTime, inspEventsToBusy, inspCalListEvents, inspFmtEt, inspAlert  tests: appointment-shift
inspNotifyBrett  L51352-51362  function async  calls: sendSMS, inspFmtEt, inspFmtEtTime, gmailSendEmail, inspAlert
inspIcsEsc  L51367-51367  function  tests: appointment-shift, insp-booking, str-cal-impersonate, str-cleaning (+2)
inspIcsStamp  L51368-51368  function  tests: appointment-shift, insp-booking
inspIcsFold  L51369-51369  function  tests: appointment-shift, insp-booking
inspSenderAddr  L51370-51370  function  tests: appointment-shift
inspIcs  L51372-51388  function  calls: inspIcsStamp, inspIcsEsc, inspBookUrl  tests: appointment-shift, insp-booking
inspGoogleCalUrl  L51389-51393  function  calls: inspIcsStamp, inspBookUrl  tests: appointment-shift, insp-booking
inspB64Wrapped  L51394-51394  function  calls: _utf8B64url  tests: insp-booking
inspBuildInviteMime  L51396-51405  function  calls: inspB64Wrapped  tests: insp-booking
inspSendPartnerEmail  L51406-51417  function async  calls: gmailSendEmail, demoGuardEmail, isStaging, gmailAccessToken, inspBuildInviteMime, inspSenderAddr, _utf8B64url  tests: appointment-shift, demo-guard, insp-booking
inspPartnerEmailHtml  L51418-51426  function  calls: esc, btn, inspGoogleCalUrl
inspNotifyPartner  L51427-51451  function async  calls: inspFmtEt, inspFmtEtTime, inspBookUrl, sendSMS, gmailSendEmail, inspPartnerEmailHtml, inspSendPartnerEmail, inspIcs, inspSenderAddr, plain, inspAlert  tests: insp-booking
inspBookingByManage  L51452-51456  function async  tabs: Insp_Bookings  calls: fetchTab  tests: insp-booking
inspBookStatus  L51457-51461  function async  calls: inspBookingByManage, json, inspPublicBooking
inspBookMine  L51464-51474  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspPublicBooking, inspBookUrl  tests: insp-booking
inspBookIcs  L51476-51481  function async  calls: inspBookingByManage, json, inspIcs  tests: insp-booking
inspBookCancel  L51482-51490  function async  calls: inspBookingByManage, json, inspFinishBooking, inspHandleErr
inspApprovalInfo  L51492-51506  function async  tabs: Insp_Bookings  calls: inspVerifyApproveToken, json, fetchTab, inspFindConflicts, fetchConfig, inspStrBookingConflict, inspAdminBooking
