# Sheet tabs -> functions that touch them (103 tabs)
A tab is "touched" when its name is a string literal (or a top-level const holding one) passed to fetchTab / fetchTabs / ensureColumns / updateRow / addRow / sheetsRequest ranges, or to another call alongside a known tab name.

## AR_Reminders (1)
arReminderLog  worker.js:35064-35073

## AR_Report_Log (1)
arReportSend  worker.js:35299-35342

## AR_Report_OptIn (2)
arReportOptInList  worker.js:35344-35348
arReportSetOptIn  worker.js:35356-35372

## Activity_Log (1)
schedRunActivityFlush  worker.js:1795-1839

## Asset_Recalls (3)
recallRows  worker.js:61073-61076
schedRunAssetRecallCheck  worker.js:61101-61186
recallSetStatus  worker.js:61194-61205

## Asset_Registry (11)
propertyMergeTwinWarnings  worker.js:39237-39257
assetRows  worker.js:59837-59840
assetSave  worker.js:59881-59916
assetEnsureTab  worker.js:59933-59936
assetSeedFromDelivery  worker.js:59958-59992
assetOutlook  worker.js:60221-60270
plateSaveAsset  worker.js:60667-60682
plateApplyFilter  worker.js:60684-60696
plateReviewReplacement  worker.js:60902-60916
plateAssetDeactivate  worker.js:60924-60935
schedRunAssetRecallCheck  worker.js:61101-61186

## Attachments (28)
_hubWorkerCore.fetch  worker.js:222-1522
demoWipeSlotData  worker.js:2607-2616
demoSeedSlot  worker.js:2648-2654
getAttachments  worker.js:4139-4166
viewInternalFile  worker.js:4177-4219
viewOwnerReceiptFile  worker.js:4247-4275
listAttachments  worker.js:4313-4319
handlePhotoUploadClean  worker.js:4323-4402
addReceipt  worker.js:4676-4759
voidAttachmentForReceipt  worker.js:6518-6530
scopeToWO  worker.js:7440-7464
backfillReceiptAttachments  worker.js:7988-8028
scopeProposalPhotos  worker.js:8515-8530
smsIntakeCopyPhotos  worker.js:12703-12750
addonSubmit  worker.js:12984-13022
addonList  worker.js:13067-13106
addonOwnerNotice  worker.js:13144-13209
woDuplicate  worker.js:14201-14337
invoiceV2Plan  worker.js:16750-16832
moveVendorBillToNewWO  worker.js:17431-17553
logAttachment  worker.js:21517-21534
uploadAttachWO  worker.js:21796-21824
adminShareAttachments  worker.js:21853-21953
processVendorNudges  worker.js:22276-22382
woSharedRead  worker.js:37813-37877
hubTestWriteAllowed  worker.js:40851-41593
plateContext  worker.js:60522-60545
plateBackfill  worker.js:60953-60989

## Config (8)
vendorWorkorders  worker.js:15400-15453
adminDuplicateProperties  worker.js:21130-21144
smsSigReadMode  worker.js:22634-22641
schedReadConfigRows  worker.js:26021-26025
getConfig  worker.js:40374-40381
fetchConfig  worker.js:40420-40429
qbConfigRefreshToken  worker.js:41884-41889
strAdminConfig  worker.js:54364-54384

## Decision_Inbox_Mirror (3)
diCardsRead  worker.js:32599-32611
diMirrorWrite  worker.js:32614-32641
diAnswerWrite  worker.js:32645-32712

## Deliveries (15)
mqDeliveryNoticeRetired  worker.js:24692-24702
ensureDeliveryTab  worker.js:49112-49119
deliveriesList  worker.js:49123-49150
deliveryAdd  worker.js:49154-49180
deliveryRelay  worker.js:49188-49219
deliveryReadTabs  worker.js:49907-49913
deliveryEnsureWO  worker.js:49975-50005
deliveryRsvpLoad  worker.js:50166-50179
deliveryRsvpPost  worker.js:50201-50258
deliveryEmailIntake  worker.js:50401-50842
deliveryRetireNonAppliance  worker.js:50867-50918
shiftCollect  worker.js:56430-56463
assetSeedForDelivery  worker.js:59995-60025
assetSeedFromDeliveries  worker.js:60027-60054
deliveryUpdateSeeding  worker.js:60057-60071

## Delivery_Ignored (4)
ensureDeliveryIgnoredTab  worker.js:49930-49935
deliveryIgnoredRead  worker.js:49936-49939
deliveryIgnoredTouch  worker.js:49951-49953
deliveryIgnoredRemember  worker.js:49955-49971

## Deploy_Gate_Log (1)
deployGateRecord  worker.js:33694-33703

## Estimates (27)
portalBackfillPlan  worker.js:3109-3142
woPushToScope  worker.js:7491-7665
scopeReturnToWO  worker.js:7718-7881
addonSubmit  worker.js:12984-13022
addonWithdraw  worker.js:13025-13049
addonList  worker.js:13067-13106
addonOwnerNotice  worker.js:13144-13209
woVoid  worker.js:13249-13292
woBidGroupGet  worker.js:14373-14392
maxPriceGateResponse  worker.js:14950-14964
updateStatus  worker.js:15048-15170
invoiceV2Plan  worker.js:16750-16832
retranslateEstimate  worker.js:18081-18097
listEstimates  worker.js:18099-18105
processEstimateReminders  worker.js:18210-18232
flagEstimate  worker.js:18647-18666
backfillApprovalStage  worker.js:18703-18746
unapproveEstimate  worker.js:18748-18791
approveEstimate  worker.js:18805-18847
depositApprove  worker.js:18867-18996
depositLink  worker.js:19038-19125
addEstimateVersion  worker.js:19447-19531
generateEstimateText  worker.js:19780-19805
schedPreflight  worker.js:27355-27420
hubTestWriteAllowed  worker.js:40851-41593
qbReadyQueue  worker.js:47066-47138
qbSendInvoice  worker.js:47931-48584

## FI_Brands (6)
hubTestWriteAllowed  worker.js:40851-41593
fiEnsureTabs  worker.js:57666-57681
fiResolveBrand  worker.js:57729-57737
fiList  worker.js:57765-57775
fiSave  worker.js:57871-57924
fiBrandSave  worker.js:58190-58232

## FI_Issue_Types (4)
hubTestWriteAllowed  worker.js:40851-41593
fiTypesLoad  worker.js:58779-58789
fiTypesSave  worker.js:58795-58814
fiTypesTouch  worker.js:58816-58850

## FI_Photos (15)
fiPhotoSizes  worker.js:57777-57788
fiCompare  worker.js:57826-57851
fiPhotoUpload  worker.js:57930-57988
fiPhotoUploadOriginal  worker.js:57994-58038
fiViewLoad  worker.js:58057-58069
fiReport  worker.js:58099-58133
fiPublish  worker.js:58162-58189
fiUrgentSend  worker.js:58300-58408
fiReadLabel  worker.js:59032-59056
fiBridgeContext  worker.js:59377-59398
fiOrigBridge  worker.js:59399-59488
fiFolderOrganize  worker.js:59560-59593
fiWoPlan  worker.js:59698-59727
fiWoCreate  worker.js:59728-59790
plateContext  worker.js:60522-60545

## Failure_Events (3)
failEnsureTabs  worker.js:25244-25249
reportFailure  worker.js:25251-25266
failRollupRun  worker.js:25397-25477

## Failures (7)
failEnsureTabs  worker.js:25244-25249
failRollupRun  worker.js:25397-25477
failLedgerAll  worker.js:25489-25497
failUpdate  worker.js:25513-25534
adminFailQueueReconcile  worker.js:25887-25895
failStatusForScheduler  worker.js:25906-25911
hbOpenCounts  worker.js:27194-27200

## Hub_Improvements (4)
hubImpUpdate  worker.js:32967-32970
hubImpAdd  worker.js:32971-32974
hubImpPull  worker.js:33004-33045
hubImpReconcile  worker.js:33048-33083

## Insp_Availability_Rules (3)
_hubWorkerCore.fetch  worker.js:222-1522
inspAvailabilityGet  worker.js:51469-51478
inspAvailabilityAdd  worker.js:51479-51487

## Insp_Blackouts (4)
_hubWorkerCore.fetch  worker.js:222-1522
inspAvailabilityGet  worker.js:51469-51478
inspBlackoutAdd  worker.js:51501-51543
inspAvailability  worker.js:55725-55788

## Insp_Bookings (44)
hubTestWriteAllowed  worker.js:40851-41593
inspStrGuardTick  worker.js:52917-52967
inspAvailability  worker.js:55725-55788
inspBookRequest  worker.js:55830-55919
inspReconcileKeyPickup  worker.js:55924-55967
inspBookingByManage  worker.js:56069-56073
inspBookMine  worker.js:56081-56091
inspApprovalInfo  worker.js:56109-56123
inspBookingDecide  worker.js:56156-56175
inspFinishBooking  worker.js:56177-56211
shiftCollect  worker.js:56430-56463
shiftApply  worker.js:56609-56703
shiftAppendLog  worker.js:56704-56706
shiftCommit  worker.js:56748-56842
shiftCommitFail  worker.js:56843-56850
shiftChangesForToken  worker.js:56852-56860
shiftChangeApprove  worker.js:56878-56895
shiftChangeReschedule  worker.js:56903-56922
shiftProposalsList  worker.js:56925-56936
shiftProposalCancel  worker.js:56944-56958
shiftRemindersRun  worker.js:56961-57004
shiftTestSeed  worker.js:57012-57041
inspOpenBlockReopen  worker.js:57154-57237
inspBookingsList  worker.js:57238-57243
inspBookingAdminCancel  worker.js:57247-57255
fiList  worker.js:57765-57775
fiReport  worker.js:58099-58133
fiBookings  worker.js:59187-59201
fiBookingStart  worker.js:59202-59235
fiPremierRepair  worker.js:59241-59328
plateContext  worker.js:60522-60545
insbEnsureColumns  worker.js:61417-61420
insbUnlock  worker.js:61436-61443
insbLoad  worker.js:61543-61551
insbDeliver  worker.js:61577-61667
insbComplete  worker.js:61669-61796
insbCustomerConfig  worker.js:61798-61818
insbSetWO  worker.js:61820-61832
insbBackfillWo  worker.js:61839-61878
insbCheckPaid  worker.js:61891-61913
insbMarkPaid  worker.js:61915-61933
fiBilling  worker.js:61935-61944
insbQueue  worker.js:61946-61962
insbReleaseOwner  worker.js:61966-62009

