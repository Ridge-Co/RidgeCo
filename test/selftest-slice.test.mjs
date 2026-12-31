// Daily self-test, run in slices (Oct 14 2026). The old one-shot run was cut off by the scheduler on EVERY tick, never wrote its
// result, and starved the jobs queued behind it. These tests pin: it resumes across ticks, finishes exactly once, defers the
// golden checks when there is no time, and NOTHING fails silently (progress/record/deliver/telemetry failures are surfaced).
// Run: node test/selftest-slice.test.mjs   (SRC=path/to/worker.js to test another copy)
import fs from 'fs';
const src = fs.readFileSync(process.env.SRC || new URL('../worker.js', import.meta.url), 'utf8');
function grab(name, isAsync) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return (isAsync ? 'async ' : '') + src.slice(i, j + 1);
}
const make = new Function('stubs',
  'const { selftestDeliverDigest, selftestRecordResult, logTelemetry, SELFTEST_ENDPOINT_CHECKS } = stubs;\n' +
  'const SELFTEST_SLICE_MS = 30 * 1000, SELFTEST_GOLDEN_MARGIN_MS = 12 * 1000;\n' + /const SELFTEST_SLICE_CALLS = \d+;/.exec(src)[0] + '\n' +
  grab('schedErrText') + '\n' + grab('selftestAggregateResults') + '\n' + grab('selftestComposeDigest') + '\n' +
  grab('selftestTelemetryNotes') + '\n' + grab('selftestFinish', true) + '\n' + grab('selftestRunSlice', true) + '\n' +
  'return { selftestRunSlice, selftestFinish, selftestTelemetryNotes };');

let pass = 0, fail = 0;
const t = (n, c) => { if (c) pass++; else { fail++; console.log('FAIL:', n); } };

const CHECKS = Array.from({ length: 10 }, (_, i) => ({ name: 'c' + i, path: '/c' + i }));
function rig(over) {
  over = over || {};
  const log = { delivered: 0, recorded: 0, telemetry: [], writes: [] };
  const stubs = {
    SELFTEST_ENDPOINT_CHECKS: CHECKS,
    selftestDeliverDigest: async () => { log.delivered++; if (over.deliverThrows) throw new Error('gmail down'); return { delivered: true }; },
    selftestRecordResult: async () => { log.recorded++; if (over.recordThrows) throw new Error('no Selftest_Results tab'); return true; },
    logTelemetry: async (_e, row) => { log.telemetry.push(row); if (over.telemetryThrows) throw new Error('telemetry down'); },
  };
  const S = make(stubs);
  let stored = over.initial || null, clock = 0;
  const progress = {
    read: async () => stored ? JSON.parse(stored) : null,
    write: async (p) => { if (over.writeThrows && over.writeThrows(p)) throw new Error('progress write failed'); stored = JSON.stringify(p); log.writes.push(p); },
  };
  const opts = (extra) => Object.assign({
    checks: CHECKS, progress, now: () => clock,
    runOne: async (c) => { clock += over.perCheckMs || 10000; return { name: c.name, path: c.path, status: 200, ok: over.failName !== c.name, reason: 'r', latency_ms: over.perCheckMs || 10000 }; },
    golden: async () => { clock += 3000; return [{ name: 'g1', ok: true, reason: 'fine' }]; },
  }, extra || {});
  return { S, log, opts, tick: (extra) => { clock = 0; return S.selftestRunSlice({}, '2026-10-14', opts(extra)); }, stored: () => stored && JSON.parse(stored) };
}

// 10 checks at 10 s each, 30 s slice -> 3 per tick: ticks 1-3 partial (3,6,9), tick 4 does the last + golden + finishes
{
  const r = rig();
  const a = await r.tick(), b = await r.tick(), c = await r.tick();
  t('tick1 partial 3/10', a.partial === true && /^3\/10/.test(a.progress) && r.log.recorded === 0);
  t('tick2 partial 6/10', b.partial === true && /^6\/10/.test(b.progress));
  t('tick3 partial 9/10', c.partial === true && /^9\/10/.test(c.progress));
  t('progress persisted', r.stored().endpoint.length === 9 && r.stored().complete === false);
  const d = await r.tick();
  t('tick4 finishes', d.ok === true && d.total === 11 && d.passed === 11 && d.failed === 0 && d.errors.length === 0 && d.logged === true);
  t('digest + history + telemetry exactly once', r.log.delivered === 1 && r.log.recorded === 1 && r.log.telemetry.length === 1 && r.log.telemetry[0].Success === 'TRUE');
  t('marked complete', r.stored().complete === true && r.stored().summary.total === 11);
  const e = await r.tick();
  t('tick5 skipped, nothing re-sent', e.skipped === true && r.log.delivered === 1 && r.log.recorded === 1);
}

