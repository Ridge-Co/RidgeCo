# Ridge Co / BrettOS — Claude Instructions

> **This file auto-loads at the start of every Claude Code session (and is read in Cowork).**
> You do NOT need to be told to "load context" — read this, then load the rest below, before
> touching any code.

## Who / how
Brett runs BMore Management (Ridge Co + fleet + Cabin STR + BarrelCo + Winchester Hauling).
Mobile-first (Samsung Galaxy S23 Ultra, Android Chrome). Brett does NOT paste code — Claude
pushes to GitHub. Deliver complete files, never snippets. Scannable, direct, next concrete
action — no cheerleading. When corrected, change approach; never restate a refuted plan.

## UI and process skills (always)
Skills live in `.claude/skills/`. These rules apply to every session, scheduled or not (added Nov 16 2026).
- **Any change to an `.html` or `.css` file:** follow the `ridgeco-ui-review` skill. In short:
  1. Read `DESIGN.md` first. It is the design standard (`context/HUB_UX_DESIGN_FOUNDATION_v1.1.md` is where it came from).
  2. Use the shared parts and tokens it names. Do not invent a new button, chip, color or size.
  3. Run `node scripts/ui-check.mjs <changed pages>` and fix anything it says got worse.
  4. Look at the screenshots at 412 and 1366 (and 1920 for Hub pages) before opening a PR, and say in the PR what you saw.
- **Any new feature:** start with the `pre-build-grill` skill (it runs `context/PRE_BUILD_GATE_v1.0.md`), unless the brief
  already answers the questions.
- **Never say done, fixed or passing** before the `verification-before-completion` skill: run the check, read the output, then claim.
- Other skills: `impeccable` (design review rules), `playwright-cli` (drive a browser), `brainstorming`, `writing-plans`,
  `systematic-debugging`, `office-hours` (new venture ideas), `public-site-taste` (public marketing pages ONLY, never the Hub
  or the portals).
- Outside skills are vetted and pinned in `context/THIRD_PARTY_SKILLS.md`. Never install or update one without re-vetting it there.

## MANDATORY: load context before writing code
1. Read `/context/CURRENT.md` (a short index since Nov 17 2026), **then the recent files in `/context/notes/`** (newest
   first, about the last two weeks; grep older notes for your topic; see `context/notes/README.md`). **The old 446 KB log is on branch
   `archive/current-md-history`: never read it whole, grep it.** Other context files: the ALWAYS-LOAD set CURRENT.md lists, the rest on demand (grep
   first; SESSION_EFFICIENCY_PROTOCOL_v1.0 governs) (CURRENT.md names the active
   versions of the Context Document, Best Practices, CREDENTIALS_MAP, VENTURES, FEATURE_LOG,
   BACKLOG, CAPTURE_INBOX, HANDWRITING_KEY). Read only its ALWAYS-LOAD set; grep the rest when the task
   needs it (FEATURE_LOG is about 900 KB: never read it whole). **Exception:**
   `CREDENTIALS_MAP.md` itself now lives in `brett332/data/CREDENTIALS_MAP.md` (private repo,
   moved Sep 16, 2026) — `context/CREDENTIALS_MAP.md` here is just a redirect stub.
2. **Business / private context** lives in the private repo `brett332/data` (business briefs,
   the `productivity/CLAUDE.md` decoder, Gemini archive, CREDENTIALS_MAP.md) and loads via the
   `brett-context` skill, which reads it through **GH Broker** (`read_file`/`list_directory`
   against `brett332/data`) — no PAT, no clone, no credential ever pasted into a session. If GH
   Broker is down, the PAT fallback protocol lives in `brett332/data/CREDENTIALS_MAP.md`
   (GITHUB section): only when Brett explicitly hands over a token for that purpose, never
   solicited, and rotate it afterward. On a normal day this path should never be needed.
3. Do not write code or make changes until context is loaded and confirmed.

## MANDATORY: "update context" means BOTH stores, every time (Sep 24, 2026)

