# Hub design check back to baseline (index.html) — Dec 1 2026

## CURRENT
- Branch `fix/index-lint-dec1`, cut from main. Gated: Brett merges.
- Main's `index.html` failed the UI check (baseline 23 wide-tracking, 99 native dialogs; main had 26 and 100) after #604, #627 and #629 merged. Every PR touching `index.html` (649, 619, 616) failed it too.
- Fix 1: `.btn` letter-spacing 0.05em -> 0.04em (the detector flags 0.05em and above; the change is not visible on a phone). Wide-tracking goes 26 -> 3, well under the baseline of 23.
- Fix 2: the PM Plans "End" button no longer opens a browser confirm box. First tap arms it ("Tap again to end", resets after 4 seconds), second tap ends the plan. Ending is reversible (Restore), same as before. Native dialogs 100 -> 99.
- Verified: `node scripts/ui-check.mjs --require-detector index.html` FAIL -> PASS (tiny-text 36, undersized-ui-text 23, all-caps-body 7, pulsing-dot 1, all unchanged); full unit suite. Baseline file NOT edited.
- NOT verified: the two-tap End on a phone; look at the 412 screenshot of the Plans screen.

## Pre-build gate
- Style/behaviour-preserving cleanup, no new feature. Reused the tap-twice idea instead of a new dialog part.

## Late requests
- None.

## Silent-failure check
- `pmEndTap` calls the existing `pmSetStatus`, which already reports failures (pmWrite). No catches added.

## FEATURE_LOG
**[FL-20261201-index-design-check]** `.btn` tracking must stay below 0.05em (detector `wide-tracking`); new destructive-but-reversible buttons use tap-twice, not `confirm()` (ui-check native_dialog ratchet).
