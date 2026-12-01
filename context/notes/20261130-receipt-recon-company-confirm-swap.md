# 2026-11-30 receipt-recon-company-confirm-swap (follow-up to PR 667)

## CURRENT
Brett tried PR 667 live: the pickers show, but a card suggested as a business expense (BMORE / 1864) still showed "Confirm as business expense" next to a second "Bill to this work order" button, so it did not behave like a normal card, and every open receipt is a business-expense card so there was no normal card to compare with. Fix (receipt-reconciler.html only): the card's one main button follows the work order. No work order chosen: "Confirm as business expense". A work order chosen (dropdown or typed): that button hides and the normal "Confirm" appears and bills the work order. Clearing the work order brings the expense button back. `syncCompanyButtons` runs from `checkManualWo`, which already fires on every work-order change.

Tests: `test/receipt-reconciler-accuracy-ui.test.mjs` (swap both ways, posts the picked WO), `scripts/ui-check.mjs receipt-reconciler.html`.

## Pre-build gate
Shapes: `ui`. Page-only follow-up to PR 667; no Worker change. All defaults from the parent notes apply. Companion actions: none. Silent-failure check: no catch added.

## Late requests
(none)

## FEATURE_LOG
Rule: on a suggested-business-expense card the main button follows the work order picker: blank = business expense, chosen = normal Confirm.
