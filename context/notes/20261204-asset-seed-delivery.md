# Seed the appliance registry from deliveries (queue #264) - Dec 4 2026 - head `feat/asset-seed-delivery`, cut from main tip 1aa25b6, PR number in the PR itself, merged: no

## CURRENT
**Status: built and unit-tested (including the real intake path), NOT verified on staging or production. Risk class SAFE per the brief (additive writes to the isolated Asset_Registry tab plus one appended note line; no money, QuickBooks, personal data, auth or sends), but it touches the delivery email path and the manual delivery save, so the PR waits for the risk check and Brett's call.**

- PR -> `main` (head `feat/asset-seed-delivery`, cut from main tip 1aa25b6). No staging twin opened in this overnight run.
- BUILD_VERSION untouched. No temp or nudge commits on staging.

**What it does:** the first time a delivery becomes `Delivered` (the watcher email, or a manual save in deliveries.html) ONE unconfirmed row is added to `Asset_Registry`: Kind from `Item_Type`, Brand / Model split from `New_Make_Model` (known brands, word boundary, GE / LG case-sensitive), `Warranty_Start` = the delivery date, `Source = delivery:<Deliveries.ID>`, `Confirmed_By` blank, Notes = store + order number only. The delivery's `Delivery_Notes` gains ONE line: `Registry: seeded <id>` / `linked to asset <id>` / `skipped: <reason>` / `failed: <reason>`. Repeats write nothing (`already`). Same kind + brand + model already in the unit = linked, no twin. A different brand of the same kind: new row, old row stays active, new row's Notes says `may replace asset <id>`. Config `asset_seed_from_delivery = FALSE` turns it off. `POST /assets/seed-from-deliveries {preview_only, limit}` (admin only) is the back-fill and the retry path.

**Decisions taken (brief defaults, nobody to ask):** (1) old same-kind appliance: flag only, never auto-replace; (2) install date = delivery date; (3) no deliveries.html line (follow-up).

**Tests:** new `test/asset-seed-delivery.test.mjs` (107 checks: mapper for every label and brand, seed / already / link / replace flag / every skip reason / switch / four forced failures / failure of the report and the note / preview writes nothing / apply idempotent / limit / staging TEST- only / manual path / source tripwires); `test/delivery-email-intake.test.mjs` extended (the REAL intake seeds once, later emails add nothing). asset-registry (64), house-style and silent-failure lints green.

**Not verified:** staging or production; the auth boundary of the new route against real role tokens; a real Home Depot / Lowe's "delivered" email; the live Sheet read-back (unit tests use an in-memory fake).

**Needs a human (Brett):** (1) merge; (2) before any apply: run `POST /assets/seed-from-deliveries {"preview_only":true}` and eyeball it, then apply with `limit:5` and read the created rows; (3) optional later: show "In registry: <Brand Model>" on the deliveries.html card.

**Silent-failure check:** the seed never throws into the intake or the manual save; any failure (write refused, silent drop, read-back mismatch, Properties / Deliveries unreadable) gives telemetry Success FALSE, a P2 Needs Attention report naming the delivery, a `Registry: failed` note, and a warning in the intake answer; if the report or the note write ALSO fail, the warning says so. A `failed` row is retried by the back-fill route. The one deliberate swallow (unreadable update response on the manual path) means no seed and carries `// silent-ok`.

## Pre-build gate
Shapes: `record` `write` `endpoint` `external`. Nobody was available to ask (scheduled run), so every item took its default or the safer option.

Items that are N (known gaps):
- B27 Where else will he look: N. The result shows in the delivery's notes and the registry only; no deliveries.html card line yet (follow-up).
- B31 Settings, not constants: partly. One switch (`asset_seed_from_delivery`); the kind map and the 25-per-call back-fill cap are constants.
- B20 Voice dictation: n/a (no new input).
- D11 Secret: n/a (no new secret).

Defaults taken: flag-only on a possible replacement; delivery date as install date; ON when the Config key is absent.

Companion actions included: undo (set the switch FALSE; seeded rows are identifiable by `Source` starting `delivery:` and can be set `Active = FALSE`); duplicates (Source idempotency, `assetFindDuplicate`, two-mailbox and claim rules respected: only the winning run seeds, never a stale email or a dry run); C1 no texts (nothing sends); C3 silent-failure line above; C4 write read back by id and compared field by field before "seeded"; C5 fail closed (any doubt = nothing written, reported); C6 no owner-facing surface; C7 no names, phones, addresses or codes stored (Notes = store + order number); C8 branch, PR into main, BUILD_VERSION untouched; C9 not GATED by the guardrail list (isolated tab, no schema change to an existing tab: the v1 Deliveries columns were dropped for that reason); C10 reuses `fiNormalizeEquipment`, `assetFindDuplicate`, `assetRows`, `deliveryNoteAppend`, `updateRowVerified`; C11 safe start (switch default ON per the brief; an unknown or blank Config value never blocks); C12 existing rows are never edited, back-fill never overwrites; C13 Brett's steps above; C14 nothing asked of Brett that a tool can check; C15 no SMS, no AI; C16 the back-fill is its own gated step (preview, then `limit:5`, then read back); C17 no new columns, one shared `assetEnsureTab` (no new `ensureTab` call site).

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261204-asset-seed-delivery]** Registry seeded from deliveries. Regression rules:
1. **The seed never changes what the delivery did.** Both call sites (email intake hook, `deliveryUpdateSeeding`) are inside try/catch and the seed reports its own failures; the intake answer, status, Brett text, tenant notice and calendar are exactly as before.
2. **One delivery, at most one registry row, forever:** `Source = delivery:<ID>` is the idempotency key (active or not); a unit that already holds the appliance is linked, not duplicated.
3. **Never edit or deactivate an existing registry row from a delivery** (replacement is a note on the NEW row only).
4. **No new columns on Deliveries or Asset_Registry;** the note line is the only trace on the delivery, written once per distinct line.
5. **The route `/assets/seed-from-deliveries` stays admin-only:** never in PUBLIC_PATHS, ROLE_SCOPES, HUB_PROD_WRITE_PATHS or HUB_TEST_WRITE_PATHS (a test pins it).
6. **One `ensureTab(ASSET_TAB)` call site** (`assetEnsureTab`); the house-style ratchet counts them.
Tests: `test/asset-seed-delivery.test.mjs`, `test/delivery-email-intake.test.mjs`.
