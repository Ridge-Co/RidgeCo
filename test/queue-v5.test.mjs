// Build Queue v5 (Dec 22 2026): PRs always land on a card, named blockers, clearer descriptions, looked-at, reasons kept, Yes on a merge card merges.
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
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; }; const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };
const CONSTS = ['OPS_QUEUE_COLS', 'QUEUE_STAGES', 'QUEUE_SHIPPED_STAGES', 'QUEUE_STAGE_FAMILY', 'QUEUE_STUCK_MS', 'QUEUE_KINDS', 'QUEUE_STAGE_FIELDS', 'QUEUE_STAGE_ADMIN_FIELDS', 'QUEUE_BLOCKED_ON',
  'QUEUE_TOKEN_FROM', 'QUEUE_TOKEN_TO', 'QUEUE_STAGE_LOG_MAX', 'QUEUE_BULK_MAX', 'QUEUE_BUSINESSES', 'QUEUE_IMPACT_AREAS', 'QUEUE_STEPS_MAX', 'QUEUE_TICKS_TAB', 'QUEUE_TICKS_COLS',
  'QUEUE_HOLDABLE', 'QUEUE_BLOCKERS_TAB', 'QUEUE_BLOCKERS_COLS', 'QUEUE_BLOCKERS_SEED', 'DI_MIRROR_TAB', 'DI_LOG_TAB', 'DI_LOG_COLS', 'DI_ANSWERS'];
const FNS = ['isSnoozed', 'snoozeUntilFromDays', 'cleanPrNumber', 'queueLegacyStage', 'queueStageOf', 'queueStuckInfo', 'queueLogAppend', 'queueResolveRisk', 'queueStagePlan', 'queueTagCanon', 'queueTagFields',
  'queueStepKey', 'queueStepsParse', 'queueStepsNormalize', 'queueStepsWithTicks', 'queueStepTick', 'queueValuesToObjects', 'queueTickId', 'queueBlockerIds', 'queueHeldBy', 'queueApplyBlockers', 'queueCanHold', 'queueTotals',
  'queueLearned', 'queueAttachPrItems', 'queueOrphanPrItems', 'buildPrQueueRow', 'findQueuePrMatch', 'diMergePr', 'diStatusNorm', 'diLogState', 'diAnswerWaiting', 'diAnswerPlan', 'idColIndex', 'col'];
const PURE = CONSTS.map(grabConst).join('\n') + '\n' + FNS.map(grab).join('\n') + '\n';
const L = new Function(PURE + 'return { ' + CONSTS.concat(FNS).join(', ') + ' };')();
const NOW = Date.parse('2026-12-22T16:00:00Z');
const admin = (o) => Object.assign({ admin: true, actor: 'Brett', nowMs: NOW }, o), token = (o) => Object.assign({ admin: false, actor: 'build session', nowMs: NOW }, o);
const BL = [{ ID: 'B1', Name: 'No MHIC license', Active: 'TRUE' }, { ID: 'B2', Name: 'Not enough funds', Active: 'FALSE' }];
const known = { blockerIds: ['B1', 'B2'], blockerNames: { B1: 'No MHIC license', B2: 'Not enough funds' } };

// 1. the #813 case: a PR whose title names a queued row goes ONTO that row
const main = { ref: 'main' };
const row451 = { ID: '451', Status: 'greenlit', Stage: 'queued', PR_Number: '' };
let at = L.queueAttachPrItems([{ number: 813, state: 'open', base: main, title: 'Checklist saves merge (queue #451, GATED)', body: '' }], [row451], NOW);
ok(at.length === 1 && at[0].row === row451 && at[0].pr_number === 813 && at[0].from === 'queued', 'PR #813 lands on row 451');
const att = (pr, rows) => L.queueAttachPrItems([Object.assign({ number: 9, state: 'open', base: main, title: '', body: '' }, pr)], rows, NOW).length;
ok(att({ title: 'x', body: 'this unblocks queue #451' }, [row451]) === 0, 'a passing mention in the body does not attach');
ok(att({ title: 'queue #451 Phase 1 of 4: a' }, [row451]) === 0, 'one phase never takes the whole item: it gets its own card and the item stays open');
ok(att({ title: 'Follow-up needed before queue #451' }, [row451]) === 0, 'a title that only mentions a row does not attach');
ok(att({ title: 'queue #451' }, [Object.assign({}, row451, { Kind: 'switch_on' })]) === 0, 'a Turn on item never takes a PR');
ok(att({ title: 'x', body: 'Ops queue item #451' }, [row451]) === 1, '"Ops queue item #N" in the body does');
ok(att({ title: 'queue #451', base: { ref: 'staging' } }, [row451]) === 0 && att({ title: 'queue #451', body: 'staging-test-only: true' }, [row451]) === 0, 'staging twins never attach');
ok(att({ title: 'queue #451' }, [Object.assign({}, row451, { PR_Number: '700' })]) === 0, 'a row with another PR is left alone');
ok(att({ title: 'queue #451' }, [{ ID: '451', Status: 'done', Build_State: 'live', Stage: 'live' }]) === 0 && att({ title: 'queue #451' }, [{ ID: '451', Status: 'proposed' }]) === 0, 'finished and not-approved rows are left alone');
eq(L.queueAttachPrItems([{ number: 1, state: 'open', base: main, title: 'queue #451 a' }, { number: 2, state: 'open', base: main, title: 'queue #451 b' }], [row451], NOW).map(x => x.pr_number), [1], 'two PRs for one row: the first attaches');
eq(L.queueOrphanPrItems([{ number: 5, state: 'open', base: main, title: 'queue #60 Phase 2', body: 'x' }], [{ ID: '60', Status: 'done', PR_Number: '4' }]).map(x => x.pr_number), [5], '...and any PR no row carries still gets its own card, so none can be invisible');

