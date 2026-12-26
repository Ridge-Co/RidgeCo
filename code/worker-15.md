# worker-15 - worker.js lines 55269-57712
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

strPendingConvert  L55269-55315  function async  tabs: STR_Offers  calls: strFmtDate, strPendActive, strSetTurnover, strLog, strFirst, strAssign, strRaiseAlert, strSetOffer, strAddRow
strPendingCalFix  L55319-55347  function async  calls: strSetTurnover, inspCalStaged, strCalFetch, strErr, strFmtDate, strDesiredCalendar, inspEtDate, strCalBody
strPendingSendText  L55350-55369  function async  calls: strSystemAlert, strFmtDate, strFirst, strSetTurnover, strLog, strInSendWindow, strReach, strSendCleanerText, strTextCleaner, strTokens, strRowToTask
strPendingSendMail  L55370-55382  function async  calls: strSetTurnover, strSwapEmail, strLog, strSystemAlert
strPendingDrain  L55385-55397  function async  calls: strBudgetLeft, strDefer, strRoom, strPendingSendText, strErrText, strSystemAlert, strPendingSendMail, strPendingCalFix, strFmtDate
strPendingExpire  L55400-55408  function async  calls: strPendActive, strSetOffer, strSetTurnover, strLog
strPendingTick  L55411-55443  function async  calls: inspEtDate, strPendingExpire, strErrText, strManualHold, strBudgetLeft, strDefer, strPendingConvert, strFmtDate, strSystemAlert, strDaysBetween, strRaiseAlert, strPendingDrain (+1)
strPendingRelease  L55446-55458  function async  tabs: STR_Offers  calls: strDaysBetween, inspEtDate, strSetTurnover, strSetOffer, strAddRow, strLog, strSetMark, strBackupLine, strBackupPicture, strFirst, strFmtDate, strRaiseAlert
strPendingAdvance  L55460-55463  function async  calls: strSubUsed, strAdvanceTask, strErrText, strSystemAlert
strPendingMarkOut  L55465-55473  function async  calls: strPendActive, strPendingRelease, strPendingAdvance, strSetOffer, strRoom, strPendingAlerts, strDeliverAlerts, strErrText, strSystemAlert
strPendingRespond  L55475-55515  function async  tabs: STR_Turnovers  calls: strFmtDate, strPendActive, json, strSetOffer, strLog, strPendingAdvance, strAlertsNow, invalidateTabCache, fetchTab, strSetTurnover, strErr, strTextCleaner (+8)
strPendingPlan  L55518-55548  function async  calls: inspEtDate, strCleanText, strErr, strFmtDate, strDaysBetween, strPendActive, strPendingStatus, strReadFeed, strBuildTasks, strExternalCover, strErrText, strPendKey (+6)
strAdminPendingPreview  L55549-55552  function async  calls: strHandlerCtx, strPendingPlan, json, strHandleErr  tests: str-pending
strAdminPendingCreate  L55553-55574  function async  tabs: STR_Turnovers  calls: strHandlerCtx, strPendingPlan, strErr, strCleanText, strAddRow, invalidateTabCache, fetchTab, strIsPendRow, strPendActive, strSetTurnover, json, strLog (+7)  tests: str-pending
strPendingCreateMessage  L55575-55583  function
strAdminPendingSendNow  L55585-55596  function async  calls: strHandlerCtx, strPendActive, json, strFirst, strSetOffer, strLog, strAdvanceTask, strAlertsNow, strPendingStatus, strHandleErr  tests: str-pending
strAdminPendingCancel  L55598-55620  function async  calls: strHandlerCtx, json, strPendActive, strPendingStatus, strReach, strRenderText, strTokens, strRowToTask, strFirst, strInSendWindow, strCleanText, strErr (+8)  tests: str-pending
strAdminPendingConvert  L55623-55645  function async  tabs: STR_Turnovers  calls: strHandlerCtx, json, strPendActive, strPendingStatus, inspEtDate, inspAddDays, strAddRow, strLog, strSetTurnover, strPendingConvert, strPendingDrain, strRoom (+4)  tests: str-pending
strPendingForCleaner  L55648-55657  function  calls: strPendActive, strDaysBetween, strFmtDate
strPendingBoard  L55658-55660  function  calls: strPendActive, strPendingPublic
inspEnsureTabsOnce  L55666-55666  function async  calls: ensureInspTabs  tests: appointment-shift
inspRandToken  L55667-55667  function  calls: _b64urlBytes  tests: appointment-shift, insp-billing, str-cal-impersonate, str-cleaning (+2)
inspApproveToken  L55668-55668  function async  calls: _hmac
inspVerifyApproveToken  L55669-55674  function async  calls: inspApproveToken
inspBookUrl  L55675-55675  function  tests: appointment-shift, insp-booking, insp-reopen-block
inspCustomerByToken  L55676-55680  function async  tabs: Insp_Customers  calls: fetchTab  tests: insp-booking
inspPublicBooking  L55681-55684  function  calls: inspFmtEt, inspFmtEtTime, inspGoogleCalUrl
inspCleanInput  L55685-55693  function  calls: inspErr
inspSizeVal  L55698-55707  function  calls: inspErr
inspCleanSize  L55708-55711  function  calls: inspSizeVal  tests: fi-visit-bookings
inspSizeText  L55713-55718  function  calls: one  tests: appointment-shift, fi-visit-bookings
inspKeyMin  L55720-55720  function  tests: appointment-shift
inspPackSlackMin  L55721-55721  function  tests: insp-booking
inspBlockWindowEndMs  L55722-55722  function  calls: inspEtWallToMs  tests: insp-booking, insp-reopen-block
inspDefaultBookByHours  L55723-55723  function  tests: insp-reopen-block
inspAvailability  L55725-55788  function async  tabs: Insp_Blackouts, Insp_Bookings, Insp_Open_Blocks  calls: inspEnsureTabsOnce, inspAlert, inspErr, inspGeocode, inspDurationMin, fetchConfig, inspStrClosedOrThrow, fetchTab, inspCalListEvents, inspEventsToBusy, inspEtWallToMs, inspBlockWindowEndMs (+6)
inspSlotOut  L55789-55789  function  calls: inspEtDate, inspFmtEtTime, inspFmtEt
inspHandleErr  L55790-55793  function  calls: json
inspBookInfo  L55796-55810  function async  tabs: Insp_Open_Blocks  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspEtDate, inspDefaultBookByHours, fetchConfig, inspBlockExpiryMs, inspFmtEtTime, inspEtWallToMs, inspBlockWindowEndMs, inspFmtEt (+2)
inspBookSlots  L55811-55820  function async  calls: inspCustomerByToken, json, inspCleanInput, inspAvailability, inspAlert, inspHandleErr
inspBookingWoInput  L55823-55829  function  calls: insbNormWO, inspErr  tests: insp-book-wo-optional
inspBookRequest  L55830-55919  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, inspCleanInput, inspCleanSize, normalizePhone, inspErr, inspBookingWoInput, insbEnsureColumns, fetchTab, insbNormWO, insbWoInUse, inspAvailability (+19)
inspReconcileKeyPickup  L55924-55967  function async  tabs: Insp_Bookings  calls: inspKeyMin, inspCalStaged, fetchTab, inspEtDate, inspEtWallToMs, inspCalFetch, inspFmtEtTime, inspEventsToBusy, inspCalListEvents, inspFmtEt, inspAlert  tests: appointment-shift
inspNotifyBrett  L55969-55979  function async  calls: sendSMS, inspFmtEt, inspFmtEtTime, gmailSendEmail, inspAlert
inspIcsEsc  L55984-55984  function  tests: appointment-shift, insp-booking, str-cal-impersonate, str-cleaning (+2)
inspIcsStamp  L55985-55985  function  tests: appointment-shift, insp-booking
inspIcsFold  L55986-55986  function  tests: appointment-shift, insp-booking
inspSenderAddr  L55987-55987  function  tests: appointment-shift
inspIcs  L55989-56005  function  calls: inspIcsStamp, inspIcsEsc, inspBookUrl  tests: appointment-shift, insp-booking
inspGoogleCalUrl  L56006-56010  function  calls: inspIcsStamp, inspBookUrl  tests: appointment-shift, insp-booking
inspB64Wrapped  L56011-56011  function  calls: _utf8B64url  tests: insp-booking
inspBuildInviteMime  L56013-56022  function  calls: inspB64Wrapped  tests: insp-booking
inspSendPartnerEmail  L56023-56034  function async  calls: gmailSendEmail, demoGuardEmail, isStaging, gmailAccessToken, inspBuildInviteMime, inspSenderAddr, _utf8B64url  tests: appointment-shift, demo-guard, insp-booking
inspPartnerEmailHtml  L56035-56043  function  calls: esc, btn, inspGoogleCalUrl
inspNotifyPartner  L56044-56068  function async  calls: inspFmtEt, inspFmtEtTime, inspBookUrl, sendSMS, gmailSendEmail, inspPartnerEmailHtml, inspSendPartnerEmail, inspIcs, inspSenderAddr, plain, inspAlert  tests: insp-booking
inspBookingByManage  L56069-56073  function async  tabs: Insp_Bookings  calls: fetchTab  tests: insp-booking
inspBookStatus  L56074-56078  function async  calls: inspBookingByManage, json, inspPublicBooking
inspBookMine  L56081-56091  function async  tabs: Insp_Bookings  calls: inspCustomerByToken, json, fetchTab, isMissingTabError, inspPublicBooking, inspBookUrl  tests: insp-booking
inspBookIcs  L56093-56098  function async  calls: inspBookingByManage, json, inspIcs  tests: insp-booking
inspBookCancel  L56099-56107  function async  calls: inspBookingByManage, json, inspFinishBooking, inspHandleErr
inspApprovalInfo  L56109-56123  function async  tabs: Insp_Bookings  calls: inspVerifyApproveToken, json, fetchTab, inspFindConflicts, fetchConfig, inspStrBookingConflict, inspAdminBooking
inspApprovalDecide  L56124-56130  function async  calls: inspVerifyApproveToken, json, inspBookingDecide, inspHandleErr
inspAdminBooking  L56131-56135  function  calls: inspFmtEt, inspFmtEtTime  tests: insp-billing
inspConflictsFrom  L56141-56152  function  calls: inspFmtEt, inspFmtEtTime, inspEventsToBusy  tests: appointment-shift, insp-booking
inspFindConflicts  L56153-56155  function async  calls: inspConflictsFrom, inspCalListEvents  tests: insp-booking
inspBookingDecide  L56156-56175  function async  tabs: Insp_Bookings  calls: json, fetchTab, inspAdminBooking, inspFindConflicts, fetchConfig, inspAlert, inspStrBookingConflict, shiftOverlaps, shiftOccupied, shiftRange, inspFinishBooking  tests: insp-booking
inspFinishBooking  L56177-56211  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, inspCalStaged, inspCalFetch, inspBookingEventBody, inspAlert, updateRow, inspNotifyPartner, fetchTab, inspReconcileKeyPickup, inspEtDate, inspNotifyBrett, inspFmtEt (+2)
shiftQuarterUp  L56234-56234  function  tests: appointment-shift
shiftNum  L56235-56235  function
shiftDayLabel  L56236-56236  function
shiftRange  L56237-56237  function  calls: inspFmtEtTime
shiftParseWindow  L56240-56245  function  calls: inspParseHHMM  tests: appointment-shift
shiftHhmm  L56246-56246  function  calls: inspEtMinutes  tests: appointment-shift
shiftFmtClock  L56247-56247  function
shiftFormatWindow  L56248-56248  function  calls: shiftFmtClock  tests: appointment-shift
shiftHash  L56249-56249  function
shiftRelayPlan  L56256-56280  function  calls: shiftNum, shiftQuarterUp  tests: appointment-shift
shiftLatePlan  L56282-56296  function  tests: appointment-shift
shiftFinalOverlaps  L56298-56302  function  tests: appointment-shift
shiftOccupied  L56306-56323  function  tests: appointment-shift
shiftOverlaps  L56324-56324  function  tests: appointment-shift
shiftTokenState  L56326-56331  function  tests: appointment-shift
shiftReminderStage  L56333-56340  function  tests: appointment-shift
shiftPlanId  L56342-56344  function  calls: shiftHash  tests: appointment-shift
shiftEmailDraft  L56347-56361  function  calls: shiftDayLabel, shiftRange  tests: appointment-shift
shiftEmailValidate  L56363-56373  function  tests: appointment-shift
shiftEmailRender  L56375-56392  function  calls: esc, btn  tests: appointment-shift
shiftTenantText  L56394-56396  function  calls: shiftDayLabel  tests: appointment-shift
shiftAddrKey  L56398-56403  function  tests: appointment-shift
shiftCfgEmail  L56405-56405  function
shiftCfgName  L56406-56406  function
shiftEmailIntro  L56408-56411  function  calls: shiftDayLabel
shiftInput  L56412-56421  function  calls: inspErr  tests: appointment-shift
shiftReadTab  L56422-56428  function async  calls: fetchTab, isMissingTabError, inspErr
shiftCollect  L56430-56463  function async  tabs: Deliveries, Insp_Bookings, Insp_Customers, Properties, Vendors, Work_Orders  calls: inspEnsureTabsOnce, inspErr, shiftReadTab, inspEtDate, shiftNum, shiftParseWindow, woJobLabel, inspEtWallToMs  tests: appointment-shift
shiftPlan  L56465-56502  function  calls: inspEtWallToMs, inspDurationMin, shiftRelayPlan, shiftLatePlan, shiftHhmm, shiftRange, shiftFormatWindow, inspEtMinutes, inspEtDate  tests: appointment-shift
shiftAnnotate  L56504-56524  function async  calls: shiftFinalOverlaps, shiftOccupied, shiftOverlaps, shiftRange, inspCalListEvents, inspConflictsFrom
shiftTenantTargets  L56526-56539  function async  tabs: Insp_Properties, Insp_Units, Tenants  calls: fetchTab, shiftAddrKey, normalizePhone, tenantForQueuedText  tests: appointment-shift
shiftSummary  L56540-56549  function  calls: shiftCfgNameOf
shiftCfgNameOf  L56550-56550  function
shiftPublicItem  L56551-56551  arrow
shiftPreviewRoute  L56553-56579  function async  calls: shiftInput, fetchConfig, shiftCollect, shiftPlan, shiftAnnotate, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftTenantTargets, shiftTenantText, json (+3)  tests: appointment-shift
shiftRouteErr  L56580-56584  function async  calls: json, reportFailure  tests: appointment-shift
shiftTelemetry  L56587-56590  function async  calls: logTelemetry  tests: appointment-shift
shiftEventBody  L56591-56595  function  calls: inspBookingEventBody
shiftPatchEvent  L56596-56605  function async  calls: inspCalStaged, inspCalFetch
shiftApplyRoute  L56606-56608  function async  calls: shiftApply, shiftRouteErr
shiftApply  L56609-56703  function async  tabs: Insp_Bookings, Work_Orders  calls: shiftInput, fetchConfig, invalidateTabCache, shiftCollect, shiftPlan, shiftPlanId, json, shiftCfgEmail, shiftCfgName, shiftEmailDraft, shiftEmailIntro, shiftEmailValidate (+16)  tests: appointment-shift
shiftAppendLog  L56704-56706  function async  tabs: Insp_Bookings  calls: updateRowVerified
inspChangeUrl  L56708-56708  function
shiftBatchToken  L56709-56709  function async  calls: _hmac  tests: appointment-shift
shiftVerifyBatchToken  L56710-56715  function async  calls: shiftBatchToken  tests: appointment-shift
shiftEsc  L56716-56716  function
shiftNotifyBrett  L56717-56727  function async  calls: gmailSendEmail, shiftEsc, sendSMS, reportFailure
shiftNotifyTenants  L56730-56746  function async  tabs: Owners, Properties  calls: shiftTenantTargets, fetchTab, shiftTenantText, shiftRange, smsGatedSend  tests: appointment-shift
shiftCommit  L56748-56842  function async  tabs: Insp_Bookings, Insp_Customers  calls: fetchConfig, invalidateTabCache, fetchTab, inspAlert, out, shiftTokenState, shiftOverlaps, shiftOccupied, shiftRange, inspCalListEvents, inspConflictsFrom, inspStrBookingConflict (+22)  tests: appointment-shift
shiftCommitFail  L56843-56850  function async  tabs: Insp_Bookings  calls: updateRowVerified, inspAlert, shiftTelemetry, out  tests: appointment-shift
shiftChangesForToken  L56852-56860  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, shiftVerifyBatchToken
shiftPublicChange  L56861-56868  function  calls: shiftTokenState, shiftRange, shiftDayLabel, inspEtDate
shiftChangeInfo  L56869-56877  function async  calls: shiftChangesForToken, json, shiftPublicChange, inspBookUrl, reportFailure  tests: appointment-shift
shiftChangeApprove  L56878-56895  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, shiftPublicChange, shiftCommit, invalidateTabCache, fetchTab, shiftPublicFailText, reportFailure  tests: appointment-shift
shiftPublicFailText  L56896-56902  function
shiftChangeReschedule  L56903-56922  function async  tabs: Insp_Bookings  calls: shiftChangesForToken, json, fetchConfig, inspBookUrl, updateRowVerified, inspAlert, shiftCfgName, shiftPatchEvent, shiftEventBody, shiftRange, shiftNotifyBrett, shiftTelemetry (+1)  tests: appointment-shift
shiftProposalsList  L56925-56936  function async  tabs: Insp_Bookings, Insp_Customers  calls: inspEnsureTabsOnce, fetchTab, shiftDayLabel, inspEtDate, shiftRange, shiftReminderStage, json, shiftRouteErr  tests: appointment-shift
shiftForceApply  L56937-56943  function async  calls: json, shiftCommit, shiftRouteErr  tests: appointment-shift
shiftProposalCancel  L56944-56958  function async  tabs: Insp_Bookings  calls: json, fetchConfig, invalidateTabCache, fetchTab, updateRowVerified, inspAlert, shiftPatchEvent, shiftEventBody, reportFailure, shiftRouteErr  tests: appointment-shift
shiftRemindersRun  L56961-57004  function async  tabs: Insp_Bookings  calls: fetchConfig, inspEnsureTabsOnce, invalidateTabCache, fetchTab, updateRowVerified, shiftNotifyBrett, shiftReminderStage, shiftCfgName, shiftRange, inspFmtEt, inspAlert  tests: appointment-shift
schedRunInspShiftReminders  L57005-57009  function async  calls: schedStep, shiftRemindersRun
shiftTestSeed  L57012-57041  function async  tabs: Insp_Bookings, Insp_Customers  calls: isStaging, json, inspEnsureTabsOnce, fetchTab, addRow, inspRandToken, invalidateTabCache, inspEtWallToMs, inspEtDate, inspFmtEtTime, shiftRouteErr  tests: appointment-shift
inspOpenBlocksList  L57044-57056  function async  tabs: Insp_Open_Blocks  calls: fetchTab, isMissingTabError, json, inspDefaultBookByHours, fetchConfig, inspStrStatus, inspEtDate, inspBlockExpiryMs, inspFmtEt, inspStrDayInfo
inspOpenBlockAdd  L57057-57095  function async  tabs: Insp_Open_Blocks  calls: json, inspParseHHMM, inspEtDate, inspEtWallToMs, ensureInspTabs, fetchConfig, inspDefaultBookByHours, addRow, inspBlockExpiryMs, inspFmtEt, inspStrStatus, inspStrDayInfo (+1)
inspReopenCloseTime  L57110-57133  function  calls: inspBlockWindowEndMs, inspEtWallToMs, inspAddDays, inspEtDate, inspEtMinutes, inspFmtEt  tests: insp-reopen-block
inspReopenMessage  L57135-57144  function  calls: inspEtWallToMs, inspBlockWindowEndMs, inspFmtEtTime, inspFmtEt, esc  tests: insp-reopen-block
inspReopenRecipients  L57147-57153  function  calls: inspEtDate  tests: insp-reopen-block
inspOpenBlockReopen  L57154-57237  function async  tabs: Insp_Bookings, Insp_Customers, Insp_Open_Blocks  calls: json, fetchTab, fetchConfig, inspDefaultBookByHours, inspBlockExpiryMs, inspStrStatus, isMissingTabError, inspReopenRecipients, inspReopenCloseTime, inspFmtEt, inspReopenMessage, ensureInspTabs (+6)  tests: insp-reopen-block
inspBookingsList  L57238-57243  function async  tabs: Insp_Bookings  calls: fetchTab, isMissingTabError, json
inspBookingAdminDecide  L57244-57246  function async  calls: inspBookingDecide, inspHandleErr
inspBookingAdminCancel  L57247-57255  function async  tabs: Insp_Bookings  calls: fetchTab, json, inspFinishBooking, inspHandleErr
inspCustomerKeyPickup  L57258-57277  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspGeocode, updateRow, inspHandleErr  tests: insp-booking
inspBookLinkEnsure  L57278-57286  function async  tabs: Insp_Customers  calls: json, ensureInspTabs, fetchTab, inspRandToken, updateRow, inspBookUrl
inspCalendarTest  L57289-57326  function async  calls: fetchConfig, inspCalendarId, strCalAs, inspCalStaged, getCalendarAccessToken, inspCalListEvents, inspCalFetch, inspGeocode, inspRouteMatrix, json  tests: str-cal-impersonate
fiRoute  L57359-57372  function async  calls: sheetsQuotaBusyError, logTelemetry, fiErr  tests: fi-attach-drive-originals, fi-billing-card, fi-duplicate-check, fi-field-inspection (+6)
fiErr  L57373-57373  function  calls: json  tests: asset-outlook, asset-recall, asset-registry, asset-seed-delivery (+5)
fiStr  L57374-57374  function  tests: asset-registry, asset-seed-delivery, asset-warranty, plate-reader (+1)
fiContractorize  L57385-57411  function  calls: plural  tests: asset-registry, asset-seed-delivery, asset-warranty, fi-contractor-wording (+1)
fiClean  L57412-57412  function  calls: fiContractorize, fiStr  tests: asset-registry, asset-seed-delivery, asset-warranty, plate-reader
fiScrubDocForReport  L57414-57432  function  calls: fiEquipHasInfo, fiContractorize  tests: fi-multi-unit-building, fi-urgent-send, fi-wo-convert
fiIsAdmin  L57433-57438  function  calls: isStaging  tests: fi-field-inspection
fiSha256  L57439-57442  function async
fiSerialize  L57444-57444  function  tests: fi-field-inspection
fiChunk  L57445-57445  function  tests: fi-field-inspection
fiJoinRow  L57446-57446  function  tests: fi-compare, fi-premier-repair, fi-wo-convert, plate-reader
fiSeverityRank  L57447-57447  function
fiNormalizeIssue  L57450-57470  function  calls: fiClean, fiStr  tests: fi-contractor-wording, fi-field-inspection, fi-round2
fiNormalizeIssues  L57471-57476  function  calls: fiNormalizeIssue  tests: fi-field-inspection
fiExtractJson  L57477-57483  function  tests: asset-registry, asset-seed-delivery, fi-field-inspection, plate-reader
fiValidateAccess  L57487-57492  function
fiValidateVisit  L57493-57516  function
fiValidateDoc  L57517-57563  function  calls: fiValidateEquipment, fiValidateAccess, fiValidateVoiceNotes, fiValidateVisit, fiValidateLayout, fiWoValidateGroups  tests: fi-duplicate-check, fi-electrical-panel, fi-field-inspection, fi-multi-unit-building (+4)
fiPhotoIds  L57564-57572  function  tests: fi-compare, fi-round2
fiFingerprint  L57573-57578  function  tests: fi-field-inspection
fiTradeRollup  L57579-57592  function  calls: fiSeverityRank  tests: fi-field-inspection
fiPublishChecks  L57594-57616  function  calls: fiPhotoIds, fiBlankEquipment, fiFingerprint  tests: fi-field-inspection, fi-multi-unit-building, fi-visit-bookings
fiBuildStructurePrompt  L57617-57620  function  calls: fiStr  tests: fi-field-inspection
fiBuildSummaryPrompt  L57634-57641  function  calls: fiStr
fiNormalizeSummary  L57643-57652  function  calls: fiClean
fiHtmlEsc  L57653-57653  function
fiBrandContactLine  L57654-57657  function  tests: fi-round2
fiBuildEmail  L57658-57663  function  calls: fiHtmlEsc, fiBrandContactLine  tests: fi-round2
fiEnsureTabs  L57666-57681  function async  tabs: FI_Brands  calls: sheetsRequest, ensureColumns, fiReadFresh, fiWriteRow  tests: fi-compare, fi-photo-quota
fiReadFresh  L57687-57694  function async  calls: invalidateTabCache, sheetsRequest  tests: fi-compare, fi-full-size-photos, fi-photo-quota, plate-reader
fiWriteRow  L57695-57700  function async  calls: sheetsRequest, col  tests: fi-billed-collapse, fi-compare, fi-photo-quota
fiFindInspection  L57701-57705  function async  calls: fiReadFresh  tests: fi-compare, fi-photo-quota, fi-wo-convert, plate-reader
fiInspCacheDrop  L57712-57712  function  tests: fi-photo-quota
