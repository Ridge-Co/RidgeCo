// POST /selftest/ai-eval (queue #229): the live AI regression endpoint, tested with a FAKE model and the REAL functions cut out of worker.js.
// Pins: token check before any model call (503 unset / 401 wrong / WORKER_SECRET not accepted), flow allow-list (unknown = 400),
// input cap (413), NO Sheets access at all on the happy path, the response shape, "skipped, AI paused" (no spend, not a failure),
// a model failure is a 502 (never a silent pass), and the prompts the endpoint sends are the REAL shared builders.
import fs from 'fs';
import { aiCreditGuardPrelude } from './_ai-credit-guard.mjs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grab(name) {
  let i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  if (src.slice(i - 6, i) === 'async ') i -= 6;
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function grabConst(name) {   // object/array/template/string constants ending at the first ";" that closes the declaration line group
  const i = src.indexOf('const ' + name + ' = ');
  if (i < 0) throw new Error('missing const ' + name);
  const k = i + ('const ' + name + ' = ').length, open = src[k];
  if (open === '`') return src.slice(i, src.indexOf('`;', k + 1) + 2);
  if (open === "'") { let j = k + 1; while (src[j] !== "'" || src[j - 1] === '\\') j++; return src.slice(i, j + 2); }
  if (open === '{' || open === '[') { const close = open === '{' ? '}' : ']'; let d = 0, j = k; for (; j < src.length; j++) { if (src[j] === open) d++; else if (src[j] === close) { d--; if (!d) break; } } return src.slice(i, j + 1) + ';'; }
  return src.slice(i, src.indexOf(';', k) + 1);
}
const build = (opts) => new Function(aiCreditGuardPrelude(opts) + `
  ${grabConst('CORS')}
  ${grabConst('MODEL_REGISTRY')}
  ${grabConst('JOB_ROUTES')}
  ${grabConst('ROUTE_AI_CACHE_MIN_CHARS')}
  ${grabConst('ROUTE_AI_FALLBACKS')} ${grabConst('ROUTE_AI_TOTAL_MS_CAP')} ${grab('routeAIRetryable')} ${grab('routeAIFallbackEnabled')} ${grab('routeAITimeoutMs')} ${grab('routeAISignal')} ${grab('routeAIFetchError')}
  ${grabConst('VENDOR_TRANSLATE_PRESERVE')}
  ${grabConst('FI_REWORD_SYSTEM')}
  ${grabConst('FI_ROUTE_SYSTEM')}
  ${grabConst('FI_TRADES')} ${grabConst('FI_SEVERITIES')} ${grabConst('FI_CONDITIONS')} ${grabConst('FI_EQUIP_KINDS')}
  ${grabConst('AI_EVAL_INPUT_MAX')}
  ${grab('json')} ${grab('fiStr')} ${grab('fiRouteUnits')} ${grab('fiRouteUnitBlock')} ${grab('fiBuildRoutePrompt')}
  ${grab('itemsSummarizePrompt')} ${grab('translatePromptText')} ${grab('fiRewordPrompt')}
  ${grab('logTelemetry')} ${grab('routeAIValid')} ${grab('callGemini')} ${grab('callClaude')} ${grab('routeAICall')} ${grab('routeAI')}
  ${grabConst('AI_EVAL_FLOWS')}
  ${grab('aiEvalRoute')} ${grab('aiEvalClaudeText')} ${grab('selfTestAiEval')}
  return { selfTestAiEval, AI_EVAL_FLOWS, FI_REWORD_SYSTEM, FI_ROUTE_SYSTEM, translatePromptText, fiRewordPrompt, itemsSummarizePrompt };
`)();
const M = build();
const MPAUSED = build({ configRows: [['AI_CREDIT_PAUSED', 'TRUE'], ['AI_CREDIT_PAUSED_AT', '2026-12-16T10:00:00Z'], ['AI_CREDIT_PAUSED_KIND', 'credit']] });

let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? ('got ' + JSON.stringify(got)) : ''); } };

