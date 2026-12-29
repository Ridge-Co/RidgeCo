# Hub reloads and background checks that wasted Google Sheets reads — Dec 28 2026 — PR #850 into main, head `fix/wasted-reads` (cut from main tip 2b84a12)

## CURRENT
**Status: built, tested in a real browser.** Step 1 of Project doc `claude/sheets-reads-forever-plan-dec28.md`. Brett, Dec 28: "yes" to steps 1 and 2.

1. `rc-page-fresh.js` (new) decides whether the open Hub page really changed. `/version` changes on every merge and GitHub Pages re-stamps every file's ETag and
   Last-Modified on every publish, so neither can be used; the SIZE half of the ETag can. Chromium, real index.html, 4 merges that did not touch the page:
   old 8 reloads, new 0. Hub only: vendor, owner and tenant pages still use the old rule (the vendor page's own ETag check has the same re-stamp problem).
2. `failure-reporter.js` badge: only the tab being looked at asks, all tabs share one answer for 5 minutes, opening Needs Attention clears it.
3. `worker.js` `sa2ReadToken`: each instance starts on a random one of the two Google accounts. It always started on the main one, so a burst across many
   instances got little from the second account.

Known gap: an edit that leaves a file exactly the same size is not noticed until the next change or a manual refresh.

## Pre-build gate
Shapes: ui, shared read path. C2 no cron. C3 anything the checker cannot tell falls back to the old reload. C9 no money, QuickBooks, login or message code. C17 no Sheet change.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261228-wasted-reads]** Regression rules:
1. Never use the GitHub Pages ETag or Last-Modified alone as "this page changed".
2. A reload for a new version happens at most once per version per tab, and never over unsaved work.
3. A background check in a shared script does nothing in a hidden tab, and shares its answer between tabs.
4. No random value at Worker load time; pick it inside a request.
Tests: `test/page-fresh-and-badge.test.mjs`, `test/deploy-reload-no-stampede.test.mjs`.