## Insp_Customers (23)
hubTestWriteAllowed  worker.js:40851-41593
inspCustomersList  worker.js:51413-51417
inspCustomerAdd  worker.js:51418-51427
inspStrGuardTick  worker.js:52917-52967
inspCustomerByToken  worker.js:55676-55680
inspFinishBooking  worker.js:56177-56211
shiftCollect  worker.js:56430-56463
shiftCommit  worker.js:56748-56842
shiftProposalsList  worker.js:56925-56936
shiftTestSeed  worker.js:57012-57041
inspOpenBlockReopen  worker.js:57154-57237
inspCustomerKeyPickup  worker.js:57258-57277
inspBookLinkEnsure  worker.js:57278-57286
fiBookings  worker.js:59187-59201
fiBookingStart  worker.js:59202-59235
fiPremierRepair  worker.js:59241-59328
insbEnsureColumns  worker.js:61417-61420
insbLoad  worker.js:61543-61551
insbComplete  worker.js:61669-61796
insbCustomerConfig  worker.js:61798-61818
fiBilling  worker.js:61935-61944
insbQueue  worker.js:61946-61962
insbCustomerUpdate  worker.js:62011-62015

## Insp_Open_Blocks (8)
_hubWorkerCore.fetch  worker.js:222-1522
hubTestWriteAllowed  worker.js:40851-41593
inspStrGuardTick  worker.js:52917-52967
inspAvailability  worker.js:55725-55788
inspBookInfo  worker.js:55796-55810
inspOpenBlocksList  worker.js:57044-57056
inspOpenBlockAdd  worker.js:57057-57095
inspOpenBlockReopen  worker.js:57154-57237

## Insp_Properties (4)
_hubWorkerCore.fetch  worker.js:222-1522
inspPropertiesList  worker.js:51430-51435
inspPropertyAdd  worker.js:51436-51446
shiftTenantTargets  worker.js:56526-56539

## Insp_Units (4)
_hubWorkerCore.fetch  worker.js:222-1522
inspUnitsList  worker.js:51450-51455
inspUnitAdd  worker.js:51456-51464
shiftTenantTargets  worker.js:56526-56539

## Instant_Fee_Credit (4)
ensureFeeCreditTab  worker.js:47378-47383
feeCreditRows  worker.js:47385-47388
feeCreditApplyOnce  worker.js:47395-47409
vendorFeeCreditAdd  worker.js:47411-47431

## Intake_Queue (16)
intakeEnsureTab  worker.js:12078-12081
intakeAppendRow  worker.js:12083-12091
intakeEmail  worker.js:12117-12285
intakeNotice  worker.js:12290-12421
intakeRetry  worker.js:12425-12432
intakeQueueList  worker.js:12435-12440
smsIntakeGuard  worker.js:12524-12539
smsIntakePark  worker.js:12542-12566
smsIntakeDraft  worker.js:12568-12609
smsIntakeList  worker.js:12640-12650
smsIntakeRowFor  worker.js:12651-12656
smsIntakeMark  worker.js:12657-12663
smsIntakeConfirm  worker.js:12665-12701
smsIntakeCopyPhotos  worker.js:12703-12750
hubTestWriteAllowed  worker.js:40851-41593
deliveryEmailIntake  worker.js:50401-50842

## Invoice_Review (39)
listBilledReceipts  worker.js:4600-4627
appendReceiptToInvoiceReview  worker.js:5835-5875
removeReceiptFromInvoiceReview  worker.js:6489-6511
findLockedVendorBillForWOs  worker.js:13730-13742
woSplit  worker.js:13757-13936
woBidGroupCancel  worker.js:14605-14767
invoiceV2Replace  worker.js:16898-16939
editVendorBillReceipts  worker.js:17297-17364
unapproveInvoiceReview  worker.js:17607-17647
qbUndoSend  worker.js:17670-17779
approveInvoiceReview  worker.js:17781-17936
approveInvoiceReviewBulk  worker.js:17954-18068
depositLink  worker.js:19038-19125
backchargeAdd  worker.js:19317-19410
backchargeApplyToQb  worker.js:19568-19636
invoiceTextEnglishForWO  worker.js:20016-20043
arInvoices  worker.js:35005-35050
arReportView  worker.js:35377-35397
hubTestWriteAllowed  worker.js:40851-41593
qbRepairable  worker.js:42066-42124
qbRepairInvoice  worker.js:42127-42270
qbPayables  worker.js:42619-42936
qbSyncWriteInvoiceReview  worker.js:43011-43046
qbSyncPayments  worker.js:43047-43188
qbVendorReconcile  worker.js:44292-44467
vendorPaidJobs  worker.js:45411-45431
qbClearIrBill  worker.js:45476-45490
qbSetIrBill  worker.js:45501-45544
qbRepriceInvoice  worker.js:45568-45616
qbRelabelInvoice  worker.js:45622-45649
invoiceDraftSummary  worker.js:46678-46704
invoiceDraftSummaryUse  worker.js:46708-46730
qbReadyQueue  worker.js:47066-47138
qbSendStandaloneInvoice  worker.js:47153-47281
proposalBillingSweep  worker.js:47713-47719
qbPersistNettingDecision  worker.js:47838-47854
qbProposalCloseOut  worker.js:47860-47901
qbSendInvoice  worker.js:47931-48584
qbSendCombinedInvoice  worker.js:48595-49073

## Invoices (3)
_hubWorkerCore.fetch  worker.js:222-1522
selftestCallEndpoint  worker.js:33280-33321
hubBootstrap  worker.js:40183-40187

## Keys (12)
_hubWorkerCore.fetch  worker.js:222-1522
keysByProperty  worker.js:3503-3508
keysByUnit  worker.js:3510-3521
updateKeyWithHistory  worker.js:3621-3642
vendorWorkorders  worker.js:15400-15453
tenantWorkorders  worker.js:15496-15537
ownerWorkorders  worker.js:15539-15558
getPropertyFull  worker.js:15805-15813
selftestCallEndpoint  worker.js:33280-33321
ownerOnboardSubmit  worker.js:37250-37417
woSharedRead  worker.js:37813-37877
hubBootstrap  worker.js:40183-40187

## Keys_History (2)
_hubWorkerCore.fetch  worker.js:222-1522
updateKeyWithHistory  worker.js:3621-3642

## Master_Key_Holders (4)
_hubWorkerCore.fetch  worker.js:222-1522
vendorWorkorders  worker.js:15400-15453
fetchMasterKeyHolders  worker.js:20463-20466
setMasterKeyHolder  worker.js:20468-20476

## Master_Keys (4)
_hubWorkerCore.fetch  worker.js:222-1522
vendorWorkorders  worker.js:15400-15453
selftestCallEndpoint  worker.js:33280-33321
woSharedRead  worker.js:37813-37877

## Materials (3)
_hubWorkerCore.fetch  worker.js:222-1522
listMaterials  worker.js:20484-20491
VendorInvoice.openCreate  vendor-invoice.js:620-938

## Message_Queue (13)
bidCancelNotifyVendor  worker.js:14533-14565
woSilentSkipRecord  worker.js:23005-23018
ensureSmsInfra  worker.js:23679-23691
smsGatedSend  worker.js:24446-24684
updateMessageQueueRow  worker.js:24757-24798
listMessageQueue  worker.js:24803-24809
releaseMessageQueue  worker.js:24818-24853
processQuietHoursQueue  worker.js:24863-24927
failInvariantsCollect  worker.js:25684-25726
schedPreflight  worker.js:27355-27420
translateMessageQueue  worker.js:28346-28372
deliveryTenantNotice  worker.js:50080-50150
deliveryRetireNonAppliance  worker.js:50867-50918

## Message_Templates (7)
appendMissingTemplates  worker.js:23795-23809
ensureMessageTemplates  worker.js:23810-23819
jobLabelTemplateMigrate  worker.js:23851-23861
refreshUneditedTemplates  worker.js:23867-23883
getMessageTemplate  worker.js:23887-23891
listMessageTemplates  worker.js:23893-23897
updateMessageTemplate  worker.js:23899-23908

## Notification_Queue (5)
_hubWorkerCore.fetch  worker.js:222-1522
queueNotification  worker.js:22086-22103
processPendingNotifications  worker.js:22106-22158
schedPreflight  worker.js:27355-27420
selftestCallEndpoint  worker.js:33280-33321

## Ops_AI_Bench (1)
adminAiBench  worker.js:35935-35990

## Ops_Build_Queue (21)
failInvariantsCollect  worker.js:25684-25726
failQueueRun  worker.js:25774-25796
failQueueReconcileRun  worker.js:25843-25884
opsApprove  worker.js:30043-30094
opsQueueRead  worker.js:30096-30188
opsQueueUpdate  worker.js:30195-30249
agentWrite  worker.js:30273-30326
opsQueuePrepare  worker.js:30363-30387
opsQueueStatus  worker.js:30398-30435
opsQueueStartBuild  worker.js:30459-30554
opsQueueScoutSubmit  worker.js:30830-30937
ideaMintRun  worker.js:31065-31109
updateQueueRowOrThrow  worker.js:31345-31349
opsQueueSync  worker.js:31350-31469
opsQueueStage  worker.js:32208-32298
queueBlockersGet  worker.js:32370-32381
diAnswerWrite  worker.js:32645-32712
opsQueueRiskCheck  worker.js:32717-32765
hubImpPull  worker.js:33004-33045
hubImpReconcile  worker.js:33048-33083
hubTestWriteAllowed  worker.js:40851-41593

## Ops_Review_Log (5)
runWeeklyReview  worker.js:29911-29955
opsQueueScoutSubmit  worker.js:30830-30937
ideaMintRun  worker.js:31065-31109
ideaMintRecord  worker.js:31111-31118
opsReviewLogRead  worker.js:33103-33114

