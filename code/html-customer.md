# html-customer - customer.html lines 169-374
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

document.getElementById('pinInput').addEventListener('keydown')  L169-169  callback  calls: doLogin
document.getElementById('pinInput').addEventListener('input')  L170-170  callback
document.getElementById('nameInput').addEventListener('keydown')  L171-171  callback
api  L173-182  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
doLogin  L184-203  function  calls: showMsg, api, show, loadBillingInfo  tests: client-quota-resilience, message-queue-page
doLogout  L205-213  function  calls: show  tests: demo-hub-screen
loadBillingInfo  L215-237  function  calls: api, esc
saveBilling  L239-273  function  calls: showMsg, api, esc
show  L275-275  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+38)
esc  L276-276  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
showMsg  L277-279  function
noteEdit  L287-287  function
dSkip  L294-298  function
dNote  L299-304  function  calls: dSkip
dSave  L305-311  function
dApply  L315-322  function
dOffer  L323-350  function  calls: btn, dApply
dirty  L353-358  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L359-367  function  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L368-374  function  calls: dirty, banner  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
