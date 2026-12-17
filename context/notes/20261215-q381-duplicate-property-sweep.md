# Duplicate property sweep + safe merges (Tracked Service Items P0, queue #381) — 2026-12-15 — PR #740 into main, head `feat/q381-duplicate-property-sweep` (cut from main tip 3f8ac6e4), merged: no

## CURRENT
- Built on the branch, unit tests green locally (full suite). Staging twin PR #741 -> staging (test-only, NOT the path to main) is open but NOT merged:
  the building session was told never to merge any PR, so the staging checks (brief Done #8) are **not verified**. Whoever merges the twin runs them.
- What changed:
  - `GET /admin/duplicate-properties` (`adminDuplicateProperties` -> pure `propertyDuplicateSweep`) now loads once with `propertyMergeLoad(env, ['Config'])`
    (1 metadata read + 2 batch reads), counts references with the full `PROPERTY_REF_REGISTRY`, reports `unknown_columns`, proposes a keeper with a
    reason (active > QuickBooks-linked > most references > lower ID), embeds `plans[]` from the pure `propertyMergePlan` via `ppMergeView`, lists
    `hidden_unmerged[]` (Duplicate_Of set, Merge_Log empty, with counts and a plan into Duplicate_Of) and `ignored_groups[]`. No lockbox key; access-code
    values in conflicts/auto are replaced with "(hidden: access info)"; QuickBooks id shown as `qb_linked: yes|no`. Demo rows and already-merged rows are
    skipped. Inactive-but-unmerged rows ARE grouped (928 N Calvert ID 2 is inactive), but a group needs at least one active row.
    A read error returns 500 + `ppFail` P2 (never `duplicates: []`).
  - Registry: added Asset_Registry.Property_ID, PM_Enrollments.Property_ID, Receipt_Rules.Property_ID, Insp_Bookings.Hub_Property_ID (all confirmed in code
    to hold Properties IDs; staging PM_Enrollments row points at property 75, a Properties ID).
  - `POST /admin/merge-property` retired: `adminMergePropertyRetired` returns 410 with the brief's message and writes a FAILED Ops_Telemetry row
    `property_merge_old_path`. `PROPERTY_REFS` (old 9-tab list) removed. `/admin/merge-owner` untouched.
  - New `POST /admin/duplicate-properties/not-duplicate {ids, undo?}` (admin only) stores pairs in Config `DUP_PROPERTY_IGNORE` ("2+11,5+7"), reading Config
    directly (not fetchConfig, which answers {} on a failed read and would wipe the list), read back after writing.
  - index.html Dev Log "Find Duplicate Properties": new report UI; "Preview: move X into Y" opens property X on the Cleanup tab, then sets `PD.pick.merge=Y`
    and runs `pdMergePreview()`; "Not a duplicate" / "List again" buttons; old `mergeProperty()` and its "Do it" button removed. `openPropertyDetail` now returns
    its load promise; the picker keeps the current pick visible past the first 40 options.
- Prod today (read-only, OLD code): the sweep lists only three demo groups (1200 Fakeview Lane DP1A/DP2A, 48 Pretend Court DP1B/DP2B, 315 Sample Row DP1C/DP2C).
  928 N Calvert (IDs 2, 11) does not show because the old code skips inactive rows. The new code skips demo rows and includes inactive unmerged rows.
- Left open: brief 3E (after merge + deploy: run the new sweep read-only on prod, write the per-group report addendum and the Decision Inbox card);
  section 5 prod merges (Brett, one group at a time, Cleanup tab). Any new `unknown_columns` that the prod sweep shows must be registered or ignored in a follow-up.
- Branch policy checklist: PR #740 -> main; head `feat/q381-duplicate-property-sweep` cut from main tip 3f8ac6e4; staging twin PR #741 is
  test-only, not the path to main; merged: no; staging verified: no.

## FEATURE_LOG
**[FL-20261215-q381-dupsweep]** Duplicate property sweep uses the merge's own load and plan (no per-tab loop, full registry, unknown columns, keeper +
reason, per-group plans, hidden-but-unmerged list, Config `DUP_PROPERTY_IGNORE`), never returns an empty list on a read error, never outputs access codes.
Old `/admin/merge-property` answers 410 + FAILED telemetry. Regression rules: (1) every header constant with a property-ID column must be mapped in
`test/property-ref-registry.test.mjs` and be in `PROPERTY_REF_REGISTRY` or `PROPERTY_REF_IGNORE` (P1 must add SERVICE_ITEMS_HEADERS / SERVICE_QUEUE_HEADERS);
(2) the sweep output must never carry a lockbox key or code value. Tests: `test/property-duplicate-sweep.test.mjs`, `test/property-ref-registry.test.mjs`.