## Ops_Telemetry (2)
logTelemetry  worker.js:28916-28957
readTelemetryRows  worker.js:29784-29797

## Owner_Invites (7)
ooFindInvite  worker.js:37105-37111
ownerOnboardInviteCreate  worker.js:37120-37135
ownerOnboardInvites  worker.js:37138-37151
ownerOnboardInviteRevoke  worker.js:37154-37162
ownerOnboardCheckPin  worker.js:37181-37193
ownerOnboardSubmit  worker.js:37250-37417
hubTestWriteAllowed  worker.js:40851-41593

## Owner_Summaries (6)
ownerSummaryTabRows  worker.js:33934-33939
ownerSummaryAddVerified  worker.js:33941-33949
ownerSummaryBuild  worker.js:33959-34000
ownerSummarySave  worker.js:34016-34029
ownerSummarySkip  worker.js:34031-34037
ownerSummarySend  worker.js:34053-34081

## Owner_Users (10)
_hubWorkerCore.fetch  worker.js:222-1522
portalAccessList  worker.js:3081-3104
ownerByPin  worker.js:3278-3311
getOwnerUsers  worker.js:3366-3371
sendPinMessage  worker.js:15888-15958
adminOwnerToUser  worker.js:20722-20826
adminFixPins  worker.js:21372-21390
selftestRunGoldenChecks  worker.js:33434-33471
ooPinTaken  worker.js:37174-37178
contactRoleCollision  worker.js:37228-37231

## Owners (91)
_hubWorkerCore.fetch  worker.js:222-1522
demoBuildRegistry  worker.js:2367-2391
demoRegistry  worker.js:2419-2429
demoReadSlots  worker.js:2585-2593
demoEnsureSlot  worker.js:2596-2605
demoResetSlot  worker.js:2656-2672
demoAddProspect  worker.js:2782-2812
demoConvert  worker.js:2820-2857
portalAccessList  worker.js:3081-3104
tenantSessionFields  worker.js:3217-3240
tenantSessionRefresh  worker.js:3248-3276
ownerByPin  worker.js:3278-3311
adminPortalViewSession  worker.js:3325-3364
scopeProposalSend  worker.js:8421-8499
scopeSigResolveParties  worker.js:9176-9195
resolveHubHourlyRate  worker.js:10073-10085
rosterLoadPlan  worker.js:10724-10734
resolveTenantSubmitAccess  worker.js:11100-11107
setOwnerTenantWOToggle  worker.js:11109-11115
setOwnerHeldContactNote  worker.js:11132-11136
tenantWOSettingsSummary  worker.js:11142-11169
woCreateNotifyPlan  worker.js:11514-11576
createWorkOrder  worker.js:11625-11821
smsIntakeList  worker.js:12640-12650
addonOwnerNotice  worker.js:13144-13209
woCombine  worker.js:13516-13682
woSplit  worker.js:13757-13936
assignVendor  worker.js:14769-14893
woStatusNotifyPlan  worker.js:14997-15036
updateStatus  worker.js:15048-15170
tenantWorkorders  worker.js:15496-15537
sendPinMessage  worker.js:15888-15958
welcomeSend  worker.js:15999-16090
sendPropertyNotice  worker.js:16101-16165
addWONote  worker.js:20130-20185
adminUpdateWO  worker.js:20211-20250
updateOwnerBilling  worker.js:20621-20627
getOwnerBilling  worker.js:20629-20633
adminOwnerToUser  worker.js:20722-20826
adminDuplicateOwners  worker.js:20828-20873
adminMergeOwner  worker.js:20958-21022
adminFixPins  worker.js:21372-21390
scheduleWO  worker.js:21957-22022
processPendingNotifications  worker.js:22106-22158
getOwnerNotifications  worker.js:22524-22528
saveOwnerNotifications  worker.js:22530-22535
shouldNotifyOwner  worker.js:22537-22546
releaseMessageQueue  worker.js:24818-24853
processQuietHoursQueue  worker.js:24863-24927
tenantManualUpdate  worker.js:28391-28416
selftestCallEndpoint  worker.js:33280-33321
selftestRunGoldenChecks  worker.js:33434-33471
ownerSummaryBuild  worker.js:33959-34000
ownerSummaryList  worker.js:34002-34008
arInvoices  worker.js:35005-35050
arQboOwnerMap  worker.js:35181-35186
arReportLinkToken  worker.js:35263-35269
arReportLinkAuth  worker.js:35271-35279
arReportRevoke  worker.js:35283-35293
arReportSetOptIn  worker.js:35356-35372
ownerUpdateWithNte  worker.js:36917-36941
ooPinTaken  worker.js:37174-37178
contactRoleCollision  worker.js:37228-37231
ownerOnboardSubmit  worker.js:37250-37417
ownerPinSuggest  worker.js:37454-37473
ownerPinSet  worker.js:37474-37500
followupPreview  worker.js:38600-38641
followupSend  worker.js:38646-38703
followupSweep  worker.js:38858-38906
propertyDetail  worker.js:38973-39004
propertyInfoSave  worker.js:39049-39069
ownerToggleApplyHandler  worker.js:39092-39129
hubBootstrap  worker.js:40183-40187
hubTestWriteAllowed  worker.js:40851-41593
seedTestFixtures  worker.js:41649-41709
qbEntities  worker.js:43357-43464
qbUnitAudit  worker.js:43846-43903
qbCreateSubCustomer  worker.js:44656-44730
qbFindOrCreateCustomer  worker.js:44921-44963
addOwnerWithQBSync  worker.js:44983-44998
receiptDuplicateAuditScan  worker.js:46100-46144
qbSendStandaloneInvoice  worker.js:47153-47281
qbSendInvoice  worker.js:47931-48584
deliveryTenantNotice  worker.js:50080-50150
proposalBook  worker.js:51955-52058
shiftNotifyTenants  worker.js:56730-56746
fiDirectory  worker.js:59077-59090
fiPropertyCreate  worker.js:59092-59147
fiBookings  worker.js:59187-59201
fiBookingStart  worker.js:59202-59235
fiPremierRepair  worker.js:59241-59328

## PIN_Lockout (3)
checkPinLockout  worker.js:2282-2297
recordPinFailure  worker.js:2299-2322
clearPinLockout  worker.js:2324-2339

## PM_Enrollments (8)
pmEnsureTabs  worker.js:28141-28149
pmListEnrollments  worker.js:28166-28180
pmEnrollContext  worker.js:28237-28249
pmEnroll  worker.js:28262-28284
pmHalfState  worker.js:28301-28306
pmSetStatus  worker.js:28309-28329
propertyMergeTwinWarnings  worker.js:39237-39257
hubTestWriteAllowed  worker.js:40851-41593

## PM_Plans (6)
pmEnsureTabs  worker.js:28141-28149
pmListPlans  worker.js:28161-28164
pmListEnrollments  worker.js:28166-28180
pmSavePlan  worker.js:28184-28210
pmEnrollContext  worker.js:28237-28249
hubTestWriteAllowed  worker.js:40851-41593

## Pay_Auth_Log (2)
payAuthLog  worker.js:45262-45269
qbPayBills  worker.js:45274-45405

## Payment_Milestones (22)
scopeReturnToWO  worker.js:7718-7881
scopeProposalView  worker.js:8545-8594
paymentMilestonesTab  worker.js:8774-8774
scopeProposalSign  worker.js:8782-8924
scopeProposalSignedList  worker.js:8978-9040
setMilestonePendingInfo  worker.js:9216-9240
setMilestoneCustomerAmount  worker.js:9247-9301
scopeProposalBillMilestones  worker.js:9303-9604
scopeDepositInvoiceId  worker.js:18271-18280
scopeAutoBillUpfront  worker.js:18402-18518
processDepositPaidSweep  worker.js:18573-18645
depositLink  worker.js:19038-19125
arInvoices  worker.js:35005-35050
hubTestWriteAllowed  worker.js:40851-41593
qbScopeRepairPlans  worker.js:42320-42365
qbPayables  worker.js:42619-42936
qbLinkVendorBills  worker.js:44564-44654
vendorPaidJobs  worker.js:45411-45431
proposalBillingSweep  worker.js:47713-47719
qbResolveProposalNetting  worker.js:47760-47834
qbProposalCloseOut  worker.js:47860-47901
qbProposalRevert  worker.js:47904-47929

