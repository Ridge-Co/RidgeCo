# Replacement Outlook, Phase 1 of 4 (queue #162) — 2026-12-17 — PR into main (number is in the PR title "queue #162"), head `feat/queue-162-replacement-outlook-p1` (cut from main tip 81b0515), merged: no

## Pre-build gate
Shapes: `list` `ui` `endpoint` (read-only, admin only). Nobody was available to ask (scheduled run), so every item took its default or the safer option; the defaults are under "Decisions I made" in the PR.

Items that are N (known gaps):
- B4 Reorder by hand: N. Not shown to a customer; the order is fixed (band, then oldest first).
- B16 Bulk: N. Read-only page, no bulk action to preview.
- B20 Voice dictation: N. No free-text box (number inputs and two selects only).
- B26 Spanish: N. Brett-only page (the brief says so).
- B28 Search, filter, sort: partly. Owner and property filters, groups collapse ("Later" starts collapsed); no free-text search and no column sort yet.
- D1 Sheets reads: partly. One `fetchTabs` batch (Asset_Registry, Properties, Units) plus one Config read per page load, so two Sheets reads, not one; both are served from the shared 6 s tab cache when another call just read them.
- D2 Verify re-read under quota: the life-numbers save re-reads by reloading the page data; if that re-read fails the toast says "sent but NOT confirmed", never "saved".

Defaults taken (brief questions 1-7): no dollar figures anywhere; Brett's own life table in Config key `asset_life_years` with round starting numbers I chose (refrigerator 9-13, range 13-15, dishwasher 8-10, washer 8-12, dryer 10-13, water heater 6-12, furnace 15-25, boiler 25-40, central A/C 7-15, heat pump 10-15; no outside chart copied; Brett should check them); unknown age shown as "Age unknown, check at next visit" and never guessed from a serial; the 10 kinds above count, any other kind lands in "No life number set"; Brett only (no owner surface in this phase); the "estimates, not a guarantee or an inspection" line is on the page; #145 Phase 1 is already live (Asset_Registry in worker.js), so no dependency wait.

Overridden from the brief because a repo test says otherwise: the brief had the endpoint read the Owners tab, but `test/asset-registry.test.mjs` forbids any owner/phone/email read inside the asset block, so owners are IDs only and the page resolves names.
Overridden from the brief because live code differs: the brief assumed #145's column names; the live `ASSET_HEADERS` has `Year`, `Warranty_Start`, `Kind`, `Property_ID`, `Unit_ID`, `Source`, `Active`, and the page uses those. Brief is 31 days old; targets re-checked against live code.

Companion actions included: loading, empty and retry-able error states (a failed read is never "none"); a banner for orphaned rows, unreadable years and bad life entries (and a Success=FALSE telemetry row for a bad setting); phone first (412px, 44px taps, 16px inputs, cards in an auto-fill grid); the settings editor reads back after save; C2 no cron and no scheduler row; C3 silent-failure line in the PR; C4 write re-read (only write is the existing `/config/set`); C5 fail-closed (read failure = error, not empty); C6 no owner surface, no money; C7 no serial, phone, email or owner name leaves the endpoint (it returns owner IDs; the page looks names up in the owners the Hub already loaded, and the existing asset-registry guard that bans the owner tab inside the asset block still passes); C9 not in PUBLIC_PATHS, ROLE_SCOPES or any write allow-list; C11 no switch needed, read-only; C12 no data touched; C13 Brett's manual steps: none (optional: set your life numbers); C15 no AI, no SMS; C17 no new columns, no ensureTab.

## Late requests

## CURRENT
Phase 1 of 4 built: `GET /assets/outlook?owner_id=&property_id=` (admin only, read-only), the Hub page "Replacement Outlook" (tile under Daily work, `showPage('asset-outlook')`), and the life-numbers editor (writes Config `asset_life_years` through the existing `POST /config/set`). New test `test/asset-outlook.test.mjs`; `test/devlog-tools.test.mjs` lists the new tile.
NOT built (3 of 4 left): Phase 2 bring-in from past inspections and deliveries plus coverage line; Phase 3 owner Planning tab and printable page (GATED, owner-facing); Phase 4 quote button, yearly email, repair-or-replace hint (GATED).
Not verified: no staging run and no live data read in the cloud session (the nightly runner cannot reach the page in a browser with Brett's admin code); the page was exercised in tests with the real functions against a fake Sheets and a DOM stub, and with ui-check screenshots where noted in the PR.
Branch policy: PR into main; head cut from main 81b0515; no staging twin opened by the runner.

## FEATURE_LOG
**[FL-20261217-asset-outlook-p1]** Replacement Outlook (queue #162 Phase 1). `assetLifeTable(raw)` parses Config `asset_life_years` (`kind:low-high`, bad entries ignored one by one and reported, starter values for ten kinds); `assetInstallYear(row, thisYear)` uses the first 4-digit year in `Year`, else the year of `Warranty_Start`, else unknown, never the serial; `assetBand(age, life)`: past = age over the high number, soon = window opens within 2 years or is open, mid = 3 to 5 years, later = more, plus `unknown_age` and `no_life`. `assetOutlook` does one `fetchTabs` batch plus one Config read, never writes, never returns serial, phone, email or money. Regression rules: the route stays out of PUBLIC_PATHS, ROLE_SCOPES and every write allow-list; "Age unknown" is its own visible group and is never guessed; a Sheets failure is a loud 500 with a Retry button, never an empty list; the page must not add cost or price. Tests: `test/asset-outlook.test.mjs` (band edges, unknown age, bad config, filters, role gate, single read, no write).
