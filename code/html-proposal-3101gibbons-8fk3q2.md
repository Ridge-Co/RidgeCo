# html-proposal-3101gibbons-8fk3q2 - proposal-3101gibbons-8fk3q2.html lines 402-489
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

rows.forEach#0  L402-409  callback  calls: validate
resize  L420-426  function  tests: turnover
window.addEventListener('resize')  L428-428  callback  calls: resize
pos  L429-433  function
start  L434-434  function  calls: pos  tests: access-code-visibility, activity-log, append-id-race, appointment-shift (+122)
move  L435-435  function  calls: pos, validate  tests: appointment-shift, bg-upload-queue, delivery-email-intake, delivery-rsvp-ui (+27)
end  L436-436  function  tests: admin-share-attachments-smoke, appointment-shift, asset-outlook, asset-warranty (+86)
document.getElementById('clearSig').addEventListener('click')  L439-441  callback  calls: validate
selectedOpt  L444-444  function
validate  L445-450  function  calls: selectedOpt  tests: combined-invoice, fi-round2, gemini-scout-import, payment-schedule (+2)
accept.addEventListener('click')  L453-479  callback  calls: validate, selectedOpt
document.getElementById('btnPrint').addEventListener('click')  L481-481  callback
document.getElementById('btnEmail').addEventListener('click')  L482-489  callback
