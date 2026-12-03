# House-style lint (B-149) — the greppable half of the quality bar (Dec 3 2026)

Branch `feat/house-style-lint`, PR into `main`. Queue row **#318**. **SAFE** — repo scripts and one
test file only; no worker.js change, no page change, no endpoint, no money, no send.

Plan: `claude/hindsight-brief-1-house-style-lint-dec2.md` (v2), from the Hindsight Review context
pack. `B-149` in `context/BACKLOG.md:310`; `context/QUALITY_BAR_v1.0.md:80-83` names it as "the
automatable subset of this rubric… the judgment-based checks stay a review-time read."

## CURRENT

`scripts/house-style-lint.mjs` checks the whole repo in **2.4 seconds** and is baseline-gated
through `test/house-style-lint.test.mjs`, exactly like `scripts/silent-failure-lint.mjs` — no new
workflow step, because that lint reaches CI through its own test file and this one does the same.

**Nine checks ship. 85 findings baselined, all in worker.js. Nothing is fixed in this PR** — that
was the brief's hard line, and it holds: write the baseline, commit, stop.

| check | found | what it is |
|---|---|---|
| `ensure-tab-on-live` | 59 | every `ensureTab()` call site. The lint cannot tell which tabs are live, so all are baselined and the value is purely the ratchet. **These 59 are not claimed to be bugs.** |
| `header-index-no-guard` | 19 | a `headers.indexOf` result used with no `-1` guard — the rule-6 bug. A missing column reads `r[-1]` = `undefined`, so the handler answers "no match" instead of "that column is gone". The three PIN/lockout lookups at 1880/1897/1922 are this shape. |
| `ungated-send` | 4 | a text to a tenant, vendor or owner through `sendSMS` instead of `smsGatedSend`. `sendSMS` checks only global `TWILIO_ENABLED`; `smsGatedSend` checks per-property, per-owner, per-tenant and per-vendor toggles, opt-outs, moved-out tenants and Silent work orders. |
| `nonstandard-error-shape` | 3 | an error response hand-built with `new Response(JSON.stringify(...))` instead of the `json()` helper. |
| `hardcoded-column-index` | 0 | numeric row indexing inside a function that also looks columns up by header name. |
| `json-parse-unguarded` | 0 | `request.json()` outside a `try`. An empty POST body must not 500. |
| `success-without-readback` | 0 | a sheet write in a `success:true` handler whose promise is never awaited, returned or chained. |
| `status-literal-not-ssot` | 0 | two or more WO status strings written out by hand instead of a `WOStatus.sets` group. |
| `label-wrapped-file-input` | 0 | `*.html`: a `<label>` wrapping an `<input type="file">`. |

### Two things the brief did not anticipate, and what was done

**1. Five of the nine checks find nothing on this tree, and the brief's most important test cannot
see that.** Done #6 says every check must find at least its expected minimum, and calls that the
most important test in the file. For a check whose minimum is 0, it proves nothing: a check that
silently stops matching anything also finds 0 and passes.

So `scripts/house-style-expect.json` carries `{min, proof, measured}` per check, and the test
asserts both halves — tree minimums for the four checks with real findings, **and a planted
fixture for all nine**. Verified by deliberately breaking checks, not by assuming:

- breaking a tree-proved check (`nonstandard-error-shape`) → 2 failures: its fixture and its minimum;
- breaking a zero-minimum check (`json-parse-unguarded`) → its fixture fails.

Both go red. A zero-count check is a ratchet against new code, and it is not dead weight.

**2. Three checks from the brief were dropped, and one was narrowed, on measurement.** The brief's
gate was "sample 20 by hand; drop if more than 4 are false positives". Applied honestly:

- **`wo-by-position` — dropped. 8 candidates, 8 false positives.** `wos[0]` is a raw values header
  row, `WO_BID_COLUMNS[1]` indexes a column-name constant, and `words[0]` / `workLines[0]` only
  match `/wo/i` in the variable name. It has no decidable definition distinct from
  `header-index-no-guard` and `hardcoded-column-index`, which cover the same rule-6 defect precisely.
- **`auth-helper-missing` — dropped.** It reduces to `route-not-classified`, which the brief itself
  forbids for a documented reason: admin routes are *deliberately* in neither `ROLE_SCOPES` nor
  `PUBLIC_PATHS` (worker.js:630, 983, 1020). There is no single auth helper to be missing from —
  only the cascade in the fetch handler.
- **`qb-trade-map-bypass` — dropped.** Not decidable from source text: `QB_TRADE_MAP`'s values are
  bare id strings, indistinguishable from any other id literal.
