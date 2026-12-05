# Sheet tabs -> functions that touch them (97 tabs)
A tab is "touched" when its name is a string literal (or a top-level const holding one) passed to fetchTab / fetchTabs / ensureColumns / updateRow / addRow / sheetsRequest ranges, or to another call alongside a known tab name.

## AR_Reminders (1)
arRemind  worker.js:31324-31367

## AR_Report_Log (1)
arReportSend  worker.js:31545-31588

## AR_Report_OptIn (2)
arReportOptInList  worker.js:31590-31594
arReportSetOptIn  worker.js:31602-31618

## Activity_Log (1)
schedRunActivityFlush  worker.js:1692-1736

## Asset_Registry (2)
assetRows  worker.js:55209-55212
assetSave  worker.js:55246-55277

## Attachments (26)
_hubWorkerCore.fetch  worker.js:222-1473
demoWipeSlotData  worker.js:2199-2208
demoSeedSlot  worker.js:2240-2246
getAttachments  worker.js:3443-3466
viewInternalFile  worker.js:3477-3511
viewOwnerReceiptFile  worker.js:3539-3567
listAttachments  worker.js:3605-3611
handlePhotoUploadClean  worker.js:3615-3694
addReceipt  worker.js:3965-4041
voidAttachmentForReceipt  worker.js:5800-5812
scopeToWO  worker.js:6711-6735
backfillReceiptAttachments  worker.js:7259-7299
scopeProposalPhotos  worker.js:7772-7787
smsIntakeCopyPhotos  worker.js:11837-11884
addonSubmit  worker.js:12118-12156
addonList  worker.js:12201-12240
addonOwnerNotice  worker.js:12278-12343
woDuplicate  worker.js:13333-13469
invoiceV2Plan  worker.js:15616-15694
moveVendorBillToNewWO  worker.js:16281-16403
logAttachment  worker.js:19861-19878
uploadAttachWO  worker.js:20135-20163
adminShareAttachments  worker.js:20192-20292
processVendorNudges  worker.js:20615-20721
woSharedRead  worker.js:33920-33984
hubTestWriteAllowed  worker.js:36825-37550

## Config (7)
vendorWorkorders  worker.js:14339-14380
smsSigReadMode  worker.js:20973-20980
schedReadConfigRows  worker.js:24201-24205
getConfig  worker.js:36350-36357
fetchConfig  worker.js:36396-36405
qbConfigRefreshToken  worker.js:37841-37846
strAdminConfig  worker.js:49747-49767

## Deliveries (11)
_hubWorkerCore.fetch  worker.js:222-1473
ensureDeliveryTab  worker.js:44916-44923
deliveriesList  worker.js:44927-44954
deliveryAdd  worker.js:44958-44984
deliveryRelay  worker.js:44992-45023
deliveryReadTabs  worker.js:45640-45646
deliveryEnsureWO  worker.js:45655-45685
deliveryRsvpLoad  worker.js:45846-45859
deliveryRsvpPost  worker.js:45881-45938
deliveryEmailIntake  worker.js:46081-46445
shiftCollect  worker.js:51813-51846

## Estimates (27)
portalBackfillPlan  worker.js:2701-2734
woPushToScope  worker.js:6762-6936
scopeReturnToWO  worker.js:6989-7152
addonSubmit  worker.js:12118-12156
addonWithdraw  worker.js:12159-12183
addonList  worker.js:12201-12240
addonOwnerNotice  worker.js:12278-12343
woVoid  worker.js:12383-12426
woBidGroupGet  worker.js:13505-13524
maxPriceGateResponse  worker.js:14080-14094
updateStatus  worker.js:14178-14300
invoiceV2Plan  worker.js:15616-15694
retranslateEstimate  worker.js:16931-16947
listEstimates  worker.js:16949-16955
processEstimateReminders  worker.js:17059-17081
flagEstimate  worker.js:17311-17330
backfillApprovalStage  worker.js:17367-17410
unapproveEstimate  worker.js:17412-17455
approveEstimate  worker.js:17469-17511
depositApprove  worker.js:17531-17660
depositLink  worker.js:17702-17789
addEstimateVersion  worker.js:18111-18195
generateEstimateText  worker.js:18444-18469
schedPreflight  worker.js:25271-25336
hubTestWriteAllowed  worker.js:36825-37550
qbReadyQueue  worker.js:42872-42944
qbSendInvoice  worker.js:43737-44389

## FI_Brands (6)
hubTestWriteAllowed  worker.js:36825-37550
fiEnsureTabs  worker.js:53049-53064
fiResolveBrand  worker.js:53112-53120
fiList  worker.js:53142-53152
fiSave  worker.js:53248-53301
fiBrandSave  worker.js:53566-53608

## FI_Issue_Types (4)
hubTestWriteAllowed  worker.js:36825-37550
fiTypesLoad  worker.js:54155-54165
fiTypesSave  worker.js:54171-54190
fiTypesTouch  worker.js:54192-54226

## FI_Photos (14)
fiPhotoSizes  worker.js:53154-53165
fiCompare  worker.js:53203-53228
fiPhotoUpload  worker.js:53307-53365
fiPhotoUploadOriginal  worker.js:53371-53415
fiViewLoad  worker.js:53434-53446
fiReport  worker.js:53476-53510
fiPublish  worker.js:53539-53565
fiUrgentSend  worker.js:53676-53784
fiReadLabel  worker.js:54408-54432
fiBridgeContext  worker.js:54752-54773
fiOrigBridge  worker.js:54774-54863
fiFolderOrganize  worker.js:54935-54968
fiWoPlan  worker.js:55073-55102
fiWoCreate  worker.js:55103-55165

## Failure_Events (3)
failEnsureTabs  worker.js:23425-23430
reportFailure  worker.js:23432-23447
failRollupRun  worker.js:23578-23658

## Failures (7)
failEnsureTabs  worker.js:23425-23430
failRollupRun  worker.js:23578-23658
failLedgerAll  worker.js:23670-23678
failUpdate  worker.js:23694-23715
adminFailQueueReconcile  worker.js:24067-24075
failStatusForScheduler  worker.js:24086-24091
hbOpenCounts  worker.js:25119-25125

## Hub_Improvements (4)
hubImpUpdate  worker.js:29336-29339
hubImpAdd  worker.js:29340-29343
hubImpPull  worker.js:29373-29414
hubImpReconcile  worker.js:29417-29452

## Insp_Availability_Rules (3)
_hubWorkerCore.fetch  worker.js:222-1473
inspAvailabilityGet  worker.js:46997-47006
inspAvailabilityAdd  worker.js:47007-47015

## Insp_Blackouts (4)
_hubWorkerCore.fetch  worker.js:222-1473
inspAvailabilityGet  worker.js:46997-47006
inspBlackoutAdd  worker.js:47029-47071
inspAvailability  worker.js:51108-51171

## Insp_Bookings (43)
hubTestWriteAllowed  worker.js:36825-37550
inspStrGuardTick  worker.js:48444-48494
inspAvailability  worker.js:51108-51171
inspBookRequest  worker.js:51213-51302
inspReconcileKeyPickup  worker.js:51307-51350
inspBookingByManage  worker.js:51452-51456
inspBookMine  worker.js:51464-51474
inspApprovalInfo  worker.js:51492-51506
inspBookingDecide  worker.js:51539-51558
inspFinishBooking  worker.js:51560-51594
shiftCollect  worker.js:51813-51846
shiftApply  worker.js:51992-52086
shiftAppendLog  worker.js:52087-52089
shiftCommit  worker.js:52131-52225
shiftCommitFail  worker.js:52226-52233
shiftChangesForToken  worker.js:52235-52243
shiftChangeApprove  worker.js:52261-52278
shiftChangeReschedule  worker.js:52286-52305
shiftProposalsList  worker.js:52308-52319
shiftProposalCancel  worker.js:52327-52341
shiftRemindersRun  worker.js:52344-52387
shiftTestSeed  worker.js:52395-52424
inspOpenBlockReopen  worker.js:52537-52620
inspBookingsList  worker.js:52621-52626
inspBookingAdminCancel  worker.js:52630-52638
fiList  worker.js:53142-53152
fiReport  worker.js:53476-53510
fiBookings  worker.js:54563-54577
fiBookingStart  worker.js:54578-54611
fiPremierRepair  worker.js:54617-54704
insbEnsureColumns  worker.js:55496-55499
insbUnlock  worker.js:55515-55522
insbLoad  worker.js:55622-55630
insbDeliver  worker.js:55656-55746
insbComplete  worker.js:55748-55875
insbCustomerConfig  worker.js:55877-55897
insbSetWO  worker.js:55899-55911
insbBackfillWo  worker.js:55918-55957
insbCheckPaid  worker.js:55970-55992
insbMarkPaid  worker.js:55994-56012
fiBilling  worker.js:56014-56023
insbQueue  worker.js:56025-56041
insbReleaseOwner  worker.js:56045-56088

## Insp_Customers (23)
hubTestWriteAllowed  worker.js:36825-37550
inspCustomersList  worker.js:46941-46945
inspCustomerAdd  worker.js:46946-46955
inspStrGuardTick  worker.js:48444-48494
inspCustomerByToken  worker.js:51059-51063
inspFinishBooking  worker.js:51560-51594
shiftCollect  worker.js:51813-51846
shiftCommit  worker.js:52131-52225
shiftProposalsList  worker.js:52308-52319
shiftTestSeed  worker.js:52395-52424
inspOpenBlockReopen  worker.js:52537-52620
inspCustomerKeyPickup  worker.js:52641-52660
inspBookLinkEnsure  worker.js:52661-52669
fiBookings  worker.js:54563-54577
fiBookingStart  worker.js:54578-54611
fiPremierRepair  worker.js:54617-54704
insbEnsureColumns  worker.js:55496-55499
insbLoad  worker.js:55622-55630
insbComplete  worker.js:55748-55875
insbCustomerConfig  worker.js:55877-55897
fiBilling  worker.js:56014-56023
insbQueue  worker.js:56025-56041
insbCustomerUpdate  worker.js:56090-56094

