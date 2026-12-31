# Sheet tabs -> functions that touch them (105 tabs)
A tab is "touched" when its name is a string literal (or a top-level const holding one) passed to fetchTab / fetchTabs / ensureColumns / updateRow / addRow / sheetsRequest ranges, or to another call alongside a known tab name.

## AR_Reminders (1)
arReminderLog  worker.js:35929-35938

## AR_Report_Log (1)
arReportSend  worker.js:36164-36207

## AR_Report_OptIn (2)
arReportOptInList  worker.js:36209-36213
arReportSetOptIn  worker.js:36221-36237

## Activity_Log (1)
schedRunActivityFlush  worker.js:1844-1888

## Asset_Recalls (3)
recallRows  worker.js:62426-62429
schedRunAssetRecallCheck  worker.js:62454-62539
recallSetStatus  worker.js:62547-62558

## Asset_Registry (11)
propertyMergeTwinWarnings  worker.js:40216-40236
assetRows  worker.js:61190-61193
assetSave  worker.js:61234-61269
assetEnsureTab  worker.js:61286-61289
assetSeedFromDelivery  worker.js:61311-61345
assetOutlook  worker.js:61574-61623
plateSaveAsset  worker.js:62020-62035
plateApplyFilter  worker.js:62037-62049
plateReviewReplacement  worker.js:62255-62269
plateAssetDeactivate  worker.js:62277-62288
schedRunAssetRecallCheck  worker.js:62454-62539

## Attachments (29)
_hubWorkerCore.fetch  worker.js:225-1537
demoWipeSlotData  worker.js:2698-2707
demoSeedSlot  worker.js:2739-2745
getAttachments  worker.js:4250-4277
viewInternalFile  worker.js:4288-4330
viewOwnerReceiptFile  worker.js:4358-4386
listAttachments  worker.js:4424-4430
handlePhotoUploadClean  worker.js:4434-4513
addReceipt  worker.js:4787-4870
voidAttachmentForReceipt  worker.js:6629-6641
scopeToWO  worker.js:7551-7575
backfillReceiptAttachments  worker.js:8099-8139
scopeProposalPhotos  worker.js:8626-8641
smsIntakeCopyPhotos  worker.js:12852-12899
addonSubmit  worker.js:13133-13171
addonList  worker.js:13216-13255
addonOwnerNotice  worker.js:13293-13358
woDuplicate  worker.js:14350-14486
invoiceV2Plan  worker.js:16920-17002
moveVendorBillToNewWO  worker.js:17727-17849
vendorJobAll  worker.js:20092-20115
logAttachment  worker.js:21953-21970
uploadAttachWO  worker.js:22235-22263
adminShareAttachments  worker.js:22292-22392
processVendorNudges  worker.js:22715-22829
woSharedRead  worker.js:38792-38856
hubTestWriteAllowed  worker.js:41934-42677
plateContext  worker.js:61875-61898
plateBackfill  worker.js:62306-62342

## Bill_Drafts (4)
billDraftRow  worker.js:17312-17317
billDraftMark  worker.js:17319-17329
billDraftSave  worker.js:17344-17369
billDraftClear  worker.js:17370-17376

## Config (10)
vendorWorkorders  worker.js:15565-15619
adminDuplicateProperties  worker.js:21566-21580
smsSigReadMode  worker.js:23081-23088
schedReadConfigRows  worker.js:26471-26475
getConfig  worker.js:41374-41381
__cfgDrop  worker.js:41437-41437
configCachedRows  worker.js:41476-41499
fetchConfig  worker.js:41500-41510
qbConfigRefreshToken  worker.js:42968-42973
strAdminConfig  worker.js:55717-55737

## Decision_Inbox_Mirror (3)
diCardsRead  worker.js:33456-33468
diMirrorWrite  worker.js:33471-33498
diAnswerWrite  worker.js:33502-33569

## Deliveries (15)
mqDeliveryNoticeRetired  worker.js:25142-25152
ensureDeliveryTab  worker.js:50453-50463
deliveriesList  worker.js:50467-50494
deliveryAdd  worker.js:50498-50524
deliveryRelay  worker.js:50532-50563
deliveryReadTabs  worker.js:51251-51257
deliveryEnsureWO  worker.js:51319-51349
deliveryRsvpLoad  worker.js:51510-51523
deliveryRsvpPost  worker.js:51545-51602
deliveryEmailIntake  worker.js:51745-52186
deliveryRetireNonAppliance  worker.js:52211-52262
shiftCollect  worker.js:57783-57816
assetSeedForDelivery  worker.js:61348-61378
assetSeedFromDeliveries  worker.js:61380-61407
deliveryUpdateSeeding  worker.js:61410-61424

## Delivery_Ignored (4)
ensureDeliveryIgnoredTab  worker.js:51274-51279
deliveryIgnoredRead  worker.js:51280-51283
deliveryIgnoredTouch  worker.js:51295-51297
deliveryIgnoredRemember  worker.js:51299-51315

## Deploy_Gate_Log (1)
deployGateRecord  worker.js:34557-34566

## Estimates (29)
portalBackfillPlan  worker.js:3200-3233
woPushToScope  worker.js:7602-7776
scopeReturnToWO  worker.js:7829-7992
addonSubmit  worker.js:13133-13171
addonWithdraw  worker.js:13174-13198
addonList  worker.js:13216-13255
addonOwnerNotice  worker.js:13293-13358
woVoid  worker.js:13398-13441
woBidGroupGet  worker.js:14522-14541
maxPriceGateResponse  worker.js:15099-15113
updateStatus  worker.js:15205-15334
invoiceV2Plan  worker.js:16920-17002
vendorWorkData  worker.js:18133-18138
retranslateEstimate  worker.js:18480-18496
listEstimates  worker.js:18498-18504
processEstimateReminders  worker.js:18609-18631
flagEstimate  worker.js:19046-19065
backfillApprovalStage  worker.js:19102-19145
unapproveEstimate  worker.js:19147-19190
approveEstimate  worker.js:19204-19252
depositApprove  worker.js:19272-19401
depositLink  worker.js:19443-19530
addEstimateVersion  worker.js:19852-19936
vendorJobAll  worker.js:20092-20115
generateEstimateText  worker.js:20215-20240
schedPreflight  worker.js:28017-28082
hubTestWriteAllowed  worker.js:41934-42677
qbReadyQueue  worker.js:48237-48312
qbSendInvoice  worker.js:49268-49925

## FI_Brands (6)
hubTestWriteAllowed  worker.js:41934-42677
fiEnsureTabs  worker.js:59019-59034
fiResolveBrand  worker.js:59082-59090
fiList  worker.js:59118-59128
fiSave  worker.js:59224-59277
fiBrandSave  worker.js:59543-59585

## FI_Issue_Types (4)
hubTestWriteAllowed  worker.js:41934-42677
fiTypesLoad  worker.js:60132-60142
fiTypesSave  worker.js:60148-60167
fiTypesTouch  worker.js:60169-60203

## FI_Photos (15)
fiPhotoSizes  worker.js:59130-59141
fiCompare  worker.js:59179-59204
fiPhotoUpload  worker.js:59283-59341
fiPhotoUploadOriginal  worker.js:59347-59391
fiViewLoad  worker.js:59410-59422
fiReport  worker.js:59452-59486
fiPublish  worker.js:59515-59542
fiUrgentSend  worker.js:59653-59761
fiReadLabel  worker.js:60385-60409
fiBridgeContext  worker.js:60730-60751
fiOrigBridge  worker.js:60752-60841
fiFolderOrganize  worker.js:60913-60946
fiWoPlan  worker.js:61051-61080
fiWoCreate  worker.js:61081-61143
plateContext  worker.js:61875-61898

## Failure_Events (3)
failEnsureTabs  worker.js:25694-25699
reportFailure  worker.js:25701-25716
failRollupRun  worker.js:25847-25927

## Failures (7)
failEnsureTabs  worker.js:25694-25699
failRollupRun  worker.js:25847-25927
failLedgerAll  worker.js:25939-25947
failUpdate  worker.js:25963-25984
adminFailQueueReconcile  worker.js:26337-26345
failStatusForScheduler  worker.js:26356-26361
hbOpenCounts  worker.js:27856-27862

## Hub_Improvements (4)
hubImpUpdate  worker.js:33824-33827
hubImpAdd  worker.js:33828-33831
hubImpPull  worker.js:33861-33902
hubImpReconcile  worker.js:33905-33940

## Insp_Availability_Rules (3)
_hubWorkerCore.fetch  worker.js:225-1537
inspAvailabilityGet  worker.js:52819-52828
inspAvailabilityAdd  worker.js:52829-52837

## Insp_Blackouts (4)
_hubWorkerCore.fetch  worker.js:225-1537
inspAvailabilityGet  worker.js:52819-52828
inspBlackoutAdd  worker.js:52851-52893
inspAvailability  worker.js:57078-57141

## Insp_Bookings (44)
hubTestWriteAllowed  worker.js:41934-42677
inspStrGuardTick  worker.js:54270-54320
inspAvailability  worker.js:57078-57141
inspBookRequest  worker.js:57183-57272
inspReconcileKeyPickup  worker.js:57277-57320
inspBookingByManage  worker.js:57422-57426
inspBookMine  worker.js:57434-57444
inspApprovalInfo  worker.js:57462-57476
inspBookingDecide  worker.js:57509-57528
inspFinishBooking  worker.js:57530-57564
shiftCollect  worker.js:57783-57816
shiftApply  worker.js:57962-58056
shiftAppendLog  worker.js:58057-58059
shiftCommit  worker.js:58101-58195
shiftCommitFail  worker.js:58196-58203
shiftChangesForToken  worker.js:58205-58213
shiftChangeApprove  worker.js:58231-58248
shiftChangeReschedule  worker.js:58256-58275
shiftProposalsList  worker.js:58278-58289
shiftProposalCancel  worker.js:58297-58311
shiftRemindersRun  worker.js:58314-58357
shiftTestSeed  worker.js:58365-58394
inspOpenBlockReopen  worker.js:58507-58590
inspBookingsList  worker.js:58591-58596
inspBookingAdminCancel  worker.js:58600-58608
fiList  worker.js:59118-59128
fiReport  worker.js:59452-59486
fiBookings  worker.js:60540-60554
fiBookingStart  worker.js:60555-60588
fiPremierRepair  worker.js:60594-60681
plateContext  worker.js:61875-61898
insbEnsureColumns  worker.js:62770-62773
insbUnlock  worker.js:62789-62796
insbLoad  worker.js:62896-62904
insbDeliver  worker.js:62930-63020
insbComplete  worker.js:63022-63149
insbCustomerConfig  worker.js:63151-63171
insbSetWO  worker.js:63173-63185
insbBackfillWo  worker.js:63192-63231
insbCheckPaid  worker.js:63244-63266
insbMarkPaid  worker.js:63268-63286
fiBilling  worker.js:63288-63297
insbQueue  worker.js:63299-63315
insbReleaseOwner  worker.js:63319-63362

