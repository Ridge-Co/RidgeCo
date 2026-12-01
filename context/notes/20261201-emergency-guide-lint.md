# Emergency guide: remove the side stripe so the design check passes — Dec 1 2026

## CURRENT
- Branch `fix/emergency-guide-lint-dec1`, cut from main. Gated: Brett merges.
- `tenant.html` emergency guide (from #633) used a 3px colored left border, which the design detector (impeccable 4.9.2) flags as `side-tab`. Baseline is 0, so every PR touching `tenant.html` failed the UI check (seen on #632). Now a full 1px danger border on the `#fdecea` tint, same as `.msg.error`. Text and `data-notranslate` unchanged.
- Verified: `node scripts/ui-check.mjs --require-detector tenant.html` went from FAIL (side-tab 0 -> 1) to PASS; `test/emergency-guide.test.mjs` passes. Baseline not raised.
- Screenshots 412/1366/1920 taken; the guide sits inside the request modal, so the page shots do not show it. Not looked at on a phone yet.

## Pre-build gate
- Style-only change, no new feature. No new parts or colors: reuses the `.msg.error` look.

## Late requests
- None.

## Silent-failure check
- No code paths touched; markup style attribute only.

## FEATURE_LOG
**[FL-20261201-emergency-guide-lint]** The tenant emergency guide must not use a one-sided colored border (detector `side-tab`); use a full border. `ui-check-baseline.json` unchanged.
