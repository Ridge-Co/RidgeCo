# html-scope-proposal - scope-proposal.html lines 140-521
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

esc  L140-140  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
money  L141-141  function  tests: admin-share-attachments-smoke, attachments-scope, bg-upload-server, billing-log-not-notes (+53)
boldify  L142-142  function
photosHtml  L153-162  function  calls: esc
openLightbox  L165-171  function  calls: renderLightbox
closeLightbox  L172-172  function
lbNav  L173-177  function  calls: renderLightbox
renderLightbox  L178-187  function  calls: esc
document.addEventListener('keydown')  L188-194  callback  calls: closeLightbox, lbNav
renderParagraph  L196-220  function  calls: esc, boldify
renderLegacyText  L221-234  function  calls: esc, photosHtml
matLineHtml  L238-241  function  calls: esc, money
itemHtml  L242-294  function  calls: esc, money, matLineHtml
chosenKey  L298-312  function  tests: scope-addons
buildSelections  L313-320  function  calls: chosenKey  tests: scope-addons
isFlatRow  L322-322  function  tests: scope-addons
scheduleAmounts  L325-331  function  calls: isFlatRow  tests: scope-addons
scheduleLineHtml  L332-335  function  calls: esc, money
currentTotals  L336-346  function  calls: chosenKey, scheduleAmounts  tests: scope-addons
recalc  L348-353  function  calls: currentTotals, money
initPad  L357-382  function  calls: pos, checkReady
clearPad  L383-390  function  calls: checkReady
checkReady  L391-396  function
submitSign  L398-419  function async  calls: buildSelections, load
render  L422-504  function  calls: renderLegacyText, itemHtml, scheduleAmounts, esc, photosHtml, money, initPad, checkReady  tests: access-code-visibility, client-quota-resilience, command-center-aging, delivery-rsvp-ui (+15)
showError  L506-510  function  calls: esc
load  L512-521  function async  calls: showError, render  tests: appointment-shift, bg-upload-queue, client-quota-resilience, devlog-tools (+34)
