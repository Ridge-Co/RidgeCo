# PR body template v1.0 (Brett, Dec 21 2026; queue #510)

Every pull request into `main` of this repo ends its description in this shape, so Brett can decide a merge in about 10 seconds: what changed,
how risky it is, and how to undo it. The check `.github/workflows/pr-body-check.yml` reads the description, sets the label `danger:low`,
`danger:medium` or `danger:high` from the `Level:` line, and goes red with ONE comment naming what is wrong. It is not a required check.
Extra lines are fine anywhere (for example `staging-test-only: true` or `allow-build-version-edit: true`, which the Branch policy guard reads).
Do not repeat the pre-build gate or the quality bar here: point to `context/PRE_BUILD_GATE_v1.0.md` and `context/QUALITY_BAR_v1.0.md`.

## The shape (copy this, replace every [square bracket])

```
[One line, plain English, what Brett is approving. Optional: put it above the first heading.]

## What changed
[At most 3 plain-English lines, written for Brett. No code words.]

## Proof
[Tests run and their result. For a screen change: before/after screenshot or the ui-check output.]
Not verified: [what was not checked, and why. Write "nothing" only if that is true.]

## Merge danger
Level: [LOW, MEDIUM or HIGH]
Touches: [files, worker.js functions, Sheet tabs, endpoints]
Could break: [what a user would see if this is wrong]
Who would notice: [Brett / vendor / tenant / owner / customer / nobody (silent)]
How to undo: [revert this PR, or the extra steps a revert does NOT undo]
Merge order: [any time, or the PR numbers that must merge first]

## Brett's steps after merge
[none, or the exact steps]
```

## Level rules (if unsure, pick the higher level)
- **HIGH:** money, QuickBooks, invoices or bills, texts or emails to customers, tenants, owners or vendors, logins, PINs or auth, a Sheet schema
  (a new column or tab), or anything a revert cannot fully undo.
- **MEDIUM:** changes a screen or endpoint that vendors, tenants or owners use, or a scheduled job.
- **LOW:** docs, tests, admin-only screens, internal tooling, with a clean revert.

The check also computes the LEAST level the changed files allow (it reuses the Hub's own risk guard, `queueRiskGuard`, plus
`scripts/pr-body-check-rules.json`) and fails a `Level:` that is lower. It is a floor, not proof: you still choose the level, and a higher one is always accepted.

## How to undo (be honest)
Write "revert this PR" only when a revert really puts everything back. A revert does NOT undo: a new Sheet column or tab, a Config value,
an Apps Script paste (`apps-script/**`), `wrangler.toml`, a new secret or setting, data a job already wrote, or a text or email already sent.
When the diff contains one of those signals the check fails a bare "revert this PR". Name the extra steps.

## Notes
- Old PRs (opened before the check's workflow file was first added to `main`) are exempt, and PRs whose base is not `main` (staging twins) are skipped.
- A PR that edits the checker, its rules, its workflow or this template is HIGH by rule.
- If the check misbehaves, remove it by reverting the PR that added it (`queue #510`).