## Properties (148)
_hubWorkerCore.fetch  worker.js:222-1522
getEntitiesFeed  worker.js:2241-2256
demoRegistry  worker.js:2419-2429
demoReadSlots  worker.js:2585-2593
demoEnsureSlot  worker.js:2596-2605
demoTestSend  worker.js:2740-2781
demoTenantWriteDenied  worker.js:2912-2930
tenantSessionFields  worker.js:3217-3240
tenantSessionRefresh  worker.js:3248-3276
woKeyedReadDenied  worker.js:3733-3767
ownerWriteScopeDenied  worker.js:3782-3814
getAttachments  worker.js:4139-4166
viewInternalFile  worker.js:4177-4219
viewOwnerReceiptFile  worker.js:4247-4275
receiptSuggest  worker.js:5243-5257
receiptReconScan  worker.js:5472-5624
receiptReconRuleSave  worker.js:6767-6807
receiptReconSearch  worker.js:6888-6928
seedTestReceipt  worker.js:6939-6978
scopeAddr  worker.js:7209-7228
scopeProposalSend  worker.js:8421-8499
scopeProposalSignedList  worker.js:8978-9040
scopeSigResolveParties  worker.js:9176-9195
resolveHubHourlyRate  worker.js:10073-10085
ownerApprovals  worker.js:10617-10633
ownerApprovalRespond  worker.js:10643-10703
ownerRosterList  worker.js:10706-10722
rosterLoadPlan  worker.js:10724-10734
resolveTenantSubmitAccess  worker.js:11100-11107
setPropertyTenantWOToggle  worker.js:11117-11123
tenantWOSettingsSummary  worker.js:11142-11169
intakeAfterCreate  worker.js:11424-11456
woCreateNotifyPlan  worker.js:11514-11576
createWorkOrder  worker.js:11625-11821
intakeAnalyze  worker.js:12041-12070
intakeNotice  worker.js:12290-12421
smsIntakeDraft  worker.js:12568-12609
smsIntakeList  worker.js:12640-12650
smsIntakeCopyPhotos  worker.js:12703-12750
smsIntakeLink  worker.js:12793-12804
workorderSelfServe  worker.js:12828-12870
addonOwnerNotice  worker.js:13144-13209
woCombine  worker.js:13516-13682
woSplit  worker.js:13757-13936
woBidGroupCancel  worker.js:14605-14767
assignVendor  worker.js:14769-14893
woStatusNotifyPlan  worker.js:14997-15036
updateStatus  worker.js:15048-15170
vendorWorkorders  worker.js:15400-15453
tenantWorkorders  worker.js:15496-15537
ownerWorkorders  worker.js:15539-15558
getPropertyFull  worker.js:15805-15813
getBuildingInfo  worker.js:15815-15822
saveBuildingInfo  worker.js:15824-15829
ownerProperties  worker.js:15831-15839
sendPinMessage  worker.js:15888-15958
welcomeSend  worker.js:15999-16090
sendPropertyNotice  worker.js:16101-16165
sendVendorInvoiceConfirmationEmail  worker.js:16226-16333
addVendorBillStandalone  worker.js:17118-17177
vendorRequestPropertyAccess  worker.js:17185-17214
vendorBillsTruckStock  worker.js:17399-17416
woLocationText  worker.js:18130-18143
estimateSmsContext  worker.js:18165-18171
processEstimateReminders  worker.js:18210-18232
scopeAutoBillUpfront  worker.js:18402-18518
depositApprove  worker.js:18867-18996
listNearbyWOs  worker.js:19681-19704
clusterSuggestions  worker.js:19714-19724
importKeyRegistry  worker.js:19743-19776
addWONote  worker.js:20130-20185
ownerUpdateWO  worker.js:20189-20209
adminUpdateWO  worker.js:20211-20250
appendDescription  worker.js:20252-20262
bulkAssignMasterKey  worker.js:20442-20451
listMaterials  worker.js:20484-20491
drivePropertyFolder  worker.js:20534-20594
adminDuplicateProperties  worker.js:21130-21144
adminMergedPropertyLeftovers  worker.js:21236-21248
adminDuplicatePropertiesIgnore  worker.js:21252-21284
scheduleWO  worker.js:21957-22022
woEnRoute  worker.js:22040-22072
processPendingNotifications  worker.js:22106-22158
createVendorRequest  worker.js:22231-22268
processVendorNudges  worker.js:22276-22382
createVendorTaskRequest  worker.js:22413-22453
shouldNotifyOwner  worker.js:22537-22546
releaseMessageQueue  worker.js:24818-24853
processQuietHoursQueue  worker.js:24863-24927
tenantManualUpdate  worker.js:28391-28416
buildDigest  worker.js:28569-28655
selftestCallEndpoint  worker.js:33280-33321
ownerSummaryBuild  worker.js:33959-34000
arInvoices  worker.js:35005-35050
aiHouseFacts  worker.js:36051-36060
sendReceiptsToQBEmail  worker.js:36291-36413
qbBatchList  worker.js:36454-36479
ownerOnboardSubmit  worker.js:37250-37417
autoLinkReceipt  worker.js:37523-37534
woShareBuild  worker.js:37685-37714
woSharedRead  worker.js:37813-37877
woSharedUploadSession  worker.js:37881-37910
followupPreview  worker.js:38600-38641
followupSend  worker.js:38646-38703
fixPage  worker.js:38767-38785
fixUploadSession  worker.js:38826-38836
followupSweep  worker.js:38858-38906
ppResolveGateProperty  worker.js:38960-38970
propertyDetail  worker.js:38973-39004
propertyToggleSet  worker.js:39025-39046
propertyInfoSave  worker.js:39049-39069
ownerToggleApplyHandler  worker.js:39092-39129
propertyMarkDuplicate  worker.js:39133-39162
propertyMergeHandler  worker.js:39262-39310
hubBootstrap  worker.js:40183-40187
findSimilarProperties  worker.js:40676-40684
propertyAddWithDupeCheck  worker.js:40703-40714
isTestWO  worker.js:40787-40791
intakeNoticeTestGuard  worker.js:40838-40846
hubTestWriteAllowed  worker.js:40851-41593
seedTestFixtures  worker.js:41649-41709
propertyUpdate  worker.js:41718-41727
qbEntities  worker.js:43357-43464
qbUnitAudit  worker.js:43846-43903
qbReparentUnit  worker.js:43905-43962
qbVendorReconcile  worker.js:44292-44467
qbLinkVendorBills  worker.js:44564-44654
qbCreateSubCustomer  worker.js:44656-44730
vendorPaidJobs  worker.js:45411-45431
receiptDuplicateAuditScan  worker.js:46100-46144
qbSendStandaloneInvoice  worker.js:47153-47281
qbSendInvoice  worker.js:47931-48584
deliveriesList  worker.js:49123-49150
deliveryReadTabs  worker.js:49907-49913
deliveryRsvpPost  worker.js:50201-50258
proposalBook  worker.js:51955-52058
shiftCollect  worker.js:56430-56463
shiftNotifyTenants  worker.js:56730-56746
fiDirectory  worker.js:59077-59090
fiPropertyCreate  worker.js:59092-59147
fiBookings  worker.js:59187-59201
fiBookingStart  worker.js:59202-59235
fiPremierRepair  worker.js:59241-59328
assetSave  worker.js:59881-59916
assetSeedFromDelivery  worker.js:59958-59992
assetOutlook  worker.js:60221-60270
plateReview  worker.js:60848-60865
schedRunAssetRecallCheck  worker.js:61101-61186

## Proposal_Send_Log (1)
scopeProposalSend  worker.js:8421-8499

## Proposal_Signatures (5)
ensureProposalTab  worker.js:51895-51902
proposalSign  worker.js:51907-51930
proposalList  worker.js:51933-51950
proposalBook  worker.js:51955-52058
proposalUnbook  worker.js:52064-52083

## Push_Keys (1)
pushVapidKeys  worker.js:24283-24303

## Push_Subscriptions (4)
pushEnsureTabs  worker.js:24312-24312
pushMyRows  worker.js:24316-24319
pushNotify  worker.js:24339-24359
pushRoute  worker.js:24378-24427

## QB_Invoice_Line_Cache (2)
ensureReceiptDuplicateAuditTabs  worker.js:45943-45954
receiptDuplicateAuditScan  worker.js:46100-46144

## Queue_Blockers (2)
queueBlockersRows  worker.js:32361-32367
queueBlockersWrite  worker.js:32384-32426

## Receipt_Duplicate_Audit (4)
ensureReceiptDuplicateAuditTabs  worker.js:45943-45954
receiptDuplicateAuditScan  worker.js:46100-46144
receiptDuplicateAuditFlags  worker.js:46158-46181
receiptDuplicateAuditMark  worker.js:46187-46196

## Receipt_Recon_Queue (28)
receiptReconScan  worker.js:5472-5624
receiptReconImportStatement  worker.js:5644-5784
listReceiptReconQueue  worker.js:5787-5822
receiptReconConfirm  worker.js:5890-5973
receiptAttachOnly  worker.js:5994-6049
receiptReconSplit  worker.js:6100-6195
receiptReconSkipBeforeCutoff  worker.js:6219-6228
receiptReconUnskip  worker.js:6232-6243
receiptReconSkip  worker.js:6246-6250
receiptReconConfirmDuplicate  worker.js:6259-6275
receiptReconRefundCandidates  worker.js:6347-6358
receiptReconRefundReverse  worker.js:6381-6439
voidConfirmedReceiptForQueueRow  worker.js:6561-6582
receiptReconReassign  worker.js:6589-6668
receiptReconMarkRefund  worker.js:6675-6685
receiptReconMarkCustomerCard  worker.js:6691-6709
receiptReconMarkRefundConfirmed  worker.js:6833-6849
receiptReconUndo  worker.js:6863-6880
seedTestReceipt  worker.js:6939-6978
purgeConfirmedDuplicateReceipts  worker.js:6999-7009
backfillItemsSummary  worker.js:36145-36164
receiptsImageCheck  worker.js:36175-36202
sendReceiptsToQBEmail  worker.js:36291-36413
qbBatchList  worker.js:36454-36479
hubTestWriteAllowed  worker.js:40851-41593
receiptCheckDuplicatesOne  worker.js:45796-45846
receiptReconCheckDuplicates  worker.js:45851-45863
receiptReconCheckDuplicatesBulk  worker.js:45871-45893

## Receipt_Rules (4)
receiptLoadRules  worker.js:5235-5239
receiptReconScan  worker.js:5472-5624
receiptReconRuleSave  worker.js:6767-6807
receiptReconRuleDeactivate  worker.js:6813-6820

## Receipts (40)
_hubWorkerCore.fetch  worker.js:222-1522
portalBackfillPlan  worker.js:3109-3142
viewInternalFile  worker.js:4177-4219
listBilledReceipts  worker.js:4600-4627
listReceipts  worker.js:4629-4645
nonBillingReceiptIdsAmong  worker.js:4670-4675
addReceipt  worker.js:4676-4759
receiptSuggest  worker.js:5243-5257
receiptReconScan  worker.js:5472-5624
receiptReconImportStatement  worker.js:5644-5784
listReceiptReconQueue  worker.js:5787-5822
receiptReconSplit  worker.js:6100-6195
receiptReconRefundCandidates  worker.js:6347-6358
receiptReconRefundReverse  worker.js:6381-6439
findReceiptForQueueRow  worker.js:6463-6476
voidSplitReceiptsForQueueRow  worker.js:6540-6560
voidConfirmedReceiptForQueueRow  worker.js:6561-6582
receiptReconReassign  worker.js:6589-6668
receiptReconSearch  worker.js:6888-6928
backfillReceiptAttachments  worker.js:7988-8028
scopeProposalSignedList  worker.js:8978-9040
invoiceV2Plan  worker.js:16750-16832
approveInvoiceReviewBulk  worker.js:17954-18068
adminEnsureReceiptsPaymentSource  worker.js:21837-21851
receiptsImageCheck  worker.js:36175-36202
qbBatchWrite  worker.js:36255-36259
qbBatchFresh  worker.js:36264-36268
sendReceiptsToQBEmail  worker.js:36291-36413
qbBatchList  worker.js:36454-36479
qbBatchAction  worker.js:36482-36503
qbBatchDeleteDone  worker.js:36505-36514
vendorBillReconcileReceipts  worker.js:36768-36801
hubTestWriteAllowed  worker.js:40851-41593
qbApprovedReceipts  worker.js:42048-42055
receiptCheckDuplicatesOne  worker.js:45796-45846
receiptDuplicateAuditScan  worker.js:46100-46144
receiptDuplicateAuditFlags  worker.js:46158-46181
qbSendInvoice  worker.js:47931-48584
qbSendCombinedInvoice  worker.js:48595-49073
viMountReceipts  vendor.html:1956-1961