## Insp_Customers (23)
hubTestWriteAllowed  worker.js:41934-42677
inspCustomersList  worker.js:52763-52767
inspCustomerAdd  worker.js:52768-52777
inspStrGuardTick  worker.js:54270-54320
inspCustomerByToken  worker.js:57029-57033
inspFinishBooking  worker.js:57530-57564
shiftCollect  worker.js:57783-57816
shiftCommit  worker.js:58101-58195
shiftProposalsList  worker.js:58278-58289
shiftTestSeed  worker.js:58365-58394
inspOpenBlockReopen  worker.js:58507-58590
inspCustomerKeyPickup  worker.js:58611-58630
inspBookLinkEnsure  worker.js:58631-58639
fiBookings  worker.js:60540-60554
fiBookingStart  worker.js:60555-60588
fiPremierRepair  worker.js:60594-60681
insbEnsureColumns  worker.js:62770-62773
insbLoad  worker.js:62896-62904
insbComplete  worker.js:63022-63149
insbCustomerConfig  worker.js:63151-63171
fiBilling  worker.js:63288-63297
insbQueue  worker.js:63299-63315
insbCustomerUpdate  worker.js:63364-63368

## Insp_Open_Blocks (8)
_hubWorkerCore.fetch  worker.js:225-1537
hubTestWriteAllowed  worker.js:41934-42677
inspStrGuardTick  worker.js:54270-54320
inspAvailability  worker.js:57078-57141
inspBookInfo  worker.js:57149-57163
inspOpenBlocksList  worker.js:58397-58409
inspOpenBlockAdd  worker.js:58410-58448
inspOpenBlockReopen  worker.js:58507-58590

## Insp_Properties (4)
_hubWorkerCore.fetch  worker.js:225-1537
inspPropertiesList  worker.js:52780-52785
inspPropertyAdd  worker.js:52786-52796
shiftTenantTargets  worker.js:57879-57892

## Insp_Units (4)
_hubWorkerCore.fetch  worker.js:225-1537
inspUnitsList  worker.js:52800-52805
inspUnitAdd  worker.js:52806-52814
shiftTenantTargets  worker.js:57879-57892

## Instant_Fee_Credit (4)
ensureFeeCreditTab  worker.js:48552-48560
feeCreditRows  worker.js:48562-48565
feeCreditApplyOnce  worker.js:48572-48586
vendorFeeCreditAdd  worker.js:48588-48608

## Intake_Queue (16)
intakeEnsureTab  worker.js:12227-12230
intakeAppendRow  worker.js:12232-12240
intakeEmail  worker.js:12266-12434
intakeNotice  worker.js:12439-12570
intakeRetry  worker.js:12574-12581
intakeQueueList  worker.js:12584-12589
smsIntakeGuard  worker.js:12673-12688
smsIntakePark  worker.js:12691-12715
smsIntakeDraft  worker.js:12717-12758
smsIntakeList  worker.js:12789-12799
smsIntakeRowFor  worker.js:12800-12805
smsIntakeMark  worker.js:12806-12812
smsIntakeConfirm  worker.js:12814-12850
smsIntakeCopyPhotos  worker.js:12852-12899
hubTestWriteAllowed  worker.js:41934-42677
deliveryEmailIntake  worker.js:51745-52186

## Invoice_Review (44)
listBilledReceipts  worker.js:4711-4738
appendReceiptToInvoiceReview  worker.js:5946-5986
removeReceiptFromInvoiceReview  worker.js:6600-6622
scopeProposalSignedList  worker.js:9089-9156
scopeProposalBillMilestones  worker.js:9419-9730
findLockedVendorBillForWOs  worker.js:13879-13891
woSplit  worker.js:13906-14085
woBidGroupCancel  worker.js:14754-14916
invoiceV2Replace  worker.js:17068-17109
editVendorBillReceipts  worker.js:17593-17660
unapproveInvoiceReview  worker.js:17903-17943
qbUndoSend  worker.js:17966-18075
approveInvoiceReview  worker.js:18156-18331
approveInvoiceReviewBulk  worker.js:18349-18467
depositLink  worker.js:19443-19530
backchargeAdd  worker.js:19722-19815
backchargeApplyToQb  worker.js:19973-20041
invoiceTextEnglishForWO  worker.js:20451-20478
arInvoices  worker.js:35870-35915
arReportView  worker.js:36242-36262
hubBootstrap  worker.js:41177-41187
hubTestWriteAllowed  worker.js:41934-42677
qbRepairable  worker.js:43150-43208
qbRepairInvoice  worker.js:43211-43354
qbPayables  worker.js:43703-44082
qbSyncWriteInvoiceReview  worker.js:44157-44192
qbSyncPayments  worker.js:44193-44356
qbVendorReconcile  worker.js:45460-45635
vendorPaidJobs  worker.js:46579-46599
qbClearIrBill  worker.js:46644-46658
qbSetIrBill  worker.js:46669-46712
qbRepriceInvoice  worker.js:46736-46784
qbRelabelInvoice  worker.js:46790-46817
invoiceDraftSummary  worker.js:47849-47875
invoiceDraftSummaryUse  worker.js:47879-47901
qbReadyQueue  worker.js:48237-48312
qbSendStandaloneInvoice  worker.js:48327-48455
scopeProposalBillingSummary  worker.js:48723-48726
proposalFullyBilledFollowUp  worker.js:48755-48795
proposalBillingSweep  worker.js:49040-49046
qbPersistNettingDecision  worker.js:49165-49181
qbProposalCloseOut  worker.js:49187-49228
qbSendInvoice  worker.js:49268-49925
qbSendCombinedInvoice  worker.js:49936-50414

## Invoices (3)
_hubWorkerCore.fetch  worker.js:225-1537
selftestCallEndpoint  worker.js:34137-34178
hubBootstrap  worker.js:41177-41187

## Keys (12)
_hubWorkerCore.fetch  worker.js:225-1537
keysByProperty  worker.js:3614-3619
keysByUnit  worker.js:3621-3632
updateKeyWithHistory  worker.js:3732-3753
vendorWorkorders  worker.js:15565-15619
tenantWorkorders  worker.js:15662-15703
ownerWorkorders  worker.js:15705-15724
getPropertyFull  worker.js:15972-15980
selftestCallEndpoint  worker.js:34137-34178
ownerOnboardSubmit  worker.js:38229-38396
woSharedRead  worker.js:38792-38856
hubBootstrap  worker.js:41177-41187

## Keys_History (2)
_hubWorkerCore.fetch  worker.js:225-1537
updateKeyWithHistory  worker.js:3732-3753

## Master_Key_Holders (4)
_hubWorkerCore.fetch  worker.js:225-1537
vendorWorkorders  worker.js:15565-15619
fetchMasterKeyHolders  worker.js:20898-20901
setMasterKeyHolder  worker.js:20903-20911

## Master_Keys (4)
_hubWorkerCore.fetch  worker.js:225-1537
vendorWorkorders  worker.js:15565-15619
selftestCallEndpoint  worker.js:34137-34178
woSharedRead  worker.js:38792-38856

## Materials (3)
_hubWorkerCore.fetch  worker.js:225-1537
listMaterials  worker.js:20920-20927
VendorInvoice.openCreate  vendor-invoice.js:620-985

## Message_Queue (13)
bidCancelNotifyVendor  worker.js:14682-14714
woSilentSkipRecord  worker.js:23453-23466
ensureSmsInfra  worker.js:24127-24139
smsGatedSend  worker.js:24896-25134
updateMessageQueueRow  worker.js:25207-25248
listMessageQueue  worker.js:25253-25259
releaseMessageQueue  worker.js:25268-25303
processQuietHoursQueue  worker.js:25313-25377
failInvariantsCollect  worker.js:26134-26176
schedPreflight  worker.js:28017-28082
translateMessageQueue  worker.js:29190-29216
deliveryTenantNotice  worker.js:51424-51494
deliveryRetireNonAppliance  worker.js:52211-52262

## Message_Templates (7)
appendMissingTemplates  worker.js:24245-24259
ensureMessageTemplates  worker.js:24260-24269
jobLabelTemplateMigrate  worker.js:24301-24311
refreshUneditedTemplates  worker.js:24317-24333
getMessageTemplate  worker.js:24337-24341
listMessageTemplates  worker.js:24343-24347
updateMessageTemplate  worker.js:24349-24358

## Notification_Queue (5)
_hubWorkerCore.fetch  worker.js:225-1537
queueNotification  worker.js:22525-22542
processPendingNotifications  worker.js:22545-22597
schedPreflight  worker.js:28017-28082
selftestCallEndpoint  worker.js:34137-34178

## Ops_AI_Bench (1)
adminAiBench  worker.js:36804-36859

## Ops_Build_Queue (21)
failInvariantsCollect  worker.js:26134-26176
failQueueRun  worker.js:26224-26246
failQueueReconcileRun  worker.js:26293-26334
opsApprove  worker.js:30888-30939
opsQueueRead  worker.js:30941-31033
opsQueueUpdate  worker.js:31040-31094
agentWrite  worker.js:31118-31171
opsQueuePrepare  worker.js:31220-31244
opsQueueStatus  worker.js:31255-31292
opsQueueStartBuild  worker.js:31316-31411
opsQueueScoutSubmit  worker.js:31687-31794
ideaMintRun  worker.js:31922-31966
updateQueueRowOrThrow  worker.js:32202-32206
opsQueueSync  worker.js:32207-32326
opsQueueStage  worker.js:33065-33155
queueBlockersGet  worker.js:33227-33238
diAnswerWrite  worker.js:33502-33569
opsQueueRiskCheck  worker.js:33574-33622
hubImpPull  worker.js:33861-33902
hubImpReconcile  worker.js:33905-33940
hubTestWriteAllowed  worker.js:41934-42677

## Ops_Review_Log (5)
runWeeklyReview  worker.js:30756-30800
opsQueueScoutSubmit  worker.js:31687-31794
ideaMintRun  worker.js:31922-31966
ideaMintRecord  worker.js:31968-31975
opsReviewLogRead  worker.js:33960-33971

