# html-inspection-report - inspection-report.html lines 69-270
One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>

noAccess  L69-69  function
accessReasonText  L70-76  function
visitHtml  L77-86  function  calls: esc  tests: fi-visit-bookings
esc  L88-88  function  tests: bg-upload-queue, client-quota-resilience, delivery-rsvp-ui, delivery-ui (+23)
safeColor  L89-89  function  tests: tasks-theme
show  L90-90  function  tests: client-quota-resilience, delivery-email-intake, delivery-rsvp-ui, delivery-ui (+38)
fail  L91-91  function  calls: show, esc  tests: access-code-visibility, activity-log, append-id-race, appointment-shift (+230)
imgUrl  L108-108  function
fullUrl  L110-110  function  calls: imgUrl
dlUrl  L111-111  function  calls: fullUrl
galleryUrl  L112-112  function
photoGrid  L117-124  function  calls: esc, fullUrl, imgUrl  tests: fi-multi-unit-building
imgErr  L126-131  function  calls: imgUrl
lb  L132-139  function  calls: imgUrl, fullUrl, dlUrl  tests: access-code-visibility, hub-improvements-sweep, sheets-quota-stale-serve
closeLb  L140-140  function
issueHtml  L141-148  function  calls: esc, photoGrid
rptUnits  L152-152  function  tests: fi-multi-unit-building
rptUnit  L153-153  function  calls: rptUnits
rptSection  L154-154  function  calls: rptUnits, rptUnit
rptSectionLabel  L155-155  function  calls: rptUnit
rptGroups  L156-160  function  calls: rptUnits, rptSection, rptSectionLabel  tests: fi-multi-unit-building
rptShortName  L161-161  function  calls: rptUnit
rptServes  L162-162  function  calls: rptUnits, rptUnit, rptSection  tests: fi-multi-unit-building
equipHtml  L163-167  function  calls: esc, photoGrid  tests: fi-multi-unit-building
contactLine  L168-171  function  tests: fi-multi-unit-building
ownerOf  L172-172  function
draw  L173-240  function  calls: safeColor, esc, galleryUrl, ownerOf, visitHtml, issueHtml, rptUnits, rptGroups, rptServes, equipHtml, rptShortName, noAccess (+5)  tests: bg-upload-queue, devlog-tools, message-queue-page, payment-schedule
copyLink  L241-245  function
photosSettled  L247-247  function
printReport  L248-270  function  calls: say, photosSettled
