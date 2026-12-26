# html-building-info - building-info.html lines 265-514
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

init  L265-275  function async  calls: buildPropDropdown, showToast  tests: ar-paylink-failures, bg-upload-queue, bg-upload-server, build-ages (+56)
buildPropDropdown  L277-283  function
filterProps  L285-291  function  calls: buildPropDropdown, openPropDrop
openPropDrop  L293-293  function
selectProp  L295-309  function
levelChanged  L311-315  function
document.addEventListener('click')  L317-319  callback
loadInfo  L321-339  function async  calls: showToast, levelChanged, renderSections, renderScore, buildBulkUnits
getSections  L341-341  function
renderSections  L343-380  function  calls: getSections, renderField
renderField  L382-401  function
fieldChanged  L403-410  function  calls: renderScore
renderScore  L412-424  function  calls: getSections
toggleSection  L426-432  function
setToggle  L434-439  function  calls: renderSections
buildBulkUnits  L441-449  function
updateUnitCheck  L451-454  function
selectAllUnits  L456-458  function  calls: updateUnitCheck
deselectAllUnits  L459-461  function  calls: updateUnitCheck
toggleBulkPanel  L463-468  function
saveInfo  L470-508  function async  calls: showToast, getSections, renderSections, renderScore
showToast  L510-514  function  tests: queue-v3
