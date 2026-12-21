# Vendor Spanish never reaches the owner's invoice — Dec 20 2026 — branch `fix/vendor-invoice-english-dec20`, merged: no

Brett (Dec 20): "spanish from vendor invoice input is going to produce spanish on the final invoice as evidenced by WO 1308 Oscar Padilla. Needs to be translated so that i can check it, read it, and owner has english invoice. make it so that this happens on all invoices currently and going forward before i finalize invoice for wo 1308."

Cause: the vendor portal (`/time-entry/add`, `/vendor-bill/add`, `/vendor-bill/replace`) stored the vendor's "what I did" text as typed; only the shared-WO link (`woSharedBill`) translated it. The QuickBooks send translated it in memory only (`invoiceInputsEnglish`) and silently kept Spanish when the model call failed; the Hub screens (memo box, time list, v2 review card) showed Brett Spanish. WO-1308: bill 159 and time entries 90/91 hold the Spanish; the v2 bill description is the two visits joined, so the invoice line also printed every sentence twice.

## CURRENT
- **Stored English, original kept:** vendor invoice text that looks Spanish is saved as `[ES] <vendor words>\n[EN] <English>` at three moments: on save (`invoiceTextEnglishOnWrite`, router, the three routes above); when Brett opens the job's invoice builder (Hub `invEnsureEnglish` -> new admin route `POST /invoice-text/english {wo_id}`, once per job per page load, skips bills already in QuickBooks, reloads the bill and time sections); and on the invoice preview/send (`invoiceInputsEnglish(..., { persist: true })`, writes only the bill and its own entries). English text makes no model call.
- **Reads:** invoice builders read the English half (`englishOnly` / `enOnly`, unchanged); Hub time list and v2 review card show English with the original under it (`renderVendorText`); the vendor's v2 Job Log, invoice edit and truck stock show only their own words (`ownText`). The old non-v2 bill window in `vendor.html` is hash-pinned and untouched; it resends through `/vendor-bill/add`, which starts again from the `[ES]` half.
- **Preview:** ⚠ when vendor text still reads as Spanish after translation (blank, echoed or still-Spanish answers count as misses and are never cached), 🌐 when it translated. No send block (a word-list block stopped normal English invoices in review).
- **Brett's own receipts** on the invoice are translated in memory (`opts.receipts`), as are receipt lines inside the bill.
- **No repeated sentences:** `buildLaborDescription` (Worker) and `invComposeMemo` (Hub) skip a visit whose own words equal a whole line of the bill's own words.
- **Duplicate guards:** `findRecentDuplicate` compares fields on the vendor's own words, so a double tap with a different (or failed) translation is still caught. Translation runs at temperature 0 with a small per-isolate cache.
- Standalone bill invoice line reads the English half. Spanish word list gained the WO-1308 misspellings.
- Known behaviour: an edit posted to `/vendor-bill/add` or `/replace` always re-translates from the `[ES]` half (Brett's typed English there is not kept; `/vendor-bill/update` keeps text as sent). `/qb/repair-invoice` and the drift sweep translate in memory only and never write.

- **Staging run (Dec 20, twin #795, real model):** on TEST WO-1217 a vendor time entry posted with the WO-1308 wording was stored as `[ES] … [EN] TEST Toilet replacement check everything general filter and drain to make sure nothing is clogged`; the same post again answered `duplicate: true`; a TEST bill set to plain Spanish (the WO-1308 state) was fixed by `/invoice-text/english` (`translated: 1`); the invoice preview line read in English. `/invoice-text/english` on a non-TEST job was refused (403). Bill 29 restored afterwards. CI on #794: unit tests, UI check, branch policy, outside review green. Not verified: a real phone, production.

## Pre-build gate
Shapes: write money message(customer-facing invoice text) ui.
- B9 who sees it: owner (English), Brett (English + original), vendor (own words). B13 will it send: no new texts or emails.
- B15 history: the vendor's original stays in the `[ES]` half.
- B27 where else: single, combined and standalone send; Hub builder, memo box, time list, v2 review card; vendor Job Log. Not changed: `/receipt/add` (Receipts rows translated in memory at send).
- C9 GATED (customer-facing invoice wording, writes from the builder and send paths). Brett merges.
- C12 existing data: fixed when the job is opened in the invoice builder or previewed; no bulk backfill.
- Independent review (fresh agent, two rounds): first round found a send block that stopped normal English, a dedupe that only worked on a hand-made translation, no fix for existing rows, untranslated Receipts rows, a duplicate-guard gap; all fixed and re-verified. Second round items (short English counted as Spanish, repeated toasts, unrelated entries in the count, cache dropped on outage, Store fallback) fixed.

## Late requests
(none yet)

## FEATURE_LOG
**[FL-20261220-vendor-invoice-english]** Vendor Spanish invoice text stored as [ES]/[EN] on save, on opening the invoice builder and on preview; preview warns on a miss; visits already in the bill description are not repeated; duplicate guards compare the vendor's words. Regression rules: customer-facing readers of Invoice_Description / Truck_Desc resolve tags (englishOnly / enOnly); `invoiceInputsEnglish` writes only with `{ persist: true }` (send paths). Tests: `test/vendor-invoice-english.test.mjs`, `test/estimate-translation.test.mjs`.

## Silent-failure check
Every miss is reported: on save and in the builder route as P2 `softFail` (and a red toast in the builder); in the preview as a ⚠ line; a failed save of the English as P2 (invoice still English). One `silent-ok`: an unreadable Receipts_JSON in the pre-pass (buildInvoiceLines parses it again and reports P1). `node scripts/silent-failure-lint.mjs`: pass, none new. Full unit suite: 640 pass; 1 fail `crew-checklist` also fails on main (pre-existing).
