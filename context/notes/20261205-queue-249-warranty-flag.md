# WARRANTY FLAG, PHASE 1 of 2 (queue #249) — Dec 5 2026 — re-cut Dec 12 2026 as head `feat/queue-249-warranty-flag-v2` (cut from main tip 04b0c01, after #719/#720/#727), replaces PR #722, merged: no

## CURRENT
**Status: built, unit-tested, waiting for Brett's merge. Nobody merges it for him: it edits `index.html` (the admin work-order screen, next to the assign-vendor / estimate flow) and `worker.js` `/assets/save`, so it stays at pr_open.**

- **Dec 12 2026 re-cut:** PR #722 went into conflict with main once #720 (queue #264, seed the registry from Delivered deliveries) merged; both appended new functions at the end of the ASSET block in `worker.js`. Resolution keeps both, unchanged: #264's delivery-seed functions first, then #249's warranty functions, both before `ASSET-BLOCK-END`. `assetSave` keeps #264's `assetEnsureTab(env)` call plus #249's warranty validation, store and read-back. One cosmetic change: the accent-stripping regex in `assetKindsForText` is written as `[̀-ͯ]` instead of the literal combining characters (same meaning). Full suite (553 tests) passed locally on the combined code before the re-cut. #722 is closed in favor of the new PR.
- Interplay with #264, checked: a registry row seeded from a delivery gets `Warranty_Start` (the delivery date) but no `Warranty_Months`, so `assetWarrantyStatus` treats it as `unknown` and shows no banner. That is the fail-closed behaviour by design; a seeded row needs its months filled in before the banner can show.
- Built overnight by the nightly runner (queue row #249, Brett moved it back to queued Dec 3). The earlier blocker is gone: #145's registry (`Asset_Registry`, `/assets/save`, `/assets/list`) is in main.
- **Phase 1 of 2 (steps 1 to 3 of 6 in the brief):**
  1. `worker.js` (inside the existing ASSET block): pure `assetWarrantyStatus`, `assetKindsForText` (English + Spanish words), `assetIsoDate`, `assetAddMonths`, `assetWarrantyInput`; new read-only `GET /assets/warranty-check?wo_id=` (or `?property_id=&unit_id=`), admin only; `/assets/save` now accepts and validates the optional pair `warranty_start` + `warranty_months` (both or neither, 1 to 240 months) and reads both back.
  2. `index.html`: one amber notice at the top of the admin work-order detail ("May be under warranty ... Verify before a paid repair."), with loading, empty (nothing), and error + Retry states. It warns only; no button commits anything.
- **Left for Phase 2 (3 of 6 steps):** the same notice above the assign-vendor and approve-estimate buttons, "Mark checked" with one audit line and Undo, the warranty fields in an asset edit form (there is still no registry screen), and the same notice on `scope-creator.html`. Also still open: only `/assets/save` writes `Warranty_Months`, so the banner stays invisible until assets are saved with both dates.
- Not merged. BUILD_VERSION untouched. Original staging twin (test-only, NOT the path to main): PR #723 -> `staging`, merged Dec 5 2026 (staging deploy `bf98d0b8`, deployed_at 2026-12-06T03:31:34Z). On staging, read with the test token: `GET /assets/warranty-check?property_id=1` answered `ok:true, count 0` (empty registry); `?wo_id=NOPE-TEST` answered 404 `wo_not_found`. That proves the route is deployed and wired; the test token cannot write registry rows, so the covered/expired paths were NOT exercised on staging (only in the unit tests). The re-cut was not re-deployed to staging.
- The queue risk check labels this PR GATED (it matched the words QuickBooks, token and SMS in this note and in the test file, not in the product code). Brett merges either way.

**Tests:** new `test/asset-warranty.test.mjs` (64 checks: date math incl. month ends and leap day, kind guess table incl. Spanish, endpoint scope and filtering, nothing written, registry-read failure throws, save validation, auth tripwires, banner states). `test/asset-registry.test.mjs` and #264's seed tests still green on the combined code.

**NOT verified:** the banner inside the real WO detail modal in a browser against live data (screenshots are of the notice rendered alone at 412 and 1366 px, plus the standard `ui-check` page pass); production; any real asset row (the registry is empty or nearly so today).

**Needs a human:** merge when happy. Nothing else (no secret, no JOBS row, no Config key). To see the notice, save one asset with `warranty_start` and `warranty_months` through `/assets/save`.

## Pre-build gate
Shapes: `ui` `endpoint` `write` `record` (read-only route plus two optional fields on an existing write). Scheduled run, nobody to ask: every item took its default or the safer option.

Items that are N (known gaps):
- B5 Undo: n/a for the read-only notice; "Mark checked" with Undo is Phase 2.
- B20 Voice dictation: n/a, no text input in Phase 1.
- B27 Where else will he look: N. Only the admin WO detail shows it; the assign-vendor / approve-estimate moments and `scope-creator.html` are Phase 2.
- B31 Settings, not constants: N. The 240-month cap and the Eastern-time day boundary are constants.
- B18 Warn, don't block: Y. It warns and never blocks (emergency dispatch).
- No data-entry screen: N. Warranty dates can only be stored through `/assets/save` until #145 Phase 2 adds a registry screen.

Defaults taken (brief questions 1 to 4): warn only; admin only (no vendor, owner or tenant surface changes); no default warranty length (blank = no banner); steps 1 to 3 now, the rest once at least 20 assets exist.
Decisions I made: covered through the anniversary day itself (wider reminder beats a missed one); month-end dates clamp (Jan 31 + 1 month = Feb 28); a read of a missing registry tab is an empty list, a failed read is an error shown with Retry, never "no warranty".

Standing parameters: C1 no texts. C2 no cron, no new job. C3 silent-failure line: a failed check shows "Could not check warranty" + Retry; a failed save is a typed 4xx/5xx with nothing written; failures of the route land in Ops_Telemetry through the existing `assetRoute` wrapper. C4 save re-reads and compares both new columns. C5 fail-closed on money-adjacent side (unknown dates = no banner, never a false "covered"; check failing = visible error). C6 no owner-facing change. C7 serial shown as last 4 only, admin only, no codes. C8 branch + staging twin + Brett merges, BUILD_VERSION untouched. C9 not GATED by class (no money, QuickBooks, PII, auth, schema or write-list change; the two columns already existed) but hand-checked by Brett because it edits the admin WO screen. C10 reuses `assetRows`, `assetRoute`, `FI_EQUIP_KINDS`. C11 blank cells = unknown = nothing shown; deploy changes nothing by itself. C12 no backfill. C13 no manual steps. C14 nothing to check by hand that a tool could. C15 no SMS, no AI call (deterministic words). C16 no data repair. C17 columns resolved by header name; no ensureTab added (the existing save already ensures its own tab).

Companion actions included: loading, empty and retry-able error states; phone first (412 px, 44 px Retry, no sideways scroll); duplicate-fetch guard (a stale response for a WO you already left is dropped); the retry bypasses the short GET cache; the route writes nothing and logs nothing on success (no extra Sheets write per WO open); one extra registry read per WO open, cached by the existing tab cache.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261205-queue-249-warranty-flag]** Warranty flag, Phase 1. Regression rules:
1. **`unknown` is never "covered".** A blank, malformed or out-of-range `Warranty_Start` / `Warranty_Months` gives `unknown` and no banner; today's date unreadable gives `unknown`. Covered runs through the anniversary day inclusive.
2. **`/assets/warranty-check` is read-only and admin-only.** Not in `PUBLIC_PATHS`, `ROLE_SCOPES`, `HUB_PROD_WRITE_PATHS`; a test pins all three. It returns the last 4 of a serial, never the whole serial.
3. **A failed registry read throws** (typed 500 through `assetRoute`, shown on screen with Retry). A missing registry tab is an empty list. Never turn a failure into "no warranty".
4. **`/assets/save` takes both warranty fields or neither** and validates them before any write; the read-back compares both columns.
5. **The notice warns; it never blocks, and no button on it commits anything.** Phase 2 adds Mark checked.
6. **If the registry columns are renamed**, update `assetWarrantyStatus` and the `ASSET_HEADERS` together; the test builds the sheet from the real headers.
Tests: `test/asset-warranty.test.mjs`.
