// D-35 (Dec 11 2026): POST /ops-queue-prepare also attaches briefs to rows Brett approved or moved to queued (pinned),
// not only to Status 'greenlit'. Pulls the REAL queuePreparePlan + opsQueuePrepare out of worker.js and runs them against an
// in-memory fake sheet. Nothing touches the network, a real sheet, GitHub or Twilio.
// Run: node test/ops-queue-prepare.test.mjs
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

// ── fake sheet ──────────────────────────────────────────────────────────────────────────────
const S = { rows: [], loseWrite: false, fails: [], writes: 0 };
const json = (o, s) => ({ status: s || 200, body: o });
let COLS = null;
const helpers = {
  json,
  isMissingTabError: () => false,
  ensureTab: async () => {},
  ensureColumns: async () => {},
  reportFailure: async (_e, f) => { S.fails.push(f); return { ok: true }; },
  sheetsRequest: async (_e, method, path) => {
    if (method === 'GET' && path === '/values/Ops_Build_Queue') return { values: [COLS, ...S.rows.map(r => COLS.map(c => (r[c] === undefined ? '' : String(r[c]))))] };
    throw new Error('unexpected sheet call ' + method + ' ' + path);
  },
  // Same contract as the real updateRowVerified: writes, reads back, throws on any field that did not keep.
  updateRowVerified: async (_e, _t, id, f) => {
    const r = S.rows.find(x => String(x.ID) === String(id)); if (!r) throw new Error('row ' + id + ' did not read back');
    S.writes++;
    if (S.loseWrite) throw new Error('Ops_Build_Queue row ' + id + ' did not keep: ' + Object.keys(f).join(', '));
    Object.assign(r, f); return Object.assign({}, r);
  },
};
const CONSTS = ['OPS_QUEUE_COLS', 'QUEUE_STAGE_FAMILY', 'QUEUE_PREPARE_STAGES', 'QUEUE_BRIEF_MAX', 'QUEUE_BRIEF_MIN'];
const FNS = ['isSnoozed', 'queueLegacyStage', 'queueStageOf', 'queueBriefIsReal', 'queuePreparePlan', 'opsQueuePrepare'];
const code = CONSTS.map(grabConst).join('\n') + '\n' + FNS.map(grab).join('\n') + `
const OPS_QUEUE_TAB = 'Ops_Build_Queue';
return { OPS_QUEUE_COLS, QUEUE_BRIEF_MAX, ${FNS.join(', ')} };`;
const L = new Function(...Object.keys(helpers), code)(...Object.values(helpers));
COLS = L.OPS_QUEUE_COLS;
for (const c of ['ID', 'Status', 'Build_State', 'Build_Brief', 'Stage', 'Pinned']) ok(COLS.includes(c), 'queue column ' + c + ' exists');

const row = (o) => Object.assign({ ID: '7', Title: 'TEST-prepare row', Status: 'greenlit', Build_State: '', Build_Brief: '', Stage: '', Pinned: '' }, o);
const reset = (rows) => { S.rows = rows.map(r => Object.assign({}, r)); S.loseWrite = false; S.fails = []; S.writes = 0; };
const prep = (body) => L.opsQueuePrepare({}, body);
const BRIEF = '# Build brief\nDo the thing.';

// ── 1. greenlit still works exactly as before (brief saved, Status -> prepared) ───────────
reset([row({})]);
let r = await prep({ id: '7', brief: BRIEF });
eq(r.status, 200, 'greenlit row: 200');
ok(r.body.success === true, 'greenlit row: success:true kept for existing callers');
eq(S.rows[0].Status, 'prepared', 'greenlit row: Status moves to prepared');
eq(S.rows[0].Build_Brief, BRIEF, 'greenlit row: brief saved');
eq(L.queueStageOf(S.rows[0], Date.now()), 'approved', 'greenlit row: stage stays approved after prepare');

// greenlit + Stage queued (Brett moved it to queued): Status -> prepared keeps it queued and pinned
reset([row({ Stage: 'queued', Pinned: 'TRUE' })]);
r = await prep({ id: '7', brief: BRIEF });
eq(r.status, 200, 'greenlit + queued: 200');
eq(L.queueStageOf(S.rows[0], Date.now()), 'queued', 'greenlit + queued: still stage queued after prepare (the nightly runner still picks it)');
eq(S.rows[0].Pinned, 'TRUE', 'greenlit + queued: Pinned untouched');
eq(r.body.stage, 'queued', 'response names the stage');