let calls = [], reply = '', mode = 'ok';
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, opts = {}) => {
  const u = String(url); calls.push({ url: u, body: opts.body ? String(opts.body) : '' });
  if (u.includes('api.anthropic.com')) {
    if (mode === 'throw') throw new Error('network down');
    if (mode === 'http500') return new Response(JSON.stringify({ error: { message: 'overloaded' } }), { status: 500 });
    return new Response(JSON.stringify({ content: [{ type: 'text', text: reply }], usage: { input_tokens: 11, output_tokens: 22 } }), { status: 200 });
  }
  if (u.includes('generativelanguage.googleapis.com')) return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: reply }] } }], usageMetadata: { promptTokenCount: 5, candidatesTokenCount: 6 } }), { status: 200 });
  return new Response(JSON.stringify({ access_token: 'stub', values: [] }), { status: 200 });
};
const set = (r, m = 'ok') => { calls = []; reply = r; mode = m; };
const model = () => calls.filter(c => /anthropic|generativelanguage/.test(c.url));
const sheets = () => calls.filter(c => /sheets\.googleapis\.com|oauth2|googleapis\.com\/(drive|gmail)/.test(c.url));
const TOK = 'eval-token-xyz';
const env = { ANTHROPIC_API_KEY: 'sk-test-stub', GEMINI_API_KEY: 'g-stub', SELFTEST_TOKEN: TOK, WORKER_SECRET: 'worker-secret-1' };
const post = (e, b) => M.selfTestAiEval(e, b);