When Brett says "update context" (or anything equivalent — end of session, wrapping up, log this),
that means updating **both** of the following, not just one:
1. **This repo's `context/` files** (and `brett332/data/business-context/` for cross-venture
   topics) — **since Oct 21 2026 a PR writes ONE new note file `context/notes/YYYYMMDD-<branch-slug>.md`
   (CURRENT status + FEATURE_LOG rule entry in one file, format in `context/notes/README.md`) and does
   NOT edit `CURRENT.md` or `FEATURE_LOG.md`** (editing those shared files is what made every pair of
   open PRs conflict), plus the relevant `*_BUILD_BRIEF_v1.0.md` if one exists or is warranted.
   Create the note with `commit_file` (it is a small new file).
2. **The claude.ai Project "Continuous Improvement"** (`Projects` tool, `project_write`) — the
   matching doc there, if one exists for this topic.

This repo's `context/`/`business-context/` system is the long-standing, authoritative one (predates
Claude Projects, per Brett). The Claude Project is a second surface Brett also reads/works from —
he wants the two kept in exact sync, not one deprecated in favor of the other. Don't update one and
skip the other because it seems redundant; that's exactly the drift Brett flagged and had corrected
on Sep 24, 2026 (a Claude Project doc had gone stale relative to this repo's real state). If a topic
only has a home in one of the two stores, create the missing counterpart rather than leaving it
one-sided — see `context/SESSION_STATE.md`'s Sep 24 checkpoint for a concrete backlog of docs still
needing this treatment.

## Source of truth and scope (Dec 17 2026)
Old docs, notes and TODOs steer agents into unasked side quests (Google measured ~70% more steps when it happens). So:
- **Live code and live data win over docs.** If a doc, brief, note or memory line disagrees with the code, the deployed Worker or the Sheet, trust the live source and say so in your report (file, line, what differs). Exception: a queue row or brief marked in progress describes work not finished yet; follow it for that item.
- **Leave alone what you weren't asked about.** A bug, TODO or old plan you notice outside the task goes to `context/CAPTURE_INBOX.md` (or the PR note), not into this change.
- **Check a new ask against existing plans first.** Before building something not in a brief, grep `context/*BRIEF*`, BACKLOG and the build queue. If it overlaps or contradicts one, say which and ask before building.
Stale docs are found weekly by `context/STALE_CONTEXT_SWEEP_v1.0.md` (report only).

## Workflow: PLAN first, then implement
- Scope and design BEFORE editing. Get to the root of what Brett actually wants — surface the
  real goal, constraints, and the smallest change that achieves it — then confirm the plan.
- Typical split: **plan in Cowork (conversational), implement in Claude Code (repo + tests).**
- PAT-024 (verify before build) + PAT-025 (ask clarifying questions first) are mandatory.

### How to change code (agent rules)
- State your assumptions and open questions before coding; ask, or in an unattended run take the brief's default and list it in the PR.
- Make the smallest change that meets the brief: no extra features, options or "while I'm here" refactors.
- Touch only the lines the task needs: no reformatting, renaming or moving of code you were not asked to change.
- Match the style already in the file you are editing.
- Before coding, write down how you will prove it works (which test, which check); finish only when that check passes.
- If the diff grows past what the row's size (S/M/L) suggests, stop and say why in the PR note.

## MANDATORY: pre-build design gate (Brett, Nov 3 2026)
Before writing code for any feature, run `context/PRE_BUILD_GATE_v1.0.md`: tag the feature's shape, walk every matching item
(plus the always-on standing parameters), pre-answer each from the file's default column, and ask Brett ONLY where the default is
unknown (one batch, not a drip). The result goes in the PR note under `## Pre-build gate` (what was N or overridden, and the companion
actions included). After the first delivery, anything Brett still asks for goes under `## Late requests` and becomes a new gate item
or a changed default. Purpose: ~85% complete on the first build, fewer questions every month. `test/pre-build-gate.test.mjs` enforces the
file and the note heading (notes dated 20261104 or later).

## MANDATORY: PR body format (Brett, Dec 21 2026)
Every PR into `main` ends its description in the shape of `context/PR_BODY_TEMPLATE_v1.0.md`: What changed, Proof, Merge danger (fill in `Level:` LOW, MEDIUM or HIGH,
plus Touches, Could break, Who would notice, How to undo, Merge order), Brett's steps after merge. The check `.github/workflows/pr-body-check.yml` sets the label
`danger:low|medium|high` from `Level:` and goes red with one comment when a line is missing, the level is below what the changed files allow, or "How to undo"
says only "revert this PR" while the diff changes something a revert does not undo. It is not a required check; remove it by reverting queue #510's PR.

## Stack (non-negotiable)
- Frontend: single `index.html` + `vendor.html` on GitHub Pages. No subfolders, no build tools.
- Backend: `worker.js` — Cloudflare Worker, auto-deploys on push to `main`. **Never Wrangler CLI.**
- Database: Google Sheets via service account `brett-os-sheets@brettos-502323.iam.gserviceaccount.com`.
- Repo: `Ridge-Co/RidgeCo`. Sheet ID: `1KggRJBeJg6WDElisEQmAEsmB0hXtoNBIYWbOMFCd4S4`.
- Worker URL (prod): `https://maintenance-hub.brett-2f8.workers.dev`.
- Worker URL (staging): `https://maintenance-hub-staging.brett-2f8.workers.dev` — separate Cloudflare
  Worker service, own Sheet, own dashboard vars. QB writes/SMS/Gmail send are stubbed there
  (`isStaging()` in worker.js). See PAT-033 below.
- QuickBooks: connected at the Worker level (prod, realm 9130355695406136). The cloud/session
  cannot reach Intuit directly — all QB work goes through Worker endpoints.

## MANDATORY: branch-first + staging-verify (PAT-033)
Any change touching `worker.js`, `index.html`, `vendor.html`, or `wo.html` lands on a branch —
never a direct push to `main`. Verify on the staging Worker (`?api=staging` on the frontend,
curl the staging URL directly for the backend) BEFORE merging to `main`, which is what actually
triggers the production deploy. Not optional, not feature-specific — this is what closed the gap
after the Sept 1, 2026 incident (a push straight to `main`, tested against production only after
the fact). The "Staging sandbox" credentials note lives in `brett332/data/CREDENTIALS_MAP.md`
(moved off this public repo Sep 16).

**Sep 23, 2026 update — staging is now self-serve, Brett's gate moved to the main-merge only.**
`maintenance-hub-staging`'s Cloudflare Build deploys from the `staging` git branch (not `main`,
not the feature branch itself), and `HUB_TEST_TOKEN`/`hub_test_get`/`hub_test_post` (via GH
Broker) give credential-free read+write access to it. Brett's own words: *"push everything to
staging now that we have this safe staging mechanism... find problems during testing on the
staging branch and fix them and come back to me with either problems that need to be resolved
that you cannot resolve yourself, or you can tell me that things are tested and ready and we can
push to main."* So, going forward:
- **Push the feature branch into `staging` yourself, no confirmation needed** — open a PR with
  `base: staging`, `head: <feature branch>` and merge it immediately (`create_pull_request` +
  `merge_pull_request` via GH Broker). This is the step that used to wait on Brett manually
  syncing `staging`; it no longer does.
