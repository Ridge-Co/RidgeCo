# Security sweep Q4 2026 (queue #243) - Dec 16 2026 - read-only review, no code changed

Static read of `worker.js` at main tip `3b3abdc` (3.7 MB, read by slices through grep and line ranges, never whole). Nothing was run against production or staging, no secret or live record was read, no code was edited. The only repo change is this note.

**Risk class: GATED (per the brief).** It reviews login, token and customer-data paths and adopts third-party agent instructions, so Brett decides, not the runner.

## Top line
- **Nothing found that leaks money, PINs or lock codes to an anonymous caller right now.** No URGENT data leak.
- **Open right now, no login needed (cost and abuse, not a data leak): finding S-1.** Anyone on the internet can create vendor rows and make the Hub pay for premium AI reading of images. Fix first.
- Two findings depend on a live setting I did not read (S-5 token set or not, S-6 Config switch enforce or log). They are confirmed in code and marked "needs Brett" for the live half.

## Pre-build gate
Shapes: `endpoint` `external` (a read-only review note; the follow-up fixes are separate GATED builds). Nobody was available to ask (unattended run), so every open question took the brief's recommended default.

Items that are N (known gaps):
- B1 Edit after create: n/a, the output is one note file, not a record.
- B9 Who hears about it: n/a, nothing is sent to anyone; Brett only reads the PR.
- B15 History and reason: n/a, git history is the record.
- D10 Scheduled job = two places: N. The quarterly reminder (`security_sweep_reminder` JOBS row) and the one-page runbook (`context/SECURITY_SWEEP_RUNBOOK_v1.0.md`) are NOT added tonight: the brief says they wait for Brett's approval of the skill, and the sweep itself must stay a session with Brett's approval, never unattended against auth code.
- C2 No cron: kept. The skill is not installed in the repo and nothing is scheduled.
- Tests to add: none for the sweep (no code). Each filed fix row must name the test that forces its leak (pattern `test/access-code-visibility.test.mjs`).

Defaults taken (brief section "Questions for Brett"):
1. Skill used from a scratch folder only, never installed in the Hub repo: yes (in fact I only read it; I did not run it).
2. Public QuickBooks routes findings filed like the rest, and told to Brett the same day: yes. There is no QuickBooks finding to tell (see 3d).
3. Quarterly reminder as a queue row: yes, but not built tonight; waits for Brett's approval.
- Cap of 10 filed rows applied; confirmed findings only are filed.

Companion actions included: none needed beyond the note. Findings are filed as `proposed` rows with tag `fix` (nothing greenlit, nothing built). The rollback is "delete the note and drop the proposed rows".

## Late requests
None yet.

## The skill (step 1: vetted outside the repo)
- Repo: `github.com/cloudflare/security-audit-skill`, commit reviewed `0f8d276b99c3d6ad50bd37c919d8ee76f92c5ba9` (shallow clone into a scratch folder outside the Hub repo).
- **License: MIT** (Copyright Cloudflare, Inc.). Permissive.
- What it contains: Markdown instructions (`SKILL.md`, attack-class files) plus Node helper scripts (`advise.cjs`, `safe-git.cjs`, `safe-open.cjs`, `validate-*.cjs`, `delegate/run-agents.cjs`, `deps/scan-deps.cjs`, `diff-review/build-packet.cjs`) and a Python benchmark folder (`bench/`, not needed).
- **Network calls: yes, in one optional script only.** `skills/security-audit/deps/scan-deps.cjs` fetches from `api.osv.dev` and public package registries (npm, PyPI, crates.io, Go proxy, and so on) for the optional dependency check. The skill's own text says that step needs user approval. Nothing else I grepped sends code anywhere (no `http`/`curl`/`wget` use in the other helpers). `delegate/run-agents.cjs` runs sub-agents, which I did not read line by line.
- **Verdict: not adopted or installed.** I read it as a method (attack classes, entry-point pass, "every route against its peers") and ran the brief's fixed checklist 3a-3h myself, which keeps quarters comparable. The Hub Worker has almost no dependencies, so the dependency-scan step (the only networked part) is not needed. If Brett later wants to install it: use it in a scratch folder, never run `scan-deps`, and read `delegate/run-agents.cjs` first. Not verified: I did not execute any of its code and did not read every file in `bench/`.

