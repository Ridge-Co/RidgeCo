# One request per job in the vendor portal: 2026-12-29, branch `fix/vendor-job-one-request`, PR to main (GATED: vendor portal data, Brett merges), merged: no
## CURRENT
Google allows 60 Sheets reads a minute per account. On Dec 28 9:26 PM and Dec 29 10:39 AM ET one vendor tapping through jobs used 100 to 168 reads in a minute, so the portal, the badge and the scheduler were refused.
- Cause: a job card has six sections, each its own request. Cloudflare spreads them over many copies of the Hub with separate memory; each re-read the job list to check permission, then its own tab. 15-18 reads per job.
- Fix: `GET /vendor-job?wo_id=` reads the nine tabs in one batch and answers every section with the SAME handlers and the SAME access check. vendor.html asks once per job (`jobAll`), and each section's existing `api()` call takes its part. After any save, sections read fresh. If the joint request fails, sections load by themselves as before.
- Test: for the main vendor, a helper and another vendor, every section is identical to its separate request, in at most 3 reads.
Not covered: other copies still do not share memory between jobs. That is step 3 of `claude/sheets-reads-forever-plan-dec28.md`.
## Pre-build gate
Shapes: `endpoint role ui`. C6: vendor sessions only; access decided by `woKeyedReadDenied`; the money firewall covers the response. No screen change, no new text. Writes: none.
## Late requests
None yet.
## FEATURE_LOG
**[FL-20261229-vendor-job-one-request]** Regression rules: (1) `/vendor-job` answers exactly what the separate requests answer; (2) a helper never gets estimates or nearby jobs from it; (3) a failed read is an error, never part of a job; (4) after a save nothing is served from the joint copy.
