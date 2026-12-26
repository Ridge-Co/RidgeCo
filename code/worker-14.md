# worker-14 - worker.js lines 52717-55261
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

inspStrReadIcs  L52717-52735  function async  calls: inspErr, inspStrMask, inspParseIcs, inspStrEvDay  tests: insp-booking, str-cal-impersonate, str-cleaning, str-pending (+1)
inspStrReadGoogle  L52736-52751  function async  calls: inspCalStaged, getCalendarAccessToken, inspEtWallToMs, inspAddDays, inspClassifyCalError, inspErr  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
inspStrStatus  L52754-52775  function async  calls: inspStrConfig, inspEtDate, inspAddDays, inspStrReadIcs, inspStrReadGoogle, inspStrStays, inspStrCompute  tests: insp-reopen-block
inspStrClosedOrThrow  L52776-52779  function async  calls: inspStrStatus, inspGuardFailure, inspErr  tests: insp-booking
inspStrDayInfo  L52780-52783  function  calls: inspStrDayText
inspStrBookingConflict  L52785-52790  function async  calls: inspStrStatus, inspEtDate, inspStrDayInfo  tests: appointment-shift, insp-booking
inspStrGuardStatusRoute  L52791-52801  function async  calls: fetchConfig, inspStrConfig, json, inspStrStatus, inspStrDayInfo, inspStrDayText, inspHandleErr
inspUplMask  L52806-52821  function  tests: insp-booking
inspUplBasic  L52823-52823  function  calls: _utf8B64url  tests: insp-booking
inspUplShape  L52824-52832  function  tests: insp-booking
inspUplProbe  L52833-52876  function async  calls: json, inspUplBasic, clean, inspUplMask, inspUplShape  tests: insp-booking
inspStrGuardConfigSave  L52877-52903  function async  calls: json, inspStrMask, fetchConfig, setConfigKey, inspStrGuardStatusRoute, inspHandleErr
inspSendBrettText  L52905-52914  function async  calls: sendSMS, gmailSendEmail, esc
inspStrGuardTick  L52917-52967  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: fetchConfig, inspStrConfig, inspStrStatus, inspGuardFailure, inspEtDate, inspDefaultBookByHours, fetchTabs, isMissingTabError, inspGuardRecovered, inspFmtEt, inspStrDayText, inspStrDayInfo (+8)  tests: insp-booking, scheduler
strErr  L53002-53002  function
strErrText  L53003-53003  function  tests: needs-attention-oct22, str-cal-impersonate
strBool  L53004-53004  function
strInt  L53005-53005  function
strCalAs  L53011-53015  function  tests: str-cal-impersonate
strSettings  L53017-53037  function  calls: strCalAs, strBool, strInt  tests: str-cal-impersonate, str-cleaning
strDaysBetween  L53040-53040  function  tests: str-cleaning, str-pending
strNextDate  L53043-53043  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strFmtDate  L53044-53047  function  tests: str-cleaning
strInSendWindow  L53048-53048  function  calls: inspEtMinutes  tests: str-cleaning, str-pending, str-swap-bulk
strBrettSmsOk  L53050-53050  function  calls: inspEtMinutes  tests: str-cleaning
strReplyWindow  L53053-53057  function  tests: str-cleaning
strReplyDeadlineMs  L53058-53065  function  calls: inspEtDate, strDaysBetween, strReplyWindow, inspAddDays, inspEtWallToMs  tests: str-cleaning
strWindowText  L53066-53066  function  calls: strReplyWindow
strPreLookback  L53073-53073  function  tests: str-cleaning
strIsHeld  L53075-53075  function  tests: str-cleaning
strWhyGone  L53077-53085  function  calls: strFmtDate, strDaysBetween  tests: str-cleaning
strHoldCancel  L53087-53094  function async  calls: strFirst, strWhyGone, strSetTurnover, strLog, strRaiseAlert, strFmtDate
strClearHold  L53096-53099  function async  tabs: STR_Alerts  calls: strSetRow
strRestoreCancelled  L53101-53114  function async  calls: strFirst, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask, strRaiseAlert, strFmtDate
strCancelTurnover  L53116-53124  function async  calls: strSetOffer, strSetTurnover, strLog, strInSendWindow, strTextCleaner, strTokens, strRowToTask
strAdminCancelDecision  L53126-53142  function async  calls: strHandlerCtx, json, strIsHeld, strSetTurnover, strLog, strCancelTurnover, strClearHold, strHandleErr  tests: str-cleaning
strBrettCancelled  L53147-53147  function
strCancelledCheck  L53149-53159  function async  calls: strFmtDate, strLog, strRaiseAlert
strCancelCleanPlan  L53161-53177  function async  calls: strRowToTask, strComputeViews, strFmtDate, strExternalCover, strFirst, strSendMode, strReach, strRenderText, strTokens, strInSendWindow, strNextWindowOpenMs
strAdminCancelClean  L53179-53211  function async  tabs: STR_Alerts  calls: strHandlerCtx, inspEtDate, json, strFmtDate, strReadFeed, strErrText, strCancelCleanPlan, strCleanText, strIsHeld, strCancelTurnover, strSetRow, strFirst (+3)  tests: str-cleaning
strTellNotNeeded  L53213-53224  function async  tabs: STR_Outbox  calls: strSendMode, strReach, strFirst, strRenderText, strTokens, strRowToTask, strInSendWindow, strSendCleanerText, strNextWindowOpenMs, strAddRow, strChangeId, strErrText
strAdminRestoreClean  L53226-53240  function async  tabs: STR_Offers  calls: strHandlerCtx, inspEtDate, json, strFmtDate, strBrettCancelled, strBatchSet, strErr, strSetTurnover, strLog, strHandleErr  tests: str-cleaning
strAlertStep  L53247-53247  function  tests: str-cleaning
strAlertBucket  L53248-53273  function  calls: inspEtDate, strIsHeld, strPendActive, strBackupPicture, strDaysBetween, strAlertStep
strAlertsOut  L53274-53279  function  calls: strAlertBucket, strIsHeld
strAdminMoveDate  L53287-53319  function async  tabs: STR_Turnovers  calls: strHandlerCtx, inspEtDate, json, strIsHeld, strFmtDate, strFirst, strSetTurnover, invalidateTabCache, fetchTab, strErr, strLog, strHandleErr  tests: str-cleaning
strBuildTasks  L53320-53346  function  calls: inspAddDays, strPreLookback, strDaysBetween  tests: str-cleaning
strExternalCover  L53349-53358  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-cleaning
strNextCleaner  L53361-53380  function  tests: str-cleaning, str-swap-bulk
strDesiredCalendar  L53383-53395  function  calls: strNextDate, strDaysBetween  tests: str-cleaning
strPlanCalendar  L53397-53409  function  tests: str-cleaning
strCalBody  L53410-53415  function  calls: inspEtWallToMs, inspAddDays  tests: str-cleaning
strBackupPicture  L53418-53426  function  tests: str-cleaning
strBackupLine  L53427-53433  function  tests: str-cleaning
strIcsFold  L53436-53436  function
strIcs  L53438-53450  function  calls: inspAddDays, inspIcsEsc  tests: str-cleaning
strNextLine  L53474-53477  function  calls: strNextDate
strTodayLines  L53478-53486  function  calls: strNextDate
strEnsureTabs  L53490-53503  function async  tabs: Vendors  calls: sheetsRequest, fetchTabs, ensureColumns  tests: needs-attention-oct22, str-pending, str-swap-bulk
strAddRows  L53506-53522  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, guardAppendedIds, strErrText, fetchTab
strAddRow  L53523-53523  function async  calls: strAddRows
strSetRow  L53524-53533  function async  calls: updateRow, strErr, strErrText, invalidateTabCache, fetchTab
strLog  L53534-53538  function async  tabs: STR_Log  calls: strAddRow, strErrText
strSystemAlert  L53541-53562  function async  calls: sheetsQuotaBusyText, sheetsQuotaBusyError, logTelemetry, fetchConfig, strSendBrett, softFail  tests: needs-attention-oct22, quota-calm, str-cleaning
strSendBrett  L53564-53575  function async  calls: sendSMS, sendFailure, gmailSendEmail, esc  tests: needs-attention-oct22, quota-calm
strCleanerView  L53578-53583  function
strLoad  L53584-53593  function async  tabs: STR_Alerts, STR_Availability, STR_Changes, STR_Cleaner_Pool, STR_Cleaners, STR_Offers, STR_Outbox, STR_Turnovers, Vendors  calls: invalidateTabCache, fetchTabs, strCleanerView, strIsPendRow
strRowToTask  L53594-53594  function
strCalClassify  L53598-53607  function  calls: inspErr, inspClassifyCalError  tests: str-cal-impersonate
strCalFetch  L53608-53618  function async  calls: inspErr, getCalendarAccessToken, strCalClassify  tests: str-cal-impersonate
strReadCleaningCal  L53619-53631  function async  calls: inspCalStaged, inspEtWallToMs, inspAddDays, strCalFetch, inspStrFromApi, inspErr  tests: str-cal-impersonate
strReadFeed  L53633-53650  function async  calls: inspStrConfig, strErr, inspEtDate, inspAddDays, strPreLookback, inspStrReadIcs, inspStrReadGoogle, strReadCleaningCal, inspStrStays
strTriedLine  L53653-53657  function
strRaiseAlert  L53659-53674  function async  tabs: STR_Alerts  calls: strSetRow, strAddRow
strDeliverAlerts  L53676-53694  function async  tabs: STR_Alerts  calls: strDaysBetween, inspEtDate, strBrettSmsOk, strSendBrett, strSystemAlert, strSetRow, strErrText
strEvalAlerts  L53696-53724  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strFmtDate, strTriedLine, strBackupLine, strBackupPicture, strRaiseAlert, strSetRow, strSendBrett, strErrText
strTokens  L53727-53730  function  calls: inspEtDate, strTodayLines, strFmtDate, strNextLine, strCleanerUrl
strCleanerUrl  L53731-53731  function
strRenderText  L53732-53737  function async  calls: getMessageTemplate, strErrText, renderTemplate
strTextCleaner  L53739-53739  function async  calls: strSendCleanerText, strRenderText
strSendCleanerText  L53741-53756  function async  calls: normalizePhone, smsGatedSend, strErrText
strSetOffer  L53757-53757  function async  tabs: STR_Offers  calls: strSetRow
strSetTurnover  L53758-53758  function async  tabs: STR_Turnovers  calls: strSetRow
strAdvanceTask  L53761-53832  function async  tabs: STR_Offers  calls: strRowToTask, inspEtDate, strIsPendRow, strSetOffer, strLog, strSystemAlert, strPendActive, strNextCleaner, strSetTurnover, strInSendWindow, strWindowText, strDaysBetween (+12)
strFirst  L53835-53835  function
strComputeViews  L53836-53844  function  calls: inspEtDate, strRowToTask, strExternalCover, strFirst
strSendFilledText  L53849-53857  function async  calls: strSetOffer, strTextCleaner, strTokens, strRowToTask, strCleanerUrl, strLog
strNotifyFilled  L53858-53869  function async  calls: strSetOffer, strInSendWindow, strSendFilledText, strErrText
strFilledCatchUp  L53870-53879  function async  calls: strInSendWindow, strSetOffer, strSendFilledText, strErrText
strAssign  L53881-53895  function async  tabs: STR_Turnovers  calls: invalidateTabCache, fetchTab, strErr, strFirst, strSetTurnover, strSetOffer, strLog
strAfterAssign  L53897-53916  function async  calls: strRowToTask, strNotifyFilled, strInSendWindow, strTextCleaner, strTokens, strComputeViews, strIcsForCleaner, strEsc, strFirst, strFmtDate, strNextDate, strCleanerUrl (+4)
strB64  L53917-53917  function  calls: _utf8B64url
strEsc  L53918-53918  function
strIcsForCleaner  L53919-53930  function  calls: strCleanerUrl, inspEtDate, strNextDate, strIcs
strCancelAssignment  L53933-53944  function async  tabs: STR_Offers  calls: strRowToTask, strDaysBetween, inspEtDate, strSetTurnover, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strSetMark  L53945-53951  function async  tabs: STR_Availability  calls: strSetRow, strAddRow
strReconcileCalendar  L53954-53977  function async  calls: inspEtDate, strDesiredCalendar, strPendingDesired, inspStrEvDay, strPlanCalendar, inspCalStaged, strErrText, strCalFetch, strCalBody, strCalAccessAlert, strCalAccessResolve, strSystemAlert  tests: str-cal-impersonate
strCalAccessAlert  L53981-53984  function async  calls: strRaiseAlert, strErrText
strCalAccessResolve  L53985-53989  function async  tabs: STR_Alerts  calls: strSetRow, strErrText
strCheckoutTexts  L53991-54015  function async  calls: inspEtDate, inspEtWallToMs, strInSendWindow, strSetTurnover, strTextCleaner, strTokens, strLog, strSystemAlert, strErrText
strBudgetLeft  L54022-54022  function
strDefer  L54023-54023  function
strTick  L54024-54126  function async  tabs: STR_Turnovers  calls: fetchConfig, strSettings, strEnsureTabs, strLoad, strReadFeed, strErrText, strSystemAlert, inspEtDate, strBuildTasks, strAddRows, strBrettCancelled, strCancelledCheck (+29)  tests: str-cal-impersonate, str-cleaning, str-pending, str-swap-bulk
schedRunStrCleaning  L54127-54134  function async  calls: schedStep, strTick, strSystemAlert, schedErrText  tests: str-cleaning
strHandleErr  L54137-54142  function async  calls: json, sheetsQuotaBusyError, strSystemAlert, strErrText  tests: needs-attention-oct22
strHandlerCtx  L54145-54150  function async  calls: fetchConfig, strSettings, strSheetsCount, strEnsureTabs, strLoad
strFindCleaner  L54151-54155  function
STR_BAD_LINK  L54156-54156  arrow  calls: json
strCleanerPage  L54160-54178  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, strComputeViews, strDaysBetween, strFmtDate, strNextDate, strPendingForCleaner, crewSwitchOn, json, strFirst (+1)  tests: str-cleaning, str-pending
strAlertsNow  L54182-54185  function async  calls: strEvalAlerts, strComputeViews, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strOfferRespond  L54186-54218  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, json, strPendingRespond, strRowToTask, strFmtDate, strSetOffer, strLog, strAdvanceTask, strErrText, strSystemAlert (+5)  tests: str-cleaning, str-pending
strCleanerMark  L54221-54261  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, inspEtDate, json, strDaysBetween, strFmtDate, strSetMark, strLog, strPendingMarkOut, strSetOffer, strAdvanceTask (+9)  tests: str-cleaning, str-pending, str-swap-bulk
strCleanerCancel  L54264-54282  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strPendingRelease, strPendingAdvance, strAlertsNow, json, strFmtDate, strCancelAssignment, strAdvanceTask, strErrText, strSystemAlert (+1)  tests: str-cleaning, str-pending
strCleanerIcs  L54285-54290  function async  calls: strHandlerCtx, strFindCleaner, STR_BAD_LINK, strIcsForCleaner, strComputeViews, strHandleErr  tests: str-cleaning, str-pending
strSettingsOut  L54293-54297  function  calls: strSettings  tests: str-cal-impersonate
strCleanerOut  L54298-54301  function  calls: strCleanerUrl
strAdminState  L54302-54318  function async  tabs: STR_Log  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, inspEtDate, strFmtDate, strDaysBetween, strNextDate, strBackupPicture, strIsHeld, strBuildTasks, fetchTab (+9)  tests: str-cleaning, str-pending, str-swap-bulk
strPhone10  L54319-54319  function  calls: normalizePhone
strAdminCleanerSave  L54321-54353  function async  tabs: STR_Cleaner_Pool, STR_Cleaners, Vendors  calls: strHandlerCtx, json, strPhone10, normalizePhone, addRow, strErr, strAddRow, inspRandToken, inspEtDate, strSetRow, strLog, strLoad (+2)  tests: str-cleaning
strAdminNewLink  L54354-54362  function async  tabs: STR_Cleaners  calls: strHandlerCtx, json, strSetRow, inspRandToken, strLog, crewForgetStr, strLoad, strCleanerOut, strHandleErr
strAdminConfig  L54364-54384  function async  tabs: Config  calls: json, inspCalStaged, fetchConfig, getCalendarAccessToken, strCalCheckLog, strErrText, setConfigKey, strErr, invalidateTabCache, strSettingsOut, strHandleErr  tests: str-cal-impersonate, str-cleaning
strCalCheckLog  L54386-54389  function async  calls: logTelemetry, strErrText
strCalCheck  L54392-54415  function async  calls: strCalAs, strCalCheckLog, inspCalStaged, getCalendarAccessToken, strErrText, strCalFetch  tests: str-cal-impersonate
strAdminCalendarCheck  L54417-54426  function async  tabs: STR_Alerts  calls: fetchConfig, strCalCheck, strEnsureTabs, fetchTab, strSetRow, strErrText, json, strHandleErr  tests: str-cal-impersonate
strAdminAssign  L54428-54454  function async  calls: strHandlerCtx, json, strSetTurnover, strLog, strAssign, strAfterAssign, strEvalAlerts, strComputeViews, strDeliverAlerts, strErrText, strSystemAlert, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strAdminOfferNow  L54456-54471  function async  calls: strHandlerCtx, json, strSetOffer, strSetTurnover, strLog, strAdvanceTask, strHandleErr  tests: str-cleaning
strAdminAlertAck  L54472-54478  function async  tabs: STR_Alerts  calls: strHandlerCtx, json, strSetRow, strLog, strHandleErr  tests: str-cleaning
strAdminRun  L54480-54483  function async  calls: strTick, json, strHandleErr
strAdminPreview  L54484-54492  function async  calls: strHandlerCtx, inspAddDays, inspEtDate, strRenderText, strTokens, strDateList, json, strHandleErr  tests: str-cleaning
strDigestHtml  L54495-54505  function  calls: inspEtDate, strCleanerUrl, strDaysBetween, strEsc, strFmtDate, strFirst
strRunDigest  L54506-54527  function async  calls: strHandlerCtx, strReadFeed, strErrText, strComputeViews, strIcsForCleaner, strDigestHtml, strFmtDate, inspEtDate, gmailSendEmailWithAttachment, strB64, gmailSendEmail, strSystemAlert  tests: str-cleaning, str-pending
schedRunStrDigest  L54528-54531  function async  calls: schedStep, strRunDigest  tests: str-cleaning
strHash  L54545-54545  function  tests: str-pending, str-swap-bulk
strCleanText  L54547-54547  function  tests: str-pending, str-swap-bulk
strNorm  L54548-54548  function
strMatchCleaner  L54550-54555  function  calls: strNorm  tests: str-pending, str-swap-bulk
strDateList  L54556-54556  function  calls: strFmtDate
strNextWindowOpenMs  L54558-54558  function  calls: inspEtDate, inspEtMinutes, inspEtWallToMs, inspAddDays
strReach  L54559-54559  function
strSendMode  L54560-54560  function
strOutboxDates  L54561-54561  function
strChangeId  L54562-54562  function
strExternalEvents  L54566-54576  function  calls: inspAddDays, inspStrCleaningKind, inspStrEventDays  tests: str-pending, str-swap-bulk
strBatchSet  L54580-54605  function async  calls: invalidateTabCache, sheetsRequest, strErr, idColIndex, col, fetchTab, strErrText  tests: str-pending, str-swap-bulk
strMarkBatch  L54608-54627  function async  tabs: STR_Availability  calls: strBatchSet, strErrText, strAddRows
strChangeReq  L54630-54655  function  calls: strErr, strDaysBetween
strCoverTitle  L54656-54656  arrow  calls: strDesiredCalendar
strChangeBuild  L54659-54780  function async  calls: inspEtDate, strErr, strFirst, inspStrEvDay, strSendMode, strInSendWindow, strNextWindowOpenMs, strComputeViews, strBuildTasks, strFmtDate, strDaysBetween, strExternalEvents (+8)
strRenderRecipient  L54782-54787  function async  calls: strRenderText, strTokens, strDateList, strFirst
strPlanPublic  L54788-54791  function
strChangeFeed  L54794-54797  function async  calls: strReadFeed, strErr, strErrText
strChangePreview  L54798-54804  function async  calls: strChangeReq, strHandlerCtx, strChangeFeed, strChangeBuild, strChangeId, json, strPlanPublic, strHandleErr  tests: str-cleaning, str-pending, str-swap-bulk
strSheetsCount  L54809-54809  function
strSubUsed  L54810-54810  function  calls: strSheetsCount
strRoom  L54811-54811  function  calls: strSubUsed
strFresh  L54812-54812  function async  calls: strLoad
strPause  L54818-54818  arrow
strPackItem  L54822-54828  function
strUnpackItem  L54829-54834  function
strNewState  L54835-54838  function
strCalManual  L54841-54841  arrow
strCalOps  L54842-54850  function  calls: strCalFetch, strNextDate, strCalBody
strOkItems  L54851-54851  arrow
strStageSheets  L54854-54899  function async  tabs: STR_Offers, STR_Turnovers  calls: strPause, invalidateTabCache, fetchTab, fail, strBatchSet, strErrText, strAddRows, strMarkBatch, strGiveUpUnverified
strGiveUpUnverified  L54901-54913  function
strStageAudit  L54916-54921  function async  tabs: STR_Log  calls: strAddRows, strErrText
strStageCalendar  L54924-54973  function async  calls: strOkItems, strCalOps, strSubUsed, strErrText, strReadCleaningCal, inspStrEvDay
strStageQueue  L54976-55002  function async  tabs: STR_Outbox  calls: strOkItems, strInSendWindow, strNextWindowOpenMs, strRenderRecipient, strAddRows, strErrText
strStageSend  L55005-55011  function async  calls: strFresh, strOutboxDrain, strInSendWindow
strSwapEmail  L55014-55023  function async  calls: strComputeViews, strIcsForCleaner, strEsc, strFmtDate, strNextDate, strFirst, strCleanerUrl, gmailSendEmailWithAttachment, strB64, strErrText
strStageEmail  L55024-55031  function async  calls: strOkItems, strFresh, strSwapEmail
strStageAlerts  L55034-55042  function async  calls: strOkItems, strFresh, strAlertsNow
strChangeSummaryText  L55045-55059  function
strByIdAsc  L55060-55060  arrow
strReplay  L55061-55065  function  calls: json
strChangeApply  L55066-55096  function async  tabs: STR_Changes  calls: strErr, strHandlerCtx, fetchTab, strChangeContinue, strReplay, strChangeReq, strChangeFeed, strChangeBuild, strCleanText, strAddRow, strNewState, strSetRow (+2)  tests: str-pending, str-swap-bulk
strChangeContinue  L55097-55130  function async  tabs: STR_Changes  calls: strErr, strErrText, strRoom, strStageFinish, strGiveUpUnverified, json, strSetRow
strStageFinish  L55131-55163  function async  tabs: STR_Changes, STR_Log  calls: strFresh, strFmtDate, inspEtDate, strChangeSummaryText, logTelemetry, strSystemAlert, strAddRows, strErrText, strSetRow
strOutboxDrain  L55167-55189  function async  tabs: STR_Outbox  calls: strInSendWindow, strSystemAlert, strRoom, strSetRow, strSendCleanerText, strLog, strErrText  tests: str-pending, str-swap-bulk
strIsPendRow  L55199-55199  function
strPendActive  L55200-55200  function
strPendKey  L55201-55201  function
strManualHold  L55202-55202  function
strPendFillLink  L55203-55203  function
strLiveOffer  L55204-55204  function
strPendingStatus  L55207-55220  function  calls: strFirst, strLiveOffer
strPendingPublic  L55221-55231  function  calls: inspEtDate, strPendingStatus, strPendActive, strNextCleaner, strLiveOffer, strFmtDate, strDaysBetween, strFirst, strInSendWindow, strBackupPicture
strPendingDesired  L55234-55242  function  calls: strFirst
strPendingAlerts  L55246-55261  function async  tabs: STR_Alerts  calls: inspEtDate, strDaysBetween, strTriedLine, strFmtDate, strRaiseAlert, strPendActive, strSetRow, strErrText
