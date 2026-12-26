# worker-17 - worker.js lines 60868-63752
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

plateReviewSave  L60868-60893  function async  tabs: Units  calls: plateRows, plateReviewRow, fiErr, fetchTab, plateResolveUnit, plateApplyFilter, fiNormalizeEquipment, assetSave, fiWoReadJson, plateUpdate, plateNowIso, plateTelemetry (+1)  tests: plate-reader
plateReviewDismiss  L60894-60900  function async  calls: plateRows, plateReviewRow, fiErr, plateUpdate, plateNowIso, fiStr, plateTelemetry, json
plateReviewReplacement  L60902-60916  function async  tabs: Asset_Registry  calls: plateRows, plateReviewRow, fiErr, updateRowVerified, plateNowIso, plateUpdate, plateTelemetry, json  tests: plate-reader
plateMissingDismiss  L60917-60922  function async  calls: plateRows, fiErr, plateUpdate, plateNowIso, fiStr, json
plateAssetDeactivate  L60924-60935  function async  tabs: Asset_Registry  calls: fiStr, fiErr, assetRows, json, updateRowVerified, plateNowIso, plateTelemetry  tests: plate-reader
plateDecisions  L60938-60950  function async  calls: plateRows, plateKindLabel, assetEasternToday, json  tests: plate-reader
plateBackfill  L60953-60989  function async  tabs: Attachments, Work_Orders  calls: plateEnsure, fetchTab, plateLooksImage, plateRows, fiErr, plateId, plateAppend, plateTelemetry, json, plateBudget, plateRunRef, sheetsQuotaBusyError  tests: plate-reader
recallNormModel  L61011-61011  arrow  tests: asset-recall
recallNormBrand  L61012-61012  arrow
recallText  L61014-61017  function
recallMatch  L61021-61031  function  calls: recallNormModel, recallText  tests: asset-recall
recallUrl  L61033-61035  function  tests: asset-recall
recallFetch  L61037-61054  function async  calls: recallUrl  tests: asset-recall
recallSince  L61056-61060  function  tests: asset-recall
recallGroupByBrand  L61062-61072  function  calls: recallNormBrand, recallNormModel  tests: asset-recall
recallRows  L61073-61076  function async  tabs: Asset_Recalls  calls: fetchTab, isMissingTabError
recallTelemetry  L61077-61080  function async  calls: logTelemetry
recallReadProgress  L61082-61087  function async  calls: fetchConfig
recallWriteConfig  L61088-61092  function async  calls: setConfigKey
recallBuildRow  L61094-61098  function  tests: asset-recall
schedRunAssetRecallCheck  L61101-61186  function async  tabs: Asset_Recalls, Asset_Registry, Properties, Units  calls: fetchTab, isMissingTabError, recallTelemetry, recallGroupByBrand, recallReadProgress, recallSince, ensureTab, ensureColumns, recallRows, recallFetch, recallMatch, updateRowVerified (+5)  tests: asset-recall
recallList  L61187-61193  function async  calls: fiErr, recallRows, json, fetchConfig  tests: asset-recall
recallSetStatus  L61194-61205  function async  tabs: Asset_Recalls  calls: fiErr, recallRows, updateRowVerified, json  tests: asset-recall
insbRateCents  L61230-61230  function  tests: insp-billing
insbTripCents  L61232-61244  function  calls: insbRateCents  tests: insp-billing
insbMarkup  L61246-61257  function  tests: insp-billing
insbNormWO  L61259-61259  function  tests: fi-billing-card, insp-billing, insp-book-wo-optional
insbOwnerInvoiceNumber  L61261-61266  function  calls: insbNormWO  tests: insp-billing
insbDollars  L61267-61267  function  tests: insp-billing
insbMDY  L61268-61268  function  tests: insp-billing
insbEmails  L61269-61269  function  tests: insp-billing
insbEmailOk  L61270-61270  function  tests: insp-billing
insbAddrLines  L61272-61277  function  tests: insp-billing
insbRecipients  L61281-61292  function  calls: insbEmails, insbEmailOk  tests: insp-billing
insbPlan  L61295-61338  function  calls: insbNormWO, insbTripCents, insbRecipients, insbOwnerInvoiceNumber, insbMarkup, insbAddrLines, inspAddDays  tests: insp-billing
insbAscii  L61342-61344  function  tests: insp-billing
insbTextWidth  L61345-61345  function  calls: insbAscii  tests: insp-billing
insbWrap  L61346-61350  function  calls: insbAscii, insbTextWidth  tests: insp-billing
insbPdfEsc  L61351-61351  function  calls: insbAscii
insbPdfBytes  L61353-61383  function  calls: insbTextWidth, insbPdfEsc  tests: insp-billing
insbOwnerInvoiceOps  L61387-61415  function  calls: insbWrap, insbMDY, insbTextWidth, insbDollars  tests: insp-billing
insbEnsureColumns  L61417-61420  function async  tabs: Insp_Bookings, Insp_Customers  calls: ensureColumns
insbJobType  L61425-61425  function  tests: insp-billing
insbFail  L61426-61429  function async  calls: logTelemetry, insbJobType  tests: fi-billing-card
insbOk  L61431-61434  function async  calls: logTelemetry
insbUnlock  L61436-61443  function async  tabs: Insp_Bookings  calls: invalidateTabCache, fetchTab, updateRowVerified, insbFail
insbLogLine  L61444-61444  function
insbB64  L61446-61446  function  calls: _b64urlBytes  tests: insp-billing
insbSendMail  L61449-61483  function async  calls: demoGuardEmail, isStaging, fetchConfig, gmailAccessToken, insbB64, _utf8B64url  tests: demo-guard
insbQbInvoicePdf  L61485-61491  function async  calls: qbBase
insbQbItem  L61494-61518  function async  calls: fetchConfig, qbApi, qbFault, qbDupId, failSetConfig, insbFail
insbQbFindInvoice  L61521-61531  function async  calls: qbApi, qbFault
insbWoInUse  L61532-61532  function  tests: insp-billing
insbCustomerRow  L61533-61537  function  calls: insbAddrLines, insbEmails  tests: insp-billing
insbQbStubbed  L61539-61539  function  calls: isStaging  tests: insp-billing
insbPublicBooking  L61540-61540  function  calls: inspAdminBooking
insbLoad  L61543-61551  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json
insbTodayEt  L61552-61552  function  calls: inspEtDate
insbPreview  L61554-61565  function async  calls: insbLoad, insbPlan, insbTodayEt, qbLookupExisting, insbEmails, qbAccessToken, insbFail, json, insbPublicBooking  tests: insp-billing
insbOwnerPdf  L61567-61571  function  calls: insbAddrLines, insbNormWO, insbPdfBytes, insbOwnerInvoiceOps  tests: insp-billing
insbIsHold  L61576-61576  function
insbDeliver  L61577-61667  function async  tabs: Insp_Bookings  calls: insbIsHold, insbFail, insbQbInvoicePdf, insbOwnerPdf, insbDollars, _escHtml, invalidateTabCache, fetchTab, updateRowVerified, insbSendMail, insbLogLine
insbComplete  L61669-61796  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbLoad, insbPlan, insbTodayEt, insbPublicBooking, insbFail, insbDollars, updateRowVerified, insbLogLine, inspRandToken, insbQbStubbed, qbAccessToken (+15)  tests: insp-billing
insbCustomerConfig  L61798-61818  function async  tabs: Insp_Bookings, Insp_Customers  calls: json, insbEnsureColumns, insbMarkup, insbEmails, insbEmailOk, updateRowVerified, fetchTab, insbFail  tests: insp-billing
insbSetWO  L61820-61832  function async  tabs: Insp_Bookings  calls: insbLoad, insbNormWO, json, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, insbPublicBooking, insbFail  tests: insp-billing
insbBackfillWo  L61839-61878  function async  tabs: Insp_Bookings  calls: json, insbEnsureColumns, invalidateTabCache, insbNormWO, fetchTab, insbWoInUse, updateRowVerified, insbLogLine, logTelemetry  tests: fi-billed-collapse, insp-billing
insbQbBalance  L61881-61889  function async  calls: qbApi, qbFault
insbCheckPaid  L61891-61913  function async  tabs: Insp_Bookings  calls: insbEnsureColumns, invalidateTabCache, fetchTab, json, insbQbStubbed, qbAccessToken, insbQbBalance, updateRowVerified, insbLogLine, insbFail, insbOk  tests: fi-billing-card, insp-billing
insbMarkPaid  L61915-61933  function async  tabs: Insp_Bookings  calls: json, insbLoad, insbPublicBooking, updateRowVerified, insbLogLine, insbTodayEt, insbFail  tests: fi-billing-card, insp-billing
fiBilling  L61935-61944  function async  tabs: Insp_Bookings, Insp_Customers  calls: fiErr, insbEnsureColumns, invalidateTabCache, fetchTab, json, insbPublicBooking  tests: insp-billing
insbQueue  L61946-61962  function async  tabs: Insp_Bookings, Insp_Customers  calls: insbEnsureColumns, fetchTab, insbPublicBooking, insbIsHold, json, insbFail  tests: insp-billing
insbReleaseOwner  L61966-62009  function async  tabs: Insp_Bookings  calls: insbLoad, insbIsHold, json, insbPlan, inspEtDate, insbTodayEt, insbDollars, inspRandToken, updateRowVerified, insbDeliver, insbFail, insbUnlock (+4)  tests: insp-billing
insbCustomerUpdate  L62011-62015  function async  tabs: Insp_Customers  calls: insbFail, json, updateRow  tests: insp-billing
insbPdfDownload  L62017-62031  function async  calls: insbLoad, json, insbQbInvoicePdf, qbAccessToken, insbOwnerPdf, inspEtDate, insbFail  tests: insp-billing
ulid  L62049-62055  function  tests: tasks-list-sync, tasks-store
J  L62099-62099  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+8)
hex  L62101-62101  arrow  tests: fi-match-originals, fi-round2, fix-check, helper-vendors (+5)
sha256Hex  L62102-62102  function async  calls: hex
randHex  L62103-62103  function  calls: hex
ctEq  L62104-62104  function
pbkdf2  L62105-62109  function async  calls: hex
normListName  L62112-62112  function  tests: tasks-list-sync
stripMarker  L62115-62120  function  tests: tasks-store
withMarker  L62121-62126  function  tests: tasks-store
googleDueToDate  L62127-62127  function  tests: tasks-store
dateToGoogleDue  L62128-62128  function
stripWaitingPrefix  L62129-62129  function
TasksStore.constructor  L62132-62135  class-method
TasksStore.q  L62136-62136  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.one  L62137-62137  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.run  L62138-62138  class-method  tests: activity-log, tasks-list-sync, tasks-store
TasksStore.tx  L62139-62139  class-method  tests: tasks-list-sync
TasksStore.init  L62142-62181  class-method  calls: t  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.seed  L62182-62193  class-method  calls: ulid  tests: tasks-store
TasksStore.migrateStatusColours  L62196-62209  class-method  calls: ulid
TasksStore.nextSeq  L62210-62210  class-method
TasksStore.setting  L62211-62211  class-method
TasksStore.settingNum  L62212-62212  class-method
TasksStore.setServerSetting  L62213-62213  class-method
TasksStore.ftsText  L62216-62221  class-method
TasksStore.tagNames  L62222-62226  class-method  tests: tasks-store
TasksStore.ftsPut  L62227-62237  class-method
TasksStore.kindOf  L62238-62238  class-method
TasksStore.afterWrite  L62239-62243  class-method
TasksStore.insertRaw  L62246-62255  class-method  tests: tasks-store
TasksStore.upsertFields  L62257-62278  class-method
TasksStore.coerce  L62279-62287  class-method
TasksStore.touchTask  L62288-62288  class-method
TasksStore.logConflict  L62289-62291  class-method
TasksStore.setTrash  L62292-62297  class-method
TasksStore.purge  L62298-62302  class-method
TasksStore.clampEdited  L62305-62305  class-method
TasksStore.applyMutation  L62306-62331  class-method  calls: ulid  tests: tasks-list-sync
TasksStore.reindexTag  L62333-62341  class-method
TasksStore.checkSingleFacet  L62342-62352  class-method
TasksStore.statusSideEffects  L62353-62358  class-method
TasksStore.push  L62359-62373  class-method async  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.maxSeq  L62374-62374  class-method  tests: tasks-list-sync
TasksStore.publicRow  L62375-62375  class-method
TasksStore.pull  L62378-62393  class-method  tests: tasks-store, tasks-worker
TasksStore.search  L62396-62416  class-method  tests: tasks-store, tasks-worker
TasksStore.now  L62419-62419  class-method  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.hasPassword  L62420-62420  class-method
TasksStore.lockState  L62421-62421  class-method
TasksStore.bump  L62422-62429  class-method
TasksStore.clearBumps  L62430-62430  class-method
TasksStore.mintCode  L62431-62438  class-method async  calls: randHex, sha256Hex  tests: tasks-worker
TasksStore.checkCode  L62439-62446  class-method async  calls: ctEq, sha256Hex
TasksStore.setPassword  L62447-62449  class-method async  calls: randHex, pbkdf2
TasksStore.newSession  L62450-62454  class-method async  calls: randHex, ulid, sha256Hex
TasksStore.sessionFrom  L62455-62460  class-method async  calls: sha256Hex
TasksStore.bridgeOk  L62461-62464  class-method async  calls: ctEq, sha256Hex
TasksStore.bget  L62467-62467  class-method  tests: tasks-list-sync
TasksStore.bset  L62468-62468  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mode  L62469-62469  class-method  tests: tasks-store
TasksStore.setMode  L62470-62470  class-method  tests: tasks-list-sync, tasks-store
TasksStore.logSync  L62471-62471  class-method
TasksStore.defaultStatus  L62472-62472  class-method  tests: tasks-list-sync, tasks-store
TasksStore.doneStatus  L62473-62473  class-method  tests: tasks-store
TasksStore.waitingStatusId  L62474-62474  class-method  tests: tasks-store
TasksStore.listForGoogle  L62475-62488  class-method  calls: normListName, ulid
TasksStore.requeueListTasks  L62490-62496  class-method
TasksStore.dupListGroups  L62498-62502  class-method  calls: normListName
TasksStore.mergeDuplicateLists  L62504-62530  class-method
TasksStore.notInGoogleWhere  L62532-62532  class-method
TasksStore.notInGoogleCount  L62533-62533  class-method
TasksStore.selfHeal  L62535-62540  class-method
TasksStore.applyGoogleTask  L62542-62564  class-method  calls: stripWaitingPrefix, stripMarker, googleDueToDate, ulid
TasksStore.ensureProjectFor  L62566-62573  class-method  calls: ulid
TasksStore.ingestGoogle  L62574-62598  class-method async  tests: tasks-list-sync
TasksStore.trackFullListing  L62599-62606  class-method
TasksStore.importCounts  L62607-62615  class-method
TasksStore.applyImport  L62616-62633  class-method
TasksStore.nextStepFor  L62634-62637  class-method
TasksStore.googleOps  L62638-62667  class-method  calls: dateToGoogleDue, withMarker  tests: tasks-list-sync
TasksStore.applyReport  L62668-62685  class-method  tests: tasks-list-sync
TasksStore.ensureListGid  L62686-62692  class-method  calls: normListName, ulid
TasksStore.importKeep  L62695-62713  class-method  calls: ulid
TasksStore.freeTagId  L62714-62721  class-method  calls: ulid
TasksStore.daily  L62724-62741  class-method  tests: tasks-store, tasks-worker
TasksStore.watch  L62743-62768  class-method  tests: tasks-list-sync, tasks-store
TasksStore.mirror  L62769-62773  class-method  tests: tasks-store, tasks-worker
TasksStore.health  L62775-62779  class-method  tests: tasks-list-sync, tasks-store, tasks-worker
TasksStore.fetch  L62782-62916  class-method async  calls: J, ulid, ctEq, sha256Hex, randHex, pbkdf2  tests: activity-log, tasks-list-sync, tasks-store, tasks-worker
TasksStore.tagByName  L62917-62917  class-method
TasksStore.internal  L62920-62925  class-method async  tests: activity-log, tasks-store, tasks-worker
J  L62953-62953  arrow  tests: appointment-shift, delivery-email-intake, delivery-job-po-prep, fi-visit-bookings (+8)
hex  L62955-62955  arrow  tests: fi-match-originals, fi-round2, fix-check, helper-vendors (+5)
crewSha256  L62956-62956  function async  calls: hex  tests: crew-store
randHex  L62957-62957  function  calls: hex
newId  L62958-62958  function  calls: randHex  tests: auth-session-pin-failure-reports, money-proposals-qb-link-failure-reports, money-receipts-qb-failure-reports, wo-split
ctEq  L62959-62959  function
pinHash  L62960-62964  function async  calls: hex
clip  L62965-62965  arrow  tests: fi-round2, rc-ui
crewNewToken  L62966-62966  function  calls: randHex
firstName  L62967-62967  function
codeAllowed  L62971-62975  function  tests: crew-store
validPin  L62976-62976  function
crewVisitPlan  L62981-62988  function  tests: crew-store
crewSummary  L62991-63015  function  calls: esc  tests: crew-checklist, crew-stock, crew-store
stockState  L63024-63037  function  tests: crew-stock
stockOneMoreUse  L63039-63039  function  calls: stockState  tests: crew-stock
parseStores  L63040-63043  function  calls: clip
etDate  L63050-63050  function  tests: crew-checklist, fi-premier-repair, fi-visit-bookings, overnight-heartbeat
validDate  L63051-63051  function
dayNum  L63052-63052  function
addDays  L63053-63053  function  calls: dayNum  tests: crew-checklist, tenant-roster, vendor-job-order
etDayDiff  L63055-63055  function  calls: dayNum, etDate  tests: crew-checklist
dateToMs  L63056-63056  function  tests: crew-checklist
isRecurring  L63057-63057  arrow
taskDue  L63059-63063  function  calls: isRecurring, etDayDiff  tests: crew-checklist
taskNextDue  L63064-63067  function  calls: isRecurring, addDays, etDate  tests: crew-checklist
taskForPerson  L63069-63076  function  tests: crew-checklist
validWho  L63077-63077  function
pickDeepArea  L63080-63089  function  calls: etDayDiff  tests: crew-checklist
restockLines  L63092-63095  function  calls: isRecurring  tests: crew-checklist
parseArr  L63096-63096  arrow
CrewStore.constructor  L63099-63099  class-method
CrewStore.q  L63100-63100  class-method  tests: crew-visit-worker
CrewStore.one  L63101-63101  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.run  L63102-63102  class-method  tests: crew-stock, crew-store, crew-visit-worker, crew-worker
CrewStore.tx  L63103-63103  class-method
CrewStore.init  L63105-63135  class-method  tests: crew-visit-worker, crew-worker
CrewStore.event  L63136-63136  class-method  calls: clip  tests: crew-checklist, crew-stock
CrewStore.person  L63137-63137  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.site  L63138-63138  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.fetch  L63140-63154  class-method async  calls: J, out  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.fail  L63155-63155  class-method  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.internal  L63158-63210  class-method async  calls: clip, parseStores  tests: crew-checklist, crew-stock, crew-store
CrewStore.page  L63212-63226  class-method  calls: validDate, etDate, firstName  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.vid  L63229-63229  class-method  tests: crew-checklist, crew-visit-worker
CrewStore.visitRow  L63230-63230  class-method
CrewStore.visitPublic  L63231-63235  class-method  calls: parseArr
CrewStore.ensureVisit  L63237-63242  class-method
CrewStore.assigned  L63244-63249  class-method  tests: crew-checklist, crew-store, crew-visit-worker, crew-worker
CrewStore.siteInfo  L63250-63250  class-method
CrewStore.deepEligible  L63251-63251  class-method  calls: parseArr
CrewStore.siteSlice  L63253-63272  class-method  calls: taskForPerson, taskDue, pickDeepArea, restockLines
CrewStore.slices  L63273-63279  class-method  calls: validDate, etDate  tests: crew-checklist
CrewStore.cleanPlan  L63280-63283  class-method  calls: validDate, clip
CrewStore.visit  L63284-63349  class-method  calls: validDate, etDate, firstName, clip, parseArr, taskForPerson, isRecurring  tests: crew-checklist, crew-store, crew-visit-worker, crew-worker
CrewStore.cleanRowId  L63351-63351  class-method
CrewStore.photoGuard  L63355-63360  class-method  calls: validDate, dayNum
CrewStore.photoIntent  L63361-63372  class-method  calls: validDate, etDate, clip
CrewStore.photoName  L63374-63380  class-method  calls: validDate, etDate, firstName
CrewStore.photoAttach  L63381-63395  class-method  calls: parseArr
CrewStore.setPin  L63397-63405  class-method async  calls: validPin, randHex, pinHash
CrewStore.codes  L63407-63435  class-method async  calls: codeAllowed, validPin, ctEq, pinHash  tests: crew-stock, crew-store, crew-worker
CrewStore.admin  L63438-63593  class-method async  calls: clip, newId, crewNewToken, crewSha256, validDate, etDate, dateToMs  tests: crew-checklist, crew-stock, crew-store, crew-visit-worker (+1)
CrewStore.saveArea  L63594-63605  class-method  calls: clip, newId
CrewStore.taskFields  L63607-63617  class-method  calls: clip, validWho
CrewStore.saveTask  L63618-63628  class-method  calls: newId, clip
CrewStore.checklistBulk  L63631-63656  class-method  calls: clip, newId
CrewStore.saveAreaBulk  L63657-63660  class-method  calls: newId
CrewStore.amountText  L63661-63665  class-method
CrewStore.locName  L63666-63666  class-method
CrewStore.itemPublic  L63668-63675  class-method  calls: stockState, firstName, stockOneMoreUse
CrewStore.setCount  L63677-63690  class-method  calls: stockState
CrewStore.stockTap  L63691-63707  class-method  calls: firstName
CrewStore.cleanCount  L63708-63713  class-method
CrewStore.itemFields  L63714-63723  class-method  calls: clip, parseStores
CrewStore.saveItem  L63724-63735  class-method  calls: newId, stockState
CrewStore.adminState  L63736-63752  class-method  calls: parseArr, parseStores, taskNextDue, taskDue, etDate
