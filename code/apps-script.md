# apps-script - apps-script/buildium-intake/BuildiumIntake.gs, apps-script/delivery-intake/DeliveryIntake.gs, apps-script/hub-scheduler/HubScheduler.gs, apps-script/receipt-mail-to-hub/ReceiptMailToHub.gs
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## apps-script/buildium-intake/BuildiumIntake.gs
props_  L48-48  function
setup  L51-65  function  calls: props_, label_  tests: appointment-shift, bg-upload-server, delivery-email-intake, delivery-job-po-prep (+22)
showToken  L67-67  function  calls: props_
processBuildiumEmails  L70-121  function  calls: props_, alertThrottled_, eligible_, senderOk_, alert_, label_, send_
senderOk_  L125-127  function
eligible_  L129-134  function  calls: senderOk_, isDetail_, isNotice_
isDetail_  L135-135  function
isNotice_  L136-136  function  tests: buildium-notice-intake
noticeLink_  L140-146  function
send_  L148-171  function  calls: isNotice_, noticeLink_
dryRunLatest  L174-189  function  calls: props_, isDetail_, isNotice_, send_
label_  L192-192  function
alert_  L193-200  function
alertThrottled_  L202-207  function  calls: props_, alert_

## apps-script/delivery-intake/DeliveryIntake.gs
props_  L86-86  function
json_  L87-87  function
utf8Len_  L88-96  function
saveJson_  L99-108  function  calls: trimIds_, trimMap_, utf8Len_, props_
setup  L111-129  function  calls: props_, label_, identity_, mailbox_, configFingerprint_, alertEmailInvalid_, alertEmail_  tests: appointment-shift, bg-upload-server, delivery-email-intake, delivery-job-po-prep (+22)
removeTrigger  L131-135  function
setConfig  L140-148  function  calls: parseConfig_, props_, configFingerprint_
parseConfig_  L150-166  function  calls: validEmail_, validDomain_
validEmail_  L167-167  function
validDomain_  L168-168  function
configFingerprint_  L170-175  function  calls: alertEmail_, domains_
legacyToken_  L178-178  function  calls: props_
redact_  L180-185  function
b64urlToString_  L191-201  function
decodeJwtPayload_  L202-209  function  calls: b64urlToString_
identity_  L211-223  function  calls: redact_, decodeJwtPayload_
processDeliveryEmails  L226-240  function  calls: run_, alertThrottled_, redact_
run_  L242-326  function  calls: props_, flushAlerts_, legacyToken_, alertThrottled_, mailbox_, recordRun_, identity_, alertEmailInvalid_, domains_, json_, searchQueries_, eligible_ (+7)
senderOk_  L331-340  function
domains_  L342-346  function  calls: props_
eligible_  L349-352  function  calls: senderOk_
searchQueries_  L354-358  function
extractRfcId_  L362-377  function  calls: cleanRfcId_
cleanRfcId_  L378-384  function
rfcMessageId_  L385-385  function  calls: extractRfcId_
buildPayload_  L389-401  function  calls: extractRfcId_
describe_  L403-413  function
handleResponse_  L416-440  function  calls: redact_, describe_, calendarFailure_
calendarFailure_  L444-457  function
trimIds_  L459-459  function
trimMap_  L461-468  function
sendToHub_  L473-484  function  calls: legacyToken_, buildPayload_, redact_, handleResponse_
dryRunLatest  L487-505  function  calls: legacyToken_, identity_, domains_, searchQueries_, senderOk_, sendToHub_, mailbox_
status  L507-534  function  calls: props_, json_, legacyToken_, identity_, mailbox_, alertQueue_, configFingerprint_, alertEmail_  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+204)
mailbox_  L538-542  function
alertEmail_  L544-544  function  calls: props_, validEmail_
alertEmailInvalid_  L545-545  function  calls: props_, validEmail_
alertTo_  L546-546  function  calls: alertEmail_, mailbox_, validEmail_
label_  L547-547  function
addLabel_  L548-548  function  calls: label_
removeLabel_  L549-549  function
threadHasFail_  L550-554  function
recordRun_  L555-563  function  calls: props_, json_
alertQueue_  L568-568  function  calls: json_, props_
queueAlert_  L569-576  function  calls: alertQueue_, props_, utf8Len_
flushAlerts_  L577-589  function  calls: alertQueue_, alertTo_, props_, mailbox_
alertThrottled_  L591-597  function  calls: props_, queueAlert_, flushAlerts_