// a new ET day restarts from zero
{
  const r = rig({ initial: JSON.stringify({ date: '2026-10-13', endpoint: CHECKS.map(c => ({ name: c.name, ok: true })), golden: [], complete: true }) });
  const a = await r.tick();
  t('stale-day progress ignored, restarts', a.partial === true && /^3\/10/.test(a.progress));
}

// golden checks deferred when too little of the slice is left (all endpoint checks done at 28 s of 30 s)
{
  const r = rig({ perCheckMs: 10000, initial: JSON.stringify({ date: '2026-10-14', endpoint: CHECKS.slice(0, 7).map(c => ({ name: c.name, ok: true, reason: 'r' })), golden: null, complete: false }) });
  const a = await r.tick({ sliceMs: 30000 });   // 3 checks -> 30 s used, 0 left
  t('golden deferred', a.partial === true && /golden checks run on the next tick/.test(a.progress) && r.log.recorded === 0);
  t('endpoint results saved before deferral', r.stored().endpoint.length === 10 && r.stored().golden === null);
  const b = await r.tick();
  t('next tick runs golden and finishes', b.ok === true && b.total === 11 && r.log.recorded === 1);
}

// failures in the checks are counted, not hidden
{
  const r = rig({ failName: 'c4' });
  let res; for (let i = 0; i < 4; i++) res = await r.tick();
  t('a failing check is reported', res.failed === 1 && res.failures.length === 1 && r.log.telemetry[0].Success === 'FALSE');
}

// NOTHING FAILS SILENTLY
{
  const r = rig({ writeThrows: () => true });
  let threw = null; try { await r.tick(); } catch (e) { threw = e; }
  t('partial-progress write failure THROWS (job shows failed)', threw && /progress write failed/.test(threw.message));
}
{
  const r = rig({ writeThrows: (p) => p.complete === true });
  let res; for (let i = 0; i < 4; i++) res = await r.tick();
  t('cannot mark done -> surfaced in errors', res.ok === true && res.errors.some(e => e.step === 'selftest_progress' && /may run again/.test(e.error)));
}
{
  const r = rig({ recordThrows: true });
  let res; for (let i = 0; i < 4; i++) res = await r.tick();
  t('history row failure surfaced', res.logged === false && res.errors.some(e => e.step === 'selftest_record' && /did not save/.test(e.error)));
}
{
  const r = rig({ deliverThrows: true });
  let res; for (let i = 0; i < 4; i++) res = await r.tick();
  t('digest delivery failure surfaced', res.errors.some(e => e.step === 'selftest_deliver') && res.delivery && res.delivery.delivered === false);
}
{
  const r = rig({ telemetryThrows: true });
  let res; for (let i = 0; i < 4; i++) res = await r.tick();
  t('telemetry failure surfaced', res.errors.some(e => e.step === 'selftest_telemetry'));
}

// source guards: no swallowing catches in the slice code
{
  const body = grab('selftestRunSlice', true) + grab('selftestFinish', true) + grab('selftestWriteProgress', true) + grab('selftestReadProgress', true);
  t('no empty/ignored catch in slice code', !/catch\s*(\([^)]*\))?\s*\{\s*\}/.test(body) && !/\.catch\(\s*\(\s*\)\s*=>\s*(\{\s*\})?\s*\)/.test(body));
}

