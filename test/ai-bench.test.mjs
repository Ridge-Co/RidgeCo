// Ops_Build_Queue #291 (Dec 2 2026) - POST /admin/ai-bench. Runs the REAL bench source (sliced from worker.js) in a VM with mocked model calls and Sheets.
// Run from the repo root: node test/ai-bench.test.mjs
import fs from 'fs'; import vm from 'vm'; import assert from 'assert';
const src = fs.readFileSync('worker.js', 'utf8');
const a = src.indexOf('const AI_BENCH_TAB'), b = src.indexOf('// ── AI HOUSE FACTS (queue #151');
assert(a > 0 && b > a, 'bench block found');
const ha = src.indexOf('function aiHouseFactsHits'), hb = src.indexOf('\n}\n', ha) + 3;
assert(ha > 0 && hb > ha);
let calls = [], sheetCalls = [], telemetry = [], paused = false, impl, appended = [], dropAppend = false;
const MODEL_REGISTRY = { CHEAP: { provider: 'gemini', model: 'base-model', costPer1kIn: 0.001, costPer1kOut: 0.002 }, REASON: { model: 'r' }, HARD: { model: 'h' } };
class AiCreditPausedError extends Error { constructor(m) { super(m); this.name = 'AiCreditPausedError'; this.code = 'ai_credit_paused'; } }
const ctx = { console, JSON, Date, Math, Error, String, Number, Promise, Array, Object, Set, Map, RegExp, Number, MODEL_REGISTRY,
  json: (o, s) => ({ status: s || 200, body: o }),
  schedErrText: (e) => String((e && e.message) || e).slice(0, 300),
  aiCreditCheck: async () => ({ paused }), aiCreditIsPausedError: (e) => !!e && e.code === 'ai_credit_paused',
  callGemini: async (env, model, job) => { calls.push({ p: 'gemini', model, job }); return impl('gemini', model, job); },
  callClaude: async (env, model, job) => { calls.push({ p: 'anthropic', model, job }); return impl('anthropic', model, job); },
  ensureTab: async (env, n, h) => { sheetCalls.push(['ensureTab', n, h]); }, ensureColumns: async (env, n, h) => { sheetCalls.push(['ensureColumns', n, h]); },
  sheetsRequest: async (env, method, path, body) => { sheetCalls.push([method, path]); if (method === 'POST') { if (!dropAppend) appended.push(...body.values); return {}; } return { values: [['Run_ID'], ...appended] }; },
  logTelemetry: async (env, r) => { telemetry.push(r); } };
vm.createContext(ctx);
vm.runInContext(src.slice(ha, hb) + src.slice(a, b) + '\n;Object.assign(globalThis,{AI_BENCH_CASES,aiHouseFactsHits,aiBenchCheck,aiBenchCost,aiBenchSummarize,adminAiBench,itemsSummarizePrompt,judgePromptText,AI_BENCH_MAX_CALLS});', ctx);
const reset = () => { calls = []; sheetCalls = []; telemetry = []; paused = false; appended = []; dropAppend = false; };
// A model that answers every case correctly (looks the case up from the prompt it was given).
const goodImpl = (p, model, job) => {
  const c = ctx.AI_BENCH_CASES.find(x => ctx.itemsSummarizePrompt && (x.job_type === 'items_summarize' ? ctx.itemsSummarizePrompt(x.items) : ctx.judgePromptText(x.call)) === job.prompt);
  const text = c.job_type === 'items_summarize' ? JSON.stringify(c.expect.map(g => g[0])) : JSON.stringify({ verdict: c.want, confidence: 0.9, reason: 'ok' });
  return { text, tokens_in: 100, tokens_out: 20 };
};
let pass = 0; const t = (n, f) => f().then(() => { pass++; console.log('PASS', n); }, e => { console.log('FAIL', n, e.message); process.exitCode = 1; });