## Insp_Open_Blocks (8)
_hubWorkerCore.fetch  worker.js:222-1473
hubTestWriteAllowed  worker.js:36825-37550
inspStrGuardTick  worker.js:48444-48494
inspAvailability  worker.js:51108-51171
inspBookInfo  worker.js:51179-51193
inspOpenBlocksList  worker.js:52427-52439
inspOpenBlockAdd  worker.js:52440-52478
inspOpenBlockReopen  worker.js:52537-52620

## Insp_Properties (4)
_hubWorkerCore.fetch  worker.js:222-1473
inspPropertiesList  worker.js:46958-46963
inspPropertyAdd  worker.js:46964-46974
shiftTenantTargets  worker.js:51909-51922

## Insp_Units (4)
_hubWorkerCore.fetch  worker.js:222-1473
inspUnitsList  worker.js:46978-46983
inspUnitAdd  worker.js:46984-46992
shiftTenantTargets  worker.js:51909-51922

## Instant_Fee_Credit (4)
ensureFeeCreditTab  worker.js:43184-43189
feeCreditRows  worker.js:43191-43194
feeCreditApplyOnce  worker.js:43201-43215
vendorFeeCreditAdd  worker.js:43217-43237

## Intake_Queue (16)
intakeEnsureTab  worker.js:11212-11215
intakeAppendRow  worker.js:11217-11225
intakeEmail  worker.js:11251-11419
intakeNotice  worker.js:11424-11555
intakeRetry  worker.js:11559-11566
intakeQueueList  worker.js:11569-11574
smsIntakeGuard  worker.js:11658-11673
smsIntakePark  worker.js:11676-11700
smsIntakeDraft  worker.js:11702-11743
smsIntakeList  worker.js:11774-11784
smsIntakeRowFor  worker.js:11785-11790
smsIntakeMark  worker.js:11791-11797
smsIntakeConfirm  worker.js:11799-11835
smsIntakeCopyPhotos  worker.js:11837-11884
hubTestWriteAllowed  worker.js:36825-37550
deliveryEmailIntake  worker.js:46081-46445

## Invoice_Review (38)
listBilledReceipts  worker.js:3889-3916
appendReceiptToInvoiceReview  worker.js:5117-5157
removeReceiptFromInvoiceReview  worker.js:5771-5793
findLockedVendorBillForWOs  worker.js:12864-12876
woSplit  worker.js:12891-13070
woBidGroupCancel  worker.js:13735-13897
invoiceV2Replace  worker.js:15756-15797
editVendorBillReceipts  worker.js:16151-16218
unapproveInvoiceReview  worker.js:16457-16497
qbUndoSend  worker.js:16520-16629
approveInvoiceReview  worker.js:16631-16786
approveInvoiceReviewBulk  worker.js:16804-16918
depositLink  worker.js:17702-17789
backchargeAdd  worker.js:17981-18074
backchargeApplyToQb  worker.js:18232-18300
arInvoices  worker.js:31266-31311
arReportView  worker.js:31623-31643
hubTestWriteAllowed  worker.js:36825-37550
qbRepairable  worker.js:38023-38081
qbRepairInvoice  worker.js:38084-38227
qbPayables  worker.js:38576-38886
qbSyncWriteInvoiceReview  worker.js:38961-38996
qbSyncPayments  worker.js:38997-39137
qbVendorReconcile  worker.js:40241-40416
vendorPaidJobs  worker.js:41360-41380
qbClearIrBill  worker.js:41425-41439
qbSetIrBill  worker.js:41450-41493
qbRepriceInvoice  worker.js:41517-41565
qbRelabelInvoice  worker.js:41571-41598
invoiceDraftSummary  worker.js:42527-42553
invoiceDraftSummaryUse  worker.js:42557-42579
qbReadyQueue  worker.js:42872-42944
qbSendStandaloneInvoice  worker.js:42959-43087
proposalBillingSweep  worker.js:43519-43525
qbPersistNettingDecision  worker.js:43644-43660
qbProposalCloseOut  worker.js:43666-43707
qbSendInvoice  worker.js:43737-44389
qbSendCombinedInvoice  worker.js:44400-44877

## Invoices (3)
_hubWorkerCore.fetch  worker.js:222-1473
selftestCallEndpoint  worker.js:29649-29690
hubBootstrap  worker.js:36159-36163

## Keys (12)
_hubWorkerCore.fetch  worker.js:222-1473
keysByProperty  worker.js:3095-3100
keysByUnit  worker.js:3102-3113
updateKeyWithHistory  worker.js:3213-3234
vendorWorkorders  worker.js:14339-14380
tenantWorkorders  worker.js:14423-14464
ownerWorkorders  worker.js:14466-14485
getPropertyFull  worker.js:14731-14739
selftestCallEndpoint  worker.js:29649-29690
ownerOnboardSubmit  worker.js:33375-33524
woSharedRead  worker.js:33920-33984
hubBootstrap  worker.js:36159-36163

## Keys_History (2)
_hubWorkerCore.fetch  worker.js:222-1473
updateKeyWithHistory  worker.js:3213-3234

## Master_Key_Holders (4)
_hubWorkerCore.fetch  worker.js:222-1473
vendorWorkorders  worker.js:14339-14380
fetchMasterKeyHolders  worker.js:19031-19034
setMasterKeyHolder  worker.js:19036-19044

## Master_Keys (4)
_hubWorkerCore.fetch  worker.js:222-1473
vendorWorkorders  worker.js:14339-14380
selftestCallEndpoint  worker.js:29649-29690
woSharedRead  worker.js:33920-33984

## Materials (2)
_hubWorkerCore.fetch  worker.js:222-1473
listMaterials  worker.js:19052-19059

## Message_Queue (12)
bidCancelNotifyVendor  worker.js:13663-13695
woSilentSkipRecord  worker.js:21331-21344
ensureSmsInfra  worker.js:22005-22017
smsGatedSend  worker.js:22680-22890
updateMessageQueueRow  worker.js:22945-22986
listMessageQueue  worker.js:22991-22997
releaseMessageQueue  worker.js:23006-23040
processQuietHoursQueue  worker.js:23050-23113
failInvariantsCollect  worker.js:23865-23907
schedPreflight  worker.js:25271-25336
translateMessageQueue  worker.js:26262-26288
deliveryTenantNotice  worker.js:45760-45830

## Message_Templates (6)
appendMissingTemplates  worker.js:22114-22128
ensureMessageTemplates  worker.js:22129-22138
refreshUneditedTemplates  worker.js:22144-22160
getMessageTemplate  worker.js:22164-22168
listMessageTemplates  worker.js:22170-22174
updateMessageTemplate  worker.js:22176-22185

## Notification_Queue (5)
_hubWorkerCore.fetch  worker.js:222-1473
queueNotification  worker.js:20425-20442
processPendingNotifications  worker.js:20445-20497
schedPreflight  worker.js:25271-25336
selftestCallEndpoint  worker.js:29649-29690

## Ops_AI_Bench (1)
adminAiBench  worker.js:32165-32220

## Ops_Build_Queue (17)
failInvariantsCollect  worker.js:23865-23907
failQueueRun  worker.js:23954-23976
failQueueReconcileRun  worker.js:24023-24064
opsApprove  worker.js:27856-27902
opsQueueRead  worker.js:27904-27931
opsQueueUpdate  worker.js:27938-27991
agentWrite  worker.js:28015-28064
opsQueuePrepare  worker.js:28074-28091
opsQueueStatus  worker.js:28102-28135
opsQueueStartBuild  worker.js:28159-28251
opsQueueScoutSubmit  worker.js:28370-28455
updateQueueRowOrThrow  worker.js:28676-28680
opsQueueSync  worker.js:28681-28768
opsQueueStage  worker.js:29039-29107
hubImpPull  worker.js:29373-29414
hubImpReconcile  worker.js:29417-29452
hubTestWriteAllowed  worker.js:36825-37550

## Ops_Review_Log (3)
runWeeklyReview  worker.js:27751-27792
opsQueueScoutSubmit  worker.js:28370-28455
opsReviewLogRead  worker.js:29472-29483

## Ops_Telemetry (2)
logTelemetry  worker.js:26832-26873
readTelemetryRows  worker.js:27632-27645

## Owner_Invites (7)
ooFindInvite  worker.js:33283-33289
ownerOnboardInviteCreate  worker.js:33298-33313
ownerOnboardInvites  worker.js:33316-33329
ownerOnboardInviteRevoke  worker.js:33332-33340
ownerOnboardCheckPin  worker.js:33359-33371
ownerOnboardSubmit  worker.js:33375-33524
hubTestWriteAllowed  worker.js:36825-37550

## Owner_Summaries (6)
ownerSummaryTabRows  worker.js:30195-30200
ownerSummaryAddVerified  worker.js:30202-30210
ownerSummaryBuild  worker.js:30220-30261
ownerSummarySave  worker.js:30277-30290
ownerSummarySkip  worker.js:30292-30298
ownerSummarySend  worker.js:30314-30342

