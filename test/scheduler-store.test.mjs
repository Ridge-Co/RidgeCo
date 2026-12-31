// Dec 28 2026: the scheduler's state in a Durable Object, with the Config row as a copy. Runs the REAL scheduler block and the REAL store class.
// The rule that matters most: a daily job (these send texts and emails) runs exactly once a day, whatever fails.
import fs from 'fs';
const W = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
let pass = 0, fail = 0; const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
const block = W.slice(W.indexOf('// ═══ SCHEDULER-BLOCK-BEGIN'), W.indexOf('// ═══ SCHEDULER-BLOCK-END')) + '\n' + W.slice(W.indexOf('// ═══ AI-CREDIT-GUARD-BEGIN'), W.indexOf('// ═══ AI-CREDIT-GUARD-END'));
const cs = W.indexOf('export class ReadMeterStore'), ce = W.indexOf('\n}\n', cs) + 2;
const Store = new Function('METER_STORE_TTL_S', 'METER_SWEEP_GAP_MS', 'METER_DAILY_KEEP_DAYS', W.slice(cs, ce).replace('export class', 'class') + '\nreturn ReadMeterStore;')(1, 1, 1);
const HOUR = 3600000, MIN = 60000, T0 = Date.UTC(2026, 11, 28, 15, 0, 0);   // 10:00 ET
const sleep0 = (ms) => new Promise(r => setTimeout(r, ms > 1000 ? 4 : 0));

function world(o = {}) {
  const w = { cfg: [['Key', 'Value'], ['Scheduler_Token', 'x']], reads: 0, writes: 0, clock: T0, reports: [], runs: {}, down: () => false, sheetDown: () => false, onJob: null };
  // The store as Cloudflare runs it: requests DO interleave while one waits for its body or for anything that is not storage; only a transaction is atomic.
  const m = new Map(); let lock = Promise.resolve();
  const raw = { get: async k => { await 0; return m.has(k) ? structuredClone(m.get(k)) : undefined; }, put: async (k, v) => { await 0; m.set(k, structuredClone(v)); } };
  const obj = new Store({ storage: Object.assign({ transaction: (f) => { const p = lock.then(() => f(raw)); lock = p.catch(() => {}); return p; } }, raw) }, {});
  w.rec = () => m.get('sched_state'); w.setRec = r => m.set('sched_state', r); w.slow = 0;
  w.env = o.noStore ? {} : { READ_METER_STORE: { idFromName: n => n, get: n => ({ fetch: async (u, i) => { if (n !== 'sched-v1') throw new Error('wrong instance ' + n);
    const kind = (i && i.method) || 'GET', d = w.down(kind); if (d === true) throw new Error('store down');
    const rq = new Request(u, i), text = rq.text.bind(rq); if (w.slow) rq.text = async () => { await new Promise(r => setTimeout(r, w.slow)); return text(); };
    const r = await obj.fetch(rq); if (d === 'answer lost') throw new Error('answer lost'); return r; } }) } };
  w.cell = k => { const r = w.cfg.find(x => x[0] === k); return r ? r[1] : undefined; };
  w.set = (k, v) => { const r = w.cfg.find(x => x[0] === k); if (r) r[1] = v; else w.cfg.push([k, v]); };
  const sheetsRequest = async (env, method, path, body) => {
    if (w.sheetDown(method, path)) throw new Error('Sheets API error: injected');
    if (method === 'GET') { w.reads++; return { values: w.cfg.map(r => r.slice()) }; }
    w.writes++;
    if (path.includes(':append')) { for (const r of body.values) w.cfg.push(r.slice()); return {}; }
    for (const d of body.data) w.cfg[+/(\d+)$/.exec(d.range)[1] - 1][1] = d.values[0][0]; return {};
  };
  const tele = [], stub = { sheetsRequest, invalidateTabCache: () => {}, logTelemetry: async (e, r) => { tele.push(r); }, alertAdminOnFailure: async () => ({}), reportFailure: async (e, f) => { w.reports.push(f.where); return { ok: true }; },
    json: (b, s) => ({ body: b, status: s || 200 }), __cronEnv: e => e, __meterCronEnv: e => e, __cronLast429At: () => 0, CRON_QUOTA_COOLDOWN_MS: 150000, schedPreflight: async () => ({}) };
  const free = new Proxy(stub, { has: (_, k) => typeof k === 'string' && !(k in globalThis), get: (_, k) => k === Symbol.unscopables ? undefined : (k in stub ? stub[k] : async () => ({ ok: true })) });
  const api = new Function('scope', 'with (scope) { return (function () { ' + block.replace(/^\/\/.*$/gm, '') + '\nreturn { schedRunNext, schedStateNewer, schedParseState, forget: () => { for (const k of Object.keys(__schedStoreSaid)) delete __schedStoreSaid[k]; } }; })(); }')(free);
  const job = (name, kind, extra) => Object.assign({ name, kind, every_min: 14, at: '10:00', run: async () => { w.runs[name] = (w.runs[name] || 0) + 1; if (w.onJob) await w.onJob(name); return { ok: true }; } }, extra);
  w.jobs = [job('daily_send', 'daily'), job('tick_a', 'interval'), job('tick_b', 'interval'), job('tick_c', 'interval')];
  w.api = api; w.forget = api.forget;
  w.call = (over) => api.schedRunNext(w.env, null, Object.assign({ jobs: w.jobs, now: () => w.clock, sleep: sleep0, verifyDelayMs: 0 }, over));
  w.tick = async () => { let n = 0, r; do { r = await w.call(); w.clock += 1000; } while (r.body.more && ++n < 12); return r; };
  return w;
}
console.error = () => {};   // the outage tests make the scheduler complain hundreds of times, as it should

