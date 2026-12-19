# worker-14 - worker.js lines 51669-54194
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

strAdminPreview  L51669-51677  function async  calls: strHandlerCtx, inspAddDays, inspEtDate, strRenderText, strTokens, strDateList, json, strHandleErr  tests: str-cleaning
strDigestHtml  L51680-51690  function  calls: inspEtDate, strCleanerUrl, strDaysBetween, strEsc, strFmtDate, strFirst
strRunDigest  L51691-51712  function async  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, strIcsForCleaner, strDigestHtml, strFmtDate, inspEtDate, gmailSendEmailWithAttachment, strB64, gmailSendEmail, strSystemAlert  tests: str-cleaning, str-pending
schedRunStrDigest  L51713-51716  function async  calls: schedStep, strRunDigest  tests: str-cleaning
strHash  L51730-51730  function  tests: str-pending, str-swap-bulk
strCleanText  L51732-51732  function  tests: str-pending, str-swap-bulk
strNorm  L51733-51733  function
strMatchCleaner  L51735-51740  function  calls: strNorm  tests: str-pending, str-swap-bulk
strDateList  L51741-51741  function  calls: strFmtDate
strNextWindowOpenMs  L51743-51743  function  calls: inspEtDate, inspEtMinutes, inspEtWallToMs, inspAddDays
strReach  L51744-51744  function
strSendMode  L51745-51745  function
strOutboxDates  L51746-51746  function
strChangeId  L51747-51747  function
strExternalEvents  L51751-51761  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-pending, str-swap-bulk
strBatchSet  L51765-51790  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, col, fetchTab, strErrText  tests: str-pending, str-swap-bulk
strMarkBatch  L51793-51812  function async  tabs: STR_Availability  calls: strBatchSet, strErrText, strAddRows
strChangeReq  L51815-51840  function  calls: strErr, strDaysBetween
strCoverTitle  L51841-51841  arrow  calls: strDesiredCalendar
strChangeBuild  L51844-51965  function async  calls: inspEtDate, strErr, strFirst, inspStrEvDay, strSendMode, strInSendWindow, strNextWindowOpenMs, strComputeViews, strBuildTasks, strFmtDate, strDaysBetween, strExternalEvents (+8)
strRenderRecipient  L51967-51972  function async  calls: strRenderText, strTokens, strDateList, strFirst
strPlanPublic  L51973-51976  function
strChangeFeed  L51979-51982  function async  calls: strReadFeed, strErr, strErrText
strChangePreview  L51983-51989  function async  calls: strChangeReq, strHandlerCtx, strChangeFeed, strChangeBuild, strChangeId, json, strPlanPublic, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strSheetsCount  L51994-51994  function
strSubUsed  L51995-51995  function  calls: strSheetsCount
strRoom  L51996-51996  function  calls: strSubUsed
strFresh  L51997-51997  function async  calls: strLoad
strPause  L52003-52003  arrow
strPackItem  L52007-52013  function
strUnpackItem  L52014-52019  function
strNewState  L52020-52023  function
strCalManual  L52026-52026  arrow
strCalOps  L52027-52035  function  calls: strCalFetch, strNextDate, strCalBody
strOkItems  L52036-52036  arrow
strStageSheets  L52039-52084  function async  tabs: STR_Offers, STR_Turnovers  calls: strPause, invalidateTabCache, fetchTab, fail, strBatchSet, strErrText, strAddRows, strMarkBatch, strGiveUpUnverified
strGiveUpUnverified  L52086-52098  function
strStageAudit  L52101-52106  function async  tabs: STR_Log  calls: strAddRows, strErrText
strStageCalendar  L52109-52158  function async  calls: strOkItems, strCalOps, strSubUsed, strErrText, strReadCleaningCal, inspStrEvDay
strStageQueue  L52161-52187  function async  tabs: STR_Outbox  calls: strOkItems, strInSendWindow, strNextWindowOpenMs, strRenderRecipient, strAddRows, strErrText
strStageSend  L52190-52196  function async  calls: strFresh, strOutboxDrain, strInSendWindow
strSwapEmail  L52199-52208  function async  calls: strComputeViews, strIcsForCleaner, strEsc, strFmtDate, strNextDate, strFirst, strCleanerUrl, gmailSendEmailWithAttachment, strB64, strErrText
strStageEmail  L52209-52216  function async  calls: strOkItems, strFresh, strSwapEmail
strStageAlerts  L52219-52227  function async  calls: strOkItems, strFresh, strAlertsNow
strChangeSummaryText  L52230-52244  function
strByIdAsc  L52245-52245  arrow
strReplay  L52246-52250  function  calls: json
strChangeApply  L52251-52281  function async  tabs: STR_Changes  calls: strErr, strHandlerCtx, fetchTab, strChangeContinue, strReplay, strChangeReq, strChangeFeed, strChangeBuild, strCleanText, strAddRow, strNewState, strSetRow (+2)  tests: str-pending, str-swap-bulk
strChangeContinue  L52282-52315  function async  tabs: STR_Changes  calls: strErr, strErrText, strRoom, strStageFinish, strGiveUpUnverified, json, strSetRow
strStageFinish  L52316-52348  function async  tabs: STR_Changes, STR_Log  calls: strFresh, strFmtDate, inspEtDate, strChangeSummaryText, logTelemetry, strSystemAlert, strAddRows, strErrText, strSetRow
strOutboxDrain  L52352-52374  function async  tabs: STR_Outbox  calls: strInSendWindow, strSystemAlert, strRoom, strSetRow, strSendCleanerText, strLog, strErrText  tests: str-pending, str-swap-bulk
strIsPendRow  L52384-52384  function
strPendActive  L52385-52385  function
strPendKey  L52386-52386  function
strManualHold  L52387-52387  function
strPendFillLink  L52388-52388  function
strLiveOffer  L52389-52389  function
strPendingStatus  L52392-52405  function  calls: strFirst, strLiveOffer
strPendingPublic  L52406-52416  function  calls: inspEtDate, strPendingStatus, strPendActive, strNextCleaner, strLiveOffer, strFmtDate, strDaysBetween, strFirst, strInSendWindow, strBackupPicture
strPendingDesired  L52419-52427  function  calls: strFirst
strPendingAlerts  L52431-52446  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strTriedLine, strFmtDate, strRaiseAlert, strPendActive, strSetRow, strErrText
strPendingConvert  L52454-52500  function async  tabs: STR_Offers  calls: strFmtDate, strPendActive, strSetTurnover, strLog, strFirst, strAssign, strRaiseAlert, strSetOffer, strAddRow
strPendingCalFix  L52504-52532  function async  calls: strSetTurnover, inspCalStaged, strCalFetch, strErr, strFmtDate, strDesiredCalendar, inspEtDate, strCalBody
strPendingSendText  L52535-52554  function async  calls: strSystemAlert, strFmtDate, strFirst, strSetTurnover, strLog, strInSendWindow, strReach, strSendCleanerText, strTextCleaner, strTokens, strRowToTask
strPendingSendMail  L52555-52567  function async  calls: strSetTurnover, strSwapEmail, strLog, strSystemAlert
strPendingDrain  L52570-52582  function async  calls: strBudgetLeft, strDefer, strRoom, strPendingSendText, strErrText, strSystemAlert, strPendingSendMail, strPendingCalFix, strFmtDate
strPendingExpire  L52585-52593  function async  calls: strPendActive, strSetOffer, strSetTurnover, strLog
strPendingTick  L52596-52628  function async  calls: inspEtDate, strPendingExpire, strErrText, strManualHold, strBudgetLeft, strDefer, strPendingConvert, strFmtDate, strSystemAlert, strDaysBetween, strRaiseAlert, strPendingDrain (+1)
strPendingRelease  L52631-52643  function async  tabs: STR_Offers  calls: strDaysBetween, inspEtDate, strSetTurnover, strSetOffer, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strPendingAdvance  L52645-52648  function async  calls: strSubUsed, strAdvanceTask, strErrText, strSystemAlert
strPendingMarkOut  L52650-52658  function async  calls: strPendActive, strPendingRelease, strPendingAdvance, strSetOffer, strRoom, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strPendingRespond  L52660-52700  function async  tabs: STR_Turnovers  calls: strFmtDate, strPendActive, json, strSetOffer, strLog, strPendingAdvance, strAlertsNow, invalidateTabCache, fetchTab, strSetTurnover, strErr, strTextCleaner (+8)
strPendingPlan  L52703-52733  function async  calls: inspEtDate, strCleanText, strErr, strFmtDate, strDaysBetween, strPendActive, strPendingStatus, strReadFeed, strBuildTasks, strExternalCover, strErrText, strPendKey (+6)
strAdminPendingPreview  L52734-52737  function async  calls: strHandlerCtx, strPendingPlan, json, strHandleErr  tests: str-pending
strAdminPendingCreate  L52738-52759  function async  tabs: STR_Turnovers  calls: strHandlerCtx, strPendingPlan, strErr, strCleanText, strAddRow, invalidateTabCache, fetchTab, strIsPendRow, strPendActive, strSetTurnover, json, strLog (+7)  tests: str-pending
strPendingCreateMessage  L52760-52768  function
strAdminPendingSendNow  L52770-52781  function async  calls: strHandlerCtx, strPendActive, json, strFirst, strSetOffer, strLog, strAdvanceTask, strAlertsNow, strPendingStatus, strHandleErr  tests: str-pending
strAdminPendingCancel  L52783-52805  function async  calls: strHandlerCtx, json, strPendActive, strPendingStatus, strReach, strRenderText, strTokens, strRowToTask, strFirst, strInSendWindow, strCleanText, strErr (+8)  tests: str-pending
strAdminPendingConvert  L52808-52830  function async  tabs: STR_Turnovers  calls: strHandlerCtx, json, strPendActive, strPendingStatus, inspEtDate, inspAddDays, strAddRow, strLog, strSetTurnover, strPendingConvert, strPendingDrain, strRoom (+4)  tests: str-pending
strPendingForCleaner  L52833-52842  function  calls: strPendActive, strDaysBetween, strFmtDate
strPendingBoard  L52843-52845  function  calls: strPendActive, strPendingPublic
inspEnsureTabsOnce  L52851-52851  function async  calls: ensureInspTabs  tests: appointment-shift
inspRandToken  L52852-52852  function  calls: _b64urlBytes  tests: appointment-shift, insp-billing, str-cal-impersonate, str-cleaning (+2)
inspApproveToken  L52853-52853  function async  calls: _hmac
inspVerifyApproveToken  L52854-52859  function async  calls: inspApproveToken
inspBookUrl  L52860-52860  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspCustomerByToken  L52861-52865  function async  tabs: Insp_Customers  calls: fetchTab  tests: insp-booking
inspPublicBooking  L52866-52869  function  calls: inspFmtEt, inspFmtEtTime, inspGoogleCalUrl
inspCleanInput  L52870-52878  function  calls: inspErr
inspSizeVal  L52883-52892  function  calls: inspErr
inspCleanSize  L52893-52896  function  calls: inspSizeVal  tests: fi-visit-bookings
inspSizeText  L52898-52903  function  tests: appointment-shift, fi-visit-bookings
inspKeyMin  L52905-52905  function  tests: appointment-shift
inspPackSlackMin  L52906-52906  function  tests: insp-booking
inspBlockWindowEndMs  L52907-52907  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspDefaultBookByHours  L52908-52908  function  tests: insp-reopen-block
inspAvailability  L52910-52973  function async  tabs: Insp_Blackouts, Insp_Bookings, Insp_Open_Blocks  calls: inspEnsureTabsOnce, inspAlert, inspErr, inspGeocode, inspDurationMin, fetchConfig, inspStrClosedOrThrow, fetchTab, inspCalListEvents, inspEventsToBusy, inspEtWallToMs, inspBlockWindowEndMs (+6)
inspSlotOut  L52974-52974  function  calls: inspEtDate, inspFmtEtTime, inspFmtEt
inspHandleErr  L52975-52978  function  calls: json
inspBookInfo  L52981-52995  function async  tabs: Insp_Open_Blocks  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspEtDate, inspDefaultBookByHours, fetchConfig, inspBlockExpiryMs, inspFmtEtTime, inspEtWallToMs, inspBlockWindowEndMs, inspFmtEt (+2)
inspBookSlots  L52996-53005  function async  calls: inspCustomerByToken, json, inspCleanInput, inspAvailability, inspAlert, inspHandleErr
inspBookingWoInput  L53008-53014  function  calls: insbNormWO, inspErr  tests: insp-book-wo-optional
inspBookRequest  L53015-53104  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, inspCleanInput, inspCleanSize, normalizePhone, inspErr, inspBookingWoInput, insbEnsureColumns, fetchTab, insbNormWO, insbWoInUse, inspAvailability (+19)
inspReconcileKeyPickup  L53109-53152  function async  tabs: Insp_Bookings  calls: inspKeyMin, inspCalStaged, fetchTab, inspEtDate, inspEtWallToMs, inspCalFetch, inspFmtEtTime, inspEventsToBusy, inspCalListEvents, inspFmtEt, inspAlert  tests: appointment-shift
inspNotifyBrett  L53154-53164  function async  calls: sendSMS, inspFmtEt, inspFmtEtTime, gmailSendEmail, inspAlert
inspIcsEsc  L53169-53169  function  tests: appointment-shift, insp-booking, str-cal-impersonate, str-cleaning (+2)
inspIcsStamp  L53170-53170  function  tests: appointment-shift, insp-booking
inspIcsFold  L53171-53171  function  tests: appointment-shift, insp-booking
inspSenderAddr  L53172-53172  function  tests: appointment-shift
inspIcs  L53174-53190  function  calls: inspIcsStamp, inspIcsEsc, inspBookUrl  tests: appointment-shift, insp-booking
inspGoogleCalUrl  L53191-53195  function  calls: inspIcsStamp, inspBookUrl  tests: appointment-shift, insp-booking
inspB64Wrapped  L53196-53196  function  calls: _utf8B64url  tests: insp-booking
inspBuildInviteMime  L53198-53207  function  calls: inspB64Wrapped  tests: insp-booking
inspSendPartnerEmail  L53208-53219  function async  calls: gmailSendEmail, demoGuardEmail, isStaging, gmailAccessToken, inspBuildInviteMime, inspSenderAddr, _utf8B64url  tests: appointment-shift, demo-guard, insp-booking
inspPartnerEmailHtml  L53220-53228  function  calls: esc, btn, inspGoogleCalUrl
inspNotifyPartner  L53229-53253  function async  calls: inspFmtEt, inspFmtEtTime, inspBookUrl, sendSMS, gmailSendEmail, inspPartnerEmailHtml, inspSendPartnerEmail, inspIcs, inspSenderAddr, plain, inspAlert  tests: insp-booking
inspBookingByManage  L53254-53258  function async  tabs: Insp_Bookings  calls: fetchTab  tests: insp-booking
inspBookStatus  L53259-53263  function async  calls: inspBookingByManage, json, inspPublicBooking
inspBookMine  L53266-53276  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspPublicBooking, inspBookUrl  tests: insp-booking
inspBookIcs  L53278-53283  function async  calls: inspBookingByManage, json, inspIcs  tests: insp-booking
inspBookCancel  L53284-53292  function async  calls: inspBookingByManage, json, inspFinishBooking, inspHandleErr
inspApprovalInfo  L53294-53308  function async  tabs: Insp_Bookings  calls: inspVerifyApproveToken, json, fetchTab, inspFindConflicts, fetchConfig, inspStrBookingConflict, inspAdminBooking
inspApprovalDecide  L53309-53315  function async  calls: inspVerifyApproveToken, json, inspBookingDecide, inspHandleErr
inspAdminBooking  L53316-53320  function  calls: inspFmtEt, inspFmtEtTime  tests: insp-billing
inspConflictsFrom  L53326-53337  function  calls: inspFmtEt, inspFmtEtTime, inspEventsToBusy  tests: appointment-shift, insp-booking
inspFindConflicts  L53338-53340  function async  calls: inspConflictsFrom, inspCalListEvents  tests: insp-booking
inspBookingDecide  L53341-53360  function async  tabs: Insp_Bookings  calls: json, fetchTab, inspAdminBooking, inspFindConflicts, fetchConfig, inspAlert, inspStrBookingConflict, shiftOverlaps, shiftOccupied, shiftRange, inspFinishBooking  tests: insp-booking
inspFinishBooking  L53362-53396  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, inspCalStaged, inspCalFetch, inspBookingEventBody, inspAlert, updateRow, inspNotifyPartner, fetchTab, inspReconcileKeyPickup, inspEtDate, inspNotifyBrett, inspFmtEt (+2)
shiftQuarterUp  L53419-53419  function  tests: appointment-shift
shiftNum  L53420-53420  function
shiftDayLabel  L53421-53421  function
shiftRange  L53422-53422  function  calls: inspFmtEtTime
shiftParseWindow  L53425-53430  function  calls: inspParseHHMM  tests: appointment-shift
shiftHhmm  L53431-53431  function  calls: inspEtMinutes  tests: appointment-shift
shiftFmtClock  L53432-53432  function
shiftFormatWindow  L53433-53433  function  calls: shiftFmtClock  tests: appointment-shift
shiftHash  L53434-53434  function
shiftRelayPlan  L53441-53465  function  calls: shiftNum, shiftQuarterUp  tests: appointment-shift
shiftLatePlan  L53467-53481  function  tests: appointment-shift
shiftFinalOverlaps  L53483-53487  function  tests: appointment-shift
shiftOccupied  L53491-53508  function  tests: appointment-shift
shiftOverlaps  L53509-53509  function  tests: appointment-shift
shiftTokenState  L53511-53516  function  tests: appointment-shift
shiftReminderStage  L53518-53525  function  tests: appointment-shift
shiftPlanId  L53527-53529  function  calls: shiftHash  tests: appointment-shift
shiftEmailDraft  L53532-53546  function  calls: shiftDayLabel, shiftRange  tests: appointment-shift
shiftEmailValidate  L53548-53558  function  tests: appointment-shift
shiftEmailRender  L53560-53577  function  calls: esc, btn  tests: appointment-shift
shiftTenantText  L53579-53581  function  calls: shiftDayLabel  tests: appointment-shift
shiftAddrKey  L53583-53588  function  tests: appointment-shift
shiftCfgEmail  L53590-53590  function
shiftCfgName  L53591-53591  function
shiftEmailIntro  L53593-53596  function  calls: shiftDayLabel
shiftInput  L53597-53606  function  calls: inspErr  tests: appointment-shift
shiftReadTab  L53607-53613  function async  calls: fetchTab, isMissingTabError, inspErr
shiftCollect  L53615-53648  function async  tabs: Deliveries, Insp_Bookings, Insp_Customers, Properties, Vendors, Work_Orders  calls: inspEnsureTabsOnce, inspErr, shiftReadTab, inspEtDate, shiftNum, shiftParseWindow, woJobLabel, inspEtWallToMs  tests: appointment-shift
shiftPlan  L53650-53687  function  calls: inspEtWallToMs, inspDurationMin, shiftRelayPlan, shiftLatePlan, shiftHhmm, shiftRange, shiftFormatWindow, inspEtMinutes, inspEtDate  tests: appointment-shift
shiftAnnotate  L53689-53709  function async  calls: shiftFinalOverlaps, shiftOccupied, shiftOverlaps, shiftRange, inspCalListEvents, inspConflictsFrom
shiftTenantTargets  L53711-53724  function async  tabs: Insp_Properties, Insp_Units, Tenants  calls: fetchTab, shiftAddrKey, normalizePhone, tenantForQueuedText  tests: appointment-shift
shiftSummary  L53725-53734  function  calls: shiftCfgNameOf
shiftCfgNameOf  L53735-53735  function
shiftPublicItem  L53736-53736  arrow
shiftPreviewRoute  L53738-53764  function async  calls: shiftInput, fetchConfig, shiftCollect, shiftPlan, shiftAnnotate, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftTenantTargets, shiftTenantText, json (+3)  tests: appointment-shift
shiftRouteErr  L53765-53769  function async  calls: json, reportFailure  tests: appointment-shift
shiftTelemetry  L53772-53775  function async  calls: logTelemetry  tests: appointment-shift
shiftEventBody  L53776-53780  function  calls: inspBookingEventBody
shiftPatchEvent  L53781-53790  function async  calls: inspCalStaged, inspCalFetch
shiftApplyRoute  L53791-53793  function async  calls: shiftApply, shiftRouteErr
shiftApply  L53794-53888  function async  tabs: Insp_Bookings, Work_Orders  calls: shiftInput, fetchConfig, invalidateTabCache, shiftCollect, shiftPlan, shiftPlanId, json, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftEmailValidate (+16)  tests: appointment-shift
shiftAppendLog  L53889-53891  function async  tabs: Insp_Bookings  calls: updateRowVerified
inspChangeUrl  L53893-53893  function
shiftBatchToken  L53894-53894  function async  calls: _hmac  tests: appointment-shift
shiftVerifyBatchToken  L53895-53900  function async  calls: shiftBatchToken  tests: appointment-shift
shiftEsc  L53901-53901  function
shiftNotifyBrett  L53902-53912  function async  calls: gmailSendEmail, shiftEsc, sendSMS, reportFailure
shiftNotifyTenants  L53915-53931  function async  tabs: Owners, Properties  calls: shiftTenantTargets, fetchTab, shiftTenantText, shiftRange, smsGatedSend  tests: appointment-shift
shiftCommit  L53933-54027  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, invalidateTabCache, fetchTab, inspAlert, out, shiftTokenState, shiftOverlaps, shiftOccupied, shiftRange, inspCalListEvents, inspConflictsFrom, inspStrBookingConflict (+22)  tests: appointment-shift
shiftCommitFail  L54028-54035  function async  tabs: Insp_Bookings  calls: updateRowVerified, inspAlert, shiftTelemetry, out  tests: appointment-shift
shiftChangesForToken  L54037-54045  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, shiftVerifyBatchToken
shiftPublicChange  L54046-54053  function  calls: shiftTokenState, shiftRange, shiftDayLabel, inspEtDate
shiftChangeInfo  L54054-54062  function async  calls: shiftChangesForToken, json, shiftPublicChange, inspBookUrl, reportFailure  tests: appointment-shift
shiftChangeApprove  L54063-54080  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, shiftPublicChange, shiftCommit, invalidateTabCache, fetchTab, shiftPublicFailText, reportFailure  tests: appointment-shift
shiftPublicFailText  L54081-54087  function
shiftChangeReschedule  L54088-54107  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, fetchConfig, inspBookUrl, updateRowVerified, inspAlert, shiftCfgName, shiftPatchEvent, shiftEventBody, shiftRange, shiftNotifyBrett, shiftTelemetry (+1)  tests: appointment-shift
shiftProposalsList  L54110-54121  function async  tabs: Insp_Bookings, Insp_Customers  calls: inspEnsureTabsOnce, fetchTab, shiftDayLabel, inspEtDate, shiftRange, shiftReminderStage, json, shiftRouteErr  tests: appointment-shift
shiftForceApply  L54122-54128  function async  calls: json, shiftCommit, shiftRouteErr  tests: appointment-shift
shiftProposalCancel  L54129-54143  function async  tabs: Insp_Bookings  calls: json, fetchConfig, invalidateTabCache, fetchTab, updateRowVerified, inspAlert, shiftPatchEvent, shiftEventBody, reportFailure, shiftRouteErr  tests: appointment-shift
shiftRemindersRun  L54146-54189  function async  tabs: Insp_Bookings  calls: fetchConfig, inspEnsureTabsOnce, invalidateTabCache, fetchTab, updateRowVerified, shiftNotifyBrett, shiftReminderStage, shiftCfgName, shiftRange, inspFmtEt, inspAlert  tests: appointment-shift
schedRunInspShiftReminders  L54190-54194  function async  calls: schedStep, shiftRemindersRun
