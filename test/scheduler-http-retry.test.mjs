// Dec 16 2026 - ledger F-1796649496320-mu92: "ci_context_sync failed: could not press Run on context-sync.yml: could not reach
// https://api.github.com/...: Exception: Address unavailable". A one-off Google network miss that reopened a P1 five times since Dec 7.
// Runs the REAL http_ / runGithub_ from HubScheduler.gs with a fake UrlFetchApp:
//   - one "Address unavailable" then success -> the dispatch goes through, pressed exactly once (the first try never connected)
//   - two in a row -> the SAME failure text as before (plus "tried twice"), which is what the scheduler files in the failure ledger
//   - a timeout (the request may have arrived) is NOT retried, so a workflow is never started twice
// Run: node test/scheduler-http-retry.test.mjs
import fs from 'fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const gs = fs.readFileSync(root + 'apps-script/hub-scheduler/HubScheduler.gs', 'utf8');
let pass = 0, fail = 0; const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };

function fnSrc(name) {
  const i = gs.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let depth = 0, j = gs.indexOf('{', i);
  for (let k = j; k < gs.length; k++) { if (gs[k] === '{') depth++; else if (gs[k] === '}') { depth--; if (depth === 0) return gs.slice(i, k + 1); } }
  throw new Error('unclosed ' + name);
}
const src = ['http_', 'httpNoConnection_', 'ghHeaders_', 'runGithub_'].map(fnSrc).join('\n');

function world(script) {
  const calls = [], sleeps = [];
  const UrlFetchApp = { fetch(url, opts) {
    calls.push({ url, method: opts.method });
    const step = script[Math.min(calls.length - 1, script.length - 1)];
    if (step instanceof Error) throw step;
    return { getResponseCode: () => step, getContentText: () => step === 204 ? '' : '{"message":"x"}' };
  } };
  const Utilities = { sleep(ms) { sleeps.push(ms); } };
  const props_ = () => ({ getProperty: () => 'tok' });
  const ghTokenProp_ = () => 'GITHUB_TOKEN_RIDGECO';
  const f = new Function('UrlFetchApp', 'Utilities', 'props_', 'ghTokenProp_', src + '\nreturn { http_: http_, runGithub_: runGithub_ };');
  return { api: f(UrlFetchApp, Utilities, props_, ghTokenProp_), calls, sleeps };
}
const JOB = { name: 'ci_context_sync', run: 'github', repo: 'Ridge-Co/RidgeCo', workflow: 'context-sync.yml', ref: 'main' };
const ADDR = new Error('Exception: Address unavailable: https://api.github.com/repos/Ridge-Co/RidgeCo/actions/workflows/context-sync.yml/dispatches');

{ const w = world([ADDR, 204]); const r = w.api.runGithub_(JOB);
  t('one Address unavailable, then OK: the Run is pressed and the job is ok', r.ok === true && r.dispatched === true, r);
  t('... GitHub was asked twice (the first never connected), with a 3 s pause', w.calls.length === 2 && w.sleeps.join() === '3000', { calls: w.calls.length, sleeps: w.sleeps }); }
{ const w = world([ADDR, ADDR]); const r = w.api.runGithub_(JOB);
  t('two in a row: the job fails with the same words the ledger row uses', r.ok === false && /^ci_context_sync: could not press Run on context-sync\.yml: could not reach https:\/\/api\.github\.com\/repos\/Ridge-Co\/RidgeCo\/actions\/workflows\/context-sync\.yml\/dispatches: .*Address unavailable/.test(r.errors[0]), r);
  t('... says it tried twice, and stops at two', /tried twice/.test(r.errors[0]) && w.calls.length === 2, r); }
{ const w = world([new Error('Exception: Timeout: https://api.github.com/...'), 204]); const r = w.api.runGithub_(JOB);
  t('a timeout is NOT retried (it may have arrived; a workflow must never start twice)', r.ok === false && w.calls.length === 1 && w.sleeps.length === 0, r); }
{ const w = world([204]); const r = w.api.runGithub_(JOB);
  t('normal path unchanged: one call, no pause', r.ok === true && w.calls.length === 1 && w.sleeps.length === 0, r); }
{ const w = world([401]); const r = w.api.runGithub_(JOB);
  t('an HTTP refusal is not retried and keeps its plain-words reason', r.ok === false && w.calls.length === 1 && /token is wrong or expired/.test(r.errors[0]), r); }

console.log(`scheduler-http-retry: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
