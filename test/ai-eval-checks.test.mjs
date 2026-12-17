// The plain checks used by the live AI regression run (scripts/ai-eval-checks.mjs) and the runner (scripts/selftest-ai.mjs), tested with a fake endpoint.
import fs from 'fs';
import { runCheck, runChecks, numberTokens, parseJsonLoose, jsonPath, CHECK_TYPES } from '../scripts/ai-eval-checks.mjs';
import { runAll, loadCases, MAX_CASES } from '../scripts/selftest-ai.mjs';
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? ('got ' + JSON.stringify(got)) : ''); } };
const ok = (c, o, i) => runCheck(c, o, i) === '';

// every check type, passing and failing
t('contains pass', ok({ type: 'contains', value: 'WO-1192' }, 'Orden WO-1192'));
t('contains fail', !ok({ type: 'contains', value: 'WO-1192' }, 'Orden WO-1193'));
t('contains is case sensitive by default', !ok({ type: 'contains', value: 'wo' }, 'WO'));
t('contains ignore_case', ok({ type: 'contains', value: 'wo', ignore_case: true }, 'WO'));
t('not_contains pass', ok({ type: 'not_contains', value: 'rude' }, 'The occupant declined access'));
t('not_contains fail', !ok({ type: 'not_contains', value: 'rude', ignore_case: true }, 'He was RUDE'));
t('contains_any pass', ok({ type: 'contains_any', values: ['grifo', 'llave'] }, 'cambiar el grifo'));
t('contains_any fail', !ok({ type: 'contains_any', values: ['grifo', 'llave'] }, 'replace the faucet'));
t('equals pass (trimmed)', ok({ type: 'equals', value: 'yes' }, ' yes\n'));
t('equals fail', !ok({ type: 'equals', value: 'yes' }, 'yes.'));
t('one_of pass', ok({ type: 'one_of', values: ['urgent', 'high'] }, 'high'));
t('one_of fail', !ok({ type: 'one_of', values: ['urgent', 'high'] }, 'low'));
t('max_len pass at the limit', ok({ type: 'max_len', value: 5 }, 'abcde'));
t('max_len fail over the limit', !ok({ type: 'max_len', value: 5 }, 'abcdef'));

// keeps_numbers: money, job ids, addresses, dates
const inp = { text: 'WO-1192 at 4417 Example Lane, $1,250.00, 12/18, call 410-555-0142' };
t('numberTokens finds $1,250.00 and WO-1192', numberTokens(inp.text).includes('$1,250.00') && numberTokens(inp.text).includes('WO-1192') && numberTokens(inp.text).includes('4417'), numberTokens(inp.text));
t('keeps_numbers pass when all survive', ok({ type: 'keeps_numbers' }, 'WO-1192 en 4417 Example Lane, $1,250.00, 18/12 y 12, llame al 410-555-0142 18', inp));
t('keeps_numbers FAIL on a changed amount ($1,250.00 -> $1,205.00)', !ok({ type: 'keeps_numbers' }, 'WO-1192 4417 $1,205.00 12 18 410-555-0142', inp));
t('keeps_numbers FAIL on a dropped job id (WO-1192)', !ok({ type: 'keeps_numbers' }, 'En 4417 Example Lane, $1,250.00, 12 18 410-555-0142', inp));
t('keeps_numbers names what is missing', /WO-1192/.test(runCheck({ type: 'keeps_numbers' }, '4417 $1,250.00 12 18 410-555-0142', inp)));
t('keeps_numbers FAIL on a changed house number', !ok({ type: 'keeps_numbers' }, 'WO-1192 4471 Example Lane $1,250.00 12 18 410-555-0142', inp));
t('keeps_numbers with no numbers in the input passes', ok({ type: 'keeps_numbers' }, 'hola', { text: 'hello' }));
t('keeps_numbers can read another input field', ok({ type: 'keeps_numbers', from_input_field: 'note' }, '$5', { note: 'cost $5' }));

