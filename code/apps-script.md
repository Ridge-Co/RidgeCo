# apps-script - apps-script/buildium-intake/BuildiumIntake.gs, apps-script/delivery-intake/DeliveryIntake.gs, apps-script/hub-scheduler/HubScheduler.gs, apps-script/receipt-mail-to-hub/ReceiptMailToHub.gs
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>


## apps-script/buildium-intake/BuildiumIntake.gs
props_  L48-48  function  tests: scheduler-http-retry
setup  L51-65  function  calls: props_, label_  tests: ai-eval-checks, appointment-shift, bg-upload-server, crew-store (+27)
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
props_  L86-86  function  tests: scheduler-http-retry
json_  L87-87  function
utf8Len_  L88-96  function
saveJson_  L99-108  function  calls: trimIds_, trimMap_, utf8Len_, props_
setup  L111-129  function  calls: props_, label_, identity_, mailbox_, configFingerprint_, alertEmailInvalid_, alertEmail_  tests: ai-eval-checks, appointment-shift, bg-upload-server, crew-store (+27)
removeTrigger  L131-135  function
setConfig  L140-148  function  calls: parseConfig_, props_, configFingerprint_  tests: queue-v3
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
status  L507-534  function  calls: props_, json_, legacyToken_, identity_, mailbox_, alertQueue_, configFingerprint_, alertEmail_  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+233)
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
props_  L198-198  function  tests: scheduler-http-retry
setup  L202-236  function  calls: props_, checkJobs_, fatal_, writeConfigKey_, setupBarrelEntryToken_, previewReport_  tests: ai-eval-checks, appointment-shift, bg-upload-server, crew-store (+27)
approveAndStart  L239-269  function  calls: props_, checkJobs_, previewReport_, seedScriptJobs_, deleteSchedulerTriggers_, schedulerTriggers_, fatal_, runScheduler
runScheduler  L272-330  function  calls: dedupeTriggers_, props_, schedulerTriggers_, alertThrottled_, checkJobs_, hubSchedule_, hub_, infraFailure_, jobFailure_, runScriptJobs_, checkLedger_, checkOverdue_ (+3)
preflight  L335-339  function  calls: props_, previewReport_  tests: appointment-shift, crew-worker, fix-check, queue-v2 (+3)
previewReport_  L340-361  function  calls: props_, checkJobs_, hub_, hubSchedule_, describeHubPreview_, describeScriptJobs_
describeHubPreview_  L362-390  function  calls: describeQueue_
describeQueue_  L391-399  function
describeScriptJobs_  L400-417  function  calls: describe_, missingNeeds_, propHelp_, checkScriptJob_, wouldSeedScriptJobs_
hub_  L420-432  function
atMinutes_  L436-436  function
validAt_  L437-437  function  tests: portal-smoke-wiring
checkJobs_  L439-491  function  calls: validAt_, parseQuiet_  tests: portal-smoke-wiring
hubSchedule_  L493-503  function  calls: parseQuiet_
parseQuiet_  L505-512  function  tests: portal-smoke-wiring
fmtTime_  L513-513  function  calls: atMinutes_
describe_  L514-521  function  calls: parseQuiet_, fmtTime_
showSchedule  L522-533  function  calls: checkJobs_, loadJobState_, props_, describe_
etParts_  L536-540  function
loadJobState_  L541-546  function  calls: props_, alertThrottled_
saveJobState_  L547-547  function  calls: props_
scriptJobDue_  L550-570  function  calls: inWindow_, etParts_, atMinutes_
inWindow_  L573-578  function  calls: parseQuiet_, atMinutes_
closedMinutes_  L581-586  function  calls: inWindow_, etParts_
scriptJobOverdue_  L588-611  function  calls: inWindow_, etParts_, closedMinutes_, atMinutes_
wouldSeedScriptJobs_  L613-624  function  calls: loadJobState_, etParts_, atMinutes_
seedScriptJobs_  L625-630  function  calls: wouldSeedScriptJobs_, loadJobState_, etParts_, saveJobState_
ghTokenProp_  L638-638  function  tests: scheduler-http-retry
needsOf_  L639-639  function  calls: ghTokenProp_
missingNeeds_  L640-640  function  calls: needsOf_, props_
propHelp_  L641-652  function
runScriptJobs_  L655-682  function  calls: loadJobState_, missingNeeds_, alertThrottled_, describe_, propHelp_, verifyGithubRun_, jobFailure_, ledgerThrottled_, saveJobState_, scriptJobDue_, runOneScriptJob_, scriptJobOverdue_
runOneScriptJob_  L683-712  function  calls: jobFailure_, ledgerThrottled_, alertThrottled_
mergeStatus_  L713-719  function
http_  L722-741  function  calls: httpNoConnection_  tests: scheduler-http-retry
httpNoConnection_  L744-744  function  tests: scheduler-http-retry
runPinterest_  L749-770  function  calls: props_, http_
runBarrelEntry_  L774-789  function  calls: http_, props_
runStrTick_  L791-797  function  calls: http_, props_
runBrettos_  L799-807  function  calls: http_, props_
payWatchQueries_  L830-839  function
payWatchClassify_  L841-847  function
payWatchClean_  L848-848  function
payWatchField_  L849-849  function  calls: payWatchClean_
payWatchAll_  L850-854  function  calls: payWatchClean_
payWatchUnique_  L855-855  function
payWatchExtract_  L857-868  function  calls: payWatchAll_, payWatchField_, payWatchUnique_
payWatchItemText_  L869-881  function  calls: payWatchClean_
payWatchDigest_  L883-896  function  calls: payWatchItemText_
payWatchLoad_  L897-902  function  calls: props_, alertThrottled_
payWatchHint_  L903-908  function
payWatchScan_  L910-934  function  calls: payWatchQueries_, payWatchHint_, payWatchClassify_, payWatchClean_, payWatchExtract_
runPaymentWatch_  L935-957  function  calls: payWatchLoad_, payWatchScan_, payWatchHint_, payWatchDigest_, props_
payWatchStatusLine_  L959-964  function  calls: payWatchLoad_
payWatchCheck_  L966-973  function  calls: payWatchScan_, payWatchClean_, payWatchHint_
paymentWatchPreview  L975-980  function  calls: payWatchCheck_, payWatchItemText_
ghHeaders_  L983-983  function  calls: props_, ghTokenProp_  tests: scheduler-http-retry
runGithub_  L984-993  function  calls: http_, ghHeaders_, ghTokenProp_  tests: scheduler-http-retry
verifyGithubRun_  L995-1005  function  calls: http_, ghHeaders_, finishGh_  tests: portal-smoke-wiring
finishGh_  L1006-1013  function  tests: portal-smoke-wiring
checkScriptJob_  L1016-1045  function  calls: props_, http_, ghHeaders_, payWatchCheck_, plCheck_, schedHealthCheck_
schedBrokerUrl_  L1067-1067  function  calls: props_
schedCall_  L1071-1087  function  calls: http_, schedBrokerUrl_
schedReadJson_  L1089-1095  function  calls: schedCall_
schedHealthCheck_  L1097-1103  function  calls: http_, schedBrokerUrl_
plNorm_  L1106-1106  function
plClip_  L1107-1107  function
plCopy_  L1108-1108  function
plParseRegistry_  L1110-1127  function  calls: plNorm_
plParseQueue_  L1129-1139  function
plGroupItems_  L1140-1148  function
plMergeNew_  L1152-1174  function  calls: plGroupItems_, plClip_, plNorm_, plCopy_
plMoveCandidates_  L1178-1194  function  calls: plNorm_
plPlanMoves_  L1197-1205  function  calls: plNorm_
plB64urlToString_  L1207-1216  function
plTokenInfo_  L1218-1225  function  calls: plB64urlToString_
plPaged_  L1228-1237  function  calls: call
plMine_  L1238-1241  function  calls: plPaged_
plItems_  L1242-1250  function  calls: plPaged_
plExecuteMoves_  L1254-1281  function  calls: plNorm_
plApi_  L1282-1288  function
plRun_  L1292-1356  function  calls: schedReadJson_, fail, plParseRegistry_, plParseQueue_, plMine_, plNorm_, plItems_, plMergeNew_, plCopy_, plGroupItems_, plMoveCandidates_, plPlanMoves_ (+3)
runPlaylistWatch_  L1357-1360  function  calls: plRun_
runDataRunNow_  L1362-1367  function  calls: schedCall_
plCheck_  L1369-1373  function  calls: plRun_
schedSetupInfo  L1377-1416  function  calls: plTokenInfo_, schedHealthCheck_, plRun_
setupBarrelEntryToken_  L1419-1426  function  calls: props_, propHelp_, writeConfigKey_
writeConfigKey_  L1428-1441  function  calls: fatal_
infraFailure_  L1444-1455  function  calls: props_, alert_
recovered_  L1456-1461  function  calls: props_, alert_
jobFailure_  L1462-1464  function  calls: alertThrottled_  tests: portal-smoke-wiring
checkOverdue_  L1465-1481  function  calls: props_, alert_
checkLedger_  L1486-1502  function  calls: props_, alertThrottled_, alert_
ledger_  L1504-1513  function  calls: props_
ledgerThrottled_  L1514-1518  function  calls: props_, ledger_
probeWorkers_  L1522-1549  function  calls: props_, alertThrottled_, ledgerThrottled_, alert_
fatal_  L1550-1550  function  calls: alert_
alert_  L1551-1558  function
alertThrottled_  L1559-1564  function  calls: props_, alert_
schedulerTriggers_  L1567-1567  function
deleteSchedulerTriggers_  L1568-1568  function  calls: schedulerTriggers_
dedupeTriggers_  L1570-1575  function  calls: schedulerTriggers_, alert_
statusReport  L1578-1607  function  calls: props_, schedulerTriggers_, hub_, loadJobState_, describe_, missingNeeds_, scriptJobOverdue_, payWatchStatusLine_
removeScheduler  L1610-1615  function  calls: deleteSchedulerTriggers_, props_
grantPlaylistPermissions  L1619-1622  function

## apps-script/receipt-mail-to-hub/ReceiptMailToHub.gs
setup  L70-104  function  calls: getOrCreateSheet_, readConfig_, sameEmail_, syncRules_, discover_  tests: ai-eval-checks, appointment-shift, bg-upload-server, crew-store (+27)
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
