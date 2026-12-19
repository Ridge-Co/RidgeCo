# html-wo - wo.html lines 379-810
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

t  L379-379  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, after-photo-skip (+305)
locLabel  L383-383  function
trTrade  L385-385  function
setLang  L386-393  function  calls: t, renderDoc
esc  L395-395  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
post  L396-396  function  tests: activity-log, delivery-email-intake, insp-billing, instant-fee-pad-credit-sweep (+22)
show  L397-397  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+42)
close_  L398-398  function
open_  L399-399  function
showErr  L413-414  function  calls: show, t
showGate  L416-423  function  calls: show, unlock
unlock  L425-445  function  calls: t, post, setLang, loadDoc, showErr  tests: helper-vendors, insp-billing, vendor-assign-email, wo-max-price (+1)
loadDoc  L448-464  function  calls: showGate, setLang, renderDoc, show, showErr, t
reload  L465-465  function  calls: loadDoc  tests: bg-upload-queue, deploy-reload-no-stampede, instant-fee-pad-credit-sweep, message-queue-page (+1)
renderDoc  L469-535  function  calls: t, row, esc, locLabel, trTrade, clRow, renderPhotos
row  L536-536  function  calls: esc  tests: access-code-visibility, activity-log, admin-share-attachments-smoke, ai-bench (+220)
renderPhotos  L538-552  function  calls: t, esc
clLoad  L559-559  function
clOpenCount  L560-560  function
clBlockMsg  L561-565  function  tests: invoice-work-done
clT  L567-567  function
clRow  L568-580  function  calls: clLoad, esc, clT, row
clTick  L581-581  function
clReason  L582-582  function
clWhy  L583-583  function
clSave  L584-591  function  calls: post, clT
openStatus  L596-601  function  calls: t, open_
saveStatus  L602-613  function  calls: msg, t, clOpenCount, clBlockMsg, clSave, post, clT, close_, reload
openNote  L616-616  function  calls: open_  tests: tenant-held-display
saveNote  L617-625  function  calls: post, msg, t, close_, reload
openPhotos  L628-628  function  calls: open_
pickPhotos  L629-638  function  calls: shareUpload, esc  tests: trash-add-photos
shareUpload  L639-651  function  calls: post
openBill  L655-667  function  calls: clOpenCount, clBlockMsg, setBillType, calcBill, open_
setBillType  L668-675  function  calls: calcBill
handleBillInvoiceFile  L684-699  function  calls: t, post, applyBillExtract
applyBillExtract  L704-738  function  calls: setBillType, calcBill, t
toggleTruck  L739-739  function  calls: calcBill
addRcpt  L740-756  function  calls: t  tests: qb-batch-and-reverse
rmRcpt  L757-757  function  calls: calcBill
setPay  L758-762  function  calls: calcBill
rcptPhoto  L763-765  function  calls: t, shareUpload
calcBill  L766-777  function  calls: t
submitBill  L778-802  function  calls: calcBill, msg, t, post, close_, reload
msg  L804-804  function  tests: appointment-shift, bg-upload-queue, demo-slots, deposit-paid-who-to-pay (+41)
chk  L810-810  function  tests: fi-review-fixes, fix-check, scheduler, wo-silent-mode