## Method and slices (step 2)
Slices read: router and auth gate (lines 223-600), narrow-token block (330-590), public router entries (610-1450), PIN login and lockout (1941-2000, 2833-2965, 3096-3110), scope proposal view/sign (7724-8215), upload and attachments (20086-20160), SMS inbound and signature gate (21190-21330), AR report (32139-32200), vendor-setup and owner onboarding (33555-33965), WO share link handlers (34588-34720), field inspection report and photo view (53340-54140), STR cleaner and inspection booking handlers (50158-50300, 51680-52140, 52856+), delivery RSVP (46479+), fix-check (35385+), Gmail callback (32300+), and the session token code (34773). Not read: `ROLE_SCOPES` contents, the Tasks Durable Object (`tasks-store.js`), the HTML pages other than the few greps, and the body of every admin route.

## Planted check (the Aug 24 scope-note leak class)
The class is "a public handler copies a row into its answer and a free-text field with no internal/customer split comes along". My method for every public data route: list the stored fields of the row the handler reads, then check the answer is built from a named allow-list (good) or a spread or a delete-named-fields list (risky).
- Applied to `scopeProposalView` (line 7904): the item mapping is a named allow-list (`id, area, trade, description, variants`) and `note` is absent; the schedule is mapped to customer amounts only. The method sees that `note` exists in `Proposal_Items_JSON` and is not returned.
- Proof the check bites: in a scratch copy outside the repo I re-added `note: it.note` to that mapping and ran `node test/scope-proposal-note-leak.test.mjs`. It failed with "customer-facing item mapping in scopeProposalView never reads it.note". On the real file it passes (4 assertions). So the existing tripwire and this method both catch the class.
- Gap the same method found: that tripwire guards only that one handler. `fiReport` (S-7) uses the weaker pattern (delete named fields from a copy), the same pattern that failed on Aug 24. Recommend a leak test per public data route (listed under S-7).

## Findings (10 confirmed, each filed as a proposed row; a separate needs-Brett list follows)
Severity: High / Medium / Low. Evidence is the function and line in `worker.js` at `3b3abdc`.

### S-1 HIGH - Vendor self-setup routes are public with no token, no limit
- `POST /vendor-setup/submit` (`vendorSetupSubmit`, line 33604) and `POST /vendor-setup/contact-extract` (`contactCardExtractFromBody`, line 33583, which calls `contactExtract` line 33555 with `routeAI(... moneyFacing: true ...)` at line 33562) are in `PUBLIC_PATHS` (comment near line 296) and verify nothing: the comment says "from a shared link", but the link carries no token and the handlers check none. `vendor-setup.html` sends no token either.
- Impact: (1) anyone can create unlimited `Vendors` rows with `Active: 'TRUE'`; the "pending_review" status is only enforced by `index.html` (lines 5802, 5903), not by the API lists (`/vendors`, contacts sync, assignment by id); no length cap or duplicate check. (2) Anyone can send any image to `contact-extract` and the Hub pays for the pinned premium model each time; no size cap, no rate limit.
- Verdict: **confirmed**. Data at risk: vendor list integrity, AI credit spend. First step: require an invite token (like `Owner_Invites`) on both routes, cap body size, and filter `pending_review` rows out on the server.

