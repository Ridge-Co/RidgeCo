// Deploy-time golden-set gate (queue #57, Dec 16 2026). Pins: token check, slicing under its OWN progress key, exactly one Deploy_Gate_Log + telemetry row,
// no Selftest_Results row and no digest, newer-run / changed-version handling, verdict mapping (GREEN / RED / UNKNOWN), a progress write that fails is surfaced,
// source tripwires (PUBLIC_PATHS, workflow shape) and the runner script's pure helpers.
// Run: node test/deploy-gate.test.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { deploySeen, summarize } from '../scripts/deploy-gate.mjs';
const root = fileURLToPath(new URL('..', import.meta.url));
const src = fs.readFileSync(root + 'worker.js', 'utf8');
const wf = fs.readFileSync(root + '.github/workflows/deploy-gate.yml', 'utf8');
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
function grab(name, isAsync) {
  const i = src.indexOf((isAsync ? 'async function ' : 'function ') + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
const constLine = (n) => { const i = src.indexOf('const ' + n + ' = '); return src.slice(i, src.indexOf('\n', i)); };
const make = new Function('stubs',
  'const { json, buildVersion, selftestRunOneEndpointCheck, selftestRunGoldenChecks, selftestDeliverDigest, selftestRecordResult, logTelemetry, deployGateRecordStub, SELFTEST_ENDPOINT_CHECKS } = stubs;\n' +
  'const deployGateRecord = deployGateRecordStub;\n' +
  'const SELFTEST_SLICE_MS = 30 * 1000, SELFTEST_GOLDEN_MARGIN_MS = 12 * 1000, SELFTEST_PROGRESS_KEY = "selftest_progress", SELFTEST_SLICE_CALLS = 20; const __cronEnv = (e) => { const c = Object.create(e); c.__CRON__ = true; return c; };\n' +
  ['DEPLOY_GATE_PROGRESS_KEY', 'DEPLOY_GATE_TAB', 'DEPLOY_GATE_COLS', 'DEPLOY_GATE_RETRY_WAIT_MS', 'DEPLOY_GATE_REASON_MAX'].map(constLine).join('\n') + '\n' +
  grab('schedErrText') + '\n' + grab('selftestAggregateResults') + '\n' + grab('selftestComposeDigest') + '\n' + grab('selftestTelemetryNotes') + '\n' +
  grab('selftestFinish', true) + '\n' + grab('selftestRunSlice', true) + '\n' + grab('deployGateIsTransient') + '\n' + grab('deployGateVerdict') + '\n' +
  grab('deployGateShortFailures') + '\n' + grab('selfTestDeployGate', true) + '\n' +
  'return { selfTestDeployGate, deployGateVerdict, deployGateIsTransient, selftestRunSlice };');

const CHECKS = Array.from({ length: 5 }, (_, i) => ({ name: 'c' + i, path: '/c' + i }));
function rig(over) {
  over = over || {};
  const log = { delivered: 0, recorded: 0, telemetry: [], gateRows: [], writes: [], keysWritten: [], oneCalls: {} };
  let ver = Object.assign({ version: '2026-10-30.01+1.aaaa', version_id: 'vid-1', deployed_at: '2026-12-16T10:00:00Z' }, over.ver || {});
  const stubs = {
    json: (b, s) => ({ body: b, status: s || 200 }),
    buildVersion: () => ver,
    SELFTEST_ENDPOINT_CHECKS: CHECKS,
    selftestDeliverDigest: async () => { log.delivered++; return { delivered: true }; },
    selftestRecordResult: async () => { log.recorded++; return true; },
    logTelemetry: async (_e, row) => { log.telemetry.push(row); },
    selftestRunOneEndpointCheck: async (_e, c) => { log.oneCalls[c.name] = (log.oneCalls[c.name] || 0) + 1; return over.one ? over.one(c, log.oneCalls[c.name]) : { name: c.name, path: c.path, status: 200, ok: true, reason: 'fine' }; },
    selftestRunGoldenChecks: async () => over.golden ? over.golden() : [{ name: 'g1', ok: true, reason: 'fine' }],
    deployGateRecordStub: async (_e, rec) => { if (over.recordThrows) throw new Error('tab missing'); log.gateRows.push(rec); },
  };
  const S = make(stubs);
  let stored = over.initial ? JSON.stringify(over.initial) : null, clock = 0;
  const hooks = (extra) => Object.assign({
    read: async () => stored ? JSON.parse(stored) : null,
    write: async (p) => { if (over.writeThrows && over.writeThrows(p)) throw new Error('progress write failed'); stored = JSON.stringify(p); log.writes.push(p); },
    sleep: async () => {},
    slice: { checks: CHECKS, now: () => clock, runOne: undefined },
  }, extra || {});
  const env = over.env || { SELFTEST_TOKEN: 'sekrit' };
  const call = async (body, token, extra) => {
    clock = 0;
    const h = hooks(extra);
    if (over.perCheckMs) { h.slice = Object.assign({}, h.slice, { runOne: async (c) => { clock += over.perCheckMs; return { name: c.name, path: c.path, status: 200, ok: true, reason: 'r' }; }, golden: async () => { clock += 1000; return [{ name: 'g1', ok: true, reason: 'fine' }]; } }); }
    if (h.slice.runOne === undefined) delete h.slice.runOne;
    return await S.selfTestDeployGate(env, new URL('https://x/selftest/deploy-gate?token=' + (token === undefined ? 'sekrit' : token)), body, h);
  };
  return { S, log, call, stored: () => stored && JSON.parse(stored), setVer: (v) => { ver = Object.assign({}, ver, v); } };
}

// 1. token check
{
  const r0 = rig({ env: {} });
  t('unset SELFTEST_TOKEN -> 503', (await r0.call({ run_key: '1' })).status === 503);
  const r = rig();
  t('wrong token -> 401', (await r.call({ run_key: '1' }, 'nope')).status === 401);
  t('empty token -> 401', (await r.call({ run_key: '1' }, '')).status === 401);
  t('wrong token ran nothing', r.log.telemetry.length === 0 && r.log.writes.length === 0);
  t('right token proceeds', (await r.call({ run_key: '1' })).status === 200);
  t('missing run_key -> 400', (await rig().call({})).status === 400);
  t('odd run_key -> 400', (await rig().call({ run_key: '../x' })).status === 400);
  const fn = grab('selfTestDeployGate', true);
  t('constant-time compare in source', /diff \|= got\.charCodeAt\(i\) \^ want\.charCodeAt\(i\)/.test(fn) && !/got\s*===?\s*want/.test(fn));
}

// 2 + 3. slicing under its own key; exactly one row each; no Selftest_Results row, no digest
{
  const r = rig({ perCheckMs: 10000 });
  const a = await r.call({ run_key: '100', commit: 'abc', run_url: 'u' }), a2 = await r.call({ run_key: '100', commit: 'abc' }), b = await r.call({ run_key: '100', commit: 'abc' });
  t('call 1 partial (3 of 5)', a.body.partial === true && /^3\/5/.test(a.body.progress), a.body);
  t('call 2 partial (endpoint checks done, golden deferred)', a2.body.partial === true && /golden/.test(a2.body.progress), a2.body);
  t('call 3 finishes the endpoint checks + golden + completes', b.body.ok === true && b.body.verdict === 'GREEN' && b.body.total === 6 && b.body.passed === 6, b.body);
  t('progress is stored under the gate run key (date field = run_key)', r.stored().date === '100' && r.stored().complete === true && r.stored().version_id === 'vid-1');
  t('exactly one Deploy_Gate_Log row', r.log.gateRows.length === 1 && r.log.gateRows[0].verdict === 'GREEN' && r.log.gateRows[0].commit === 'abc');
  t('exactly one telemetry row, Job_Type deploy_gate, Success TRUE', r.log.telemetry.length === 1 && r.log.telemetry[0].Job_Type === 'deploy_gate' && r.log.telemetry[0].Success === 'TRUE' && /deploy 2026/.test(r.log.telemetry[0].Notes), r.log.telemetry);
  t('NO Selftest_Results row, NO digest', r.log.recorded === 0 && r.log.delivered === 0);
  const c = await r.call({ run_key: '100' });
  t('a repeat call after completion writes nothing more', c.body.skipped === true && c.body.verdict === 'GREEN' && r.log.gateRows.length === 1 && r.log.telemetry.length === 1);
  const fn = grab('selfTestDeployGate', true);
  t('source: gate never touches selftest_progress / Selftest_Results / digest', !/SELFTEST_PROGRESS_KEY|selftest_progress|selftestRecordResult|selftestDeliverDigest/.test(fn) && /DEPLOY_GATE_PROGRESS_KEY/.test(fn));
  t('constant: deploy_gate_progress', /DEPLOY_GATE_PROGRESS_KEY = 'deploy_gate_progress'/.test(src) && /DEPLOY_GATE_TAB = 'Deploy_Gate_Log'/.test(src));
}

// 4. newer run / changed version
{
  const r = rig({ perCheckMs: 10000 });
  await r.call({ run_key: '200' });
  const old = await r.call({ run_key: '150' });
  t('an OLDER run key is superseded and does not touch progress', old.body.superseded === true && r.stored().date === '200' && r.log.gateRows.length === 0, old.body);
  const fresh = await r.call({ run_key: '300' });
  t('a NEWER run key starts fresh', fresh.body.partial === true && /^3\/5/.test(fresh.body.progress) && r.stored().date === '300');
  r.setVer({ version_id: 'vid-2' });
  const again = await r.call({ run_key: '300' });
  t('the deployed version changed mid-run: starts fresh on the new version', again.body.partial === true && /^3\/5/.test(again.body.progress) && r.stored().version_id === 'vid-2');
}

// 5. verdict mapping
{
  const S = make({ json: () => 0, buildVersion: () => ({}), SELFTEST_ENDPOINT_CHECKS: CHECKS });
  t('0 failed -> GREEN', S.deployGateVerdict({ failures: [] }) === 'GREEN');
  t('a real failure -> RED', S.deployGateVerdict({ failures: [{ name: 'a', reason: 'two work orders share ID 1192' }] }) === 'RED');
  t('only quota / 429 / timeout -> UNKNOWN', S.deployGateVerdict({ failures: [{ name: 'a', reason: 'threw: Sheets quota exceeded' }, { name: 'b', reason: 'HTTP 429' }, { name: 'c', reason: 'error: request timed out' }] }) === 'UNKNOWN');
  t('one real failure among transient ones -> RED', S.deployGateVerdict({ failures: [{ name: 'a', reason: '429' }, { name: 'b', reason: 'bad shape' }] }) === 'RED');
  // end to end: a real failure
  const red = rig({ one: (c) => ({ name: c.name, path: c.path, status: 500, ok: c.name !== 'c2', reason: c.name === 'c2' ? 'status 500' : 'fine' }) });
  const x = await red.call({ run_key: '1' }, undefined, { slice: { checks: CHECKS, now: () => 0 } });
  t('RED end to end: Success FALSE, row verdict RED, names the check', x.body.verdict === 'RED' && red.log.telemetry[0].Success === 'FALSE' && /RED/.test(red.log.telemetry[0].Notes) && /c2/.test(red.log.telemetry[0].Notes) && red.log.gateRows[0].verdict === 'RED', { b: x.body, tel: red.log.telemetry });
  // transient: retried once, still failing -> UNKNOWN, never Success TRUE
  const unk = rig({ one: (c) => ({ name: c.name, path: c.path, status: 429, ok: c.name !== 'c1', reason: c.name === 'c1' ? 'HTTP 429 quota' : 'fine' }) });
  const y = await unk.call({ run_key: '1' }, undefined, { slice: { checks: CHECKS, now: () => 0 } });
  t('UNKNOWN end to end after exactly one retry of just that check', y.body.verdict === 'UNKNOWN' && unk.log.oneCalls.c1 === 2 && unk.log.oneCalls.c0 === 1, { b: y.body, calls: unk.log.oneCalls });
  t('UNKNOWN never logs Success TRUE', unk.log.telemetry[0].Success === 'FALSE' && unk.log.gateRows[0].verdict === 'UNKNOWN');
  // transient that clears on the retry -> GREEN
  const heal = rig({ one: (c, n) => (c.name === 'c1' && n === 1) ? { name: c.name, ok: false, reason: 'quota' } : { name: c.name, ok: true, reason: 'fine' } });
  const z = await heal.call({ run_key: '1' }, undefined, { slice: { checks: CHECKS, now: () => 0 } });
  t('a transient failure that clears on the retry is GREEN', z.body.verdict === 'GREEN', z.body);
}

// 6. failures surface, never a silent pass
{
  const r = rig({ perCheckMs: 10000, writeThrows: () => true });
  let threw = null; try { await r.call({ run_key: '1' }); } catch (e) { threw = e; }
  t('a progress write that does not land throws (router answers 500)', !!threw && /progress write failed/.test(threw.message) && r.log.gateRows.length === 0);
  const rr = rig({ recordThrows: true });
  const x = await rr.call({ run_key: '1' }, undefined, { slice: { checks: CHECKS, now: () => 0 } });
  t('a Deploy_Gate_Log write that fails -> 500 with the step named, not ok', x.status === 500 && x.body.ok === false && x.body.errors.some(e => e.step === 'deploy_gate_record'), x);
  const lg = rig({ initial: { date: '9', endpoint: [], golden: null, complete: false } });
  const readFail = await lg.call({ run_key: '9' }, undefined, { read: async () => { throw new Error('Config read blocked'); } }).catch(e => e);
  t('a progress READ failure throws', readFail instanceof Error);
  t('no data rows in the response (names + short reasons only)', !('endpoint_results' in (await rig().call({ run_key: '1' }, undefined, { slice: { checks: CHECKS, now: () => 0 } })).body));
}

// 7. source tripwires
{
  const pub = src.slice(src.indexOf('const PUBLIC_PATHS = ['), src.indexOf('];', src.indexOf('const PUBLIC_PATHS = [')));
  t("'/selftest/deploy-gate' is in PUBLIC_PATHS exactly once", (pub.match(/'\/selftest\/deploy-gate'/g) || []).length === 1);
  t('the POST route is wired to selfTestDeployGate', /path === '\/selftest\/deploy-gate'\)\s+return await selfTestDeployGate\(env, url, body\)/.test(src));
  t('the failure ledger gives deploy_gate a fixed P1', /\[\/\^deploy_gate\/, 'P1'\]/.test(src));
  t('workflow: push on main with the paths filter', /push:\s*\n\s*branches: \[main\]\s*\n\s*paths:\s*\n\s*- 'worker\.js'\s*\n\s*- 'wrangler\.toml'/.test(wf));
  t('workflow: workflow_dispatch with base_url', /workflow_dispatch:/.test(wf) && /base_url:/.test(wf));
  t('workflow: no schedule / cron', !/^\s*schedule:/m.test(wf) && !/^\s*-?\s*cron:/m.test(wf));
  t('workflow: permissions are contents read + issues write only', /permissions:\s*\n\s*contents: read\s*\n\s*issues: write\s*\n/.test(wf) && !/contents: write/.test(wf));
  t('workflow: concurrency cancels the older gate, 20 minute timeout', /group: deploy-gate\s*\n\s*cancel-in-progress: true/.test(wf) && /timeout-minutes: 20/.test(wf));
  t('workflow: never pushes, reverts or deploys', !/git push|git revert|wrangler deploy|git commit/.test(wf));
  const script = fs.readFileSync(root + 'scripts/deploy-gate.mjs', 'utf8');
  t('script: token only ever sent in the URL, never logged raw', !/console\.(log|error)\([^)]*SELFTEST_TOKEN\)/.test(script) && /split\(token\)\.join/.test(script));
}

