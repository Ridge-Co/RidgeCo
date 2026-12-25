# Autonomy Guardrails — v1.0

**Status:** Locked Aug 7, 2026. Governs every background / scheduled / overnight agent that acts on
BrettOS. Read `brett-context` + `brett-flow` first. Pairs with `BUILD_ORDER_v1.0` (autonomy substrate
B-140s), `CONTINUOUS_IMPROVEMENT_STRATEGY_v1.0` (the Optimizer), and the two verifier skills
(`test-verified-builds`, `ridgeco-validate`). **Nothing in this file may be loosened by an agent — only
Brett changes it.**

## Why this exists (the two burns)
The Hub has broken twice, both from unverified change hitting production: (1) a status write that
returned `success:true` and silently changed nothing (FEATURE_LOG rule 6/19), and (2) a non-prod branch
build that deployed to production and 403'd the live Hub (rule 18). An agent writing + deploying code
unattended, overnight, to a system that moves QuickBooks money and holds tenant PII is how those become
routine. This file is the lane that makes overnight self-improvement safe.

## The autonomy ladder — what an agent may do WITHOUT Brett
| Rung | Action | Autonomous? | Conditions |
|---|---|---|---|
| **0 — Propose** | research, rank, surface opportunities; read-only reads | ✅ yes | The Scout/Reviewer live here. No writes of any kind. |
| **1 — Prepare** | write the complete change to a working copy, run `test-verified-builds` + `ridgeco-validate`, leave a tested+validated change-set + report | ✅ yes (overnight) | **NEVER deploys.** Output is a ready-to-ship diff/full-file + a passing validator report + the exact acceptance criteria checked. Stops at the deploy gate. |
| **2 — Auto-ship (earned, narrow)** | apply + deploy a change | ⚠️ only for the SAFE class below, only after the validator has passed ≥5 real Rung-1 cycles for that class, with auto-rollback on smoke-fail | Whitelisted safe class ONLY. Logs telemetry. Any smoke-test fail → auto-revert + alert Brett. |
| **3 — Gated** | anything in the GATED list below | ❌ never autonomous | Always Brett's explicit hand, in a PAT-equipped/interactive session. |

Default posture today: **Rung 0 + Rung 1 only.** Rung 2 stays off until Brett turns it on per-class.

## Risk classification — what is SAFE vs GATED
**GATED (Rung 3 — never autonomous, ever):**
- Any QuickBooks call, invoice, bill, payment, or anything that moves money.
- Any write to tenant / owner / vendor PII (phone, email, name, PIN, ID) or lock/access codes.
- Any change to auth, `WORKER_SECRET`/secrets, role scopes, or the auth gate.
- Deleting, renaming, or reordering columns on a live Sheet tab; schema changes to existing tabs.
- Deploying hand-edited money-, customer-, or auth-facing worker.js/index.html/vendor.html code.
- Anything touching CHEP / Winchester financials or the private data repo.
- Sending SMS/email to a real customer/owner/tenant (drafts are fine; sending is gated).

**SAFE class (eligible for Rung 2 once earned):**
- Additive, read-only Worker endpoints that touch no money/PII/auth.
- Internal Dev-Log / admin tools that only Brett (admin secret) can reach.
- New, isolated Sheet tabs the agent creates (like `Ops_Telemetry`) — never edits to existing tabs.
- Copy / text / label changes with no logic change.
- Telemetry, logging, and internal reporting.
Everything not explicitly SAFE is treated as GATED until Brett classifies it, with ONE exception for build-queue rows (Queue v3, Dec 17 2026, Brett's decision): approval defaults SAFE. A queue row approved with no risk chosen is stored SAFE (a token approval of a row with no risk stays GATED; only Brett's own approval defaults SAFE). The built-diff guard then forces GATED for: money math or posting, QuickBooks calls, send paths (texts and email), sign-in / PIN / session / secret / lockbox and other access codes, contact-field writes, sheet schema changes (ensureColumns, column lists), and anything that runs against the live Sheet or on its own (context/sheet-ops, .py/.sh/.yml under .github or context). Also GATED: a write to the Config tab or any setConfigKey call (a live Hub setting), a write to the Tenants, Owners, Owner_Users or Vendors tabs, a router change that lets a request header or query value skip sign-in, and money math under neutral names (qty * unit, hours * 85, base * 0.1). Anything the guard cannot read is GATED, and so is a row whose built change was never checked: GET /ops-queue returns risk_checked (false until risk-check has run on the Hub's own read of that row's PR, and false again as soon as the PR head moves, the PR number changes, or the Hub cannot read the current head). Also GATED: a changed line in an owner, tenant, vendor or crew page that names a money field (Customer_Total, Vendor_Cost, Markup, Profit, Amount, Total, Price, Cost, Balance, Rate), and a KV put or setConfig with a token, secret, session, password or PIN key, and the merge helper and any R-2 self-merge must run risk-check themselves immediately before merging and fail closed (risk_checked false, a 503 or an unreadable file means GATED, no merge). The guard only tightens, never loosens, and the wording of a proposal no longer decides risk. Brett can flip any row either way. Brett's own Merge tap on a card whose check verdict is green is his explicit hand for merging a GATED change (Rung 3).