## Owner_Users (9)
_hubWorkerCore.fetch  worker.js:222-1473
portalAccessList  worker.js:2673-2696
ownerByPin  worker.js:2870-2903
getOwnerUsers  worker.js:2958-2963
sendPinMessage  worker.js:14814-14884
adminOwnerToUser  worker.js:19290-19394
adminFixPins  worker.js:19716-19734
selftestRunGoldenChecks  worker.js:29797-29834
ooPinTaken  worker.js:33352-33356

## Owners (89)
_hubWorkerCore.fetch  worker.js:222-1473
demoBuildRegistry  worker.js:1959-1983
demoRegistry  worker.js:2011-2021
demoReadSlots  worker.js:2177-2185
demoEnsureSlot  worker.js:2188-2197
demoResetSlot  worker.js:2248-2264
demoAddProspect  worker.js:2374-2404
demoConvert  worker.js:2412-2449
portalAccessList  worker.js:2673-2696
tenantSessionFields  worker.js:2809-2832
tenantSessionRefresh  worker.js:2840-2868
ownerByPin  worker.js:2870-2903
adminPortalViewSession  worker.js:2917-2956
scopeProposalSend  worker.js:7692-7756
scopeSigResolveParties  worker.js:8416-8435
resolveHubHourlyRate  worker.js:9242-9254
rosterLoadPlan  worker.js:9890-9900
resolveTenantSubmitAccess  worker.js:10266-10273
setOwnerTenantWOToggle  worker.js:10275-10281
setOwnerHeldContactNote  worker.js:10298-10302
tenantWOSettingsSummary  worker.js:10308-10335
woCreateNotifyPlan  worker.js:10680-10741
createWorkOrder  worker.js:10767-10955
smsIntakeList  worker.js:11774-11784
addonOwnerNotice  worker.js:12278-12343
woCombine  worker.js:12650-12816
woSplit  worker.js:12891-13070
assignVendor  worker.js:13899-14023
woStatusNotifyPlan  worker.js:14127-14166
updateStatus  worker.js:14178-14300
tenantWorkorders  worker.js:14423-14464
sendPinMessage  worker.js:14814-14884
welcomeSend  worker.js:14925-15016
sendPropertyNotice  worker.js:15027-15091
addWONote  worker.js:18699-18754
adminUpdateWO  worker.js:18780-18818
updateOwnerBilling  worker.js:19171-19177
getOwnerBilling  worker.js:19179-19183
adminOwnerToUser  worker.js:19290-19394
adminDuplicateOwners  worker.js:19396-19441
adminMergeOwner  worker.js:19444-19508
adminFixPins  worker.js:19716-19734
scheduleWO  worker.js:20296-20361
processPendingNotifications  worker.js:20445-20497
getOwnerNotifications  worker.js:20863-20867
saveOwnerNotifications  worker.js:20869-20874
shouldNotifyOwner  worker.js:20876-20885
releaseMessageQueue  worker.js:23006-23040
processQuietHoursQueue  worker.js:23050-23113
tenantManualUpdate  worker.js:26307-26332
selftestCallEndpoint  worker.js:29649-29690
selftestRunGoldenChecks  worker.js:29797-29834
ownerSummaryBuild  worker.js:30220-30261
ownerSummaryList  worker.js:30263-30269
arInvoices  worker.js:31266-31311
arQboOwnerMap  worker.js:31429-31434
arReportLinkToken  worker.js:31509-31515
arReportLinkAuth  worker.js:31517-31525
arReportRevoke  worker.js:31529-31539
arReportSetOptIn  worker.js:31602-31618
ooPinTaken  worker.js:33352-33356
ownerOnboardSubmit  worker.js:33375-33524
ownerPinSuggest  worker.js:33561-33580
ownerPinSet  worker.js:33581-33607
followupPreview  worker.js:34650-34691
followupSend  worker.js:34696-34753
followupSweep  worker.js:34908-34956
propertyDetail  worker.js:35023-35054
propertyInfoSave  worker.js:35099-35119
ownerToggleApplyHandler  worker.js:35142-35179
hubBootstrap  worker.js:36159-36163
hubTestWriteAllowed  worker.js:36825-37550
seedTestFixtures  worker.js:37606-37666
qbEntities  worker.js:39306-39413
qbUnitAudit  worker.js:39795-39852
qbCreateSubCustomer  worker.js:40605-40679
qbFindOrCreateCustomer  worker.js:40870-40912
addOwnerWithQBSync  worker.js:40932-40947
receiptDuplicateAuditScan  worker.js:42049-42093
qbSendStandaloneInvoice  worker.js:42959-43087
qbSendInvoice  worker.js:43737-44389
deliveryTenantNotice  worker.js:45760-45830
proposalBook  worker.js:47483-47586
shiftNotifyTenants  worker.js:52113-52129
fiDirectory  worker.js:54453-54466
fiPropertyCreate  worker.js:54468-54523
fiBookings  worker.js:54563-54577
fiBookingStart  worker.js:54578-54611
fiPremierRepair  worker.js:54617-54704

## PIN_Lockout (3)
checkPinLockout  worker.js:1874-1889
recordPinFailure  worker.js:1891-1914
clearPinLockout  worker.js:1916-1931

## PM_Enrollments (7)
pmEnsureTabs  worker.js:26057-26065
pmListEnrollments  worker.js:26082-26096
pmEnrollContext  worker.js:26153-26165
pmEnroll  worker.js:26178-26200
pmHalfState  worker.js:26217-26222
pmSetStatus  worker.js:26225-26245
hubTestWriteAllowed  worker.js:36825-37550

## PM_Plans (6)
pmEnsureTabs  worker.js:26057-26065
pmListPlans  worker.js:26077-26080
pmListEnrollments  worker.js:26082-26096
pmSavePlan  worker.js:26100-26126
pmEnrollContext  worker.js:26153-26165
hubTestWriteAllowed  worker.js:36825-37550

## Pay_Auth_Log (2)
payAuthLog  worker.js:41211-41218
qbPayBills  worker.js:41223-41354

## Payment_Milestones (21)
scopeReturnToWO  worker.js:6989-7152
scopeProposalView  worker.js:7802-7845
paymentMilestonesTab  worker.js:8025-8025
scopeProposalSign  worker.js:8033-8167
scopeProposalSignedList  worker.js:8221-8280
setMilestonePendingInfo  worker.js:8456-8480
setMilestoneCustomerAmount  worker.js:8487-8541
scopeProposalBillMilestones  worker.js:8543-8773
scopeDepositInvoiceId  worker.js:17120-17129
processDepositPaidSweep  worker.js:17250-17309
depositLink  worker.js:17702-17789
arInvoices  worker.js:31266-31311
hubTestWriteAllowed  worker.js:36825-37550
qbScopeRepairPlans  worker.js:38277-38322
qbPayables  worker.js:38576-38886
qbLinkVendorBills  worker.js:40513-40603
vendorPaidJobs  worker.js:41360-41380
proposalBillingSweep  worker.js:43519-43525
qbResolveProposalNetting  worker.js:43566-43640
qbProposalCloseOut  worker.js:43666-43707
qbProposalRevert  worker.js:43710-43735

