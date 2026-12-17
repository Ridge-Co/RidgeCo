# Build Queue v3, PR B: the page and the rename — Dec 17 2026 — PR into main, head `feat/queue-v3-page`, merged: no

## CURRENT
- `proposals.html` (file name kept so bookmarks and links work) is now the **Build Queue**: tabs Needs you (Merge, Turn on, Decide, Approve) | Proposals (stage review only, "not yet approved") | In progress | Done (snoozed list collapsed inside it).
- Desktop (1101px and up): the 5-column board is gone; one list row per item with a detail pane on the right. 700-1100px: one full-width list, detail opens inline. Phone: same tabs, cards collapsed to the impact line, tap to expand.
- Every card and detail leads with "What changes:" (Plain_Impact, falling back to Impact, then Title). Problem, First step, risk reason, technical impact and the build brief sit in a collapsed Details.
- Buttons: Merge (writes `merge_requested:true` through guarded(), then shows "Merge requested — merges within about 15 minutes if the check is still green" plus Cancel), Turn on > Done (stage done, note "turned on by Brett"), Send back, Snooze (default 21 days), Close. Approve defaults to Safe; "Decide for me" is gone; the weekly review approves as SAFE.
- "May overlap", "Looks already built" and the Scout "covered" side list are gone from the page (Dup_Of and Shipped_Match are still written by the Worker, never shown). An Overlap_Verdict, if set, shows as a plain line.
- Renamed everywhere it is linked: 24 nav dropdowns, the Hub tool button, Command Center link. "Signed proposals" untouched.
- Works with or without PR A's new columns (Kind, Plain_Impact, Merge_Requested_At, Merge_Result, PR_Verdict, Overlap_Verdict, Risk_Reason). Merge needs PR A deployed: until then the Worker refuses the unknown field and the page shows the error with Try again.
- Tests: new `test/build-queue-links.test.mjs`; `test/manual-verify-queue-v3-ui.mjs` (98 checks at 412/900/1366/1920) replaces the v2 UI test on purpose; two page pins in `test/queue-v2.test.mjs` updated on purpose (Safe default, new button labels).
- NOT verified: staging, real queue data, the real Merge round trip (the merge helper is a later phase).
- Checklist (context/BRANCH_POLICY_v1.0.md): PR into main, head feat/queue-v3-page, no staging twin touched.

## Pre-build gate
Shapes: ui, list, write. C9: GATED because it adds a Merge control (a Brett-only queue write that leads to merging money/QuickBooks PRs). No money math, texts or sign-in code changed. Phone first at 412, 44px targets, nothing under 13px, no pop-ups, every write guarded() with Try again, failures reported through report(). Rolled back by reverting the PR; the file name is unchanged so nothing else breaks.

## Late requests
Brett, 13:38: rename without breaking navigation, so every link to the page was relabelled and a test guards it.

## FEATURE_LOG
**[FL-20261217-build-queue-v3-page]** proposals.html is the Build Queue: tabs, one list on desktop, impact-first cards, Merge / Turn on / Send back / Close, snooze 21 days, Approve defaults to Safe, no "maybe" overlap wording. Every link to it is labelled "Build Queue" (`test/build-queue-links.test.mjs`). Regression rules: no 5-column board, no text under 13px, no "May overlap", Approve never defaults to GATED, every write through guarded(). Tests: `test/manual-verify-queue-v3-ui.mjs`, `test/build-queue-links.test.mjs`, `test/queue-v2.test.mjs`.
