# Facebook Replies tile in Tools — Dec 28 2026 — PR into main, head `feat/facebook-replies-tile` (cut from main tip 2b84a12), merged: no

## CURRENT
**Status: built and tested locally, not staged (one static link on an admin-only page).** Brett (Dec 28 2026) wants his Facebook reply list one tap away from the Hub when he is out.
New tile "Facebook Replies" in Tools & Log, Daily work, just before Deliveries. It opens a private Claude page in a new tab. The page needs Brett's Claude sign-in; nobody else can open it.
The Hub holds no Facebook data: only the link is in this repo.
Tests: `test/devlog-tools.test.mjs` 342 checks passed; every test that reads index.html passed; `scripts/ui-check.mjs index.html` PASS at 412, 1366 and 1920 px.

## Pre-build gate
Shapes: `ui`. One link tile. No Worker, Sheet, money, login or message change. C9 SAFE. C6 admin page only.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261228-facebook-replies-tile]** Regression rule: Tools & Log has a "Facebook Replies" tile (`data-tool="facebook-replies"`) that opens the private Claude page in a new tab. If that page is ever replaced, change the link here and in the test.
Tests: `test/devlog-tools.test.mjs`.
