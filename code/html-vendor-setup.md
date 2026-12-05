# html-vendor-setup - vendor-setup.html lines 114-225
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L114-118  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
fileToBase64  L122-129  function
parseVCardText  L130-155  function
setIfEmpty  L156-156  function
onCardUpload  L157-180  function  calls: fileToBase64, api, setIfEmpty
submitVendor  L182-217  function  calls: api
resetForm  L218-225  function