## Receipts_Queue (4)
receiptIntake  worker.js:37537-37561
receiptScan  worker.js:37565-37614
listReceiptQueue  worker.js:37616-37620
approveReceiptQueue  worker.js:37623-37646

## Returns (2)
_hubWorkerCore.fetch  worker.js:222-1522
selftestCallEndpoint  worker.js:33280-33321

## Roster_Imports (1)
ownerRosterApply  worker.js:10746-10854

## SMS_Logs (5)
_hubWorkerCore.fetch  worker.js:222-1522
portalBackfillPlan  worker.js:3109-3142
smsLogHeaders  worker.js:22904-22914
smsLogAppend  worker.js:22917-22925
selftestCallEndpoint  worker.js:33280-33321

## STR_Alerts (10)
strClearHold  worker.js:53096-53099
strAdminCancelClean  worker.js:53179-53211
strLoad  worker.js:53584-53593
strRaiseAlert  worker.js:53659-53674
strDeliverAlerts  worker.js:53676-53694
strEvalAlerts  worker.js:53696-53724
strCalAccessResolve  worker.js:53985-53989
strAdminCalendarCheck  worker.js:54417-54426
strAdminAlertAck  worker.js:54472-54478
strPendingAlerts  worker.js:55246-55261

## STR_Availability (3)
strLoad  worker.js:53584-53593
strSetMark  worker.js:53945-53951
strMarkBatch  worker.js:54608-54627

## STR_Changes (4)
strLoad  worker.js:53584-53593
strChangeApply  worker.js:55066-55096
strChangeContinue  worker.js:55097-55130
strStageFinish  worker.js:55131-55163

## STR_Cleaner_Pool (2)
strLoad  worker.js:53584-53593
strAdminCleanerSave  worker.js:54321-54353

## STR_Cleaners (4)
hubTestWriteAllowed  worker.js:40851-41593
strLoad  worker.js:53584-53593
strAdminCleanerSave  worker.js:54321-54353
strAdminNewLink  worker.js:54354-54362

## STR_Log (4)
strLog  worker.js:53534-53538
strAdminState  worker.js:54302-54318
strStageAudit  worker.js:54916-54921
strStageFinish  worker.js:55131-55163

## STR_Offers (8)
strAdminRestoreClean  worker.js:53226-53240
strLoad  worker.js:53584-53593
strSetOffer  worker.js:53757-53757
strAdvanceTask  worker.js:53761-53832
strCancelAssignment  worker.js:53933-53944
strStageSheets  worker.js:54854-54899
strPendingConvert  worker.js:55269-55315
strPendingRelease  worker.js:55446-55458

## STR_Outbox (4)
strTellNotNeeded  worker.js:53213-53224
strLoad  worker.js:53584-53593
strStageQueue  worker.js:54976-55002
strOutboxDrain  worker.js:55167-55189

## STR_Turnovers (10)
hubTestWriteAllowed  worker.js:40851-41593
strAdminMoveDate  worker.js:53287-53319
strLoad  worker.js:53584-53593
strSetTurnover  worker.js:53758-53758
strAssign  worker.js:53881-53895
strTick  worker.js:54024-54126
strStageSheets  worker.js:54854-54899
strPendingRespond  worker.js:55475-55515
strAdminPendingCreate  worker.js:55553-55574
strAdminPendingConvert  worker.js:55623-55645

## Scope_Signatures (28)
scopeReturnToWO  worker.js:7718-7881
scopeProposalView  worker.js:8545-8594
scopeSigTab  worker.js:8604-8604
scopeProposalSign  worker.js:8782-8924
scopeProposalSignedList  worker.js:8978-9040
scopeCoveringSignatureForWO  worker.js:9077-9084
setMilestoneCustomerAmount  worker.js:9247-9301
scopeProposalBillMilestones  worker.js:9303-9604
scopeProposalBook  worker.js:9606-9741
scopeProposalUnbook  worker.js:9753-9785
scopeProposalBookFinal  worker.js:9804-9963
scopeProposalAdjustBill  worker.js:9983-10030
scopeProposalUnbookFinal  worker.js:10039-10064
ownerApprovals  worker.js:10617-10633
ownerApprovalRespond  worker.js:10643-10703
approveInvoiceReviewBulk  worker.js:17954-18068
scopeDepositInvoiceId  worker.js:18271-18280
processDepositPaidSweep  worker.js:18573-18645
depositLink  worker.js:19038-19125
arInvoices  worker.js:35005-35050
hubTestWriteAllowed  worker.js:40851-41593
qbScopeRepairPlans  worker.js:42320-42365
qbPayables  worker.js:42619-42936
qbSyncPayments  worker.js:43047-43188
proposalBillingSweep  worker.js:47713-47719
qbResolveProposalNetting  worker.js:47760-47834
qbProposalCloseOut  worker.js:47860-47901
qbProposalRevert  worker.js:47904-47929

## Scopes (49)
scopesTab  worker.js:7030-7030
scopeFind  worker.js:7088-7088
scopeCreate  worker.js:7145-7156
scopeList  worker.js:7176-7201
scopeIngest  worker.js:7254-7273
scopeGenerate  worker.js:7276-7289
scopeCommand  worker.js:7292-7319
scopeUpdate  worker.js:7357-7400
scopeSplit  worker.js:7403-7425
scopeApprove  worker.js:7428-7435
scopeToWO  worker.js:7440-7464
woPushToScope  worker.js:7491-7665
scopeReturnToWO  worker.js:7718-7881
scopeEstimate  worker.js:7885-7927
backfillScopeWOVendor  worker.js:7957-7974
scopeProposal  worker.js:8150-8254
scopeProposalLinkToken  worker.js:8264-8270
scopeProposalLinkRevoke  worker.js:8291-8297
proposalRecordHit  worker.js:8333-8348
proposalStampSms  worker.js:8362-8371
scopeProposalSend  worker.js:8421-8499
scopeSetPaymentSchedule  worker.js:8761-8771
scopeProposalSign  worker.js:8782-8924
scopeProposalSignedList  worker.js:8978-9040
scopeCoveringSignatureForWO  worker.js:9077-9084
scopeProposalBillMilestones  worker.js:9303-9604
scopeProposalBook  worker.js:9606-9741
scopeProposalUnbook  worker.js:9753-9785
scopeProposalBookFinal  worker.js:9804-9963
scopeProposalUnbookFinal  worker.js:10039-10064
ownerApprovals  worker.js:10617-10633
ownerApprovalRespond  worker.js:10643-10703
approveInvoiceReviewBulk  worker.js:17954-18068
scopeDepositPaidTransition  worker.js:18296-18336
processDepositPaidSweep  worker.js:18573-18645
setApprovalStage  worker.js:18678-18696
backfillApprovalStage  worker.js:18703-18746
processQuietHoursQueue  worker.js:24863-24927
schedPreflight  worker.js:27355-27420
arInvoices  worker.js:35005-35050
hubTestWriteAllowed  worker.js:40851-41593
qbScopeRepairPlans  worker.js:42320-42365
qbPayables  worker.js:42619-42936
qbLinkVendorBills  worker.js:44564-44654
vendorPaidJobs  worker.js:45411-45431
proposalBillingSweep  worker.js:47713-47719
qbResolveProposalNetting  worker.js:47760-47834
qbProposalCloseOut  worker.js:47860-47901
qbProposalRevert  worker.js:47904-47929

## Selftest_Results (3)
buildDigest  worker.js:28569-28655
selftestRecordResult  worker.js:33506-33515
maybeRunDailySelftest  worker.js:33773-33785