## Properties (142)
_hubWorkerCore.fetch  worker.js:222-1473
getEntitiesFeed  worker.js:1833-1848
demoRegistry  worker.js:2011-2021
demoReadSlots  worker.js:2177-2185
demoEnsureSlot  worker.js:2188-2197
demoTestSend  worker.js:2332-2373
demoTenantWriteDenied  worker.js:2504-2522
tenantSessionFields  worker.js:2809-2832
tenantSessionRefresh  worker.js:2840-2868
woKeyedReadDenied  worker.js:3323-3330
ownerWriteScopeDenied  worker.js:3345-3377
getAttachments  worker.js:3443-3466
viewInternalFile  worker.js:3477-3511
viewOwnerReceiptFile  worker.js:3539-3567
receiptSuggest  worker.js:4525-4539
receiptReconScan  worker.js:4754-4906
receiptReconRuleSave  worker.js:6044-6084
receiptReconSearch  worker.js:6165-6205
seedTestReceipt  worker.js:6216-6255
scopeAddr  worker.js:6486-6505
scopeProposalSend  worker.js:7692-7756
scopeProposalSignedList  worker.js:8221-8280
scopeSigResolveParties  worker.js:8416-8435
resolveHubHourlyRate  worker.js:9242-9254
ownerApprovals  worker.js:9783-9799
ownerApprovalRespond  worker.js:9809-9869
ownerRosterList  worker.js:9872-9888
rosterLoadPlan  worker.js:9890-9900
resolveTenantSubmitAccess  worker.js:10266-10273
setPropertyTenantWOToggle  worker.js:10283-10289
tenantWOSettingsSummary  worker.js:10308-10335
intakeAfterCreate  worker.js:10590-10622
woCreateNotifyPlan  worker.js:10680-10741
createWorkOrder  worker.js:10767-10955
intakeAnalyze  worker.js:11175-11204
intakeNotice  worker.js:11424-11555
smsIntakeDraft  worker.js:11702-11743
smsIntakeList  worker.js:11774-11784
smsIntakeCopyPhotos  worker.js:11837-11884
smsIntakeLink  worker.js:11927-11938
workorderSelfServe  worker.js:11962-12004
addonOwnerNotice  worker.js:12278-12343
woCombine  worker.js:12650-12816
woSplit  worker.js:12891-13070
woBidGroupCancel  worker.js:13735-13897
assignVendor  worker.js:13899-14023
woStatusNotifyPlan  worker.js:14127-14166
updateStatus  worker.js:14178-14300
vendorWorkorders  worker.js:14339-14380
tenantWorkorders  worker.js:14423-14464
ownerWorkorders  worker.js:14466-14485
getPropertyFull  worker.js:14731-14739
getBuildingInfo  worker.js:14741-14748
saveBuildingInfo  worker.js:14750-14755
ownerProperties  worker.js:14757-14765
sendPinMessage  worker.js:14814-14884
welcomeSend  worker.js:14925-15016
sendPropertyNotice  worker.js:15027-15091
sendVendorInvoiceConfirmationEmail  worker.js:15152-15259
addVendorBillStandalone  worker.js:15972-16031
vendorRequestPropertyAccess  worker.js:16039-16068
vendorBillsTruckStock  worker.js:16249-16266
woLocationText  worker.js:16980-16993
estimateSmsContext  worker.js:17015-17021
processEstimateReminders  worker.js:17059-17081
depositApprove  worker.js:17531-17660
listNearbyWOs  worker.js:18345-18368
clusterSuggestions  worker.js:18378-18388
importKeyRegistry  worker.js:18407-18440
addWONote  worker.js:18699-18754
ownerUpdateWO  worker.js:18758-18778
adminUpdateWO  worker.js:18780-18818
appendDescription  worker.js:18820-18830
bulkAssignMasterKey  worker.js:19010-19019
listMaterials  worker.js:19052-19059
drivePropertyFolder  worker.js:19102-19144
adminDuplicateProperties  worker.js:19510-19559
adminMergeProperty  worker.js:19564-19640
scheduleWO  worker.js:20296-20361
woEnRoute  worker.js:20379-20411
processPendingNotifications  worker.js:20445-20497
createVendorRequest  worker.js:20570-20607
processVendorNudges  worker.js:20615-20721
createVendorTaskRequest  worker.js:20752-20792
shouldNotifyOwner  worker.js:20876-20885
releaseMessageQueue  worker.js:23006-23040
processQuietHoursQueue  worker.js:23050-23113
tenantManualUpdate  worker.js:26307-26332
buildDigest  worker.js:26485-26571
selftestCallEndpoint  worker.js:29649-29690
ownerSummaryBuild  worker.js:30220-30261
arInvoices  worker.js:31266-31311
aiHouseFacts  worker.js:32281-32290
sendReceiptsToQBEmail  worker.js:32521-32643
qbBatchList  worker.js:32684-32709
ownerOnboardSubmit  worker.js:33375-33524
autoLinkReceipt  worker.js:33630-33641
woShareBuild  worker.js:33792-33821
woSharedRead  worker.js:33920-33984
woSharedUploadSession  worker.js:33988-34017
followupPreview  worker.js:34650-34691
followupSend  worker.js:34696-34753
fixPage  worker.js:34817-34835
fixUploadSession  worker.js:34876-34886
followupSweep  worker.js:34908-34956
ppResolveGateProperty  worker.js:35010-35020
propertyDetail  worker.js:35023-35054
propertyToggleSet  worker.js:35075-35096
propertyInfoSave  worker.js:35099-35119
ownerToggleApplyHandler  worker.js:35142-35179
propertyMarkDuplicate  worker.js:35183-35212
propertyMergeHandler  worker.js:35285-35333
hubBootstrap  worker.js:36159-36163
findSimilarProperties  worker.js:36650-36658
propertyAddWithDupeCheck  worker.js:36677-36688
isTestWO  worker.js:36761-36765
intakeNoticeTestGuard  worker.js:36812-36820
hubTestWriteAllowed  worker.js:36825-37550
seedTestFixtures  worker.js:37606-37666
propertyUpdate  worker.js:37675-37684
qbEntities  worker.js:39306-39413
qbUnitAudit  worker.js:39795-39852
qbReparentUnit  worker.js:39854-39911
qbVendorReconcile  worker.js:40241-40416
qbLinkVendorBills  worker.js:40513-40603
qbCreateSubCustomer  worker.js:40605-40679
vendorPaidJobs  worker.js:41360-41380
receiptDuplicateAuditScan  worker.js:42049-42093
qbSendStandaloneInvoice  worker.js:42959-43087
qbSendInvoice  worker.js:43737-44389
deliveriesList  worker.js:44927-44954
deliveryReadTabs  worker.js:45640-45646
deliveryRsvpPost  worker.js:45881-45938
proposalBook  worker.js:47483-47586
shiftCollect  worker.js:51813-51846
shiftNotifyTenants  worker.js:52113-52129
fiDirectory  worker.js:54453-54466
fiPropertyCreate  worker.js:54468-54523
fiBookings  worker.js:54563-54577
fiBookingStart  worker.js:54578-54611
fiPremierRepair  worker.js:54617-54704
assetSave  worker.js:55246-55277

## Proposal_Send_Log (1)
scopeProposalSend  worker.js:7692-7756

## Proposal_Signatures (5)
ensureProposalTab  worker.js:47423-47430
proposalSign  worker.js:47435-47458
proposalList  worker.js:47461-47478
proposalBook  worker.js:47483-47586
proposalUnbook  worker.js:47592-47611

## Push_Keys (1)
pushVapidKeys  worker.js:22534-22554

## Push_Subscriptions (4)
pushEnsureTabs  worker.js:22563-22563
pushMyRows  worker.js:22567-22570
pushNotify  worker.js:22590-22610
pushRoute  worker.js:22612-22661

## QB_Invoice_Line_Cache (2)
ensureReceiptDuplicateAuditTabs  worker.js:41892-41903
receiptDuplicateAuditScan  worker.js:42049-42093

## Receipt_Duplicate_Audit (4)
ensureReceiptDuplicateAuditTabs  worker.js:41892-41903
receiptDuplicateAuditScan  worker.js:42049-42093
receiptDuplicateAuditFlags  worker.js:42107-42130
receiptDuplicateAuditMark  worker.js:42136-42145

## Receipt_Recon_Queue (28)
receiptReconScan  worker.js:4754-4906
receiptReconImportStatement  worker.js:4926-5066
listReceiptReconQueue  worker.js:5069-5104
receiptReconConfirm  worker.js:5172-5255
receiptAttachOnly  worker.js:5276-5331
receiptReconSplit  worker.js:5382-5477
receiptReconSkipBeforeCutoff  worker.js:5501-5510
receiptReconUnskip  worker.js:5514-5525
receiptReconSkip  worker.js:5528-5532
receiptReconConfirmDuplicate  worker.js:5541-5557
receiptReconRefundCandidates  worker.js:5629-5640
receiptReconRefundReverse  worker.js:5663-5721
voidConfirmedReceiptForQueueRow  worker.js:5843-5864
receiptReconReassign  worker.js:5871-5945
receiptReconMarkRefund  worker.js:5952-5962
receiptReconMarkCustomerCard  worker.js:5968-5986
receiptReconMarkRefundConfirmed  worker.js:6110-6126
receiptReconUndo  worker.js:6140-6157
seedTestReceipt  worker.js:6216-6255
purgeConfirmedDuplicateReceipts  worker.js:6276-6286
backfillItemsSummary  worker.js:32375-32394
receiptsImageCheck  worker.js:32405-32432
sendReceiptsToQBEmail  worker.js:32521-32643
qbBatchList  worker.js:32684-32709
hubTestWriteAllowed  worker.js:36825-37550
receiptCheckDuplicatesOne  worker.js:41745-41795
receiptReconCheckDuplicates  worker.js:41800-41812
receiptReconCheckDuplicatesBulk  worker.js:41820-41842

## Receipt_Rules (4)
receiptLoadRules  worker.js:4517-4521
receiptReconScan  worker.js:4754-4906
receiptReconRuleSave  worker.js:6044-6084
receiptReconRuleDeactivate  worker.js:6090-6097

## Receipts (38)
_hubWorkerCore.fetch  worker.js:222-1473
portalBackfillPlan  worker.js:2701-2734
listBilledReceipts  worker.js:3889-3916
listReceipts  worker.js:3918-3934
nonBillingReceiptIdsAmong  worker.js:3959-3964
addReceipt  worker.js:3965-4041
receiptSuggest  worker.js:4525-4539
receiptReconScan  worker.js:4754-4906
receiptReconImportStatement  worker.js:4926-5066
listReceiptReconQueue  worker.js:5069-5104
receiptReconSplit  worker.js:5382-5477
receiptReconRefundCandidates  worker.js:5629-5640
receiptReconRefundReverse  worker.js:5663-5721
findReceiptForQueueRow  worker.js:5745-5758
voidSplitReceiptsForQueueRow  worker.js:5822-5842
voidConfirmedReceiptForQueueRow  worker.js:5843-5864
receiptReconReassign  worker.js:5871-5945
receiptReconSearch  worker.js:6165-6205
backfillReceiptAttachments  worker.js:7259-7299
scopeProposalSignedList  worker.js:8221-8280
invoiceV2Plan  worker.js:15616-15694
approveInvoiceReviewBulk  worker.js:16804-16918
adminEnsureReceiptsPaymentSource  worker.js:20176-20190
receiptsImageCheck  worker.js:32405-32432
qbBatchWrite  worker.js:32485-32489
qbBatchFresh  worker.js:32494-32498
sendReceiptsToQBEmail  worker.js:32521-32643
qbBatchList  worker.js:32684-32709
qbBatchAction  worker.js:32712-32733
qbBatchDeleteDone  worker.js:32735-32744
vendorBillReconcileReceipts  worker.js:32998-33031
hubTestWriteAllowed  worker.js:36825-37550
qbApprovedReceipts  worker.js:38005-38012
receiptCheckDuplicatesOne  worker.js:41745-41795
receiptDuplicateAuditScan  worker.js:42049-42093
receiptDuplicateAuditFlags  worker.js:42107-42130
qbSendInvoice  worker.js:43737-44389
qbSendCombinedInvoice  worker.js:44400-44877