// Oct 21 2026: the telemetry row (which the failure ledger mirrors) must NAME the failing checks, not just "37/39 passed"
{
  const r = rig({ failName: 'c4' });
  let d; for (let k = 0; k < 4; k++) d = await r.tick();
  const tel = r.log.telemetry[0] || {};
  t('a failing run is logged as a failure naming the failing check', d.failed === 1 && tel.Success === 'FALSE' && /passed, trigger=.*; failing: c4/.test(tel.Notes));
  const ok = rig(); let d2; for (let k = 0; k < 4; k++) d2 = await ok.tick();
  t('a clean run has no failing list', !/failing/.test(ok.log.telemetry[0].Notes));
}
// Nov 22 2026 (queue #271): the telemetry Notes explain the ~20 s (slices, last slice, summed checks, slowest three)
{
  const r = rig(); let d; for (let k = 0; k < 4; k++) d = await r.tick();
  const n = r.log.telemetry[0].Notes;
  t('Notes name the slice count', /; 4 slices;/.test(n));
  t('Notes name the last slice and the summed check time', /last slice \d+\.\ds; checks total 100\.0s/.test(n));
  t('Notes name the slowest three, sorted', /slowest: c\d 10\.0s, c\d 10\.0s, c\d 10\.0s;/.test(n));
  t('Notes say the pacing is by design', /paced 2\.5s between Sheets reads \(by design\)/.test(n));
  t('Notes within 300 characters', n.length <= 300);
  t('Latency_ms still means the last slice (numeric, not whole-run)', typeof r.log.telemetry[0].Latency_ms === 'number');
  t('slices counted across resumed ticks', r.stored().slices === 4);
}
{
  const r = rig({ initial: JSON.stringify({ date: '2026-10-14', started: 'x', endpoint: [], golden: null, complete: false }) });
  let d; for (let k = 0; k < 4; k++) d = await r.tick();
  t('a progress row from the previous version (no slices field) resumes without error', d.ok === true && r.stored().slices === 4);
}
{
  // pure: long failing list keeps "failing:" first; extras dropped first; manual run (no slices) keeps the old short form
  const failures = Array.from({ length: 20 }, (_, i) => ({ name: 'check_number_' + i }));
  const agg = { passed: 19, total: 39, failed: 20, failures };
  const res = [{ name: 'a', latency_ms: 3100 }, { name: 'b', latency_ms: 2900 }, { name: 'c', latency_ms: 2700 }, { name: 'd', latency_ms: 10 }];
  const S = make({ SELFTEST_ENDPOINT_CHECKS: CHECKS });
  const long = S.selftestTelemetryNotes(agg, res, { trigger: 'cron', slices: 3, lastSliceMs: 20400 });
  t('long failing list: capped at 300, failing first', long.length <= 300 && /^19\/39 passed, trigger=cron; failing: check_number_0/.test(long));
  const short = S.selftestTelemetryNotes({ passed: 39, total: 39, failed: 0, failures: [] }, res, { trigger: 'cron', slices: 3, lastSliceMs: 20400 });
  t('exact format', short === '39/39 passed, trigger=cron; 3 slices; last slice 20.4s; checks total 8.7s; slowest: a 3.1s, b 2.9s, c 2.7s; paced 2.5s between Sheets reads (by design)');
  const manual = S.selftestTelemetryNotes({ passed: 39, total: 39, failed: 0, failures: [] }, res, { trigger: 'manual' });
  t('manual run (no slices) writes the old short form', manual === '39/39 passed, trigger=manual');
}
{
  // queue #57: with opts.finish absent the daily path is unchanged (digest + Selftest_Results + Job_Type selftest); with opts.finish the gate path skips both
  const r = rig(); let d; for (let k = 0; k < 4; k++) d = await r.tick();
  t('daily path unchanged: digest + history row + Job_Type selftest, no verdict', r.log.delivered === 1 && r.log.recorded === 1 && r.log.telemetry[0].Job_Type === 'selftest' && r.log.telemetry[0].Skill_Or_Endpoint === 'selftestRun' && d.verdict === undefined);
  const g = rig(); let e; for (let k = 0; k < 4; k++) e = await g.tick({ finish: { deliver: false, trigger: 'deploy', record: false } });
  t('opts.finish deploy: no digest, no history row, Job_Type deploy_gate', g.log.delivered === 0 && g.log.recorded === 0 && g.log.telemetry.length === 1 && g.log.telemetry[0].Job_Type === 'deploy_gate' && e.ok === true);
}
// Dec 29 2026: Cloudflare allows 50 outside requests per call. Fast reads made one slice run every check, pass 50, and turn every deploy RED.
for (const perCheck of [1, 2, 7]) {
  let calls = 0; const used = [];
  const checks = Array.from({ length: 36 }, (_, i) => ({ name: 'c' + i, path: '/c' + i })), r = rig();
  const extra = { checks, now: () => 0, calls: () => calls, runOne: async (c) => { calls += perCheck; return { name: c.name, path: c.path, status: 200, ok: true, reason: 'r', latency_ms: 1 }; }, golden: async () => { calls += 9; return [{ name: 'g1', ok: true, reason: 'fine' }]; } };
  let res, n = 0;
  do { const was = calls; res = await r.tick(extra); used.push(calls - was); n++; } while (res.partial && n < 40);
  t(`${perCheck} call(s) per check: finishes with every check run once`, res.total === 37 && res.passed === 37);
  t(`${perCheck} call(s) per check: no slice passes 30 calls (${used.join(',')})`, Math.max(...used) <= 30);
  t(`${perCheck} call(s) per check: done within 16 of the caller's 20 tries (${n})`, n <= 16);
}
{ // one very expensive check still makes progress: a slice always runs at least one
  let calls = 0; const r = rig(); const extra = { now: () => 0, calls: () => calls, runOne: async (c) => { calls += 25; return { name: c.name, path: c.path, status: 200, ok: true, reason: 'r', latency_ms: 1 }; } };
  let n = 0, res; do { res = await r.tick(extra); n++; } while (res.partial && n < 40);
  t('a costly check never stalls the run', res.ok === true && !res.partial);
}
t('the deploy gate uses the paced reader', /env = __cronEnv\(env\);/.test(grab('selfTestDeployGate', true)));
console.log(`selftest-slice: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
