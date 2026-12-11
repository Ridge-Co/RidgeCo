# html-submit - submit.html lines 155-460
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

document.getElementById('pin-input').addEventListener('keydown')  L155-157  callback  calls: lookupPin
lookupPin  L159-206  function  calls: showLoading, hideLoading, mountGuided
mountGuided  L210-231  function  calls: reportGuidedFailure, renderPreviews
reportGuidedFailure  L232-235  function
fileGuided  L237-254  function  calls: renderPreviews, reportGuidedFailure
handleFiles  L256-259  function  calls: renderPreviews
renderPreviews  L261-270  function
removeFile  L272-272  function  calls: renderPreviews
zone.addEventListener('dragover')  L275-275  callback
zone.addEventListener('dragleave')  L276-276  callback
zone.addEventListener('drop')  L277-277  callback  calls: handleFiles
submitRequest  L279-337  function  calls: showLoading, hideLoading  tests: intake-flow-i18n
resetToPin  L339-347  function
submitAnother  L349-357  function
showLoading  L359-362  function
hideLoading  L363-365  function
noteEdit  L373-373  function
dSkip  L380-384  function
dNote  L385-390  function  calls: dSkip
dSave  L391-397  function
dApply  L401-408  function
dOffer  L409-436  function  calls: btn, dApply
dirty  L439-444  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L445-453  function  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L454-460  function  calls: dirty, banner  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
