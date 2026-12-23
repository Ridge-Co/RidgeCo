// Queue #64 Phase 0 (Dec 19 2026): GET /ops-queue takes ?ids= and ?brief=0 so the overnight Prepare / build runs read about 15 KB instead of 600 KB.
// Runs the REAL opsQueueRead out of worker.js against an in-memory sheet. No parameters = the response it always was.
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
function grab(name) {
  const i = src.indexOf('async function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function grabPlain(name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function grabLine(name) { const i = src.indexOf('const ' + name + ' = '); if (i < 0) throw new Error('missing const ' + name); return src.slice(i, src.indexOf('\n', i)); }
const COLS = ['ID', 'Title', 'Status', 'Build_Brief'];
let ROWS = [];
const json = (o, s) => ({ status: s || 200, body: o });
const helpers = { json, isMissingTabError: () => false, OPS_QUEUE_TAB: 'Ops_Build_Queue', sheetsRequest: async () => ({ values: [COLS, ...ROWS.map(r => [r.ID, r.Title, r.Status, r.Build_Brief])] }) };
const v2 = ['QUEUE_STAGE_FAMILY', 'QUEUE_STUCK_MS', 'QUEUE_HOLDABLE'].map(grabLine).join('\n') + '\n' + ['isSnoozed', 'queueLegacyStage', 'queueStageOf', 'queueStuckInfo', 'queueBlockerIds', 'queueHeldBy', 'queueApplyBlockers', 'queueCanHold', 'cleanPrNumber'].map(grabPlain).join('\n') + '\n';
const read = new Function(...Object.keys(helpers), v2 + grab('opsQueueRead') + '\nreturn opsQueueRead;')(...Object.values(helpers));
const call = async (qs) => await read({}, { searchParams: new URLSearchParams(qs) });

ROWS = [];
for (let i = 1; i <= 120; i++) ROWS.push({ ID: String(i), Title: 'item ' + i, Status: i % 7 === 0 ? 'done' : 'greenlit', Build_Brief: i % 5 === 0 ? '' : 'B'.repeat(1000 + i) });
const wantActive = ROWS.filter(r => r.Status !== 'done').length;

// no parameters: exactly as before (every active row, full briefs, no new keys)
{ const r = (await call('')).body;
  ok(r.ok && r.count === wantActive && r.queue.length === wantActive, 'no parameters: every active row comes back');
  ok(r.queue.every(x => 'Build_Brief' in x && !('Build_Brief_Chars' in x)), 'no parameters: full Build_Brief, no Build_Brief_Chars');
  ok(!('missing_ids' in r) && !('ids' in r), 'no parameters: no new keys on the response'); }
// brief=0
{ const r = (await call('brief=0')).body;
  ok(r.queue.length === wantActive && r.queue.every(x => !('Build_Brief' in x) && typeof x.Build_Brief_Chars === 'number'), 'brief=0: no Build_Brief, a numeric Build_Brief_Chars on every row');
  const row = r.queue.find(x => x.ID === '3'); ok(row.Build_Brief_Chars === 1003, 'Build_Brief_Chars is the real length');
  ok(r.queue.find(x => x.ID === '5').Build_Brief_Chars === 0, 'an empty brief says 0 (so "no brief" is visible)');
  ok(JSON.stringify(r).length < 60000, 'the slim read is small'); }
// ids
{ const r = (await call('ids=56,57,64&brief=0')).body;
  ok(r.ok && r.ids === true && r.count === 3 && r.queue.map(x => x.ID).join() === '56,57,64' && r.truncated === false && r.missing_ids.length === 0, 'ids: only those rows, in the order asked');
  ok(r.queue.every(x => x.stage !== undefined), 'rows still carry their computed stage'); }
{ const r = (await call('ids=7,999,abc9')).body;   // 7 is a done row: ids looks at every status
  ok(r.queue.length === 1 && r.queue[0].ID === '7' && r.missing_ids.join() === '999,abc9', 'ids: a done row is found, an unknown id is listed in missing_ids, never dropped quietly');
  ok(r.count === 1, 'unknown ids are not invented'); }
{ const r = (await call('ids=56,56, 56')).body; ok(r.count === 1, 'repeated ids come back once'); }
{ const big = Array.from({ length: 101 }, (_, i) => i + 1).join(',');
  const r = await call('ids=' + big); ok(r.status === 400 && r.body.error === 'too_many_ids', 'over 100 ids: a 400 that says so, nothing returned'); }
{ const r = await call('ids=5,../etc'); ok(r.status === 400 && r.body.error === 'bad_ids', 'an id that is not a plain id: 400'); }
// ids with full briefs still works
{ const r = (await call('ids=3')).body; ok(r.queue[0].Build_Brief.length === 1003, 'ids without brief=0 keeps the full brief'); }
// the narrow queue token may already GET /ops-queue; nothing about the allow-list changes
ok(!/OPS_QUEUE_TOKEN_PATHS[^\n]*run-ledger/.test(src), 'no new route was added to the narrow-token allow-list in this phase');
console.log(`ops-queue-slim-read: ${n}/${n} passing`);