## Ops_Telemetry (2)
logTelemetry  worker.js:29760-29801
readTelemetryRows  worker.js:30629-30642

## Owner_Invites (7)
ooFindInvite  worker.js:38084-38090
ownerOnboardInviteCreate  worker.js:38099-38114
ownerOnboardInvites  worker.js:38117-38130
ownerOnboardInviteRevoke  worker.js:38133-38141
ownerOnboardCheckPin  worker.js:38160-38172
ownerOnboardSubmit  worker.js:38229-38396
hubTestWriteAllowed  worker.js:41934-42677

## Owner_Summaries (6)
ownerSummaryTabRows  worker.js:34799-34804
ownerSummaryAddVerified  worker.js:34806-34814
ownerSummaryBuild  worker.js:34824-34865
ownerSummarySave  worker.js:34881-34894
ownerSummarySkip  worker.js:34896-34902
ownerSummarySend  worker.js:34918-34946

## Owner_Users (10)
_hubWorkerCore.fetch  worker.js:225-1537
portalAccessList  worker.js:3172-3195
ownerByPin  worker.js:3383-3421
getOwnerUsers  worker.js:3476-3481
sendPinMessage  worker.js:16055-16125
adminOwnerToUser  worker.js:21158-21262
adminFixPins  worker.js:21808-21826
selftestRunGoldenChecks  worker.js:34291-34328
ooPinTaken  worker.js:38153-38157
contactRoleCollision  worker.js:38207-38210

## Owners (91)
_hubWorkerCore.fetch  worker.js:225-1537
demoBuildRegistry  worker.js:2458-2482
demoRegistry  worker.js:2510-2520
demoReadSlots  worker.js:2676-2684
demoEnsureSlot  worker.js:2687-2696
demoResetSlot  worker.js:2747-2763
demoAddProspect  worker.js:2873-2903
demoConvert  worker.js:2911-2948
portalAccessList  worker.js:3172-3195
tenantSessionFields  worker.js:3322-3345
tenantSessionRefresh  worker.js:3353-3381
ownerByPin  worker.js:3383-3421
adminPortalViewSession  worker.js:3435-3474
scopeProposalSend  worker.js:8532-8610
scopeSigResolveParties  worker.js:9292-9311
resolveHubHourlyRate  worker.js:10222-10234
rosterLoadPlan  worker.js:10873-10883
resolveTenantSubmitAccess  worker.js:11249-11256
setOwnerTenantWOToggle  worker.js:11258-11264
setOwnerHeldContactNote  worker.js:11281-11285
tenantWOSettingsSummary  worker.js:11291-11318
woCreateNotifyPlan  worker.js:11663-11725
createWorkOrder  worker.js:11774-11970
smsIntakeList  worker.js:12789-12799
addonOwnerNotice  worker.js:13293-13358
woCombine  worker.js:13665-13831
woSplit  worker.js:13906-14085
assignVendor  worker.js:14918-15042
woStatusNotifyPlan  worker.js:15154-15193
updateStatus  worker.js:15205-15334
tenantWorkorders  worker.js:15662-15703
sendPinMessage  worker.js:16055-16125
welcomeSend  worker.js:16166-16257
sendPropertyNotice  worker.js:16268-16332
addWONote  worker.js:20565-20620
adminUpdateWO  worker.js:20646-20685
updateOwnerBilling  worker.js:21057-21063
getOwnerBilling  worker.js:21065-21069
adminOwnerToUser  worker.js:21158-21262
adminDuplicateOwners  worker.js:21264-21309
adminMergeOwner  worker.js:21394-21458
adminFixPins  worker.js:21808-21826
scheduleWO  worker.js:22396-22461
processPendingNotifications  worker.js:22545-22597
getOwnerNotifications  worker.js:22971-22975
saveOwnerNotifications  worker.js:22977-22982
shouldNotifyOwner  worker.js:22984-22993
releaseMessageQueue  worker.js:25268-25303
processQuietHoursQueue  worker.js:25313-25377
tenantManualUpdate  worker.js:29235-29260
selftestCallEndpoint  worker.js:34137-34178
selftestRunGoldenChecks  worker.js:34291-34328
ownerSummaryBuild  worker.js:34824-34865
ownerSummaryList  worker.js:34867-34873
arInvoices  worker.js:35870-35915
arQboOwnerMap  worker.js:36046-36051
arReportLinkToken  worker.js:36128-36134
arReportLinkAuth  worker.js:36136-36144
arReportRevoke  worker.js:36148-36158
arReportSetOptIn  worker.js:36221-36237
ownerUpdateWithNte  worker.js:37896-37920
ooPinTaken  worker.js:38153-38157
contactRoleCollision  worker.js:38207-38210
ownerOnboardSubmit  worker.js:38229-38396
ownerPinSuggest  worker.js:38433-38452
ownerPinSet  worker.js:38453-38479
followupPreview  worker.js:39579-39620
followupSend  worker.js:39625-39682
followupSweep  worker.js:39837-39885
propertyDetail  worker.js:39952-39983
propertyInfoSave  worker.js:40028-40048
ownerToggleApplyHandler  worker.js:40071-40108
hubBootstrap  worker.js:41177-41187
hubTestWriteAllowed  worker.js:41934-42677
seedTestFixtures  worker.js:42733-42793
qbEntities  worker.js:44525-44632
qbUnitAudit  worker.js:45014-45071
qbCreateSubCustomer  worker.js:45824-45898
qbFindOrCreateCustomer  worker.js:46089-46131
addOwnerWithQBSync  worker.js:46151-46166
receiptDuplicateAuditScan  worker.js:47271-47315
qbSendStandaloneInvoice  worker.js:48327-48455
qbSendInvoice  worker.js:49268-49925
deliveryTenantNotice  worker.js:51424-51494
proposalBook  worker.js:53308-53411
shiftNotifyTenants  worker.js:58083-58099
fiDirectory  worker.js:60430-60443
fiPropertyCreate  worker.js:60445-60500
fiBookings  worker.js:60540-60554
fiBookingStart  worker.js:60555-60588
fiPremierRepair  worker.js:60594-60681

## PIN_Lockout (3)
checkPinLockout  worker.js:2331-2350
recordPinFailure  worker.js:2365-2413
clearPinLockout  worker.js:2415-2430

## PM_Enrollments (8)
pmEnsureTabs  worker.js:28985-28993
pmListEnrollments  worker.js:29010-29024
pmEnrollContext  worker.js:29081-29093
pmEnroll  worker.js:29106-29128
pmHalfState  worker.js:29145-29150
pmSetStatus  worker.js:29153-29173
propertyMergeTwinWarnings  worker.js:40216-40236
hubTestWriteAllowed  worker.js:41934-42677

## PM_Plans (6)
pmEnsureTabs  worker.js:28985-28993
pmListPlans  worker.js:29005-29008
pmListEnrollments  worker.js:29010-29024
pmSavePlan  worker.js:29028-29054
pmEnrollContext  worker.js:29081-29093
hubTestWriteAllowed  worker.js:41934-42677

## Pay_Auth_Log (2)
payAuthLog  worker.js:46430-46437
qbPayBills  worker.js:46442-46573

## Payment_Milestones (25)
scopeReturnToWO  worker.js:7829-7992
scopeProposalView  worker.js:8656-8705
paymentMilestonesTab  worker.js:8885-8885
scopeProposalSign  worker.js:8893-9035
scopeProposalSignedList  worker.js:9089-9156
setMilestonePendingInfo  worker.js:9332-9356
setMilestoneCustomerAmount  worker.js:9363-9417
scopeProposalBillMilestones  worker.js:9419-9730
scopeDepositInvoiceId  worker.js:18670-18679
scopeAutoBillUpfront  worker.js:18801-18917
processDepositPaidSweep  worker.js:18972-19044
depositLink  worker.js:19443-19530
arInvoices  worker.js:35870-35915
hubBootstrap  worker.js:41177-41187
hubTestWriteAllowed  worker.js:41934-42677
qbScopeRepairPlans  worker.js:43404-43449
qbPayables  worker.js:43703-44082
qbLinkVendorBills  worker.js:45732-45822
vendorPaidJobs  worker.js:46579-46599
scopeProposalBillingSummary  worker.js:48723-48726
proposalFullyBilledFollowUp  worker.js:48755-48795
proposalBillingSweep  worker.js:49040-49046
qbResolveProposalNetting  worker.js:49087-49161
qbProposalCloseOut  worker.js:49187-49228
qbProposalRevert  worker.js:49231-49256

