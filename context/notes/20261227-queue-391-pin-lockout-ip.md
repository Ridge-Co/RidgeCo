# QUEUE #391: PIN logins lock per caller address, owners must give their first name, an unreadable lockout sheet refuses sign-in (GATED, Brett merges)

## CURRENT
**Status: built and tested offline, waiting for Brett's merge. GATED (login gate for tenants, vendors and owners), so no session merges it.**

- PR -> `main` (number is in the PR itself; the runner reports it to the queue). Head `fix/queue-391-pin-lockout-ip`, cut from main tip b4b8ecd8.
- Security sweep Q4 2026, finding S-2. Nightly runner, Dec 27 2026.
- Not verified on staging by this run (see the PR body, "Not verified").

**What changed**
1. `PIN_Lockout` now also counts wrong PINs per caller address (key `ip:<address>`, 10 failures in an hour lock that address for 15 minutes). The row is updated in place, so random guesses no longer add a row each.
2. The per-PIN row (4 wrong tries, 5 minutes, as before) counts only when the PIN belongs to a real active account and the name was wrong.
3. Every main owner signs in with PIN + first name (before, only demo owners did). Name = `First_Name`, or the first word of `Company` when `First_Name` is blank. An owner with neither still gets in on the PIN and files one P2 failure report.
4. One shared `pinNameMatches`: exact name, or a prefix of at least 3 letters. One or two letters no longer sign a tenant, vendor or owner in.
5. If `PIN_Lockout` cannot be read, the sign-in is refused with 503 "Sign-in is busy right now" (P0 report kept) instead of being let through.

**Targets:** `worker.js` `checkPinLockout`, `recordPinFailure`, `pinLookup`, `pinNameMatches`, `pinCallerIp`, `tenantByPin`, `ownerByPin`, `vendorByPin`, the three router lines; `vendor.html` (busy message in English and Spanish).
**Tests:** new `test/pin-lockout-ip.test.mjs` (37 checks, real router over a fake Sheets); `test/auth-session-pin-failure-reports.test.mjs` assertion changed on purpose (fail closed). Fixture-only updates: `test/_demo-world.mjs`, `test/demo-hub-screen.test.mjs`, `test/demo-slots.test.mjs` gained an empty `PIN_Lockout` tab (their fake Sheets had none, which used to be let through and is now a 503).
**Missing tab:** a Sheet with no `PIN_Lockout` tab now refuses portal sign-in (503 busy) instead of letting it through. The live Sheet has the tab; a brand-new or staging Sheet without it would show "busy" until the tab exists (the first wrong PIN also needs it to count).
**Vendor page:** the Worker's 503 carries `error_es`; vendor.html shows both (no English literal in the page, so `test/vendor-spanish.test.mjs` stays green).

## Pre-build gate
Shapes: `endpoint` `role` `write` `external` (no job, no message, no money).
Items that are N (known gaps):
- B15 History and reason: N. Lockout rows keep count and lock time only; no who/old/new log. It is a throttle, not a record.
- B26 Spanish: partly. Only the new busy message is bilingual (vendor.html). The older English-only login errors ("Account locked...", "PIN not found") stay as they were; not in this brief.
- B31 Settings, not constants: N. 10 tries, 15 minutes and the 60 minute window are constants next to `PIN_MAX_ATTEMPTS`.
- C5 fail-open or fail-closed: decided FAIL CLOSED for the three portal sign-ins (Brett's First_Step). The share-link lock (`share:<wo>`) still fails open: it ignores `unavailable`. Left alone on purpose, not in this brief.
- D1 Sheets reads: no change, still one read of `PIN_Lockout` per check and one more per failure.
Defaults taken (every open question in the brief took its recommended default): Q1 fail closed with 503; Q2 3 letter prefix minimum; Q3 10 failures lock an address for 15 minutes and a success does not clear it; Q4 no clean-up of old one-guess rows in this PR; Q5 no per-address limiter for other public routes (that is queue #397).
One addition not in the brief: the address count has a 60 minute window and restarts after a lock ends (stored in the same `Fail_Count` cell as `<count>@<start time>`; `parseInt` of it still gives the count). Without it a shared address (phone carrier, office) would be locked by typos spread over days, and after one lock every single later typo would relock it.
Companion actions included: C3 reasoned failure reports (P0 unreadable sheet, P0 uncounted failure, P2 owner without a name); C9 GATED; C11 no new column, no new tab, blank behaves as before; C12 old rows untouched; C13 steps for Brett below; D1 above.

## Late requests
None yet.

## FEATURE_LOG
**[FL-20261227-q391]** PIN logins lock per caller address (10 failures in an hour, 15 minutes) as well as per PIN; owners must match their first name; an unreadable lockout sheet refuses sign-in (503), never lets it through. Regression rules:
1. **`checkPinLockout` returns `unavailable: true` when the sheet cannot be read; `pinLookup` answers 503.** Never turn that back into `locked: false` for a portal sign-in.
2. **`recordPinFailure(env, pin, opts)`** counts the PIN row only when `opts` is missing or `opts.pinMatched !== false`. `pinLookup` passes `pinMatched: _meta.pin_matched || !ip`, so with no address header behaviour is the old one. Finders set `_m.pin_matched = true` as soon as the PIN row is found, before the name check.
3. **Keys in `PIN_Lockout`:** the PIN, `share:<wo>` and `ip:<address>`. An `ip:` Fail_Count cell is `<count>@<ISO start>`; read it only with `pinIpCount`.
4. **Names go through `pinNameMatches`** (exact, or 3+ letter prefix). A blank stored name never matches; the one exception is a main owner with no First_Name and no Company, who logs in on the PIN and files a P2.
Tests: `test/pin-lockout-ip.test.mjs`.
