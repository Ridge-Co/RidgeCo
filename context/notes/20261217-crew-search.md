# Crew page: search on "Where things are" - Dec 17 2026 - PR into main, head `feat/crew-search`, merged: no

## CURRENT
Brett Dec 17 3:34 PM: a cleaner should type "toilet paper" and see every place it is kept. This adds a search box at the top of the crew page's
"Where things are" tab. Every typed word must appear (any order) in a spot's name or contents; a trailing plural "s" is forgiven. While typing
only the list redraws, so the box keeps focus. Front-end only (crew/index.html), no Worker change, no data change, codes untouched.
Phase 1b extends the same search to stock items (keep-on-hand standard per use spot, backup/overstock spots, reorder-at/full, link to the item).
Tested: crew-worker, rc-ui and pre-build-gate tests pass; ui-check crew/index.html PASS; phone-width Playwright run: typing keeps focus,
"toilet papers" finds the spot, a no-match shows a plain message.

## Pre-build gate
Shape: ui. SAFE (no money, codes, personal data or logins). Strings added to the STRINGS table for later translation.

## Late requests
None.

## FEATURE_LOG
**[FL-20261217-crew-search]** Crew page search filters locations client-side by name + contents; it must never search or show code values
(codes are not in the page payload).
