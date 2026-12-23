# Queue #386: self-test PIN finding names the row, never the PIN — 2026-12-22 — branch `fix/queue-386-selftest-pin-reason` (cut from main tip e9b1ec1), PR to main (number in the PR), merged: no
## CURRENT
The daily self-test is red because one check, `pin_format_and_dedup`, finds a real bad or duplicate login PIN on a live people tab (39 of 40 checks pass; the harness is fine). Its failure reason used to print the PIN itself, and that text is copied into Selftest_Results.Failures_JSON, the self-test digest email and Deploy_Gate.Failures_JSON. Now `selftestCheckPinFormatAndDedup` says which row to fix and what to do ("Vendors V-12: login PIN is not 3 letters + 5 digits. Reset that person's PIN from their page." / "Tenants T-40 and Owners O-7 share one login PIN but have different phone numbers. Reset one of them.") and returns plain lists `bad_rows` and `dupe_rows` (tab + ID only, capped at 10). Detection (`ok`, `bad_format_count`, `duplicate_count`, `mirrored_count`, the PIN regex and the by-design mirror rule) is byte-for-byte unchanged. No phone number is returned either.
The self-test STAYS RED until the row it names gets a new PIN. After this merges, the next 7 AM self-test digest names the row. This PR does not write to Vendors, Owners, Owner_Users or Tenants and changes no PIN. This covers the cause of #335 (same check): close #335 with this one.
Verified: new block in `test/selftest.test.mjs` (planted PINs "ABC12345" and "zz1" never appear in `JSON.stringify(result)`, reason names tab and ID, mirrored same-phone PINs still pass, counts unchanged, lists capped); mutation check (putting the old `PIN "..."` text back fails 2 checks); demo-slots, selftest-slice, deploy-gate, silent-failure-lint, house-style-lint; full suite on the PR head (see PR).
NOT verified: a staging POST /selftest (pure function, tests only); old Selftest_Results / Deploy_Gate rows that already hold a PIN are NOT scrubbed (live-sheet edit, follow-up row for Brett).
## Pre-build gate
Shapes: `read`, `message` (the digest wording). Nobody was available to ask (scheduled run), so every item took its default.
Items that are N (known gaps):
- Fix the bad PIN row itself: N. A login-credential write on a live people tab is GATED and Brett's hand.
- Scrub PINs already stored in old Selftest_Results / Deploy_Gate rows: N. Live-sheet edit; follow-up row.
- Make the finding green: N on purpose. It is a real sign-in risk and stays red.
Defaults taken (brief questions): no row fix; finding stays red; no scrub of old rows.
Standing parameters: C2 no cron; C3 silent-failure line in the PR; C17 no ensureColumns/ensureTab; no money, QuickBooks, text or portal change; no ui change.
Companion actions included: the example in the reason names tab and ID only; no phone numbers returned; lists capped at 10 so a bad tab cannot flood the digest.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261222-q386-selftest-pin-reason]** A self-test finding about login PINs names the row (tab and ID) and the next step and never contains a PIN value or phone number. Regression rules: (1) the reason, `bad_rows` and `dupe_rows` never hold a PIN; (2) detection and the by-design same-phone mirror rule are not loosened; (3) the check stays red until a human resets the named PIN.