const settle = async (w) => { for (let i = 0; i < 140; i++) { await w.tick(); w.clock += 15 * MIN; if (w.rec().meta.mode === 'on') return true; } return false; };

// 1. compare mode changes nothing about who is in charge, and switches by itself after a clean day
const w1 = world(); await w1.tick();
t('starts in compare mode', w1.rec().meta.mode === 'compare', w1.rec().meta);
t('the store holds exactly what the Sheet holds', w1.rec().text === w1.cell('Scheduler_State'));
const beforeReads = (() => w1.reads)(); w1.clock += 15 * MIN; const r0 = w1.reads, ran0 = Object.values(w1.runs).reduce((a, b) => a + b, 0); await w1.tick();
const jobsRun = Object.values(w1.runs).reduce((a, b) => a + b, 0) - ran0, costOld = (w1.reads - r0) / jobsRun;
t('compare mode costs what it always did', costOld >= 3.5, { costOld, jobsRun });
t('it switches itself on', await settle(w1)); t('not before 24 hours', Date.parse(w1.rec().meta.on_at) - Date.parse(w1.rec().meta.since) >= 24 * HOUR, w1.rec().meta);
t('no difference was reported on the way', w1.reports.length === 0, w1.reports);
{ w1.clock += 15 * MIN; const a = w1.reads, b = Object.values(w1.runs).reduce((x, y) => x + y, 0); await w1.tick(); const n = Object.values(w1.runs).reduce((x, y) => x + y, 0) - b, c = w1.reads - a;
  t('store in charge: one Sheet read a job, plus one a tick', n === 3 && c === n + 1, { n, c }); console.log(`  reads per job: ${costOld.toFixed(1)} before, ${(c / n).toFixed(1)} after (3 jobs a tick)`);
  t('after a tick the Sheet copy is complete', w1.cell('Scheduler_State') === w1.rec().text); }

// a world with the store already in charge
const onWorld = async () => { const w = world(); await w.tick(); const r = w.rec(); w.setRec({ seq: r.seq, text: r.text, meta: { mode: 'on', clean: 500, since: new Date(T0 - 48 * HOUR).toISOString() } }); w.runs = {}; w.clock += 24 * HOUR; return w; };

