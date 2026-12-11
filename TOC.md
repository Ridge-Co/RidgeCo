# Code index TOC (generated, do not edit)
Built 2026-12-11T17:01:01.630Z from main 021624daaf in 1.8s. 6459 functions, 683 routes (667 mapped, 16 inline), 97 tabs, 242 docs, 358 test files.

## How to use (read this file first, then only what you need)
1. Find a function: grep its name in code/*.md (name, line range, tabs, calls, tests). Find a route: grep routes.md. Find a tab: tabs.md. Find a doc: docs.md.
2. Read the code: node scripts/slice.mjs worker.js <name> [<name>...]  (also file:start-end, _hubWorkerCore.fetch, or --route /path for a big router branch).
3. Never load worker.js (4 MB) or index.html (1.5 MB) whole. Line numbers here are from the build; if a file's blob sha in sources.json differs from the file now, re-run: node scripts/build-index.mjs
4. Same data as .json beside each .md. Which files this index covers, with blob shas: sources.json (staleness is per file, not per commit).
5. names.json: one-read name lookup ({built_from, areas[], files[], names:{name:[[areaIdx,fileIdx,start,end,kind],...]}}), 308.0 KB, 5962 names.

## Area files (code/<area>.md, KB of md, source lines)
worker-1: worker.js 32-5108, 173 fn, 21.4KB
worker-2: worker.js 5121-9454, 128 fn, 21.5KB
worker-3: worker.js 9483-13571, 165 fn, 21.4KB
worker-4: worker.js 13574-17472, 133 fn, 21.3KB
worker-5: worker.js 17473-21280, 159 fn, 21.5KB
worker-6: worker.js 21295-24652, 175 fn, 21.4KB
worker-7: worker.js 24653-28095, 175 fn, 21.3KB
worker-8: worker.js 28106-32041, 175 fn, 21.4KB
worker-9: worker.js 32048-35379, 177 fn, 21.4KB
worker-10: worker.js 35388-40793, 172 fn, 21.5KB
worker-11: worker.js 40796-45642, 165 fn, 21.4KB
worker-12: worker.js 45644-49067, 194 fn, 21.4KB
worker-13: worker.js 49069-51510, 176 fn, 21.5KB
worker-14: worker.js 51511-54359, 193 fn, 21.4KB
worker-15: worker.js 54361-57000, 193 fn, 18.0KB
html-action-center: action-center.html 164-345, 11 fn, 1.1KB
html-ar-report-admin: ar-report-admin.html 144-244, 11 fn, 1.4KB
html-ar-report: ar-report.html 79-133, 4 fn, 0.6KB
html-building-info: building-info.html 265-514, 22 fn, 1.4KB
html-bulk-importer: bulk-importer.html 148-411, 16 fn, 1.4KB
html-cleaner: cleaner.html 101-418, 36 fn, 2.7KB
html-clickup-importer: clickup-importer.html 171-321, 14 fn, 0.9KB
html-cluster-tool: cluster-tool.html 227-488, 20 fn, 1.5KB
html-command-center: command-center.html 208-775, 34 fn, 2.6KB
html-customer: customer.html 169-374, 20 fn, 1.7KB
html-data-importer: data-importer.html 318-652, 20 fn, 1.4KB
html-deliveries: deliveries.html 240-618, 41 fn, 3.5KB
html-failures: failures.html 102-231, 15 fn, 1.4KB
html-field-inspect-1: field-inspect.html 144-2153, 279 fn, 21.3KB
html-field-inspect-2: field-inspect.html 2154-3363, 187 fn, 13.5KB
html-fix-check: fix-check.html 90-251, 26 fn, 2.5KB
html-importer: importer.html 241-670, 26 fn, 1.6KB
html-index-1: index.html 26-6319, 276 fn, 21.3KB
html-index-2: index.html 6320-10728, 262 fn, 21.3KB
html-index-3: index.html 10745-17860, 260 fn, 21.4KB
html-index-4: index.html 17862-20166, 113 fn, 8.8KB
html-inspect-book: inspect-book.html 64-263, 25 fn, 2.2KB
html-inspect-change: inspect-change.html 41-103, 12 fn, 1.8KB
html-inspect: inspect.html 550-1522, 96 fn, 6.2KB
html-inspection-photos: inspection-photos.html 52-127, 14 fn, 1.3KB
html-inspection-report: inspection-report.html 69-270, 30 fn, 2.2KB
html-intake: intake.html 91-290, 21 fn, 2.4KB
html-key-importer: key-importer.html 196-387, 10 fn, 0.9KB
html-keys: keys.html 257-482, 19 fn, 1.4KB
html-message-queue: message-queue.html 268-898, 101 fn, 7.1KB
html-owner-onboard: owner-onboard.html 117-495, 41 fn, 3.9KB
html-owner-setup: owner-setup.html 137-251, 6 fn, 0.6KB
html-owner-submit: owner-submit.html 181-510, 28 fn, 1.7KB
html-owner: owner.html 490-1756, 78 fn, 5.9KB
html-patch-importer: patch-importer.html 143-327, 7 fn, 0.7KB
html-proposal-3101gibbons-8fk3q2: proposal-3101gibbons-8fk3q2.html 402-489, 13 fn, 1.3KB
html-proposals: proposals.html 239-835, 101 fn, 7.4KB
html-qb-email-backfill: qb-email-backfill.html 171-382, 21 fn, 1.8KB
html-qb-invoice-email-backfill: qb-invoice-email-backfill.html 151-277, 13 fn, 1.4KB
html-rc-ui-demo: rc-ui-demo.html 109-189, 8 fn, 1.0KB
html-read-meter: read-meter.html 84-161, 11 fn, 1.2KB
html-receipt-reconciler: receipt-reconciler.html 259-2354, 139 fn, 10.2KB
html-rsvp: rsvp.html 96-284, 24 fn, 2.4KB
html-scope-creator: scope-creator.html 362-1530, 112 fn, 8.3KB
html-scope-proposal: scope-proposal.html 140-521, 27 fn, 2.0KB
html-shift: shift.html 138-332, 26 fn, 2.6KB
html-signed-proposals: signed-proposals.html 155-575, 23 fn, 2.1KB
html-str-cleaning: str-cleaning.html 276-1262, 106 fn, 7.8KB
html-submit: submit.html 155-460, 25 fn, 1.6KB
html-tenant-roster-admin: tenant-roster-admin.html 52-84, 5 fn, 0.6KB
html-tenant-wo-access: tenant-wo-access.html 199-473, 29 fn, 2.3KB
html-tenant: tenant.html 321-1565, 74 fn, 6.0KB
html-trash: trash.html 290-768, 43 fn, 3.2KB
html-vendor-reconcile: vendor-reconcile.html 161-402, 15 fn, 1.7KB
html-vendor-setup: vendor-setup.html 114-225, 7 fn, 0.6KB
html-vendor: vendor.html 24-5006, 218 fn, 16.9KB
html-wo-bulk-fix: wo-bulk-fix.html 141-322, 10 fn, 0.8KB
html-wo: wo.html 379-810, 46 fn, 3.1KB
root-js-1: 10 files, 272 fn, 21.5KB
root-js-2: 10 files, 187 fn, 13.0KB
apps-script: 4 files, 170 fn, 11.3KB

## Source map (file -> area files)
worker.js -> worker-1, worker-2, worker-3, worker-4, worker-5, worker-6, worker-7, worker-8, worker-9, worker-10, worker-11, worker-12, worker-13, worker-14, worker-15
9 files -> root-js-1
tasks-store.js -> root-js-1,root-js-2
9 files -> root-js-2
apps-script/buildium-intake/BuildiumIntake.gs, apps-script/delivery-intake/DeliveryIntake.gs, apps-script/hub-scheduler/HubScheduler.gs, apps-script/receipt-mail-to-hub/ReceiptMailToHub.gs -> apps-script
html pages with functions: action-center ar-report-admin ar-report building-info bulk-importer cleaner clickup-importer cluster-tool command-center customer data-importer deliveries failures field-inspect fix-check importer index inspect-book inspect-change inspect inspection-photos inspection-report intake key-importer keys message-queue owner-onboard owner-setup owner-submit owner patch-importer proposal-3101gibbons-8fk3q2 proposals qb-email-backfill qb-invoice-email-backfill rc-ui-demo read-meter receipt-reconciler rsvp scope-creator scope-proposal shift signed-proposals str-cleaning submit tenant-roster-admin tenant-wo-access tenant trash vendor-reconcile vendor-setup vendor wo-bulk-fix wo (area = html-<page>[-n])
html/js/gs files with no indexed functions: eula.html privacy-policy.html privacy.html proposal-inspection-pricing-82676e.html tasks.html terms.html rc-related.js
context docs -> docs.md; tests -> the "tests:" field of each function (names that appear in test/*.test.mjs); routes -> routes.md; tabs -> tabs.md

ages.json: first-seen date per route string (661 routes, 118 only known as at-or-before 2026-07-14); an honest bound per route, see its first_seen_bound