## apps-script/hub-scheduler/HubScheduler.gs
props_  L180-180  function
setup  L184-218  function  calls: props_, checkJobs_, fatal_, writeConfigKey_, setupBarrelEntryToken_, previewReport_  tests: appointment-shift, bg-upload-server, delivery-email-intake, delivery-job-po-prep (+22)
approveAndStart  L221-251  function  calls: props_, checkJobs_, previewReport_, seedScriptJobs_, deleteSchedulerTriggers_, schedulerTriggers_, fatal_, runScheduler
runScheduler  L254-312  function  calls: dedupeTriggers_, props_, schedulerTriggers_, alertThrottled_, checkJobs_, hubSchedule_, hub_, infraFailure_, jobFailure_, runScriptJobs_, checkLedger_, checkOverdue_ (+3)
preflight  L317-321  function  calls: props_, previewReport_  tests: appointment-shift, fix-check, queue-v2, scheduler (+1)
previewReport_  L322-343  function  calls: props_, checkJobs_, hub_, hubSchedule_, describeHubPreview_, describeScriptJobs_
describeHubPreview_  L344-372  function  calls: describeQueue_
describeQueue_  L373-381  function
describeScriptJobs_  L382-398  function  calls: describe_, missingNeeds_, propHelp_, checkScriptJob_, wouldSeedScriptJobs_
hub_  L401-413  function
atMinutes_  L417-417  function
validAt_  L418-418  function
checkJobs_  L420-465  function  calls: validAt_, parseQuiet_
hubSchedule_  L467-477  function  calls: parseQuiet_
parseQuiet_  L479-486  function
fmtTime_  L487-487  function  calls: atMinutes_
describe_  L488-494  function  calls: parseQuiet_, fmtTime_
showSchedule  L495-506  function  calls: checkJobs_, loadJobState_, props_, describe_
etParts_  L509-513  function
loadJobState_  L514-519  function  calls: props_, alertThrottled_
saveJobState_  L520-520  function  calls: props_
scriptJobDue_  L523-542  function  calls: etParts_, atMinutes_
scriptJobOverdue_  L544-564  function  calls: etParts_, atMinutes_
wouldSeedScriptJobs_  L566-577  function  calls: loadJobState_, etParts_, atMinutes_
seedScriptJobs_  L578-583  function  calls: wouldSeedScriptJobs_, loadJobState_, etParts_, saveJobState_
ghTokenProp_  L591-591  function
needsOf_  L592-592  function  calls: ghTokenProp_
missingNeeds_  L593-593  function  calls: needsOf_, props_
propHelp_  L594-605  function
runScriptJobs_  L608-635  function  calls: loadJobState_, missingNeeds_, alertThrottled_, describe_, propHelp_, verifyGithubRun_, jobFailure_, ledgerThrottled_, saveJobState_, scriptJobDue_, runOneScriptJob_, scriptJobOverdue_
runOneScriptJob_  L636-665  function  calls: jobFailure_, ledgerThrottled_, alertThrottled_
mergeStatus_  L666-672  function
http_  L675-685  function
runPinterest_  L690-711  function  calls: props_, http_
runBarrelEntry_  L715-730  function  calls: http_, props_
runStrTick_  L732-738  function  calls: http_, props_
runBrettos_  L740-748  function  calls: http_, props_
payWatchQueries_  L771-780  function
payWatchClassify_  L782-788  function
payWatchClean_  L789-789  function
payWatchField_  L790-790  function  calls: payWatchClean_
payWatchAll_  L791-795  function  calls: payWatchClean_
payWatchUnique_  L796-796  function
payWatchExtract_  L798-809  function  calls: payWatchAll_, payWatchField_, payWatchUnique_
payWatchItemText_  L810-822  function  calls: payWatchClean_
payWatchDigest_  L824-837  function  calls: payWatchItemText_
payWatchLoad_  L838-843  function  calls: props_, alertThrottled_
payWatchHint_  L844-849  function
payWatchScan_  L851-875  function  calls: payWatchQueries_, payWatchHint_, payWatchClassify_, payWatchClean_, payWatchExtract_
runPaymentWatch_  L876-898  function  calls: payWatchLoad_, payWatchScan_, payWatchHint_, payWatchDigest_, props_
payWatchStatusLine_  L900-905  function  calls: payWatchLoad_
payWatchCheck_  L907-914  function  calls: payWatchScan_, payWatchClean_, payWatchHint_
paymentWatchPreview  L916-921  function  calls: payWatchCheck_, payWatchItemText_
ghHeaders_  L924-924  function  calls: props_, ghTokenProp_
runGithub_  L925-934  function  calls: http_, ghHeaders_, ghTokenProp_
verifyGithubRun_  L936-946  function  calls: http_, ghHeaders_, finishGh_
finishGh_  L947-954  function
checkScriptJob_  L957-984  function  calls: props_, http_, ghHeaders_, payWatchCheck_
setupBarrelEntryToken_  L987-994  function  calls: props_, propHelp_, writeConfigKey_
writeConfigKey_  L996-1009  function  calls: fatal_
infraFailure_  L1012-1023  function  calls: props_, alert_
recovered_  L1024-1029  function  calls: props_, alert_
jobFailure_  L1030-1032  function  calls: alertThrottled_
checkOverdue_  L1033-1049  function  calls: props_, alert_
checkLedger_  L1054-1070  function  calls: props_, alertThrottled_, alert_
ledger_  L1072-1081  function  calls: props_
ledgerThrottled_  L1082-1086  function  calls: props_, ledger_
probeWorkers_  L1090-1117  function  calls: props_, alertThrottled_, ledgerThrottled_, alert_
fatal_  L1118-1118  function  calls: alert_
alert_  L1119-1126  function
alertThrottled_  L1127-1132  function  calls: props_, alert_
schedulerTriggers_  L1135-1135  function
deleteSchedulerTriggers_  L1136-1136  function  calls: schedulerTriggers_
dedupeTriggers_  L1138-1143  function  calls: schedulerTriggers_, alert_
statusReport  L1146-1175  function  calls: props_, schedulerTriggers_, hub_, loadJobState_, describe_, missingNeeds_, scriptJobOverdue_, payWatchStatusLine_
removeScheduler  L1178-1183  function  calls: deleteSchedulerTriggers_, props_