## Receipts_Queue (4)
receiptIntake  worker.js:33644-33668
receiptScan  worker.js:33672-33721
listReceiptQueue  worker.js:33723-33727
approveReceiptQueue  worker.js:33730-33753

## Returns (2)
_hubWorkerCore.fetch  worker.js:222-1473
selftestCallEndpoint  worker.js:29649-29690

## Roster_Imports (1)
ownerRosterApply  worker.js:9912-10020

## SMS_Logs (5)
_hubWorkerCore.fetch  worker.js:222-1473
portalBackfillPlan  worker.js:2701-2734
smsLogHeaders  worker.js:21243-21253
smsLogAppend  worker.js:21256-21264
selftestCallEndpoint  worker.js:29649-29690

## STR_Alerts (9)
strClearHold  worker.js:48623-48626
strLoad  worker.js:48973-48982
strRaiseAlert  worker.js:49048-49063
strDeliverAlerts  worker.js:49065-49083
strEvalAlerts  worker.js:49085-49113
strCalAccessResolve  worker.js:49374-49378
strAdminCalendarCheck  worker.js:49800-49809
strAdminAlertAck  worker.js:49855-49861
strPendingAlerts  worker.js:50629-50644

## STR_Availability (3)
strLoad  worker.js:48973-48982
strSetMark  worker.js:49334-49340
strMarkBatch  worker.js:49991-50010

## STR_Changes (4)
strLoad  worker.js:48973-48982
strChangeApply  worker.js:50449-50479
strChangeContinue  worker.js:50480-50513
strStageFinish  worker.js:50514-50546

## STR_Cleaner_Pool (2)
strLoad  worker.js:48973-48982
strAdminCleanerSave  worker.js:49705-49737

## STR_Cleaners (4)
hubTestWriteAllowed  worker.js:36825-37550
strLoad  worker.js:48973-48982
strAdminCleanerSave  worker.js:49705-49737
strAdminNewLink  worker.js:49738-49745

## STR_Log (4)
strLog  worker.js:48923-48927
strAdminState  worker.js:49686-49702
strStageAudit  worker.js:50299-50304
strStageFinish  worker.js:50514-50546

## STR_Offers (7)
strLoad  worker.js:48973-48982
strSetOffer  worker.js:49146-49146
strAdvanceTask  worker.js:49150-49221
strCancelAssignment  worker.js:49322-49333
strStageSheets  worker.js:50237-50282
strPendingConvert  worker.js:50652-50698
strPendingRelease  worker.js:50829-50841

## STR_Outbox (3)
strLoad  worker.js:48973-48982
strStageQueue  worker.js:50359-50385
strOutboxDrain  worker.js:50550-50572

## STR_Turnovers (10)
hubTestWriteAllowed  worker.js:36825-37550
strAdminMoveDate  worker.js:48677-48709
strLoad  worker.js:48973-48982
strSetTurnover  worker.js:49147-49147
strAssign  worker.js:49270-49284
strTick  worker.js:49413-49512
strStageSheets  worker.js:50237-50282
strPendingRespond  worker.js:50858-50898
strAdminPendingCreate  worker.js:50936-50957
strAdminPendingConvert  worker.js:51006-51028

## Scope_Signatures (28)
scopeReturnToWO  worker.js:6989-7152
scopeProposalView  worker.js:7802-7845
scopeSigTab  worker.js:7855-7855
scopeProposalSign  worker.js:8033-8167
scopeProposalSignedList  worker.js:8221-8280
scopeCoveringSignatureForWO  worker.js:8317-8324
setMilestoneCustomerAmount  worker.js:8487-8541
scopeProposalBillMilestones  worker.js:8543-8773
scopeProposalBook  worker.js:8775-8910
scopeProposalUnbook  worker.js:8922-8954
scopeProposalBookFinal  worker.js:8973-9132
scopeProposalAdjustBill  worker.js:9152-9199
scopeProposalUnbookFinal  worker.js:9208-9233
ownerApprovals  worker.js:9783-9799
ownerApprovalRespond  worker.js:9809-9869
approveInvoiceReviewBulk  worker.js:16804-16918
scopeDepositInvoiceId  worker.js:17120-17129
processDepositPaidSweep  worker.js:17250-17309
depositLink  worker.js:17702-17789
arInvoices  worker.js:31266-31311
hubTestWriteAllowed  worker.js:36825-37550
qbScopeRepairPlans  worker.js:38277-38322
qbPayables  worker.js:38576-38886
qbSyncPayments  worker.js:38997-39137
proposalBillingSweep  worker.js:43519-43525
qbResolveProposalNetting  worker.js:43566-43640
qbProposalCloseOut  worker.js:43666-43707
qbProposalRevert  worker.js:43710-43735

## Scopes (49)
scopesTab  worker.js:6307-6307
scopeFind  worker.js:6365-6365
scopeCreate  worker.js:6422-6433
scopeList  worker.js:6453-6478
scopeIngest  worker.js:6531-6550
scopeGenerate  worker.js:6553-6566
scopeCommand  worker.js:6569-6596
scopeUpdate  worker.js:6634-6671
scopeSplit  worker.js:6674-6696
scopeApprove  worker.js:6699-6706
scopeToWO  worker.js:6711-6735
woPushToScope  worker.js:6762-6936
scopeReturnToWO  worker.js:6989-7152
scopeEstimate  worker.js:7156-7198
backfillScopeWOVendor  worker.js:7228-7245
scopeProposal  worker.js:7421-7525
scopeProposalLinkToken  worker.js:7535-7541
scopeProposalLinkRevoke  worker.js:7562-7568
proposalRecordHit  worker.js:7604-7619
proposalStampSms  worker.js:7633-7642
scopeProposalSend  worker.js:7692-7756
scopeSetPaymentSchedule  worker.js:8012-8022
scopeProposalSign  worker.js:8033-8167
scopeProposalSignedList  worker.js:8221-8280
scopeCoveringSignatureForWO  worker.js:8317-8324
scopeProposalBillMilestones  worker.js:8543-8773
scopeProposalBook  worker.js:8775-8910
scopeProposalUnbook  worker.js:8922-8954
scopeProposalBookFinal  worker.js:8973-9132
scopeProposalUnbookFinal  worker.js:9208-9233
ownerApprovals  worker.js:9783-9799
ownerApprovalRespond  worker.js:9809-9869
approveInvoiceReviewBulk  worker.js:16804-16918
scopeDepositPaidTransition  worker.js:17145-17185
processDepositPaidSweep  worker.js:17250-17309
setApprovalStage  worker.js:17342-17360
backfillApprovalStage  worker.js:17367-17410
processQuietHoursQueue  worker.js:23050-23113
schedPreflight  worker.js:25271-25336
arInvoices  worker.js:31266-31311
hubTestWriteAllowed  worker.js:36825-37550
qbScopeRepairPlans  worker.js:38277-38322
qbPayables  worker.js:38576-38886
qbLinkVendorBills  worker.js:40513-40603
vendorPaidJobs  worker.js:41360-41380
proposalBillingSweep  worker.js:43519-43525
qbResolveProposalNetting  worker.js:43566-43640
qbProposalCloseOut  worker.js:43666-43707
qbProposalRevert  worker.js:43710-43735

## Selftest_Results (3)
buildDigest  worker.js:26485-26571
selftestRecordResult  worker.js:29869-29878
maybeRunDailySelftest  worker.js:30034-30046