## The overnight loop (how "improve while I sleep" actually runs)
1. **Scout/Reviewer (Rung 0)** propose + rank → the ranked list + bench (already built).
2. **Brett greenlights** items (or pre-approves a class). Only greenlit items enter the build queue.
3. **Prepare agent (Rung 1, overnight)** takes the top greenlit item, writes the complete change to a
   working copy, runs `test-verified-builds` (runnable checks against the deployed Worker) +
   `ridgeco-validate` (built-vs-brief), and produces: the change-set, the validator verdict, the
   acceptance criteria it checked, and any gaps. **It does not push or deploy.**
4. **Morning gate.** Brett reviews the ready change (one-tap). On approval, a **PAT-equipped /
   interactive session applies + deploys** — this is where the token lives, and the human gate and the
   auth gate are deliberately the same gate. For the SAFE class at Rung 2, this step may auto-run.
5. **Feedback to the backlog.** Every cycle updates `OPTIMIZER_ROUND_LOG` (bench, re-scored) and adjusts
   `BACKLOG` priorities. Shipped items → Completed; new problems found → new items. The loop informs the
   priorities; it does not silently reorder them past Brett.

## Why headless agents can't deploy (and why that's the point)
Scheduled/overnight sessions run in an ephemeral container with **no GitHub PAT and no `WORKER_SECRET`**
(verified Aug 7 — no platform secret store). So a headless agent literally cannot push or deploy. That
means Rung 1 is the ceiling for a purely autonomous run by construction: it prepares, it hands off, a
gated session ships. The auth limitation and the safety requirement point to the same design — do not
try to "fix" it by planting a token in a headless run; the hand-off IS the guardrail.

## Hard rules (non-negotiable)
- **No autonomous change ships without a passing `ridgeco-validate` AND `test-verified-builds` report.**
- **`Success`/verified status is written by the verifier from live state, never by the builder's own claim** (FEATURE_LOG 51).
- **Kill switch:** a `Config` flag `autonomy_enabled` (default the conservative posture). Agents check it; when off, Rung 1+ stops at propose-only.
- **No silent scope creep:** an agent that hits a GATED boundary mid-task STOPS and surfaces it — it does not route around the gate.
- **Log every autonomous action to `Ops_Telemetry`** so the Reviewer can see what the loop did.

## Sequencing (honest)
Ship order, highest-leverage first: (1) this policy [DONE]; (2) the Rung-1 Prepare overnight agent
(prepares + validates, never deploys) — the real "improve while I sleep" engine; (3) turn on Rung 2
auto-ship for ONE narrow safe class only after the validator has earned it. Do not skip to (3).

## Addendum, Dec 24 2026 (queue 459): the ONE autonomous QuickBooks action
Brett's Dec 19 2026 decision allows exactly one thing to happen without a click: when an owner signs a scope proposal, the Hub creates the **upfront (deposit) milestone customer invoice** in QuickBooks and emails it through QuickBooks (`scopeAutoBillUpfront`).
- Still gated, never autonomous: vendor bills, payments, voids, edits to an invoice, `/qb/pay-bills`, combined invoices, anything after the first deposit invoice. The vendor's share of the deposit waits until the customer has paid; Phase 2 (automatic vendor bill) needs Brett's own yes first.
- It starts OFF. Config `scope_auto_bill_enabled` must be TRUE (Brett sets it after merge and after a staging check). FALSE is the instant rollback.
- Guards: once-only Config lock `scope_autobill_<signatureId>`; never twice on a QuickBooks invoice id; an error after the QuickBooks call started is "unknown" and is never retried (Brett is told to check QuickBooks); demo and test records and `DEPOSIT_SWEEP_SKIP_SCOPES` are never billed; if the Hub cannot tell whether a record is demo, it bills nothing.
- Every failure is a P0 failure row and is visible on the Signed Proposals milestone. Every success writes an `Ops_Telemetry` row (`scope_auto_bill`) and an `AR_Reminders` row.