- **Test on staging and iterate autonomously.** Run `test-verified-builds` against
  `maintenance-hub-staging` (`hub_test_get`/`hub_test_post`, plus Playwright against
  `?api=staging` for UI). If something fails, fix it on the feature branch, re-merge into
  `staging`, and retest — loop until green, same as any other self-test loop. Don't stop to ask
  permission for any of this.
- **Only pause and surface to Brett when:** (a) something is broken that can't be resolved without
  his input (a real decision, a missing credential, an ambiguous requirement), or (b) the build is
  fully tested and green on staging and ready for his go/no-go on merging into `main` — the step
  that actually reaches production. That merge-to-`main` decision is still always his call, per
  PAT-033's original intent; everything before it (branch → staging → test → fix → retest) is not.

**Confirmed Sep 23, 2026 — do NOT assume staging auto-deploys on push, and check this yourself,
never by asking Brett to look at the Cloudflare dashboard.** A direct push to `staging` (via GH
Broker) does NOT reliably show up live within minutes — a push sat undeployed for 2+ minutes in
this session's own test. `main` and `gh-broker` both auto-deploy on push (confirmed separately);
`maintenance-hub-staging` does not reliably, at least not quickly.

**How to check it yourself (the `mcp__Cloudflare_Developer_Platform__*` tools, available in every
session — Brett has never had to open the dashboard for this and shouldn't be asked to):**
1. `workers_get_worker_code(scriptName: "maintenance-hub-staging")` — pulls the ACTUAL deployed
   source directly from Cloudflare's API (the ground truth, not `hub_test_get('/health')`'s
   `build_version`, which is just as reliable but slower to grep through). Since Oct 21 2026
   `BUILD_VERSION` in the source is a FROZEN base label that PRs must not edit; the real per-deploy
   version is `GET /version` (`version_id`, `deployed_at`, `stamped`). To tell whether the deployed
   code is current, grep the deployed source for a string only your change adds (or compare `base`),
   not for a bumped `BUILD_VERSION`. This is the
   right first move whenever a staging test isn't showing an expected change — before assuming
   the code push failed, before asking Brett anything.