## Tenants (80)
_hubWorkerCore.fetch  worker.js:222-1522
demoBuildRegistry  worker.js:2367-2391
demoRegistry  worker.js:2419-2429
demoReadSlots  worker.js:2585-2593
demoEnsureSlot  worker.js:2596-2605
demoResetSlot  worker.js:2656-2672
demoAddProspect  worker.js:2782-2812
portalAccessList  worker.js:3081-3104
portalBackfillPlan  worker.js:3109-3142
tenantByPin  worker.js:3193-3215
tenantSessionRefresh  worker.js:3248-3276
adminPortalViewSession  worker.js:3325-3364
woKeyedReadDenied  worker.js:3733-3767
ownerWriteScopeDenied  worker.js:3782-3814
getAttachments  worker.js:4139-4166
viewInternalFile  worker.js:4177-4219
addTenantToWO  worker.js:10187-10200
tenantMarkMovedOut  worker.js:10216-10268
rosterWriteTenant  worker.js:10543-10552
ownerRosterList  worker.js:10706-10722
rosterLoadPlan  worker.js:10724-10734
ownerRosterApply  worker.js:10746-10854
rosterFlipDueMoveOuts  worker.js:10859-10880
tenantAddGuarded  worker.js:10903-10915
tenantUpdateGuarded  worker.js:10973-10983
tenantInsuranceUpdate  worker.js:10985-11004
tenantInsuranceCert  worker.js:11006-11047
tenantInsuranceCertView  worker.js:11049-11067
intakeDeflected  worker.js:11496-11506
woCreateNotifyPlan  worker.js:11514-11576
createWorkOrder  worker.js:11625-11821
intakeAnalyze  worker.js:12041-12070
smsIntakeList  worker.js:12640-12650
smsIntakeAddToWO  worker.js:12759-12773
smsIntakeLink  worker.js:12793-12804
woCombine  worker.js:13516-13682
woSplit  worker.js:13757-13936
assignVendor  worker.js:14769-14893
woStatusNotifyPlan  worker.js:14997-15036
updateStatus  worker.js:15048-15170
vendorWorkorders  worker.js:15400-15453
tenantWorkorders  worker.js:15496-15537
ownerWorkorders  worker.js:15539-15558
getPropertyFull  worker.js:15805-15813
sendPinMessage  worker.js:15888-15958
welcomeSend  worker.js:15999-16090
sendPropertyNotice  worker.js:16101-16165
listNearbyWOs  worker.js:19681-19704
scheduleMoveOutWithTurnover  worker.js:20389-20411
adminFixStaleTenants  worker.js:21298-21358
adminFixPins  worker.js:21372-21390
scheduleWO  worker.js:21957-22022
woEnRoute  worker.js:22040-22072
processPendingNotifications  worker.js:22106-22158
handleInboundSMS  worker.js:22686-22723
releaseMessageQueue  worker.js:24818-24853
processQuietHoursQueue  worker.js:24863-24927
tenantManualUpdate  worker.js:28391-28416
buildDigest  worker.js:28569-28655
selftestCallEndpoint  worker.js:33280-33321
selftestRunGoldenChecks  worker.js:33434-33471
ooPinTaken  worker.js:37174-37178
contactRoleCollision  worker.js:37228-37231
ownerOnboardSubmit  worker.js:37250-37417
woSharedRead  worker.js:37813-37877
followupPreview  worker.js:38600-38641
followupSend  worker.js:38646-38703
fixPage  worker.js:38767-38785
followupSweep  worker.js:38858-38906
propertyDetail  worker.js:38973-39004
propertyMarkDuplicate  worker.js:39133-39162
hubBootstrap  worker.js:40183-40187
woSimilarCheck  worker.js:40602-40616
hubTestWriteAllowed  worker.js:40851-41593
seedTestFixtures  worker.js:41649-41709
deliveriesList  worker.js:49123-49150
deliveryRelay  worker.js:49188-49219
deliveryReadTabs  worker.js:49907-49913
deliveryRsvpGet  worker.js:50185-50200
shiftTenantTargets  worker.js:56526-56539

## Time_Entries (22)
_hubWorkerCore.fetch  worker.js:222-1522
portalBackfillPlan  worker.js:3109-3142
woHelpersGet  worker.js:3980-4002
linkTimeEntriesToBill  worker.js:4539-4556
listTimeEntries  worker.js:4558-4594
addTimeEntry  worker.js:10087-10137
useTimeEntryNotes  worker.js:10145-10178
woSplit  worker.js:13757-13936
woBidGroupCancel  worker.js:14605-14767
invoiceV2Plan  worker.js:16750-16832
invoiceV2VerifyLinks  worker.js:16834-16839
invoiceV2Unlink  worker.js:16840-16845
invoiceV2Replace  worker.js:16898-16939
backchargeAdd  worker.js:19317-19410
backchargeVoid  worker.js:19413-19445
invoiceTextEnglishForWO  worker.js:20016-20043
vendorPerformance  worker.js:34729-34745
vendorSuggest  worker.js:34813-34841
qbRepairable  worker.js:42066-42124
qbRepairInvoice  worker.js:42127-42270
invoiceDraftSummary  worker.js:46678-46704
qbSendInvoice  worker.js:47931-48584

## Trash_Properties (9)
_hubWorkerCore.fetch  worker.js:222-1522
drivePropertyFolder  worker.js:20534-20594
ensureTrashTabs  worker.js:51012-51025
trashListProperties  worker.js:51058-51070
trashAddProperty  worker.js:51072-51085
trashLogVisit  worker.js:51111-51157
trashWeek  worker.js:51160-51186
trashUnbilled  worker.js:51192-51221
trashInvoice  worker.js:51225-51360

## Trash_Skips (5)
ensureTrashTabs  worker.js:51012-51025
trashMarkSkipped  worker.js:51035-51046
trashUnmarkSkipped  worker.js:51049-51056
trashWeek  worker.js:51160-51186
trashUnbilled  worker.js:51192-51221

## Trash_Visits (7)
uploadAppendTrashPhotos  worker.js:21642-21671
uploadAttachRoute  worker.js:21729-21792
ensureTrashTabs  worker.js:51012-51025
trashLogVisit  worker.js:51111-51157
trashWeek  worker.js:51160-51186
trashUnbilled  worker.js:51192-51221
trashInvoice  worker.js:51225-51360

## Troubleshooting_Cache (4)
_hubWorkerCore.fetch  worker.js:222-1522
saveCacheEntry  worker.js:15841-15850
flagCacheEntry  worker.js:15851-15851
refreshCacheEntry  worker.js:15852-15852

## Twilio_Balance_Log (1)
twilioBalanceSnapshotPass  worker.js:27268-27293

## Units (91)
_hubWorkerCore.fetch  worker.js:222-1522
demoReadSlots  worker.js:2585-2593
demoEnsureSlot  worker.js:2596-2605
demoTestSend  worker.js:2740-2781
demoTenantWriteDenied  worker.js:2912-2930
tenantSessionFields  worker.js:3217-3240
tenantSessionRefresh  worker.js:3248-3276
ownerWriteScopeDenied  worker.js:3782-3814
receiptAccuracyCtx  worker.js:5220-5232
scopeAddr  worker.js:7209-7228
scopeSigResolveParties  worker.js:9176-9195
tenantMarkMovedOut  worker.js:10216-10268
ownerApprovals  worker.js:10617-10633
ownerApprovalRespond  worker.js:10643-10703
ownerRosterList  worker.js:10706-10722
rosterLoadPlan  worker.js:10724-10734
ownerRosterApply  worker.js:10746-10854
tenantWOSettingsSummary  worker.js:11142-11169
intakeAfterCreate  worker.js:11424-11456
woCreateNotifyPlan  worker.js:11514-11576
createWorkOrder  worker.js:11625-11821
intakeAnalyze  worker.js:12041-12070
intakeNotice  worker.js:12290-12421
smsIntakeDraft  worker.js:12568-12609
smsIntakeLink  worker.js:12793-12804
addonOwnerNotice  worker.js:13144-13209
woCombine  worker.js:13516-13682
woSplit  worker.js:13757-13936
woBidGroupCancel  worker.js:14605-14767
assignVendor  worker.js:14769-14893
woStatusNotifyPlan  worker.js:14997-15036
updateStatus  worker.js:15048-15170
vendorWorkorders  worker.js:15400-15453
tenantWorkorders  worker.js:15496-15537
ownerWorkorders  worker.js:15539-15558
getPropertyFull  worker.js:15805-15813
getBuildingInfo  worker.js:15815-15822
saveBuildingInfo  worker.js:15824-15829
ownerProperties  worker.js:15831-15839
sendPinMessage  worker.js:15888-15958
welcomeSend  worker.js:15999-16090
sendPropertyNotice  worker.js:16101-16165
woLocationText  worker.js:18130-18143
processEstimateReminders  worker.js:18210-18232
depositApprove  worker.js:18867-18996
importKeyRegistry  worker.js:19743-19776
adminUpdateWO  worker.js:20211-20250
createTurnoverWOs  worker.js:20318-20376
adminFixStaleTenants  worker.js:21298-21358
scheduleWO  worker.js:21957-22022
woEnRoute  worker.js:22040-22072
createVendorRequest  worker.js:22231-22268
processVendorNudges  worker.js:22276-22382
createVendorTaskRequest  worker.js:22413-22453
tenantManualUpdate  worker.js:28391-28416
selftestCallEndpoint  worker.js:33280-33321
aiHouseFacts  worker.js:36051-36060
ownerOnboardSubmit  worker.js:37250-37417
woShareBuild  worker.js:37685-37714
woSharedRead  worker.js:37813-37877
followupPreview  worker.js:38600-38641
followupSend  worker.js:38646-38703
fixPage  worker.js:38767-38785
followupSweep  worker.js:38858-38906
propertyDetail  worker.js:38973-39004
propertyUnitSave  worker.js:39072-39088
propertyMarkDuplicate  worker.js:39133-39162
hubBootstrap  worker.js:40183-40187
findSimilarUnits  worker.js:40694-40701
unitAddWithDupeCheck  worker.js:40716-40727
hubTestWriteAllowed  worker.js:40851-41593
seedTestFixtures  worker.js:41649-41709
qbEntities  worker.js:43357-43464
qbUnitAudit  worker.js:43846-43903
qbReparentUnit  worker.js:43905-43962
qbVendorReconcile  worker.js:44292-44467
qbCreateSubCustomer  worker.js:44656-44730
vendorPaidJobs  worker.js:45411-45431
receiptDuplicateAuditScan  worker.js:46100-46144
qbSendInvoice  worker.js:47931-48584
deliveriesList  worker.js:49123-49150
deliveryReadTabs  worker.js:49907-49913
fiDirectory  worker.js:59077-59090
fiPropertyCreate  worker.js:59092-59147
assetSave  worker.js:59881-59916
assetSeedFromDelivery  worker.js:59958-59992
assetOutlook  worker.js:60221-60270
plateDecideRef  worker.js:60629-60665
plateReview  worker.js:60848-60865
plateReviewSave  worker.js:60868-60893
schedRunAssetRecallCheck  worker.js:61101-61186

## Upload_Intents (7)
ensureUploadTabs  worker.js:21552-21560
uploadIntentCreate  worker.js:21610-21619
uploadIntentRoute  worker.js:21622-21638
uploadWriteDraftMarker  worker.js:21675-21686
uploadBindDraft  worker.js:21691-21713
uploadRaceRebind  worker.js:21716-21726
uploadAttachRoute  worker.js:21729-21792

## Vendor_Access_Requests (3)
vendorRequestPropertyAccess  worker.js:17185-17214
listVendorAccessRequests  worker.js:17219-17228
vendorAccessRequestApprove  worker.js:17235-17270