(async () => {
  // token: nothing reaches a model without it
  set('x');
  let r = await post({ ANTHROPIC_API_KEY: 'k' }, { token: 'a', flow: 'translate_en_es', input: { text: 'hi' } });
  t('no SELFTEST_TOKEN configured -> 503', r.status === 503, r.status);
  t('wrong token -> 401', (await post(env, { token: 'nope', flow: 'translate_en_es', input: { text: 'hi' } })).status === 401);
  t('empty token -> 401', (await post(env, { token: '', flow: 'translate_en_es', input: { text: 'hi' } })).status === 401);
  t('missing body -> 401', (await post(env, undefined)).status === 401);
  t('prefix of the real token -> 401', (await post(env, { token: TOK.slice(0, -1), flow: 'translate_en_es', input: { text: 'hi' } })).status === 401);
  t('WORKER_SECRET is not accepted', (await post(env, { token: 'worker-secret-1', flow: 'translate_en_es', input: { text: 'hi' } })).status === 401);
  t('a wrong or missing token makes NO model call', model().length === 0, model().length);

  // flow allow-list + input cap + input shape
  r = await post(env, { token: TOK, flow: 'scope_generate', input: { text: 'x' } });
  t('unknown flow -> 400', r.status === 400, r.status);
  t('the 400 lists the allowed flows', (await r.json()).allowed.includes('translate_en_es'));
  t('prototype-ish flow names are refused', (await post(env, { token: TOK, flow: 'constructor', input: { text: 'x' } })).status === 400 && (await post(env, { token: TOK, flow: '__proto__', input: {} })).status === 400);
  t('missing flow -> 400', (await post(env, { token: TOK, input: { text: 'x' } })).status === 400);
  t('input must be an object -> 400', (await post(env, { token: TOK, flow: 'translate_en_es', input: 'hello' })).status === 400);
  t('input too large -> 413', (await post(env, { token: TOK, flow: 'translate_en_es', input: { text: 'a'.repeat(7000) } })).status === 413);
  t('fi_route without areas/notes -> 400', (await post(env, { token: TOK, flow: 'fi_route', input: { notes: [] } })).status === 400);
  t('items_summarize without items -> 400', (await post(env, { token: TOK, flow: 'items_summarize', input: {} })).status === 400);
  t('refused requests make NO model call', model().length === 0, model().length);

  // happy paths: response shape, the real prompt is what is sent, no Sheets / Drive / Gmail call at all
  set('Orden WO-1192 en 4417 Example Lane: $1,250.00');
  r = await post(env, { token: TOK, flow: 'translate_en_es', input: { text: 'Work order WO-1192 at 4417 Example Lane: $1,250.00' } });
  let b = await r.json();
  t('translate: 200 with output/model/tier/tokens/ms', r.status === 200 && b.success === true && b.output.includes('WO-1192') && /claude/.test(b.model) && b.tier === 'REASON' && b.tokens_in === 11 && b.tokens_out === 22 && typeof b.ms === 'number' && b.flow === 'translate_en_es', JSON.stringify(b));
  const sent = JSON.parse(model()[0].body);
  t('translate: the model got the SHARED translate prompt', sent.messages[0].content === M.translatePromptText('Work order WO-1192 at 4417 Example Lane: $1,250.00', 'English', 'Spanish', { preserve: true }));
  t('translate: the prompt tells the model to keep numbers', /dollar amount/.test(sent.messages[0].content) && /from English to Spanish/.test(sent.messages[0].content));
  t('translate: no Sheets / Drive / Gmail call', sheets().length === 0, sheets().map(c => c.url));
  t('translate: never echoes a secret', !JSON.stringify(b).includes(TOK) && !JSON.stringify(b).includes('sk-test-stub'));

  set('Order WO-1204: I changed the faucet');
  b = await (await post(env, { token: TOK, flow: 'translate_es_en', input: { text: 'Orden WO-1204: cambie la llave' } })).json();
  t('translate_es_en: asks for Spanish to English', /from Spanish to English/.test(JSON.parse(model()[0].body).messages[0].content) && b.output.includes('WO-1204'));

  set('{"text":"The occupant did not allow access to the back bedroom."}');
  b = await (await post(env, { token: TOK, flow: 'fi_reword', input: { text: 'Occupant was rude' } })).json();
  const rb = JSON.parse(model()[0].body);
  t('fi_reword: real system prompt + shared user prompt', JSON.stringify(rb.system).includes('neutral, factual') && rb.messages[0].content === M.fiRewordPrompt('Occupant was rude'), JSON.stringify(rb.system).slice(0, 80));
  t('fi_reword: returns the raw output', b.success === true && /occupant/.test(b.output));
  t('fi_reword: no Sheets / Drive / Gmail call (telemetry is off)', sheets().length === 0, sheets().map(c => c.url));

  set('{"issues":[{"area_id":"a1","title":"Gas smell","severity":"urgent"}],"equipment":[],"conditions":[],"new_areas":[],"unassigned":[]}');
  b = await (await post(env, { token: TOK, flow: 'fi_route', input: { address: '12 Sample Court', areas: [{ id: 'a1', name: 'Kitchen' }], notes: [{ id: 'n1', text: 'gas smell near the stove' }] } })).json();
  const fb = JSON.parse(model()[0].body);
  t('fi_route: real routing system prompt, area ids in the user prompt', JSON.stringify(fb.system).includes('area_id') && fb.messages[0].content.includes('a1') && fb.messages[0].content.includes('gas smell near the stove'));
  t('fi_route: output passes through', b.success === true && JSON.parse(b.output).issues[0].severity === 'urgent');
  t('fi_route: no Sheets / Drive / Gmail call', sheets().length === 0, sheets().map(c => c.url));

  set('["paint","primer"]');
  b = await (await post(env, { token: TOK, flow: 'items_summarize', input: { items: ['Acme paint 1 gal', 'Acme primer qt'] } })).json();
  t('items_summarize: returns the array text, CHEAP tier first, no Sheets', b.success === true && b.output === '["paint","primer"]' && sheets().length === 0, JSON.stringify(b));
  t('items_summarize: the shared prompt is what the model got', model().some(c => c.body.includes(M.itemsSummarizePrompt(['Acme paint 1 gal', 'Acme primer qt']).slice(0, 80))));

  // AI paused (the real pause flag is ON): no model call, reported as skipped, not a failure
  set('should never be returned');
  r = await MPAUSED.selfTestAiEval(env, { token: TOK, flow: 'translate_en_es', input: { text: 'hello' } });
  b = await r.json();
  t('AI paused -> 200 skipped, reason ai_paused', r.status === 200 && b.skipped === true && b.reason === 'ai_paused' && /skipped, AI paused/.test(b.message), JSON.stringify(b));
  t('AI paused -> NO model call (no spend)', model().length === 0, model().length);
  r = await MPAUSED.selfTestAiEval(env, { token: TOK, flow: 'fi_reword', input: { text: 'a note' } });
  t('AI paused, Claude-tier routed flow -> skipped too', (await r.json()).skipped === true && model().length === 0);

  // a real model failure is loud
  set('', 'http500');
  r = await post(env, { token: TOK, flow: 'translate_en_es', input: { text: 'hello' } });
  b = await r.json();
  t('model HTTP error -> 502 (never a silent pass)', r.status === 502 && b.model_error === true && !b.success, JSON.stringify(b));
  set('', 'throw');
  r = await post(env, { token: TOK, flow: 'fi_reword', input: { text: 'a note' } });
  t('network down -> 502', r.status === 502, r.status);

  // wiring
  t('the path is public at the router gate and routed', /'\/selftest\/ai-eval',/.test(src) && /path === '\/selftest\/ai-eval'\)\s+return await selfTestAiEval\(env, body\)/.test(src));
  t('the flow allow-list is exactly the five flows', Object.keys(M.AI_EVAL_FLOWS).sort().join() === 'fi_reword,fi_route,items_summarize,translate_en_es,translate_es_en', Object.keys(M.AI_EVAL_FLOWS));
  t('routeAI has the noTelemetry switch', /if \(job\.noTelemetry\) throw null;/.test(src));
  t('translateText still uses the shared prompt builder', /content:translatePromptText\(text, fromLabel, toLabel, opts\)/.test(src));

  globalThis.fetch = realFetch;
  console.log(`\nselftest-ai-eval: ${pass} passed, ${fail} failed`);
  if (fail) process.exit(1);
})();
