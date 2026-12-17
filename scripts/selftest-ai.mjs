// Live AI regression check (queue #229, Dec 16 2026). Sibling of scripts/selftest-invoice.mjs, same contract: exit 0 = every case passed
// (or AI is paused: "skipped, AI paused"), exit 1 = a case failed, the token is wrong/missing, or the endpoint could not be reached.
//
// WHY: every unit test of the Hub's AI flows uses a fake model, so they stay green while a prompt edit or a model change makes translation,
// inspection routing, inspector-note rewording or item summaries worse. This sends fixed SYNTHETIC inputs (test/fixtures/ai-evals/*.json) through
// the real prompts and real models via POST /selftest/ai-eval and applies plain checks (scripts/ai-eval-checks.mjs). No AI judges AI.
// On a miss the case is run ONCE more; it fails only if both runs miss. Hard cap: 12 cases per run.
// Never prints the token. Usage: SELFTEST_TOKEN=... node scripts/selftest-ai.mjs [base-url]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { runChecks } from './ai-eval-checks.mjs';

export const MAX_CASES = 12;
const DEFAULT_BASE = 'https://maintenance-hub.brett-2f8.workers.dev';

export function loadCases(dir) {
  return fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(f => Object.assign({ file: f }, JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))));
}

// One call. -> { kind: 'ok'|'skipped'|'fatal'|'error', ... }. fatal = setup problem (stop the whole run); error = this call failed (the case is retried once).
async function callOnce(fetchFn, base, token, tc) {
  let resp, body = null;
  try {
    resp = await fetchFn(`${base}/selftest/ai-eval`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, flow: tc.flow, input: tc.input }) });
    try { body = await resp.json(); } catch (e) { body = null; }
  } catch (e) { return { kind: 'error', why: 'endpoint not reachable: ' + String((e && e.message) || e) }; }
  if (resp.status === 503) return { kind: 'fatal', why: 'SELFTEST_TOKEN is not configured on the Worker (503) - add the secret in the Cloudflare dashboard' };
  if (resp.status === 401) return { kind: 'fatal', why: 'SELFTEST_TOKEN does not match the Worker (401) - the GitHub secret and the Cloudflare secret differ' };
  if (resp.status === 404) return { kind: 'fatal', why: 'the Worker has no /selftest/ai-eval yet (404) - the deploy has not landed' };
  if (body && body.skipped && body.reason === 'ai_paused') return { kind: 'skipped' };
  if (resp.status !== 200 || !body || body.success !== true) return { kind: 'error', why: `HTTP ${resp.status}: ${JSON.stringify(body || {}).slice(0, 300)}` };
  return { kind: 'ok', output: String(body.output || ''), model: body.model, tokens_in: body.tokens_in, tokens_out: body.tokens_out };
}

// -> { passed, failed, skipped, setupError, lines[] }
export async function runAll({ base, token, cases, fetchFn, log }) {
  const lines = []; const say = s => { lines.push(s); if (log) log(s); };
  const res = { passed: 0, failed: 0, skipped: 0, setupError: '', lines };
  if (!token) { res.setupError = 'SELFTEST_TOKEN is not set (GitHub Secret SELFTEST_TOKEN)'; say(res.setupError); return res; }
  if (!cases.length) { res.setupError = 'no case files found'; say(res.setupError); return res; }
  if (cases.length > MAX_CASES) { res.setupError = `${cases.length} cases is over the cap of ${MAX_CASES} per run (spend limit)`; say(res.setupError); return res; }
  say(`Live AI regression check against ${base}  (${cases.length} case(s))\n`);
  for (const tc of cases) {
    let last = null;
    for (let attempt = 1; attempt <= 2; attempt++) {
      const r = await callOnce(fetchFn, base, token, tc);
      if (r.kind === 'fatal') { res.setupError = r.why; say(`  FAIL ${tc.id}: ${r.why}`); return res; }
      if (r.kind === 'skipped') { last = r; break; }
      if (r.kind === 'error') { last = { fails: [r.why], output: '' }; continue; }
      const fails = runChecks(tc, r.output);
      last = { fails, output: r.output, model: r.model };
      if (!fails.length) break;
    }
    if (last.kind === 'skipped') { res.skipped++; say(`  skip ${tc.id}: skipped, AI paused`); continue; }
    if (!last.fails.length) { res.passed++; say(`  ok   ${tc.id}  (${last.model || ''})`); continue; }
    res.failed++;
    say(`  FAIL ${tc.id}  [flow ${tc.flow}]  (missed twice)`);
    say(`       input:  ${JSON.stringify(tc.input).slice(0, 600)}`);
    say(`       output: ${JSON.stringify(last.output).slice(0, 800)}`);
    last.fails.forEach(f => say(`       check:  ${f}`));
  }
  const allSkipped = res.skipped === cases.length;
  say(allSkipped ? '\nskipped, AI paused: no model calls were made' : `\n${res.passed} passed, ${res.failed} failed, ${res.skipped} skipped`);
  return res;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const base = process.argv[2] || process.env.SELFTEST_BASE || DEFAULT_BASE;
  const dir = fileURLToPath(new URL('../test/fixtures/ai-evals/', import.meta.url));
  const r = await runAll({ base, token: process.env.SELFTEST_TOKEN || '', cases: loadCases(dir), fetchFn: fetch, log: console.log });
  process.exit(r.setupError || r.failed ? 1 : 0);
}