// 8. runner helpers
{
  t('deploySeen: hand run (no commit time) -> true', deploySeen({}, '') === true);
  t('deploySeen: deployed before the commit -> false', deploySeen({ stamped: true, deployed_at: '2026-12-16T09:00:00Z' }, '2026-12-16T10:00:00Z') === false);
  t('deploySeen: deployed after the commit -> true', deploySeen({ stamped: true, deployed_at: '2026-12-16T10:03:00Z' }, '2026-12-16T10:00:00Z') === true);
  t('deploySeen: unstamped / no body -> false', deploySeen({ stamped: false }, '2026-12-16T10:00:00Z') === false && deploySeen(null, '2026-12-16T10:00:00Z') === false);
  const g = summarize({ verdict: 'GREEN', version: 'v1', passed: 39, total: 39, failures: [], errors: [] });
  t('summary GREEN: "N of N passed", ok', g.ok && /39 of 39 passed/.test(g.text));
  const rd = summarize({ verdict: 'RED', version: 'v1', passed: 38, total: 39, failures: [{ name: 'wo_duplicate_id_guard', reason: 'two work orders share ID 1192' }], errors: [] });
  t('summary RED names the check and reason, not ok', !rd.ok && /38 of 39 passed\. FAILED: wo_duplicate_id_guard/.test(rd.text) && /two work orders share ID 1192/.test(rd.markdown));
  t('summary UNKNOWN is not ok and says why', !summarize({ verdict: 'UNKNOWN', version: 'v', passed: 30, total: 39, failures: [] }).ok && /Google Sheets was too busy/.test(summarize({ verdict: 'UNKNOWN', passed: 1, total: 2 }).text));
  t('summary GREEN with a failed save step is NOT ok', !summarize({ verdict: 'GREEN', version: 'v', passed: 1, total: 1, failures: [], errors: [{ step: 'deploy_gate_record', error: 'x' }] }).ok);
  t('summary: deploy not seen -> not ok, says so', !summarize({ notSeen: true }).ok && /not seen live after 8 minutes/.test(summarize({ notSeen: true }).text));
  t('summary: error -> not ok', !summarize({ error: 'the Worker refused the token (401)' }).ok);
  t('summary: superseded is neutral (ok)', summarize({ superseded: true, newer_run_key: '5' }).ok === true);
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
