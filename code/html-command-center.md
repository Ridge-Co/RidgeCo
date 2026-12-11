# html-command-center - command-center.html lines 208-775
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

h  L208-208  function  tests: ai-bench, appointment-shift, asset-registry, bg-upload-server (+114)
getJSON  L209-218  function async  tests: delivery-ui
daysSince  L219-219  function
load  L221-233  function async  calls: sampleMode, loadOptimizer, loadAR, loadStale, loadTasks, loadDeliveries, render  tests: appointment-shift, bg-upload-queue, client-quota-resilience, devlog-tools (+34)
loadDeliveries  L237-243  function async  calls: getJSON  tests: delivery-ui
deliveriesCard  L244-301  function  calls: h, rsvpOpen, rsvpWhen  tests: delivery-rsvp-ui, delivery-ui
loadTasks  L306-306  function async  calls: getJSON
tasksCard  L308-328  function  calls: h
loadStale  L333-333  function async  calls: getJSON
staleCard  L334-355  function  calls: h  tests: command-center-aging
loadOptimizer  L356-364  function async  calls: getJSON
optCard  L365-417  function  calls: h, pct, daysSince
runReview  L420-428  function async  calls: load
loadAR  L430-430  function async  calls: getJSON
remindAR  L433-457  function async  calls: openSheet, load
arCard  L458-485  function  calls: money, h
sampleMode  L487-502  function  calls: render
agingModel  L510-524  function  tests: command-center-aging
agingCardHtml  L525-547  function  calls: h
renderAging  L549-561  function  calls: agingModel, agingCardHtml, load  tests: command-center-aging
render  L563-663  function  calls: daysSince, h, deliveriesCard, staleCard, optCard, tasksCard, arCard, renderAging  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
saveTok  L665-665  function  calls: load
openSheet  L668-672  function  calls: go, closeSheet  tests: fi-match-originals, fi-move-issue
closeSheet  L673-673  function  tests: fi-match-originals, fi-move-issue
rollback  L674-674  function  calls: openSheet  tests: scope-return-to-wo, vendor-home, wo-combine, wo-split
noteEdit  L686-686  function
dSkip  L693-697  function
dNote  L698-703  function  calls: dSkip
dSave  L704-710  function
dApply  L714-721  function
dOffer  L722-749  function  calls: btn, dApply
dirty  L752-759  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L760-768  function  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L769-775  function  calls: dirty, banner  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
