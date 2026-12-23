// Build Queue v4 (Dec 21 2026), PR A (Worker + data): "Clear these". Brief: Project doc claude/build-queue-v4-clear-these-context-pack-dec21.md.
//  1 Business / Impact_Area: fixed lists, refused with a reason      2 Steps: list write keeps ticks, per-step tick, verifier reopen
//  3 two step ticks at the same moment both survive (REAL opsQueueStage on an in-memory sheet)
//  4 GET /ops-queue?view=page: every active row out of 1,000, left_out counted (REAL opsQueueRead)
//  5 merge chains (Merge_After, "Phase N of M")                       6 orphan PRs get a row (pure + REAL opsQueueSync)
//  7 Decision Inbox mirror / answer / cards (REAL handlers on an in-memory sheet): page fields kept, class C one at a time, reading writes nothing
//  8 auth: card text never reaches a narrow read token
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name) {
  let i = src.indexOf('async function ' + name + '('); if (i < 0) i = src.indexOf('\nfunction ' + name + '(') + 1;
  if (i <= 0) throw new Error('missing ' + name);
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
  'QUEUE_BLOCKED_ON', 'QUEUE_TOKEN_FROM', 'QUEUE_TOKEN_TO', 'QUEUE_STAGE_LOG_MAX', 'QUEUE_BULK_MAX',
  'QUEUE_BUSINESSES', 'QUEUE_IMPACT_AREAS', 'QUEUE_STEPS_MAX', 'QUEUE_PAGE_DONE_DAYS', 'QUEUE_HOLDABLE', 'QUEUE_BLOCKERS_TAB', 'QUEUE_BLOCKERS_SEED',
  'QUEUE_TICKS_TAB', 'QUEUE_TICKS_COLS', 'DI_MIRROR_TAB', 'DI_MIRROR_COLS', 'DI_LOG_TAB', 'DI_LOG_COLS', 'DI_ANSWERS', 'DI_MAX_CARDS', 'DI_STALE_MS'];
const FNS = ['queueBlockerIds', 'queueHeldBy', 'queueApplyBlockers', 'queueCanHold', 'queueTotals', 'queueBlockersRows', 'queueAttachPrItems', 'queueLearned', 'diMergePr', 'isSnoozed', 'snoozeUntilFromDays', 'cleanPrNumber', 'queueLegacyStage', 'queueStageOf', 'queueStuckInfo', 'queueLogAppend', 'queueResolveRisk', 'queueStagePlan',
  'validateScoutSubmitItems', 'buildScoutQueueRow', 'buildPrQueueRow', 'findQueuePrMatch', 'queueTagFields',
  'queueTagCanon', 'queueStepKey', 'queueStepsParse', 'queueStepsNormalize', 'queueStepsWithTicks', 'queueStepTick', 'queueValuesToObjects', 'queuePhaseInfo', 'queueChainHints',
  'queuePageRows', 'queueOrphanPrItems', 'queueTickId', 'diStatusNorm', 'diLatestIso', 'diLogState', 'diAnswerWaiting', 'diCardStuck', 'diMirrorMerge', 'diCardView', 'diAnswerPlan', 'col', 'idColIndex'];
const PURE = CONSTS.map(grabConst).join('\n') + '\n' + FNS.map(grab).join('\n') + '\n';
const L = new Function(PURE + 'return { ' + CONSTS.concat(FNS).join(', ') + ' };')();
const NOW = Date.parse('2026-12-21T16:00:00Z'), NOWISO = new Date(NOW).toISOString();

// ── 1. tags ──
eq(L.QUEUE_BUSINESSES, ['RidgeCo Hub', 'RidgeCo Marketing & Sales', 'Timbercloth & Iron', 'Cabin', 'Your AI System', 'New Ventures'], 'the six businesses Brett named (Q6)');
eq(L.QUEUE_IMPACT_AREAS, ['Safety & Fixes', 'Operations', 'Revenue', 'Saves You Time', 'Cost'], 'the five impact groups Brett named (Q6)');
ok(['Steps', 'Merge_After', 'Business', 'Impact_Area'].every(c => L.OPS_QUEUE_COLS.includes(c)), 'the four v4 columns are on the queue (additive, ensureColumns)');
eq(L.OPS_QUEUE_COLS.slice(-10), ['Steps', 'Merge_After', 'Business', 'Impact_Area', 'Blockers', 'Detail', 'Clarify_Ask', 'Clarify_At', 'Seen_At', 'Feedback'], '...appended at the end, v5 (Dec 22 2026) after them, so no existing column moves');
eq(L.queueTagCanon('business', 'timbercloth and iron').value, 'Timbercloth & Iron', 'case and "and" are forgiven');
eq(L.queueTagCanon('impact_area', '  saves you   time ').value, 'Saves You Time', 'spaces are forgiven');
eq(L.queueTagCanon('business', '').value, '', 'blank stays blank (the Untagged group)');
let tc = L.queueTagCanon('business', 'BarrelCo');
ok(!tc.ok && /not one of: RidgeCo Hub/.test(tc.error), 'an unknown business is refused with the list (the reason names the choices)');
ok(!L.queueTagCanon('impact_area', 5).ok, 'a number is refused');
const vs = L.validateScoutSubmitItems([{ title: 'x', business: 'Hub stuff' }]);
ok(!vs.ok && /business "Hub stuff" is not one of/.test(vs.error), 'scout-submit refuses an unknown business before anything is written');
ok(L.validateScoutSubmitItems([{ title: 'x', business: 'cabin', impact_area: 'cost' }]).ok, 'scout-submit accepts the list values in any case');
ok(L.validateScoutSubmitItems([{ title: 'x' }]).ok, 'no tags is still fine (blank = Untagged)');
let row = L.buildScoutQueueRow({ title: 'x', business: 'cabin', impact_area: 'safety and fixes' }, NOWISO, NOWISO);
ok(row.Business === 'Cabin' && row.Impact_Area === 'Safety & Fixes', 'a scout row stores the canonical tags');
ok(!('Business' in L.buildScoutQueueRow({ title: 'x' }, NOWISO, NOWISO)), 'no tags = no tag cells written');
row = L.buildPrQueueRow({ pr_number: 9, title: 'p', business: 'Your AI System', impact_area: 'Operations' }, NOWISO, NOWISO);
ok(row.Business === 'Your AI System' && row.Impact_Area === 'Operations' && row.Kind === 'pr', 'a PR row stores the tags too');
const ap = src.slice(src.indexOf('async function opsApprove('), src.indexOf('async function opsQueueRead('));
ok(/queueTagCanon\(tk, it\[tk\]\)[\s\S]*return json\(\{ error: tc\.error \}, 400\)/.test(ap) && ap.indexOf('queueTagCanon') < ap.indexOf('ensureTab('), 'opsApprove refuses an unknown tag before any write');