// 2. blockers
let rows = [{ ID: '1', stage: 'review', Blockers: 'B1' }, { ID: '2', stage: 'approved', Blockers: 'B2' }, { ID: '3', stage: 'pr_open', Blockers: 'B1' }, { ID: '4', stage: 'queued', Blockers: 'b2, B1' }, { ID: '5', stage: 'live' }];
L.queueApplyBlockers(rows, BL);
eq(rows.map(r => r.stage), ['blocked', 'approved', 'pr_open', 'blocked', 'live'], 'only a switched-on blocker holds a row, and never one already being built');
ok(rows[0].held_stage === 'review' && rows[0].held_by[0].name === 'No MHIC license' && rows[3].held_by.length === 1, 'the row says what holds it and where it really stands');
const t = L.queueTotals(rows);
ok(t.all === 5 && t.held === 2 && t.approved === 1 && t.live === 1 && !t.blocked, 'every row is counted once');
rows = [{ ID: '1', stage: 'review', Blockers: 'B1' }]; L.queueApplyBlockers(rows, BL.map(b => Object.assign({}, b, { Active: 'FALSE' })));
ok(rows[0].stage === 'review', 'switching the blocker off opens the row by itself');
rows = [{ ID: '1', stage: 'queued', Blockers: 'B2' }]; L.queueApplyBlockers(rows, null);
ok(rows[0].stage === 'blocked', 'if the list cannot be read the row stays held (fail closed)');
let p = L.queueStagePlan({ ID: '1', Status: 'proposed' }, { id: '1', blockers: ['B1'], feedback: 'cannot advertise yet' }, admin(known));
ok(p.ok && p.fields.Blockers === 'B1' && /note \| cannot advertise yet/.test(p.fields.Feedback) && /waits on No MHIC license/.test(p.fields.Stage_Log), 'Brett holds a row with a reason');
rows = [{ ID: '1', stage: 'blocked', Blockers: 'B1' }, { ID: '2', stage: 'blocked', Blockers: 'B1', PR_Number: '9' }, { ID: '3', stage: 'building', Blockers: 'B1' }]; L.queueApplyBlockers(rows, BL);
ok(rows[0].held_by.length === 1 && rows[0].held_stage === 'blocked' && !rows[1].held_by.length && !rows[2].held_by.length, 'an already blocked item with no PR can be held; one being built cannot');
ok(L.queueStagePlan({ ID: '1', Status: 'building', Build_State: 'building' }, { id: '1', blockers: ['B1'] }, admin(known)).status === 409, '...and trying says so instead of saving something that does nothing');
ok(L.queueStagePlan({ ID: '1', Status: 'proposed', Stage_Log: '2026 | Brett | review | no longer waits on a blocker' }, { id: '1', blockers: ['B1'] }, token(known)).status === 403, 'an agent cannot put back a blocker Brett removed');
ok(!L.queueStagePlan({ ID: '1' }, { id: '1', blockers: ['B9'] }, admin(known)).ok, 'an unknown blocker is refused');
ok(L.queueStagePlan({ ID: '1', Status: 'proposed' }, { id: '1', blockers: ['B1'] }, token(known)).ok && L.queueStagePlan({ ID: '1', Blockers: 'B1' }, { id: '1', blockers: [] }, token(known)).status === 403, 'the overnight agent may add blockers to a row with none, never change Brett\'s');
p = L.queueStagePlan({ ID: '1', Status: 'greenlit', Stage: 'queued', Risk_Class: 'SAFE' }, { id: '1', stage: 'building' }, token(Object.assign({ heldBy: ['No MHIC license'] }, known)));
ok(p.status === 403 && /held by: No MHIC license/.test(p.error), 'a build session cannot build a held row');

