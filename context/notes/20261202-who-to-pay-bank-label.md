# Who To Pay: "QuickBooks Payments-Bank" reads as bank (ACH), not card — 2026-12-02 — re-cut of PR #281

## CURRENT
Re-applies the Oct 14 fix from PR #281 on current main (the old branch was 2,600 commits behind and conflicted). QuickBooks files the payment method "QuickBooks Payments-Bank" under Type CREDIT_CARD, so `classifyPaymentMethod` showed bank (ACH) customer payments as card payments on Who To Pay, with the wrong days-to-clear. A plain bank name is now tested before the Type check; names with a card word (credit, debit, card, Visa, Mastercard, Amex, Discover, PayPal) stay card, and a real QuickBooks card-charge object still wins.
Brett asked to keep #281 (Dec 2 2026). Display and clearing-estimate only: it changes no QuickBooks data, no amounts, no payment, and never blocks paying a vendor (the clearing indicator is informational).

## Pre-build gate
Shapes: `money` (reads QuickBooks payment methods to label a payment) plus `any` and C1-C17.
- Money items: n/a for writes (nothing written to QuickBooks or the Sheet; no amount changes). The label only changes which days-to-clear estimate shows.
- B-silent failure: unchanged; an unknown method still classifies as "other", never blank.
- GATED (QuickBooks-adjacent): Brett merges. Not self-merged.
Companion actions included: none needed.

## Verified
- test/who-to-pay-clearing.test.mjs: 97 passed (6 new checks); the new checks fail without the fix (confirmed).
- test/deposit-paid-who-to-pay.test.mjs 78 passed; test/who-to-pay-duplicate-guard.test.mjs 21 passed; test/pre-build-gate.test.mjs passed; node --check worker.js OK.
- BUILD_VERSION not edited (frozen base label per CLAUDE.md).
- Re-verified Dec 2 2026 ~11:45 AM ET after merging current main into the branch: who-to-pay-clearing 97, deposit-paid-who-to-pay 78, who-to-pay-duplicate-guard 21, pre-build-gate 299, all passed; node --check OK.
Not verified: a live Who To Pay row with a real "QuickBooks Payments-Bank" payment (check after deploy).

## Late requests
None.
