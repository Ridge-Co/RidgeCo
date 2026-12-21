# Checklist saves stop losing work (queue #451, Tracked items P1a) — Dec 21 2026 — PR into main, head `fix/checklist-merge`, merged: no

## CURRENT
**Status: built and tested, GATED: Brett merges.** Brief: Project doc `claude/tracked-items-brief-p1a-checklist-save-fix-dec15.md`. Claim Q-451.
Prerequisite for the rental setting and automatic plate lines (Project doc `claude/rental-class-and-auto-checklist-addendum-dec21.md`).

- Every checklist save now goes through one pure function, `mergeChecklist` (worker.js, above `saveChecklist`). Modes: `structure` (Hub edit, 3-way merge
  against what the page loaded), `resolve_open` ("Mark all resolved"), `progress` (vendor and share link: only the changed lines), and no mode (an old
  cached page sending the full list: forward changes only).
- A vendor can tick, untick and give a reason. A vendor can never add, rename, remove or reorder a line on any path.
- Vendor ticks and reasons always come from what is saved now, never from an older Hub page. Lines added while Brett was editing are kept.
- If Brett removes or rewords a line the vendor had worked on, he sees a message, and the audit row names the line.
- Every line gets a stable `id`; every other key on a line is kept (`parseChecklistItems` used to drop them). Copies of a job share no ids or photo proof.
- New reasons: "Ran out of time" and "Other" (a note is required), English and Spanish.
- `saveChecklist` reads fresh, writes, reads back. Unreadable stored list = refused (409) and reported, never overwritten. Unknown work order = 404 (it
  used to answer success). The role comes from the router, never from the request body.
- Pages still send the full list next to `changes`, because pages and Worker deploy minutes apart: the old Worker would have blanked the list without it.

**Verified:** full suite; `test/checklist-merge.test.mjs`; `test/manual-verify-checklist-merge-ui.mjs` (real pages and real save code, 412 and 1366 px, EN and ES);
Hub edit and Mark all resolved driven in a browser; ui-check on index, vendor and wo pages.
**Not verified:** a real vendor phone; an old cached vendor page on a real phone. Known limit: Sheets has no locking, so two saves within a fraction of a
second can still race (the read-back catches the loser). `test/manual-verify-wo-checklist-entry-ui.mjs` times out opening Edit WO on main too (not from this change).

Silent-failure check: forced a failed read, a write that did not stick, a failed read-back, a corrupt stored list and a missing list. Each returns an error or
a warning and files a report; none answers a plain success.

**Independent review (Dec 21): FAIL on the first version, ten findings, all fixed, each with a test.** The three that lost data: a new job with over 100 lines or one
very long line stored an empty list; a tick made while a save was on its way was lost; with the same words twice on a list saved before ids existed, the tick landed on the
wrong line. Also fixed: new page with an old Worker (Hub copy blanked after Mark all resolved; share link refused Complete), an old page contradicting what is saved, a line without its note held back the others, an unreadable page copy, camelCase money keys, and unconfirmed saves now shown.

Re-check of the fixes found one more loss (choosing "Other", being asked for a note, then adding it dropped the reason) and four smaller ones; all fixed and tested as
two-step flows. An old cached page that would take away a saved tick now gets a "reload" message; everything else it sent is saved.

Final independent check: PASS at 977035b. After it, one line was added (an old page replacing a saved note is now recorded too), covered by a unit test.
Staging: tested on TEST jobs WO-1221 and WO-1222 (deploys 21:50, 22:14 and 22:21 UTC): older Hub page kept the vendor's line, matching items, "Other" without a note, bad page copy.

## Pre-build gate
Shapes: `record` `list` `endpoint` `write` `role` `ui`. B1 Y, B5 Y (removed lines named in the audit row), B15 Y, B17 Y (two lines with the same words keep their own
state), B18 Y (refusals are per line), B25 Y (session role only), B26 Y, B32 Y, C3 to C5 Y, C7 Y (money keys stripped and reported), C9 GATED, C11 Y (old lines
without ids keep working), C12 no backfill, D1 (two reads plus the write), D2 Y. N: B4 hand reorder, B16 bulk.

## Late requests
None yet.

## FEATURE_LOG
- **Checklist saves merge, they never overwrite.** Any new code that changes `Work_Orders.Checklist` goes through `saveChecklist` / `mergeChecklist`; `/wo/admin-update`
  refuses a Checklist field. Reason codes live in `CHECKLIST_REASONS`; vendor.html, wo.html and index.html hold copies and a test checks they match.
- **When a page's request shape changes, the new page must stay safe against the old Worker** (they deploy minutes apart).