### S-2 HIGH - PIN lockout counts per guessed PIN, not per caller; owner login ignores the name
- `pinLookup` (2833) locks by the PIN string that was tried: `checkPinLockout` (1941) and `recordPinFailure` (1958) key on the guess. A guesser who tries a different PIN each time never reaches the 4-attempt lock (`PIN_MAX_ATTEMPTS`, line 27); every new wrong guess appends a row to `PIN_Lockout`, so the tab grows without limit. The lock also fails open: if the lockout sheet cannot be read, `checkPinLockout` returns "not locked" (it only reports P0).
- PIN format is 3 random letters plus the last 5 digits of the phone (`generatePIN`, 14890, `Math.random`), about 13,800 letter combinations once the phone digits are known.
- The second factor is weak: `ownerByPin` (2937) skips the first-name check for non-demo owners (only demo owners are name-checked, line 2961), so an owner PIN alone logs in. Tenant and vendor login accept a name prefix (`startsWith`, lines 2852, 3096), so one letter passes.
- No per-IP limit on `/tenant-by-pin`, `/vendor-by-pin`, `/owner-by-pin` (all public GETs; the PIN travels in the URL).
- Verdict: **confirmed** (design, from reading). Not proven by a live attempt. Data at risk: owner, tenant and vendor portal sessions (owner portal shows that owner's money). First step: lock per caller (IP plus name) and per account, make owner login check the name, fail closed if the lock cannot be read, cap `PIN_Lockout` rows.

### S-3 MEDIUM - Share-link bill can claim to come from the Hub and skip the checklist and max-price gates
- `woSharedBill` (34685) hands the vendor's `body.bill` to `addVendorBill` (16026). The gates (unresolved checklist, over max price) are skipped when `Entered_By` is `hub` (line 16041). The vendor portal path strips that claim (`vendorWriteScopeDenied`, line 3522: "a vendor session cannot claim it"); the public share-link path does not (it sets `WO_ID`, `Vendor_ID`, `Vendor_Name`, `Status`, `Active` only), and it also passes every other `Vendor_Bills` column the vendor sends.
- Verdict: **confirmed** by reading both paths. Needs a valid share token (link plus last 4 of the vendor phone). Data at risk: bills over the job's max price, bills with open checklist items. First step: in `woSharedBill` delete `Entered_By` and allow-list the bill fields; add a test next to `vendorWriteScopeDenied`'s.

### S-4 MEDIUM - Public upload log lets a link holder plant a URL on the customer invoice and publish any Drive file
- `woSharedLogAttachment` (34588) and `fixLogAttachment` (35455) pass the caller's `file_id`, `wo_folder_url` and `wo_folder_id` straight to `logAttachment` (20135). It (a) overwrites the work order's `Drive_Folder_URL` and `Drive_Folder_ID` (line 20149) and (b) shares the given `file_id` anyone-with-link (`driveShareAnyone`, same function). That folder URL is written onto the customer's QuickBooks invoice as "View job photos: <url>" (lines 38782, 44568, 45181).
- Verdict: **confirmed**. Needs a valid share link (vendor) or fix-check link (tenant). Data at risk: customer invoice memo (phishing link), privacy of any Drive file whose id is known. First step: ignore client folder fields on both public routes and only share file ids that this same session created.

### S-5 MEDIUM (needs Brett for the live half) - Contacts-sync token reads PINs
- `CONTACTS_SYNC_TOKEN` (line 339) may `GET /tenants`, `/owners`, `/vendors`, `/properties`, `/units` (route lines 628-631 return raw `getSheet` rows). The PIN scrub exists only for `HUB_PROD_RO_TOKEN` (`scrubResponseForProdReadToken`, 32413). So the contacts-sync token returns plaintext login PINs, and an owner PIN alone logs in (S-2). It is inert unless the secret is set; I did not check whether it is.
- Verdict: **confirmed in code; needs Brett** to say whether the token exists and where it lives (an Apps Script property). First step: apply the same PIN scrub to this token's responses, or return only the contact fields the sync uses.

### S-6 MEDIUM (needs Brett for the live half) - Twilio signature check on `/sms-inbound` is log-only by default
- `smsInboundSignatureGate` runs, but `smsSigReadMode` (21247) returns `log` unless Config `SMS_INBOUND_SIGNATURE_MODE` is exactly `enforce`; in log mode a forged text is handled as before. `handleInboundSMS` (21299) then lets the sender number act as the vendor: body `YES` accepts and `NO` declines and unassigns that vendor's latest Assigned work order (updateStatus, `updateWOFields`), and texts Brett.
- I did not read the live Config, so I do not know if enforce is on. Verdict: **confirmed default; needs Brett** to confirm the switch is `enforce` (and that `TWILIO_AUTH` is set). First step: flip to enforce after checking the failure ledger shows no genuine text failing the check.

### S-7 MEDIUM-LOW - `/fi/report` answers with the requester's email and uses a delete-list scrub
- `fiReport` (54097) returns `inspection: fiInspHeaderOut(...)` (53742), which includes `client_email`, `client_name`, `inspector` and `report_token`. The report page does not use `client_email` (grep of `inspection-report.html`). The report link is meant to be handed to owners and tenants, so the partner's contact email goes with it. The doc scrub is a delete-named-fields list (`fiScrubDocForReport`, `delete doc.booking`, and so on), the same class that leaked on Aug 24: any new inspection field is public until someone remembers to delete it.
- Verdict: **confirmed**. Data at risk: partner staff email and name. First step: return a named allow-list for the report header, and add a test that lists the keys of the public answer.

### S-8 LOW-MEDIUM - Public routes make uncached Sheets reads; one flood can freeze the whole Hub
- No per-IP limit exists on public routes. `fiReport` reads `FI_Inspections` fresh before it checks the token (53691 `fiReadFresh`), `shiftChangesForToken` (52856) drops the tab cache on every call, `/health` (36890) reads four tabs plus Config, and each PIN try reads and writes `PIN_Lockout`. When the shared Sheets read quota runs out the router answers every caller, Brett included, with the 429 "system is busy" message (line 1460).
- Verdict: **confirmed from reading; not load-tested**. First step: add a small per-IP limiter (the delivery RSVP one, `deliveryRsvpRate`, is the model) and a miss-cache on `fiReport` like `/fi/photo/view` already has.

### S-9 LOW - Error text and counts on public routes
- `/health` (36890) puts `'ERROR: ' + e.message` into its public answer, plus row counts for four tabs and the last 6 characters of the Sheet id; `logAttachment` returns `{error: e.message}` (20150) on the public attach routes; `fiRoute` wrapper returns `detail` (first 160 characters of the error) on the public `/fi/*` routes. The router-level 500 is already generic (lines 1460-1475).
- Verdict: **confirmed, low**. First step: return a short ref instead of the error text on those paths (the router already has the ref pattern).

### S-10 LOW - Secrets compared with `===`, not constant time
- `_tok !== env.WORKER_SECRET` (line 330), and the twelve narrow tokens (`_syncOk` 339 and the rest of that block) use `===`. `verifySessionToken`, `alertPushTokenOk`, `schedTokenOk` and the delivery token do compare in constant time, and `ctEq` exists (57271). Also, a blank (not unset) `WORKER_SECRET` would match a blank header; unset is safe.
- Verdict: **confirmed, low, theoretical over the network**. First step: route all token compares through `ctEq` and refuse a blank secret.

### Needs Brett (not filed, judgment calls)
- WO share page (`woSharedRead`, line 34488) returns lock-box codes, tenant name and phone to a share-link holder before the vendor accepts the job (the code comment says accept-gating was deliberately left off). Is that intended?
- `SELFTEST_TOKEN` (`selfTestVendorFileView`, 3667) streams any logged internal file (vendor bills, invoices) for a known `wo_id` plus `file_id`. Where is that token kept, and does it need to read bills?
- `HUB_PROD_RO_TOKEN` is a deny-list (every future GET is reachable unless listed in `HUB_PROD_RO_EXCLUDE_PATHS`, line 525). A new GET that mutates would be reachable by it. Consider an allow-list or a test that fails on any GET handler that writes.
- `woSharedUploadSession` allow-lists the file type word but I did not see a MIME or size limit before the Drive session is created (read only the top of `createUploadSession`, 20086). Verify.
- Session tokens last 90 days and cannot be revoked one by one (`makeSessionToken`, 34773).
- A wrong first name on a right PIN counts a failure against the real person's PIN (a vendor or tenant can be locked out for 5 minutes by anyone who knows their PIN and guesses the name wrong). Same lock design as S-2.
- AR report page (`arReportView`, 32139) shows the linked work order's `Description` (300 characters) to the customer; it is free text.
- Staging write guard for cleaner links checks column `Link_Token` (37660) while `strFindCleaner` reads `Token` (50158); fail-closed on staging only, but the names disagree.

## Checklist results (step 3, a-h)

### 3a Every `PUBLIC_PATHS` entry (list at line 259; verdict is what it returns, to whom, can it leak notes, phones, PINs, codes, money)
| Entry | Verdict |
|---|---|
| `/health` | Public by design. No values leaked; shows counts, config presence flags, 6-char sheet tail, raw error text. See S-8, S-9. |
| `/version` | Fine. Build stamp only. |
| `/vendor-by-pin`, `/tenant-by-pin`, `/owner-by-pin` | Return the caller's own record and a signed session only after PIN. Weak lock and owner name check: S-2. Vendor answer includes the vendor's own rate (own data). |
| `/sms-inbound` | Signature check log-only by default: S-6. |
| `/qb/connect`, `/qb/callback`, `/qb/webhook` | Public names with NO handler (fall through to 404). Safe today. Risk: whoever adds a handler ships it public. Remove from the list. |
| `/gemini-context` | Token compared to `GEMINI_CONTEXT_TOKEN`, 404 on miss or unset, no-store. Token lives in a URL (logged). OK, low. |
| `/gmail/callback` | Needs a signed 15-minute `gmail-oauth` state; Google email must match the sender; all text HTML-escaped. OK. |
| `/wo/shared` (read) | Signed 24h view token plus last-4 phone gate with per-WO lock (`woSharedUnlock`). Answer is an allow-list; includes lock-box codes and tenant phone (needs Brett). No cost or margin fields (max price only to the assigned vendor). |
| `/wo/shared/unlock` | Per-WO lock via `PIN_Lockout`; revocation by `Share_Rev`. OK (lock can be used to annoy the vendor, low). |
| `/wo/shared/upload-session`, `/log-attachment` | Token gated, file type allow-listed. `log-attachment`: S-4. Upload size/MIME: needs Brett list. |
| `/wo/shared/status`, `/note`, `/checklist`, `/receipt`, `/bill-extract` | Token gated and bound to the token's WO and vendor. Status allow-listed (`WO_SHARE_STATUSES`). `bill-extract` spends AI credit but needs the token. OK. |
| `/wo/shared/bill` | S-3. |
| `/selftest/invoice-extract`, `/selftest/vendor-file-view` | Need `SELFTEST_TOKEN` (fixed-length compare, 503 when unset). Token reaches any internal file: needs Brett. |
| `/ar-report/view`, `/ar-report/pay-link` | Signed link bound to one customer; pay-link checks the invoice's customer chain roots at the token's owner (`arReportPayLink`). OK. Shows WO description: needs Brett list. |
| `/scope-proposal/view`, `/sign`, `/px` | Signed, revocable (`Link_Rev`) link. View is an allow-list, no vendor cost, no `note` (planted check passes). Sign stores the customer's own picks, ignores cost. `px` only records an open. OK. |
| `/vendor-setup/contact-extract`, `/submit` | S-1. |
| `/owner-onboard/info`, `/check-pin`, `/submit` | Single-use invite token (144 bits), expiry, per-token PIN-check cap, claim before write. OK. Prefill (name, phone, email) goes only to the invite holder. |
| `/insp-book/info`, `/slots`, `/request`, `/status`, `/cancel`, `/mine`, `/ics` | Customer `Book_Token` or booking `Manage_Token`, length 16 minimum, exact match, blank tokens rejected. Answers use `inspPublicBooking` (no phone, email, notes). OK. |
| `/insp-book/approval`, `/decide` | HMAC booking token, constant-time compare. Answer is the whole booking row minus Manage_Token (`inspAdminBooking`); it is Brett's link. OK, low. |
| `/insp-change/info`, `/approve`, `/reschedule` | Change token length 20 minimum, or HMAC batch token. Cache dropped per call: S-8. OK otherwise. |
| `/fix/page`, `/answer`, `/upload-session`, `/log-attachment` | Signed expiring token bound to one follow-up and tenant, hash checked. Answer is small (first name, address, spec, office phone). Photos only (MIME allow-list, count cap). `log-attachment`: S-4. |
| `/delivery/rsvp` | HMAC token with constant-time compare, per-IP rate limit, no phone or order number returned. OK. |
| `/str/c/page`, `/mark`, `/offer`, `/cancel`, `/ics` | Cleaner token length 24 minimum, exact match. Returns the cleaner's own name and tasks only. OK. |
| `/fi/report`, `/fi/photo/view` | Random 18-char report token (`inspRandToken(18)`); photos proxied, Drive stays private; unpublished report needs admin. Photo view has a miss cache. `report`: S-7, S-8. |
| `/failure/report` | Anonymous caller can only file a capped P2 row (message 300 chars, forced severity, `reportFailure` can drop with 429). OK; the Hub screen that shows these must escape the text (not checked). |

Public before the gate but not in the list: `/r/<code>` short link (rate limited, HMAC verified, redirects only to the portal origin: OK) and `/tasks/*` (own login and checks, the agent routes need `HUB_PROD_RO_TOKEN` or `HUB_PROD_WRITE_TOKEN`; not reviewed inside the Durable Object).

### 3b Narrow tokens (method and path match, constant-time, fail closed when the secret is unset)
All are `!!env.X && _tok === env.X && method/path` (fail closed when unset; exact method plus path). Compare is `===` (S-10) except where noted.
| Token | Reaches | Verdict |
|---|---|---|
| `WORKER_SECRET` | everything | Full admin. Fail closed if unset; blank-secret edge and `!==` compare: S-10. |
| `CONTACTS_SYNC_TOKEN` | GET `/tenants /owners /vendors /properties /units`, POST `/contact/augment` | Reads PINs: S-5. |
| `TRASH_NUDGE_TOKEN` | GET `/trash/unbilled` | OK (property labels and counts). |
| `OPS_QUEUE_TOKEN` | GET `/ops-queue`, POST `/ops-queue-prepare`, `-status`, `-stage`, `/ops-queue/risk-check`, `/ops-queue/sync` | OK; narrow writes enforced by `queueStagePlan` (not re-read tonight). |
| `SCOUT_QUEUE_TOKEN` | POST `/ops-queue/scout-submit` | OK; insert-only proposed rows, cap 20 per call. |
| `PROPOSAL_SIGN_TOKEN` | POST `/proposal/sign` | OK; append only. |
| `CRON_SWEEP_TOKEN` | POST `/cron/sweep` | OK; manual only. |
| `ALERT_PUSH_TOKEN` | POST `/admin-notify` | OK; constant time, blank refused, daily cap. |
| `INTAKE_TOKEN` | POST `/intake/email`, `/intake/delivery-email` | OK; handler parks anything uncertain. Plus Google id-token path with rejection alerts. |
| `HUB_TEST_TOKEN` and UI test sentinel | GET and POST, staging only (`isStaging`), writes only TEST- records | OK by design; sentinel needs an open window (max 2 h). |
| `HUB_PROD_RO_TOKEN` | any GET not in the exclude list | PIN and config secrets scrubbed from its answers (32413). Deny-list design: needs Brett list. |
| `HUB_PROD_WRITE_TOKEN` | POST on the `HUB_PROD_WRITE_PATHS` list | OK; allow-list. Each path must stay idempotent and money-free (not re-read tonight). |
| `HUB_PROD_QB_RO_TOKEN` | POST `/qb/find-bills`, `/qb/vendor-reconcile` | OK; QuickBooks reads only. |
| Scheduler token (Config `Scheduler_Token`) | POST `/cron/run`, GET `/cron/status` | OK; constant time, fail closed on blank or short, loud 503 if Config unreadable. |
| `SELFTEST_TOKEN`, `GEMINI_CONTEXT_TOKEN` | See 3a | See 3a. |

### 3c Customer-facing JSON: fields returned vs shown
Checked: scope proposal (allow-list, clean), AR report (customer's own invoices; WO description note), fix page (clean), delivery RSVP (clean, explicitly minimal), insp-book (clean), STR cleaner (own tasks), WO share (vendor-safe allow-list, codes and tenant phone shown by design), field inspection report (S-7). Not checked: the HTML pages themselves beyond a few greps.

### 3d Public QuickBooks routes
`/qb/test` (743), `/qb/accounts` (747) and `/qb/setup-trades` (748) are **not** in `PUBLIC_PATHS` today; they sit after the auth gate (admin secret, `HUB_PROD_RO_TOKEN` excludes `/qb/setup-trades`). The brief's "known soft spots" text is out of date on this: **false positive, no change needed**. The only public QuickBooks-related names are `/qb/connect`, `/qb/callback`, `/qb/webhook`, which have no handler. The public AR pay-link calls QuickBooks but only after the token and customer-chain check. No QuickBooks finding to tell Brett.

### 3e `/sms-inbound` Twilio signature
Check exists and uses HMAC against the URL and sorted params (`twilioSignatureCheck`), failures reported with rate-limited ledger rows; default mode is log-only: S-6.

### 3f Uploads
Fix-check uploads: photo MIME allow-list and a count cap. Share-link uploads: type word allow-listed (invoice and bill refused since Dec 3); MIME and size not seen (needs Brett list). Drive file ids are random and not listed to non-owners; but the caller supplies the id on the log step (S-4). Report photos proxied through the Worker, Drive stays private.

### 3g Error messages and secrets in logs
Router 500 is generic with a ref (lines 1460-1475): good. Echoes remain on `/health`, `logAttachment`, `/fi/*` (S-9). Logged detail: `pin` is stored in `PIN_Lockout` as the guessed text (plaintext guesses, including near-misses of real PINs); `denySessionIdentity` and telemetry notes carry session ids, not secrets. `config-redaction` covers Config and the RO token scrub; not covered: the contacts-sync token (S-5). Not checked: Worker `console.error` lines for secrets.

### 3h CORS, Origin and rate limits
CORS is `Access-Control-Allow-Origin: *` (line 23) with header tokens, no cookies, so a foreign site cannot ride a logged-in browser. Acceptable; one note: portal session tokens are accepted as `?t=` in the URL for file views (`/vendor-file/view`, `/owner-file/view`, `/tenant/insurance-cert`) and PINs sit in `by-pin` query strings, so both can land in logs and referrers. No Origin allow-list exists. Rate limits: PIN lock (S-2), WO share per-WO lock, delivery RSVP per IP, owner onboarding per token, failure report cap; nothing per IP elsewhere (S-8).

## What was and was not verified
- Verified by reading: everything above, at commit `3b3abdc`. One mutation check was run in a scratch copy (planted check). The existing test `test/scope-proposal-note-leak.test.mjs` was run on the real file.
- Not verified: no request was sent to production or staging; no secret, Config value or sheet row was read; no exploit was tried (S-2, S-3, S-4, S-8 are from reading the code paths, not demonstrated); Config switches and which secrets are set are unknown; `ROLE_SCOPES`, the Durable Objects, the HTML pages and most admin routes were not reviewed.

## Next quarter
Re-run the same 3a-3h table, diff the `PUBLIC_PATHS` list and the narrow-token block against this note, and add one leak test per public data route. The runbook and the quarterly reminder wait for Brett's approval of the skill decision.