## Tenants (79)
_hubWorkerCore.fetch  worker.js:222-1473
demoBuildRegistry  worker.js:1959-1983
demoRegistry  worker.js:2011-2021
demoReadSlots  worker.js:2177-2185
demoEnsureSlot  worker.js:2188-2197
demoResetSlot  worker.js:2248-2264
demoAddProspect  worker.js:2374-2404
portalAccessList  worker.js:2673-2696
portalBackfillPlan  worker.js:2701-2734
tenantByPin  worker.js:2785-2807
tenantSessionRefresh  worker.js:2840-2868
adminPortalViewSession  worker.js:2917-2956
woKeyedReadDenied  worker.js:3323-3330
ownerWriteScopeDenied  worker.js:3345-3377
getAttachments  worker.js:3443-3466
viewInternalFile  worker.js:3477-3511
addTenantToWO  worker.js:9353-9366
tenantMarkMovedOut  worker.js:9382-9434
rosterWriteTenant  worker.js:9709-9718
ownerRosterList  worker.js:9872-9888
rosterLoadPlan  worker.js:9890-9900
ownerRosterApply  worker.js:9912-10020
rosterFlipDueMoveOuts  worker.js:10025-10046
tenantAddGuarded  worker.js:10069-10081
tenantUpdateGuarded  worker.js:10139-10149
tenantInsuranceUpdate  worker.js:10151-10170
tenantInsuranceCert  worker.js:10172-10213
tenantInsuranceCertView  worker.js:10215-10233
intakeDeflected  worker.js:10662-10672
woCreateNotifyPlan  worker.js:10680-10741
createWorkOrder  worker.js:10767-10955
intakeAnalyze  worker.js:11175-11204
smsIntakeList  worker.js:11774-11784
smsIntakeAddToWO  worker.js:11893-11907
smsIntakeLink  worker.js:11927-11938
woCombine  worker.js:12650-12816
woSplit  worker.js:12891-13070
assignVendor  worker.js:13899-14023
woStatusNotifyPlan  worker.js:14127-14166
updateStatus  worker.js:14178-14300
vendorWorkorders  worker.js:14339-14380
tenantWorkorders  worker.js:14423-14464
ownerWorkorders  worker.js:14466-14485
getPropertyFull  worker.js:14731-14739
sendPinMessage  worker.js:14814-14884
welcomeSend  worker.js:14925-15016
sendPropertyNotice  worker.js:15027-15091
listNearbyWOs  worker.js:18345-18368
scheduleMoveOutWithTurnover  worker.js:18957-18979
adminFixStaleTenants  worker.js:19642-19702
adminFixPins  worker.js:19716-19734
scheduleWO  worker.js:20296-20361
woEnRoute  worker.js:20379-20411
processPendingNotifications  worker.js:20445-20497
handleInboundSMS  worker.js:21025-21062
releaseMessageQueue  worker.js:23006-23040
processQuietHoursQueue  worker.js:23050-23113
tenantManualUpdate  worker.js:26307-26332
buildDigest  worker.js:26485-26571
selftestCallEndpoint  worker.js:29649-29690
selftestRunGoldenChecks  worker.js:29797-29834
ooPinTaken  worker.js:33352-33356
ownerOnboardSubmit  worker.js:33375-33524
woSharedRead  worker.js:33920-33984
followupPreview  worker.js:34650-34691
followupSend  worker.js:34696-34753
fixPage  worker.js:34817-34835
followupSweep  worker.js:34908-34956
propertyDetail  worker.js:35023-35054
propertyMarkDuplicate  worker.js:35183-35212
hubBootstrap  worker.js:36159-36163
woSimilarCheck  worker.js:36578-36592
hubTestWriteAllowed  worker.js:36825-37550
seedTestFixtures  worker.js:37606-37666
deliveriesList  worker.js:44927-44954
deliveryRelay  worker.js:44992-45023
deliveryReadTabs  worker.js:45640-45646
deliveryRsvpGet  worker.js:45865-45880
shiftTenantTargets  worker.js:51909-51922

## Time_Entries (20)
_hubWorkerCore.fetch  worker.js:222-1473
portalBackfillPlan  worker.js:2701-2734
linkTimeEntriesToBill  worker.js:3831-3848
listTimeEntries  worker.js:3850-3883
addTimeEntry  worker.js:9256-9303
useTimeEntryNotes  worker.js:9311-9344
woSplit  worker.js:12891-13070
woBidGroupCancel  worker.js:13735-13897
invoiceV2Plan  worker.js:15616-15694
invoiceV2VerifyLinks  worker.js:15696-15701
invoiceV2Unlink  worker.js:15702-15707
invoiceV2Replace  worker.js:15756-15797
backchargeAdd  worker.js:17981-18074
backchargeVoid  worker.js:18077-18109
vendorPerformance  worker.js:30990-31006
vendorSuggest  worker.js:31074-31102
qbRepairable  worker.js:38023-38081
qbRepairInvoice  worker.js:38084-38227
invoiceDraftSummary  worker.js:42527-42553
qbSendInvoice  worker.js:43737-44389

## Trash_Properties (8)
_hubWorkerCore.fetch  worker.js:222-1473
ensureTrashTabs  worker.js:46540-46553
trashListProperties  worker.js:46586-46598
trashAddProperty  worker.js:46600-46613
trashLogVisit  worker.js:46639-46685
trashWeek  worker.js:46688-46714
trashUnbilled  worker.js:46720-46749
trashInvoice  worker.js:46753-46888

## Trash_Skips (5)
ensureTrashTabs  worker.js:46540-46553
trashMarkSkipped  worker.js:46563-46574
trashUnmarkSkipped  worker.js:46577-46584
trashWeek  worker.js:46688-46714
trashUnbilled  worker.js:46720-46749

## Trash_Visits (7)
uploadAppendTrashPhotos  worker.js:19981-20010
uploadAttachRoute  worker.js:20068-20131
ensureTrashTabs  worker.js:46540-46553
trashLogVisit  worker.js:46639-46685
trashWeek  worker.js:46688-46714
trashUnbilled  worker.js:46720-46749
trashInvoice  worker.js:46753-46888

## Troubleshooting_Cache (4)
_hubWorkerCore.fetch  worker.js:222-1473
saveCacheEntry  worker.js:14767-14776
flagCacheEntry  worker.js:14777-14777
refreshCacheEntry  worker.js:14778-14778

## Twilio_Balance_Log (1)
twilioBalanceSnapshotPass  worker.js:25193-25218

## Units (86)
_hubWorkerCore.fetch  worker.js:222-1473
demoReadSlots  worker.js:2177-2185
demoEnsureSlot  worker.js:2188-2197
demoTestSend  worker.js:2332-2373
demoTenantWriteDenied  worker.js:2504-2522
tenantSessionFields  worker.js:2809-2832
tenantSessionRefresh  worker.js:2840-2868
ownerWriteScopeDenied  worker.js:3345-3377
receiptAccuracyCtx  worker.js:4502-4514
scopeAddr  worker.js:6486-6505
scopeSigResolveParties  worker.js:8416-8435
tenantMarkMovedOut  worker.js:9382-9434
ownerApprovals  worker.js:9783-9799
ownerApprovalRespond  worker.js:9809-9869
ownerRosterList  worker.js:9872-9888
rosterLoadPlan  worker.js:9890-9900
ownerRosterApply  worker.js:9912-10020
tenantWOSettingsSummary  worker.js:10308-10335
intakeAfterCreate  worker.js:10590-10622
woCreateNotifyPlan  worker.js:10680-10741
createWorkOrder  worker.js:10767-10955
intakeAnalyze  worker.js:11175-11204
intakeNotice  worker.js:11424-11555
smsIntakeDraft  worker.js:11702-11743
smsIntakeLink  worker.js:11927-11938
addonOwnerNotice  worker.js:12278-12343
woCombine  worker.js:12650-12816
woSplit  worker.js:12891-13070
woBidGroupCancel  worker.js:13735-13897
assignVendor  worker.js:13899-14023
woStatusNotifyPlan  worker.js:14127-14166
updateStatus  worker.js:14178-14300
vendorWorkorders  worker.js:14339-14380
tenantWorkorders  worker.js:14423-14464
ownerWorkorders  worker.js:14466-14485
getPropertyFull  worker.js:14731-14739
getBuildingInfo  worker.js:14741-14748
saveBuildingInfo  worker.js:14750-14755
ownerProperties  worker.js:14757-14765
sendPinMessage  worker.js:14814-14884
welcomeSend  worker.js:14925-15016
sendPropertyNotice  worker.js:15027-15091
woLocationText  worker.js:16980-16993
processEstimateReminders  worker.js:17059-17081
depositApprove  worker.js:17531-17660
importKeyRegistry  worker.js:18407-18440
adminUpdateWO  worker.js:18780-18818
createTurnoverWOs  worker.js:18886-18944
adminMergeProperty  worker.js:19564-19640
adminFixStaleTenants  worker.js:19642-19702
scheduleWO  worker.js:20296-20361
woEnRoute  worker.js:20379-20411
createVendorRequest  worker.js:20570-20607
processVendorNudges  worker.js:20615-20721
createVendorTaskRequest  worker.js:20752-20792
tenantManualUpdate  worker.js:26307-26332
selftestCallEndpoint  worker.js:29649-29690
aiHouseFacts  worker.js:32281-32290
ownerOnboardSubmit  worker.js:33375-33524
woShareBuild  worker.js:33792-33821
woSharedRead  worker.js:33920-33984
followupPreview  worker.js:34650-34691
followupSend  worker.js:34696-34753
fixPage  worker.js:34817-34835
followupSweep  worker.js:34908-34956
propertyDetail  worker.js:35023-35054
propertyUnitSave  worker.js:35122-35138
propertyMarkDuplicate  worker.js:35183-35212
hubBootstrap  worker.js:36159-36163
findSimilarUnits  worker.js:36668-36675
unitAddWithDupeCheck  worker.js:36690-36701
hubTestWriteAllowed  worker.js:36825-37550
seedTestFixtures  worker.js:37606-37666
qbEntities  worker.js:39306-39413
qbUnitAudit  worker.js:39795-39852
qbReparentUnit  worker.js:39854-39911
qbVendorReconcile  worker.js:40241-40416
qbCreateSubCustomer  worker.js:40605-40679
vendorPaidJobs  worker.js:41360-41380
receiptDuplicateAuditScan  worker.js:42049-42093
qbSendInvoice  worker.js:43737-44389
deliveriesList  worker.js:44927-44954
deliveryReadTabs  worker.js:45640-45646
fiDirectory  worker.js:54453-54466
fiPropertyCreate  worker.js:54468-54523
assetSave  worker.js:55246-55277

## Upload_Intents (7)
ensureUploadTabs  worker.js:19896-19904
uploadIntentCreate  worker.js:19949-19958
uploadIntentRoute  worker.js:19961-19977
uploadWriteDraftMarker  worker.js:20014-20025
uploadBindDraft  worker.js:20030-20052
uploadRaceRebind  worker.js:20055-20065
uploadAttachRoute  worker.js:20068-20131

## Vendor_Access_Requests (3)
vendorRequestPropertyAccess  worker.js:16039-16068
listVendorAccessRequests  worker.js:16073-16082
vendorAccessRequestApprove  worker.js:16089-16124

