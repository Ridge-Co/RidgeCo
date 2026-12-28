# Who To Pay search finds jobs however the number is typed — Dec 28 2026 — PR into main, head `fix/who-to-pay-search` (cut from main tip cc405ae), merged: no

## CURRENT
**Status: built and tested against the live page and live rows in a private browser copy.** Brett (Dec 28 2026) could not find WO-1251 and WO-1276. Both were in the data
("PAY THE VENDOR", bills still open in QuickBooks). Typing `1251` worked in the copy; `WO 1251`, `invoice 1251`, `#1251` and `1251, 1276` all found nothing because the search
needed the exact phrase. New `payablesSearchMatch` ignores filler words, matches words in any order and accepts several numbers. Which of these he hit is not confirmed.
The redesign on `feat/who-to-pay-timeline` must carry this function over.
Also fixed: `_bulkWOMode is not defined`, logged from the Hub page at 3:19 PM the same day. `woCard` can run before the later script block that sets it has loaded
(slow page load), which stopped the work order list from drawing. It now reads `window._bulkWOMode`.

## Pre-build gate
Shapes: `ui`. Search only, no write, no QuickBooks change. C9 SAFE. C6 admin page only.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261228-who-to-pay-search]** Regression rule: a search by work order number works with or without WO, #, "invoice", spaces, or a second number.
Tests: `test/who-to-pay-search.test.mjs`.
