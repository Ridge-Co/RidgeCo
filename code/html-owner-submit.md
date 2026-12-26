# html-owner-submit - owner-submit.html lines 181-449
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
submitRequest  L332-389  function  calls: showLoading, hideLoading  tests: intake-flow-i18n
resetToPin  L391-399  function
submitAnother  L401-413  function
showLoading  L415-415  function
hideLoading  L416-416  function
noteEdit  L424-424  function
dirty  L428-433  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L434-442  function  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
check  L443-449  function  calls: dirty, banner  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+161)
