# html-inspect-book - inspect-book.html lines 64-263
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

esc  L64-64  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
$  L65-65  function  tests: access-code-visibility, activity-log, admin-items-summarize-test, admin-share-attachments-smoke (+344)
call  L66-69  function  tests: activity-log, admin-items-summarize-test, admin-share-attachments-smoke, after-photo-skip (+174)
setMain  L70-70  function  calls: $
banner  L71-71  function  calls: esc  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
netFail  L72-72  function  calls: banner
durMin  L75-75  function
fmtDur  L76-76  function
bookInit  L79-97  function  calls: call, setMain, banner, $, fmtDur, openDays, esc, loadMine, netFail
calButtons  L99-102  function  calls: esc  tests: insp-booking
loadMine  L104-116  function  calls: call, $, banner, esc, calButtons
cancelOne  L117-123  function  calls: call, loadMine  tests: insp-booking
updEst  L124-127  function  calls: $, fmtDur, durMin
findTimes  L128-146  function  calls: $, banner, call, renderSlots, netFail
openDays  L147-150  function  calls: esc, dayLabel
dayLabel  L151-151  function
renderSlots  L152-167  function  calls: $, esc, fmtDur, banner, dayLabel
pick  L168-180  function  calls: $, esc, dayLabel, sizeFields  tests: bulk-import-csv-parse, cap-036-batch2-ui, crew-checklist, delivery-email-intake (+23)
sizeFields  L182-191  function  calls: esc, nameOf
requestSlot  L192-211  function  calls: $, banner, call, setMain, esc, fmtDur, renderSlots, netFail
manageInit  L214-225  function  calls: $, call, setMain, banner, esc, fmtDur, calButtons, netFail
cancelMine  L226-231  function  calls: call, manageInit
sizeText  L235-239  function  calls: one  tests: fi-visit-bookings
approveInit  L240-253  function  calls: $, call, setMain, banner, esc, sizeText, netFail
decide  L254-263  function  calls: call, $, setMain, banner, approveInit, netFail  tests: insp-booking, ops-queue-build-trigger, plate-reader, push-first (+3)
