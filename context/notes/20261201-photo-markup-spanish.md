# Photo markup in Spanish for the tenant request form — Dec 1 2026

## CURRENT
- Branch `fix/photo-markup-spanish-dec1`, cut from main. Gated: Brett merges.
- #631 (photo markup) left three English-only parts for a Spanish-speaking tenant. Fixed: (1) the buttons under each attached photo ("Mark up", "Marked", "Use original") and the "markup tool did not load" error now have entries in `tenant-i18n.js`; (2) `tenant.html` passed `lang: 'en'` to `rcMarkup.open` always, now it passes `es` when the tenant chose Spanish, so the drawing tool itself (which already had Spanish) opens in Spanish.
- Display only: nothing stored changes. English stays the default.
- Verified: `test/tenant-i18n.test.mjs` (new test for the four strings, English unchanged, language wired) and the full unit suite.
- NOT verified: on a phone with Spanish selected (not looked at).

## Pre-build gate
- No new feature; translation of existing strings. Same dictionary approach as #105.

## Late requests
- None.

## Silent-failure check
- No catches added or changed.

## FEATURE_LOG
**[FL-20261201-photo-markup-spanish]** Any new tenant-facing string built in JS (not static HTML) needs a `TENANT_ES` entry and any embedded tool must be given the tenant's language (`TLANG`).
