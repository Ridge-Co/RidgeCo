# html-read-meter - read-meter.html lines 84-161
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L84-92  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+89)
esc  L93-93  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+28)
doLogin  L95-99  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L100-100  callback  calls: doLogin
enterApp  L105-110  function  calls: load
setWin  L111-115  function  calls: load
showErr  L116-116  function
pretty  L119-123  function  calls: esc
tbl  L124-132  function  calls: esc, pretty  tests: failure-severity-date-missing, fi-premier-repair, no-cron-anywhere, portal-smoke-wiring (+1)
load  L133-136  function  calls: api, showErr, render  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+47)
render  L137-161  function  calls: esc, tbl  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+21)