## Properties (149)
_hubWorkerCore.fetch  worker.js:225-1537
getEntitiesFeed  worker.js:2290-2305
demoRegistry  worker.js:2510-2520
demoReadSlots  worker.js:2676-2684
demoEnsureSlot  worker.js:2687-2696
demoTestSend  worker.js:2831-2872
demoTenantWriteDenied  worker.js:3003-3021
tenantSessionFields  worker.js:3322-3345
tenantSessionRefresh  worker.js:3353-3381
woKeyedReadDenied  worker.js:3844-3878
ownerWriteScopeDenied  worker.js:3893-3925
getAttachments  worker.js:4250-4277
viewInternalFile  worker.js:4288-4330
viewOwnerReceiptFile  worker.js:4358-4386
receiptSuggest  worker.js:5354-5368
receiptReconScan  worker.js:5583-5735
receiptReconRuleSave  worker.js:6878-6918
receiptReconSearch  worker.js:6999-7039
seedTestReceipt  worker.js:7050-7089
scopeAddr  worker.js:7320-7339
scopeProposalSend  worker.js:8532-8610
scopeProposalSignedList  worker.js:9089-9156
scopeSigResolveParties  worker.js:9292-9311
resolveHubHourlyRate  worker.js:10222-10234
ownerApprovals  worker.js:10766-10782
ownerApprovalRespond  worker.js:10792-10852
ownerRosterList  worker.js:10855-10871
rosterLoadPlan  worker.js:10873-10883
resolveTenantSubmitAccess  worker.js:11249-11256
setPropertyTenantWOToggle  worker.js:11266-11272
tenantWOSettingsSummary  worker.js:11291-11318
intakeAfterCreate  worker.js:11573-11605
woCreateNotifyPlan  worker.js:11663-11725
createWorkOrder  worker.js:11774-11970
intakeAnalyze  worker.js:12190-12219
intakeNotice  worker.js:12439-12570
smsIntakeDraft  worker.js:12717-12758
smsIntakeList  worker.js:12789-12799
smsIntakeCopyPhotos  worker.js:12852-12899
smsIntakeLink  worker.js:12942-12953
workorderSelfServe  worker.js:12977-13019
addonOwnerNotice  worker.js:13293-13358
woCombine  worker.js:13665-13831
woSplit  worker.js:13906-14085
woBidGroupCancel  worker.js:14754-14916
assignVendor  worker.js:14918-15042
woStatusNotifyPlan  worker.js:15154-15193
updateStatus  worker.js:15205-15334
vendorWorkorders  worker.js:15565-15619
tenantWorkorders  worker.js:15662-15703
ownerWorkorders  worker.js:15705-15724
getPropertyFull  worker.js:15972-15980
getBuildingInfo  worker.js:15982-15989
saveBuildingInfo  worker.js:15991-15996
ownerProperties  worker.js:15998-16006
sendPinMessage  worker.js:16055-16125
welcomeSend  worker.js:16166-16257
sendPropertyNotice  worker.js:16268-16332
sendVendorInvoiceConfirmationEmail  worker.js:16393-16500
addVendorBillStandalone  worker.js:17414-17473
vendorRequestPropertyAccess  worker.js:17481-17510
vendorBillsTruckStock  worker.js:17695-17712
woLocationText  worker.js:18529-18542
estimateSmsContext  worker.js:18564-18570
processEstimateReminders  worker.js:18609-18631
scopeAutoBillUpfront  worker.js:18801-18917
depositApprove  worker.js:19272-19401
vendorJobAll  worker.js:20092-20115
listNearbyWOs  worker.js:20116-20139
clusterSuggestions  worker.js:20149-20159
importKeyRegistry  worker.js:20178-20211
addWONote  worker.js:20565-20620
ownerUpdateWO  worker.js:20624-20644
adminUpdateWO  worker.js:20646-20685
appendDescription  worker.js:20687-20697
bulkAssignMasterKey  worker.js:20877-20886
listMaterials  worker.js:20920-20927
drivePropertyFolder  worker.js:20970-21030
adminDuplicateProperties  worker.js:21566-21580
adminMergedPropertyLeftovers  worker.js:21672-21684
adminDuplicatePropertiesIgnore  worker.js:21688-21720
scheduleWO  worker.js:22396-22461
woEnRoute  worker.js:22479-22511
processPendingNotifications  worker.js:22545-22597
createVendorRequest  worker.js:22670-22707
processVendorNudges  worker.js:22715-22829
createVendorTaskRequest  worker.js:22860-22900
shouldNotifyOwner  worker.js:22984-22993
releaseMessageQueue  worker.js:25268-25303
processQuietHoursQueue  worker.js:25313-25377
tenantManualUpdate  worker.js:29235-29260
buildDigest  worker.js:29413-29499
selftestCallEndpoint  worker.js:34137-34178
ownerSummaryBuild  worker.js:34824-34865
arInvoices  worker.js:35870-35915
aiHouseFacts  worker.js:36920-36929
sendReceiptsToQBEmail  worker.js:37160-37282
qbBatchList  worker.js:37323-37348
ownerOnboardSubmit  worker.js:38229-38396
autoLinkReceipt  worker.js:38502-38513
woShareBuild  worker.js:38664-38693
woSharedRead  worker.js:38792-38856
woSharedUploadSession  worker.js:38860-38889
followupPreview  worker.js:39579-39620
followupSend  worker.js:39625-39682
fixPage  worker.js:39746-39764
fixUploadSession  worker.js:39805-39815
followupSweep  worker.js:39837-39885
ppResolveGateProperty  worker.js:39939-39949
propertyDetail  worker.js:39952-39983
propertyToggleSet  worker.js:40004-40025
propertyInfoSave  worker.js:40028-40048
ownerToggleApplyHandler  worker.js:40071-40108
propertyMarkDuplicate  worker.js:40112-40141
propertyMergeHandler  worker.js:40241-40289
hubBootstrap  worker.js:41177-41187
findSimilarProperties  worker.js:41759-41767
propertyAddWithDupeCheck  worker.js:41786-41797
isTestWO  worker.js:41870-41874
intakeNoticeTestGuard  worker.js:41921-41929
hubTestWriteAllowed  worker.js:41934-42677
seedTestFixtures  worker.js:42733-42793
propertyUpdate  worker.js:42802-42811
qbEntities  worker.js:44525-44632
qbUnitAudit  worker.js:45014-45071
qbReparentUnit  worker.js:45073-45130
qbVendorReconcile  worker.js:45460-45635
qbLinkVendorBills  worker.js:45732-45822
qbCreateSubCustomer  worker.js:45824-45898
vendorPaidJobs  worker.js:46579-46599
receiptDuplicateAuditScan  worker.js:47271-47315
qbSendStandaloneInvoice  worker.js:48327-48455
qbSendInvoice  worker.js:49268-49925
deliveriesList  worker.js:50467-50494
deliveryReadTabs  worker.js:51251-51257
deliveryRsvpPost  worker.js:51545-51602
proposalBook  worker.js:53308-53411
shiftCollect  worker.js:57783-57816
shiftNotifyTenants  worker.js:58083-58099
fiDirectory  worker.js:60430-60443
fiPropertyCreate  worker.js:60445-60500
fiBookings  worker.js:60540-60554
fiBookingStart  worker.js:60555-60588
fiPremierRepair  worker.js:60594-60681
assetSave  worker.js:61234-61269
assetSeedFromDelivery  worker.js:61311-61345
assetOutlook  worker.js:61574-61623
plateReview  worker.js:62201-62218
schedRunAssetRecallCheck  worker.js:62454-62539

## Proposal_Send_Log (1)
scopeProposalSend  worker.js:8532-8610

## Proposal_Signatures (5)
ensureProposalTab  worker.js:53245-53255
proposalSign  worker.js:53260-53283
proposalList  worker.js:53286-53303
proposalBook  worker.js:53308-53411
proposalUnbook  worker.js:53417-53436

## Push_Keys (1)
pushVapidKeys  worker.js:24733-24753

## Push_Subscriptions (4)
pushEnsureTabs  worker.js:24762-24762
pushMyRows  worker.js:24766-24769
pushNotify  worker.js:24789-24809
pushRoute  worker.js:24828-24877

## QB_Invoice_Line_Cache (2)
ensureReceiptDuplicateAuditTabs  worker.js:47111-47125
receiptDuplicateAuditScan  worker.js:47271-47315

## Queue_Blockers (2)
queueBlockersRows  worker.js:33218-33224
queueBlockersWrite  worker.js:33241-33283

## Receipt_Duplicate_Audit (4)
ensureReceiptDuplicateAuditTabs  worker.js:47111-47125
receiptDuplicateAuditScan  worker.js:47271-47315
receiptDuplicateAuditFlags  worker.js:47329-47352
receiptDuplicateAuditMark  worker.js:47358-47367

## Receipt_Recon_Queue (28)
receiptReconScan  worker.js:5583-5735
receiptReconImportStatement  worker.js:5755-5895
listReceiptReconQueue  worker.js:5898-5933
receiptReconConfirm  worker.js:6001-6084
receiptAttachOnly  worker.js:6105-6160
receiptReconSplit  worker.js:6211-6306
receiptReconSkipBeforeCutoff  worker.js:6330-6339
receiptReconUnskip  worker.js:6343-6354
receiptReconSkip  worker.js:6357-6361
receiptReconConfirmDuplicate  worker.js:6370-6386
receiptReconRefundCandidates  worker.js:6458-6469
receiptReconRefundReverse  worker.js:6492-6550
voidConfirmedReceiptForQueueRow  worker.js:6672-6693
receiptReconReassign  worker.js:6700-6779
receiptReconMarkRefund  worker.js:6786-6796
receiptReconMarkCustomerCard  worker.js:6802-6820
receiptReconMarkRefundConfirmed  worker.js:6944-6960
receiptReconUndo  worker.js:6974-6991
seedTestReceipt  worker.js:7050-7089
purgeConfirmedDuplicateReceipts  worker.js:7110-7120
backfillItemsSummary  worker.js:37014-37033
receiptsImageCheck  worker.js:37044-37071
sendReceiptsToQBEmail  worker.js:37160-37282
qbBatchList  worker.js:37323-37348
hubTestWriteAllowed  worker.js:41934-42677
receiptCheckDuplicatesOne  worker.js:46964-47014
receiptReconCheckDuplicates  worker.js:47019-47031
receiptReconCheckDuplicatesBulk  worker.js:47039-47061

## Receipt_Rules (4)
receiptLoadRules  worker.js:5346-5350
receiptReconScan  worker.js:5583-5735
receiptReconRuleSave  worker.js:6878-6918
receiptReconRuleDeactivate  worker.js:6924-6931

## Receipts (41)
_hubWorkerCore.fetch  worker.js:225-1537
portalBackfillPlan  worker.js:3200-3233
viewInternalFile  worker.js:4288-4330
listBilledReceipts  worker.js:4711-4738
listReceipts  worker.js:4740-4756
nonBillingReceiptIdsAmong  worker.js:4781-4786
addReceipt  worker.js:4787-4870
receiptSuggest  worker.js:5354-5368
receiptReconScan  worker.js:5583-5735
receiptReconImportStatement  worker.js:5755-5895
listReceiptReconQueue  worker.js:5898-5933
receiptReconSplit  worker.js:6211-6306
receiptReconRefundCandidates  worker.js:6458-6469
receiptReconRefundReverse  worker.js:6492-6550
findReceiptForQueueRow  worker.js:6574-6587
voidSplitReceiptsForQueueRow  worker.js:6651-6671
voidConfirmedReceiptForQueueRow  worker.js:6672-6693
receiptReconReassign  worker.js:6700-6779
receiptReconSearch  worker.js:6999-7039
backfillReceiptAttachments  worker.js:8099-8139
scopeProposalSignedList  worker.js:9089-9156
invoiceV2Plan  worker.js:16920-17002
approveInvoiceReviewBulk  worker.js:18349-18467
vendorJobAll  worker.js:20092-20115
adminEnsureReceiptsPaymentSource  worker.js:22276-22290
receiptsImageCheck  worker.js:37044-37071
qbBatchWrite  worker.js:37124-37128
qbBatchFresh  worker.js:37133-37137
sendReceiptsToQBEmail  worker.js:37160-37282
qbBatchList  worker.js:37323-37348
qbBatchAction  worker.js:37351-37372
qbBatchDeleteDone  worker.js:37374-37383
vendorBillReconcileReceipts  worker.js:37637-37670
hubTestWriteAllowed  worker.js:41934-42677
qbApprovedReceipts  worker.js:43132-43139
receiptCheckDuplicatesOne  worker.js:46964-47014
receiptDuplicateAuditScan  worker.js:47271-47315
receiptDuplicateAuditFlags  worker.js:47329-47352
qbSendInvoice  worker.js:49268-49925
qbSendCombinedInvoice  worker.js:49936-50414
viMountReceipts  vendor.html:1984-1989