const R = (o) => Object.assign({ ID: '5', Title: 'Turn on push', Status: 'held', Build_State: 'held', Stage: 'blocked', Blocked_On: 'brett', Blocked_Reason: 'flip it', Risk_Class: 'SAFE', Kind: 'switch_on' }, o || {});
const plan = (r, req, ctx) => L.queueStagePlan(r, Object.assign({ id: r.ID }, req), Object.assign({ admin: true, actor: 'Brett', nowMs: NOW }, ctx || {}));
let p = plan(R(), { business: 'ridgeco hub', impact_area: 'Operations' });
ok(p.ok && p.fields.Business === 'RidgeCo Hub' && p.fields.Impact_Area === 'Operations' && /business RidgeCo Hub/.test(p.fields.Stage_Log), 'Move to group: the stage route stores canonical tags and logs it');
p = plan(R(), { business: 'Nope' });
ok(!p.ok && p.status === 400 && /not one of/.test(p.error), 'the stage route refuses an unknown business');
p = plan(R(), { impact_area: 'Cost' }, { admin: false, actor: 'build session' });
ok(p.ok && p.fields.Impact_Area === 'Cost', 'a session (the backfill) may tag rows with a token');
p = plan(R({ Business: 'Cabin' }), { business: '' });
ok(p.ok && p.fields.Business === '', 'blank clears a tag (back to Untagged)');

// ── 2. steps ──
let nl = L.queueStepsNormalize([{ text: 'Open Config', check: 'Claude reads Config push_first' }, 'Set push_first to TRUE']);
ok(nl.ok && nl.steps.length === 2 && nl.steps[1].check === 'you confirm' && nl.steps.every(s => /^[0-9a-f]{8}$/.test(s.key) && !('done' in s)), 'a list write: check defaults to "you confirm", each step gets a key, no done state in the list');
ok(L.queueStepKey('Open  config') === L.queueStepKey('open config') && L.queueStepKey('a') !== L.queueStepKey('b'), 'the key ignores case and spaces');
ok(!L.queueStepsNormalize(['Same', 'same']).ok, 'a repeated step is refused');
ok(!L.queueStepsNormalize(Array(21).fill(0).map((_, i) => 's' + i)).ok, 'more than 20 steps is refused');
ok(!L.queueStepsNormalize([{ text: '' }]).ok && !L.queueStepsNormalize('x').ok && !L.queueStepsNormalize(['y'.repeat(301)]).ok, 'empty text, a non-list and a 301-character step are refused');
ok(!L.queueStepsParse('{bad').ok && !L.queueStepsParse('{"a":1}').ok && L.queueStepsParse('').ok, 'a broken Steps cell is reported, blank is an empty list');
const SL = L.queueStepsNormalize(['A', { text: 'B', check: 'Claude checks /version' }, 'C', 'D']).steps;
const KEY = (t) => L.queueStepKey(t);
let ws = L.queueStepsWithTicks(SL, [{ Step_Key: KEY('A'), Done: 'TRUE', At: 'T1', By: 'Brett' }, { Step_Key: KEY('B'), Done: 'TRUE', At: 'T2', By: 'Brett' }, { Step_Key: KEY('B'), Done: 'FALSE', At: 'T3', By: 'queue token', Note: 'Not on yet' }]);
ok(ws.steps[0].done && ws.steps[0].done_by === 'Brett' && !ws.steps[1].done && ws.steps[1].note === 'Not on yet' && !ws.all_done, 'ticks are applied; the LAST tick per step wins (a reopen after a tick)');
const re = L.queueStepsNormalize(['D', 'new step', 'A']).steps;
ws = L.queueStepsWithTicks(re, [{ Step_Key: KEY('A'), Done: 'TRUE', At: 'T1', By: 'Brett' }]);
ok(ws.steps[2].done === true && ws.steps[1].done === false, 'a rewritten, reordered list keeps the tick on its step (keys, not positions)');
const S4 = JSON.stringify(SL);
p = plan(R({ Steps: S4 }), { step_index: 0, done: true });
ok(p.ok && !Object.keys(p.fields).length && p.ticks.length === 1 && p.ticks[0].Step_Key === KEY('A') && p.ticks[0].Done === 'TRUE' && p.ticks[0].By === 'Brett' && p.ticks[0].At === NOWISO, 'one tick = one tick row to APPEND, no cell written (not even Stage_Log)');
ok(p.steps.all_done === false && p.steps.index === 0, 'the answer says whether every step is now done');
p = plan(R({ Steps: S4 }), { step_index: 'all', done: true }, { stepTicks: [{ Step_Key: KEY('B'), Done: 'TRUE' }] });
ok(p.ok && p.ticks.length === 3 && p.steps.all_done === true, 'step_index "all" appends a tick only for the steps not done yet (item-level Done)');
p = plan(R({ Steps: S4 }), { step_index: 'all', done: false });
ok(!p.ok && p.status === 400, '"all" cannot untick everything');
p = plan(R({ Steps: S4 }), { step_index: 9, done: true });
ok(!p.ok && /0 to 3/.test(p.error), 'an index past the end is refused with the range');
p = plan(R({ Steps: '' }), { step_index: 0, done: true });
ok(!p.ok && p.status === 409 && /being written/.test(p.error), 'no steps yet = no tick (the card says "Steps being written")');
p = plan(R({ Steps: '{broken' }), { step_index: 0, done: true });
ok(!p.ok && p.status === 409, 'a broken Steps cell refuses a tick');
p = plan(R({ Steps: S4 }), { step_index: 0 });
ok(!p.ok && /go together/.test(p.error), 'step_index without done is refused');
p = plan(R({ Steps: S4 }), { steps: ['x'], step_index: 0, done: true });
ok(!p.ok && /not both/.test(p.error), 'a list write and a tick in one request are refused');
const TA = [{ Step_Key: KEY('A'), Done: 'TRUE', At: 'T', By: 'Brett' }];
p = plan(R({ Steps: S4 }), { step_index: 0, done: false }, { admin: false, actor: 'queue token', stepTicks: TA });
ok(!p.ok && /needs step_note/.test(p.error), 'the verifier must say why when it reopens a step');
p = plan(R({ Steps: S4 }), { step_index: 0, done: false, step_note: 'Not on yet: Config still reads FALSE' }, { admin: false, actor: 'queue token', stepTicks: TA });
ok(p.ok && p.ticks[0].Done === 'FALSE' && p.ticks[0].Note === 'Not on yet: Config still reads FALSE' && p.ticks[0].By === 'queue token', 'the verifier reopens with a one-line note the card shows');
p = plan(R({ Steps: S4 }), { step_index: 0, done: true }, { stepTicks: TA });
ok(p.ok && p.noop && p.ticks.length === 0, 'ticking a done step appends nothing');
p = plan(R(), { steps: [{ text: 'Flip push_first', check: 'Claude reads Config push_first' }] }, { admin: false, actor: 'queue token' });
ok(p.ok && JSON.parse(p.fields.Steps).length === 1 && /1 steps written/.test(p.fields.Stage_Log), 'the overnight steps writer (a token) writes the list');

