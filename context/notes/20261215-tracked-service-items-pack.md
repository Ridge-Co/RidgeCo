# Context Pack: Tracked Service Items (library, equipment, waiting list, due engine) — Dec 15 2026

Risk: **GATED** (Phase 2 changes the Complete/billing gate; vendor-facing text). Gate shapes: `record` `list` `ui` `endpoint` `write` `photo` `role` `money-adjacent`. Size: **L**, phases P0-P5. Approach B approved by Brett Dec 15 2026. Status: reader-checked against main Dec 15 (section 11) and **APPROVED by Brett Dec 15 2026, 1:39 PM ET**. Next: brett-brief -> phase briefs. Depends on the vendor job-page rework (`context/notes/20261215-vendor-job-page-pack.md`) shipping before the P2 gate turns on. Mirror: Continuous Improvement project `claude/tracked-service-items-context-pack-dec15.md`. Item list: project `claude/maintenance-package-items-intervals-dec15.md`.
Supersedes the Sept 30 MAINTENANCE_PACKAGES_SERVICE_TRACKING_BUILD_BRIEF v1.0 (never committed). Where section 4's "Carried from Sep 30" reason list differs from section 11 D1, D1 wins.

## 1. Goal and why
One place in the Hub to keep a flexible, growing list of tracked jobs (preventive maintenance and anything recurring or one-off: appliances first, but also gutters, detectors, etc.) that Brett can pick onto any work order. Each item remembers when it was last done at the property / unit / appliance, so nothing is repeated early or overbilled, and nothing slips. Items adjust to what each unit actually has (no dishwasher = no dishwasher items). Purpose: turn a 1-2 hour visit into a fuller visit that adds real value for the customer (service delivery + repeat revenue), and keep safety items (e.g. a dryer booster fan) on schedule. Long-term: auto-posting and an agent running dispatch with a vendor decision matrix (not built now; design must not block it).

## 2. Who and where
Brett (Hub, Chromebook and phone) builds lists and picks items. Vendors (phone, English and Spanish) tick items in the vendor portal. Owners see nothing new until P5 (history, never cost). Tenants: no change.

## 3. What exists (reuse)
- `WO_Snippets` (ID, Name, Text, Active) + `/wo-snippets`, `/wo-snippet/add|update`.
- `WO_Templates` + `RECUR_TEMPLATE_COLS`, seasonal pack (OFF), PM Plans (`PM_Plans`, `PM_Enrollments`, PR 627).
- `Asset_Registry` (`ASSET_HEADERS`) + `/assets/read-nameplate`, delivery seeding (PR 720), warranty flag (PR 731).
- WO `Checklist` JSON `{t,done,code,why,d}`; `/wo/checklist` -> `saveChecklist`; `checklistGateResponse`; Hub quick-add/paste.
- `vendor-job-order.js`, `vendor-i18n.js`, background uploads.

## 4. Decisions
STATED:
- S1 One item list is the single source; snippets, WO templates, PM Plans and seasonal visits all point at it (converted once).
- S2 Packages = named groups with default-on picks; owners/properties can have default packages that are recommended.
- S3 "Save to list" from any WO checklist line (asks interval, category, scope; proposed values); that job counts as first done.
- S4 Item fields: name, Spanish text, category (appliance / exterior / HVAC / plumbing / safety / general), scope (property / unit / equipment), equipment kind required, interval, photo required, "counts as" link, trade, optional season window, grace period, estimated minutes.
- S5 Unit- or property-specific items (e.g. 928 N Calvert St apt 2F dryer vent booster fan, 6 months, due now).
- S6 Required (safety) flag: owner settings cannot opt out or drop it.
- S7 Default interval annual; plate photos and one-time items once per appliance until replaced. Dryer vent package item and seasonal dryer vent visit are mutually exclusive: whichever is done satisfies both for the cycle.
- S8 Unit walkthrough records equipment presence. Yes = plate photo (feeds Asset_Registry); No = photo of the spot. Auto-added to the first job at any unit with unknown equipment (default ON per owner), also on demand.
- S9 "Not present" impossible when equipment is known present. On unknown equipment a vendor No = "reported missing", waits for Brett's one-tap confirm (review list with photo); items keep returning until confirmed. Later evidence of the equipment corrects the unit and flags the vendor's report.
- S10 Waiting list: one-off items (e.g. 928 N Calvert entry-foyer spring door stop) sit on the property or unit until the next WO there.
- S11 New WO at a property shows "N items waiting here" (one-offs + due items for any unit in the building), overdue/safety pre-ticked, not-due unticked; Brett confirms. Recommend-only now; auto-post later.
- S12 Overdue tiers: rides along only until the grace period ends (default 90 days, per item; safety default 30, booster fan 60), then red and recommended as its own WO. Standalone WO always optional.
- S13 Due view: due / never done by item, package, owner; Create WO per property; bulk create with preview.
- S14 Per-item Spanish translated once on save, stored, editable.
- S15 Import WO-1305 (and WO-1232 if completed) results once tracking ships, matched by line text, review before saving.
- S16 Owner-portal service history (no cost) later.
- Carried from Sep 30: three scopes; early windows 30 / 10 / 1 days; appliance replaced button; not-done stays due; completion date starts the interval; item -> owner -> property settings; empty price field per applied item; snippets converted as "always allowed, log only"; edits reach not-started open WOs, in-progress only flagged; no backfill except S15.
DEFAULT: no cron; nothing fails silently; recommend-only; vendors/owners never see cost; Spanish on everything vendor-facing; GATED PRs merged by Brett; free tiers only.
MY CALL: checklist lines gain `item_id`, `scope_key`, `applied_id`. Presence lives in `Asset_Registry` (new Presence column: present / absent / reported_missing; unknown = no row). Property-level history keyed property + blank unit. History credited only to the WO where the vendor ticked; `woDupResetChecklist` copies earn nothing.