## apps-script/receipt-mail-to-hub/ReceiptMailToHub.gs
setup  L70-104  function  calls: getOrCreateSheet_, readConfig_, sameEmail_, syncRules_, discover_  tests: appointment-shift, bg-upload-server, delivery-email-intake, delivery-job-po-prep (+22)
processQueue  L109-162  function  calls: getOrCreateSheet_, readConfig_, syncRules_, readRules_, loggedIds_, getOrCreateLabel_, planThread_, appendLog_, markLogged_, saveMessage_
planThread_  L171-188  function  calls: isLogged_, matchRule_
saveMessage_  L191-230  function  calls: storeFromSender_, slug_, esc_
syncRules_  L241-282  function  calls: readRules_, gmailLabelId_, findExistingFilter_, labelPast_
labelPast_  L284-295  function  calls: labelQ_, getOrCreateLabel_
findExistingFilter_  L297-305  function
weeklyDiscovery  L310-315  function  calls: getOrCreateSheet_, readConfig_, discover_
discover_  L324-347  function  calls: labelQ_, readRules_, emailOf_, sameEmail_, matchRule_, subjectPattern_, upsertCandidates_
upsertCandidates_  L349-369  function  calls: readRules_, mergeList_, nextRuleId_, storeFromSender_
weeklyDigest  L372-394  function  calls: getOrCreateSheet_, readConfig_, readRules_, esc_
getOrCreateSheet_  L399-445  function
readConfig_  L447-457  function
readRules_  L459-476  function  calls: nextRuleId_, normStatus_
appendLog_  L478-483  function  calls: rfcId_
loggedIds_  L490-499  function
isLogged_  L500-500  function  calls: rfcId_
markLogged_  L501-501  function  calls: rfcId_
rfcId_  L502-502  function
matchRule_  L512-528  function  calls: emailOf_, normWords_
subjectPattern_  L530-542  function
normWords_  L544-544  function
emailOf_  L545-545  function
sameEmail_  L546-546  function  calls: emailOf_
storeFromSender_  L547-553  function  calls: emailOf_
slug_  L554-554  function
esc_  L555-555  function
labelQ_  L556-556  function
normStatus_  L557-557  function
mergeList_  L558-558  function
nextRuleId_  L559-562  function
getOrCreateLabel_  L563-563  function
gmailLabelId_  L564-569  function  calls: getOrCreateLabel_