// 2. several callers at once, with the store interleaving their requests
for (let i = 0; i < 25; i++) { const w = await onWorld(); w.slow = 2; await Promise.all([w.call(), w.call(), w.call()]); t('on: three callers at once, one job starts #' + i, w.runs.daily_send === 1 && Object.values(w.runs).reduce((a, b) => a + b, 0) === 1, w.runs); }
for (let i = 0; i < 25; i++) { const w = world(); await w.tick(); w.runs = {}; w.clock += 24 * HOUR; await Promise.all([w.call({ verifyDelayMs: 1500 }), w.call({ verifyDelayMs: 1500 })]); t('compare: two callers at once, one job starts #' + i, w.runs.daily_send === 1 && Object.values(w.runs).reduce((a, b) => a + b, 0) === 1, w.runs); }
// 3. store down at every possible moment of a tick; the day must still have exactly one run
for (const how of [true, 'answer lost']) for (let k = 0; k < 24; k++) for (const len of [1, 3, 99]) {
  const w = await onWorld(); let n = 0; w.down = () => { const i = n++; return i >= k && i < k + len ? how : false; };
  await w.tick(); w.clock += 5 * MIN; w.down = () => false; for (let i = 0; i < 6; i++) { w.clock += 15 * MIN; await w.tick(); }
  t(`store fails (${how}) at call ${k} for ${len}: daily job ran once`, w.runs.daily_send === 1, w.runs);
}
// 4. a long outage that spans the daily run: done from the Sheet, not done again when the store returns
{ const w = await onWorld(); w.down = () => true; await w.tick(); w.clock += 15 * MIN; await w.tick(); w.down = () => false; w.clock += 15 * MIN; await w.tick();
  t('outage: ran once from the Sheet method', w.runs.daily_send === 1, w.runs); t('the store caught up and said so', w.reports.includes('sched_store_caught_up') && w.reports.includes('sched_store_unreachable'), w.reports);
  t('and is in charge again', w.rec().meta.mode === 'on' && JSON.parse(w.rec().text).jobs.daily_send.last_status === 'ok'); }
// 5. the copy is written BEFORE the job starts
{ const w = await onWorld(); let seen = null; w.onJob = async (n) => { if (n === 'daily_send') seen = JSON.parse(w.cell('Scheduler_State')); }; await w.tick(); t('the Sheet copy already shows the claim while the job runs', seen && seen.claim_job === 'daily_send' && seen.jobs.daily_send.last_status === 'running', seen && seen.claim_job); }
// 6. someone clears or breaks the Sheet copy
for (const [n, v] of [['deleted', null], ['blanked', ''], ['garbage', '{nope']]) { const w = await onWorld(); await w.tick(); if (v === null) w.cfg = w.cfg.filter(r => r[0] !== 'Scheduler_State'); else w.set('Scheduler_State', v); w.clock += 15 * MIN; const r = await w.tick();
  t(`copy ${n}: no job re-runs, the copy is repaired`, w.runs.daily_send === 1 && r.status === 200 && !r.body.first_run && w.cell('Scheduler_State') === w.rec().text, w.runs); }
// 7. the off switch, and the old code (rollback): the Sheet copy alone is enough
{ const w = await onWorld(); await w.tick(); w.set('SCHED_STORE', 'off'); w.clock += 15 * MIN; await w.tick(); t('off: the Sheet is in charge at once, nothing re-runs', w.runs.daily_send === 1 && w.rec().meta.mode === 'compare', [w.runs, w.rec().meta]); }
{ const w = await onWorld(); await w.tick(); const keep = w.env; w.env = {}; for (let i = 0; i < 3; i++) { w.clock += 15 * MIN; await w.tick(); } t('code without the store: nothing re-runs', w.runs.daily_send === 1, w.runs);
  w.env = keep; w.clock += 15 * MIN; await w.tick(); t('and coming back: nothing re-runs either', w.runs.daily_send === 1, w.runs); }
// 8. a long job times out while others go on; its late result is kept and nobody else's is lost
{ const w = await onWorld(); let go; const gate = new Promise(r => { go = r; }); w.onJob = async n => { if (n === 'daily_send') await gate; };
  const first = await w.call({ budgetMs: 5 }); t('timed out: claim released, more to do', first.body.timed_out && first.body.claim_released && first.body.more, first.body);
  for (let i = 0; i < 3; i++) { w.clock += 1000; await w.call(); } go(); await new Promise(r => setTimeout(r, 30)); const s = JSON.parse(w.rec().text).jobs;
  t('late result recorded next to the others', s.daily_send.last_status === 'ok' && s.tick_a.last_status === 'ok' && s.tick_b.last_status === 'ok' && s.tick_c.last_status === 'ok', s); w.onJob = null; w.clock += 45 * MIN; await w.tick(); t('and the daily job did not run again', w.runs.daily_send === 1, w.runs); }
