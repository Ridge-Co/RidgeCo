// Queue #255 Phase 1 (Dec 19 2026): POST /ops-queue/gemini-import. Runs the REAL geminiScoutValidate / geminiScoutToQueueItem / geminiScoutImport and the REAL
// scheduler token gate out of worker.js. The sheet, Config and opsQueueScoutSubmit are in-memory stand-ins.
import fs from 'fs';
import assert from 'node:assert';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
function grab(name) {
  let i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  if (src.slice(i - 6, i) === 'async ') i -= 6;
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
const line = (name) => { const i = src.indexOf('const ' + name + ' = '); if (i < 0) throw new Error('missing ' + name); return src.slice(i, src.indexOf('\n', i)); };
const consts = ['GEMINI_SCOUT_TRACKS', 'GEMINI_SCOUT_FITS', 'GEMINI_SCOUT_MAX_ITEMS', 'GEMINI_SCOUT_RESTRICTED'].map(line).join('\n');
const fns = ['geminiScoutValidate', 'geminiScoutToQueueItem', 'geminiScoutParseState', 'geminiScoutImport'].map(grab).join('\n');

function world(opts) {
  opts = opts || {};
  const w = { config: opts.config || {}, filed: [], failures: [], today: opts.today || '2026-12-20', submitCalls: 0 };
  const deps = {
    json: (o, s) => ({ status: s || 200, body: o, clone() { return { json: async () => o }; } }),
    etDateString: () => w.today,
    schedReadConfigRows: async () => { if (opts.readFails) throw new Error('quota'); return Object.entries(w.config).map(([k, v]) => [k, v]); },
    schedCell: (rows, key) => { const r = rows.find(x => x[0] === key); return r ? String(r[1] || '') : ''; },
    reportFailure: async (e, o) => { w.failures.push(o); },
    setConfigKey: async (e, b) => { if (opts.saveFails) return { status: 500 }; if (!opts.saveLost) w.config[b.key] = b.value; return { status: 200 }; },
    opsQueueScoutSubmit: async (e, b) => { w.submitCalls++; if (opts.submitFails) return { status: 500, clone() { return { json: async () => ({ error: 'sheet down' }) }; } };
      b.items.forEach(i => w.filed.push(i)); return { status: 200, clone() { return { json: async () => ({ ok: true, queued: b.items.length, skipped_duplicates: [], flagged_overlaps: [] }) }; } }; },
  };
  const names = Object.keys(deps);
  const api = new Function(...names, consts + '\n' + fns + '\nreturn { geminiScoutValidate, geminiScoutToQueueItem, geminiScoutImport };')(...names.map(k => deps[k]));
  return Object.assign(w, api);
}
const good = (t, extra) => Object.assign({ title: t, status: 'NEW', track: 'fees', problem: 'p', impact: 'i', effort: 'medium', action: 'try it', source_urls: ['https://github.com/x/y'], license: 'MIT', last_commit: '2026-12-01', fit: 'ADOPT', requires_spend: false, spend_note: '', workaround: '' }, extra || {});
const MSG = (id, items) => ({ message_id: id, subject: 'GEMINI-SCOUT 2026-12-20', date: '2026-12-20', items });

// validation (pure)
{ const w = world(); const v = w.geminiScoutValidate([good('A'), good('B', { fit: 'SKIP' }), good('C', { license: '' }), good('D', { track: 'nope' }), { track: 'fees' }, good('E', { track: 'business', license: '', fit: 'n/a' }), good('F', { fit: 'MAYBE' })]);
  ok(v.ok && v.items.map(i => i.title).join() === 'A,E', 'validate: keeps A and the business idea E');
  ok(v.skipped_fit.length === 1 && v.skipped_fit[0].title === 'B', 'validate: Gemini SKIP verdicts are listed, not filed');
  ok(v.refused.map(r => r.why).join('|') === 'a repo item with no license|unknown track "nope"|no title|unknown fit "MAYBE"', 'validate: every refusal says why');
  ok(!w.geminiScoutValidate('x').ok && !w.geminiScoutValidate([]).ok && !w.geminiScoutValidate(Array.from({ length: 9 }, (_, i) => good('T' + i))).ok, 'validate: not a list, empty, or more than 8 items = unusable (loud)'); }
// mapping
{ const w = world(); const q = w.geminiScoutToQueueItem(w.geminiScoutValidate([good('Flex', { license: 'AGPL-3.0', status: 'UPDATED', effort: 'high' })]).items[0]);
  ok(q.lens === 'Gemini Scout' && q.tag === 'ADOPT' && q.effort === 'L' && /^UPDATED: /.test(q.problem) && /RESTRICTED/.test(q.problem), 'mapping: lens, ADOPT tag, effort, UPDATED prefix, restricted license flagged');
  ok(!/COPY/i.test(q.tag) && !('status' in q) && !('risk_class' in q) && !('approved_by' in q), 'mapping: can never carry COPY, a status, a risk class or an approver');
  const b = w.geminiScoutToQueueItem(w.geminiScoutValidate([good('Biz', { track: 'business', license: '', fit: 'n/a' })]).items[0]); ok(b.tag === 'idea', 'mapping: business idea tag');
  ok(/Sources: https:\/\/github.com\/x\/y/.test(q.action), 'mapping: source urls land in the first step'); }
// good email files 3
{ const w = world(); const r = await w.geminiScoutImport({}, MSG('m1', [good('A'), good('B'), good('C')]));
  ok(r.status === 200 && r.body.ok && r.body.queued === 3 && w.filed.length === 3 && w.filed.every(i => i.lens === 'Gemini Scout'), 'good email: 3 rows filed with lens Gemini Scout');
  const again = await w.geminiScoutImport({}, MSG('m1', [good('A'), good('B'), good('C')]));
  ok(again.body.repeat === true && again.body.queued === 0 && w.filed.length === 3 && w.submitCalls === 1, 'same message id again: nothing filed, stored result returned'); }
// cap across two imports on one ET day
{ const w = world(); const items9 = Array.from({ length: 8 }, (_, i) => good('Item ' + i));
  const r1 = await w.geminiScoutImport({}, MSG('a', items9));
  ok(r1.body.queued === 5 && r1.body.over_cap.length === 3 && w.filed.length === 5, '8 valid items: 5 filed, 3 reported over cap');
  const r2 = await w.geminiScoutImport({}, MSG('b', [good('X1'), good('X2')]));
  ok(r2.body.queued === 0 && r2.body.over_cap.length === 2 && w.submitCalls === 1, 'second email the same day: cap already used, none filed, both named over cap');
  w.today = '2026-12-21'; const r3 = await w.geminiScoutImport({}, MSG('c', [good('Y1')])); ok(r3.body.queued === 1, 'next ET day: the cap resets'); }
// loud failures
{ const w = world(); const r = await w.geminiScoutImport({}, { message_id: 'e1', subject: 'GEMINI-SCOUT 2026-12-20', error: 'no SCOUT_JSON block found' });
  ok(r.body.failure_recorded && w.filed.length === 0 && w.failures.length === 1 && w.failures[0].where === 'gemini_scout' && /GEMINI-SCOUT 2026-12-20/.test(w.failures[0].message), 'unreadable email: a failure naming the subject, nothing filed'); }
{ const w = world(); const r = await w.geminiScoutImport({}, MSG('m9', Array.from({ length: 9 }, (_, i) => good('T' + i))));
  ok(r.status === 400 && w.filed.length === 0 && w.failures.length === 1, '9 items: 400, a failure, nothing filed'); }
{ const w = world({ config: { gemini_scout_last_import: '{not json' } }); const r = await w.geminiScoutImport({}, MSG('m', [good('A')]));
  ok(r.status === 409 && w.filed.length === 0 && w.failures.length === 1, 'a broken state cell is an error, never "empty" (that would lift the cap)'); }
{ const w = world({ readFails: true }); const r = await w.geminiScoutImport({}, MSG('m', [good('A')])); ok(r.status === 503 && w.failures.length === 1 && w.filed.length === 0, 'Config unreadable: 503, reported, nothing filed'); }
{ const w = world({ submitFails: true }); const r = await w.geminiScoutImport({}, MSG('m', [good('A')])); ok(r.status === 502 && w.failures.length === 1 && !w.config.gemini_scout_last_import, 'filing fails: 502, reported, the email is NOT marked imported'); }
{ const w = world({ saveLost: true }); const r = await w.geminiScoutImport({}, MSG('m', [good('A')])); ok(r.status === 500 && w.failures.some(f => f.severity === 'P1'), 'state save that does not read back: 500 and a P1, never a quiet success'); }
{ const w = world(); const r = await w.geminiScoutImport({}, { items: [good('A')] }); ok(r.status === 400 && w.filed.length === 0, 'no message_id: 400'); }
// token gate: exactly one new route
{ const SECRET = 'x'.repeat(32);
  const tokOk = new Function('SCHED_TOKEN_MIN_LEN', grab('schedTokenOk') + '\nreturn schedTokenOk;')(24);
  ok(tokOk(SECRET, SECRET, 'POST', '/ops-queue/gemini-import'), 'token gate: the Scheduler_Token may POST /ops-queue/gemini-import');
  ok(tokOk(SECRET, SECRET, 'POST', '/cron/run') && tokOk(SECRET, SECRET, 'GET', '/cron/status'), 'token gate: the two original routes still work');
  for (const [m, p] of [['GET', '/ops-queue/gemini-import'], ['POST', '/ops-queue/scout-submit'], ['POST', '/ops-queue-stage'], ['POST', '/ops-queue/gemini-import/x'], ['PUT', '/ops-queue/gemini-import'], ['GET', '/ops-queue'], ['POST', '/config/set']])
    ok(!tokOk(SECRET, SECRET, m, p), 'token gate refuses ' + m + ' ' + p);
  ok(!tokOk('short', 'short', 'POST', '/ops-queue/gemini-import') && !tokOk(SECRET, 'y'.repeat(32), 'POST', '/ops-queue/gemini-import') && !tokOk(SECRET, '', 'POST', '/ops-queue/gemini-import'), 'token gate: blank/short secret, wrong or empty token still fail closed'); }
// wiring
ok(/if \(path === '\/ops-queue\/gemini-import'\)\s+return await geminiScoutImport\(env, body\)/.test(src), 'the route is wired');
ok((src.match(/'\/ops-queue\/gemini-import'/g) || []).length >= 3 && !/PUBLIC_PATHS\s*=\s*\[[^\]]*gemini-import/.test(src), 'the route is not a public path');
console.log(`gemini-scout-import: ${n} passed`);