## Receipts_Queue (4)
receiptIntake  worker.js:38516-38540
receiptScan  worker.js:38544-38593
listReceiptQueue  worker.js:38595-38599
approveReceiptQueue  worker.js:38602-38625

## Returns (2)
_hubWorkerCore.fetch  worker.js:225-1537
selftestCallEndpoint  worker.js:34137-34178

## Roster_Imports (1)
ownerRosterApply  worker.js:10895-11003

## SMS_Logs (5)
_hubWorkerCore.fetch  worker.js:225-1537
portalBackfillPlan  worker.js:3200-3233
smsLogHeaders  worker.js:23351-23361
smsLogAppend  worker.js:23364-23372
selftestCallEndpoint  worker.js:34137-34178

## STR_Alerts (10)
strClearHold  worker.js:54449-54452
strAdminCancelClean  worker.js:54532-54564
strLoad  worker.js:54937-54946
strRaiseAlert  worker.js:55012-55027
strDeliverAlerts  worker.js:55029-55047
strEvalAlerts  worker.js:55049-55077
strCalAccessResolve  worker.js:55338-55342
strAdminCalendarCheck  worker.js:55770-55779
strAdminAlertAck  worker.js:55825-55831
strPendingAlerts  worker.js:56599-56614

## STR_Availability (3)
strLoad  worker.js:54937-54946
strSetMark  worker.js:55298-55304
strMarkBatch  worker.js:55961-55980

## STR_Changes (4)
strLoad  worker.js:54937-54946
strChangeApply  worker.js:56419-56449
strChangeContinue  worker.js:56450-56483
strStageFinish  worker.js:56484-56516

## STR_Cleaner_Pool (2)
strLoad  worker.js:54937-54946
strAdminCleanerSave  worker.js:55674-55706

## STR_Cleaners (4)
hubTestWriteAllowed  worker.js:41934-42677
strLoad  worker.js:54937-54946
strAdminCleanerSave  worker.js:55674-55706
strAdminNewLink  worker.js:55707-55715

## STR_Log (4)
strLog  worker.js:54887-54891
strAdminState  worker.js:55655-55671
strStageAudit  worker.js:56269-56274
strStageFinish  worker.js:56484-56516

## STR_Offers (8)
strAdminRestoreClean  worker.js:54579-54593
strLoad  worker.js:54937-54946
strSetOffer  worker.js:55110-55110
strAdvanceTask  worker.js:55114-55185
strCancelAssignment  worker.js:55286-55297
strStageSheets  worker.js:56207-56252
strPendingConvert  worker.js:56622-56668
strPendingRelease  worker.js:56799-56811

## STR_Outbox (4)
strTellNotNeeded  worker.js:54566-54577
strLoad  worker.js:54937-54946
strStageQueue  worker.js:56329-56355
strOutboxDrain  worker.js:56520-56542

## STR_Turnovers (10)
hubTestWriteAllowed  worker.js:41934-42677
strAdminMoveDate  worker.js:54640-54672
strLoad  worker.js:54937-54946
strSetTurnover  worker.js:55111-55111
strAssign  worker.js:55234-55248
strTick  worker.js:55377-55479
strStageSheets  worker.js:56207-56252
strPendingRespond  worker.js:56828-56868
strAdminPendingCreate  worker.js:56906-56927
strAdminPendingConvert  worker.js:56976-56998

## Scope_Signatures (32)
scopeReturnToWO  worker.js:7829-7992
scopeProposalView  worker.js:8656-8705
scopeSigTab  worker.js:8715-8715
scopeProposalSign  worker.js:8893-9035
scopeProposalSignedList  worker.js:9089-9156
scopeCoveringSignatureForWO  worker.js:9193-9200
setMilestoneCustomerAmount  worker.js:9363-9417
scopeProposalBillMilestones  worker.js:9419-9730
scopeProposalBook  worker.js:9732-9867
scopeProposalUnbook  worker.js:9879-9915
scopeProposalBookFinal  worker.js:9934-10097
scopeProposalAdjustBill  worker.js:10117-10164
scopeProposalUnbookFinal  worker.js:10173-10213
ownerApprovals  worker.js:10766-10782
ownerApprovalRespond  worker.js:10792-10852
vendorWorkData  worker.js:18133-18138
approveInvoiceReviewBulk  worker.js:18349-18467
scopeDepositInvoiceId  worker.js:18670-18679
processDepositPaidSweep  worker.js:18972-19044
depositLink  worker.js:19443-19530
arInvoices  worker.js:35870-35915
hubBootstrap  worker.js:41177-41187
hubTestWriteAllowed  worker.js:41934-42677
qbScopeRepairPlans  worker.js:43404-43449
qbPayables  worker.js:43703-44082
qbSyncPayments  worker.js:44193-44356
scopeProposalBillingSummary  worker.js:48723-48726
proposalFullyBilledFollowUp  worker.js:48755-48795
proposalBillingSweep  worker.js:49040-49046
qbResolveProposalNetting  worker.js:49087-49161
qbProposalCloseOut  worker.js:49187-49228
qbProposalRevert  worker.js:49231-49256

## Scopes (53)
scopesTab  worker.js:7141-7141
scopeFind  worker.js:7199-7199
scopeCreate  worker.js:7256-7267
scopeList  worker.js:7287-7312
scopeIngest  worker.js:7365-7384
scopeGenerate  worker.js:7387-7400
scopeCommand  worker.js:7403-7430
scopeUpdate  worker.js:7468-7511
scopeSplit  worker.js:7514-7536
scopeApprove  worker.js:7539-7546
scopeToWO  worker.js:7551-7575
woPushToScope  worker.js:7602-7776
scopeReturnToWO  worker.js:7829-7992
scopeEstimate  worker.js:7996-8038
backfillScopeWOVendor  worker.js:8068-8085
scopeProposal  worker.js:8261-8365
scopeProposalLinkToken  worker.js:8375-8381
scopeProposalLinkRevoke  worker.js:8402-8408
proposalRecordHit  worker.js:8444-8459
proposalStampSms  worker.js:8473-8482
scopeProposalSend  worker.js:8532-8610
scopeSetPaymentSchedule  worker.js:8872-8882
scopeProposalSign  worker.js:8893-9035
scopeProposalSignedList  worker.js:9089-9156
scopeCoveringSignatureForWO  worker.js:9193-9200
scopeProposalBillMilestones  worker.js:9419-9730
scopeProposalBook  worker.js:9732-9867
scopeProposalUnbook  worker.js:9879-9915
scopeProposalBookFinal  worker.js:9934-10097
scopeProposalUnbookFinal  worker.js:10173-10213
ownerApprovals  worker.js:10766-10782
ownerApprovalRespond  worker.js:10792-10852
vendorWorkData  worker.js:18133-18138
approveInvoiceReviewBulk  worker.js:18349-18467
scopeDepositPaidTransition  worker.js:18695-18735
processDepositPaidSweep  worker.js:18972-19044
setApprovalStage  worker.js:19077-19095
backfillApprovalStage  worker.js:19102-19145
processQuietHoursQueue  worker.js:25313-25377
schedPreflight  worker.js:28017-28082
arInvoices  worker.js:35870-35915
hubBootstrap  worker.js:41177-41187
hubTestWriteAllowed  worker.js:41934-42677
qbScopeRepairPlans  worker.js:43404-43449
qbPayables  worker.js:43703-44082
qbLinkVendorBills  worker.js:45732-45822
vendorPaidJobs  worker.js:46579-46599
scopeProposalBillingSummary  worker.js:48723-48726
proposalFullyBilledFollowUp  worker.js:48755-48795
proposalBillingSweep  worker.js:49040-49046
qbResolveProposalNetting  worker.js:49087-49161
qbProposalCloseOut  worker.js:49187-49228
qbProposalRevert  worker.js:49231-49256

## Selftest_Results (3)
buildDigest  worker.js:29413-29499
selftestRecordResult  worker.js:34363-34372
maybeRunDailySelftest  worker.js:34638-34650