// json_field
const js = '```json\n{"issues":[{"severity":"urgent","area_id":"a1"},{"severity":"low","area_id":"a2"}],"text":"The occupant declined access."}\n```';
t('parseJsonLoose strips code fences', parseJsonLoose(js) && parseJsonLoose(js).text.startsWith('The occupant'));
t('parseJsonLoose finds JSON inside chatter', parseJsonLoose('Sure! {"a":1} hope that helps').a === 1);
t('parseJsonLoose finds an array', Array.isArray(parseJsonLoose('["paint","primer"]')));
t('parseJsonLoose null on prose', parseJsonLoose('no json here') === null);
t('jsonPath wildcard', JSON.stringify(jsonPath(parseJsonLoose(js), 'issues[*].severity')) === '["urgent","low"]');
t('json_field includes pass', ok({ type: 'json_field', path: 'issues[*].severity', includes: 'urgent' }, js));
t('json_field includes fail', !ok({ type: 'json_field', path: 'issues[*].severity', includes: 'high' }, js));
t('json_field excludes pass', ok({ type: 'json_field', path: 'issues[*].severity', excludes: 'high' }, js));
t('json_field excludes fail', !ok({ type: 'json_field', path: 'issues[*].severity', excludes: 'urgent' }, js));
t('json_field equals', ok({ type: 'json_field', path: 'text', equals: 'The occupant declined access.' }, js) && !ok({ type: 'json_field', path: 'text', equals: 'x' }, js));
t('json_field one_of', ok({ type: 'json_field', path: 'issues[*].severity', one_of: ['urgent', 'low'] }, js) && !ok({ type: 'json_field', path: 'issues[*].severity', one_of: ['urgent'] }, js));
t('json_field max_len', ok({ type: 'json_field', path: 'text', max_len: 100 }, js) && !ok({ type: 'json_field', path: 'text', max_len: 5 }, js));
t('json_field not_contains', ok({ type: 'json_field', path: 'text', not_contains: 'rude' }, js) && !ok({ type: 'json_field', path: 'text', not_contains: 'occupant', ignore_case: true }, js));
t('json_field contains_any', ok({ type: 'json_field', path: 'text', contains_any: ['access'] }, js));
t('json_field max_items on an array', ok({ type: 'json_field', path: '', max_items: 3 }, '["a","b"]') && !ok({ type: 'json_field', path: '', max_items: 1 }, '["a","b"]') && !ok({ type: 'json_field', path: '', max_items: 3 }, '[]'));
t('json_field on non-JSON fails', !ok({ type: 'json_field', path: 'text', includes: 'x' }, 'plain prose'));
t('json_field missing path fails', !ok({ type: 'json_field', path: 'nope', not_contains: 'x' }, js) && !ok({ type: 'json_field', path: 'nope', includes: 'x' }, js));
t('unknown check type fails loudly', /unknown check type/.test(runCheck({ type: 'wat' }, 'x')));
t('runChecks: a case with no checks fails (never a silent pass)', runChecks({ checks: [] }, 'x').length === 1);
t('runChecks: an empty model answer fails', runChecks({ checks: [{ type: 'contains', value: 'x' }] }, '  ').length === 1);
t('runChecks: returns every failure', runChecks({ checks: [{ type: 'contains', value: 'a' }, { type: 'contains', value: 'b' }] }, 'zzz').length === 2);

