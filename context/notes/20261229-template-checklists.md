# Template checklists with a schedule per item (queue #467): 2026-12-29, branch `feat/template-checklists`, PR to main (GATED, Brett merges), merged: no
## CURRENT
Brett (Dec 29): "i want to have checklists by default with the ability to add items or subtract them from each work order plus the automated schedule we discussed where something that needs to be done once never appears again, something quarterly only appears quarterly and so on."
- **Live bug fixed:** the "From Template" picker was blank on every screen. `renderTemplatePicker` wrote to `#template-list`, and the Message Templates page has an element with the same id. The picker now has `#wo-template-list`.
- **Also fixed:** a template made for one owner was missing from the Hub's list (`/wo-templates?all=1`); a failed template save now says why; a failed load says so.
- **Templates hold a checklist.** Each item: every time, once, monthly, quarterly, twice a year, yearly. "Move these lines into the checklist" converts an old description.
- **Default lists.** A template can be added to every repair job (not landscaping, roofing or cleaning) or every job in its trade, for all or chosen customers.
- **New Work Order** fills in what is due once property, unit and trade are picked. Remove / + Add on each item, with the reason for each item left off.
- **Edit Work Order** has "Add from template". Adds to the end, never touches ticks or the description.
- **Recurring posts** carry only the items due.
How due is decided: `checklistPlan` (worker.js) reads the checklists on past work orders at that unit. No history tab. Ticks are dated by the server (`at` on the line).
Rules: early window 30 / 10 / 1 days (Sep 30). At most 3 scheduled work items per repair job, most overdue first, photos not counted (Dec 21). An open job holds its items. Not done = still due.
## Decisions made here (Brett can change any)
- "Not applicable" keeps an item off for its interval (one year for a one-time item). It does not change the property record.
- Queue #512's separate history tab is not needed for this; #450 / #511 / #512 can build on `rid`, `every`, `at`.
- On a recurring job an item goes to the visit nearest its due date (never more than a third of its interval early), so a late tick does not skip a turn.
- A copied template gets new item ids; items with the same words still share history.
## Independent review (Dec 29)
First pass FAILED with 8 findings (recurring items skipping turns after a late tick, copies sharing ids, + Add undone by a later change, a failed check keeping the last unit's items, a picked item capped, typing during the check, no fallback if the new file does not load, Cancel ignored during the check). Second pass found jobs posted ahead of their visit (Lead_Days) still skipping turns, plus two small typing / unit-change cases. All fixed with tests.
## Known gaps
- A monthly item ticked two weeks or more after its job posted can sit out the next visit (it was only just done).
- Jobs made outside the Hub form (tenant portal, email, text, voice) do not get the default list by themselves. Edit WO, Add from template, "Everything due here by default" adds it in one tap.
- A one-time item does not come back by itself when the appliance is replaced; use + Add. (#511)
- No Spanish for template items yet: they show as typed, like hand-typed lines.
- History is per unit; a building-wide item (roof) should be done on "Whole property" jobs.
## Pre-build gate
Shapes: `record list endpoint write ui job`. B1 edit after create: yes. B5 undo: nothing saved until Create / Save Changes. B16 bulk: paste a list. B17 duplicates: same words skipped. B18: nothing is blocked except Create pausing once to show items just filled in. B26 Spanish: N (above). C4: checklist saves already read back. C6: route is admin only, no money fields. C17: three columns on `WO_Templates` via `ensureColumns`.
Companion actions included: retry on every failed read; item counts in the picker and template list.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261229-template-checklists]** Regression rules: (1) element ids are unique: the picker draws in `wo-template-list`; (2) a one-time item ticked at a unit is never added there again by the Hub; (3) `at` is set only by the server and cleared on copies; (4) a checklist problem never stops a recurring post, and is reported; (5) an item Brett removed stays off that job when the trade changes; (6) adding from a template never touches a vendor's tick or the description; (7) a late tick never makes a recurring item skip a visit; (8) New and Edit Work Order open even if hub-checklist-plan.js fails to load.