## Vendor_Backcharges (9)
backchargeTab  worker.js:19156-19161
backchargeRowsFor  worker.js:19209-19218
backchargeWriteVerified  worker.js:19237-19259
backchargeMarkApplied  worker.js:19276-19302
backchargeList  worker.js:19306-19314
backchargeAdd  worker.js:19317-19410
backchargeVoid  worker.js:19413-19445
backchargeResolve  worker.js:19535-19562
backchargeApplyToQb  worker.js:19568-19636

## Vendor_Bills (45)
_hubWorkerCore.fetch  worker.js:222-1522
woHelpersGet  worker.js:3980-4002
viewInternalFile  worker.js:4177-4219
listTimeEntries  worker.js:4558-4594
listBilledReceipts  worker.js:4600-4627
woBulkVoid  worker.js:13378-13418
findLockedVendorBillForWOs  worker.js:13730-13742
woSplit  worker.js:13757-13936
woBidGroupCancel  worker.js:14605-14767
invoiceV2Plan  worker.js:16750-16832
invoiceV2Add  worker.js:16847-16896
invoiceV2Replace  worker.js:16898-16939
invoiceV2Withdraw  worker.js:16948-16964
invoiceV2Review  worker.js:16967-16998
addVendorBill  worker.js:17000-17102
addVendorBillStandalone  worker.js:17118-17177
editVendorBillReceipts  worker.js:17297-17364
listVendorBills  worker.js:17370-17391
vendorBillsTruckStock  worker.js:17399-17416
moveVendorBillToNewWO  worker.js:17431-17553
setVendorBillPendingInfo  worker.js:17575-17605
unapproveInvoiceReview  worker.js:17607-17647
qbUndoSend  worker.js:17670-17779
approveInvoiceReview  worker.js:17781-17936
approveInvoiceReviewBulk  worker.js:17954-18068
depositLink  worker.js:19038-19125
backchargeAdd  worker.js:19317-19410
invoiceTextEnglishForWO  worker.js:20016-20043
vendorBillExistsForWO  worker.js:22184-22187
buildDigest  worker.js:28569-28655
selftestRunGoldenChecks  worker.js:33434-33471
vendorPerformance  worker.js:34729-34745
vendorSuggest  worker.js:34813-34841
arInvoices  worker.js:35005-35050
woSharedRead  worker.js:37813-37877
hubTestWriteAllowed  worker.js:40851-41593
qbRepairable  worker.js:42066-42124
qbRepairInvoice  worker.js:42127-42270
qbVendorReconcile  worker.js:44292-44467
qbLinkVendorBills  worker.js:44564-44654
vendorPaidJobs  worker.js:45411-45431
invoiceDraftSummary  worker.js:46678-46704
invoiceDraftSummaryUse  worker.js:46708-46730
invoiceInputsEnglish  worker.js:46742-46786
qbSendInvoice  worker.js:47931-48584

## Vendor_Contact_History (1)
logVendorContactChange  worker.js:3377-3386

## Vendor_Loan_Ledger (5)
ensureLoanLedgerTab  worker.js:16352-16359
getVendorLoanBalance  worker.js:16365-16370
addVendorLoanEntry  worker.js:16375-16397
vendorLoanGet  worker.js:16401-16410
qbUndoSend  worker.js:17670-17779

## Vendor_Requests (8)
_hubWorkerCore.fetch  worker.js:222-1522
ensureVendorReqTab  worker.js:22180-22183
createVendorNudgeClock  worker.js:22193-22210
resetVendorNudgeClock  worker.js:22216-22226
createVendorRequest  worker.js:22231-22268
processVendorNudges  worker.js:22276-22382
schedPreflight  worker.js:27355-27420
selftestCallEndpoint  worker.js:33280-33321

## Vendor_Task_Requests (6)
ensureVendorTaskTab  worker.js:22400-22403
createVendorTaskRequest  worker.js:22413-22453
listVendorTaskRequests  worker.js:22460-22475
markVendorTaskDone  worker.js:22481-22492
listVendorTaskPendingReview  worker.js:22497-22501
markVendorTaskReviewed  worker.js:22505-22514

## Vendors (103)
_hubWorkerCore.fetch  worker.js:222-1522
portalAccessList  worker.js:3081-3104
portalBackfillPlan  worker.js:3109-3142
vendorUpdateContact  worker.js:3394-3435
vendorByPin  worker.js:3437-3450
adminVendorViewSession  worker.js:3480-3500
woHelpersGet  worker.js:3980-4002
woHelperAdd  worker.js:4016-4050
scopeProposalSignedList  worker.js:8978-9040
scopeSigResolveParties  worker.js:9176-9195
addTimeEntry  worker.js:10087-10137
woCreateNotifyPlan  worker.js:11514-11576
workorderSelfServe  worker.js:12828-12870
woDuplicate  worker.js:14201-14337
woBidGroupGet  worker.js:14373-14392
woBidGroupCancel  worker.js:14605-14767
assignVendor  worker.js:14769-14893
checklistGateResponse  worker.js:14910-14918
maxPriceGateResponse  worker.js:14950-14964
updateStatus  worker.js:15048-15170
vendorWorkorders  worker.js:15400-15453
tenantWorkorders  worker.js:15496-15537
ownerWorkorders  worker.js:15539-15558
sendPinMessage  worker.js:15888-15958
welcomeSend  worker.js:15999-16090
sendVendorInvoiceConfirmationEmail  worker.js:16226-16333
invoiceV2Plan  worker.js:16750-16832
addVendorBillStandalone  worker.js:17118-17177
vendorRequestPropertyAccess  worker.js:17185-17214
vendorAccessRequestApprove  worker.js:17235-17270
vendorBillsTruckStock  worker.js:17399-17416
estimateSmsContext  worker.js:18165-18171
processEstimateReminders  worker.js:18210-18232
unapproveEstimate  worker.js:18748-18791
depositApprove  worker.js:18867-18996
depositLink  worker.js:19038-19125
backchargeAdd  worker.js:19317-19410
addEstimateVersion  worker.js:19447-19531
listNearbyWOs  worker.js:19681-19704
addWONote  worker.js:20130-20185
adminFixPins  worker.js:21372-21390
processPendingNotifications  worker.js:22106-22158
createVendorRequest  worker.js:22231-22268
processVendorNudges  worker.js:22276-22382
createVendorTaskRequest  worker.js:22413-22453
handleInboundSMS  worker.js:22686-22723
releaseMessageQueue  worker.js:24818-24853
processQuietHoursQueue  worker.js:24863-24927
buildDigest  worker.js:28569-28655
selftestCallEndpoint  worker.js:33280-33321
selftestRunGoldenChecks  worker.js:33434-33471
w9Check  worker.js:34145-34158
assignVendorWithDocCheck  worker.js:34289-34310
vendorUpdateLoggingDocs  worker.js:34314-34336
syncVendorsFromQbo  worker.js:34423-34499
autoMatchVendorToQbo  worker.js:34505-34540
vendorOnboardingStatus  worker.js:34595-34613
vendorOnboardingGaps  worker.js:34618-34630
vendorCompleteOnboarding  worker.js:34638-34678
vendorPerformance  worker.js:34729-34745
vendorSuggest  worker.js:34813-34841
arInvoices  worker.js:35005-35050
aiHouseFacts  worker.js:36051-36060
vendorSetupSubmit  worker.js:36858-36868
ooPinTaken  worker.js:37174-37178
contactRoleCollision  worker.js:37228-37231
woShareBuild  worker.js:37685-37714
woSharedUnlock  worker.js:37780-37810
woSharedRead  worker.js:37813-37877
woSharedStatus  worker.js:37930-37940
woSharedBill  worker.js:38069-38105
woSharedReceipt  worker.js:38108-38119
woSharedChecklist  worker.js:38127-38136
woSharedNote  worker.js:38139-38149
followupPreview  worker.js:38600-38641
hubBootstrap  worker.js:40183-40187
hubTestWriteAllowed  worker.js:40851-41593
seedTestFixtures  worker.js:41649-41709
qbPayables  worker.js:42619-42936
qbEntities  worker.js:43357-43464
qbSetVendorInHouse  worker.js:43777-43784
vendorSetCanBillNoWO  worker.js:43788-43795
vendorSetInstantPay  worker.js:43799-43811
vendorSetCanCreateOwnWO  worker.js:43814-43821
vendorSetBillingPropertyAccess  worker.js:43825-43832
qbVendorReconcile  worker.js:44292-44467
qbLinkVendorBills  worker.js:44564-44654
qbFindOrCreateVendor  worker.js:45001-45035
qbPayBills  worker.js:45274-45405
qbNotifyVendorPaid  worker.js:45450-45469
qbSetIrBill  worker.js:45501-45544
qbSendStandaloneInvoice  worker.js:47153-47281
vendorFeeCreditAdd  worker.js:47411-47431
resolveApprovalPad  worker.js:47450-47463
qbSendInvoice  worker.js:47931-48584
proposalBook  worker.js:51955-52058
strEnsureTabs  worker.js:53490-53503
strLoad  worker.js:53584-53593
strAdminCleanerSave  worker.js:54321-54353
shiftCollect  worker.js:56430-56463
fiWoVendors  worker.js:59680-59683
fiWoPlan  worker.js:59698-59727
fiWoCreate  worker.js:59728-59790

## WO_Audit (6)
portalBackfillPlan  worker.js:3109-3142
woDuplicate  worker.js:14201-14337
woBidGroupUnlink  worker.js:14340-14370
woBidGroupCancel  worker.js:14605-14767
logWOAuditMany  worker.js:19824-19847
getWOAudit  worker.js:19859-19878

## WO_Followups (4)
fuEnsureTab  worker.js:38554-38557
fuReadAll  worker.js:38558-38561
fuWrite  worker.js:38567-38576
fuCreate  worker.js:38577-38582

## WO_Snippets (3)
_hubWorkerCore.fetch  worker.js:222-1522
listWOSnippets  worker.js:28331-28333
hubTestWriteAllowed  worker.js:40851-41593