## 5. Hard lines and non-goals
No auto-posting, no money moves, no new texts, nothing hidden from Brett. Non-goals: dispatch agent, vendor decision matrix, fixed package pricing, owner package sign-up. Anti-goals: vendors clearing required items by claiming absence; drifting parallel lists.

## 6. Failure looks like
Items logged done without the work (no photo where required); duplicate property records splitting history (928 N Calvert St is IDs 2 and 11); not-done items silently dropping off; Due view empty because a read failed (must show an error); conversion losing text; Spanish missing; waiting list growing unseen.

## 7. Approaches
A (extend snippets) rejected; **B (one tracked-item system, phased) chosen**; C (templates/PM Plans as core) rejected.

## 8. Phases and done looks like
- P0 data fix: duplicate-property sweep (`adminDuplicateProperties`), merge 928 N Calvert (2 and 11) with Brett's OK per merge.
- P1a checklist save fix (prerequisite): `parseChecklistItems` keeps unknown keys; `saveChecklist` merges server-side by stable id; Hub `checklistFromText` and vendor `persistChecklist` stop dropping fields/progress; vendor saves limited to tick + reason + photo (D3).
- P1 library + presence + waiting list: Service_Items, Service_Packages, Service_Queue; Presence on Asset_Registry; library screen; Add from list / Save to list; seeds (Dec 15 list, equipment list, booster fan, door stop).
- P2 tracking + gate (GATED): Service_Log from vendor ticks; not-present rules; walkthrough; reported-missing review; photo rule D4; WO-1305 import.
- P3 due engine: tiers; waiting-here prompt; Due view; bulk create with preview.
- P4 settings + conversion: overrides, default packages; Checklist column on WO_Templates and `recurPostWO`; convert snippets, templates, PM Plans, seasonal visits; dryer-vent exclusivity covers PM_Enrollments posts.
- P5 later: owner history, auto-post, dispatch agent.
Tests: property item done on one unit counts for the building; one-time item absent next issue at that unit, present at another; replaced appliance brings one-time items back; Complete and billing refused while unresolved; not-done reappears; no "not present"/na when equipment known present or item is safety; reported-missing keeps returning until confirmed; later plate photo flips a confirmed-absent unit and flags; tier boundaries; dryer vent clears the seasonal visit; safety item can't be removed by owner setting; property beats owner beats item; Due view read failure shows an error.

## Pre-build gate
Planning pack only (no code in this PR). Shapes for the build: `record` `list` `ui` `endpoint` `write` `photo` `role` `money-adjacent`; GATED. Each phase brief (P0, P1a, P1) carries its own gate walk; see Continuous Improvement project `claude/tracked-items-brief-*-dec15.md`.

## 9. Words
Items / the list, package, waiting list / waiting here, walkthrough, required (safety), reported missing, Due view, ride along.

## 10. Open items and manual steps
Vendor job-page rework must ship first. Brett: approve P0 merges, merge P2 and any GATED PR, set grace periods on safety items.

## 11. Reader check (Dec 15, against main)
- `parseChecklistItems` strips keys other than `{t,done,code,why,d}`.
- Worker enforces resolve-every-line for vendors on Complete/Pending Invoice and vendor bill add; Hub callers exempt; any reason code resolves.
- No per-item photo requirement exists yet.
- `saveChecklist` is a blind overwrite; Hub edits lose vendor ticks on edited lines; a stale vendor page can overwrite Brett's additions.
- Reason codes today: na, separate, estimate, access, parts (EN + ES, feed invoice exclusions).
- New tabs join existing batched reads (`hubBootstrap`, `vendorWorkorders`).
- Property merge re-points 26 columns; new history tabs must be added to it.
Brett's calls (decided Dec 15):
- D1 Keep na, separate, estimate, access, parts; add "ran out of time" and "other", with Spanish.
- D2 na blocked on safety lines and on lines whose equipment is known present.
- D3 Vendor checklist saves limited to tick + reason (+ photo); only Brett adds/removes lines.
- D4 Photo-required line: vendor may mark "no photo" + reason and still enter the bill; Brett then chooses approve as-is or send back (vendor returns and adds the photo before the bill can be paid). Nothing auto-rejected.
- Standing: Spanish on everything vendor-facing, always.
