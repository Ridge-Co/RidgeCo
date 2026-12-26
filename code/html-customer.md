# html-customer - customer.html lines 169-313
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

document.getElementById('pinInput').addEventListener('keydown')  L169-169  callback  calls: doLogin
document.getElementById('pinInput').addEventListener('input')  L170-170  callback
document.getElementById('nameInput').addEventListener('keydown')  L171-171  callback
api  L173-182  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+85)
doLogin  L184-203  function  calls: showMsg, api, show, loadBillingInfo  tests: client-quota-resilience, message-queue-page
doLogout  L205-213  function  calls: show  tests: demo-hub-screen
loadBillingInfo  L215-237  function  calls: api, esc
saveBilling  L239-274  function  calls: showMsg, api, esc
show  L276-276  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+46)
esc  L277-277  function  tests: asset-outlook, asset-warranty, bg-upload-queue, client-quota-resilience (+27)
showMsg  L278-280  function
noteEdit  L288-288  function
dirty  L292-297  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L298-306  function  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
check  L307-313  function  calls: dirty, banner  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+161)