## Tenants (81)
_hubWorkerCore.fetch  worker.js:225-1537
demoBuildRegistry  worker.js:2458-2482
demoRegistry  worker.js:2510-2520
demoReadSlots  worker.js:2676-2684
demoEnsureSlot  worker.js:2687-2696
demoResetSlot  worker.js:2747-2763
demoAddProspect  worker.js:2873-2903
portalAccessList  worker.js:3172-3195
portalBackfillPlan  worker.js:3200-3233
tenantByPin  worker.js:3298-3320
tenantSessionRefresh  worker.js:3353-3381
adminPortalViewSession  worker.js:3435-3474
woKeyedReadDenied  worker.js:3844-3878
ownerWriteScopeDenied  worker.js:3893-3925
getAttachments  worker.js:4250-4277
viewInternalFile  worker.js:4288-4330
addTenantToWO  worker.js:10336-10349
tenantMarkMovedOut  worker.js:10365-10417
rosterWriteTenant  worker.js:10692-10701
ownerRosterList  worker.js:10855-10871
rosterLoadPlan  worker.js:10873-10883
ownerRosterApply  worker.js:10895-11003
rosterFlipDueMoveOuts  worker.js:11008-11029
tenantAddGuarded  worker.js:11052-11064
tenantUpdateGuarded  worker.js:11122-11132
tenantInsuranceUpdate  worker.js:11134-11153
tenantInsuranceCert  worker.js:11155-11196
tenantInsuranceCertView  worker.js:11198-11216
intakeDeflected  worker.js:11645-11655
woCreateNotifyPlan  worker.js:11663-11725
createWorkOrder  worker.js:11774-11970
intakeAnalyze  worker.js:12190-12219
smsIntakeList  worker.js:12789-12799
smsIntakeAddToWO  worker.js:12908-12922
smsIntakeLink  worker.js:12942-12953
woCombine  worker.js:13665-13831
woSplit  worker.js:13906-14085
assignVendor  worker.js:14918-15042
woStatusNotifyPlan  worker.js:15154-15193
updateStatus  worker.js:15205-15334
vendorWorkorders  worker.js:15565-15619
tenantWorkorders  worker.js:15662-15703
ownerWorkorders  worker.js:15705-15724
getPropertyFull  worker.js:15972-15980
sendPinMessage  worker.js:16055-16125
welcomeSend  worker.js:16166-16257
sendPropertyNotice  worker.js:16268-16332
vendorJobAll  worker.js:20092-20115
listNearbyWOs  worker.js:20116-20139
scheduleMoveOutWithTurnover  worker.js:20824-20846
adminFixStaleTenants  worker.js:21734-21794
adminFixPins  worker.js:21808-21826
scheduleWO  worker.js:22396-22461
woEnRoute  worker.js:22479-22511
processPendingNotifications  worker.js:22545-22597
handleInboundSMS  worker.js:23133-23170
releaseMessageQueue  worker.js:25268-25303
processQuietHoursQueue  worker.js:25313-25377
tenantManualUpdate  worker.js:29235-29260
buildDigest  worker.js:29413-29499
selftestCallEndpoint  worker.js:34137-34178
selftestRunGoldenChecks  worker.js:34291-34328
ooPinTaken  worker.js:38153-38157
contactRoleCollision  worker.js:38207-38210
ownerOnboardSubmit  worker.js:38229-38396
woSharedRead  worker.js:38792-38856
followupPreview  worker.js:39579-39620
followupSend  worker.js:39625-39682
fixPage  worker.js:39746-39764
followupSweep  worker.js:39837-39885
propertyDetail  worker.js:39952-39983
propertyMarkDuplicate  worker.js:40112-40141
hubBootstrap  worker.js:41177-41187
woSimilarCheck  worker.js:41685-41699
hubTestWriteAllowed  worker.js:41934-42677
seedTestFixtures  worker.js:42733-42793
deliveriesList  worker.js:50467-50494
deliveryRelay  worker.js:50532-50563
deliveryReadTabs  worker.js:51251-51257
deliveryRsvpGet  worker.js:51529-51544
shiftTenantTargets  worker.js:57879-57892

## Time_Entries (24)
_hubWorkerCore.fetch  worker.js:225-1537
portalBackfillPlan  worker.js:3200-3233
woHelpersGet  worker.js:4091-4113
linkTimeEntriesToBill  worker.js:4650-4667
listTimeEntries  worker.js:4669-4705
addTimeEntry  worker.js:10236-10286
useTimeEntryNotes  worker.js:10294-10327
woSplit  worker.js:13906-14085
woBidGroupCancel  worker.js:14754-14916
invoiceV2Plan  worker.js:16920-17002
invoiceV2VerifyLinks  worker.js:17004-17009
invoiceV2Unlink  worker.js:17010-17015
invoiceV2Replace  worker.js:17068-17109
vendorWorkData  worker.js:18133-18138
backchargeAdd  worker.js:19722-19815
backchargeVoid  worker.js:19818-19850
vendorJobAll  worker.js:20092-20115
invoiceTextEnglishForWO  worker.js:20451-20478
vendorPerformance  worker.js:35594-35610
vendorSuggest  worker.js:35678-35706
qbRepairable  worker.js:43150-43208
qbRepairInvoice  worker.js:43211-43354
invoiceDraftSummary  worker.js:47849-47875
qbSendInvoice  worker.js:49268-49925

## Trash_Properties (9)
_hubWorkerCore.fetch  worker.js:225-1537
drivePropertyFolder  worker.js:20970-21030
ensureTrashTabs  worker.js:52356-52372
trashListProperties  worker.js:52405-52417
trashAddProperty  worker.js:52419-52432
trashLogVisit  worker.js:52458-52504
trashWeek  worker.js:52507-52533
trashUnbilled  worker.js:52539-52568
trashInvoice  worker.js:52572-52707

## Trash_Skips (5)
ensureTrashTabs  worker.js:52356-52372
trashMarkSkipped  worker.js:52382-52393
trashUnmarkSkipped  worker.js:52396-52403
trashWeek  worker.js:52507-52533
trashUnbilled  worker.js:52539-52568

## Trash_Visits (7)
uploadAppendTrashPhotos  worker.js:22081-22110
uploadAttachRoute  worker.js:22168-22231
ensureTrashTabs  worker.js:52356-52372
trashLogVisit  worker.js:52458-52504
trashWeek  worker.js:52507-52533
trashUnbilled  worker.js:52539-52568
trashInvoice  worker.js:52572-52707

## Troubleshooting_Cache (4)
_hubWorkerCore.fetch  worker.js:225-1537
saveCacheEntry  worker.js:16008-16017
flagCacheEntry  worker.js:16018-16018
refreshCacheEntry  worker.js:16019-16019

## Twilio_Balance_Log (1)
twilioBalanceSnapshotPass  worker.js:27930-27955

## Units (91)
_hubWorkerCore.fetch  worker.js:225-1537
demoReadSlots  worker.js:2676-2684
demoEnsureSlot  worker.js:2687-2696
demoTestSend  worker.js:2831-2872
demoTenantWriteDenied  worker.js:3003-3021
tenantSessionFields  worker.js:3322-3345
tenantSessionRefresh  worker.js:3353-3381
ownerWriteScopeDenied  worker.js:3893-3925
receiptAccuracyCtx  worker.js:5331-5343
scopeAddr  worker.js:7320-7339
scopeSigResolveParties  worker.js:9292-9311
tenantMarkMovedOut  worker.js:10365-10417
ownerApprovals  worker.js:10766-10782
ownerApprovalRespond  worker.js:10792-10852
ownerRosterList  worker.js:10855-10871
rosterLoadPlan  worker.js:10873-10883
ownerRosterApply  worker.js:10895-11003
tenantWOSettingsSummary  worker.js:11291-11318
intakeAfterCreate  worker.js:11573-11605
woCreateNotifyPlan  worker.js:11663-11725
createWorkOrder  worker.js:11774-11970
intakeAnalyze  worker.js:12190-12219
intakeNotice  worker.js:12439-12570
smsIntakeDraft  worker.js:12717-12758
smsIntakeLink  worker.js:12942-12953
addonOwnerNotice  worker.js:13293-13358
woCombine  worker.js:13665-13831
woSplit  worker.js:13906-14085
woBidGroupCancel  worker.js:14754-14916
assignVendor  worker.js:14918-15042
woStatusNotifyPlan  worker.js:15154-15193
updateStatus  worker.js:15205-15334
vendorWorkorders  worker.js:15565-15619
tenantWorkorders  worker.js:15662-15703
ownerWorkorders  worker.js:15705-15724
getPropertyFull  worker.js:15972-15980
getBuildingInfo  worker.js:15982-15989
saveBuildingInfo  worker.js:15991-15996
ownerProperties  worker.js:15998-16006
sendPinMessage  worker.js:16055-16125
welcomeSend  worker.js:16166-16257
sendPropertyNotice  worker.js:16268-16332
woLocationText  worker.js:18529-18542
processEstimateReminders  worker.js:18609-18631
depositApprove  worker.js:19272-19401
importKeyRegistry  worker.js:20178-20211
adminUpdateWO  worker.js:20646-20685
createTurnoverWOs  worker.js:20753-20811
adminFixStaleTenants  worker.js:21734-21794
scheduleWO  worker.js:22396-22461
woEnRoute  worker.js:22479-22511
createVendorRequest  worker.js:22670-22707
processVendorNudges  worker.js:22715-22829
createVendorTaskRequest  worker.js:22860-22900
tenantManualUpdate  worker.js:29235-29260
selftestCallEndpoint  worker.js:34137-34178
aiHouseFacts  worker.js:36920-36929
ownerOnboardSubmit  worker.js:38229-38396
woShareBuild  worker.js:38664-38693
woSharedRead  worker.js:38792-38856
followupPreview  worker.js:39579-39620
followupSend  worker.js:39625-39682
fixPage  worker.js:39746-39764
followupSweep  worker.js:39837-39885
propertyDetail  worker.js:39952-39983
propertyUnitSave  worker.js:40051-40067
propertyMarkDuplicate  worker.js:40112-40141
hubBootstrap  worker.js:41177-41187
findSimilarUnits  worker.js:41777-41784
unitAddWithDupeCheck  worker.js:41799-41810
hubTestWriteAllowed  worker.js:41934-42677
seedTestFixtures  worker.js:42733-42793
qbEntities  worker.js:44525-44632
qbUnitAudit  worker.js:45014-45071
qbReparentUnit  worker.js:45073-45130
qbVendorReconcile  worker.js:45460-45635
qbCreateSubCustomer  worker.js:45824-45898
vendorPaidJobs  worker.js:46579-46599
receiptDuplicateAuditScan  worker.js:47271-47315
qbSendInvoice  worker.js:49268-49925
deliveriesList  worker.js:50467-50494
deliveryReadTabs  worker.js:51251-51257
fiDirectory  worker.js:60430-60443
fiPropertyCreate  worker.js:60445-60500
assetSave  worker.js:61234-61269
assetSeedFromDelivery  worker.js:61311-61345
assetOutlook  worker.js:61574-61623
plateDecideRef  worker.js:61982-62018
plateReview  worker.js:62201-62218
plateReviewSave  worker.js:62221-62246
schedRunAssetRecallCheck  worker.js:62454-62539

## Upload_Intents (7)
ensureUploadTabs  worker.js:21991-21999
uploadIntentCreate  worker.js:22049-22058
uploadIntentRoute  worker.js:22061-22077
uploadWriteDraftMarker  worker.js:22114-22125
uploadBindDraft  worker.js:22130-22152
uploadRaceRebind  worker.js:22155-22165
uploadAttachRoute  worker.js:22168-22231

## Vendor_Access_Requests (3)
vendorRequestPropertyAccess  worker.js:17481-17510
listVendorAccessRequests  worker.js:17515-17524
vendorAccessRequestApprove  worker.js:17531-17566

## Vendor_Backcharges (9)
backchargeTab  worker.js:19561-19566
backchargeRowsFor  worker.js:19614-19623
backchargeWriteVerified  worker.js:19642-19664
backchargeMarkApplied  worker.js:19681-19707
backchargeList  worker.js:19711-19719
backchargeAdd  worker.js:19722-19815
backchargeVoid  worker.js:19818-19850
backchargeResolve  worker.js:19940-19967
backchargeApplyToQb  worker.js:19973-20041

