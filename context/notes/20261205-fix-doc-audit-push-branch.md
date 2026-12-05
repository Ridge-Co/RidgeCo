# Doc audit run log goes to its own branch (Dec 5 2026)

## CURRENT
The nightly Documentation Audit workflow failed on Dec 4 2026 at "Commit the run result": main now requires the "guard" and "Unit tests" checks, so its direct `git push` was refused (GH013). Ledger row F-1796420846215-g1cc (P1).
Fix: the workflow now force-pushes its run log to branch `doc-audit-log` and reads the previous log back from that branch before each run. Only `.github/workflows/doc-audit.yml` changed. The audit result is still produced and still loud (a refused push still fails the job).
Rollback: revert this PR. Until then `context/DOC_AUDIT_LOG.md` on main stops growing; the live log is on `doc-audit-log`.

## FEATURE_LOG rule
Any workflow that writes to main must not push directly: main is protected. Write to a side branch or open a PR.

## Pre-build gate
Shapes: CI workflow only (no worker, no page, no money, no texts, no login, no scheduled-job row).
Items N: none. Defaults taken: no new schedule (still dispatched by the Hub Scheduler row ci_doc_audit). Companion actions: none.
Silent-failure check: the push still fails the job if refused; no catch added.

## Late requests
None.
