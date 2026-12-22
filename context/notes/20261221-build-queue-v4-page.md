# Build Queue v4, PR B of 3: the page ("Clear these", groups, bulk Done / Yes / Merge) — Dec 21 2026 — PR into main, head `feat/build-queue-v4-page` (cut from main tip 8ddabda), merged: no

## CURRENT
**Status: built, browser-tested (150/150 checks in `test/manual-verify-queue-v4-ui.mjs`, real Chrome, every Hub call mocked), `scripts/ui-check.mjs
proposals.html` PASS (small text 4 -> 0, fixed column 1 -> 0, no-wrap chips 1 -> 0). GATED: Brett merges (it adds bulk Merge).** Needs PR A (#807)
for live data; on a Hub without PR A the page falls back to the old read and says the decision cards could not be loaded. Brief: Project doc
`claude/build-queue-v4-clear-these-context-pack-dec21.md`.

What changes on `proposals.html`:
- **Read:** `GET /ops-queue?view=page` (every open row + 30 days of finished ones, no briefs, steps with ticks). The header shows "N older finished
  items not shown" instead of the old "cut off at 400" toast. A Hub that ignores `view` gets the old `?all=1` read.
- **"Clear these"** is the first group on Needs you: Decision Inbox cards (open, or answered with steps left) + every Turn on item + every item
  blocked on Brett + plans. The old Turn on group is gone (its rows are here); Decide keeps stuck rows and refused merges; Approve keeps proposals
  and briefs. Each card: what changes, "Blocked by:" / "What is left:", the steps with 44px tick boxes and how each is checked ("Claude checks: ..." or
  "You confirm this one"), a reopen note in red when the verifier reopened a step, Details collapsed. No steps yet = "Steps being written" and no
  Done (Q2). All ticked = "Claude checks the ones it can on the next run" (Q1).
- **Decision cards:** Yes / No / More info (with a note). Class C (money, QuickBooks, personal data, logins): Yes or No opens a confirm line first and
  sends `confirm:true`. An answered card says "You said yes. Claude carries it out on the next hourly run." Stuck cards say why. Banners when the
  cards cannot be read (with Try again), have never been mirrored, or were last mirrored over 3 hours ago.
- **Groups on every tab:** Business > Impact area headers (Brett's fixed order, Untagged last; no second heading when nothing in a business has an
  impact tag), collapsible, remembered per device (localStorage `prop_folds`, try/catch), a collapsed header shows its count and stuck count.
  All groups start open. **Move to group** (Business + Impact) on every open queue item's detail; decision cards take their group from the inbox.
- **Filters:** Business filter added. Waiting on me and Stuck include decision cards (cards are always waiting on Brett; stuck per Q7 from the Hub).
  Stage / risk / tag filters are queue-only, so they hide cards.
- **Bulk bar:** Done (ticks every step left; items with no steps are named in the result), Answer Yes (decision cards only; refused with the reason if
  any queue item, any class C card, or any card already being carried out is selected), Merge (opens a confirm screen: every PR, gated or unchecked ones
  flagged, chain order "Waits for #N", a later chain PR picked without its first is listed as "Not sent ... select it too"; the one tap sends them in
  order with each one's `merge_after`). The bar shows only the actions that fit the selection. Set safe / gated / pin / close leave decision cards alone and say so.
- **Chains:** a later PR in a chain shows a disabled "Merge #N first" button and an amber line saying to select both.
- The sync runs on every load and passes each PR's base branch, so the Hub files open PRs with no queue row (PR A).

Tests: `test/manual-verify-queue-v3-ui.mjs` renamed to `test/manual-verify-queue-v4-ui.mjs` (it runs against the same page). Changed expectations
(flagged): the Needs you groups are now Clear these | Merge | Decide | Approve (3,4,3,5 on the old fixture), the blocked-on-you row and the plan moved
to Clear these, and the Turn on row with no steps no longer has a Done button (it used to write stage done with no steps; Q2 says no blank Done).
The group-count helper now reads only section headers. Added 46 checks (section 6). `CHROME_PATH` lets it use an installed Chrome.

NOT verified: against the live Hub (needs PR A merged, then a real mirror run from PR C); the real 412px S23 and the Chromebook by hand.

Checklist (BRANCH_POLICY): PR into main from `feat/build-queue-v4-page` (this note). No staging twin: the page reads `?staging` from its own URL
and the browser test covers it with mocks; once PR A is on staging, open `proposals.html?staging` to see it live.

## Pre-build gate
Shapes: `ui` `list` `write`. Brief answered Q1-Q8 + 2 review questions; defaults for the rest.
- B1 Edit after create: Y. Untick a step, change a decision answer until it is carried out, Move to group.
- B5 Undo: Y. Untick; Cancel merge per PR; a page answer is replaced by a newer one until the helper applies it.
- B9 Who hears: nobody is texted. Every result shows per row on the page; failures go through report() and toast with Try again.
- B16 Bulk: Y. Done, Answer Yes, Merge, plus the existing Safe / Gated / Pin / Close.
- B19 Preview first: Y for Merge (confirm screen lists and flags every PR). Class C answers need their own confirm.
- B26 Spanish: n/a (Brett only).
- B27 Where else he looks: the Decision Inbox in chat still works; answers on the page reach it within about an hour.
- C1 Texts: none. C6/C7: no cost or price shown anywhere new.
- DESIGN.md: 44px targets (step rows, group headers, buttons), nothing under 13px, no sideways scroll at 412 / 900 / 1366 / 1920.
Companion actions included: Move to group, stuck counts on collapsed headers, plain refusals for mixed selections, fallback to the old read.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261221-build-queue-v4-page]** Build Queue page: "Clear these" section (decision cards + Turn on / blocked-on-you / plan items with step tick
boxes), Business > Impact collapsible groups on every tab (collapse remembered per device), Business filter, bulk Done / Answer Yes / Merge with a confirm
screen and chain order, locked later-chain PRs, Move to group, left-out count in the header. Regression rules: (1) a tick sends one step (or "all"),
never the whole list; (2) bulk Answer Yes never includes a class C card or a queue item; (3) no Done button on an item with no steps; (4) the bulk
Merge tap is the only OK per PR and the screen lists every PR it covers; (5) the page never hides an active row behind a cut-off. Tests:
`test/manual-verify-queue-v4-ui.mjs` (150 checks), `scripts/ui-check.mjs proposals.html`.