// 3. clearer description, looked at, reasons
p = L.queueStagePlan({ ID: '1', Status: 'proposed', Seen_At: 'x' }, { id: '1', clarify: '' }, admin());
ok(p.ok && /plain words/.test(p.fields.Clarify_Ask), 'asking with no question uses a plain default');
ok(!L.queueStagePlan({ ID: '1' }, { id: '1', clarify: 'x' }, token()).ok && !L.queueStagePlan({ ID: '1' }, { id: '1', seen: true }, token()).ok && !L.queueStagePlan({ ID: '1' }, { id: '1', feedback: 'x' }, token()).ok, 'only Brett asks, marks looked at, or leaves a reason');
p = L.queueStagePlan({ ID: '1', Status: 'proposed', Clarify_Ask: 'what?', Seen_At: 'x' }, { id: '1', detail: 'What gets built: a page.' }, token());
ok(p.ok && p.fields.Clarify_Ask === '' && p.fields.Seen_At === '', 'the rewritten item comes back as new');
ok(!L.queueStagePlan({ ID: '1' }, { id: '1', detail: 'x'.repeat(2001) }, token()).ok, 'too long is refused, not cut');
p = L.queueStagePlan({ ID: '1', Status: 'proposed' }, { id: '1', seen: true }, admin());
ok(p.ok && p.fields.Seen_At && p.fields.Stage_Log === undefined && L.queueStagePlan({ ID: '1', Status: 'proposed', Seen_At: 'x' }, { id: '1', seen: true }, admin()).noop, 'looked at is one cell, no history line, and twice is nothing');
p = L.queueStagePlan({ ID: '1', Status: 'proposed' }, { id: '1', stage: 'snoozed', snooze_days: 30, feedback: 'no money until spring' }, admin());
ok(p.ok && /snoozed \| no money until spring/.test(p.fields.Feedback), 'a snooze keeps its reason');
const le = L.queueLearned([{ ID: '1', Title: 'A', Feedback: '2026-12-22 | snoozed | no money until spring' }, { ID: '2', Title: 'B', Drop_Reason: 'needs MHIC', Stage_Updated: '2026-12-01T00:00:00Z' }, { ID: '3', Title: 'C' }]);
ok(le.length === 2 && le[0].why === 'no money until spring' && le[1].why === 'needs MHIC', 'the idea searches get his reasons, newest first');

// 4. Yes on a "Merge PR #N" card
ok(L.diMergePr('Merge PR #813 and #814') === null, 'two PRs on one card tap nothing');
ok(L.diMergePr('Merge PR #813: checklist') === '813' && L.diMergePr('Home PC: 2 merges') === null && L.diMergePr('Why did PR #3 fail') === null, 'only a card that is a merge question counts');
{
  const calls = []; let qrows = [{ ID: '451', PR_Number: '813' }], stageOk = true; const tabs = { Decision_Inbox_Mirror: [['ID', 'Title', 'Status', 'Class'], ['D-63', 'Merge PR #813: x', 'open', 'B'], ['D-64', 'YouTube', 'open', 'B']] };
  const H = { sheetsRequest: async (e, m, u) => ({ values: tabs[u.replace('/values/', '')] || [] }), isMissingTabError: () => false, invalidateTabCache: () => {}, queueLogRead: async () => [], queueLogAppendRows: async () => ({ missing: [] }),
    reportFailure: async (e, f) => calls.push(['fail', f.where]), fetchTab: async () => qrows, json: (o, s) => ({ status: s || 200, body: o, json: async () => o }),
    opsQueueStage: async (e, b, o) => { calls.push([b, o.actor.name]); return { json: async () => stageOk ? { ok: true } : { ok: false, error: 'this row is live' } }; }, OPS_QUEUE_TAB: 'Q' };
  const ans = new Function(...Object.keys(H), PURE + grab('diAnswerWrite') + '\nreturn diAnswerWrite;')(...Object.values(H));
  let r = await ans({}, { ids: ['D-63', 'D-64'], answer: 'yes' });
  ok(r.status === 409 && !calls.length, 'a bulk Yes never merges');
  qrows = [{ ID: '7', PR_Number: '813', Status: 'dropped' }, { ID: '451', PR_Number: '813', Status: 'done', Build_State: 'pr_open' }];
  r = await ans({}, { id: 'D-63', answer: 'yes' });
  ok(r.body.merge_sent && calls[0][0].id === '451' && calls[0][0].merge_requested === true, 'Yes taps Merge on the PR\'s row');
  calls.length = 0; await ans({}, { id: 'D-63', answer: 'no' }); await ans({}, { id: 'D-64', answer: 'yes' });
  ok(!calls.length, 'No, and Yes on another kind of card, tap nothing');
  stageOk = false; r = await ans({}, { id: 'D-63', answer: 'yes' }); ok(r.body.ok && /not sent to merge: this row is live/.test(r.body.merge), 'a refused tap is said out loud');
  qrows = []; r = await ans({}, { id: 'D-63', answer: 'yes' }); ok(/no row on the queue yet/.test(r.body.merge), 'so is a PR with no row');
}

