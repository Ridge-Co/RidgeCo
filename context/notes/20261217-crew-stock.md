# Crew Pages Phase 1b part 1: stock, reorder and "full circle" search - Dec 17 2026 - PR into main, head `feat/crew-stock` (cut from main tip d611efc), merged: no

## CURRENT
**Status: built and tested locally; PR open for Brett (GATED: texts Brett, writes to the Tasks app, schema change on the crew store).**
Plan: Crew Pages Context Pack v1.1 decisions 23-29, plus Brett's Dec 17 3:34 PM ask: searching "toilet paper" must show its spots, the guest restock
standard ("3 fresh rolls in each bathroom TP basket under the sinks"), when to reorder and the item's tracker, "making it full circle".

**What it adds**
- `crew-store.js`: tables `items` and `stock_log`; `sites.shop_list` (added by a guarded ALTER, safe on the live store). One item record = name + search
  words + group, counted or level (Full/Half/Low/Empty), unit, reorder-at / full, critical flag, where used + restock standard, backup spot and overstock
  spot (location records at the same site), stores (name + optional https link), notes, live count with who/when. The COUNT is what is in backup +
  overstock (Pack 23: "out" means the backup is out).
- Pure rules `stockState` / `stockOneMoreUse` (Pack 24 colours; almost full = 75% of the way from reorder-at to full; grey after 14 days unchecked).
- Crew page: new **Stock** tab (red items first under "Needs reorder", then by group; meter + colour + amount + restock standard). Tap = item card with
  everything about it, a count stepper, "I took one out to refill" (-1 from backup) and Full/Half/Low/Empty for level items. ONE search box (Stock and
  Where things are) matches items by name, search words, group, where used, restock standard, notes and spot names, and shows the item cards plus their
  backup/overstock spots; every spot card lists the items kept there. No store links or prices on crew pages.
- Worker: `POST /crew/c/stock` (link checked like every crew route). A CRITICAL item turning red texts Brett once per red spell (`strSendBrett`;
  physical-world rule); a failed text un-marks it so the next count tries again, plus a P1 ledger row. The 6 PM `crew_daily_summary` job first pushes
  red items to the site's Tasks-app list (default "<short name> Shopping", set per place in admin) as the agent, ONE task per red spell
  (`shop_task_id`); a missing list = task with no list titled "<list>: <item>" and a line in the email. The email gains a **Reorder** section.
- Crew admin: **Stock + reorder** tab: "To order" grouped by first store with links (red + "one more use"), "no backup spot set" nudge, item editor,
  Brett's own count (after an order arrives). Places form gains the Tasks-list name. Bulk seed route `item/bulk` (spots by name) for Claude.

## Pre-build gate
- Grepped FEATURE_LOG for crew/str/tasks agent rules: portal no-money rule (no prices/links on crew pages: met), no cron (rides the existing 6 PM job),
  texts to Brett only for physical-world problems (critical stock only), no silent failures (every tap shows Saved or the reason).

## Late requests
- Checklist restock steps will be generated from the same restock standards (Phase 1b part 2), so one edit changes checklist, search and stock card.
- Offline queue for taps (Pack 37) not built: a tap with no signal shows "Not saved. Check your signal and try again."

## FEATURE_LOG
- 2026-12-17 crew stock: an item's count = backup + overstock on hand; red = count <= reorder-at; a critical item texts Brett once per red spell;
  red items reach the Tasks shopping list once per red spell from the 6 PM job; crew pages never show store links or prices.