// ── 2. queued and approved rows (Status prepared, no brief yet) are now accepted, brief only ──
for (const [label, extra, want] of [
  ['stage queued (pinned)', { Status: 'prepared', Stage: 'queued', Pinned: 'TRUE' }, 'queued'],
  ['stage approved', { Status: 'prepared', Stage: 'approved' }, 'approved'],
  ['stage approved (blank Stage, worked out from Status)', { Status: 'prepared', Stage: '' }, 'approved'],
]) {
  reset([row(extra)]);
  const before = Object.assign({}, S.rows[0]);
  r = await prep({ id: '7', brief: BRIEF });
  eq(r.status, 200, label + ': 200');
  eq(S.rows[0].Build_Brief, BRIEF, label + ': brief saved');
  for (const k of ['Status', 'Build_State', 'Stage', 'Pinned']) eq(S.rows[0][k], before[k], label + ': ' + k + ' unchanged');
  eq(L.queueStageOf(S.rows[0], Date.now()), want, label + ': stage unchanged');
  eq(L.queuePreparePlan(before, BRIEF, Date.now()).fields, { Build_Brief: BRIEF }, label + ': the plan writes ONLY Build_Brief');
}

// a queued/approved row that already has a brief is not overwritten
// (#619: the fixture text is now a real 50+ character brief; a shorter saved value counts as broken and is replaced, see section 2b)
const REAL = 'Brett wrote this brief by hand and it has enough text to be real.';
reset([row({ Status: 'prepared', Stage: 'queued', Pinned: 'TRUE', Build_Brief: REAL })]);
r = await prep({ id: '7', brief: BRIEF });
eq(r.status, 409, 'queued row with a saved brief: 409');
eq(S.rows[0].Build_Brief, REAL, 'saved brief not replaced');
eq(S.writes, 0, 'nothing written');

// ── 2b. queue #619: approved plans get briefs, broken saved briefs are replaced ─────────────
// (a) an approved or queued Kind=plan row gets the brief; only Build_Brief changes, Kind stays
for (const [label, extra] of [['approved', { Status: 'greenlit', Stage: 'approved' }], ['queued', { Status: 'prepared', Stage: 'queued' }]]) {
  reset([row(Object.assign({ Kind: 'plan' }, extra))]);
  const before = Object.assign({}, S.rows[0]);
  r = await prep({ id: '7', brief: BRIEF });
  eq(r.status, 200, 'plan row at ' + label + ': 200');
  eq(S.rows[0].Build_Brief, BRIEF, 'plan row at ' + label + ': brief saved');
  eq(S.rows[0].Kind, 'plan', 'plan row at ' + label + ': Kind stays plan');
  for (const k of ['Stage', 'Pinned', 'Build_State']) eq(S.rows[0][k], before[k], 'plan row at ' + label + ': ' + k + ' unchanged');
  eq(r.body.replaced_broken, false, 'plan row at ' + label + ': nothing broken was replaced');
}
// (b) a plan still in review is refused, with the plan wording, and nothing is written
reset([row({ Kind: 'plan', Status: 'proposed', Stage: '' })]);
r = await prep({ id: '7', brief: BRIEF });
eq(r.status, 409, 'plan row in review: 409');
ok(/plan/.test(r.body.error), 'plan row in review: plan wording kept');
eq(S.writes, 0, 'plan row in review: nothing written');
// (c) a saved "sha256:PLACEHOLDER" is replaced and reported
reset([row({ Status: 'prepared', Stage: 'queued', Build_Brief: 'sha256:PLACEHOLDER' })]);
r = await prep({ id: '7', brief: BRIEF });
eq(r.status, 200, 'placeholder brief: replaced (200)');
eq(S.rows[0].Build_Brief, BRIEF, 'placeholder brief: new text saved');
eq(r.body.replaced_broken, true, 'placeholder brief: replaced_broken reported');
// (d) a saved value under 50 characters is replaced; the same value at 60 characters is not
reset([row({ Status: 'prepared', Stage: 'queued', Build_Brief: 'x'.repeat(30) })]);
r = await prep({ id: '7', brief: BRIEF });
eq(r.status, 200, '30-character saved brief: replaced');
eq(r.body.replaced_broken, true, '30-character saved brief: reported');
// (e) a real 60-character brief is never replaced (D-35)
reset([row({ Status: 'prepared', Stage: 'queued', Build_Brief: 'y'.repeat(60) })]);
r = await prep({ id: '7', brief: BRIEF });
eq(r.status, 409, '60-character saved brief: refused');
eq(S.rows[0].Build_Brief, 'y'.repeat(60), '60-character saved brief: untouched');
eq(S.writes, 0, '60-character saved brief: nothing written');
// 49 characters is broken, 50 is real
eq(L.queueBriefIsReal('z'.repeat(49)), false, '49 characters is not a real brief');
eq(L.queueBriefIsReal('z'.repeat(50)), true, '50 characters is a real brief');
eq(L.queueBriefIsReal('sha256:' + 'a'.repeat(80)), false, 'a long file reference is not a real brief');
eq(L.queueBriefIsReal('   '), false, 'blank is not a real brief');
// (f) a NEW brief that is only a file reference is refused (400), on greenlit and on queued rows, nothing written
for (const extra of [{ Status: 'greenlit' }, { Status: 'prepared', Stage: 'queued' }]) {
  reset([row(extra)]);
  r = await prep({ id: '7', brief: 'sha256:abc:/x' });
  eq(r.status, 400, 'file-reference brief refused: 400 ' + JSON.stringify(extra));
  ok(/did not resolve/.test(r.body.error), 'file-reference brief: plain message');
  eq(S.writes, 0, 'file-reference brief: nothing written');
}
// short new briefs are still accepted (the other test files send 'b' and 'brief text')
reset([row({})]);
r = await prep({ id: '7', brief: 'b' });
eq(r.status, 200, 'a short new brief is still accepted');

