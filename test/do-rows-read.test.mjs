// Dec 28 2026: the two Durable Objects that used up Cloudflare's free daily rows-read limit (Dec 26 outage).
// Runs the REAL classes from worker.js against a storage fake that counts every row read, as Cloudflare does.
import fs from 'fs';
import assert from 'node:assert';
const W = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
function grab(sig) {
  const st = W.indexOf(sig); if (st < 0) throw new Error('not found: ' + sig);
  const open = W.indexOf('{', st); let d = 0, i = open;
  for (; i < W.length; i++) { if (W[i] === '{') d++; else if (W[i] === '}') { d--; if (!d) break; } }
  return W.slice(st, i + 1).replace('export class', 'class');
}
const line = (name) => { const m = W.match(new RegExp('^const ' + name + ' = [^;]+;', 'm')); if (!m) throw new Error('not found: ' + name); return m[0]; };
const consts = ['METER_STORE_TTL_S', 'METER_SWEEP_GAP_MS', 'METER_DAILY_KEEP_DAYS', 'ACTIVITY_BUFFER_CAP'].map(line).join('\n');
const { ReadMeterStore, ActivityBuffer } = new Function('safeJson', consts + '\n' + grab('export class ReadMeterStore') + '\n' + grab('export class ActivityBuffer') + '\nreturn { ReadMeterStore, ActivityBuffer };')(
  async (r) => { try { return { ok: true, body: await r.json() }; } catch (e) { return { ok: false }; } });
function storage() {
  const m = new Map(), s = { m, rows: 0,
    get: async (k) => { s.rows++; return m.has(k) ? structuredClone(m.get(k)) : undefined; },
    put: async (k, v) => { m.set(k, structuredClone(v)); },
    delete: async (ks) => { for (const k of [].concat(ks)) m.delete(k); },
    list: async ({ prefix, limit }) => { const o = new Map(); for (const k of [...m.keys()].filter(k => k.startsWith(prefix)).sort().slice(0, limit || Infinity)) { s.rows++; o.set(k, structuredClone(m.get(k))); } return o; } };
  return s;
}
const realNow = Date.now; let clock = Date.UTC(2026, 11, 26, 15, 0, 30); Date.now = () => clock;
const post = (o, path, b) => o.fetch(new Request('https://x' + path, { method: 'POST', body: JSON.stringify(b) }));

// Read Meter: 5,000 instance markers, one save a minute for 6 hours, the object unloaded (memory lost) between saves
{ const st = storage();
  for (let i = 0; i < 5000; i++) st.m.set('f:prd:x' + i, { last: clock, seen: clock });
  st.m.set('f:prd:dead', { last: 1, seen: clock - 9 * 86400000 });
  const save = async () => { const r = await post(new ReadMeterStore({ storage: st }, {}), '/put', { id: 'A', tag: 'prd', payload: { v: 1, mins: [{ t: Math.floor(clock / 60000) * 60000 - 60000, r: 1, x: 0, s: [], a: [] }] } }); assert.equal(r.status, 200); };
  await save();
  ok(!st.m.has('f:prd:dead'), 'the first save sweeps an expired marker');
  st.rows = 0;
  for (let i = 0; i < 358; i++) { clock += 60000; await save(); }
  ok(st.rows < 5000, 'six hours of saves read fewer rows than ONE old sweep did; read ' + st.rows);
  st.m.set('f:prd:dead2', { last: 1, seen: clock - 9 * 86400000 });
  clock += 3 * 60000; await save();
  ok(!st.m.has('f:prd:dead2'), 'the sweep still runs once the 6 hours are up');
}
// Activity Log: a push costs the same however many rows are waiting, and the cap still holds
{ const st = storage(), cap = 5000, b = new ActivityBuffer({ storage: st }, {});
  for (let i = 1; i <= cap - 1; i++) st.m.set('r:' + String(i).padStart(12, '0'), { i });
  st.m.set('meta:seq', cap - 1); st.rows = 0;
  await post(b, '/push', { a: 1 });
  ok(st.rows <= 3, 'a push reads at most 3 rows with a full buffer; read ' + st.rows);
  ok([...st.m.keys()].filter(k => k.startsWith('r:')).length === cap && !st.m.has('meta:dropped'), 'exactly at the cap nothing is dropped');
  await post(b, '/push', { a: 2 });
  ok([...st.m.keys()].filter(k => k.startsWith('r:')).length === cap && st.m.get('meta:dropped') === 1 && !st.m.has('r:000000000001'), 'one over the cap: the oldest is dropped and counted');
  await post(b, '/ack', { keys: ['r:000000000002', 'r:000000000003'] });
  await post(b, '/push', { a: 3 });
  ok(st.m.get('meta:dropped') === 1 && st.m.has('r:000000000004'), 'after a flush nothing is dropped');
}
Date.now = realNow;
console.log(n + ' passed, 0 failed');