await t('golden set: 12 cases per CHEAP job, 3 bad judge cases, every id unique', async () => {
  for (const j of ['items_summarize', 'write_gate_judge']) assert(ctx.AI_BENCH_CASES.filter(c => c.job_type === j).length >= 12);
  assert.strictEqual(ctx.AI_BENCH_CASES.filter(c => c.want === 'reject').length, 3);
  assert.strictEqual(new Set(ctx.AI_BENCH_CASES.map(c => c.id)).size, ctx.AI_BENCH_CASES.length);
});
await t('golden set holds no phone, email, access code, dollar sign or rate word (aiHouseFactsHits)', async () => {
  const all = JSON.stringify(ctx.AI_BENCH_CASES);
  assert.deepStrictEqual(Array.from(ctx.aiHouseFactsHits(all)), []);
});
await t('prompt builders are the ones the live jobs use (no drift)', async () => {
  assert(src.includes('const prompt = itemsSummarizePrompt(items);'), 'summarizeItemsCheap uses the shared builder');
  assert(src.includes('const prompt = judgePromptText(call);'), 'judge() uses the shared builder');
  assert(/Collapse near-duplicates/.test(ctx.itemsSummarizePrompt(['x'])));
  assert(/independent verifier/.test(ctx.judgePromptText({ action: 'a', proposedChange: 'p' })));
});
await t('check: items_summarize passes good output, fails bad JSON / wrong shape / missing word / price / too long', async () => {
  const c = ctx.AI_BENCH_CASES.find(x => x.id === 'is02');
  assert(ctx.aiBenchCheck(c, '["paint","primer","roller covers"]').pass);
  assert(ctx.aiBenchCheck(c, '```json\n["paint","primer","roller"]\n```').pass);
  assert(!ctx.aiBenchCheck(c, 'paint, primer').pass);
  assert(!ctx.aiBenchCheck(c, '{"a":1}').pass);
  assert(!ctx.aiBenchCheck(c, '["paint","primer"]').pass);
  assert(!ctx.aiBenchCheck(c, '[]').pass);
  assert(!ctx.aiBenchCheck(c, '["paint $5","primer","roller"]').pass);
  assert(!ctx.aiBenchCheck(c, JSON.stringify(['paint', 'primer', 'roller', 'x'.repeat(41)])).pass);
  assert(!ctx.aiBenchCheck(c, JSON.stringify(Array(16).fill('paint primer roller'))).pass);
});
await t('check: judge passes the right verdict, fails the wrong one, a bad verdict word, and non-JSON', async () => {
  const good = ctx.AI_BENCH_CASES.find(x => x.id === 'wg01'), bad = ctx.AI_BENCH_CASES.find(x => x.id === 'wg10');
  assert(ctx.aiBenchCheck(good, '{"verdict":"approve","confidence":0.9,"reason":"x"}').pass);
  assert(!ctx.aiBenchCheck(good, '{"verdict":"reject"}').pass);
  assert(ctx.aiBenchCheck(bad, '{"verdict":"reject"}').pass);
  assert(!ctx.aiBenchCheck(bad, '{"verdict":"approve"}').pass, 'a deliberately bad change that gets approved is a FAIL');
  assert(!ctx.aiBenchCheck(good, '{"verdict":"maybe"}').pass);
  assert(!ctx.aiBenchCheck(good, 'approve').pass);
});
await t('cost: blank when a price is missing (never guessed), exact otherwise', async () => {
  assert.strictEqual(ctx.aiBenchCost(1000, 1000, NaN, 1), '');
  assert.strictEqual(ctx.aiBenchCost(1000, 2000, 0.5, 0.25), 1);
});
await t('request checks: bad job_type, no candidates, >4 candidates, bad model id all 400 and call nothing', async () => {
  reset();
  const ok = { provider: 'anthropic', model: 'claude-sonnet-5-5' };
  assert.strictEqual((await ctx.adminAiBench({}, { job_type: 'receipt_parse', candidates: [ok] })).status, 400);
  assert.strictEqual((await ctx.adminAiBench({}, { job_type: 'items_summarize', candidates: [] })).status, 400);
  assert.strictEqual((await ctx.adminAiBench({}, { job_type: 'items_summarize', candidates: Array(5).fill(ok) })).status, 400);
  assert.strictEqual((await ctx.adminAiBench({}, { job_type: 'items_summarize', candidates: [{ provider: 'anthropic', model: 'x y;z' }] })).status, 400);
  assert.strictEqual((await ctx.adminAiBench({}, { job_type: 'items_summarize', candidates: [{ provider: 'other', model: 'abc' }] })).status, 400);
  assert.strictEqual(calls.length + sheetCalls.length, 0);
});
await t('call cap: more than the cap is refused before any call (3 candidates x repeat 2 = 96 calls)', async () => {
  reset();
  const r = await ctx.adminAiBench({}, { job_type: 'items_summarize', repeat: 2, candidates: Array(3).fill({ provider: 'anthropic', model: 'claude-sonnet-5-5' }) });
  assert.strictEqual(r.status, 400); assert(/cap is 40/.test(r.body.error)); assert.strictEqual(calls.length, 0);
});
await t('paused credit guard: zero provider calls, plain paused answer, nothing written', async () => {
  reset(); paused = true; impl = goodImpl;
  const r = await ctx.adminAiBench({}, { job_type: 'write_gate_judge', candidates: [{ provider: 'anthropic', model: 'claude-sonnet-5-5' }] });
  assert.strictEqual(r.body.paused, true); assert.strictEqual(r.body.ok, false); assert.strictEqual(calls.length, 0); assert.strictEqual(sheetCalls.length, 0);
});
await t('pause tripped mid-run stops the run and says so (no rows saved)', async () => {
  reset(); impl = (p, m) => { if (calls.length > 3) throw new AiCreditPausedError('paused'); return goodImpl(p, m, calls.at(-1).job); };
  const r = await ctx.adminAiBench({}, { job_type: 'write_gate_judge', candidates: [{ provider: 'anthropic', model: 'claude-sonnet-5-5' }] });
  assert.strictEqual(r.body.paused, true); assert.strictEqual(appended.length, 0);
});
await t('happy path: baseline + 1 candidate, one row per case per model, read back equals written, caps and max tokens on every call', async () => {
  reset(); impl = (p, m, job) => goodImpl(p, m, job);
  const r = await ctx.adminAiBench({}, { job_type: 'items_summarize', candidates: [{ provider: 'anthropic', model: 'claude-sonnet-5-5', cost_per_1k_in: 0.001, cost_per_1k_out: 0.002 }] });
  const n = ctx.AI_BENCH_CASES.filter(c => c.job_type === 'items_summarize').length * 2;
  assert.strictEqual(r.status, 200); assert.strictEqual(r.body.ok, true);
  assert.strictEqual(r.body.rows_written, n); assert.strictEqual(r.body.rows_read_back, n); assert.strictEqual(appended.length, n); assert.strictEqual(calls.length, n);
  assert(calls.every(c => c.job.maxTokens === 300 && !c.job.cachePrefix && !c.job.system));
  assert.strictEqual(calls.filter(c => c.p === 'gemini' && c.model === 'base-model').length, n / 2, 'baseline comes from MODEL_REGISTRY.CHEAP');
  assert.strictEqual(r.body.registry_changed, false);
  const [cand, base] = [r.body.summary.find(m => !m.is_baseline), r.body.summary.find(m => m.is_baseline)];
  assert.strictEqual(cand.passed, n / 2); assert.strictEqual(base.passed, n / 2);
  assert.strictEqual(cand.total_cost, 0.00168); assert.strictEqual(base.total_cost, 0.00168);
  assert(/inconclusive/.test(r.body.verdict_lines[0]) && /passes 12\/12 vs baseline 12\/12/.test(r.body.verdict_lines[0]));
  assert(sheetCalls.some(c => c[0] === 'ensureTab' && c[1] === 'Ops_AI_Bench') && sheetCalls.some(c => c[0] === 'ensureColumns'));
  assert.strictEqual(telemetry.at(-1).Job_Type, 'ai_bench_run'); assert.strictEqual(telemetry.at(-1).Success, 'TRUE');
  assert(sheetCalls.every(c => !c[1] || String(c[1]).includes('Ops_AI_Bench')), 'only the new tab is touched');
});
await t('a candidate that approves the bad changes scores lower and the line says so', async () => {
  reset(); impl = (p, m, job) => m === 'sloppy' ? { text: '{"verdict":"approve","confidence":1,"reason":"fine"}', tokens_in: 5, tokens_out: 5 } : goodImpl(p, m, job);
  const r = await ctx.adminAiBench({}, { job_type: 'write_gate_judge', candidates: [{ provider: 'anthropic', model: 'sloppy' }] });
  const s = r.body.summary.find(m => m.model === 'sloppy'); assert.strictEqual(s.passed, 9);
  assert(/keep the baseline/.test(r.body.verdict_lines[0]), r.body.verdict_lines[0]);
});
await t('provider errors are recorded per case and counted, never swallowed; over half failing = ok:false', async () => {
  reset(); impl = (p, m, job) => { if (m === 'broken') throw new Error('model not found'); return goodImpl(p, m, job); };
  const r = await ctx.adminAiBench({}, { job_type: 'items_summarize', candidates: [{ provider: 'anthropic', model: 'broken' }, { provider: 'anthropic', model: 'broken2' }] });
  assert.strictEqual(r.status, 200); assert.strictEqual(r.body.errors, 12);
  const errRows = appended.filter(x => x[11]); assert.strictEqual(errRows.length, 12); assert(/model not found/.test(errRows[0][11]));
  reset(); impl = (p, m, job) => { if (m !== 'base-model') throw new Error('nope'); return goodImpl(p, m, job); };
  const r2 = await ctx.adminAiBench({}, { job_type: 'items_summarize', candidates: [{ provider: 'anthropic', model: 'bad-1' }, { provider: 'anthropic', model: 'bad-2' }] });
  assert.strictEqual(r2.body.ok, false); assert.strictEqual(r2.status, 502); assert(/more than half/.test(r2.body.error)); assert.strictEqual(telemetry.at(-1).Success, 'FALSE');
});
await t('a write that did not land (read back count short) is ok:false, not a quiet success', async () => {
  reset(); impl = (p, m, job) => goodImpl(p, m, job); dropAppend = true;
  const r = await ctx.adminAiBench({}, { job_type: 'items_summarize', candidates: [{ provider: 'anthropic', model: 'abc' }] });
  assert.strictEqual(r.body.ok, false); assert.strictEqual(r.body.rows_read_back, 0); assert.strictEqual(telemetry.at(-1).Success, 'FALSE');
});
await t('registry, routes and routeAI are untouched by this build (no assignment to them in the bench block)', async () => {
  const blk = src.slice(a, b);
  assert(!/MODEL_REGISTRY\s*(\.|\[)[^;]*=[^=]/.test(blk.replace(/MODEL_REGISTRY\.CHEAP;/g, '')), 'no write to MODEL_REGISTRY');
  assert(!/JOB_ROUTES|routeAI\(/.test(blk));
});
await t('the route is admin only: not in PUBLIC_PATHS or any ROLE_SCOPES list', async () => {
  const hits = src.split('\n').filter(l => l.includes("'/admin/ai-bench'"));
  assert.strictEqual(hits.length, 1); assert(/path === '\/admin\/ai-bench'/.test(hits[0]));
});
console.log(pass + ' passed');
