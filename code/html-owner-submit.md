# html-owner-submit - owner-submit.html lines 181-510
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

sortPropsNumeric  L181-188  function
document.getElementById('pin-input').addEventListener('keydown')  L190-192  callback  calls: lookupPin
document.getElementById('pin-input').addEventListener('input')  L193-195  callback
apiFetch  L197-199  function
apiPost  L200-202  function
lookupPin  L204-249  function  calls: showLoading, apiFetch, hideLoading, sortPropsNumeric, buildPropDropdown
buildPropDropdown  L253-267  function
filterProperties  L269-282  function  calls: buildPropDropdown, openPropDropdown
openPropDropdown  L284-286  function
selectProperty  L288-303  function
document.addEventListener('click')  L305-308  callback
handleFiles  L312-315  function  calls: renderPreviews
renderPreviews  L316-327  function
removeFile  L328-328  function  calls: renderPreviews
submitRequest  L332-388  function  calls: showLoading, hideLoading  tests: intake-flow-i18n
resetToPin  L390-398  function
submitAnother  L400-412  function
showLoading  L414-414  function
hideLoading  L415-415  function
noteEdit  L423-423  function
dSkip  L430-434  function
dNote  L435-440  function  calls: dSkip
dSave  L441-447  function
dApply  L451-458  function
dOffer  L459-486  function  calls: btn, dApply
dirty  L489-494  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L495-503  function  tests: delivery-rsvp-ui, deploy-reload-no-stampede, deposit-paid-who-to-pay, fi-billing-card (+13)
check  L504-510  function  calls: dirty, banner  tests: admin-items-summarize-test, after-photo-skip, ai-bench, appointment-shift (+125)