## WO_Templates (15)
_hubWorkerCore.fetch  worker.js:222-1522
listWOTemplates  worker.js:20478-20482
schedPreflight  worker.js:27355-27420
recurEnsureCols  worker.js:27847-27852
processRecurringWorkOrders  worker.js:27886-27924
recurPostNow  worker.js:27931-27962
recurCopyTemplate  worker.js:27967-27978
recurSeedSeasonalPack  worker.js:28004-28041
recurLinkTemplate  worker.js:28045-28055
pmListEnrollments  worker.js:28166-28180
pmSavePlan  worker.js:28184-28210
pmSeasonalPack  worker.js:28213-28235
pmEnrollContext  worker.js:28237-28249
pmApplyTargets  worker.js:28287-28300
hubTestWriteAllowed  worker.js:40851-41593

## WO_Tenants (6)
listWOTenants  worker.js:10180-10185
addTenantToWO  worker.js:10187-10200
removeTenantFromWO  worker.js:10202-10207
tenantMarkMovedOut  worker.js:10216-10268
createWorkOrder  worker.js:11625-11821
woDuplicate  worker.js:14201-14337

## Watch_Council_Log (1)
councilDrainRun  worker.js:26775-26881

## Wishlist (4)
_hubWorkerCore.fetch  worker.js:222-1522
addWishlistItem  worker.js:22548-22556
setWishlistStatus  worker.js:22562-22570
selftestCallEndpoint  worker.js:33280-33321

## Work_Orders (178)
_hubWorkerCore.fetch  worker.js:222-1522
demoRegistry  worker.js:2419-2429
demoWipeSlotData  worker.js:2607-2616
demoSeedSlot  worker.js:2648-2654
demoTestSend  worker.js:2740-2781
demoTenantWriteDenied  worker.js:2912-2930
portalBackfillPlan  worker.js:3109-3142
woKeyedReadDenied  worker.js:3733-3767
ownerWriteScopeDenied  worker.js:3782-3814
woHelpersGet  worker.js:3980-4002
helperWriteVerified  worker.js:4004-4013
woHelperAdd  worker.js:4016-4050
woHelperRemove  worker.js:4053-4072
vendorWriteScopeDenied  worker.js:4078-4137
getAttachments  worker.js:4139-4166
viewInternalFile  worker.js:4177-4219
viewOwnerReceiptFile  worker.js:4247-4275
receiptSuggest  worker.js:5243-5257
receiptReconScan  worker.js:5472-5624
receiptReconConfirm  worker.js:5890-5973
receiptAttachOnly  worker.js:5994-6049
receiptReconSplit  worker.js:6100-6195
receiptReconReassign  worker.js:6589-6668
receiptReconSearch  worker.js:6888-6928
seedTestReceipt  worker.js:6939-6978
scopeList  worker.js:7176-7201
scopeToWO  worker.js:7440-7464
woPushToScope  worker.js:7491-7665
scopeReturnToWO  worker.js:7718-7881
backfillScopeWOVendor  worker.js:7957-7974
scopeProposalSend  worker.js:8421-8499
scopeProposalView  worker.js:8545-8594
scopeProposalBillMilestones  worker.js:9303-9604
scopeProposalBookFinal  worker.js:9804-9963
resolveHubHourlyRate  worker.js:10073-10085
addTenantToWO  worker.js:10187-10200
tenantMarkMovedOut  worker.js:10216-10268
triageWorkOrder  worker.js:11299-11324
woTriageSet  worker.js:11336-11353
woSetNotifyMode  worker.js:11588-11623
createWorkOrder  worker.js:11625-11821
intakeEmail  worker.js:12117-12285
intakeNotice  worker.js:12290-12421
smsIntakeList  worker.js:12640-12650
smsIntakeConfirm  worker.js:12665-12701
smsIntakeAddToWO  worker.js:12759-12773
workorderSelfServe  worker.js:12828-12870
addonStart  worker.js:12938-12980
addonSubmit  worker.js:12984-13022
addonWithdraw  worker.js:13025-13049
addonList  worker.js:13067-13106
addonOwnerNotice  worker.js:13144-13209
appendWONotes  worker.js:13211-13219
woVoid  worker.js:13249-13292
woAfterPhotoSkip  worker.js:13316-13330
woUnvoid  worker.js:13332-13344
woBulkVoid  worker.js:13378-13418
woCombine  worker.js:13516-13682
woSplit  worker.js:13757-13936
getWorkOrdersList  worker.js:13943-13951
bidFreshWOs  worker.js:14090-14090
bidGroupWriteBlock  worker.js:14106-14123
woDupAppendCopy  worker.js:14128-14199
woBidGroupGet  worker.js:14373-14392
woBidGroupCancel  worker.js:14605-14767
assignVendor  worker.js:14769-14893
setWoMaxPrice  worker.js:14967-14989
woStatusNotifyPlan  worker.js:14997-15036
updateStatus  worker.js:15048-15170
saveChecklist  worker.js:15329-15376
vendorWorkorders  worker.js:15400-15453
localizeVendorDescriptions  worker.js:15462-15494
tenantWorkorders  worker.js:15496-15537
ownerWorkorders  worker.js:15539-15558
sendVendorInvoiceConfirmationEmail  worker.js:16226-16333
invoiceV2Plan  worker.js:16750-16832
addVendorBill  worker.js:17000-17102
vendorBillsTruckStock  worker.js:17399-17416
moveVendorBillToNewWO  worker.js:17431-17553
woLocationText  worker.js:18130-18143
estimateSmsContext  worker.js:18165-18171
processEstimateReminders  worker.js:18210-18232
flagEstimate  worker.js:18647-18666
setApprovalStage  worker.js:18678-18696
backfillApprovalStage  worker.js:18703-18746
approveEstimate  worker.js:18805-18847
depositApprove  worker.js:18867-18996
depositClear  worker.js:19002-19029
depositLink  worker.js:19038-19125
backchargeAdd  worker.js:19317-19410
addEstimateVersion  worker.js:19447-19531
listNearbyWOs  worker.js:19681-19704
addWONote  worker.js:20130-20185
ownerUpdateWO  worker.js:20189-20209
adminUpdateWO  worker.js:20211-20250
appendDescription  worker.js:20252-20262
setTenantVisibility  worker.js:20264-20273
createTurnoverWOs  worker.js:20318-20376
releaseTurnoverCleaningIfReady  worker.js:20414-20425
releaseTurnoverByDate  worker.js:20429-20438
listMaterials  worker.js:20484-20491
drivePropertyFolder  worker.js:20534-20594
updateWOField  worker.js:20606-20614
adminFixStaleTenants  worker.js:21298-21358
uploadCallerGuard  worker.js:21589-21601
uploadIntentRoute  worker.js:21622-21638
uploadAttachRoute  worker.js:21729-21792
uploadAttachWO  worker.js:21796-21824
scheduleWO  worker.js:21957-22022
woEnRoute  worker.js:22040-22072
processPendingNotifications  worker.js:22106-22158
createVendorRequest  worker.js:22231-22268
processVendorNudges  worker.js:22276-22382
createVendorTaskRequest  worker.js:22413-22453
handleInboundSMS  worker.js:22686-22723
woSilentCheck  worker.js:22973-22985
schedPreflight  worker.js:27355-27420
recurEnsureCols  worker.js:27847-27852
processRecurringWorkOrders  worker.js:27886-27924
recurPostNow  worker.js:27931-27962
tenantManualUpdate  worker.js:28391-28416
buildDigest  worker.js:28569-28655
staleWos  worker.js:28662-28678
repeatUnitsResponse  worker.js:28722-28730
selftestRunGoldenChecks  worker.js:33434-33471
ownerSummaryBuild  worker.js:33959-34000
vendorPerformance  worker.js:34729-34745
vendorSuggest  worker.js:34813-34841
arInvoices  worker.js:35005-35050
arReportView  worker.js:35377-35397
sendReceiptsToQBEmail  worker.js:36291-36413
qbBatchList  worker.js:36454-36479
autoLinkReceipt  worker.js:37523-37534
woShareBuild  worker.js:37685-37714
woShareRevoke  worker.js:37767-37777
woSharedUnlock  worker.js:37780-37810
woSharedRead  worker.js:37813-37877
woSharedUploadSession  worker.js:37881-37910
woSharedChecklist  worker.js:38127-38136
followupPreview  worker.js:38600-38641
followupSend  worker.js:38646-38703
followupList  worker.js:38740-38751
fixAnswer  worker.js:38787-38823
fixUploadSession  worker.js:38826-38836
fuDigestLines  worker.js:38912-38930
ppResolveGateProperty  worker.js:38960-38970
propertyMarkDuplicate  worker.js:39133-39162
hubBootstrap  worker.js:40183-40187
woSimilarCheck  worker.js:40602-40616
isTestWO  worker.js:40787-40791
hubTestWriteAllowed  worker.js:40851-41593
updateWOFields  worker.js:41850-41856
qbRepairable  worker.js:42066-42124
qbRepairInvoice  worker.js:42127-42270
qbSyncPayments  worker.js:43047-43188
qbVendorReconcile  worker.js:44292-44467
qbLinkVendorBills  worker.js:44564-44654
vendorPaidJobs  worker.js:45411-45431
receiptCheckDuplicatesOne  worker.js:45796-45846
receiptDuplicateAuditScan  worker.js:46100-46144
scopeWorkDoneForInvoice  worker.js:46583-46596
invoiceDraftSummary  worker.js:46678-46704
qbReadyQueue  worker.js:47066-47138
woDepositMarkApplied  worker.js:47606-47621
qbProposalCloseOut  worker.js:47860-47901
qbSendInvoice  worker.js:47931-48584
deliveryEnsureWO  worker.js:49975-50005
deliveryEmailIntake  worker.js:50401-50842
deliveryRetireNonAppliance  worker.js:50867-50918
proposalBook  worker.js:51955-52058
shiftCollect  worker.js:56430-56463
shiftApply  worker.js:56609-56703
fiWoPlan  worker.js:59698-59727
fiWoCreate  worker.js:59728-59790
assetWarrantyCheck  worker.js:60148-60172
plateContext  worker.js:60522-60545
plateSweepCompleted  worker.js:60832-60841
plateBackfill  worker.js:60953-60989