## Vendor_Backcharges (9)
backchargeTab  worker.js:17820-17825
backchargeRowsFor  worker.js:17873-17882
backchargeWriteVerified  worker.js:17901-17923
backchargeMarkApplied  worker.js:17940-17966
backchargeList  worker.js:17970-17978
backchargeAdd  worker.js:17981-18074
backchargeVoid  worker.js:18077-18109
backchargeResolve  worker.js:18199-18226
backchargeApplyToQb  worker.js:18232-18300

## Vendor_Bills (41)
_hubWorkerCore.fetch  worker.js:222-1473
listTimeEntries  worker.js:3850-3883
listBilledReceipts  worker.js:3889-3916
woBulkVoid  worker.js:12512-12552
findLockedVendorBillForWOs  worker.js:12864-12876
woSplit  worker.js:12891-13070
woBidGroupCancel  worker.js:13735-13897
invoiceV2Plan  worker.js:15616-15694
invoiceV2Add  worker.js:15709-15754
invoiceV2Replace  worker.js:15756-15797
invoiceV2Withdraw  worker.js:15806-15822
invoiceV2Review  worker.js:15825-15856
addVendorBill  worker.js:15858-15956
addVendorBillStandalone  worker.js:15972-16031
editVendorBillReceipts  worker.js:16151-16218
listVendorBills  worker.js:16224-16241
vendorBillsTruckStock  worker.js:16249-16266
moveVendorBillToNewWO  worker.js:16281-16403
setVendorBillPendingInfo  worker.js:16425-16455
unapproveInvoiceReview  worker.js:16457-16497
qbUndoSend  worker.js:16520-16629
approveInvoiceReview  worker.js:16631-16786
approveInvoiceReviewBulk  worker.js:16804-16918
depositLink  worker.js:17702-17789
backchargeAdd  worker.js:17981-18074
vendorBillExistsForWO  worker.js:20523-20526
buildDigest  worker.js:26485-26571
selftestRunGoldenChecks  worker.js:29797-29834
vendorPerformance  worker.js:30990-31006
vendorSuggest  worker.js:31074-31102
arInvoices  worker.js:31266-31311
woSharedRead  worker.js:33920-33984
hubTestWriteAllowed  worker.js:36825-37550
qbRepairable  worker.js:38023-38081
qbRepairInvoice  worker.js:38084-38227
qbVendorReconcile  worker.js:40241-40416
qbLinkVendorBills  worker.js:40513-40603
vendorPaidJobs  worker.js:41360-41380
invoiceDraftSummary  worker.js:42527-42553
invoiceDraftSummaryUse  worker.js:42557-42579
qbSendInvoice  worker.js:43737-44389

## Vendor_Contact_History (1)
logVendorContactChange  worker.js:2969-2978

## Vendor_Loan_Ledger (5)
ensureLoanLedgerTab  worker.js:15278-15285
getVendorLoanBalance  worker.js:15291-15296
addVendorLoanEntry  worker.js:15301-15323
vendorLoanGet  worker.js:15327-15336
qbUndoSend  worker.js:16520-16629

## Vendor_Requests (8)
_hubWorkerCore.fetch  worker.js:222-1473
ensureVendorReqTab  worker.js:20519-20522
createVendorNudgeClock  worker.js:20532-20549
resetVendorNudgeClock  worker.js:20555-20565
createVendorRequest  worker.js:20570-20607
processVendorNudges  worker.js:20615-20721
schedPreflight  worker.js:25271-25336
selftestCallEndpoint  worker.js:29649-29690

## Vendor_Task_Requests (6)
ensureVendorTaskTab  worker.js:20739-20742
createVendorTaskRequest  worker.js:20752-20792
listVendorTaskRequests  worker.js:20799-20814
markVendorTaskDone  worker.js:20820-20831
listVendorTaskPendingReview  worker.js:20836-20840
markVendorTaskReviewed  worker.js:20844-20853

## Vendors (100)
_hubWorkerCore.fetch  worker.js:222-1473
portalAccessList  worker.js:2673-2696
portalBackfillPlan  worker.js:2701-2734
vendorUpdateContact  worker.js:2986-3027
vendorByPin  worker.js:3029-3042
adminVendorViewSession  worker.js:3072-3092
scopeProposalSignedList  worker.js:8221-8280
scopeSigResolveParties  worker.js:8416-8435
addTimeEntry  worker.js:9256-9303
woCreateNotifyPlan  worker.js:10680-10741
workorderSelfServe  worker.js:11962-12004
woDuplicate  worker.js:13333-13469
woBidGroupGet  worker.js:13505-13524
woBidGroupCancel  worker.js:13735-13897
assignVendor  worker.js:13899-14023
checklistGateResponse  worker.js:14040-14048
maxPriceGateResponse  worker.js:14080-14094
updateStatus  worker.js:14178-14300
vendorWorkorders  worker.js:14339-14380
tenantWorkorders  worker.js:14423-14464
ownerWorkorders  worker.js:14466-14485
sendPinMessage  worker.js:14814-14884
welcomeSend  worker.js:14925-15016
sendVendorInvoiceConfirmationEmail  worker.js:15152-15259
invoiceV2Plan  worker.js:15616-15694
addVendorBillStandalone  worker.js:15972-16031
vendorRequestPropertyAccess  worker.js:16039-16068
vendorAccessRequestApprove  worker.js:16089-16124
vendorBillsTruckStock  worker.js:16249-16266
estimateSmsContext  worker.js:17015-17021
processEstimateReminders  worker.js:17059-17081
unapproveEstimate  worker.js:17412-17455
depositApprove  worker.js:17531-17660
depositLink  worker.js:17702-17789
backchargeAdd  worker.js:17981-18074
addEstimateVersion  worker.js:18111-18195
listNearbyWOs  worker.js:18345-18368
addWONote  worker.js:18699-18754
adminFixPins  worker.js:19716-19734
processPendingNotifications  worker.js:20445-20497
createVendorRequest  worker.js:20570-20607
processVendorNudges  worker.js:20615-20721
createVendorTaskRequest  worker.js:20752-20792
handleInboundSMS  worker.js:21025-21062
releaseMessageQueue  worker.js:23006-23040
processQuietHoursQueue  worker.js:23050-23113
buildDigest  worker.js:26485-26571
selftestCallEndpoint  worker.js:29649-29690
selftestRunGoldenChecks  worker.js:29797-29834
w9Check  worker.js:30406-30419
assignVendorWithDocCheck  worker.js:30550-30571
vendorUpdateLoggingDocs  worker.js:30575-30597
syncVendorsFromQbo  worker.js:30684-30760
autoMatchVendorToQbo  worker.js:30766-30801
vendorOnboardingStatus  worker.js:30856-30874
vendorOnboardingGaps  worker.js:30879-30891
vendorCompleteOnboarding  worker.js:30899-30939
vendorPerformance  worker.js:30990-31006
vendorSuggest  worker.js:31074-31102
arInvoices  worker.js:31266-31311
aiHouseFacts  worker.js:32281-32290
vendorSetupSubmit  worker.js:33088-33098
ooPinTaken  worker.js:33352-33356
woShareBuild  worker.js:33792-33821
woSharedUnlock  worker.js:33887-33917
woSharedRead  worker.js:33920-33984
woSharedStatus  worker.js:34037-34047
woSharedBill  worker.js:34117-34144
woSharedReceipt  worker.js:34147-34158
woSharedChecklist  worker.js:34175-34186
woSharedNote  worker.js:34189-34199
followupPreview  worker.js:34650-34691
hubBootstrap  worker.js:36159-36163
hubTestWriteAllowed  worker.js:36825-37550
seedTestFixtures  worker.js:37606-37666
qbPayables  worker.js:38576-38886
qbEntities  worker.js:39306-39413
qbSetVendorInHouse  worker.js:39726-39733
vendorSetCanBillNoWO  worker.js:39737-39744
vendorSetInstantPay  worker.js:39748-39760
vendorSetCanCreateOwnWO  worker.js:39763-39770
vendorSetBillingPropertyAccess  worker.js:39774-39781
qbVendorReconcile  worker.js:40241-40416
qbLinkVendorBills  worker.js:40513-40603
qbFindOrCreateVendor  worker.js:40950-40984
qbPayBills  worker.js:41223-41354
qbNotifyVendorPaid  worker.js:41399-41418
qbSetIrBill  worker.js:41450-41493
qbSendStandaloneInvoice  worker.js:42959-43087
vendorFeeCreditAdd  worker.js:43217-43237
resolveApprovalPad  worker.js:43256-43269
qbSendInvoice  worker.js:43737-44389
proposalBook  worker.js:47483-47586
strEnsureTabs  worker.js:48879-48892
strLoad  worker.js:48973-48982
strAdminCleanerSave  worker.js:49705-49737
shiftCollect  worker.js:51813-51846
fiWoVendors  worker.js:55055-55058
fiWoPlan  worker.js:55073-55102
fiWoCreate  worker.js:55103-55165

## WO_Audit (6)
portalBackfillPlan  worker.js:2701-2734
woDuplicate  worker.js:13333-13469
woBidGroupUnlink  worker.js:13472-13502
woBidGroupCancel  worker.js:13735-13897
logWOAuditMany  worker.js:18488-18511
getWOAudit  worker.js:18523-18542

## WO_Followups (4)
fuEnsureTab  worker.js:34604-34607
fuReadAll  worker.js:34608-34611
fuWrite  worker.js:34617-34626
fuCreate  worker.js:34627-34632

## WO_Snippets (3)
_hubWorkerCore.fetch  worker.js:222-1473
listWOSnippets  worker.js:26247-26249
hubTestWriteAllowed  worker.js:36825-37550