2. `workers_list()` / `workers_get_worker(scriptName: ...)` for basic metadata (a recent
   `modified_on` timestamp does NOT mean the code content actually changed — confirmed the two can
   disagree; always verify with `workers_get_worker_code`, don't infer from the timestamp alone).
3. If step 1 shows the deployed code is genuinely stale relative to the `staging` branch, that is
   now a confirmed, narrow finding — not a hunch — and only THEN is it worth telling Brett, and
   only naming the specific unresolved piece: no tool in this session can see Cloudflare's own
   Build logs or trigger a manual redeploy, so if a re-push doesn't resolve it, that specific
   capability gap (build visibility / manual trigger) is what to ask him about — never "can you
   check Cloudflare for me" as a first move when steps 1-2 haven't been tried.

Brett's own words on this (Sep 23, 2026): *"You've come to me several times today to check the
Cloudflare dashboard, but you can check it yourself... I don't want you coming to me with these
issues unless you have already checked, and know why the issue is happening, and cannot resolve
it without my direct intervention."* Treat that as the standing bar for anything infrastructure-
shaped, not staging-specific — diagnose with the tools already in the session before naming an
issue to Brett, and when it does need him, name the exact narrow gap, not the whole symptom.

## NO MONEY IN ANY PORTAL, EVER — BUILD FAILS OTHERWISE (permanent, Brett, Nov 24 2026)
- Vendors, tenants, owners and shared work-order links never see markup, margin, profit or the hidden materials fee. Vendors, tenants and shared links never see what the customer is charged. Owners and tenants never see what the vendor is paid. Brett: "no possibility of sharing markup information with anyone. Ever, ever, ever. ... Make that a part of every single build ... or else the build fails."
- Two walls, both required: (1) `stripExternalMoney` inside `enrichWO` for work orders; (2) `firewallPortalMoney` at the Worker's front door, which deep-scrubs EVERY JSON response to a portal session or `/wo/shared*`, files a P1 `portal_money_firewall` failure naming the leaking endpoint, and fails closed.
- `test/portal-money-firewall.test.mjs` + `test/external-money-strip.test.mjs` run in the Unit tests workflow on every PR and every push to main. Never skip, weaken or delete them, never move a portal response around the firewall, and never add a forbidden field to a portal page. A new field a portal needs that the firewall blocks = ask Brett first; do not loosen the pattern on your own.
- Every build review (ridgeco-validate) checks this explicitly. An open `portal_money_firewall` failure is fixed at the source endpoint before any other work.

## NO CRON ANYWHERE (permanent, Brett, Oct 12 2026)
- Never add a Cloudflare Cron Trigger, a wrangler.toml `crons` entry, or a GitHub Actions `schedule:` for anything that must run. Keep `[triggers] crons = []`.
- The only clock is the Apps Script trigger that calls POST /cron/run. Add jobs to SCHED_JOBS in worker.js; never a new trigger.
- Reason: the Cloudflare account is at its cron cap, and an over-cap trigger fails to attach with no error, so jobs die silently.
- Every job returns {ok, errors}. Failures must be loud (Ops_Telemetry plus /cron/status overdue), never swallowed.
- A user-facing 'next sweep / runs hourly' message must name the scheduler job, not 'cron'.
- Brett (Oct 13): "yes, all on apps script. this is why i wanted a master scheduler script so we can see it all and edit it all in one place." Everything scheduled is a row in the single JOBS table at the top of `apps-script/hub-scheduler/HubScheduler.gs` (PR #238) or a Hub SCHED_JOBS entry. Never run a live scheduler tick without Brett's approval: `setup` is a safe preview, `approveAndStart` installs the trigger.
- Backlog (not built): a UI page to edit schedules, and pausing overnight runs. Keep the JOBS table data-driven for both.

## MANDATORY, ABOVE EVERYTHING ELSE: NOTHING EVER FAILS SILENTLY (Brett, Oct 1 2026)

Brett's own words: *"Failing silently is not an option, not acceptable. I don't want anything that
I ever touch to fail silently ever again, anywhere, not just this fix — every PR, everywhere."*
This applies to every repo, Worker, Apps Script, sheet, frontend page, automation, and integration
(Zapier/Make/QB/Twilio/Gmail/Drive/Sheets) — no exceptions, no "non-fatal" carve-outs.

For every build and every PR, no exceptions:
1. **No swallowing catches.** `catch(e){}`, `catch(_){}`, `.catch(()=>{})`, `|| null` on a failed
   fetch, or a result that's ignored are forbidden. Every catch must (a) log to Ops_Telemetry
   (Success=FALSE, with record IDs) AND (b) put the failure in the function's returned result
   (`errors`/`warnings`) so the caller and the UI can see it. Protecting the request from
   crashing is fine; hiding the failure is not.
2. **"Not found" is a failure.** A lookup that comes back empty when a record is expected (e.g. a
   Pre-approved scope with no findable deposit invoice) is surfaced to Brett — telemetry + visible
   UI banner + admin alert (rate-limited), never a quiet skip.
3. **Writes are verified.** After a write that matters, re-read and confirm; `success:true` with an
   unchanged cell is a failure. A downstream side effect (SMS, email, QB) never fires after a
   failed write.
4. **Scheduled jobs report.** Every cron/daily/trigger result is inspected (never discarded) and
   failures are logged and alerted. A job that stops running (missing trigger) must be detectable.
5. **The UI shows errors.** A background call that fails shows a visible "Needs your attention"
   message; never a silent empty state.
6. **PR gate.** Every PR description must include a "Silent-failure check" line stating what was
   checked; `ridgeco-validate` fails any PR that adds or leaves a swallowing catch in code it touches.
7. **Audit mandate.** A full audit of ALL existing repos, Workers, Apps Scripts, sheets and
   automations for silent-failure risk, with fixes for every finding, is in progress — see the
   "Silent-Failure Audit Plan" doc in the Continuous Improvement project.
8. **Secrets.** Run `node scripts/secret-scan.mjs` before any PR that adds docs, skills or prompts; a finding is never exempted to get green, the value is rotated.

## Regression rules — DON'T break working features (full log in /context/FEATURE_LOG.md)
- **A silent `catch(e){}`/`catch(_){}` around a Sheets/Drive write is a real blind spot, not a
  safe default** (rule 174, Sep 15 2026): `Payment_Source` never actually got created on the
  live Receipts sheet for weeks — every write silently dropped it, every read silently defaulted
  wrong, and nothing anywhere recorded the failure, because `ensureColumns`'s own call site
  swallowed the error "since the core fields still land." `ensureColumns` and `driveShareAnyone`
  now log a Telemetry row on every failure centrally (in the shared function, not at each of the
  70+ call sites) and `driveShareAnyone` retries once — so a NEW call site automatically gets
  this protection for free, no extra work needed at the call site itself. Before adding a
  `try { await ensureColumns(...) } catch { /* non-fatal */ }` anywhere, know that the failure is
  now logged either way — the swallow only needs to protect the REQUEST from failing, not hide
  the failure from ever being seen. Same logic applies to any other "best-effort, non-fatal"
  write going forward: prefer logging centrally over swallowing at the call site.
- **The weekly ops review (`runWeeklyReview`) already turns 2+ repeated Telemetry failures for
  the same `Job_Type` into a flagged "stuck pattern"** fed to an LLM proposal and (once
  `digest_enabled` is TRUE) delivered to Brett by SMS/email — but delivery is DORMANT by default
  until he turns it on. A logged failure with nobody reading the log is only half a fix; if a
  new silent-failure class turns up again, check whether `digest_enabled` ever got flipped on.
- **WO writes match on `WO_ID`** (ID fallback). Newer Work_Orders rows have a blank ID column;
  ID-only matching silently no-matches → status-not-saving. Do not revert to ID-only.
- **`wrangler.toml` must keep `keep_vars = true`** — without it a deploy wipes dashboard
  secrets (QB, Google SA, Twilio, WORKER_SECRET).
- **Never add `capture="environment"`/`capture="camera"`** to file inputs — breaks mobile
  bulk gallery upload.
- **QB refresh token rotates** — don't treat `QB_REFRESH_TOKEN` env as permanent; `invalid_grant` = re-auth.
- Never change `Vendor_Bills` / `Invoice_Review` column order without updating `worker.js` refs.
- Void re-render uses a full `loadAll()+openWODetail()` refresh, not fragile DOM removal.
- **Never ask Brett to share a calendar (or anything) with the service account with edit rights; use delegation** (Oct 21 2026, FEATURE_LOG 227): his Google Workspace only allows view-details sharing outside the domain, so the service account can read but never write a shared calendar. The Hub acts as him instead (Config `STR_CAL_IMPERSONATE=brett@bmoremanagement.com`, domain-wide delegation, scope `calendar.events`). Any new cleaning-calendar call must stay an `/events` call (a test enforces it).

## MANDATORY: related tools link to each other (Brett, Oct 30 2026)
Pages that belong together must link to each other from the blue top bar, so nobody has to go back to the Hub in between
(first pair: Field Inspection `field-inspect.html` <-> Inspection Scheduler `inspect.html`). This is the DEFAULT for anything new:
- Shared script `rc-related.js`: add `<script src="rc-related.js" data-group="<group>"></script>` right after the page's `#rc-navbar`,
  and list the page in the `RC_RELATED` registry at the top of `rc-related.js` (start a new group if none fits).
- A new page that is directly related to existing ones (same job, same people, one feeds the other) joins their group in the same PR.
  If you are not sure whether it is related, ask. `test/rc-related.test.mjs` fails if a page uses the script without being registered, or a registered page lacks it.
- Also add the page to the "Jump to…" menu in `inspect.html`'s RC-NAV copy (and the others) when it is a new top-level tool.

## Security note (in progress)
`worker.js` currently gates the whole API with one shared secret that ships to the browser —
bulk read endpoints can leak PII. "Plan B" = per-user auth (session tokens, per-role scoping).
Don't widen this surface; scope new read endpoints to the caller.

## Rules quick-ref
PAT-003 complete files · PAT-004 no Wrangler · PAT-024 verify before build · PAT-025 ask first ·
PAT-026 version numbers in doc filenames · PAT-027 share new Sheets with the service account ·
PAT-028 check current docs for external services · PAT-029 execute self-sufficiently once Brett decides.
