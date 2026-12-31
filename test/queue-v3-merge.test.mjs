// Build Queue v3, PR C (Dec 18 2026): the Worker half of the merge helper.
//  1 GET /ops-queue?merge_requested=1 (small, tapped rows only)  2 token writes: merge_result / pr_verdict / clearing a tap, never setting one
//  3 scout-submit PR rows, brief / plan rows, dedupe both ways  4 the Prepare route skips plans and rows that already have a brief.
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name) {
  let i = src.indexOf('async function ' + name + '('); if (i < 0) i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function grabConst(name) {
  const i = src.indexOf('const ' + name + ' = '); if (i < 0) throw new Error('missing const ' + name);
  let d = 0, j = i;
  for (; j < src.length; j++) { const c = src[j]; if ('[({'.includes(c)) d++; else if ('])}'.includes(c)) d--; else if (c === ';' && d === 0) break; }
  return src.slice(i, j + 1);
}
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };
const CONSTS = ['OPS_QUEUE_COLS', 'QUEUE_STAGES', 'QUEUE_SHIPPED_STAGES', 'QUEUE_STAGE_FAMILY', 'QUEUE_STUCK_MS', 'QUEUE_KINDS', 'QUEUE_STAGE_FIELDS', 'QUEUE_STAGE_ADMIN_FIELDS',
  'QUEUE_BLOCKED_ON', 'QUEUE_TOKEN_FROM', 'QUEUE_TOKEN_TO', 'QUEUE_PREPARE_STAGES', 'QUEUE_BRIEF_MAX', 'QUEUE_BRIEF_MIN', 'QUEUE_STAGE_LOG_MAX'];
const FNS = ['queueBlockerIds', 'isSnoozed', 'snoozeUntilFromDays', 'cleanPrNumber', 'queueLegacyStage', 'queueStageOf', 'queueStuckInfo', 'queueLogAppend', 'queueResolveRisk', 'queueStagePlan', 'queueBriefIsReal', 'queuePreparePlan',
  'validateScoutSubmitItems', 'buildScoutQueueRow', 'buildPrQueueRow', 'findQueuePrMatch', 'findQueueBriefPathMatch'];
const L = new Function(CONSTS.map(grabConst).join('\n') + '\n' + FNS.map(grab).join('\n') + '\nreturn { ' + CONSTS.concat(FNS).join(', ') + ' };')();

