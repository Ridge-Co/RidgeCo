# html-tenant-roster-admin - tenant-roster-admin.html lines 52-84
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L52-61  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
doLogin  L62-68  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L69-69  callback  calls: doLogin
enterApp  L74-83  function  calls: api
pickOwner  L84-84  function
