# html-submit - submit.html lines 155-399
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

document.getElementById('pin-input').addEventListener('keydown')  L155-157  callback  calls: lookupPin
lookupPin  L159-206  function  calls: showLoading, hideLoading, mountGuided
mountGuided  L210-231  function  calls: reportGuidedFailure, renderPreviews
reportGuidedFailure  L232-235  function
fileGuided  L237-254  function  calls: renderPreviews, reportGuidedFailure, next
handleFiles  L256-259  function  calls: renderPreviews
renderPreviews  L261-270  function
removeFile  L272-272  function  calls: renderPreviews
zone.addEventListener('dragover')  L275-275  callback
zone.addEventListener('dragleave')  L276-276  callback
zone.addEventListener('drop')  L277-277  callback  calls: handleFiles
submitRequest  L279-338  function  calls: showLoading, hideLoading  tests: intake-flow-i18n
resetToPin  L340-348  function
submitAnother  L350-358  function
showLoading  L360-363  function
hideLoading  L364-366  function
noteEdit  L374-374  function
dirty  L378-383  function  tests: deploy-reload-no-stampede, door-watchdog, fi-billed-collapse, fi-match-originals (+5)
banner  L384-392  function  tests: asset-outlook, asset-warranty, delivery-rsvp-ui, deploy-reload-no-stampede (+17)
check  L393-399  function  calls: dirty, banner  tests: admin-items-summarize-test, after-photo-skip, agent-permissions, ai-bench (+161)