// 9. the store takes charge WHILE a job started under the Sheet is still running
{ const w = world(); let go; const gate = new Promise(r => { go = r; }); w.onJob = async n => { if (n === 'daily_send') await gate; }; w.set('Scheduler_State', JSON.stringify({ v: 1, jobs: { daily_send: { last_key: '2026-12-27', last_ok: '2026-12-27T15:00:00Z', last_end: '2026-12-27T15:00:00Z', last_status: 'ok', seen_at: '2026-10-21T00:00:00Z' } }, last_tick: '2026-12-27T15:00:00Z' }));
  await w.call({ budgetMs: 5 }); const r = w.rec(); w.setRec({ seq: r.seq, text: r.text, meta: { mode: 'on', clean: 999, since: '2026-12-01T00:00:00Z' } }); w.clock += 1000; await w.call(); go(); await new Promise(x => setTimeout(x, 30)); const s = JSON.parse(w.rec().text).jobs;
  t('switch during a run: both results kept, still on', w.rec().meta.mode === 'on' && s.daily_send.last_status === 'ok' && Object.keys(s).some(k => k.startsWith('tick') && s[k].last_status === 'ok'), [w.rec().meta, s]); }
// 10. compare mode notices a difference and starts the count again
{ const w = world(); for (let i = 0; i < 5; i++) { await w.tick(); w.clock += 15 * MIN; } const c = w.rec().meta.clean; const s = JSON.parse(w.cell('Scheduler_State')); s.jobs.tick_a.last_ok = 'edited'; w.set('Scheduler_State', JSON.stringify(s)); await w.tick(); t('difference: reported, count restarted, Sheet still in charge', c > 5 && w.rec().meta.clean < c && w.rec().meta.mode === 'compare' && w.reports.includes('sched_store_differs'), [c, w.rec().meta, w.reports]); }
// 11. a dry run writes nothing anywhere
{ const w = await onWorld(); const a = JSON.stringify([w.rec(), w.cfg]); await w.call({ dry: true, preflight: false }); t('a dry run changes nothing', JSON.stringify([w.rec(), w.cfg]) === a); }
// 12. a late result that cannot reach the store is not wiped by the next job (one failed answer used to be enough)
for (const len of [1, 2, 5, 99]) for (const startDown of [false, true]) { const w = await onWorld(); let go, n = 0, on = startDown; const gate = new Promise(r => { go = r; }); w.onJob = async x => { if (x === 'daily_send') await gate; };
  w.down = () => on; await w.call({ budgetMs: 5 }); on = false; w.onJob = async x => { if (x === 'daily_send') await gate; if (x === 'tick_a') { n = 0; w.down = () => n++ < len; go(); await new Promise(r => setTimeout(r, 40)); w.down = () => false; } };
  w.clock += 1000; await w.tick(); w.onJob = null; for (let i = 0; i < 8; i++) { w.clock += 15 * MIN; await w.tick(); }
  t(`late result, store down for ${len} calls${startDown ? ', job began during an outage' : ''}: ran once`, w.runs.daily_send === 1, w.runs); }
// 13. the store can be read but not written: jobs must go on from the Sheet, not stop for good
{ const w = await onWorld(); w.down = k => k === 'POST'; for (let i = 0; i < 90; i++) { await w.tick(); w.clock = Math.max(w.clock, T0 + 24 * HOUR + (i + 1) * 15 * MIN); }
  t('read-only store for 22 hours: every job keeps running', w.runs.daily_send >= 1 && w.runs.daily_send <= 2 && w.runs.tick_a > 80 && w.runs.tick_c > 80, w.runs); const d = w.runs.daily_send; w.down = () => false; w.clock += 15 * MIN; await w.tick(); t('and when it heals nothing runs again', w.runs.daily_send === d, w.runs); }