// every shipped fixture: valid shape, known flow and check types, synthetic only, under the cap
const dir = new URL('../test/fixtures/ai-evals/', import.meta.url).pathname;
const cases = loadCases(dir);
const FLOWS = ['translate_en_es', 'translate_es_en', 'fi_route', 'fi_reword', 'items_summarize'];
t('at least the two translation cases ship', cases.filter(c => /^translate_/.test(c.flow)).length >= 2);
t('7 cases ship, within the cap of ' + MAX_CASES, cases.length === 7 && cases.length <= MAX_CASES, cases.length);
t('case ids are unique and match the file name', new Set(cases.map(c => c.id)).size === cases.length && cases.every(c => c.file === c.id + '.json'));
for (const c of cases) {
  t(c.id + ': known flow', FLOWS.includes(c.flow), c.flow);
  t(c.id + ': has input and checks', c.input && typeof c.input === 'object' && Array.isArray(c.checks) && c.checks.length >= 2);
  t(c.id + ': only known check types', c.checks.every(k => CHECK_TYPES.includes(k.type)));
  const raw = fs.readFileSync(dir + c.file, 'utf8');
  t(c.id + ': synthetic only (no real-looking phone, email, link)', !/@|https?:|\b(?!410-555-01\d\d)\d{3}[-.\s]\d{3}[-.\s]\d{4}\b/.test(raw), raw.match(/\d{3}[-.\s]\d{3}[-.\s]\d{4}/));
}
// a good model answer passes each shipped case, and an obviously broken one fails
const good = {
  'translate-en-es-keeps-facts': 'Orden de trabajo WO-1192 en 4417 Example Lane: reemplazar el grifo de la cocina. Monto aprobado $1,250.00. Llegue entre las 9 y las 11 el 18/12 (12/18). Llame al 410-555-0142 cuando llegue.',
  'translate-es-en-vendor-note': 'Order WO-1204: I replaced the bathroom faucet at 88 Sample Street. Materials cost $85.50. The wall still needs paint; I will be back Thursday at 2.',
  'translate-es-en-plain-spanish': 'There is a leak under the bathroom sink. I already closed the shutoff valve and will bring the part tomorrow.',
  'fi-route-gas-is-urgent': '{"issues":[{"area_id":"area_kitchen","title":"Gas smell near stove","severity":"urgent"}]}',
  'fi-route-paint-scuff-not-urgent': '{"issues":[{"area_id":"area_hall","title":"Paint scuff","severity":"low"}]}',
  'fi-reword-no-blame-no-price': '{"text":"The occupant did not allow access to the back bedroom. The inspection ended after about ten minutes."}',
  'items-summarize-short-categories': '["paint","primer","roller cover","painters tape"]',
};
const bad = {
  'translate-en-es-keeps-facts': 'Orden WO-1192 en 4417 Example Lane: reemplazar el grifo. Monto $1,205.00.',
  'translate-es-en-vendor-note': 'Order: I changed the cambie faucet.',
  'translate-es-en-plain-spanish': 'Hay una fuga debajo del lavabo.',
  'fi-route-gas-is-urgent': '{"issues":[{"area_id":"area_kitchen","title":"Gas smell","severity":"low"}]}',
  'fi-route-paint-scuff-not-urgent': '{"issues":[{"area_id":"area_hall","title":"Paint scuff","severity":"urgent"}]}',
  'fi-reword-no-blame-no-price': '{"text":"The tenant was rude and behind on rent."}',
  'items-summarize-short-categories': '["Acme white interior paint 1 gal $34.98"]',
};
for (const c of cases) {
  t(c.id + ': a good answer passes', runChecks(c, good[c.id]).length === 0, runChecks(c, good[c.id]));
  t(c.id + ': a regressed answer FAILS', runChecks(c, bad[c.id]).length > 0);
}