- **`success-without-readback` — narrowed.** The broad form ("returns `success:true` and never
  re-reads") measured **156** with a high false-positive rate: most are a status stamp whose
  failure is separately `softFail`ed. The crisp form that ships — a write whose promise is never
  awaited — measures 0, which is the honest answer: there are no fire-and-forget sheet writes.
- **`ungated-send` — narrowed from 12 to 4.** The broad form flagged every non-admin send: 12
  findings, **6 of them false positives** on a full hand sample (a deliberate legacy queue
  fallback, two door-watchdog simulation stubs, the `Message_Queue` drain which was already gated
  when the row was queued, and two emergency-contact sends that no toggle covers). Narrowed to the
  audiences `smsGatedSend` actually gates — tenant, vendor, owner, identified by the recipient
  expression, an explicit `recipient_type`, or the enclosing function's name. **4 findings, 0 false
  positives** on a full hand sample of all 4.

Every drop is recorded in the lint's own header comment with its reason, so nobody adds them back
later as bad regexes.

### False-positive rates, measured by hand

| check | sampled | false positives |
|---|---|---|
| `header-index-no-guard` | 19 of 19 | 0 |
| `ungated-send` (shipped form) | 4 of 4 | 0 |
| `nonstandard-error-shape` | 3 of 3 | 0 |
| `ensure-tab-on-live` | n/a | all baselined by design, not claimed as bugs |

### Shape notes

- `scan(text, file)` is pure and takes the filename: `label-wrapped-file-input` is HTML-only, and
  the status SSOT's own definitions (`wo-status.js`, the generated `WO_STATUS_SSOT` block) must not
  be read as violations of itself.
- **No `scanRepo(root)`.** The brief specifies one for cross-file checks. No shipped check is
  cross-file, and an empty exported hook is dead code; the merge point in `run` is one line when a
  cross-file check first needs it.
- The baseline is **per file *and* per check**. Per file alone would let a fix to one check pay for
  a regression in another and net to zero. The test proves that: swapping one check's finding for
  another's still fails.
- HTML comments are blanked, not removed, so line numbers survive. The one
  `label-wrapped-file-input` match on the real tree was prose inside a comment in `trash.html`
  describing the bug *after* it had been fixed.
- A file that will not parse is named and fails, but does not become exit 2 — it must not take CI
  down for every other file, and it must not pass quietly either. All 81 root source files parse
  today.
- `--report` attributes findings to routes only when `routes.json`'s `sources.json` sha still
  matches the current `worker.js`; otherwise it says so and attributes nothing rather than
  attributing wrongly. No network, no `git fetch`.

## Pre-build gate

Shapes: none of the gate's product shapes apply — this is repo tooling. Not `endpoint`, not
`write` (no Sheets or Drive write), not `money`, not `message`, not `photo`, not `role`, not `ui`,
not `schedule`, not `doc`. Standing parameters C1–C17 walked.

Items answered **N**, or where a default was overridden:

- **B31 Settings, not constants → N, on purpose.** The check list, the baseline and the minimums
  are code and repo files, not Config. A lint whose rules can be changed from a spreadsheet is not
  a ratchet.
- **B26 Spanish → N, not applicable.** No user-facing string; output is a developer console.
- **B27 Where else will he look → N.** Brett never reads this directly. It speaks through a red
  check on a PR, which is where he already looks.
- **C12 Existing data → N.** Reads no live data at all. The 85 findings are code, not records.
- **D4 file size → N.** Parses 81 files, peak well inside the 5-second budget at 2.4s.

Answered **Y**: C1 (fails loudly — exit 1 names file, line and check; exit 2 only when the lint
itself cannot run), C3, **C5 — fail CLOSED on purpose: an unreadable baseline is exit 2, never a
silent pass, and an unparseable file is exit 1, never skipped quietly**, C7, C9, C10, C11, C13,
C14, C17, D1/D2 (no network, no quota, no AI).

## Late requests

None. Brett's Dec 3 direction on intent-versus-output arrived while this was being built and
changed the Hindsight Review's own design (context pack v3), not this item's scope — the lint is
still build step 1 either way.

## FEATURE_LOG

**A check that stops matching must fail the build.** The baseline catches the code getting worse.
It cannot catch the lint getting worse, because a check that silently matches nothing always
passes. Every check therefore carries both a minimum it must still find and a planted fixture, and
breaking a check was verified to go red before this shipped.

**Measure before implementing a check, and drop what the measurement condemns.** Four of the
brief's checks were wrong against the real tree — three undecidable or wholly false-positive, one
80% noise. A noisy check baselined at a few hundred is worse than no check, and a check whose every
finding is a false positive teaches sessions to reach for `house-ok` instead of reading the finding.

**This lint will turn other open PRs red once merged.** The checks most likely to fire on an open
branch: `ensure-tab-on-live` (any new `ensureTab`), `header-index-no-guard` (any new header lookup
without a `-1` guard), and `ungated-send` (any new tenant, vendor or owner text that does not go
through `smsGatedSend`). That is the lint working, not a false alarm: fix it, or add
`// house-ok: <3+ word reason>` on the line if it is genuinely correct there.

## Not verified

- **No PR branch has been re-run against this lint.** Which open branches it turns red, and how
  many findings each gains, is unmeasured.
- **`--report` route attribution has never run against a real `routes.json`.** The index lives on
  the `index-data` orphan branch, which is not in a normal working tree, so only the
  no-routes-file and missing-file paths are exercised by the test. The sha-staleness guard is
  written but unproven against a real `sources.json`.
- **`apps-script` `.gs` files are not scanned.** `sourceFiles` is root-only, matching the template.
  30 files in subfolders are outside this lint's reach; extending it needs path-keyed baselines.
- `scripts/*.mjs` themselves are not scanned, for the same reason.
