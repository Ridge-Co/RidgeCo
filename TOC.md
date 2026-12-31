# Code index TOC (generated, do not edit)
Built 2026-12-31T13:25:49.098Z from main 121054d65b in 1.6s. 7489 functions, 734 routes (716 mapped, 18 inline), 105 tabs, 338 docs, 435 test files.

## How to use (read this file first, then only what you need)
1. Find a function: grep its name in code/*.md (name, line range, tabs, calls, tests). Find a route: grep routes.md. Find a tab: tabs.md. Find a doc: docs.md.
2. Read the code: node scripts/slice.mjs worker.js <name> [<name>...]  (also file:start-end, _hubWorkerCore.fetch, or --route /path for a big router branch).
3. Never load worker.js (4 MB) or index.html (1.5 MB) whole. Line numbers here are from the build; if a file's blob sha in sources.json differs from the file now, re-run: node scripts/build-index.mjs
4. Same data as .json beside each .md. Which files this index covers, with blob shas: sources.json (staleness is per file, not per commit).
5. names.json: one-read name lookup ({built_from, areas[], files[], names:{name:[[areaIdx,fileIdx,start,end,kind],...]}}), 365.1 KB, 7059 names.

## Area files (code/<area>.md, KB of md, source lines)
worker-1: worker.js 35-4918, 182 fn, 21.5KB
worker-2: worker.js 4921-8885, 132 fn, 21.5KB
worker-3: worker.js 8893-13129, 152 fn, 21.2KB
worker-4: worker.js 13133-17291, 149 fn, 21.5KB
worker-5: worker.js 17292-20860, 135 fn, 21.5KB
worker-6: worker.js 20864-24668, 174 fn, 21.5KB
worker-7: worker.js 24672-28102, 176 fn, 21.4KB
worker-8: worker.js 28103-31644, 166 fn, 21.5KB
worker-9: worker.js 31647-35405, 167 fn, 21.4KB
worker-10: worker.js 35416-39020, 165 fn, 21.5KB
worker-11: worker.js 39021-42713, 184 fn, 21.4KB
worker-12: worker.js 42715-47733, 159 fn, 21.5KB
worker-13: worker.js 47735-52707, 170 fn, 21.4KB
worker-14: worker.js 52746-55508, 189 fn, 21.4KB
worker-15: worker.js 55509-57904, 183 fn, 21.2KB
worker-16: worker.js 57906-60751, 177 fn, 21.3KB
worker-17: worker.js 60752-63802, 215 fn, 21.4KB
worker-18: worker.js 63803-65105, 114 fn, 8.8KB
html-action-center: action-center.html 164-345, 11 fn, 1.2KB
html-ar-report-admin: ar-report-admin.html 144-244, 11 fn, 1.4KB
html-ar-report: ar-report.html 79-133, 4 fn, 0.6KB
html-building-info: building-info.html 265-514, 22 fn, 1.4KB
html-bulk-importer: bulk-importer.html 148-411, 16 fn, 1.4KB
html-cleaner: cleaner.html 101-425, 36 fn, 2.7KB
html-clickup-importer: clickup-importer.html 171-321, 14 fn, 0.9KB
html-cluster-tool: cluster-tool.html 227-488, 20 fn, 1.5KB
html-command-center: command-center.html 208-713, 29 fn, 2.4KB
html-crew-admin: crew-admin.html 73-475, 46 fn, 3.6KB
html-customer: customer.html 169-313, 15 fn, 1.5KB
html-data-importer: data-importer.html 318-652, 20 fn, 1.4KB
html-deliveries: deliveries.html 242-658, 45 fn, 3.7KB
html-failures: failures.html 101-252, 16 fn, 1.5KB
html-field-inspect-1: field-inspect.html 144-2178, 280 fn, 21.4KB
html-field-inspect-2: field-inspect.html 2179-3363, 186 fn, 13.3KB
html-fix-check: fix-check.html 90-251, 26 fn, 2.6KB
html-importer: importer.html 241-670, 26 fn, 1.6KB
html-index-1: index.html 38-6070, 272 fn, 21.3KB
html-index-2: index.html 6071-10362, 263 fn, 21.4KB
html-index-3: index.html 10366-16303, 238 fn, 21.4KB
html-index-4: index.html 16308-21364, 226 fn, 18.2KB
html-inspect-book: inspect-book.html 64-263, 25 fn, 2.1KB
html-inspect-change: inspect-change.html 41-103, 12 fn, 1.8KB
html-inspect: inspect.html 550-1522, 96 fn, 6.2KB
html-inspection-photos: inspection-photos.html 52-127, 14 fn, 1.3KB
html-inspection-report: inspection-report.html 69-270, 30 fn, 2.2KB
html-intake: intake.html 91-290, 21 fn, 2.4KB
html-key-importer: key-importer.html 196-387, 10 fn, 0.9KB
html-keys: keys.html 257-482, 19 fn, 1.4KB
html-message-queue: message-queue.html 268-907, 102 fn, 7.2KB
html-owner-onboard: owner-onboard.html 117-495, 41 fn, 3.9KB
html-owner-setup: owner-setup.html 137-251, 6 fn, 0.6KB
html-owner-submit: owner-submit.html 181-449, 23 fn, 1.6KB
html-owner: owner.html 490-1622, 71 fn, 5.4KB
html-patch-importer: patch-importer.html 143-327, 7 fn, 0.7KB
html-proposal-3101gibbons-8fk3q2: proposal-3101gibbons-8fk3q2.html 402-489, 13 fn, 1.3KB
html-proposals: proposals.html 329-1400, 188 fn, 13.2KB
html-qb-email-backfill: qb-email-backfill.html 171-382, 21 fn, 1.8KB
html-qb-invoice-email-backfill: qb-invoice-email-backfill.html 151-277, 13 fn, 1.4KB
html-rc-ui-demo: rc-ui-demo.html 109-189, 8 fn, 1.0KB
html-read-meter: read-meter.html 84-161, 11 fn, 1.2KB
html-receipt-reconciler: receipt-reconciler.html 259-2354, 139 fn, 10.2KB
html-rsvp: rsvp.html 96-284, 24 fn, 2.4KB
html-scope-creator: scope-creator.html 374-1594, 120 fn, 8.8KB
html-scope-proposal: scope-proposal.html 140-521, 27 fn, 2.0KB
html-shift: shift.html 138-332, 26 fn, 2.5KB
html-signed-proposals: signed-proposals.html 156-658, 29 fn, 2.5KB
html-str-cleaning: str-cleaning.html 288-1345, 112 fn, 8.3KB
html-submit: submit.html 155-399, 20 fn, 1.5KB
html-tenant-roster-admin: tenant-roster-admin.html 52-84, 5 fn, 0.6KB
html-tenant-wo-access: tenant-wo-access.html 199-411, 24 fn, 2.1KB
html-tenant: tenant.html 321-1431, 67 fn, 5.6KB
html-trash: trash.html 290-768, 43 fn, 3.2KB
html-vendor-reconcile: vendor-reconcile.html 161-402, 15 fn, 1.7KB
html-vendor-setup: vendor-setup.html 123-235, 7 fn, 0.5KB
html-vendor: vendor.html 24-5278, 242 fn, 19.2KB
html-wo-bulk-fix: wo-bulk-fix.html 141-322, 10 fn, 0.8KB
html-wo: wo.html 379-850, 50 fn, 3.3KB
root-js-1: 11 files, 271 fn, 21.4KB
root-js-2: 8 files, 267 fn, 21.5KB
root-js-3: 11 files, 250 fn, 17.4KB
apps-script: 4 files, 199 fn, 13.3KB

## Source map (file -> area files)
worker.js -> worker-1, worker-2, worker-3, worker-4, worker-5, worker-6, worker-7, worker-8, worker-9, worker-10, worker-11, worker-12, worker-13, worker-14, worker-15, worker-16, worker-17, worker-18
11 files -> root-js-1
7 files -> root-js-2
tasks-store.js -> root-js-2,root-js-3
10 files -> root-js-3
apps-script/buildium-intake/BuildiumIntake.gs, apps-script/delivery-intake/DeliveryIntake.gs, apps-script/hub-scheduler/HubScheduler.gs, apps-script/receipt-mail-to-hub/ReceiptMailToHub.gs -> apps-script
html pages with functions: action-center ar-report-admin ar-report building-info bulk-importer cleaner clickup-importer cluster-tool command-center crew-admin customer data-importer deliveries failures field-inspect fix-check importer index inspect-book inspect-change inspect inspection-photos inspection-report intake key-importer keys message-queue owner-onboard owner-setup owner-submit owner patch-importer proposal-3101gibbons-8fk3q2 proposals qb-email-backfill qb-invoice-email-backfill rc-ui-demo read-meter receipt-reconciler rsvp scope-creator scope-proposal shift signed-proposals str-cleaning submit tenant-roster-admin tenant-wo-access tenant trash vendor-reconcile vendor-setup vendor wo-bulk-fix wo (area = html-<page>[-n])
html/js/gs files with no indexed functions: eula.html privacy-policy.html privacy.html proposal-inspection-pricing-82676e.html tasks.html terms.html rc-related.js
context docs -> docs.md; tests -> the "tests:" field of each function (names that appear in test/*.test.mjs); routes -> routes.md; tabs -> tabs.md

ages.json: first-seen date per route string (706 routes, 118 only known as at-or-before 2026-07-14); an honest bound per route, see its first_seen_bound