## Pre-build gate
Shapes: `record` `list` `endpoint` `write`. Answers as in brief section 8 (B3, B5, B15, B16, B17, B18, B28 n/a, B32, C3, C4, C5, C9 GATED, C12, C16, D1, D3 = Y;
B19 / B9-B14 = N, no customer output and no messages).
Overridden / builder calls: keeper prefers an ACTIVE row first (brief said QuickBooks, then refs, then lower ID; merging a live building into a hidden one
would be wrong). Inactive-but-unmerged rows are grouped (otherwise 928 N Calvert ID 2 is never found). Demo rows are skipped. Rows marked as a duplicate
are listed once, under hidden_unmerged, not also as an address group. Not-a-duplicate answers get a small admin endpoint + Hub button, because no session
can write prod Config.
Companion actions included: undo for "not a duplicate" (List again); retry button on a failed sweep; FAILED telemetry on the retired path.

## Silent-failure check
- Sweep read error or empty Properties read: 500 + `ppFail` P2; the Hub shows the error, says it is not "no duplicates", and offers Try again.
- Not-a-duplicate save: Config read throws instead of returning {}, write is read back; failure = 500 + `ppFail` P2 + toast + logError.
- Retired merge path: 410 + FAILED Ops_Telemetry row (which also reaches the failure ledger); telemetry being down still returns 410.
- Pre-pick: if the keeper cannot be picked in the Cleanup tab, a visible message says so (no silent wrong pick).

## Late requests
Validator fixes (independent review, Dec 15 2026, before Brett's merge), all on this PR with tests (`V1`-`V5` in `test/property-duplicate-sweep.test.mjs`):
1. `propertyMergePlan` blocks a merge INTO an inactive property ("The building you are merging into is turned off. Turn it back on first, or merge the other way.").
   Covers hidden_unmerged plans in the sweep and the Cleanup-tab preview/apply (apply returns 409, writes nothing).
2. Sweep hides more access columns (key code, keycode, combo, keypad, lockbox, any `_code` column) and never echoes free-text values (Notes, comments,
   description, instructions, issues): conflicts say "differs", auto values say "(text, not shown)".
3. `/admin/duplicate-properties/not-duplicate` refuses IDs that are not real properties (404) or contain a comma, plus sign or space (400); re-reads Config
   immediately before writing and applies the change on top of what is there, then reads back (a lost save is a visible 500 + P2).
4. Sweep and not-duplicate error handlers still return their plain 500 if `ppFail` itself throws.
5. Each merge plan warns (does not block) when both properties are enrolled in the same maintenance plan or list the same kind of equipment in the same unit.
Staging run (twin #749, TEST- properties 92/93/94/95): sweep, preview = plan (3 rows: Units, Work_Orders, PM_Enrollments), apply, re-sweep and the
inactive-target block all passed. Found and fixed: (6) WO_Templates.Targets (JSON [{p,u}], written by maintenance plans) was not re-pointed, so templates kept
posting to the hidden property; now registered with mode 'targets' (fails closed on an unreadable cell). (7) Asset_Recalls.Property_ID (new from #746) registered.
(8) The staging test token may call the retired /admin/merge-property (it changes nothing) so the 410 is provable. Fix twin: #750.
Not verifiable with the test token: an Asset_Registry row (/assets/save is admin-only); unit-tested only. Recurring_Templates.Property_IDs shows as an unknown
column on staging (no code writes it, 0 matches) and is left for Brett to name.
After #750 deployed: merging TEST 92 into 96 moved 8 rows incl. WO_Templates 2 (targets 92 -> 96); the staging token got the retired path's 410 (staging only).
Open findings for Brett: (a) a property merged BEFORE this fix keeps stale template targets (TEST 93 still listed); prod properties merged through the Cleanup tab
since Oct may have the same, and the merge refuses a second run on a merged property, so a small repair is needed. (b) /pm/enroll answered 500 "not saved"
on a Sheets quota error after it had already written the enrollment row (TEST property 97), without updating the templates: separate PM bug.
New gate default worth keeping: a merge/move target must be active; and any report that may be pasted around never repeats free-text or code columns.
