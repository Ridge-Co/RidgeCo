# html-tenant-wo-access - tenant-wo-access.html lines 199-473
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L199-208  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
esc  L209-209  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
toast  L210-210  function  tests: fi-billing-card, fi-duplicate-check, fi-match-originals, fi-move-issue (+10)
doLogin  L214-218  function  calls: api, enterApp  tests: client-quota-resilience, message-queue-page
document.getElementById('login-input').addEventListener('keydown')  L219-219  callback  calls: doLogin
enterApp  L225-230  function  calls: api, load
load  L233-243  function  calls: api, renderSummary, fillOwnerSelect, fillPropSelect, esc  tests: appointment-shift, bg-upload-queue, client-quota-resilience, devlog-tools (+34)
ownerName  L245-248  function  tests: owner-summary, proposal-read-status-owner-sms, scope-proposal-send
whySummary  L250-262  function
renderSummary  L264-281  function  calls: esc, ownerName, whySummary
fillOwnerSelect  L284-290  function  calls: esc
onOwnerPick  L291-308  function  calls: esc, toggleOwnerScopeAll, onOwnerModeChange
onOwnerModeChange  L309-312  function
toggleOwnerScopeAll  L313-316  function
saveOwnerToggle  L317-330  function  calls: api, toast, load
fillPropSelect  L333-339  function  calls: esc
onPropPick  L340-356  function  calls: esc, togglePropScopeAll, onPropModeChange
onPropModeChange  L357-360  function
togglePropScopeAll  L361-364  function
savePropToggle  L365-378  function  calls: api, toast, load
noteEdit  L386-386  function
dSkip  L393-397  function
dNote  L398-403  function  calls: dSkip
dSave  L404-410  function
dApply  L414-421  function
dOffer  L422-449  function  calls: btn, dApply
dirty  L452-457  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L458-466  function  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L467-473  function  calls: dirty, banner  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
