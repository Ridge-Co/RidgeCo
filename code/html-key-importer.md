# html-key-importer - key-importer.html lines 196-387
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L196-200  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
doLogin  L203-212  function  calls: api  tests: client-quota-resilience, message-queue-page
document.getElementById('login-pw').addEventListener('keydown')  L213-213  callback  calls: doLogin
loadCurrentKeys  L216-258  function  calls: api, esc
deactivateOldKeys  L260-278  function  calls: api, esc
runPreview  L282-310  function  calls: api, esc, statBox, filterRows
statBox  L312-314  function
filterRows  L316-359  function  calls: esc
runImport  L362-385  function  calls: api, esc
esc  L387-387  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
