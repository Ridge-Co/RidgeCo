// Build Queue v3, PR A (Dec 17 2026): new columns, the new /ops-queue-stage fields, the freshPr rule, the SAFE default and the narrowed diff guard.
// Pulls the REAL functions out of worker.js. The risk guard is also run against REAL past diffs of this repo (test/fixtures/queue-v3/*.diff,
// cut with `git show -U0` from merged PRs): money / QuickBooks / text-send PRs must stay GATED, display-only and docs-only PRs must be SAFE.
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  const start = src.slice(i - 6, i) === 'async ' ? i - 6 : i;
  return src.slice(start, j + 1);
}
function grabConst(name) {
  const i = src.indexOf('const ' + name + ' = ');
  if (i < 0) throw new Error('missing const ' + name);
  let d = 0, j = i;
  for (; j < src.length; j++) { const c = src[j]; if ('[({'.includes(c)) d++; else if ('])}'.includes(c)) d--; else if (c === ';' && d === 0) break; }
  return src.slice(i, j + 1);
}
let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };
const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };

const CONSTS = ['OPS_QUEUE_COLS', 'QUEUE_STAGES', 'QUEUE_SHIPPED_STAGES', 'QUEUE_STAGE_FAMILY', 'QUEUE_STUCK_MS', 'QUEUE_STAGE_LOG_MAX', 'QUEUE_BULK_MAX', 'QUEUE_KINDS',
  'QUEUE_STAGE_FIELDS', 'QUEUE_STAGE_ADMIN_FIELDS', 'QUEUE_BLOCKED_ON', 'QUEUE_TOKEN_FROM', 'QUEUE_TOKEN_TO', 'QUEUE_RISK_RULES'];
const FNS = ['isSnoozed', 'snoozeUntilFromDays', 'cleanPrNumber', 'prStateToBuildState', 'queueLegacyStage', 'queueStageOf', 'queueStuckInfo', 'queueLogAppend',
  'queueRiskGuard', 'queueRiskGuardText', 'queueRowText', 'queueResolveRisk', 'queueStagePlan', 'queueActorOf', 'queueSyncStageFields', 'queueDeployVerdict'];
const L = new Function(CONSTS.map(grabConst).join('\n') + '\n' + FNS.map(grab).join('\n') + '\nreturn { ' + CONSTS.concat(FNS).join(', ') + ' };')();

