# html-bulk-importer - bulk-importer.html lines 148-411
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L148-157  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
esc  L158-158  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
toast  L159-159  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
doLogin  L162-168  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L169-169  callback  calls: doLogin
enterApp  L174-179  function  calls: api, loadInspCustomers
setTarget  L182-191  function
loadInspCustomers  L192-200  function  calls: api, esc
parseDelimited  L213-247  function  tests: bulk-import-csv-parse
loadCsvFile  L255-267  function
pick  L268-268  function  tests: bulk-import-csv-parse, cap-036-batch2-ui, delivery-email-intake, delivery-rsvp-ui (+19)
mapRow  L269-282  function  calls: pick  tests: bulk-import-csv-parse
runPreview  L285-306  function  calls: parseDelimited, api, esc, renderPreview
statBox  L307-307  function  calls: esc
renderPreview  L308-356  function  calls: statBox, esc
runImport  L360-411  function  calls: esc, statBox, api, toast