// ── 3. ticks at the same moment all survive (REAL opsQueueStage, appends to Queue_Step_Ticks) ──
function memSheets(tabs, opts) {
  const st = { tabs: {}, writes: 0, delay: (opts && opts.delay) || 0, failures: [] };
  for (const [name, v] of Object.entries(tabs)) st.tabs[name] = v.map(r => r.slice());
  const colIdx = (letters) => letters.split('').reduce((a, c) => a * 26 + (c.charCodeAt(0) - 64), 0) - 1;
  const tick = () => new Promise(r => setTimeout(r, st.delay ? Math.random() * st.delay : 0));
  const tab = (name) => { if (!st.tabs[name]) { const e = new Error('Unable to parse range: ' + name); throw e; } return st.tabs[name]; };
  st.sheetsRequest = async (env, method, path, body) => {
    await tick();
    let m;
    if (method === 'GET' && (m = /^\/values\/([^!?:]+)$/.exec(path))) return { values: tab(m[1]).map(r => r.slice()) };
    st.writes++;
    if (path === '/values:batchUpdate') {
      for (const u of body.data) { const mm = /^([^!]+)!([A-Z]+)(\d+)$/.exec(u.range); const v = tab(mm[1]); const ci = colIdx(mm[2]), ri = Number(mm[3]) - 1; while (v.length <= ri) v.push([]); while (v[ri].length <= ci) v[ri].push(''); v[ri][ci] = u.values[0][0]; }
      return {};
    }
    if ((m = /^\/values\/([^!:]+):append\?valueInputOption=RAW$/.exec(path))) { tab(m[1]).push(...body.values.map(r => r.slice())); return {}; }
    if (method === 'PUT' && (m = /^\/values\/([^!]+)!A1:[A-Z]+\d+\?valueInputOption=RAW$/.exec(path))) { const v = tab(m[1]); body.values.forEach((r, i) => { v[i] = r.slice(); }); return {}; }
    if ((m = /^\/values\/([^!]+)!A(\d+):[A-Z]+\d+:clear$/.exec(path))) { st.tabs[m[1]] = tab(m[1]).slice(0, Number(m[2]) - 1); return {}; }
    throw new Error('unexpected sheets call ' + method + ' ' + path);
  };
  st.H = { json: (o, s) => ({ status: s || 200, body: o }), ensureColumns: async () => {}, sheetsRequest: st.sheetsRequest, invalidateTabCache: () => {},
    isMissingTabError: (e) => /Unable to parse range/.test(String(e && e.message)), ensureTab: async (env, name, cols) => { if (!st.tabs[name]) st.tabs[name] = [cols.slice()]; },
    reportFailure: async (env, f) => { st.failures.push(f); return { ok: true }; }, ghPublicJson: async () => { throw new Error('no GitHub here'); }, OPS_QUEUE_TAB: 'Q' };
  return st;
}
const HDR = ['ID', 'Title', 'Status', 'Build_State', 'Stage', 'Stage_Updated', 'Stage_By', 'Stage_Log', 'Blocked_Reason', 'Blocked_On', 'Held_Note', 'Risk_Class', 'Kind', 'Steps', 'Merge_After', 'Business', 'Impact_Area', 'PR_Number', 'Merge_Requested_At', 'Merge_Result'];
const toRow = (o) => HDR.map(h => o[h] == null ? '' : String(o[h]));
const LOGFNS = ['queueLogAppendRows', 'queueLogRead'];
function stageFn(sh) {
  const H = sh.H;
  return new Function(...Object.keys(H), PURE + LOGFNS.map(grab).join('\n') + '\n' + grab('opsQueueStage') + '\nreturn opsQueueStage;')(...Object.values(H));
}
const stepsAfter = (sh, id) => { const q = L.queueValuesToObjects(sh.tabs.Q).find(r => r.ID === id); return L.queueStepsWithTicks(L.queueStepsParse(q.Steps).steps, L.queueValuesToObjects(sh.tabs.Queue_Step_Ticks || []).filter(t => t.Queue_ID === id)).steps; };
for (let round = 0; round < 25; round++) {
  const sh = memSheets({ Q: [HDR, toRow(R({ Steps: S4 })), toRow(R({ ID: '6', Steps: S4 }))] }, { delay: 3 });
  const stage = stageFn(sh);
  const admin = { actor: { name: 'Brett', admin: true } }, verifier = { actor: { name: 'queue token', admin: false } };
  const res = await Promise.all([stage({}, { id: '5', step_index: 0, done: true }, admin), stage({}, { id: '5', step_index: 2, done: true }, verifier), stage({}, { id: '5', step_index: 3, done: true }, admin)]);
  const fin = stepsAfter(sh, '5');
  if (!(res.every(r => r.body.ok) && fin[0].done && fin[2].done && fin[3].done && !fin[1].done && fin[2].done_by === 'queue token')) {
    console.log(JSON.stringify(res.map(r => r.body)), JSON.stringify(fin)); assert.fail('round ' + round + ': a concurrent tick was lost');
  }
  if (sh.tabs.Q[1][HDR.indexOf('Steps')] !== S4) assert.fail('a tick rewrote the Steps cell');
}
ok(true, 'three ticks on one item at the same moment (page, verifier, page) all survive, 25 shuffled rounds; the Steps cell is never rewritten by a tick');
{
  const sh = memSheets({ Q: [HDR, toRow(R({ Steps: S4 })), toRow(R({ ID: '6', Steps: S4 }))] });
  const r = await stageFn(sh)({}, { ids: ['5', '6'], step_index: 'all', done: true }, { actor: { name: 'Brett', admin: true } });
  ok(r.body.ok && r.body.saved === 2 && r.body.results.every(x => x.steps && x.steps.all_done === true && x.confirmed), 'bulk Done: every selected item, each with its own result line');
  ok(stepsAfter(sh, '6').every(s => s.done && s.done_by === 'Brett'), '...and every step reads back done, with who');
  const r2 = await stageFn(sh)({}, { ids: ['5', '6'], step_index: 'all', done: true }, { actor: { name: 'Brett', admin: true } });
  ok(r2.body.results.every(x => x.noop), 'pressing Done again appends nothing');
  const lost = memSheets({ Q: [HDR, toRow(R({ Steps: S4 }))] });
  const realReq = lost.sheetsRequest;
  lost.H.sheetsRequest = async (env, m, path, body) => (/:append/.test(path) ? {} : realReq(env, m, path, body));   // the append "succeeds" but nothing lands
  const r3 = await stageFn(lost)({}, { id: '5', step_index: 1, done: true }, { actor: { name: 'Brett', admin: true } });
  ok(r3.status === 500 && /did not stick/.test(r3.body.error) && lost.failures.some(f => f.where === 'queue_step_tick_lost'), 'a tick that does not read back is a 500 plus a failure row, never a quiet success');
}
// merge_after: a bulk Merge tap with each PR's own wait-for
{
  const PRR = (id, pr) => R({ ID: id, Title: 'p' + id, Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', Kind: 'pr', PR_Number: pr, Blocked_On: '', Blocked_Reason: '' });
  const sh = memSheets({ Q: [HDR, toRow(PRR('10', '810')), toRow(PRR('11', '811')), toRow(PRR('12', '812'))] });
  const r = await stageFn(sh)({}, { ids: ['10', '11', '12'], merge_requested: true, merge_after: { '11': '810', '12': 811 } }, { actor: { name: 'Brett', admin: true } });
  ok(r.body.ok && r.body.saved === 3, 'bulk Merge of a 3-PR chain: all three taps saved');
  const ma = sh.tabs.Q.slice(1).map(x => x[HDR.indexOf('Merge_After')]), tapped = sh.tabs.Q.slice(1).map(x => x[HDR.indexOf('Merge_Requested_At')]);
  eq(ma, ['', '810', '811'], 'each PR stores its own wait-for (the first is unlocked)');
  ok(tapped.every(Boolean), 'every PR in the chain is tapped (the helper follows Merge_After, not tap time)');
  const one = await stageFn(sh)({}, { id: '10', merge_after: { '10': '1' } }, { actor: { name: 'Brett', admin: true } });
  ok(one.status === 400, 'the { id: PR } map only goes with ids');
  p = plan(PRR('10', '810'), { merge_after: '810' });
  ok(!p.ok && /cannot wait for itself/.test(p.error), 'a PR cannot wait for itself');
  p = plan(PRR('10', '810'), { merge_after: 'abc' });
  ok(!p.ok && /PR number/.test(p.error), 'merge_after must be a PR number');
  p = plan(Object.assign(PRR('10', '810'), { Merge_After: '799' }), { merge_after: '' }, { admin: false, actor: 'build session' });
  ok(p.ok, 'the helper (a token) may recompute or clear the order after its trial merge');
}

// ── 4. page read: 1,000 rows (REAL opsQueueRead) ──
{
  const COLS = ['ID', 'Title', 'Status', 'Stage', 'Stage_Updated', 'Build_State', 'Timestamp', 'Kind', 'PR_Number', 'Merge_After', 'Build_Brief'];
  const rows = [];
  const old = new Date(Date.now() - 60 * 86400000).toISOString(), recent = new Date(Date.now() - 5 * 86400000).toISOString();
  for (let i = 1; i <= 1000; i++) {
    if (i <= 600) rows.push({ ID: String(i), Title: 'active ' + i, Status: i % 3 ? 'greenlit' : 'proposed', Timestamp: old, Build_Brief: 'B'.repeat(3000) });
    else if (i <= 900) rows.push({ ID: String(i), Title: 'old done ' + i, Status: 'done', Build_State: 'live', Stage: 'done', Stage_Updated: old, Timestamp: old, Build_Brief: 'B'.repeat(3000) });
    else rows.push({ ID: String(i), Title: 'recent done ' + i, Status: 'done', Build_State: 'live', Stage: 'done', Stage_Updated: recent, Timestamp: old, Build_Brief: 'x' });
  }
  rows[0] = { ID: '1', Title: 'queue #64 Phase 1 of 4: next', Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', Kind: 'pr', PR_Number: '805', Timestamp: old };
  rows[1] = { ID: '2', Title: 'queue #64 Phase 0 of 4: slim read', Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', Kind: 'pr', PR_Number: '790', Timestamp: old };
  rows[2] = { ID: '3', Title: 'stored chain', Status: 'done', Build_State: 'pr_open', Stage: 'pr_open', Kind: 'pr', PR_Number: '806', Merge_After: '805', Timestamp: old };
  const helpers = { json: (o, s) => ({ status: s || 200, body: o }), isMissingTabError: () => false, OPS_QUEUE_TAB: 'Q', ghPublicJson: async () => [],
    sheetsRequest: async () => ({ values: [COLS, ...rows.map(r => COLS.map(c => r[c] || ''))] }) };
  const read = new Function(...Object.keys(helpers), PURE + grab('opsQueueRead') + '\nreturn opsQueueRead;')(...Object.values(helpers));
  const r = (await read({}, { searchParams: new URLSearchParams('view=page') })).body;
  ok(r.ok && r.view === 'page' && r.count === 700 && r.left_out === 300, '1,000 rows: 600 active + 100 finished this month sent, 300 old finished counted in left_out');
  const ids = new Set(r.queue.map(x => x.ID));
  ok(Array.from({ length: 600 }, (_, i) => String(i + 1)).every(id => ids.has(id)), 'every active row comes back, the oldest included (no cut-off)');
  ok(r.queue.every(x => !('Build_Brief' in x) && typeof x.Build_Brief_Chars === 'number'), 'no briefs on the page read (Build_Brief_Chars instead)');
  ok(JSON.stringify(r).length < 400000, 'the page read stays small (' + Math.round(JSON.stringify(r).length / 1024) + ' KB for 1,000 rows)');
  ok(r.queue[0].ID === '1000', 'newest first, like the old read');
  const byId = Object.fromEntries(r.queue.map(x => [x.ID, x]));
  ok(byId['1'].chain_after === '790' && /Phase 0 of 4/.test(byId['1'].chain_why) && byId['2'].chain_after === '', 'Phase 1 waits for the open Phase 0 PR; Phase 0 is unlocked');
  ok(byId['3'].chain_after === '805' && /trial merge/.test(byId['3'].chain_why), 'a stored Merge_After wins while that PR is open');
  const all = (await read({}, { searchParams: new URLSearchParams('all=1') })).body;
  ok(all.truncated === true && all.queue.length === 400, 'the old ?all=1 read is unchanged (the page stops using it)');
}
{ const h = L.queueChainHints([{ ID: 'a', stage: 'pr_open', PR_Number: '806', Merge_After: '700' }]);
  ok(!h.a, 'a Merge_After that points at a PR no longer open frees the PR'); }

// ── 6. orphan PRs ──
{
  const pool = [{ ID: '64', Title: 'slim read', PR_Number: '790' }, { ID: '99', Title: 'gemini import' }];
  const prs = [
    { number: 790, state: 'open', base: { ref: 'main' }, title: 'queue #64 Phase 0', body: '' },
    { number: 792, state: 'open', base: { ref: 'main' }, title: 'queue #99 Phase 1 of 2: Gemini', body: '' },
    { number: 799, state: 'open', base: { ref: 'main' }, title: 'Deliveries: appliance-only', body: '## What\nIgnore receipts and non-appliance orders on the Deliveries page.' },
    { number: 801, state: 'open', base: { ref: 'staging' }, title: 'staging twin of #800', body: '' },
    { number: 802, state: 'open', base: { ref: 'main' }, title: 'x', body: 'STAGING TEST ONLY - do not merge' },
    { number: 803, state: 'closed', base: { ref: 'main' }, title: 'closed', body: '' },
  ];
  const o = L.queueOrphanPrItems(prs, pool);
  eq(o.map(x => x.pr_number), [792, 799], 'v5: #799 (no row) and #792 (names row 99, which does not carry it) both get a row; known PR numbers, staging twins, test-only and closed PRs do not');
  o.shift();
  ok(o[0].kind === 'pr' && /Ignore receipts/.test(o[0].plain_impact) && /Not worked out yet/.test(o[0].how), 'the orphan item says what it is and honestly that the how is not worked out');
  const prow = L.buildPrQueueRow(o[0], NOWISO, NOWISO);
  ok(prow.Stage === 'pr_open' && prow.Filed_By === 'pr-scout' && prow.Risk_Class === '' && prow.Approved_By === '', 'its row is pr_open, unchecked, never approved (the same row the PR scout files)');
  eq(L.queueOrphanPrItems([prs[2], prs[2]], pool).length, 1, 'the same PR twice is filed once');
}
{
  // REAL opsQueueSync: one run files the orphan; the next run finds it and files nothing.
  const sheet = [['ID', 'Title', 'Status', 'Build_State', 'PR_Number']];
  const st = { added: [], gh: [] };
  const H = { OPS_QUEUE_TAB: 'Q', ensureTab: async () => {}, ensureColumns: async () => {}, sheetsRequest: async () => ({ values: sheet.map(r => r.slice()) }),
    queueDeployStep: async () => {}, matchPrToItem: () => null, prStateToBuildState: () => 'pr_open', queueSyncStageFields: () => ({}), updateQueueRowOrThrow: async () => {},
    ghPublicJson: async (path) => { st.gh.push(path); return [{ number: 799, state: 'open', base: { ref: 'main' }, title: 'Deliveries', body: 'Appliance-only deliveries page fix.' }]; },
    reportFailure: async () => ({ ok: true }), json: (o) => o, _ghTok: { bad: '', until: 0, pending: null },
    addRow: async (env, tab, row) => { st.added.push(row); sheet.push(['' + (sheet.length + 100), row.Title, row.Status, row.Build_State, row.PR_Number]); return { status: 200 }; } };
  const sync = new Function(...Object.keys(H), PURE + grab('opsQueueSync') + '\nreturn opsQueueSync;')(...Object.values(H));
  let r = await sync({}, {}, { ignoreSuppliedPrs: true });
  ok(r.ok && st.added.length === 0 && (r.filed_orphan_prs || []).length === 0, 'the daily run (no orphans flag) files nothing, exactly as before');
  r = await sync({}, {}, { ignoreSuppliedPrs: true, orphans: true });
  ok(r.ok && st.added.length === 1 && st.added[0].PR_Number === '799' && st.added[0].Kind === 'pr', 'an orphan PR gets a row within one run');
  eq(r.filed_orphan_prs, [799], 'the run says which PRs it filed');
  ok(st.gh.includes('/pulls?state=open&base=main&per_page=100'), 'one GitHub read of open PRs into main');
  r = await sync({}, {}, { ignoreSuppliedPrs: true, orphans: true });
  ok(st.added.length === 1, 'the next run files nothing (the row exists)');
  r = await sync({}, { title_prefix: 'TEST-' }, { orphans: true });
  ok(st.added.length === 1, 'a TEST- sync never files orphans');
  H.ghPublicJson = async () => { throw new Error('GitHub /pulls → HTTP 403 (rate limit)'); };
  const sync2 = new Function(...Object.keys(H), PURE + grab('opsQueueSync') + '\nreturn opsQueueSync;')(...Object.values(H));
  r = await sync2({}, {}, { orphans: true });
  ok(r.rate_limited.some(x => x.id === 'orphan_prs'), 'a GitHub refusal is reported (rate_limited), never silent');
  ok(/orphans: true \}\), errors\)/.test(src) && /ignoreSuppliedPrs: true, tick: true, max: 12, orphans: true/.test(src), 'the 15-minute scheduler tick has orphan filing on (hourly inside the function)');
  // the tick's hourly gate, on a fake clock (the wall clock made this pass or fail by the minute of the run: CI at 18:11, Dec 21 2026)
  let FAKE = Date.parse('2026-12-21T18:11:00Z');
  class FakeDate extends Date { constructor(...a) { super(...(a.length ? a : [FAKE])); } static now() { return FAKE; } }
  H.Date = FakeDate; H.ghPublicJson = async (path) => { st.gh.push(path); return [{ number: 820, state: 'open', base: { ref: 'main' }, title: 'Tick test', body: 'A PR opened outside the queue for the tick.' }]; };
  const sync3 = new Function(...Object.keys(H), PURE + grab('opsQueueSync') + '\nreturn opsQueueSync;')(...Object.values(H));
  r = await sync3({}, {}, { ignoreSuppliedPrs: true, tick: true, max: 12, orphans: true });
  ok(r.filed_orphan_prs.join() === '820', 'tick at :11 (first quarter of the hour): the orphan pass runs');
  FAKE = Date.parse('2026-12-21T18:41:00Z'); st.added.length = 0;
  r = await sync3({}, {}, { ignoreSuppliedPrs: true, tick: true, max: 12, orphans: true });
  ok(r.filed_orphan_prs.length === 0 && st.added.length === 0, 'tick at :41: no orphan pass (once an hour, not every 15 minutes)');
}

// ── 7. Decision Inbox mirror ──
const CARD = (o) => Object.assign({ id: 'D-60', status: 'open', class: 'B', title: 'Merge the push-first PR?', why: 'w', recommend: 'r', created: new Date(Date.now() - 3600000).toISOString(), asked_count: 0 }, o || {});
const NOLOG = { answers: {}, ticks: {} };
{
  let m = L.diMirrorMerge([], [CARD(), CARD({ id: 'D-41', status: 'answered (being carried out)', steps: [{ text: 'Plug in the YubiKey', check: 'you confirm' }] }), CARD({ id: 'D-30', status: 'done' })], NOLOG, NOWISO);
  ok(m.ok && m.rows.length === 2 && m.skipped.join() === 'D-30', 'open and answered cards are mirrored; done cards are left out');
  ok(m.rows[1].Status === 'answered', '"answered (being carried out)" and "answered" are one status');
  ok(!L.diMirrorMerge([], [], NOLOG, NOWISO).ok && L.diMirrorMerge([], [], NOLOG, NOWISO, { allowEmpty: true }).ok, 'an empty set is refused unless allow_empty (a bad run cannot wipe the mirror)');
  ok(!L.diMirrorMerge([], [CARD(), CARD()], NOLOG, NOWISO).ok, 'a card twice is refused');
  ok(!L.diMirrorMerge([], [CARD({ id: 'x' })], NOLOG, NOWISO).ok, 'a bad id is refused');
  m = L.diMirrorMerge([], [CARD({ class: 'Z' })], NOLOG, NOWISO);
  ok(m.rows[0].Class === 'C' && /treated as C/.test(m.warnings[0]), 'an unknown class is treated as C (strictest)');
  ok(!Object.keys(m.rows[0]).some(k => ['Answer', 'Answered_By', 'Answer_Note'].includes(k)), 'the mirror rows hold no page fields (the page writes only its own log tab)');
  const ANS = (o) => Object.assign({ Card_ID: 'D-60', Kind: 'answer', Answer: 'yes', Note: 'go', At: NOWISO, By: 'Brett' }, o || {});
  let lg = L.diLogState([ANS()]);
  m = L.diMirrorMerge([], [CARD({ title: 'NEW TITLE' })], lg, NOWISO);
  ok(m.rows[0].Title === 'NEW TITLE' && m.rows[0].Echo_Misses === '1' && m.pending.length === 1 && m.pending[0].answer === 'yes' && m.pending[0].note === 'go', 'a page answer the JSON has not recorded is handed back as pending_answers');
  m = L.diMirrorMerge([{ ID: 'D-60', Echo_Misses: '1' }], [CARD()], lg, NOWISO);
  ok(m.rows[0].Echo_Misses === '2' && L.diCardStuck(m.rows[0], lg.answers['D-60'], NOW) === 'your answer has not reached the inbox after 2 runs', 'still not in the JSON after 2 runs = Stuck');
  m = L.diMirrorMerge([{ ID: 'D-60', Echo_Misses: '1' }], [CARD({ answered_at: NOWISO })], lg, NOWISO);
  ok(m.rows[0].Echo_Misses === '' && !m.pending.length, 'once the JSON records the answer (answered_at), the echo is complete');
  m = L.diMirrorMerge([], [CARD({ status: 'answered' })], lg, NOWISO);
  ok(!m.pending.length, '...or once the JSON says answered');
  lg = L.diLogState([ANS(), ANS({ Answer: 'no', Note: '', At: new Date(NOW + 1000).toISOString() })]);
  ok(lg.answers['D-60'].Answer === 'no', 'the latest page answer wins');
  m = L.diMirrorMerge([], [CARD({ id: 'D-41', status: 'answered', steps: [{ text: 'a', done: true }, { text: 'b' }] })], NOLOG, NOWISO);
  const v41 = L.diCardView(m.rows[0], L.diLogState([{ Card_ID: 'D-41', Kind: 'step', Step_Key: L.queueStepKey('b'), Done: 'TRUE', At: 'T', By: 'Brett' }]), NOW);
  ok(v41.steps[0].done && v41.steps[0].done_by === 'session' && v41.steps[1].done && v41.steps_all_done, 'a step the session did and a step Brett ticked both show done');
  ok(!m.pending_steps.length, 'no page ticks = nothing to hand back');
  const TK = [{ Card_ID: 'D-41', Kind: 'step', Step_Key: L.queueStepKey('b'), Done: 'TRUE', At: 'T2', By: 'Brett' }];
  m = L.diMirrorMerge([], [CARD({ id: 'D-41', status: 'answered', steps: [{ text: 'a', done: true }, { text: 'b' }] })], L.diLogState(TK), NOWISO);
  ok(m.pending_steps.length === 1 && m.pending_steps[0].id === 'D-41' && m.pending_steps[0].all_done && m.pending_steps[0].steps[1].done && m.pending_steps[0].steps[1].done_at === 'T2', 'a step Brett ticked on the page and the JSON lacks is handed back (pending_steps), with all_done');
  m = L.diMirrorMerge([], [CARD({ id: 'D-41', status: 'answered', steps: [{ text: 'a', done: true }, { text: 'b', done: true }] })], L.diLogState(TK), NOWISO);
  ok(!m.pending_steps.length, 'once the JSON shows the tick, nothing is handed back');
  m = L.diMirrorMerge([], [CARD({ id: 'D-41', status: 'answered', steps: [{ text: 'a', done: true }, { text: 'b', done: true }] })], L.diLogState([{ Card_ID: 'D-41', Kind: 'step', Step_Key: L.queueStepKey('b'), Done: 'FALSE', Note: 'Not on yet', At: 'T3', By: 'verifier' }]), NOWISO);
  ok(m.pending_steps.length === 1 && !m.pending_steps[0].steps[1].done && m.pending_steps[0].steps[1].note === 'Not on yet', 'a reopen on the page reaches the JSON too, with its note');
}
ok(L.diCardStuck({ Status: 'open', Created: new Date(NOW - 4 * 86400000).toISOString() }, null, NOW) === 'open for 4 days', 'open over 3 days = Stuck (Q7)');
{
  const MI = { Card_ID: 'D-60', Kind: 'answer', Answer: 'more info', Note: 'which PR?', At: NOWISO, By: 'Brett' };
  let m = L.diMirrorMerge([], [CARD()], L.diLogState([MI]), NOWISO);
  ok(m.pending.length === 1 && m.pending[0].answer === 'more info', 'a More info tap is handed to the helper once');
  m = L.diMirrorMerge([{ ID: 'D-60', Echo_Misses: '1' }], [CARD({ more_info_requested_at: NOWISO })], L.diLogState([MI]), NOWISO);
  ok(!m.pending.length && m.rows[0].Echo_Misses === '' && !L.diCardStuck(m.rows[0], L.diLogState([MI]).answers['D-60'], NOW), 'once the JSON records more_info_requested_at, More info is not handed back again and never goes Stuck (no hourly loop)');
  const later = new Date(NOW + 60000).toISOString();
  m = L.diMirrorMerge([], [CARD({ more_info_requested_at: NOWISO })], L.diLogState([MI, Object.assign({}, MI, { Answer: 'yes', Note: '', At: later })]), NOWISO);
  ok(m.pending.length === 1 && m.pending[0].answer === 'yes', 'a Yes after the More info is handed back');
  ok(L.diLatestIso('', 'x') === '' && L.diLatestIso('2026-01-01T00:00:00Z', '2026-02-01T00:00:00Z') === '2026-02-01T00:00:00Z', 'diLatestIso picks the later time');
  const old = new Date(NOW - 5 * 86400000).toISOString();
  ok(L.diCardStuck({ Status: 'answered', Json_Answered_At: old, Steps: '' }, null, NOW) === 'answered 5 days ago; not carried out and no steps written', 'answered in the inbox 3+ days ago with no steps and still not done = Stuck');
  ok(!L.diCardStuck({ Status: 'answered', Json_Answered_At: old, Steps: '[{"text":"a"}]' }, null, NOW), '...but not when its steps are written (Brett has things to do)');
}
ok(L.diCardStuck({ Status: 'open', Created: new Date(NOW - 3600000).toISOString(), Asked_Count: '3' }, null, NOW) === 'asked 3 times', 'asked 3+ times = Stuck (Q7)');
ok(L.diCardStuck({ Status: 'open', Created: new Date(NOW - 3600000).toISOString(), Asked_Count: '2' }, null, NOW) === '', 'otherwise not stuck');
ok(/over a day ago/.test(L.diCardStuck({ Status: 'open', Echo_Misses: '1' }, { At: new Date(NOW - 30 * 3600000).toISOString() }, NOW)), 'answered on the page over 24h ago and still open = Stuck');

// answer plans
{
  const CB = { ID: 'D-60', Status: 'open', Class: 'B', Steps: '' }, CC = { ID: 'D-55', Status: 'open', Class: 'C', Steps: '' };
  const ctx = { nowIso: NOWISO, who: 'Brett', log: NOLOG };
  p = L.diAnswerPlan(CB, { answer: 'Yes' }, ctx);
  ok(p.ok && p.append.length === 1 && p.append[0].Answer === 'yes' && p.append[0].By === 'Brett' && p.append[0].Kind === 'answer', 'a Yes is one log row with who and when');
  ok(L.diAnswerPlan(CB, { answer: 'more_info', note: 'what does it cost?' }, ctx).append[0].Answer === 'more info', 'More info (with a note)');
  ok(!L.diAnswerPlan(CB, { answer: 'maybe' }, ctx).ok, 'an answer off the list is refused');
  p = L.diAnswerPlan(CC, { answer: 'yes' }, ctx);
  ok(!p.ok && /confirm/.test(p.error), 'class C without confirm is refused');
  p = L.diAnswerPlan(CC, { answer: 'yes', confirm: true }, ctx);
  ok(p.ok && p.append[0].Confirmed === 'TRUE', 'class C with its own confirm is stored, marked confirmed');
  p = L.diAnswerPlan(CC, { answer: 'yes', confirm: true }, Object.assign({ bulk: true }, ctx));
  ok(!p.ok && /its own card/.test(p.error), 'class C is never answered in bulk, even with confirm');
  p = L.diAnswerPlan(Object.assign({}, CB, { Status: 'answered' }), { answer: 'no' }, ctx);
  ok(!p.ok && p.status === 409, 'a card already being carried out cannot be re-answered from the page');
  p = L.diAnswerPlan(Object.assign({}, CB, { Status: 'answered', Steps: JSON.stringify(L.queueStepsNormalize(['a']).steps) }), { step_index: 0, done: true }, ctx);
  ok(p.ok && p.append[0].Kind === 'step' && p.append[0].Done === 'TRUE' && p.all_done, 'Brett ticks a leftover step on a carried-out card');
}

// REAL handlers on in-memory sheets
{
  const sh = memSheets({});
  const H = Object.assign({}, sh.H, { QUEUE_BULK_MAX: 40 });
  const fns = new Function(...Object.keys(H), PURE.replace(grabConst('QUEUE_BULK_MAX'), '') + LOGFNS.map(grab).join('\n') + '\n' + ['diCardsRead', 'diMirrorWrite', 'diAnswerWrite'].map(grab).join('\n') + '\nreturn { diCardsRead, diMirrorWrite, diAnswerWrite };')(...Object.values(H));
  let r = await fns.diCardsRead({});
  ok(r.body.ok && r.body.mirror_missing === true && r.body.cards.length === 0 && /not been mirrored yet/.test(r.body.message), 'before the first mirror the page is told plainly');
  r = await fns.diMirrorWrite({}, { cards: [CARD(), CARD({ id: 'D-55', class: 'C', title: 'Pay Cesar early?' }), CARD({ id: 'D-41', status: 'answered (being carried out)', steps: [{ text: 'Plug in the key', check: 'you confirm' }, { text: 'Tap it' }] })] });
  ok(r.body.ok && r.body.mirrored === 3 && sh.tabs.Decision_Inbox_Mirror.length === 4, 'the helper mirrors 3 cards');
  const writesBefore = sh.writes;
  r = await fns.diCardsRead({});
  ok(r.body.count === 3 && r.body.cards.find(c => c.id === 'D-55').class_c === true && r.body.stale_mirror === false, 'the page reads them (class C flagged)');
  ok(sh.writes === writesBefore, 'reading the cards writes nothing (asked_count is never raised by showing a card)');
  r = await fns.diAnswerWrite({}, { ids: ['D-60', 'D-55'], answer: 'yes' });
  ok(r.status === 409 && /D-55/.test(r.body.error) && /Nothing was saved/.test(r.body.error) && sh.writes === writesBefore, 'a bulk Yes that includes a class C card is refused whole, naming it, nothing saved');
  r = await fns.diAnswerWrite({}, { ids: ['D-60', 'D-41'], answer: 'yes' });
  ok(r.body.bulk && r.body.saved === 1 && r.body.results.find(x => x.id === 'D-41').status === 409, 'bulk Yes: each card its own result (D-41 is already being carried out)');
  r = await fns.diAnswerWrite({}, { id: 'D-55', answer: 'yes' });
  ok(r.status === 409, 'class C one at a time still needs confirm');
  r = await fns.diAnswerWrite({}, { id: 'D-55', answer: 'no', confirm: true, note: 'not yet' });
  ok(r.body.ok, 'class C with confirm is saved');
  r = await fns.diAnswerWrite({}, { id: 'D-41', step_index: 0, done: true });
  ok(r.body.ok && r.body.all_steps_done === false, 'a leftover step is ticked');
  r = await fns.diAnswerWrite({}, { id: 'D-41', foo: 1 });
  ok(r.status === 400, 'unknown fields are refused');
  // the hourly mirror and a page answer at the same moment: the mirror rewrites its own tab, the answer is in the log tab, so neither is lost
  const [mr, ar] = await Promise.all([
    fns.diMirrorWrite({}, { cards: [CARD({ answered_at: new Date(NOW + 5000).toISOString(), status: 'answered' }), CARD({ id: 'D-55', class: 'C', title: 'Pay Cesar early?' }), CARD({ id: 'D-41', status: 'answered', steps: [{ text: 'Plug in the key' }, { text: 'Tap it' }] }), CARD({ id: 'D-61', title: 'New card' })] }),
    fns.diAnswerWrite({}, { id: 'D-61', answer: 'more info', note: 'which vendor?' })]);
  ok(ar.body.ok === false && ar.status === 404 || ar.body.ok === true, 'an answer racing the first mirror of its card is either saved or refused out loud');
  ok(mr.body.ok && Array.isArray(mr.body.pending_steps) && mr.body.pending_answers.length === 1 && mr.body.pending_answers[0].id === 'D-55' && mr.body.pending_answers[0].confirmed === true && mr.body.pending_answers[0].answer === 'no', 'the helper is handed only the answer the JSON lacks, with its confirm');
  r = await fns.diCardsRead({});
  const c41 = r.body.cards.find(c => c.id === 'D-41'), c60 = r.body.cards.find(c => c.id === 'D-60');
  ok(c41.steps[0].done === true && c41.steps[1].done === false, 'a page tick survives the next mirror');
  ok(c60.answer === 'yes' && c60.answer_waiting === false && c60.status === 'answered', 'D-60 shows answered and carried into the inbox');
  r = await fns.diAnswerWrite({}, { id: 'D-61', answer: 'more info', note: 'which vendor?' });
  ok(r.body.ok, 'a card that arrived in this mirror can be answered');
  r = await fns.diMirrorWrite({}, { cards: [CARD({ id: 'D-61', title: 'New card' })] });
  ok(r.body.ok && sh.tabs.Decision_Inbox_Mirror.length === 2 && r.body.pending_answers[0].id === 'D-61', 'cards closed in the JSON leave the mirror (old rows are cleared); the D-61 answer is pending');
  r = await fns.diMirrorWrite({}, { cards: [], foo: 1 });
  ok(r.status === 400, 'mirror refuses unknown fields');
}

// ── 8. auth ──
{
  const ex = src.slice(src.indexOf('const HUB_PROD_RO_EXCLUDE_PATHS'), src.indexOf('];', src.indexOf('const HUB_PROD_RO_EXCLUDE_PATHS')));
  ok(ex.includes("'/decision-inbox/cards'"), 'the prod read-only token cannot read card text');
  const opsOk = src.slice(src.indexOf('const _opsQueueOk'), src.indexOf('const _scoutOk'));
  ok(!/decision-inbox/.test(opsOk), 'the queue token cannot reach any card route');
  const pw = src.slice(src.indexOf('const HUB_PROD_WRITE_PATHS'), src.indexOf('];', src.indexOf('const HUB_PROD_WRITE_PATHS')));
  ok(pw.includes("'/decision-inbox/mirror'") && !pw.includes('/decision-inbox/answer') && !pw.includes('/decision-inbox/cards'), 'the broker write token may mirror, never answer');
  ok(/path === '\/decision-inbox\/answer'\) \{ const _ids[\s\S]{0,200}TEST-D-/.test(src) && /path === '\/decision-inbox\/mirror'\) \{[\s\S]{0,200}TEST-D-/.test(src), 'the staging token may only touch TEST- cards');
}
console.log(`queue-v4: ${n}/${n} passing`);
