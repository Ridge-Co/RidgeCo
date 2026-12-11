# html-importer - importer.html lines 241-670
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

api  L241-250  function  tests: after-photo-skip, cap-036-batch2-ui, client-quota-resilience, command-center-aging (+66)
handleFileUpload  L254-262  function
parseCSV  L264-276  function  calls: showMsg, parseCSVLine, goStep, buildColMap
parseCSVLine  L278-288  function
buildColMap  L292-325  function  calls: updateColPreview
updateColPreview  L327-339  function  calls: esc
runPreview  L343-369  function  calls: showMsg, api, buildPreview, goStep
buildPreview  L371-435  function  calls: parseAddress, findProperty, normalizeUnit, parseName, cleanPhone, renderPreviewTable, updateSelCount
renderPreviewTable  L437-463  function  calls: stat, esc
stat  L465-467  function  tests: scheduler
rowCheckChanged  L469-472  function  calls: updateSelCount
selectAll  L474-479  function  calls: renderPreviewTable, updateSelCount
toggleAll  L481-487  function  calls: updateSelCount
updateSelCount  L489-492  function
runImport  L496-544  function async  calls: showMsg, api, showResults, goStep
showResults  L546-572  function  calls: esc
parseAddress  L576-582  function
normalizeAddr  L584-591  function
normalizeUnit  L593-595  function
findProperty  L597-621  function  calls: normalizeAddr
parseName  L623-633  function
cleanPhone  L635-642  function
goStep  L646-653  function
resetAll  L655-660  function  calls: showMsg, goStep
showMsg  L662-666  function
esc  L668-670  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