## Vendor_Bills (50)
_hubWorkerCore.fetch  worker.js:225-1537
woHelpersGet  worker.js:4091-4113
viewInternalFile  worker.js:4288-4330
listTimeEntries  worker.js:4669-4705
listBilledReceipts  worker.js:4711-4738
scopeProposalUnbookFinal  worker.js:10173-10213
woBulkVoid  worker.js:13527-13567
findLockedVendorBillForWOs  worker.js:13879-13891
woSplit  worker.js:13906-14085
woBidGroupCancel  worker.js:14754-14916
invoiceV2Plan  worker.js:16920-17002
invoiceV2Add  worker.js:17017-17066
invoiceV2Replace  worker.js:17068-17109
invoiceV2Withdraw  worker.js:17118-17134
invoiceV2Review  worker.js:17137-17168
addVendorBill  worker.js:17170-17272
addVendorBillStandalone  worker.js:17414-17473
editVendorBillReceipts  worker.js:17593-17660
listVendorBills  worker.js:17666-17687
vendorBillsTruckStock  worker.js:17695-17712
moveVendorBillToNewWO  worker.js:17727-17849
setVendorBillPendingInfo  worker.js:17871-17901
unapproveInvoiceReview  worker.js:17903-17943
qbUndoSend  worker.js:17966-18075
vendorWorkData  worker.js:18133-18138
approveInvoiceReview  worker.js:18156-18331
approveInvoiceReviewBulk  worker.js:18349-18467
depositLink  worker.js:19443-19530
backchargeAdd  worker.js:19722-19815
vendorJobAll  worker.js:20092-20115
invoiceTextEnglishForWO  worker.js:20451-20478
vendorBillExistsForWO  worker.js:22623-22626
processVendorNudges  worker.js:22715-22829
buildDigest  worker.js:29413-29499
selftestRunGoldenChecks  worker.js:34291-34328
vendorPerformance  worker.js:35594-35610
vendorSuggest  worker.js:35678-35706
arInvoices  worker.js:35870-35915
woSharedRead  worker.js:38792-38856
hubTestWriteAllowed  worker.js:41934-42677
qbRepairable  worker.js:43150-43208
qbRepairInvoice  worker.js:43211-43354
qbVendorReconcile  worker.js:45460-45635
qbLinkVendorBills  worker.js:45732-45822
vendorPaidJobs  worker.js:46579-46599
invoiceDraftSummary  worker.js:47849-47875
invoiceDraftSummaryUse  worker.js:47879-47901
invoiceInputsEnglish  worker.js:47913-47957
proposalSettleVendorBill  worker.js:48737-48751
qbSendInvoice  worker.js:49268-49925

## Vendor_Contact_History (1)
logVendorContactChange  worker.js:3487-3496

## Vendor_Invites (6)
vendorInviteTab  worker.js:37750-37750
vendorInviteFind  worker.js:37751-37757
vendorSetupInviteCreate  worker.js:37772-37787
vendorSetupInviteRevoke  worker.js:37790-37798
vendorSetupContactExtract  worker.js:37801-37814
vendorSetupSubmit  worker.js:37817-37847

## Vendor_Loan_Ledger (5)
ensureLoanLedgerTab  worker.js:16519-16529
getVendorLoanBalance  worker.js:16535-16540
addVendorLoanEntry  worker.js:16545-16567
vendorLoanGet  worker.js:16571-16580
qbUndoSend  worker.js:17966-18075

## Vendor_Requests (8)
_hubWorkerCore.fetch  worker.js:225-1537
ensureVendorReqTab  worker.js:22619-22622
createVendorNudgeClock  worker.js:22632-22649
resetVendorNudgeClock  worker.js:22655-22665
createVendorRequest  worker.js:22670-22707
processVendorNudges  worker.js:22715-22829
schedPreflight  worker.js:28017-28082
selftestCallEndpoint  worker.js:34137-34178

## Vendor_Task_Requests (6)
ensureVendorTaskTab  worker.js:22847-22850
createVendorTaskRequest  worker.js:22860-22900
listVendorTaskRequests  worker.js:22907-22922
markVendorTaskDone  worker.js:22928-22939
listVendorTaskPendingReview  worker.js:22944-22948
markVendorTaskReviewed  worker.js:22952-22961

## Vendors (106)
_hubWorkerCore.fetch  worker.js:225-1537
portalAccessList  worker.js:3172-3195
portalBackfillPlan  worker.js:3200-3233
vendorUpdateContact  worker.js:3504-3545
vendorByPin  worker.js:3547-3561
adminVendorViewSession  worker.js:3591-3611
woHelpersGet  worker.js:4091-4113
woHelperAdd  worker.js:4127-4161
scopeProposalSignedList  worker.js:9089-9156
scopeSigResolveParties  worker.js:9292-9311
addTimeEntry  worker.js:10236-10286
woCreateNotifyPlan  worker.js:11663-11725
workorderSelfServe  worker.js:12977-13019
woDuplicate  worker.js:14350-14486
woBidGroupGet  worker.js:14522-14541
woBidGroupCancel  worker.js:14754-14916
assignVendor  worker.js:14918-15042
checklistGateResponse  worker.js:15059-15067
maxPriceGateResponse  worker.js:15099-15113
updateStatus  worker.js:15205-15334
vendorWorkorders  worker.js:15565-15619
tenantWorkorders  worker.js:15662-15703
ownerWorkorders  worker.js:15705-15724
sendPinMessage  worker.js:16055-16125
welcomeSend  worker.js:16166-16257
sendVendorInvoiceConfirmationEmail  worker.js:16393-16500
invoiceV2Plan  worker.js:16920-17002
billDraftCtx  worker.js:17304-17311
addVendorBillStandalone  worker.js:17414-17473
vendorRequestPropertyAccess  worker.js:17481-17510
vendorAccessRequestApprove  worker.js:17531-17566
vendorBillsTruckStock  worker.js:17695-17712
vendorWorkData  worker.js:18133-18138
estimateSmsContext  worker.js:18564-18570
processEstimateReminders  worker.js:18609-18631
unapproveEstimate  worker.js:19147-19190
depositApprove  worker.js:19272-19401
depositLink  worker.js:19443-19530
backchargeAdd  worker.js:19722-19815
addEstimateVersion  worker.js:19852-19936
vendorJobAll  worker.js:20092-20115
listNearbyWOs  worker.js:20116-20139
addWONote  worker.js:20565-20620
adminFixPins  worker.js:21808-21826
processPendingNotifications  worker.js:22545-22597
createVendorRequest  worker.js:22670-22707
processVendorNudges  worker.js:22715-22829
createVendorTaskRequest  worker.js:22860-22900
handleInboundSMS  worker.js:23133-23170
releaseMessageQueue  worker.js:25268-25303
processQuietHoursQueue  worker.js:25313-25377
buildDigest  worker.js:29413-29499
selftestCallEndpoint  worker.js:34137-34178
selftestRunGoldenChecks  worker.js:34291-34328
w9Check  worker.js:35010-35023
assignVendorWithDocCheck  worker.js:35154-35175
vendorUpdateLoggingDocs  worker.js:35179-35201
syncVendorsFromQbo  worker.js:35288-35364
autoMatchVendorToQbo  worker.js:35370-35405
vendorOnboardingStatus  worker.js:35460-35478
vendorOnboardingGaps  worker.js:35483-35495
vendorCompleteOnboarding  worker.js:35503-35543
vendorPerformance  worker.js:35594-35610
vendorSuggest  worker.js:35678-35706
arInvoices  worker.js:35870-35915
aiHouseFacts  worker.js:36920-36929
vendorSetupSubmit  worker.js:37817-37847
ooPinTaken  worker.js:38153-38157
contactRoleCollision  worker.js:38207-38210
woShareBuild  worker.js:38664-38693
woSharedUnlock  worker.js:38759-38789
woSharedRead  worker.js:38792-38856
woSharedStatus  worker.js:38909-38919
woSharedBill  worker.js:39048-39084
woSharedReceipt  worker.js:39087-39098
woSharedChecklist  worker.js:39106-39115
woSharedNote  worker.js:39118-39128
followupPreview  worker.js:39579-39620
hubBootstrap  worker.js:41177-41187
hubTestWriteAllowed  worker.js:41934-42677
seedTestFixtures  worker.js:42733-42793
qbPayables  worker.js:43703-44082
qbEntities  worker.js:44525-44632
qbSetVendorInHouse  worker.js:44945-44952
vendorSetCanBillNoWO  worker.js:44956-44963
vendorSetInstantPay  worker.js:44967-44979
vendorSetCanCreateOwnWO  worker.js:44982-44989
vendorSetBillingPropertyAccess  worker.js:44993-45000
qbVendorReconcile  worker.js:45460-45635
qbLinkVendorBills  worker.js:45732-45822
qbFindOrCreateVendor  worker.js:46169-46203
qbPayBills  worker.js:46442-46573
qbNotifyVendorPaid  worker.js:46618-46637
qbSetIrBill  worker.js:46669-46712
qbSendStandaloneInvoice  worker.js:48327-48455
vendorFeeCreditAdd  worker.js:48588-48608
resolveApprovalPad  worker.js:48627-48640
qbSendInvoice  worker.js:49268-49925
proposalBook  worker.js:53308-53411
strEnsureTabs  worker.js:54843-54856
strLoad  worker.js:54937-54946
strAdminCleanerSave  worker.js:55674-55706
shiftCollect  worker.js:57783-57816
fiWoVendors  worker.js:61033-61036
fiWoPlan  worker.js:61051-61080
fiWoCreate  worker.js:61081-61143

## WO_Audit (7)
portalBackfillPlan  worker.js:3200-3233
scopeProposalUnbookFinal  worker.js:10173-10213
woDuplicate  worker.js:14350-14486
woBidGroupUnlink  worker.js:14489-14519
woBidGroupCancel  worker.js:14754-14916
logWOAuditMany  worker.js:20259-20282
getWOAudit  worker.js:20294-20313

## WO_Followups (4)
fuEnsureTab  worker.js:39533-39536
fuReadAll  worker.js:39537-39540
fuWrite  worker.js:39546-39555
fuCreate  worker.js:39556-39561

## WO_Snippets (3)
_hubWorkerCore.fetch  worker.js:225-1537
listWOSnippets  worker.js:29175-29177
hubTestWriteAllowed  worker.js:41934-42677