// 14. the copy of a claim cannot be written: the job does not start; then an outage, or the off switch, cannot repeat it
for (const then of ['outage', 'off']) { const w = await onWorld(); w.sheetDown = m => m === 'POST'; await w.tick(); t('no copy, no start (' + then + ')', !w.runs.daily_send, w.runs); w.sheetDown = () => false; if (then === 'off') w.set('SCHED_STORE', 'off'); else w.down = () => true;
  for (let i = 0; i < 8; i++) { w.clock += 15 * MIN; await w.tick(); } t('then ' + then + ': runs exactly once', w.runs.daily_send === 1, w.runs); }
for (const n of [3, 6]) { const w = await onWorld(); let k = 0; w.sheetDown = m => m === 'POST'; for (let i = 0; i < n; i++) { await w.tick(); w.clock += 31 * MIN; k++; } t(n + ' failed claim copies: not started, no try used up', !w.runs.daily_send && !(JSON.parse(w.rec().text).jobs.daily_send || {}).attempts, w.rec().text.slice(0, 300));
  w.sheetDown = () => false; for (let i = 0; i < 4; i++) { w.clock += 15 * MIN; await w.tick(); } t(n + ' failed claim copies, then healed: runs once', w.runs.daily_send === 1, w.runs); }
// 15. trouble is reported, not repeated
{ const w = world(); w.down = k => k === 'POST'; for (let i = 0; i < 96; i++) { await w.tick(); w.clock += 15 * MIN; } t('24 hours of failed writes: a handful of reports, not hundreds', w.reports.length > 0 && w.reports.length <= 4, w.reports.length); }
// 16. a hand edit that shifts the rows at the wrong instant is named
{ const w = await onWorld(); await w.tick(); w.cfg.push(['admin_phone', w.rec().text]); const T = Date.now; let real = T(); Date.now = () => real;
  for (let i = 0; i < 8; i++) { w.clock += 15 * MIN; await w.tick(); const f = w.reports.filter(x => x === 'sched_store_wrong_row').length; if (!i) t('an overwritten setting is reported by name', f === 1, w.reports); w.forget(); }
  Date.now = T; t('and not again on every call, even from instances with no memory', w.reports.filter(x => x === 'sched_store_wrong_row').length === 1, w.reports); }
// 17. the login check's read is reused
{ const w = await onWorld(); await w.tick(); w.clock += 15 * MIN; const a = w.reads; await w.call({ rows: w.cfg.map(r => r.slice()) }); t('with the rows from the login check, a job in mid-tick reads the Sheet zero more times', w.reads === a, w.reads - a); }
// 18. months of random trouble. Real life has ONE caller (the Apps Script holds a lock), so that run gets everything at once; two callers at once get each kind alone.
// Known limit, not asserted: two callers in the same second while the store answers only one of them, with the Sheet copy older than 10 minutes, can both start a job.
for (const [name, pd, outages, readOnly, flips] of [['one caller, everything', 0, 1, 1, 1], ['two callers, read-only store', 0.3, 0, 1, 0], ['two callers, switch flipped', 0.3, 0, 0, 1]]) { const twice = [], never = []; let days = 0;
  for (let seed = 1; seed <= 60; seed++) { let x = seed * 7919; const rnd = () => (x = (x * 1103515245 + 12345) % 2147483648) / 2147483648; const w = await onWorld(); let trouble = false, ro = false;
    w.down = k => ro ? k === 'POST' : trouble && rnd() < 0.4 ? (rnd() < 0.5 ? true : 'answer lost') : false;
    for (let d = 0; d < 3; d++) { w.runs = {}; w.clock = Math.max(w.clock, T0 + (d + 1) * 24 * HOUR); for (let i = 0; i < 40; i++) { trouble = outages && rnd() < 0.5; ro = readOnly && rnd() < 0.1; if (flips && rnd() < 0.05) w.set('SCHED_STORE', rnd() < 0.5 ? 'off' : '');
        if (rnd() < pd) await Promise.all([w.call(), w.call()]); else await w.tick(); w.clock += 15 * MIN; } trouble = ro = false; w.set('SCHED_STORE', ''); await w.tick(); days++; if (w.runs.daily_send > 1) twice.push([seed, d]); if (!w.runs.daily_send) never.push([seed, d]); } }
  t(`${name}: ${days} days, never twice`, !twice.length, twice.slice(0, 9)); t(`${name}: ${days} days, never skipped`, !never.length, never.slice(0, 9)); }
console.log(`scheduler-store: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
