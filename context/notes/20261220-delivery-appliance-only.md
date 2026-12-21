# Deliveries: appliance-only (ignore receipts, Walmart, non-appliance orders; quiet unsure; cleanup) - Dec 20 2026 - PR #TBD into main, head `fix/delivery-appliance-only-dec20` (cut from main tip 467a6bb), merged: no

## CURRENT
**Status: built and tested locally (GATED: changes who gets texted, cancels calendar events and queued tenant texts). PR open, NOT merged, nothing deployed, production untouched.**
Spec: DELIVERY_APPLIANCE_ONLY_BUILD_BRIEF_v1.1. Brett's rules (Dec 20 2026): (1) appliance = refrigerator, freezer, range/stove/wall oven/cooktop, dishwasher, clothes washer, clothes dryer,
over-the-range or built-in microwave, water heater, range hood (countertop/compact/portable microwaves are not); (2) not an appliance = ignored quietly (no row, no text, no WO, no calendar, no tenant text);
(3) unsure = a Needs Review row, no text, no calendar, no tenant text, no WO; (4) cleanup retires the junk, leaves Delivered alone, lists anything that may be a real appliance.

What changed
- `deliveryApplianceVerdict(subject, flat, scan, p)` (pure, DELIVERY-EMAIL-PURE block), called inside `deliveryParseEmail` after the item scan. `p.appliance_verdict / appliance_why / appliance_item`.
  Order: receipt subject -> appliance word (by regex flag) -> strong phrases -> model number + brand within 60 chars (`DEP.applianceModelPrefixes`) -> Walmart -> product line named -> bare receipt -> order number = unsure.
- `DEP.items` carry an appliance flag; new `Range hood` (before range, hidden from the range regex) and `Freezer` labels; hardware / portable-microwave noise words; water-heater and hood brands in `DEP.brands`.
- `deliveryEmailIntake`: new `Delivery_Ignored` tab (one record per order, or per message when there is no order number) so follow-ups and the second mailbox stay quiet with no telemetry;
  not_appliance -> ignored; unsure -> Needs Review row with no text (lowest-id-wins rival check); an unsure row is promoted only by an email that names an appliance, retired by an email that names a
  non-appliance product, otherwise only noted; appliance rows behave as before; the park branch texts only for appliance rows. Every response, dry runs included, carries `appliance_verdict` / `appliance_why`.
- `POST /admin/delivery-retire-non-appliance` (WORKER_SECRET only, dry run unless `dry_run === false`, idempotent): retires Walmart rows and not_appliance rows in Needs Review / Ordered / Scheduled / Window-Set / En-Route /
  Approaching, cancels their calendar events and held `delivery_tenant_notice` queue rows, remembers them in `Delivery_Ignored`, lists `check` (unsure / appliance), `flag_wos` (email-watcher WOs, never changed) and `untouched_delivered`.
- `mqSendQueuedRow` skips a held `delivery_tenant_notice` whose delivery (matched by WO id) is inactive, for the sweep and the manual release alike.
- `deliveries.html`: Range hood and Freezer in the item list, "Not an appliance" button on unsure rows, "Clean up non-appliance rows" button (dry-run preview, then Confirm).
- Tests: new `test/delivery-appliance-gate.test.mjs` (85 checks); `deliveryApplianceVerdict` added to the pure-block return list in `delivery-email-intake` and `delivery-job-po-prep`; fixture inputs got an appliance line (see PR body).
Not verified: nothing run against production or staging. Real Lowe's formats were read from three real emails (receipt.lowes.com receipts start 2029..., notifications.lowes.com orders are #30090...).
BUILD_VERSION is frozen (Oct 21 2026 rule, a branch-policy guard fails a PR that edits it), so it was NOT bumped; GET /version stamps itself at deploy.
Post-merge: deploy, GET /deliveries, press "Clean up non-appliance rows" (dry run), confirm the list with Brett, then Confirm.

## Pre-build gate
Shapes: `record list message schedule endpoint write`.
- B1 edit after create: Y (Edit still works; Item_Type can be set on an unsure row, which makes it an appliance row).
- B5 undo: N for the cleanup (rows are set Active FALSE, not deleted, so restorable by hand in the sheet); texts cannot be unsent.
- B7 dependents: Y (calendar event cancelled, held tenant notice skipped; WOs are only flagged, never changed).
- B9 who hears: Brett only; unsure and not-appliance rows text nobody.
- B16 bulk: Y (cleanup previews every row and needs one Confirm); N: no per-row leave-out checkbox (the preview lists everything, `check` rows are never retired).
- B17 duplicates: Y (lowest id wins for two mailboxes; one Delivery_Ignored record per order).
Companion actions included: Hub button for the cleanup, "Not an appliance" button, Range hood / Freezer in the item list.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261220-delivery-appliance-only]** The delivery watcher files APPLIANCE deliveries only. Regression rules: (1) never text Brett for a not_appliance or unsure email; (2) a not_appliance order is remembered in
`Delivery_Ignored` and its follow-ups write nothing and log nothing; (3) an unsure row is promoted only by an email that names an appliance; (4) an existing active appliance row keeps today's behaviour even for item-less follow-ups;
(5) the cleanup never touches Delivered / Cancelled rows or work orders and is WORKER_SECRET only; (6) the model-number prefixes live in `DEP.applianceModelPrefixes` (tune there). Tests: `test/delivery-appliance-gate.test.mjs`, `test/delivery-email-intake.test.mjs`.
