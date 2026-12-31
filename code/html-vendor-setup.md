# html-vendor-setup - vendor-setup.html lines 123-235
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L123-128  function  tests: after-photo-skip, asset-outlook, asset-recall, cap-036-batch2-ui (+89)
fileToBase64  L132-139  function
parseVCardText  L140-165  function
setIfEmpty  L166-166  function
onCardUpload  L167-190  function  calls: fileToBase64, api, setIfEmpty
submitVendor  L192-227  function  calls: api
resetForm  L228-235  function
