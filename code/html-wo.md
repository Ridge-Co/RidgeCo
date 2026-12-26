# html-wo - wo.html lines 379-850
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

t  L379-379  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, after-photo-skip (+324)
locLabel  L383-383  function
trTrade  L385-385  function
setLang  L386-393  function  calls: t, renderDoc
esc  L395-395  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
post  L396-396  function  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+24)
show  L397-397  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+46)
close_  L398-398  function
open_  L399-399  function
showErr  L413-414  function  calls: show, t
showGate  L416-423  function  calls: show, unlock
unlock  L425-445  function  calls: t, post, setLang, loadDoc, showErr  tests: helper-vendors, insp-billing, vendor-assign-email, wo-max-price (+1)
loadDoc  L448-464  function  calls: showGate, setLang, renderDoc, show, showErr, t
reload  L465-465  function  calls: loadDoc  tests: bg-upload-queue, checklist-merge, deploy-reload-no-stampede, instant-fee-pad-credit-sweep (+3)
renderDoc  L469-535  function  calls: t, row, esc, locLabel, trTrade, clRow, renderPhotos
row  L536-536  function  calls: esc  tests: access-code-visibility, activity-log, admin-share-attachments-smoke, ai-bench (+237)
renderPhotos  L538-552  function  calls: t, esc
clLoad  L560-560  function
clOpenCount  L561-561  function
clBlockMsg  L562-566  function  tests: invoice-work-done
clT  L568-568  function
clRow  L569-581  function  calls: clLoad, esc, clT, row
clTick  L582-582  function
clReason  L583-583  function
clWhy  L584-584  function
clNth  L585-585  function
clCarryEdits  L589-601  function
clChanges  L602-606  function  calls: clNth
clOneLang  L607-607  function
clSave  L608-631  function  calls: clChanges, clT, say, post, clOneLang, clCarryEdits
openStatus  L636-641  function  calls: t, open_
saveStatus  L642-653  function  calls: msg, t, clOpenCount, clBlockMsg, clSave, post, clT, close_, reload
openNote  L656-656  function  calls: open_  tests: tenant-held-display
saveNote  L657-665  function  calls: post, msg, t, close_, reload
openPhotos  L668-668  function  calls: open_
pickPhotos  L669-678  function  calls: shareUpload, esc  tests: trash-add-photos
shareUpload  L679-691  function  calls: post
openBill  L695-707  function  calls: clOpenCount, clBlockMsg, setBillType, calcBill, open_
setBillType  L708-715  function  calls: calcBill
handleBillInvoiceFile  L724-739  function  calls: t, post, applyBillExtract
applyBillExtract  L744-778  function  calls: setBillType, calcBill, t
toggleTruck  L779-779  function  calls: calcBill
addRcpt  L780-796  function  calls: t  tests: qb-batch-and-reverse
rmRcpt  L797-797  function  calls: calcBill
setPay  L798-802  function  calls: calcBill
rcptPhoto  L803-805  function  calls: t, shareUpload
calcBill  L806-817  function  calls: t
submitBill  L818-842  function  calls: calcBill, msg, t, post, close_, reload  tests: shared-bill-scope
msg  L844-844  function  tests: appointment-shift, bg-upload-queue, contact-role-collision, demo-slots (+46)
chk  L850-850  function  tests: fi-review-fixes, fix-check, scheduler, wo-silent-mode