## WO_Templates (15)
_hubWorkerCore.fetch  worker.js:222-1473
listWOTemplates  worker.js:19046-19050
schedPreflight  worker.js:25271-25336
recurEnsureCols  worker.js:25763-25768
processRecurringWorkOrders  worker.js:25802-25840
recurPostNow  worker.js:25847-25878
recurCopyTemplate  worker.js:25883-25894
recurSeedSeasonalPack  worker.js:25920-25957
recurLinkTemplate  worker.js:25961-25971
pmListEnrollments  worker.js:26082-26096
pmSavePlan  worker.js:26100-26126
pmSeasonalPack  worker.js:26129-26151
pmEnrollContext  worker.js:26153-26165
pmApplyTargets  worker.js:26203-26216
hubTestWriteAllowed  worker.js:36825-37550

## WO_Tenants (6)
listWOTenants  worker.js:9346-9351
addTenantToWO  worker.js:9353-9366
removeTenantFromWO  worker.js:9368-9373
tenantMarkMovedOut  worker.js:9382-9434
createWorkOrder  worker.js:10767-10955
woDuplicate  worker.js:13333-13469

## Wishlist (4)
_hubWorkerCore.fetch  worker.js:222-1473
addWishlistItem  worker.js:20887-20895
setWishlistStatus  worker.js:20901-20909
selftestCallEndpoint  worker.js:29649-29690

## Work_Orders (167)
_hubWorkerCore.fetch  worker.js:222-1473
demoRegistry  worker.js:2011-2021
demoWipeSlotData  worker.js:2199-2208
demoSeedSlot  worker.js:2240-2246
demoTestSend  worker.js:2332-2373
demoTenantWriteDenied  worker.js:2504-2522
portalBackfillPlan  worker.js:2701-2734
woKeyedReadDenied  worker.js:3323-3330
ownerWriteScopeDenied  worker.js:3345-3377
vendorWriteScopeDenied  worker.js:3410-3441
getAttachments  worker.js:3443-3466
viewInternalFile  worker.js:3477-3511
viewOwnerReceiptFile  worker.js:3539-3567
receiptSuggest  worker.js:4525-4539
receiptReconScan  worker.js:4754-4906
receiptReconConfirm  worker.js:5172-5255
receiptAttachOnly  worker.js:5276-5331
receiptReconSplit  worker.js:5382-5477
receiptReconReassign  worker.js:5871-5945
receiptReconSearch  worker.js:6165-6205
seedTestReceipt  worker.js:6216-6255
scopeList  worker.js:6453-6478
scopeToWO  worker.js:6711-6735
woPushToScope  worker.js:6762-6936
scopeReturnToWO  worker.js:6989-7152
backfillScopeWOVendor  worker.js:7228-7245
scopeProposalBillMilestones  worker.js:8543-8773
scopeProposalBookFinal  worker.js:8973-9132
resolveHubHourlyRate  worker.js:9242-9254
addTenantToWO  worker.js:9353-9366
tenantMarkMovedOut  worker.js:9382-9434
triageWorkOrder  worker.js:10465-10490
woTriageSet  worker.js:10502-10519
woSetNotifyMode  worker.js:10752-10765
createWorkOrder  worker.js:10767-10955
intakeEmail  worker.js:11251-11419
intakeNotice  worker.js:11424-11555
smsIntakeList  worker.js:11774-11784
smsIntakeConfirm  worker.js:11799-11835
smsIntakeAddToWO  worker.js:11893-11907
workorderSelfServe  worker.js:11962-12004
addonStart  worker.js:12072-12114
addonSubmit  worker.js:12118-12156
addonWithdraw  worker.js:12159-12183
addonList  worker.js:12201-12240
addonOwnerNotice  worker.js:12278-12343
appendWONotes  worker.js:12345-12353
woVoid  worker.js:12383-12426
woAfterPhotoSkip  worker.js:12450-12464
woUnvoid  worker.js:12466-12478
woBulkVoid  worker.js:12512-12552
woCombine  worker.js:12650-12816
woSplit  worker.js:12891-13070
getWorkOrdersList  worker.js:13077-13085
bidFreshWOs  worker.js:13222-13222
bidGroupWriteBlock  worker.js:13238-13255
woDupAppendCopy  worker.js:13260-13331
woBidGroupGet  worker.js:13505-13524
woBidGroupCancel  worker.js:13735-13897
assignVendor  worker.js:13899-14023
setWoMaxPrice  worker.js:14097-14119
woStatusNotifyPlan  worker.js:14127-14166
updateStatus  worker.js:14178-14300
saveChecklist  worker.js:14306-14315
vendorWorkorders  worker.js:14339-14380
localizeVendorDescriptions  worker.js:14389-14421
tenantWorkorders  worker.js:14423-14464
ownerWorkorders  worker.js:14466-14485
sendVendorInvoiceConfirmationEmail  worker.js:15152-15259
invoiceV2Plan  worker.js:15616-15694
addVendorBill  worker.js:15858-15956
vendorBillsTruckStock  worker.js:16249-16266
moveVendorBillToNewWO  worker.js:16281-16403
woLocationText  worker.js:16980-16993
estimateSmsContext  worker.js:17015-17021
processEstimateReminders  worker.js:17059-17081
flagEstimate  worker.js:17311-17330
setApprovalStage  worker.js:17342-17360
backfillApprovalStage  worker.js:17367-17410
approveEstimate  worker.js:17469-17511
depositApprove  worker.js:17531-17660
depositClear  worker.js:17666-17693
depositLink  worker.js:17702-17789
backchargeAdd  worker.js:17981-18074
addEstimateVersion  worker.js:18111-18195
listNearbyWOs  worker.js:18345-18368
addWONote  worker.js:18699-18754
ownerUpdateWO  worker.js:18758-18778
adminUpdateWO  worker.js:18780-18818
appendDescription  worker.js:18820-18830
setTenantVisibility  worker.js:18832-18841
createTurnoverWOs  worker.js:18886-18944
releaseTurnoverCleaningIfReady  worker.js:18982-18993
releaseTurnoverByDate  worker.js:18997-19006
listMaterials  worker.js:19052-19059
drivePropertyFolder  worker.js:19102-19144
updateWOField  worker.js:19156-19164
adminFixStaleTenants  worker.js:19642-19702
uploadCallerGuard  worker.js:19933-19940
uploadIntentRoute  worker.js:19961-19977
uploadAttachRoute  worker.js:20068-20131
uploadAttachWO  worker.js:20135-20163
scheduleWO  worker.js:20296-20361
woEnRoute  worker.js:20379-20411
processPendingNotifications  worker.js:20445-20497
createVendorRequest  worker.js:20570-20607
processVendorNudges  worker.js:20615-20721
createVendorTaskRequest  worker.js:20752-20792
handleInboundSMS  worker.js:21025-21062
woSilentCheck  worker.js:21301-21311
schedPreflight  worker.js:25271-25336
recurEnsureCols  worker.js:25763-25768
processRecurringWorkOrders  worker.js:25802-25840
recurPostNow  worker.js:25847-25878
tenantManualUpdate  worker.js:26307-26332
buildDigest  worker.js:26485-26571
staleWos  worker.js:26578-26594
repeatUnitsResponse  worker.js:26638-26646
selftestRunGoldenChecks  worker.js:29797-29834
ownerSummaryBuild  worker.js:30220-30261
vendorPerformance  worker.js:30990-31006
vendorSuggest  worker.js:31074-31102
arInvoices  worker.js:31266-31311
arReportView  worker.js:31623-31643
sendReceiptsToQBEmail  worker.js:32521-32643
qbBatchList  worker.js:32684-32709
autoLinkReceipt  worker.js:33630-33641
woShareBuild  worker.js:33792-33821
woShareRevoke  worker.js:33874-33884
woSharedUnlock  worker.js:33887-33917
woSharedRead  worker.js:33920-33984
woSharedUploadSession  worker.js:33988-34017
woSharedChecklist  worker.js:34175-34186
followupPreview  worker.js:34650-34691
followupSend  worker.js:34696-34753
followupList  worker.js:34790-34801
fixAnswer  worker.js:34837-34873
fixUploadSession  worker.js:34876-34886
fuDigestLines  worker.js:34962-34980
ppResolveGateProperty  worker.js:35010-35020
propertyMarkDuplicate  worker.js:35183-35212
hubBootstrap  worker.js:36159-36163
woSimilarCheck  worker.js:36578-36592
isTestWO  worker.js:36761-36765
hubTestWriteAllowed  worker.js:36825-37550
updateWOFields  worker.js:37807-37813
qbRepairable  worker.js:38023-38081
qbRepairInvoice  worker.js:38084-38227
qbSyncPayments  worker.js:38997-39137
qbVendorReconcile  worker.js:40241-40416
qbLinkVendorBills  worker.js:40513-40603
vendorPaidJobs  worker.js:41360-41380
receiptCheckDuplicatesOne  worker.js:41745-41795
receiptDuplicateAuditScan  worker.js:42049-42093
scopeWorkDoneForInvoice  worker.js:42439-42452
invoiceDraftSummary  worker.js:42527-42553
qbReadyQueue  worker.js:42872-42944
woDepositMarkApplied  worker.js:43412-43427
qbProposalCloseOut  worker.js:43666-43707
qbSendInvoice  worker.js:43737-44389
deliveryEnsureWO  worker.js:45655-45685
deliveryEmailIntake  worker.js:46081-46445
proposalBook  worker.js:47483-47586
shiftCollect  worker.js:51813-51846
shiftApply  worker.js:51992-52086
fiWoPlan  worker.js:55073-55102
fiWoCreate  worker.js:55103-55165
