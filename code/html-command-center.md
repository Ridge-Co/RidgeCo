# html-command-center - command-center.html lines 208-713
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

h  L208-208  function  tests: ai-bench, appointment-shift, asset-outlook, asset-registry (+148)
getJSON  L209-218  function async  tests: delivery-ui
daysSince  L219-219  function
load  L221-233  function async  calls: sampleMode, loadOptimizer, loadAR, loadStale, loadTasks, loadDeliveries, render  tests: appointment-shift, asset-outlook, bg-upload-queue, client-quota-resilience (+47)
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
render  L563-663  function  calls: daysSince, h, deliveriesCard, staleCard, optCard, tasksCard, arCard, renderAging  tests: access-code-visibility, asset-outlook, client-quota-resilience, command-center-aging (+21)
saveTok  L665-665  function  calls: load
openSheet  L668-672  function  calls: go, closeSheet  tests: fi-match-originals, fi-move-issue
closeSheet  L673-673  function  tests: fi-match-originals, fi-move-issue
rollback  L674-674  function  calls: openSheet  tests: scheduler-store, scope-return-to-wo, vendor-home, wo-combine (+1)
noteEdit  L686-686  function
dirty  L690-697  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+6)
banner  L698-706  function  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+18)
check  L707-713  function  calls: dirty, banner  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+170)
