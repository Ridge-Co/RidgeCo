# worker-15 - worker.js lines 55509-57904
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

STR_BAD_LINK  L55509-55509  arrow  calls: json
strCleanerPage  L55513-55531  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, strComputeViews, strDaysBetween, strFmtDate, strNextDate, strPendingForCleaner, crewSwitchOn, json, strFirst (+1)  tests: str-cleaning, str-pending
strAlertsNow  L55535-55538  function async  calls: strEvalAlerts, strComputeViews, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strOfferRespond  L55539-55571  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, json, strPendingRespond, strRowToTask, strFmtDate, strSetOffer, strLog, strAdvanceTask, strErrText, strSystemAlert (+5)  tests: str-cleaning, str-pending
strCleanerMark  L55574-55614  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, json, strDaysBetween, strFmtDate, strSetMark, strLog, strPendingMarkOut, strSetOffer, strAdvanceTask (+9)  tests: str-cleaning, str-pending, str-swap-bulk
strCleanerCancel  L55617-55635  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strPendingRelease, strPendingAdvance, strAlertsNow, json, strFmtDate, strCancelAssignment, strAdvanceTask, strErrText, strSystemAlert (+1)  tests: str-cleaning, str-pending
strCleanerIcs  L55638-55643  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strIcsForCleaner, strComputeViews, strHandleErr  tests: str-cleaning, str-pending
strSettingsOut  L55646-55650  function  calls: strSettings  tests: str-cal-impersonate
strCleanerOut  L55651-55654  function  calls: strCleanerUrl
strAdminState  L55655-55671  function async  tabs: STR_Log  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, inspEtDate, strFmtDate, strDaysBetween, strNextDate, strBackupPicture, strIsHeld, strBuildTasks, fetchTab (+9)  tests: str-cleaning, str-pending, str-swap-bulk
strPhone10  L55672-55672  function  calls: normalizePhone
strAdminCleanerSave  L55674-55706  function async  tabs: STR_Cleaner_Pool, STR_Cleaners, Vendors  calls: strHandlerCtx, json, strPhone10, normalizePhone, addRow, strErr, strAddRow, inspRandToken, inspEtDate, strSetRow, strLog, strLoad (+2)  tests: str-cleaning
strAdminNewLink  L55707-55715  function async  tabs: STR_Cleaners  calls: strHandlerCtx, json, strSetRow, inspRandToken, strLog, crewForgetStr, strLoad, strCleanerOut, strHandleErr
strAdminConfig  L55717-55737  function async  tabs: Config  calls: json, inspCalStaged, fetchConfig, getCalendarAccessToken, strCalCheckLog, strErrText, setConfigKey, strErr, invalidateTabCache, strSettingsOut, strHandleErr  tests: str-cal-impersonate, str-cleaning
strCalCheckLog  L55739-55742  function async  calls: logTelemetry, strErrText
strCalCheck  L55745-55768  function async  calls: strCalAs, strCalCheckLog, inspCalStaged, getCalendarAccessToken, strErrText, strCalFetch  tests: str-cal-impersonate
strAdminCalendarCheck  L55770-55779  function async  tabs: STR_Alerts  calls: fetchConfig, strCalCheck, strEnsureTabs, fetchTab, strSetRow, strErrText, json, strHandleErr  tests: str-cal-impersonate
strAdminAssign  L55781-55807  function async  calls: strHandlerCtx, json, strSetTurnover, strLog, strAssign, strAfterAssign, strEvalAlerts, strComputeViews, strDeliverAlerts, strErrText, strSystemAlert, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strAdminOfferNow  L55809-55824  function async  calls: strHandlerCtx, json, strSetOffer, strSetTurnover, strLog, strAdvanceTask, strHandleErr  tests: str-cleaning
strAdminAlertAck  L55825-55831  function async  tabs: STR_Alerts  calls: strHandlerCtx, json, strSetRow, strLog, strHandleErr  tests: str-cleaning
strAdminRun  L55833-55836  function async  calls: strTick, json, strHandleErr
strAdminPreview  L55837-55845  function async  calls: strHandlerCtx, inspAddDays, inspEtDate, strRenderText, strTokens, strDateList, json, strHandleErr  tests: str-cleaning
strDigestHtml  L55848-55858  function  calls: inspEtDate, strCleanerUrl, strDaysBetween, strEsc, strFmtDate, strFirst
strRunDigest  L55859-55880  function async  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, strIcsForCleaner, strDigestHtml, strFmtDate, inspEtDate, gmailSendEmailWithAttachment, strB64, gmailSendEmail, strSystemAlert  tests: str-cleaning, str-pending
schedRunStrDigest  L55881-55884  function async  calls: schedStep, strRunDigest  tests: str-cleaning
strHash  L55898-55898  function  tests: str-pending, str-swap-bulk
strCleanText  L55900-55900  function  tests: str-pending, str-swap-bulk
strNorm  L55901-55901  function
strMatchCleaner  L55903-55908  function  calls: strNorm  tests: str-pending, str-swap-bulk
strDateList  L55909-55909  function  calls: strFmtDate
strNextWindowOpenMs  L55911-55911  function  calls: inspEtDate, inspEtMinutes, inspEtWallToMs, inspAddDays
strReach  L55912-55912  function
strSendMode  L55913-55913  function
strOutboxDates  L55914-55914  function
strChangeId  L55915-55915  function
strExternalEvents  L55919-55929  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-pending, str-swap-bulk
strBatchSet  L55933-55958  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, col, fetchTab, strErrText  tests: str-pending, str-swap-bulk
strMarkBatch  L55961-55980  function async  tabs: STR_Availability  calls: strBatchSet, strErrText, strAddRows
strChangeReq  L55983-56008  function  calls: strErr, strDaysBetween
strCoverTitle  L56009-56009  arrow  calls: strDesiredCalendar
strChangeBuild  L56012-56133  function async  calls: inspEtDate, strErr, strFirst, inspStrEvDay, strSendMode, strInSendWindow, strNextWindowOpenMs, strComputeViews, strBuildTasks, strFmtDate, strDaysBetween, strExternalEvents (+8)
strRenderRecipient  L56135-56140  function async  calls: strRenderText, strTokens, strDateList, strFirst
strPlanPublic  L56141-56144  function
strChangeFeed  L56147-56150  function async  calls: strReadFeed, strErr, strErrText
strChangePreview  L56151-56157  function async  calls: strChangeReq, strHandlerCtx, strChangeFeed, strChangeBuild, strChangeId, json, strPlanPublic, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strSheetsCount  L56162-56162  function
strSubUsed  L56163-56163  function  calls: strSheetsCount
strRoom  L56164-56164  function  calls: strSubUsed
strFresh  L56165-56165  function async  calls: strLoad
strPause  L56171-56171  arrow
strPackItem  L56175-56181  function
strUnpackItem  L56182-56187  function
strNewState  L56188-56191  function
strCalManual  L56194-56194  arrow
strCalOps  L56195-56203  function  calls: strCalFetch, strNextDate, strCalBody
strOkItems  L56204-56204  arrow
strStageSheets  L56207-56252  function async  tabs: STR_Offers, STR_Turnovers  calls: strPause, invalidateTabCache, fetchTab, fail, strBatchSet, strErrText, strAddRows, strMarkBatch, strGiveUpUnverified
strGiveUpUnverified  L56254-56266  function
strStageAudit  L56269-56274  function async  tabs: STR_Log  calls: strAddRows, strErrText
strStageCalendar  L56277-56326  function async  calls: strOkItems, strCalOps, strSubUsed, strErrText, strReadCleaningCal, inspStrEvDay
strStageQueue  L56329-56355  function async  tabs: STR_Outbox  calls: strOkItems, strInSendWindow, strNextWindowOpenMs, strRenderRecipient, strAddRows, strErrText
strStageSend  L56358-56364  function async  calls: strFresh, strOutboxDrain, strInSendWindow
strSwapEmail  L56367-56376  function async  calls: strComputeViews, strIcsForCleaner, strEsc, strFmtDate, strNextDate, strFirst, strCleanerUrl, gmailSendEmailWithAttachment, strB64, strErrText
strStageEmail  L56377-56384  function async  calls: strOkItems, strFresh, strSwapEmail
strStageAlerts  L56387-56395  function async  calls: strOkItems, strFresh, strAlertsNow
strChangeSummaryText  L56398-56412  function
strByIdAsc  L56413-56413  arrow
strReplay  L56414-56418  function  calls: json
strChangeApply  L56419-56449  function async  tabs: STR_Changes  calls: strErr, strHandlerCtx, fetchTab, strChangeContinue, strReplay, strChangeReq, strChangeFeed, strChangeBuild, strCleanText, strAddRow, strNewState, strSetRow (+2)  tests: str-pending, str-swap-bulk
strChangeContinue  L56450-56483  function async  tabs: STR_Changes  calls: strErr, strErrText, strRoom, strStageFinish, strGiveUpUnverified, json, strSetRow
strStageFinish  L56484-56516  function async  tabs: STR_Changes, STR_Log  calls: strFresh, strFmtDate, inspEtDate, strChangeSummaryText, logTelemetry, strSystemAlert, strAddRows, strErrText, strSetRow
strOutboxDrain  L56520-56542  function async  tabs: STR_Outbox  calls: strInSendWindow, strSystemAlert, strRoom, strSetRow, strSendCleanerText, strLog, strErrText  tests: str-pending, str-swap-bulk
strIsPendRow  L56552-56552  function
strPendActive  L56553-56553  function
strPendKey  L56554-56554  function
strManualHold  L56555-56555  function
strPendFillLink  L56556-56556  function
strLiveOffer  L56557-56557  function
strPendingStatus  L56560-56573  function  calls: strFirst, strLiveOffer
strPendingPublic  L56574-56584  function  calls: inspEtDate, strPendingStatus, strPendActive, strNextCleaner, strLiveOffer, strFmtDate, strDaysBetween, strFirst, strInSendWindow, strBackupPicture
strPendingDesired  L56587-56595  function  calls: strFirst
strPendingAlerts  L56599-56614  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strTriedLine, strFmtDate, strRaiseAlert, strPendActive, strSetRow, strErrText
strPendingConvert  L56622-56668  function async  tabs: STR_Offers  calls: strFmtDate, strPendActive, strSetTurnover, strLog, strFirst, strAssign, strRaiseAlert, strSetOffer, strAddRow
strPendingCalFix  L56672-56700  function async  calls: strSetTurnover, inspCalStaged, strCalFetch, strErr, strFmtDate, strDesiredCalendar, inspEtDate, strCalBody
strPendingSendText  L56703-56722  function async  calls: strSystemAlert, strFmtDate, strFirst, strSetTurnover, strLog, strInSendWindow, strReach, strSendCleanerText, strTextCleaner, strTokens, strRowToTask
strPendingSendMail  L56723-56735  function async  calls: strSetTurnover, strSwapEmail, strLog, strSystemAlert
strPendingDrain  L56738-56750  function async  calls: strBudgetLeft, strDefer, strRoom, strPendingSendText, strErrText, strSystemAlert, strPendingSendMail, strPendingCalFix, strFmtDate
strPendingExpire  L56753-56761  function async  calls: strPendActive, strSetOffer, strSetTurnover, strLog
strPendingTick  L56764-56796  function async  calls: inspEtDate, strPendingExpire, strErrText, strManualHold, strBudgetLeft, strDefer, strPendingConvert, strFmtDate, strSystemAlert, strDaysBetween, strRaiseAlert, strPendingDrain (+1)
strPendingRelease  L56799-56811  function async  tabs: STR_Offers  calls: strDaysBetween, inspEtDate, strSetTurnover, strSetOffer, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strPendingAdvance  L56813-56816  function async  calls: strSubUsed, strAdvanceTask, strErrText, strSystemAlert
strPendingMarkOut  L56818-56826  function async  calls: strPendActive, strPendingRelease, strPendingAdvance, strSetOffer, strRoom, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strPendingRespond  L56828-56868  function async  tabs: STR_Turnovers  calls: strFmtDate, strPendActive, json, strSetOffer, strLog, strPendingAdvance, strAlertsNow, invalidateTabCache, fetchTab, strSetTurnover, strErr, strTextCleaner (+8)
strPendingPlan  L56871-56901  function async  calls: inspEtDate, strCleanText, strErr, strFmtDate, strDaysBetween, strPendActive, strPendingStatus, strReadFeed, strBuildTasks, strExternalCover, strErrText, strPendKey (+6)
strAdminPendingPreview  L56902-56905  function async  calls: strHandlerCtx, strPendingPlan, json, strHandleErr  tests: str-pending
strAdminPendingCreate  L56906-56927  function async  tabs: STR_Turnovers  calls: strHandlerCtx, strPendingPlan, strErr, strCleanText, strAddRow, invalidateTabCache, fetchTab, strIsPendRow, strPendActive, strSetTurnover, json, strLog (+7)  tests: str-pending
strPendingCreateMessage  L56928-56936  function
strAdminPendingSendNow  L56938-56949  function async  calls: strHandlerCtx, strPendActive, json, strFirst, strSetOffer, strLog, strAdvanceTask, strAlertsNow, strPendingStatus, strHandleErr  tests: str-pending
strAdminPendingCancel  L56951-56973  function async  calls: strHandlerCtx, json, strPendActive, strPendingStatus, strReach, strRenderText, strTokens, strRowToTask, strFirst, strInSendWindow, strCleanText, strErr (+8)  tests: str-pending
strAdminPendingConvert  L56976-56998  function async  tabs: STR_Turnovers  calls: strHandlerCtx, json, strPendActive, strPendingStatus, inspEtDate, inspAddDays, strAddRow, strLog, strSetTurnover, strPendingConvert, strPendingDrain, strRoom (+4)  tests: str-pending
strPendingForCleaner  L57001-57010  function  calls: strPendActive, strDaysBetween, strFmtDate
strPendingBoard  L57011-57013  function  calls: strPendActive, strPendingPublic
inspEnsureTabsOnce  L57019-57019  function async  calls: ensureInspTabs  tests: appointment-shift
inspRandToken  L57020-57020  function  calls: _b64urlBytes  tests: appointment-shift, insp-billing, str-cal-impersonate, str-cleaning (+2)
inspApproveToken  L57021-57021  function async  calls: _hmac
inspVerifyApproveToken  L57022-57027  function async  calls: inspApproveToken
inspBookUrl  L57028-57028  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspCustomerByToken  L57029-57033  function async  tabs: Insp_Customers  calls: fetchTab  tests: insp-booking
inspPublicBooking  L57034-57037  function  calls: inspFmtEt, inspFmtEtTime, inspGoogleCalUrl
inspCleanInput  L57038-57046  function  calls: inspErr
inspSizeVal  L57051-57060  function  calls: inspErr
inspCleanSize  L57061-57064  function  calls: inspSizeVal  tests: fi-visit-bookings
inspSizeText  L57066-57071  function  calls: one  tests: appointment-shift, fi-visit-bookings
inspKeyMin  L57073-57073  function  tests: appointment-shift
inspPackSlackMin  L57074-57074  function  tests: insp-booking
inspBlockWindowEndMs  L57075-57075  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspDefaultBookByHours  L57076-57076  function  tests: insp-reopen-block
inspAvailability  L57078-57141  function async  tabs: Insp_Blackouts, Insp_Bookings, Insp_Open_Blocks  calls: inspEnsureTabsOnce, inspAlert, inspErr, inspGeocode, inspDurationMin, fetchConfig, inspStrClosedOrThrow, fetchTab, inspCalListEvents, inspEventsToBusy, inspEtWallToMs, inspBlockWindowEndMs (+6)
inspSlotOut  L57142-57142  function  calls: inspEtDate, inspFmtEtTime, inspFmtEt
inspHandleErr  L57143-57146  function  calls: json
inspBookInfo  L57149-57163  function async  tabs: Insp_Open_Blocks  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspEtDate, inspDefaultBookByHours, fetchConfig, inspBlockExpiryMs, inspFmtEtTime, inspEtWallToMs, inspBlockWindowEndMs, inspFmtEt (+2)
inspBookSlots  L57164-57173  function async  calls: inspCustomerByToken, json, inspCleanInput, inspAvailability, inspAlert, inspHandleErr
inspBookingWoInput  L57176-57182  function  calls: insbNormWO, inspErr  tests: insp-book-wo-optional
inspBookRequest  L57183-57272  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, inspCleanInput, inspCleanSize, normalizePhone, inspErr, inspBookingWoInput, insbEnsureColumns, fetchTab, insbNormWO, insbWoInUse, inspAvailability (+19)
inspReconcileKeyPickup  L57277-57320  function async  tabs: Insp_Bookings  calls: inspKeyMin, inspCalStaged, fetchTab, inspEtDate, inspEtWallToMs, inspCalFetch, inspFmtEtTime, inspEventsToBusy, inspCalListEvents, inspFmtEt, inspAlert  tests: appointment-shift
inspNotifyBrett  L57322-57332  function async  calls: sendSMS, inspFmtEt, inspFmtEtTime, gmailSendEmail, inspAlert
inspIcsEsc  L57337-57337  function  tests: appointment-shift, insp-booking, str-cal-impersonate, str-cleaning (+2)
inspIcsStamp  L57338-57338  function  tests: appointment-shift, insp-booking
inspIcsFold  L57339-57339  function  tests: appointment-shift, insp-booking
inspSenderAddr  L57340-57340  function  tests: appointment-shift
inspIcs  L57342-57358  function  calls: inspIcsStamp, inspIcsEsc, inspBookUrl  tests: appointment-shift, insp-booking
inspGoogleCalUrl  L57359-57363  function  calls: inspIcsStamp, inspBookUrl  tests: appointment-shift, insp-booking
inspB64Wrapped  L57364-57364  function  calls: _utf8B64url  tests: insp-booking
inspBuildInviteMime  L57366-57375  function  calls: inspB64Wrapped  tests: insp-booking
inspSendPartnerEmail  L57376-57387  function async  calls: gmailSendEmail, demoGuardEmail, isStaging, gmailAccessToken, inspBuildInviteMime, inspSenderAddr, _utf8B64url  tests: appointment-shift, demo-guard, insp-booking
inspPartnerEmailHtml  L57388-57396  function  calls: esc, btn, inspGoogleCalUrl
inspNotifyPartner  L57397-57421  function async  calls: inspFmtEt, inspFmtEtTime, inspBookUrl, sendSMS, gmailSendEmail, inspPartnerEmailHtml, inspSendPartnerEmail, inspIcs, inspSenderAddr, plain, inspAlert  tests: insp-booking
inspBookingByManage  L57422-57426  function async  tabs: Insp_Bookings  calls: fetchTab  tests: insp-booking
inspBookStatus  L57427-57431  function async  calls: inspBookingByManage, json, inspPublicBooking
inspBookMine  L57434-57444  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspPublicBooking, inspBookUrl  tests: insp-booking
inspBookIcs  L57446-57451  function async  calls: inspBookingByManage, json, inspIcs  tests: insp-booking
inspBookCancel  L57452-57460  function async  calls: inspBookingByManage, json, inspFinishBooking, inspHandleErr
inspApprovalInfo  L57462-57476  function async  tabs: Insp_Bookings  calls: inspVerifyApproveToken, json, fetchTab, inspFindConflicts, fetchConfig, inspStrBookingConflict, inspAdminBooking
inspApprovalDecide  L57477-57483  function async  calls: inspVerifyApproveToken, json, inspBookingDecide, inspHandleErr
inspAdminBooking  L57484-57488  function  calls: inspFmtEt, inspFmtEtTime  tests: insp-billing
inspConflictsFrom  L57494-57505  function  calls: inspFmtEt, inspFmtEtTime, inspEventsToBusy  tests: appointment-shift, insp-booking
inspFindConflicts  L57506-57508  function async  calls: inspConflictsFrom, inspCalListEvents  tests: insp-booking
inspBookingDecide  L57509-57528  function async  tabs: Insp_Bookings  calls: json, fetchTab, inspAdminBooking, inspFindConflicts, fetchConfig, inspAlert, inspStrBookingConflict, shiftOverlaps, shiftOccupied, shiftRange, inspFinishBooking  tests: insp-booking
inspFinishBooking  L57530-57564  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, inspCalStaged, inspCalFetch, inspBookingEventBody, inspAlert, updateRow, inspNotifyPartner, fetchTab, inspReconcileKeyPickup, inspEtDate, inspNotifyBrett, inspFmtEt (+2)
shiftQuarterUp  L57587-57587  function  tests: appointment-shift
shiftNum  L57588-57588  function
shiftDayLabel  L57589-57589  function
shiftRange  L57590-57590  function  calls: inspFmtEtTime
shiftParseWindow  L57593-57598  function  calls: inspParseHHMM  tests: appointment-shift
shiftHhmm  L57599-57599  function  calls: inspEtMinutes  tests: appointment-shift
shiftFmtClock  L57600-57600  function
shiftFormatWindow  L57601-57601  function  calls: shiftFmtClock  tests: appointment-shift
shiftHash  L57602-57602  function
shiftRelayPlan  L57609-57633  function  calls: shiftNum, shiftQuarterUp  tests: appointment-shift
shiftLatePlan  L57635-57649  function  tests: appointment-shift
shiftFinalOverlaps  L57651-57655  function  tests: appointment-shift
shiftOccupied  L57659-57676  function  tests: appointment-shift
shiftOverlaps  L57677-57677  function  tests: appointment-shift
shiftTokenState  L57679-57684  function  tests: appointment-shift
shiftReminderStage  L57686-57693  function  tests: appointment-shift
shiftPlanId  L57695-57697  function  calls: shiftHash  tests: appointment-shift
shiftEmailDraft  L57700-57714  function  calls: shiftDayLabel, shiftRange  tests: appointment-shift
shiftEmailValidate  L57716-57726  function  tests: appointment-shift
shiftEmailRender  L57728-57745  function  calls: esc, btn  tests: appointment-shift
shiftTenantText  L57747-57749  function  calls: shiftDayLabel  tests: appointment-shift
shiftAddrKey  L57751-57756  function  tests: appointment-shift
shiftCfgEmail  L57758-57758  function
shiftCfgName  L57759-57759  function
shiftEmailIntro  L57761-57764  function  calls: shiftDayLabel
shiftInput  L57765-57774  function  calls: inspErr  tests: appointment-shift
shiftReadTab  L57775-57781  function async  calls: fetchTab, isMissingTabError, inspErr
shiftCollect  L57783-57816  function async  tabs: Deliveries, Insp_Bookings, Insp_Customers, Properties, Vendors, Work_Orders  calls: inspEnsureTabsOnce, inspErr, shiftReadTab, inspEtDate, shiftNum, shiftParseWindow, woJobLabel, inspEtWallToMs  tests: appointment-shift
shiftPlan  L57818-57855  function  calls: inspEtWallToMs, inspDurationMin, shiftRelayPlan, shiftLatePlan, shiftHhmm, shiftRange, shiftFormatWindow, inspEtMinutes, inspEtDate  tests: appointment-shift
shiftAnnotate  L57857-57877  function async  calls: shiftFinalOverlaps, shiftOccupied, shiftOverlaps, shiftRange, inspCalListEvents, inspConflictsFrom
shiftTenantTargets  L57879-57892  function async  tabs: Insp_Properties, Insp_Units, Tenants  calls: fetchTab, shiftAddrKey, normalizePhone, tenantForQueuedText  tests: appointment-shift
shiftSummary  L57893-57902  function  calls: shiftCfgNameOf
shiftCfgNameOf  L57903-57903  function
shiftPublicItem  L57904-57904  arrow