// ── 1. columns ────────────────────────────────────────────────────────────────────────────────────────────
for (const c of ['Kind', 'Plain_Impact', 'Merge_Requested_At', 'Merge_Result', 'PR_Verdict', 'Overlap_Verdict']) ok(L.OPS_QUEUE_COLS.includes(c), 'OPS_QUEUE_COLS has ' + c);
eq(L.OPS_QUEUE_COLS.length, new Set(L.OPS_QUEUE_COLS).size, 'no duplicate columns');
ok(!L.QUEUE_STAGES.includes('merge_requested'), 'no new stage was added (queue_sync would undo it)');
eq(L.QUEUE_KINDS, ['proposal', 'brief', 'plan', 'pr', 'switch_on', 'branch'], 'the six kinds');
// GET /ops-queue returns whole rows, so new columns come back with no code change
ok(/rows = v\.slice\(1\)\.map\(r => \{ const o = \{\}; hs\.forEach/.test(grab('opsQueueRead')), 'opsQueueRead returns every sheet column');

// ── 2. /ops-queue-stage fields ───────────────────────────────────────────────────────────────────────────
const NOW = Date.parse('2026-12-17T15:00:00Z'), H = 3600000;
const row = (o) => Object.assign({ ID: '1', Title: 'T', Status: 'greenlit' }, o || {});
const plan = (r, req, admin = true) => L.queueStagePlan(r, req, { admin, actor: admin ? 'Brett' : 'queue token', nowMs: NOW });
const PR = row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Risk_Class: 'GATED' });
let p = plan(PR, { id: '1', merge_requested: true });
ok(p.ok && p.fields.Merge_Requested_At === '2026-12-17T15:00:00.000Z' && p.fields.Stage === undefined, 'merge_requested:true on pr_open with a PR number sets Merge_Requested_At and nothing about the stage');
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Requested_At: 'x', Merge_Result: 'needs check' }), { id: '1', merge_requested: false });
ok(p.ok && p.fields.Merge_Requested_At === '' && p.fields.Merge_Result === undefined, 'merge_requested:false clears the tap');
p = plan(row({ Stage: 'review', Status: 'proposed' }), { id: '1', merge_requested: true });
ok(!p.ok && p.status === 409 && /PR is open/.test(p.error), 'merge cannot be requested on a row that is not pr_open');
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open' }), { id: '1', merge_requested: true });
ok(!p.ok && p.status === 409, 'merge cannot be requested without a PR number');
p = plan(PR, { id: '1', merge_requested: 'yes' });
ok(!p.ok && p.status === 400, 'merge_requested must be a boolean');
p = plan(PR, { id: '1', merge_requested: true }, false);
ok(!p.ok && p.status === 400 && /merge_requested/.test(p.error), 'a token cannot set merge_requested (unknown field for it)');
p = plan(PR, { id: '1', merge_requested: true, merge_result: 'old' });
ok(p.ok && p.fields.Merge_Result === 'old', 'a new tap clears Merge_Result unless the caller sends one');
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Result: 'needs check' }), { id: '1', merge_requested: true });
ok(p.ok && p.fields.Merge_Result === '', 'a new tap starts with a clean Merge_Result');
// moving away from pr_open spends the tap
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Requested_At: 'x', Risk_Class: 'SAFE' }), { id: '1', stage: 'merged' });
ok(p.ok && p.fields.Merge_Requested_At === '', 'moving to merged clears Merge_Requested_At');
p = plan(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Requested_At: 'x' }), { id: '1', stage: 'snoozed', snooze_days: 21 });
ok(p.ok && p.fields.Merge_Requested_At === '', 'snoozing clears Merge_Requested_At');
// token-settable fields
for (const [k, v, cell] of [['merge_result', 'branch is behind main', 'Merge_Result'], ['overlap_verdict', 'Combined into #12: same page', 'Overlap_Verdict'], ['plain_impact', 'Brett sees every PR in one list', 'Plain_Impact'], ['kind', 'brief', 'Kind'], ['pr_verdict', { head: 'abc', verdict: 'green' }, 'PR_Verdict']]) {
  p = plan(row(), { id: '1', [k]: v }, false);
  ok(p.ok && p.fields[cell] === (typeof v === 'object' ? JSON.stringify(v) : v), 'a token can set ' + k);
  p = plan(row(), { id: '1', [k]: v }, true);
  ok(p.ok && p.fields[cell] !== undefined, 'Brett can set ' + k + ' too');
}
p = plan(row(), { id: '1', kind: 'nonsense' }); ok(!p.ok && p.status === 400, 'unknown kind is 400');
p = plan(row({ Kind: 'pr' }), { id: '1', kind: '' }); ok(p.ok && p.fields.Kind === '', 'blank kind (= proposal) is allowed');
p = plan(row(), { id: '1', pr_verdict: 'not json' }); ok(!p.ok && p.status === 400, 'pr_verdict must be valid JSON');
p = plan(row(), { id: '1', pr_verdict: '{"a":"' + 'x'.repeat(4100) + '"}' }); ok(!p.ok && p.status === 400, 'pr_verdict over 4000 characters is refused');
p = plan(row(), { id: '1', plain_impact: 5 }); ok(!p.ok && p.status === 400, 'plain_impact must be text');
p = plan(row(), { id: '1', bogus: 1 }); ok(!p.ok && p.status === 400 && /unknown field/.test(p.error), 'unknown fields are still 400');
p = plan(null, { id: '1', kind: 'pr' }); ok(!p.ok && p.status === 404, 'unknown id is still 404');
// sync leaves the tap alone, except when the PR merges
const prRow = row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Merge_Requested_At: 'x', Merge_Result: 'needs check' });
let f = L.queueSyncStageFields(prRow, 'pr_open', { state: 'open' }, '752', NOW);
ok(f.Merge_Requested_At === undefined && f.Merge_Result === undefined, 'queue_sync on an open PR does not touch Merge_Requested_At / Merge_Result');
f = L.queueSyncStageFields(prRow, 'live', { merged_at: '2026-12-17T14:00:00Z' }, '752', NOW);
ok(f.Stage === 'merged' && f.Merge_Requested_At === '' && f.Merge_Result === undefined, 'queue_sync clears Merge_Requested_At when the PR merges, leaves Merge_Result');
f = L.queueSyncStageFields(row({ Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752' }), 'live', { merged_at: '2026-12-17T14:00:00Z' }, '752', NOW);
ok(f.Stage === 'merged' && f.Merge_Requested_At === undefined, 'a merge with no tap writes no extra cell');
ok(/Merge_Requested_At: ''/.test(grab('queueDeployStep')), 'the merged -> live step clears Merge_Requested_At too');

// ── 3. freshPr: a Kind=pr row keeps its PR number ────────────────────────────────────────────────────────
const prKind = row({ Kind: 'pr', Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '752', Risk_Class: 'GATED' });
p = plan(prKind, { id: '1', stage: 'snoozed', snooze_days: 21 });
ok(p.ok && p.fields.PR_Number === undefined, 'Kind=pr: snooze keeps PR_Number');
p = plan(prKind, { id: '1', stage: 'review' });
ok(p.ok && p.fields.PR_Number === undefined, 'Kind=pr: send back keeps PR_Number');
p = plan(Object.assign({}, prKind, { Stage: 'snoozed' }), { id: '1', stage: 'approved' });
ok(p.ok && p.fields.PR_Number === undefined, 'Kind=pr: re-approve keeps PR_Number');
p = plan(Object.assign({}, prKind, { Kind: '' }), { id: '1', stage: 'review' });
ok(p.ok && p.fields.PR_Number === '', 'a normal row still clears PR_Number when sent back (a rebuild starts clean)');

// ── 4. risk default ──────────────────────────────────────────────────────────────────────────────────────
eq(L.queueResolveRisk('', {}), { risk: 'SAFE', reason: 'default safe' }, 'blank -> SAFE, reason "default safe"');
eq(L.queueResolveRisk('AUTO', { Title: 'Fix the invoice total' }), { risk: 'SAFE', reason: 'default safe' }, 'AUTO -> SAFE whatever the wording');
eq(L.queueResolveRisk('GATED', {}).risk, 'GATED', 'explicit GATED stays GATED');
eq(L.queueResolveRisk('SAFE', {}).risk, 'SAFE', 'explicit SAFE stays SAFE');
eq(L.queueResolveRisk('safe-ish', {}).risk, 'GATED', 'a misspelt label stays GATED');
p = plan(row({ Status: 'proposed', Title: 'TEST-Fix the invoice total' }), { id: '1', stage: 'approved' });
ok(p.ok && p.fields.Risk_Class === 'SAFE' && p.risk === 'SAFE', 'approving with no risk stores SAFE');
p = plan(row({ Status: 'proposed' }), { id: '1', stage: 'approved', risk_class: 'GATED' });
ok(p.fields.Risk_Class === 'GATED', 'approving with an explicit GATED stores GATED');
ok(/queueResolveRisk\(body\.risk_class\)/.test(grab('opsQueueUpdate')), 'opsQueueUpdate resolves AUTO the same way');

//@@4@@