// 5. the blocker routes on an in-memory sheet
{
  const tabs = { Ops_Build_Queue: [['ID', 'Title', 'Status', 'Blockers', 'Drop_Reason'], ['1', 'Ads', 'proposed', 'B1', ''], ['2', 'Old', 'dropped', 'B1', 'too costly']] };
  const H = { OPS_QUEUE_TAB: 'Ops_Build_Queue', invalidateTabCache: () => {}, isMissingTabError: (e) => /missing/.test(e.message), reportFailure: async () => {}, json: (o, s) => ({ status: s || 200, body: o }), ensureColumns: async () => {},
    ensureTab: async (e, t, c) => { if (!tabs[t]) tabs[t] = [c.slice()]; },
    sheetsRequest: async (e, m, u, b) => { const t = u.replace('/values/', '').replace(/:append.*/, ''); if (!tabs[t] && !/batch/.test(u)) throw new Error('missing tab'); if (/batchUpdate/.test(u)) { for (const x of b.data) { const q = /!([A-Z]+)(\d+)/.exec(x.range); tabs.Ops_Build_Queue[+q[2] - 1][q[1].charCodeAt(0) - 65] = x.values[0][0]; } return {}; } if (m === 'POST') { tabs[t].push(...b.values); return {}; } return { values: tabs[t].map(x => x.slice()) }; },
    updateRow: async (e, t, id, f) => { const r = tabs[t].find(x => x[0] === id); for (const k in f) r[tabs[t][0].indexOf(k)] = f[k]; } };
  const F = new Function(...Object.keys(H), PURE + ['queueBlockersRows', 'queueBlockersGet', 'queueBlockersWrite', 'opsQueueStage'].map(grab).join('\n') + '\nreturn { opsQueueStage, queueBlockersGet, queueBlockersWrite };')(...Object.values(H));
  let r = await F.queueBlockersGet({});
  ok(r.body.blockers.length === 3 && r.body.blockers[0].name === 'No MHIC license' && !tabs.Queue_Blockers, 'before the first save the three starters show, and reading writes nothing');
  eq(r.body.blockers[0].items, ['1'], 'the count is unfinished items only'); ok(r.body.learned[0].why === 'too costly', 'reasons travel with it');
  tabs.Ops_Build_Queue[0].push('Stage_Log', 'Feedback'); H.batch = [];
  r = await F.opsQueueStage({}, { id: '1', blockers: ['B2'] }, { actor: { name: 'Brett', admin: true } });
  ok(r.body.ok && tabs.Ops_Build_Queue[1][3] === 'B2' && !tabs.Queue_Blockers, 'the very first blocker save works before the tab exists');
  r = await F.queueBlockersWrite({}, { name: 'No Friday availability' });
  ok(r.body.ok && r.body.blocker.id === 'B4' && tabs.Queue_Blockers.length === 5, 'a new blocker is added after the starters');
  ok((await F.queueBlockersWrite({}, { name: 'no friday availability' })).status === 409 && (await F.queueBlockersWrite({}, { name: ' ' })).status === 400 && (await F.queueBlockersWrite({}, { id: 'B99', active: false })).status === 404, 'repeats, blanks and unknown ids are refused');
  r = await F.queueBlockersWrite({}, { id: 'B1', active: false }); ok(r.body.ok && r.body.blocker.active === false, 'the MHIC switch turns off');
  ok((await F.queueBlockersGet({})).body.blockers.find(b => b.id === 'B1').active === false, '...and reads back off');
}
ok(/path === '\/ops-queue\/blockers'\)\s+return await queueBlockersWrite/.test(src) && !/HUB_PROD_WRITE_PATHS = \[[^\]]*ops-queue\/blockers/.test(src), 'the write route is Brett\'s only (not on the narrow write token)');
console.log(n + ' checks passed');