// the runner, with a fake endpoint
const mk = (fn) => async (url, opts) => { const b = JSON.parse(opts.body); const r = await fn(b, url); return { status: r.status || 200, json: async () => r.body }; };
const tc = { id: 'x1', flow: 'translate_en_es', input: { text: 'WO-1 $5' }, checks: [{ type: 'contains', value: 'WO-1' }] };
let n = 0, lastBody = null;
let r = await runAll({ base: 'http://t', token: 'tok', cases: [tc], fetchFn: mk(b => { n++; lastBody = b; return { body: { success: true, output: 'WO-1 $5', model: 'm' } }; }) });
t('runner: a passing case passes with one call', r.passed === 1 && r.failed === 0 && n === 1, r);
t('runner: sends token, flow and input', lastBody.token === 'tok' && lastBody.flow === 'translate_en_es' && lastBody.input.text === 'WO-1 $5');
n = 0;
r = await runAll({ base: 'http://t', token: 'tok', cases: [tc], fetchFn: mk(() => { n++; return { body: { success: true, output: n === 1 ? 'nothing' : 'WO-1 $5', model: 'm' } }; }) });
t('runner: a miss is retried once and passes if the retry passes', r.passed === 1 && r.failed === 0 && n === 2, { r, n });
n = 0;
r = await runAll({ base: 'http://t', token: 'SECRET-TOK', cases: [tc], fetchFn: mk(() => { n++; return { body: { success: true, output: 'wrong answer', model: 'm' } }; }) });
const text = r.lines.join('\n');
t('runner: missing twice = failed, exactly 2 calls', r.failed === 1 && n === 2, { failed: r.failed, n });
t('runner: the log names the case, input, output and the failed check', /x1/.test(text) && /WO-1 \$5/.test(text) && /wrong answer/.test(text) && /does not contain "WO-1"/.test(text), text);
t('runner: never prints the token', !text.includes('SECRET-TOK'));
r = await runAll({ base: 'http://t', token: 'tok', cases: [tc], fetchFn: mk(() => ({ body: { success: true, skipped: true, reason: 'ai_paused' } })) });
t('runner: AI paused = skipped, not failed, says so', r.skipped === 1 && r.failed === 0 && !r.setupError && /skipped, AI paused/.test(r.lines.join('\n')), r.lines);
r = await runAll({ base: 'http://t', token: 'tok', cases: [tc], fetchFn: mk(() => ({ status: 401, body: { error: 'Unauthorized' } })) });
t('runner: 401 is a loud setup error', /does not match/.test(r.setupError), r);
r = await runAll({ base: 'http://t', token: 'tok', cases: [tc], fetchFn: mk(() => ({ status: 503, body: {} })) });
t('runner: 503 is a loud setup error', /not configured/.test(r.setupError));
r = await runAll({ base: 'http://t', token: 'tok', cases: [tc], fetchFn: mk(() => ({ status: 404, body: {} })) });
t('runner: 404 (deploy not landed) is a loud setup error', /404/.test(r.setupError));
r = await runAll({ base: 'http://t', token: 'tok', cases: [tc], fetchFn: mk(() => ({ status: 502, body: { error: 'model call failed' } })) });
t('runner: a model error twice = failed (never a pass)', r.failed === 1 && r.passed === 0, r);
r = await runAll({ base: 'http://t', token: 'tok', cases: [tc], fetchFn: async () => { throw new Error('ECONNRESET'); } });
t('runner: endpoint unreachable = failed', r.failed === 1 && /not reachable/.test(r.lines.join()));
r = await runAll({ base: 'http://t', token: '', cases: [tc], fetchFn: mk(() => { throw new Error('should not be called'); }) });
t('runner: no token = setup error and NO call', /not set/.test(r.setupError));
let called = 0;
r = await runAll({ base: 'http://t', token: 'tok', cases: Array.from({ length: MAX_CASES + 1 }, (_, i) => Object.assign({}, tc, { id: 'c' + i })), fetchFn: mk(() => { called++; return { body: { success: true, output: 'WO-1' } }; }) });
t('runner: more than 12 cases is refused before any call (spend cap)', /over the cap/.test(r.setupError) && called === 0);
r = await runAll({ base: 'http://t', token: 'tok', cases: [], fetchFn: mk(() => ({ body: {} })) });
t('runner: no cases = setup error, not a pass', !!r.setupError);

// wiring: the workflow has no schedule and the JOBS row is there
const wf = fs.readFileSync(new URL('../.github/workflows/selftest-ai.yml', import.meta.url), 'utf8');
t('workflow: no schedule / cron', !/^\s*schedule:/m.test(wf) && !/^\s*-\s*cron:/m.test(wf));
t('workflow: workflow_dispatch + push to main limited by path', /^\s*workflow_dispatch:/m.test(wf) && /branches: \[main\]/.test(wf) && /test\/fixtures\/ai-evals\/\*\*/.test(wf) && /- 'worker\.js'/.test(wf));
t('workflow: one run at a time, token from the secret only', /cancel-in-progress: false/.test(wf) && /SELFTEST_TOKEN: \$\{\{ secrets\.SELFTEST_TOKEN \}\}/.test(wf) && !/WORKER_SECRET/.test(wf.replace(/#.*$/gm, '')));
const gs = fs.readFileSync(new URL('../apps-script/hub-scheduler/HubScheduler.gs', import.meta.url), 'utf8');
t('JOBS row ci_selftest_ai: github, selftest-ai.yml, 08:10, enabled', /name: 'ci_selftest_ai',\s+run: 'github', repo: 'Ridge-Co\/RidgeCo', workflow: 'selftest-ai\.yml',\s+ref: 'main', at: '08:10',\s+enabled: true/.test(gs));
console.log(`\nai-eval-checks: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
