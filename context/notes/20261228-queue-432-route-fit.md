# Queue #432: inspection route planning Phase 1 of 4, "Best fit" slot ranking — Dec 28 2026 — branch `queue-432-route-fit` (cut from main tip 3c81344), PR: NOT OPENED (see CURRENT), merged: no

## CURRENT
**Status: built and tested on the branch; PR not opened by the nightly runner because the risk check answers GATED while 5 GATED PRs already wait on Brett.**

- Partner booking page (`inspect-book.html`): each day that has a time adding 10 minutes of driving or less shows a "Best fit for Brett's route" row first, and the same times carry a "Best fit" tag in the full list. Days with no such time look exactly as before. "approximate today" shows when drive times are estimates.
- `worker.js`: `INSP_NEAR_MIN` (10, Config override), `inspSlotFit` (added driving for one slot), `inspNearMin`, `inspSlotsOut`. `/insp-book/slots` and both `slot_taken` answers tag each slot with `fit_kind` (`near`, `adds`, `open_day`) and say `drive_estimated`. Partners never get minutes, addresses or titles of Brett's other stops. Brett's request email gets one line "Adds about N min of driving (best fit)". The line is email text only (`rec._fit_line`, set after the sheet row is saved; no column).
- Which slots are offered is unchanged (`inspComputeSlots` untouched; a test compares the list before and after).
- Tests: `test/insp-booking.test.mjs` 218 passed (new: fit cases a to g, threshold, Config override, slot list identical, partner output carries `fit_kind` only, helper used on all three routes, line never written to the sheet). Related suites green: appointment-shift, insp-book-wo-optional, fi-visit-bookings, insp-reopen-block, quota-calm, ui-check, portal-money-firewall, pre-build-gate. `node scripts/ui-check.mjs inspect-book.html`: PASS. Screenshots at 412 and 1366 with a mocked slots answer: Best fit row first, picking from either row selects the same time, no sideways scroll.
- Risk check run locally on the real diff with the Hub's own `queueRiskGuard`: GATED, one rule, "moves or calculates money" on the 5-minute rounding line in `inspSlotFit` (`/ 5`). This is a false positive (minutes of driving, no money). Not reworded to get past it (builder-lessons). Brett or a live session can open the PR and tap it through, or approve a reworded constant.
- NOT verified: staging (not run: PR not opened, staging holds one branch); a real `/insp-book/slots` call on production or staging; Brett's real email body; the page against a real answer in a phone browser; key-office leg is not counted in Phase 1.
- Phase 2 to 4 (batch optimizer, `Cal_Event_Classes`, jobs and store stops) not started: 1 of 4 phases built.

## Pre-build gate
Shapes: `ui` `endpoint`. No `write` (no new sheet write), no `money`, no `message` (one text line added to an email that already goes only to Brett).
Items that are N (known gaps): B31 Settings not constants: partly (`INSP_NEAR_MIN` has a Config override; the 5-minute rounding is a constant); B27 Where else will he look: N (only the partner page and Brett's request email show it, not the approval card or the Hub inspection list); key-office leg not counted.
Defaults taken (brief section 7): Q1 partners see only a "Best fit" tag, never minutes; Q2 near threshold 10 minutes, Config `INSP_NEAR_MIN`; Q3 the pack rule (30 minutes) is not changed.
Companion actions included: Config kill-switch-like override (`INSP_NEAR_MIN` 0 hides almost every tag); approximate wording when Routes is down; privacy test on the partner response.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261228-queue-432]** Inspection route planning Phase 1: Best fit ranking. Regression rules: 1. The offered slot list (count, times, order) never changes because of ranking; `fit` is attached on a copy after `inspComputeSlots`. 2. The partner response carries `fit_kind` only: no minutes, no neighbour address or title (`inspSlotOut`, test pins it). 3. The page builds the Best fit row from slot indexes and never reorders `state.slots`, so picking either row books the same time. 4. The added-driving line in Brett's email is text only, set after `addRow`, never a column. 5. No new Sheet read in the booking flow (`inspSlotFit` uses the busy and drive data `inspAvailability` already has). Tests: `test/insp-booking.test.mjs`.
