# html-cluster-tool - cluster-tool.html lines 227-488
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L227-231  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
doLogin  L234-245  function  calls: api, loadProperties  tests: client-quota-resilience, message-queue-page
document.getElementById('login-pw').addEventListener('keydown')  L246-246  callback  calls: doLogin
doLogout  L248-248  function  tests: demo-hub-screen
loadProperties  L251-259  function  calls: api, populatePropSelect, renderPropList, renderClusterSummary, checkSetup
checkSetup  L261-270  function
populatePropSelect  L272-282  function
onPropChange  L284-295  function
geocodeSelected  L298-316  function  calls: api, loadSuggestions
loadSuggestions  L318-335  function  calls: api, renderNearbyList, renderSuggestionTags, updatePreview
renderNearbyList  L337-358  function  calls: esc
renderSuggestionTags  L360-366  function  calls: esc
applySuggestion  L368-377  function  calls: updatePreview
updatePreview  L379-386  function  calls: esc
saveClusters  L389-414  function  calls: api, esc, loadProperties
renderPropList  L417-446  function  calls: esc
filterPropList  L448-450  function  calls: renderPropList
quickEdit  L452-459  function  calls: onPropChange
renderClusterSummary  L462-486  function  calls: esc
esc  L488-488  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