// ── 3. every other stage is still refused, and nothing is written ─────────────────────────
const refused = {
  building: { Status: 'building', Build_State: 'building' },
  pr_open: { Status: 'done', Build_State: 'pr_open', PR_Number: '900' },
  live: { Status: 'done', Build_State: 'live', Stage: 'live' },
  done: { Status: 'done', Build_State: '' },
  dropped: { Status: 'dropped' },
  blocked: { Status: 'held', Build_State: 'held' },
  snoozed: { Status: 'proposed', Snooze_Until: new Date(Date.now() + 5 * 86400000).toISOString() },
  review: { Status: 'proposed' },
  'review (pinned but never approved)': { Status: 'proposed', Pinned: 'TRUE' },
  'stale Stage queued on a building row': { Status: 'building', Build_State: 'building', Stage: 'queued' },
};
for (const [label, extra] of Object.entries(refused)) {
  reset([row(Object.assign({ Build_Brief: '' }, extra))]);
  const before = JSON.stringify(S.rows[0]);
  r = await prep({ id: '7', brief: BRIEF });
  eq(r.status, 409, label + ': refused with 409');
  ok(/cannot prepare/.test(r.body.error), label + ': plain refusal message');
  eq(JSON.stringify(S.rows[0]), before, label + ': row untouched');
  eq(S.writes, 0, label + ': nothing written');
}

// ── 4. it can never move a row to building or done ─────────────────────────────────────────
for (const extra of [{}, { Stage: 'queued', Pinned: 'TRUE' }, { Status: 'prepared', Stage: 'approved' }, { Status: 'prepared', Stage: 'queued' }]) {
  const p = L.queuePreparePlan(row(extra), BRIEF, Date.now());
  ok(p.ok, 'plan ok for ' + JSON.stringify(extra));
  ok(!['building', 'done', 'dropped'].includes(p.fields.Status), 'never writes Status building/done/dropped');
  ok(!('Build_State' in p.fields) && !('Stage' in p.fields) && !('Pinned' in p.fields), 'never writes Build_State, Stage or Pinned');
  ok(Object.keys(p.fields).every(k => ['Status', 'Build_Brief'].includes(k)), 'only Status/Build_Brief can ever be written');
}

// ── 5. input errors, unknown ids, oversize briefs, lost writes ─────────────────────────────
reset([row({})]);
eq((await prep({ brief: BRIEF })).status, 400, 'id required');
eq((await prep({ id: '7' })).status, 400, 'brief required');
eq((await prep({ id: '999', brief: BRIEF })).status, 404, 'unknown id: 404');
reset([row({ Status: 'prepared', Stage: 'queued' })]);
r = await prep({ id: '7', brief: 'x'.repeat(L.QUEUE_BRIEF_MAX + 500) });
eq(S.rows[0].Build_Brief.length, L.QUEUE_BRIEF_MAX, 'brief capped at ' + L.QUEUE_BRIEF_MAX + ' characters (same cap as before)');
reset([row({ Status: 'prepared', Stage: 'queued' })]);
S.loseWrite = true;
r = await prep({ id: '7', brief: BRIEF });
eq(r.status, 500, 'a write that does not read back is a 500, never a quiet success');
ok(S.fails.length === 1 && S.fails[0].where === 'queue_prepare_write_lost' && S.fails[0].severity === 'P1', 'and files a P1 failure row');

// ── 6. token check unchanged (static) ─────────────────────────────────────────────────────
const gate = src.slice(src.indexOf('const _opsQueueOk'), src.indexOf('const _scoutOk'));
ok(/^const _opsQueueOk = !!env\.OPS_QUEUE_TOKEN\s+&& _tok === env\.OPS_QUEUE_TOKEN\s+&& \(/.test(gate), 'the queue token must be set AND match exactly');
ok(/\(request\.method === 'POST' && path === '\/ops-queue-prepare'\)/.test(gate), 'the queue token reaches POST /ops-queue-prepare only by POST');
ok(/!_opsQueueOk && /.test(src) && /if \(path === '\/ops-queue-prepare'\)\s+return await opsQueuePrepare\(env, body\);/.test(src), 'no token -> the normal 401 path; route still wired to opsQueuePrepare');
const writeList = src.match(/const HUB_PROD_WRITE_PATHS = \[([^\]]*)\];/)[1];
ok(!/ops-queue-prepare/.test(writeList), 'the broker write allow-list was not widened to /ops-queue-prepare');

console.log('ops-queue-prepare: ' + n + '/' + n + ' passing');
