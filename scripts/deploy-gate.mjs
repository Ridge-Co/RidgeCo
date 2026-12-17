// Deploy-time golden-set gate runner (queue #57, Dec 16 2026). Called by .github/workflows/deploy-gate.yml after worker.js reaches main.
// Step A waits until GET /version shows the pushed code is live; step B calls POST /selftest/deploy-gate until the whole self-test has run
// (one ~30 s slice per call, 10 s apart so the shared Sheets read quota is not hammered); step C writes a plain-English summary.
// Exit 0 = GREEN (or superseded by a newer run), exit 1 = RED, UNKNOWN, or anything that stopped it from finishing. It never reports green
// on a missing token, a failed call or an unseen deploy. It never prints the token.
// Env: SELFTEST_TOKEN (required), BASE_URL (blank = production), COMMIT_TIME (ISO time of the pushed commit; blank = hand run, no deploy wait),
//      COMMIT_SHA, RUN_ID, RUN_URL, SUMMARY_FILE (markdown written here for the issue step), GITHUB_STEP_SUMMARY (set by GitHub).
// Test the pure helpers with: node test/deploy-gate.test.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

export const PROD_URL = 'https://maintenance-hub.brett-2f8.workers.dev';
export const DEPLOY_WAIT_POLL_MS = 15 * 1000;
export const DEPLOY_WAIT_MAX_MS = 8 * 60 * 1000;
export const SLICE_GAP_MS = 10 * 1000;
export const MAX_CALLS = 20;

// PURE. Is the pushed code live? True once /version is stamped and its deployed_at is later than the commit time.
export function deploySeen(version, commitTimeIso) {
  if (!commitTimeIso) return true;   // hand run: test whatever is live now
  const v = version || {};
  if (!v.stamped || !v.deployed_at) return false;
  const dep = Date.parse(v.deployed_at), com = Date.parse(commitTimeIso);
  if (Number.isNaN(dep) || Number.isNaN(com)) return false;
  return dep > com;
}

// PURE. The plain-English result. Returns { verdict, ok, text, markdown }. `result` is the Worker's final JSON, or { error } / { notSeen } / { superseded }.
export function summarize(result) {
  const r = result || {};
  const bullets = (r.failures || []).map(f => `- ${f.name}: ${f.reason || '(no reason given)'}`);
  if (r.superseded) {
    const text = `A newer push replaced this run (run ${r.newer_run_key || '?'} took over); no verdict recorded for this one.`;
    return { verdict: 'SUPERSEDED', ok: true, text, markdown: text };
  }
  if (r.notSeen) {
    const text = `Production self-test after deploy: UNKNOWN - the new version was not seen live after ${Math.round(DEPLOY_WAIT_MAX_MS / 60000)} minutes. The Cloudflare build may have failed; check Workers Builds.`;
    return { verdict: 'UNKNOWN', ok: false, text, markdown: text };
  }
  if (r.error) {
    const text = `Production self-test after deploy: could not finish - ${r.error}`;
    return { verdict: 'UNKNOWN', ok: false, text, markdown: text };
  }
  const v = r.verdict || 'UNKNOWN';
  const ver = r.version || 'unknown version';
  const errs = r.errors || [];
  let head;
  if (v === 'GREEN') head = `Production self-test after deploy ${ver}: ${r.passed} of ${r.total} passed.`;
  else if (v === 'RED') head = `Production self-test after deploy ${ver}: ${r.passed} of ${r.total} passed. FAILED: ${(r.failures || []).map(f => f.name).join(', ')}.`;
  else head = `Production self-test after deploy ${ver}: UNKNOWN - Google Sheets was too busy to finish the checks; re-run from the Actions tab. ${r.passed} of ${r.total} passed.`;
  if (errs.length) { head += ` BUT ${errs.length} step(s) did not save, so this is not counted as green.`; bullets.push(...errs.map(e => `- ${e.step}: ${e.error}`)); }
  return { verdict: v, ok: v === 'GREEN' && errs.length === 0, text: head, markdown: [head, '', ...bullets].join('\n').trim() };
}

const sleep = (ms) => new Promise(r => setTimeout(r, ms));
async function getJson(url) { const r = await fetch(url); let j = null; try { j = await r.json(); } catch (e) { /* handled by caller */ } return { status: r.status, json: j }; }

export async function main(env) {
  const base = (env.BASE_URL || PROD_URL).replace(/\/+$/, '');
  const token = env.SELFTEST_TOKEN || '';
  const out = (s) => {
    console.log(s.text);
    if (env.SUMMARY_FILE) fs.writeFileSync(env.SUMMARY_FILE, s.markdown + '\n');
    if (env.GITHUB_STEP_SUMMARY) fs.appendFileSync(env.GITHUB_STEP_SUMMARY, s.markdown + '\n');
    return s.ok ? 0 : 1;
  };
  if (!token) return out(summarize({ error: 'the SELFTEST_TOKEN secret is not set in GitHub (repo Settings > Secrets and variables > Actions). This is a RED run, never a green one.' }));
  // Step A: wait for the deploy.
  const waited0 = Date.now();
  for (;;) {
    let seen = false;
    try { const v = await getJson(base + '/version'); seen = deploySeen(v.json, env.COMMIT_TIME); } catch (e) { /* network blip: keep polling */ }
    if (seen) break;
    if (Date.now() - waited0 >= DEPLOY_WAIT_MAX_MS) return out(summarize({ notSeen: true }));
    await sleep(DEPLOY_WAIT_POLL_MS);
  }
  // Step B: slices.
  const runKey = String(env.RUN_ID || Date.now());
  const url = `${base}/selftest/deploy-gate?token=${encodeURIComponent(token)}`;
  let last = null;
  for (let i = 0; i < MAX_CALLS; i++) {
    let resp;
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ run_key: runKey, commit: env.COMMIT_SHA || '', run_url: env.RUN_URL || '' }) });
      let j = null; try { j = await r.json(); } catch (e) { j = null; }
      resp = { status: r.status, json: j };
    } catch (e) { resp = { status: 0, json: null, err: String((e && e.message) || e).split(token).join('***') }; }
    const j = resp.json || {};
    if (resp.status === 503) return out(summarize({ error: 'the Worker has no SELFTEST_TOKEN configured (503). Set that Cloudflare secret.' }));
    if (resp.status === 401) return out(summarize({ error: 'the Worker refused the token (401): the GitHub and Cloudflare SELFTEST_TOKEN values differ.' }));
    if (j.superseded) return out(summarize(j));
    if (j.partial) { last = j; await sleep(SLICE_GAP_MS); continue; }
    if (j.verdict && !j.skipped) return out(summarize(j));   // finished (a 500 here means a save step failed; summarize() lists it and is never green)
    if (j.skipped) return out(summarize({ error: `this run key had already finished (verdict ${j.verdict || 'unknown'}); see the Deploy_Gate_Log tab` }));
    last = { error: `the Worker answered ${resp.status || 'nothing'}: ${String(j.error || resp.err || 'no detail').slice(0, 200)}` };   // transient 5xx or network error: try the next slice
    await sleep(SLICE_GAP_MS);
  }
  return out(summarize({ error: (last && (last.error || last.progress)) ? `the self-test did not finish within ${MAX_CALLS} calls (last: ${last.error || last.progress})` : `the self-test did not finish within ${MAX_CALLS} calls` }));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main(process.env).then(code => process.exit(code), e => { console.error('deploy gate crashed: ' + String((e && e.message) || e).split(process.env.SELFTEST_TOKEN || '\u0000').join('***')); process.exit(1); });
}