## WO_Templates (15)
_hubWorkerCore.fetch  worker.js:225-1537
listWOTemplates  worker.js:20913-20918
schedPreflight  worker.js:28017-28082
recurEnsureCols  worker.js:28523-28528
processRecurringWorkOrders  worker.js:28727-28765
recurPostNow  worker.js:28772-28803
recurCopyTemplate  worker.js:28808-28822
recurSeedSeasonalPack  worker.js:28848-28885
recurLinkTemplate  worker.js:28889-28899
pmListEnrollments  worker.js:29010-29024
pmSavePlan  worker.js:29028-29054
pmSeasonalPack  worker.js:29057-29079
pmEnrollContext  worker.js:29081-29093
pmApplyTargets  worker.js:29131-29144
hubTestWriteAllowed  worker.js:41934-42677

## WO_Tenants (6)
listWOTenants  worker.js:10329-10334
addTenantToWO  worker.js:10336-10349
removeTenantFromWO  worker.js:10351-10356
tenantMarkMovedOut  worker.js:10365-10417
createWorkOrder  worker.js:11774-11970
woDuplicate  worker.js:14350-14486

## Watch_Council_Log (1)
councilDrainRun  worker.js:27437-27543

## Wishlist (4)
_hubWorkerCore.fetch  worker.js:225-1537
addWishlistItem  worker.js:22995-23003
setWishlistStatus  worker.js:23009-23017
selftestCallEndpoint  worker.js:34137-34178

## Work_Orders (185)
_hubWorkerCore.fetch  worker.js:225-1537
demoRegistry  worker.js:2510-2520
demoWipeSlotData  worker.js:2698-2707
demoSeedSlot  worker.js:2739-2745
demoTestSend  worker.js:2831-2872
demoTenantWriteDenied  worker.js:3003-3021
portalBackfillPlan  worker.js:3200-3233
woKeyedReadDenied  worker.js:3844-3878
ownerWriteScopeDenied  worker.js:3893-3925
woHelpersGet  worker.js:4091-4113
helperWriteVerified  worker.js:4115-4124
woHelperAdd  worker.js:4127-4161
woHelperRemove  worker.js:4164-4183
vendorWriteScopeDenied  worker.js:4189-4248
getAttachments  worker.js:4250-4277
viewInternalFile  worker.js:4288-4330
viewOwnerReceiptFile  worker.js:4358-4386
receiptSuggest  worker.js:5354-5368
receiptReconScan  worker.js:5583-5735
receiptReconConfirm  worker.js:6001-6084
receiptAttachOnly  worker.js:6105-6160
receiptReconSplit  worker.js:6211-6306
receiptReconReassign  worker.js:6700-6779
receiptReconSearch  worker.js:6999-7039
seedTestReceipt  worker.js:7050-7089
scopeList  worker.js:7287-7312
scopeToWO  worker.js:7551-7575
woPushToScope  worker.js:7602-7776
scopeReturnToWO  worker.js:7829-7992
backfillScopeWOVendor  worker.js:8068-8085
scopeProposalSend  worker.js:8532-8610
scopeProposalView  worker.js:8656-8705
scopeProposalBillMilestones  worker.js:9419-9730
scopeProposalUnbook  worker.js:9879-9915
scopeProposalBookFinal  worker.js:9934-10097
scopeProposalUnbookFinal  worker.js:10173-10213
resolveHubHourlyRate  worker.js:10222-10234
addTenantToWO  worker.js:10336-10349
tenantMarkMovedOut  worker.js:10365-10417
triageWorkOrder  worker.js:11448-11473
woTriageSet  worker.js:11485-11502
woSetNotifyMode  worker.js:11737-11772
createWorkOrder  worker.js:11774-11970
intakeEmail  worker.js:12266-12434
intakeNotice  worker.js:12439-12570
smsIntakeList  worker.js:12789-12799
smsIntakeConfirm  worker.js:12814-12850
smsIntakeAddToWO  worker.js:12908-12922
workorderSelfServe  worker.js:12977-13019
addonStart  worker.js:13087-13129
addonSubmit  worker.js:13133-13171
addonWithdraw  worker.js:13174-13198
addonList  worker.js:13216-13255
addonOwnerNotice  worker.js:13293-13358
appendWONotes  worker.js:13360-13368
woVoid  worker.js:13398-13441
woAfterPhotoSkip  worker.js:13465-13479
woUnvoid  worker.js:13481-13493
woBulkVoid  worker.js:13527-13567
woCombine  worker.js:13665-13831
woSplit  worker.js:13906-14085
getWorkOrdersList  worker.js:14092-14100
bidFreshWOs  worker.js:14239-14239
bidGroupWriteBlock  worker.js:14255-14272
woDupAppendCopy  worker.js:14277-14348
woBidGroupGet  worker.js:14522-14541
woBidGroupCancel  worker.js:14754-14916
assignVendor  worker.js:14918-15042
setWoMaxPrice  worker.js:15116-15138
woStatusNotifyPlan  worker.js:15154-15193
updateStatus  worker.js:15205-15334
saveChecklist  worker.js:15493-15541
vendorWorkorders  worker.js:15565-15619
localizeVendorDescriptions  worker.js:15628-15660
tenantWorkorders  worker.js:15662-15703
ownerWorkorders  worker.js:15705-15724
sendVendorInvoiceConfirmationEmail  worker.js:16393-16500
invoiceV2Plan  worker.js:16920-17002
addVendorBill  worker.js:17170-17272
billDraftCtx  worker.js:17304-17311
billDraftMark  worker.js:17319-17329
billDraftDone  worker.js:17387-17398
vendorBillsTruckStock  worker.js:17695-17712
moveVendorBillToNewWO  worker.js:17727-17849
woLocationText  worker.js:18529-18542
estimateSmsContext  worker.js:18564-18570
processEstimateReminders  worker.js:18609-18631
flagEstimate  worker.js:19046-19065
setApprovalStage  worker.js:19077-19095
backfillApprovalStage  worker.js:19102-19145
approveEstimate  worker.js:19204-19252
depositApprove  worker.js:19272-19401
depositClear  worker.js:19407-19434
depositLink  worker.js:19443-19530
backchargeAdd  worker.js:19722-19815
addEstimateVersion  worker.js:19852-19936
vendorJobAll  worker.js:20092-20115
listNearbyWOs  worker.js:20116-20139
addWONote  worker.js:20565-20620
ownerUpdateWO  worker.js:20624-20644
adminUpdateWO  worker.js:20646-20685
appendDescription  worker.js:20687-20697
setTenantVisibility  worker.js:20699-20708
createTurnoverWOs  worker.js:20753-20811
releaseTurnoverCleaningIfReady  worker.js:20849-20860
releaseTurnoverByDate  worker.js:20864-20873
listMaterials  worker.js:20920-20927
drivePropertyFolder  worker.js:20970-21030
updateWOField  worker.js:21042-21050
adminFixStaleTenants  worker.js:21734-21794
uploadCallerGuard  worker.js:22028-22040
uploadIntentRoute  worker.js:22061-22077
uploadAttachRoute  worker.js:22168-22231
uploadAttachWO  worker.js:22235-22263
scheduleWO  worker.js:22396-22461
woEnRoute  worker.js:22479-22511
processPendingNotifications  worker.js:22545-22597
createVendorRequest  worker.js:22670-22707
processVendorNudges  worker.js:22715-22829
createVendorTaskRequest  worker.js:22860-22900
handleInboundSMS  worker.js:23133-23170
woSilentCheck  worker.js:23421-23433
schedPreflight  worker.js:28017-28082
recurEnsureCols  worker.js:28523-28528
processRecurringWorkOrders  worker.js:28727-28765
recurPostNow  worker.js:28772-28803
tenantManualUpdate  worker.js:29235-29260
buildDigest  worker.js:29413-29499
staleWos  worker.js:29506-29522
repeatUnitsResponse  worker.js:29566-29574
selftestRunGoldenChecks  worker.js:34291-34328
ownerSummaryBuild  worker.js:34824-34865
vendorPerformance  worker.js:35594-35610
vendorSuggest  worker.js:35678-35706
arInvoices  worker.js:35870-35915
arReportView  worker.js:36242-36262
sendReceiptsToQBEmail  worker.js:37160-37282
qbBatchList  worker.js:37323-37348
autoLinkReceipt  worker.js:38502-38513
woShareBuild  worker.js:38664-38693
woShareRevoke  worker.js:38746-38756
woSharedUnlock  worker.js:38759-38789
woSharedRead  worker.js:38792-38856
woSharedUploadSession  worker.js:38860-38889
woSharedChecklist  worker.js:39106-39115
followupPreview  worker.js:39579-39620
followupSend  worker.js:39625-39682
followupList  worker.js:39719-39730
fixAnswer  worker.js:39766-39802
fixUploadSession  worker.js:39805-39815
fuDigestLines  worker.js:39891-39909
ppResolveGateProperty  worker.js:39939-39949
propertyMarkDuplicate  worker.js:40112-40141
hubBootstrap  worker.js:41177-41187
woSimilarCheck  worker.js:41685-41699
isTestWO  worker.js:41870-41874
hubTestWriteAllowed  worker.js:41934-42677
updateWOFields  worker.js:42934-42940
qbRepairable  worker.js:43150-43208
qbRepairInvoice  worker.js:43211-43354
qbSyncPayments  worker.js:44193-44356
qbVendorReconcile  worker.js:45460-45635
qbLinkVendorBills  worker.js:45732-45822
vendorPaidJobs  worker.js:46579-46599
receiptCheckDuplicatesOne  worker.js:46964-47014
receiptDuplicateAuditScan  worker.js:47271-47315
scopeWorkDoneForInvoice  worker.js:47754-47767
invoiceDraftSummary  worker.js:47849-47875
qbReadyQueue  worker.js:48237-48312
proposalFullyBilledFollowUp  worker.js:48755-48795
woDepositMarkApplied  worker.js:48933-48948
qbProposalCloseOut  worker.js:49187-49228
qbSendInvoice  worker.js:49268-49925
deliveryEnsureWO  worker.js:51319-51349
deliveryEmailIntake  worker.js:51745-52186
deliveryRetireNonAppliance  worker.js:52211-52262
proposalBook  worker.js:53308-53411
shiftCollect  worker.js:57783-57816
shiftApply  worker.js:57962-58056
fiWoPlan  worker.js:61051-61080
fiWoCreate  worker.js:61081-61143
assetWarrantyCheck  worker.js:61501-61525
plateContext  worker.js:61875-61898
plateSweepCompleted  worker.js:62185-62194
plateBackfill  worker.js:62306-62342