const NOW = Date.parse('2026-12-18T15:00:00Z');
const PRROW = (o) => Object.assign({ ID: '9', Title: 'T', Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', PR_Number: '771', Kind: 'pr', Merge_Requested_At: '2026-12-18T14:00:00.000Z' }, o || {});
const tok = (r, req, ctx) => L.queueStagePlan(r, Object.assign({ id: '9' }, req), Object.assign({ admin: false, actor: 'broker', nowMs: NOW }, ctx || {}));

// ── 2. token writes ──
ok(L.OPS_QUEUE_COLS.includes('Brief_Path'), 'Brief_Path column exists');
let p = tok(PRROW(), { merge_requested: true });
ok(!p.ok && p.status === 403, 'a token can NEVER set merge_requested:true');
p = tok(PRROW({ Merge_Requested_At: '' }), { merge_requested: true });
ok(!p.ok && p.status === 403, '...even when no tap is there');
p = tok(PRROW(), { merge_requested: 'no' });
ok(!p.ok, 'a non-boolean value is refused too');
p = tok(PRROW(), { merge_requested: false, merge_result: 'Conflicts with newer changes; needs a re-cut' });
ok(p.ok && p.fields.Merge_Requested_At === '' && /^Conflicts/.test(p.fields.Merge_Result), 'clear + merge_result in one call works');
p = tok(PRROW(), { merge_requested: false });
ok(!p.ok && p.status === 428 && p.code === 'need_pr_state', 'clear with no result asks for the PR state first');
p = tok(PRROW(), { merge_requested: false }, { prState: 'open' });
ok(!p.ok && p.status === 409, 'clear with no result while the PR is open is refused');
p = tok(PRROW(), { merge_requested: false }, { prState: 'merged' });
ok(p.ok && p.fields.Merge_Requested_At === '', 'clear with no result is fine once the PR is merged');
p = tok(PRROW(), { merge_requested: false }, { prState: 'closed' });
ok(p.ok && p.fields.Merge_Requested_At === '', '...or closed');
p = tok(PRROW(), { merge_requested: false }, { prState: null, prCheckError: 'x' });
ok(!p.ok && p.status === 503, 'GitHub unreadable: refused loudly, tap kept');
p = tok(PRROW(), { merge_requested: false, merge_result: '   ' });
ok(!p.ok, 'a blank merge_result does not count as a reason');
p = tok(PRROW(), { merge_result: 'x'.repeat(450) });
ok(p.ok && p.fields.Merge_Result.length === 300, 'token merge_result is cut at 300');
p = L.queueStagePlan(PRROW(), { id: '9', merge_result: 'x'.repeat(450) }, { admin: true, actor: 'Brett', nowMs: NOW });
ok(p.fields.Merge_Result.length === 450, 'Brett keeps the 500 limit');
const good = { verdict: 'ready', reason: 'merged', head: 'abc', files: ['a'], main_shas: {}, at: '2026-12-18T15:00:00Z' };
p = tok(PRROW(), { pr_verdict: good });
ok(p.ok && JSON.parse(p.fields.PR_Verdict).verdict === 'ready', 'token can write a good pr_verdict');
p = tok(PRROW(), { pr_verdict: { verdict: 'nope' } });
ok(!p.ok && p.status === 400, 'a bad pr_verdict shape is still refused');
p = tok(PRROW(), { snooze_days: 3 });
ok(!p.ok && p.status === 400, 'other admin-only fields are still unknown to a token');
p = tok(PRROW(), { stage: 'dropped', reason: 'x' });
ok(!p.ok, 'token still cannot drop');
p = L.queueStagePlan(PRROW(), { id: '9', merge_requested: false }, { admin: true, actor: 'Brett', nowMs: NOW });
ok(p.ok && p.fields.Merge_Requested_At === '', "Brett's Cancel still works with no extras");
p = tok(PRROW({ Merge_Requested_At: '' }), { merge_requested: false });
ok(p.ok || p.noop, 'clearing a tap that is not there is harmless');

// ── 1. read ──
{
  const COLS = ['ID', 'Title', 'Status', 'Stage', 'Build_State', 'Plain_Impact', 'Kind', 'Risk_Class', 'Risk_Reason', 'PR_Number', 'Merge_Requested_At', 'Merge_Result', 'PR_Verdict', 'Problem', 'Build_Brief'];
  const rows = [];
  for (let i = 1; i <= 60; i++) rows.push({ ID: String(i), Title: 't' + i, Status: 'proposed', Problem: 'long '.repeat(50), Build_Brief: 'b'.repeat(500) });
  rows.push({ ID: '70', Title: 'late', Status: 'done', Stage: 'pr_open', Build_State: 'pr_open', Kind: 'pr', PR_Number: '752', Merge_Requested_At: '2026-12-18T14:00:00.000Z', Plain_Impact: 'x' });
  rows.push({ ID: '71', Title: 'early', Status: 'done', Stage: 'pr_open', Build_State: 'pr_open', Kind: 'pr', PR_Number: '738', Merge_Requested_At: '2026-12-18T09:00:00.000Z', Risk_Class: 'GATED', Risk_Reason: 'money' });
  rows.push({ ID: '72', Title: 'not tapped', Status: 'done', Stage: 'pr_open', Build_State: 'pr_open', Kind: 'pr', PR_Number: '700' });
  let ghCalls = 0;
  const helpers = { json: (o, s) => ({ status: s || 200, body: o }), isMissingTabError: () => false, OPS_QUEUE_TAB: 'Q', cleanPrNumber: L.cleanPrNumber, ghPublicJson: async () => { ghCalls++; return []; },
    sheetsRequest: async () => ({ values: [COLS, ...rows.map(r => COLS.map(c => r[c] || ''))] }) };
  const pre = ['QUEUE_STAGE_FAMILY', 'QUEUE_STUCK_MS', 'QUEUE_HOLDABLE'].map(grabConst).join('\n') + ['isSnoozed', 'queueLegacyStage', 'queueStageOf', 'queueStuckInfo', 'queuePhaseInfo', 'queueChainHints', 'queueBlockerIds', 'queueHeldBy', 'queueApplyBlockers', 'queueCanHold'].map(grab).join('\n');   // v4 (Dec 21 2026): chain hints
  const read = new Function(...Object.keys(helpers), pre + '\n' + grab('opsQueueRead') + '\nreturn opsQueueRead;')(...Object.values(helpers));
  const r = (await read({}, { searchParams: new URLSearchParams('merge_requested=1') })).body;
  ok(r.ok && r.count === 2 && r.queue.map(x => x.ID).join() === '71,70', 'only tapped rows, oldest tap first');
  eq(Object.keys(r.queue[0]), ['ID', 'Title', 'Plain_Impact', 'Kind', 'Risk_Class', 'Risk_Reason', 'PR_Number', 'Merge_Requested_At', 'Merge_Result', 'PR_Verdict', 'stage', 'risk_checked', 'Merge_After', 'chain_after', 'chain_why'], 'the agreed small field list (Build Queue v4, Dec 21 2026: + Merge_After and the worked-out chain)');
  ok(JSON.stringify(r).length < 1500, 'payload stays small (' + JSON.stringify(r).length + ' bytes for 63 rows in the sheet)');
  ok(r.queue[0].stage === 'pr_open' && r.queue[0].risk_checked === false, 'stage and risk_checked are present');
  const none = (await read({}, { searchParams: new URLSearchParams('merge_requested=1') })); rows.splice(60, 2);
  const e = (await read({}, { searchParams: new URLSearchParams('merge_requested=1') })).body;
  ok(e.ok && e.count === 0 && e.queue.length === 0, 'no taps: an empty list');
  const all = (await read({}, { searchParams: new URLSearchParams('') })).body;
  ok(all.queue.length > 50, 'the normal read is unchanged');
  ok(/HUB_PROD_RO_TOKEN && _tok === env\.HUB_PROD_RO_TOKEN && request\.method === 'GET'/.test(src), 'the read-only prod token covers GET routes (and /ops-queue is not excluded)');
  const ex = src.slice(src.indexOf('const HUB_PROD_RO_EXCLUDE_PATHS'), src.indexOf(';', src.indexOf('const HUB_PROD_RO_EXCLUDE_PATHS')));
  ok(!/ops-queue/.test(ex), '/ops-queue is not on the read-only exclusion list');
}

// ── 3. scout-submit ──
{
  const pool = [{ ID: '12', Title: 'Old', Status: 'done', PR_Number: '700' }, { ID: '30', Title: 'Brief row', Status: 'dropped', Brief_Path: 'project: claude/X-brief.md' }, { ID: '40', Title: 'Prop', Status: 'proposed' }, { ID: '41', Title: 'Hashed', Status: 'done', PR_Number: '#655' }];
  const added = [];
  const COLS = Object.keys(pool.reduce((o, r) => Object.assign(o, r), {}));
  const helpers = { json: (o, s) => ({ status: s || 200, body: o }), isMissingTabError: () => false, OPS_QUEUE_TAB: 'Q', OPS_REVIEW_TAB: 'R', OPS_REVIEW_COLS: [], OPS_QUEUE_COLS: L.OPS_QUEUE_COLS,
    ensureTab: async () => {}, ensureColumns: async () => {}, getShippedIndex: async () => ({ ok: true, index: [] }), findShippedMatch: () => null, findQueueMatch: () => null,
    sheetsRequest: async () => ({ values: [COLS, ...pool.map(r => COLS.map(c => r[c] || ''))] }),
    addRow: async (env, tab, row) => { if (tab === 'Q') added.push(row); return { status: 200 }; },
    cleanPrNumber: L.cleanPrNumber, validateScoutSubmitItems: L.validateScoutSubmitItems, buildScoutQueueRow: L.buildScoutQueueRow, buildPrQueueRow: L.buildPrQueueRow,
    findQueuePrMatch: L.findQueuePrMatch, findQueueBriefPathMatch: L.findQueueBriefPathMatch, updateQueueRowOrThrow: async () => {} };
  const submit = new Function(...Object.keys(helpers), grab('opsQueueScoutSubmit') + '\nreturn opsQueueScoutSubmit;')(...Object.values(helpers));
  const go = async (items) => (await submit({}, { items })).body;
  let r = await go([{ kind: 'pr', pr_number: 771, title: 'queue v3 (D)', impact: 'Merge button works', body: 'x' }]);
  ok(r.queued === 1 && added.length === 1, 'a new PR lands');
  const a = added[0];
  ok(a.Stage === 'pr_open' && a.Status === 'done' && a.Build_State === 'pr_open' && a.Kind === 'pr' && a.PR_Number === '771', 'at pr_open, Kind pr, PR number kept');
  ok(a.Risk_Class === '' && a.Approved_By === '' && a.Filed_By === 'pr-scout' && a.Plain_Impact === 'Merge button works', 'unchecked (blank risk), Approved_By blank, Filed_By pr-scout, Plain_Impact from the item');
  eq(L.queueStageOf(a, NOW), 'pr_open', 'queueStageOf agrees it is pr_open');
  r = await go([{ kind: 'pr', pr_number: 700, title: 'dup by number' }]);
  ok(r.queued === 0 && r.skipped_duplicates.length === 1 && r.skipped_duplicates[0].duplicate_of === '12', 'skipped when ANY row (even done) has that PR number');
  r = await go([{ kind: 'pr', pr_number: '655', title: 'dup by hashed number' }]);
  ok(r.queued === 0 && r.skipped_duplicates[0].duplicate_of === '41', 'PR numbers compare cleaned on both sides ("#655" == 655)');
  r = await go([{ kind: 'pr', pr_number: '#700', title: 'dup, hashed input' }]);
  ok(r.queued === 0 && r.skipped_duplicates[0].duplicate_of === '12', 'a "#700" in the item matches 700 in the sheet');
  r = await go([{ kind: 'pr', pr_number: 801, title: 'Thing (queue #40)', body: '' }]);
  ok(r.queued === 0 && r.skipped_duplicates[0].duplicate_of === '40', 'skipped when the title names an existing "queue #N"');
  r = await go([{ kind: 'pr', pr_number: 802, title: 'x', body: 'Built for queue #99999' }]);
  ok(r.queued === 1, 'a "queue #N" that is not a row does not block');
  r = await go([{ kind: 'pr', title: 'no number' }]);
  ok(r.error && /pr_number/.test(r.error), 'a PR item with no number is a 400');
  r = await go([{ kind: 'switch_on', title: 'x' }]);
  ok(r.error && /kind must be/.test(r.error), 'unknown kinds are refused');
  added.length = 0;
  r = await go([{ kind: 'brief', title: 'B', brief_path: 'project: claude/new-brief.md', plain_impact: 'Does a thing' }, { kind: 'plan', title: 'P', brief_path: 'repo: context/P.md' }]);
  ok(r.queued === 2 && added.length === 2, 'brief and plan rows land');
  ok(added.every(x => x.Status === 'proposed' && x.Risk_Class === '' && x.Approved_By === 'scout-reuse-radar'), 'never approved, never SAFE');
  ok(added[0].Kind === 'brief' && added[0].Brief_Path === 'project: claude/new-brief.md' && added[0].Plain_Impact === 'Does a thing' && added[1].Kind === 'plan', 'Kind, Brief_Path, Plain_Impact stored');
  eq(L.queueStageOf(added[0], NOW), 'review', 'they sit at review');
  r = await go([{ kind: 'brief', title: 'again', brief_path: 'project: claude/other-brief.md' }]);
  ok(r.queued === 1, 'a different path is new');
  r = await go([{ kind: 'brief', title: 'again', brief_path: ' project: claude/X-brief.md' }]);
  ok(r.queued === 0 && r.skipped_duplicates[0].duplicate_of === '30', 'same Brief_Path (any stage, even dropped, case/space-insensitive) is skipped');
  ok(L.buildScoutQueueRow({ title: 'plain' }, 'n', 'n').Kind === undefined, 'ordinary proposals are untouched (no Kind set)');
}

// ── 4. Prepare ──
{
  const base = { ID: '5', Status: 'greenlit', Title: 'x' };
  ok(L.queuePreparePlan(base, 'brief text', NOW).ok, 'an ordinary greenlit row can still be prepared');
  // queue #619: a plan is refused only while it waits for Brett (stage review); once approved or queued it is accepted
  let q = L.queuePreparePlan(Object.assign({}, base, { Kind: 'plan', Status: 'proposed' }), 'b', NOW);
  ok(!q.ok && q.status === 409 && /plan/.test(q.error), 'a plan in review gets no brief written');
  q = L.queuePreparePlan(Object.assign({}, base, { Kind: 'plan', Stage: 'approved' }), 'b', NOW);
  ok(q.ok, 'an approved plan gets its brief');
  q = L.queuePreparePlan(Object.assign({}, base, { Kind: 'plan', Status: 'prepared', Stage: 'queued' }), 'b', NOW);
  ok(q.ok, 'a queued plan gets its brief');
  q = L.queuePreparePlan(Object.assign({}, base, { Kind: 'brief', Brief_Path: 'repo: context/X.md' }), 'b', NOW);
  ok(q.ok, 'a brief row WITH a Brief_Path is still prepared (an approved backfilled brief needs a runnable Build_Brief)');
  q = L.queuePreparePlan(Object.assign({}, base, { Kind: 'brief' }), 'b', NOW);
  ok(q.ok, 'a brief row with no path is still prepared normally');
}
// ── S1: PR-filed rows cannot be pushed into the build lane by a token ──
{
  const filed = PRROW({ Merge_Requested_At: '', Filed_By: 'pr-scout', Approved_By: '' });
  for (const to of ['approved', 'queued', 'building', 'review', 'snoozed']) {
    p = tok(filed, { stage: to });
    ok(!p.ok && p.status === 403, 'token cannot move a PR-filed row to ' + to);
  }
  const kindOnly = PRROW({ Merge_Requested_At: '', Approved_By: '' });
  p = tok(kindOnly, { stage: 'approved' });
  ok(!p.ok && p.status === 403, 'Kind=pr with blank Approved_By is covered even without Filed_By');
  p = tok(filed, { stage: 'blocked', blocked_reason: 'needs Brett' });
  ok(p.ok, 'a token may still block it');
  p = tok(PRROW({ Merge_Requested_At: '', Filed_By: 'pr-scout' }), { stage: 'merged' }, { prMerged: true });
  ok(p.ok, 'a token may still mark it merged (GitHub-confirmed)');
  p = tok(PRROW({ Merge_Requested_At: '', Approved_By: 'Brett' }), { stage: 'building' });
  ok(p.ok, 'a Kind=pr row Brett approved is not locked');
  p = L.queueStagePlan(filed, { id: '9', stage: 'approved' }, { admin: true, actor: 'Brett', nowMs: NOW });
  ok(p.ok, 'Brett can approve a PR-filed row');
  ok(L.OPS_QUEUE_COLS.includes('Filed_By'), 'Filed_By column exists');
}

// ── S3: the Worker stamps who wrote pr_verdict ──
{
  p = tok(PRROW(), { pr_verdict: Object.assign({}, good, { by: 'brett' }) });
  ok(p.ok && JSON.parse(p.fields.PR_Verdict).by === 'broker', 'a token cannot claim by:brett; the credential name wins');
  p = L.queueStagePlan(PRROW(), { id: '9', pr_verdict: Object.assign({}, good, { by: 'someone else' }) }, { admin: true, actor: 'Brett', nowMs: NOW });
  ok(JSON.parse(p.fields.PR_Verdict).by === 'brett', "Brett's own writes are stamped brett");
  p = tok(PRROW(), { pr_verdict: good });
  ok(JSON.parse(p.fields.PR_Verdict).by === 'broker', 'stamped even when the caller sent nothing');
  p = tok(PRROW({ PR_Verdict: JSON.stringify(good) }), { pr_verdict: '' });
  ok(p.ok && p.fields.PR_Verdict === '', 'clearing a verdict still works (nothing to stamp)');
}
console.log('queue-v3-merge: ' + n + ' checks passed');
