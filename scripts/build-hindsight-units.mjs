#!/usr/bin/env node
// Hindsight unit registry (queue #321): maps every distinct route string to exactly one review unit, so the review knows what to look at.
//   node scripts/build-hindsight-units.mjs --routes <routes.json> --code <dir with code/*.json> --out <registry.json>
//        [--root <repo root, for html pages and handler byte sizes>] [--ages <ages.json>] [--overrides <risk-overrides.json>]
// Deterministic (no clock, no random): the same inputs give the same bytes. Regenerating over an existing registry MERGES review state by unit id.
// Order: risk tier first, then misc-internal, then shared-core and dispatchers, then group the rest by route path (never by Sheet tab).
// Any problem exits non-zero and names it; nothing is guessed silently.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const ROOT = path.resolve(opt('root', path.join(HERE, '..')));
const ROUTES = opt('routes'), CODE = opt('code'), OUT = opt('out');
const AGES = opt('ages', null);
const OVERRIDES = opt('overrides', path.join(ROOT, 'context/hindsight/risk-overrides.json'));
const CEILING = Number(opt('ceiling', 180000));       // bytes of handler source per ordinary unit (~45,000 tokens)
const MAX_ROUTES = 25, MIN_ROUTES = 15;                // target route count per unit
const SHARED_MIN = Number(opt('shared-min', 3));       // a function in this many handler closures is shared-core
const GROUPING_VERSION = 1;
const KNOWN_GENERIC = new Set(['fiRoute', 'updateRow', 'getSheet', 'addRow', 'pushRoute']);

function die(msg, extra) { console.error('build-hindsight-units FAILED: ' + msg); if (extra) console.error(JSON.stringify(extra, null, 1)); process.exit(1); }
if (!ROUTES || !CODE || !OUT) die('usage: --routes <routes.json> --code <dir> --out <registry.json>');
const readJson = (p, what) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { return die('cannot read ' + what + ' ' + p + ': ' + e.message); } };

// ---------- inputs ----------
const routesDoc = readJson(ROUTES, 'routes file');
const rows = routesDoc.routes;
const byRoute = new Map();   // route string -> [row...]
for (const r of rows) { if (!byRoute.has(r.route)) byRoute.set(r.route, []); byRoute.get(r.route).push(r); }
const allRoutes = [...byRoute.keys()].sort();

const codeDir = path.join(CODE, 'code');
const recs = [];
for (const f of fs.readdirSync(codeDir).filter(f => f.endsWith('.json')).sort()) for (const r of readJson(path.join(codeDir, f), f).records) recs.push(r);
const recKey = r => r.file + ':' + r.start_line + '-' + r.end_line;
const recByStart = new Map(), recsByName = new Map();
for (const r of recs) {
  recByStart.set(r.file + ':' + r.start_line, r);
  if (!recsByName.has(r.name)) recsByName.set(r.name, []);
  recsByName.get(r.name).push(r);
}

// bytes of a line range, from the real source (so slice_bytes means source bytes, not lines)
const lineBytes = new Map();
function bytesOf(rec) {
  let lb = lineBytes.get(rec.file);
  if (!lb) {
    let txt;
    try { txt = fs.readFileSync(path.join(ROOT, rec.file), 'utf8'); } catch (e) { return die('cannot read source ' + rec.file + ' to measure bytes: ' + e.message); }
    const ls = txt.split('\n'); lb = new Array(ls.length + 1); lb[0] = 0;
    for (let i = 0; i < ls.length; i++) lb[i + 1] = lb[i] + Buffer.byteLength(ls[i]) + 1;
    lineBytes.set(rec.file, lb);
  }
  return lb[Math.min(rec.end_line, lb.length - 1)] - lb[Math.max(rec.start_line - 1, 0)];
}

// ---------- handlers and their call closures (same file only, so same-named functions in other files do not conflate) ----------
const handlerOf = new Map();  // route -> [record...]  (a string served by GET and POST handlers lists both)
const unresolved = [];
for (const [route, rs] of byRoute) {
  const hs = [];
  for (const r of rs) {
    if (r.handler === '<inline>' || !r.handler_file) continue; // inline: no separate handler source
    const rec = recByStart.get(r.handler_file + ':' + r.handler_start_line) || (recsByName.get(r.handler) || []).find(x => x.file === r.handler_file);
    if (!rec) { unresolved.push({ route, handler: r.handler, file: r.handler_file, start: r.handler_start_line }); continue; }
    if (!hs.includes(rec)) hs.push(rec);
  }
  handlerOf.set(route, hs);
}
if (unresolved.length) die('handlers that match no indexed function (the index and routes are out of step)', unresolved.slice(0, 20));

const closureCache = new Map();
function closure(rec) {
  const k = recKey(rec); if (closureCache.has(k)) return closureCache.get(k);
  const seen = new Map([[k, rec]]), q = [rec];
  while (q.length) {
    const cur = q.shift();
    for (const name of cur.calls || []) for (const c of recsByName.get(name) || []) {
      if (c.file !== rec.file) continue;
      const ck = recKey(c); if (!seen.has(ck)) { seen.set(ck, c); q.push(c); }
    }
  }
  closureCache.set(k, seen); return seen;
}

// ---------- risk tier (first), with overrides ----------
const overrides = fs.existsSync(OVERRIDES) ? readJson(OVERRIDES, 'risk overrides') : { risk: {} };
const MONEY_TOKENS = new Set(['invoice', 'invoices', 'bill', 'bills', 'billing', 'payment', 'payments', 'pay', 'deposit', 'deposits', 'proposal', 'proposals', 'qb', 'fee', 'fees', 'refund', 'refunds']);
const PORTAL_TOKENS = new Set(['vendor', 'vendors', 'tenant', 'tenants', 'owner', 'owners', 'portal', 'shared']);
const tokens = route => route.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
function riskOf(route) {
  if (overrides.risk && overrides.risk[route]) return overrides.risk[route];
  // risk_prefix: the longest matching prefix wins (so one line can fix a whole family of routes)
  const pre = Object.keys(overrides.risk_prefix || {}).filter(k => route.startsWith(k)).sort((a, b) => b.length - a.length)[0];
  if (pre) return overrides.risk_prefix[pre];
  const tk = tokens(route);
  if (tk.some(x => MONEY_TOKENS.has(x))) return 'money';
  if (!route.startsWith('/admin/') && tk.some(x => PORTAL_TOKENS.has(x))) return 'customer-facing';
  return 'internal';
}
const RANK = { internal: 0, 'customer-facing': 1, money: 2 };
const maxRisk = list => list.reduce((a, b) => RANK[b] > RANK[a] ? b : a, 'internal');
const riskByRoute = new Map(allRoutes.map(r => [r, riskOf(r)]));

// ---------- misc-internal (internal tier only) ----------
const MISC_WORDS = /backfill|repair|purge|migrate|seed/;
const HEALTH = new Set(['/health', '/version', '/heartbeat/latest']);
const isMisc = r => riskByRoute.get(r) === 'internal' && (r.startsWith('/admin/') || r.startsWith('/demo/') || MISC_WORDS.test(r.toLowerCase()) || HEALTH.has(r));
const miscRoutes = allRoutes.filter(isMisc);
const miscSet = new Set(miscRoutes);
const rest = allRoutes.filter(r => !miscSet.has(r));

// ---------- shared-core and dispatchers ----------
const seg = (r, d) => r.split('/').filter(Boolean)[d - 1] || '';
const routesOfHandler = new Map();
for (const [route, hs] of handlerOf) for (const h of hs) { const k = recKey(h); if (!routesOfHandler.has(k)) routesOfHandler.set(k, { rec: h, routes: [] }); routesOfHandler.get(k).routes.push(route); }
const dispatcherKeys = new Set();
for (const [k, { rec, routes }] of routesOfHandler) {
  const segs = new Set(routes.map(r => seg(r, 1)));
  if (KNOWN_GENERIC.has(rec.name) || segs.size > 1 || routes.length > MAX_ROUTES) dispatcherKeys.add(k);
}
const closureCount = new Map(); // function key -> number of distinct handler closures containing it
for (const [k, { rec }] of routesOfHandler) for (const ck of closure(rec).keys()) closureCount.set(ck, (closureCount.get(ck) || 0) + 1);
const sharedKeys = new Set([...closureCount].filter(([, n]) => n >= SHARED_MIN).map(([k]) => k));
for (const k of dispatcherKeys) sharedKeys.add(k);
const recOfKey = new Map(recs.map(r => [recKey(r), r]));
const dispatcherHandlers = [...dispatcherKeys].map(k => { const { rec, routes } = routesOfHandler.get(k); return { name: rec.name, file: rec.file, start_line: rec.start_line, end_line: rec.end_line, routes_served: routes.length }; }).sort((a, b) => a.name.localeCompare(b.name) || a.start_line - b.start_line);

// the records a set of routes is attributed (their handlers' closures, minus shared-core and dispatchers)
const attribCache = new Map();
function attributed(route) {
  if (attribCache.has(route)) return attribCache.get(route);
  const m = new Map();
  for (const h of handlerOf.get(route) || []) {
    if (dispatcherKeys.has(recKey(h))) continue;
    for (const [ck, c] of closure(h)) if (!sharedKeys.has(ck)) m.set(ck, c);
  }
  attribCache.set(route, m); return m;
}
function sliceOf(routes) {
  const m = new Map(); for (const r of routes) for (const [k, c] of attributed(r)) m.set(k, c);
  let b = 0; for (const c of m.values()) b += bytesOf(c);
  return { bytes: b, recs: m };
}

// ---------- grouping ----------
// Whole first-segment groups; a group over MAX_ROUTES or over the byte ceiling splits by the next segment, recursively.
const slug = s => s.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'root';
function groupBy(routes, depth) {
  const g = new Map(); for (const r of routes) { const k = seg(r, depth); if (!g.has(k)) g.set(k, []); g.get(k).push(r); }
  return [...g].sort((a, b) => a[0].localeCompare(b[0]));
}
function fits(routes) { return routes.length <= MAX_ROUTES && sliceOf(routes).bytes <= CEILING; }
function split(routes, depth, prefix) {
  // returns [{ id, routes, merged? }]
  if (fits(routes)) return [{ id: prefix, routes }];
  const subs = groupBy(routes, depth + 1);
  if (subs.length > 1 || (subs.length === 1 && subs[0][0] !== '' && depth < 6 && subs[0][1].length === routes.length && routes.some(r => seg(r, depth + 1)))) {
    if (subs.length === 1) return split(subs[0][1], depth + 1, prefix + '-' + slug(subs[0][0]));
    // merge adjacent subgroups (sorted) while the merged unit still fits; a subgroup that does not fit alone splits further
    const out = []; let cur = null;
    const flush = () => { if (cur) { out.push(cur); cur = null; } };
    for (const [k, rs] of subs) {
      if (!fits(rs)) { flush(); out.push(...split(rs, depth + 1, prefix + '-' + slug(k || 'root'))); continue; }
      if (cur && fits(cur.routes.concat(rs)) && (cur.routes.length < MIN_ROUTES)) { cur.routes = cur.routes.concat(rs); cur.parts.push(k); }
      else { flush(); cur = { routes: rs.slice(), parts: [k] }; }
    }
    flush();
    // name merged sub-units from their parts
    return out.map(u => u.parts ? { id: u.parts.length === 1 ? prefix + '-' + slug(u.parts[0] || 'root') : prefix + '-' + slug(u.parts[0] || 'root') + '-' + hash(u.routes).slice(0, 6), routes: u.routes, merged: u.parts.length > 1 ? u.parts.map(p => p || '(root)') : undefined } : u);
  }
  // segments exhausted: chunk by sorted route so each chunk fits the ceiling; one route (or one shared handler) too big stays whole and is flagged oversize later
  const chunks = []; let cur = [];
  for (const r of routes.slice().sort()) {
    if (cur.length && !fits(cur.concat(r))) { chunks.push(cur); cur = []; }
    cur.push(r);
  }
  if (cur.length) chunks.push(cur);
  return chunks.map((c, i) => ({ id: chunks.length === 1 ? prefix : prefix + '-p' + (i + 1), routes: c }));
}
const hash = list => crypto.createHash('sha1').update(list.slice().sort().join('\n')).digest('hex');

// first-segment groups, tiered; small whole groups merge with neighbours of the same tier
const firstGroups = groupBy(rest, 1).map(([k, rs]) => ({ key: k || 'root', routes: rs, risk: maxRisk(rs.map(r => riskByRoute.get(r))) }));
const units = [];
const small = [];
for (const g of firstGroups) {
  if (g.routes.length >= MIN_ROUTES || !fits(g.routes)) { for (const u of split(g.routes, 1, slug(g.key))) units.push({ ...u, kind: 'ordinary' }); }
  else small.push(g);
}
for (const tier of ['money', 'customer-facing', 'internal']) {
  let cur = null;
  const flush = () => { if (cur) { units.push(finishMerged(cur)); cur = null; } };
  for (const g of small.filter(x => x.risk === tier)) {
    if (cur && cur.routes.length + g.routes.length <= MAX_ROUTES && fits(cur.routes.concat(g.routes))) { cur.routes = cur.routes.concat(g.routes); cur.parts.push(g.key); }
    else { flush(); cur = { routes: g.routes.slice(), parts: [g.key] }; }
    if (cur.routes.length >= MIN_ROUTES) flush();
  }
  flush();
}
function finishMerged(c) {
  c.routes.sort();
  if (c.parts.length === 1) return { id: slug(c.parts[0]), routes: c.routes, kind: 'ordinary' };
  return { id: slug(c.parts[0]) + '-' + hash(c.routes).slice(0, 6), routes: c.routes, kind: 'ordinary', merged: c.parts };
}
if (miscRoutes.length) units.push({ id: 'misc-internal', kind: 'misc-internal', routes: miscRoutes });

const fk = r => r.name + (r.file === 'worker.js' ? '' : '@' + r.file) + ':' + r.start_line + '-' + r.end_line; // file shown only when it is not worker.js
// ---------- pages, shipped, risk ----------
const htmlDir = ROOT;
const pages = fs.existsSync(htmlDir) ? fs.readdirSync(htmlDir).filter(f => /\.html$/i.test(f)).sort().map(f => [f, fs.readFileSync(path.join(htmlDir, f), 'utf8')]) : [];
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pageHits = new Map();
function pagesFor(route) {
  if (pageHits.has(route)) return pageHits.get(route);
  const re = new RegExp('[\'"`]' + esc(route) + (route.endsWith('/') ? '' : '(?![A-Za-z0-9_\\-/])'));
  const hits = pages.filter(([, txt]) => re.test(txt)).map(([f]) => f); pageHits.set(route, hits); return hits;
}
const ages = AGES && fs.existsSync(AGES) ? readJson(AGES, 'ages file') : null;
const sourcesPath = path.join(path.dirname(ROUTES), 'sources.json');
const sources = fs.existsSync(sourcesPath) ? readJson(sourcesPath, 'sources.json') : {};
const mainCommit = opt('main-commit', sources.main_commit || null);
const idxTip = opt('index-tip', sources.built_at ? 'built ' + sources.built_at : null);

const NEWEST_DATE = r => ages && ages.routes[r] ? ages.routes[r] : null;
const finalUnits = units.map(u => {
  const routes = u.routes.slice().sort();
  const ss = u.kind === 'misc-internal' ? sliceOf(routes) : sliceOf(routes);
  const handlers = new Map();
  for (const r of routes) for (const h of handlerOf.get(r) || []) handlers.set(recKey(h), { name: h.name, file: h.file, start_line: h.start_line, end_line: h.end_line, ...(dispatcherKeys.has(recKey(h)) ? { dispatcher: true } : {}) });
  const hlist = [...handlers.values()].sort((a, b) => a.name.localeCompare(b.name) || a.start_line - b.start_line).map(h => fk(h) + (h.dispatcher ? '!' : ''));
  const pg = [...new Set(routes.flatMap(pagesFor))].sort();
  let shipped = null, bound = null;
  if (ages) {
    const es = routes.map(NEWEST_DATE).filter(e => e && e.first_seen);
    if (es.length) { shipped = es.map(e => e.first_seen).sort()[0]; bound = es.some(e => e.censored) ? 'at-or-before' : 'exact'; }
  }
  // oversize: still over the ceiling and cannot be split (a single route, or every route shares one big handler)
  const tooBig = u.kind === 'ordinary' && ss.bytes > CEILING;
  let big = null; if (tooBig) { let mx = null; for (const c of ss.recs.values()) if (!mx || bytesOf(c) > bytesOf(mx)) mx = c; big = mx && { name: mx.name, bytes: bytesOf(mx) }; }
  return {
    id: u.id, name: u.merged ? u.merged.join(' + ') : u.id, kind: u.kind, routes, handlers: hlist, pages: pg,
    shipped, shipped_bound: bound, risk: maxRisk(routes.map(r => riskByRoute.get(r))),
    slice_bytes: ss.bytes, oversize: tooBig, ...(tooBig ? { oversize_handler: big } : {}),
    ...(u.merged ? { merged_segments: u.merged } : {}),
    members_hash: hash(routes),
    last_reviewed: null, review_count: 0, lenses_run: [], per_lens_result: {}, open_findings: [], bytes_last_read: null,
  };
});

// shared-core: a unit that lists functions, not routes (exempt from the partition check)
// compact on purpose (the registry is committed and read whole): "name@file:start-end" strings, the closure count lives in the summary
const sharedRecs = [...sharedKeys].map(k => recOfKey.get(k)).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name) || a.start_line - b.start_line);
const sharedList = sharedRecs.map(r => ({ name: r.name, key: fk(r), closures: closureCount.get(recKey(r)) || 0 }));
let sharedBytes = 0; for (const k of sharedKeys) { const r = recOfKey.get(k); if (r) sharedBytes += bytesOf(r); }
finalUnits.push({
  id: 'shared-core', name: 'shared-core', kind: 'shared-core', routes: [], functions: sharedList.map(f => f.name).filter((n, i, a) => a.indexOf(n) === i), handlers: [], pages: [], shipped: null, shipped_bound: null, risk: 'internal',
  slice_bytes: sharedBytes, oversize: false, members_hash: hash(sharedList.map(f => f.key)),
  last_reviewed: null, review_count: 0, lenses_run: [], per_lens_result: {}, open_findings: [], bytes_last_read: null,
});
finalUnits.sort((a, b) => a.id.localeCompare(b.id));

// ---------- hard checks: the partition ----------
const owner = new Map(), problems = [];
for (const u of finalUnits) for (const r of u.routes) { if (owner.has(r)) problems.push({ route: r, in: [owner.get(r), u.id] }); else owner.set(r, u.id); }
for (const r of allRoutes) if (!owner.has(r)) problems.push({ route: r, unassigned: true });
if (finalUnits.filter(u => u.kind === 'misc-internal').length > 1 || finalUnits.filter(u => u.kind === 'shared-core').length !== 1) problems.push({ error: 'must be at most one misc-internal and exactly one shared-core' });
const ids = finalUnits.map(u => u.id); if (new Set(ids).size !== ids.length) problems.push({ error: 'duplicate unit ids', ids: ids.filter((x, i) => ids.indexOf(x) !== i) });
for (const u of finalUnits) if (u.kind === 'ordinary' && u.slice_bytes > CEILING && !u.oversize) problems.push({ unit: u.id, error: 'over the ceiling and not marked oversize' });
if (problems.length) die('the partition is not total or unique', problems.slice(0, 30));

// ---------- merge review state from an existing registry, by unit id ----------
const REVIEW_FIELDS = ['last_reviewed', 'review_count', 'lenses_run', 'per_lens_result', 'open_findings', 'bytes_last_read'];
let prev = null;
if (fs.existsSync(OUT)) { try { prev = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch (e) { die('existing registry ' + OUT + ' is not valid JSON, refusing to overwrite it: ' + e.message); } }
let carried = 0, changed = 0, kept = 0; const retired = [];
if (prev && Array.isArray(prev.units)) {
  // ids are stable: a unit whose derived id changed only because its membership changed (merged units hash their members) keeps the OLD id
  // when it shares at least half of its routes with exactly that old unit. Otherwise review history would point at the wrong thing.
  const prevIds = new Set(prev.units.map(u => u.id)), taken = new Set(finalUnits.filter(u => prevIds.has(u.id)).map(u => u.id));
  for (const u of finalUnits.filter(x => x.kind === 'ordinary' && !prevIds.has(x.id))) {
    let best = null, bestN = 0;
    for (const p of prev.units) {
      if (p.kind !== 'ordinary' || taken.has(p.id)) continue;
      const set = new Set(p.routes); const n = u.routes.filter(r => set.has(r)).length;
      if (n > bestN) { best = p; bestN = n; }
    }
    if (best && bestN * 2 >= Math.min(u.routes.length, best.routes.length) && bestN > 0) { u.id = best.id; taken.add(best.id); kept++; }
  }
  finalUnits.sort((a, b) => a.id.localeCompare(b.id));
  const pm = new Map(prev.units.map(u => [u.id, u]));
  for (const u of finalUnits) {
    const p = pm.get(u.id); if (!p) continue;
    for (const f of REVIEW_FIELDS) if (p[f] !== undefined) u[f] = p[f];
    if (p.members_hash !== u.members_hash) { u.membership_changed_at = mainCommit || 'unknown'; changed++; } else if (p.membership_changed_at) u.membership_changed_at = p.membership_changed_at;
    carried++; pm.delete(u.id);
  }
  for (const p of pm.values()) retired.push(p); // a unit that no longer exists keeps its history here, never silently dropped
  for (const p of prev.retired_units || []) if (!retired.some(x => x.id === p.id)) retired.push(p);
}
const registry = {
  grouping_version: GROUPING_VERSION,
  generated_from: { index_tip: idxTip, main_commit: mainCommit },
  note: 'Generated by scripts/build-hindsight-units.mjs, not live. Routes added after generation are absent until it is regenerated: the review must compare this route list to the current routes.json and report any missing route.',
  dispatcher_handlers: dispatcherHandlers,
  units: finalUnits,
  ...(retired.length ? { retired_units: retired } : {}),
  runs: prev && Array.isArray(prev.runs) ? prev.runs : [],
};
fs.mkdirSync(path.dirname(path.resolve(OUT)), { recursive: true });
const { units: _u, retired_units: _r, runs: _runs, ...head } = registry;
const jl = a => '[\n' + a.map(x => JSON.stringify(x)).join(',\n') + '\n]';
fs.writeFileSync(OUT, '{\n' + Object.entries(head).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + ',\n"units": ' + jl(registry.units) + (registry.retired_units ? ',\n"retired_units": ' + jl(registry.retired_units) : '') + ',\n"runs": ' + JSON.stringify(registry.runs) + '\n}\n');

// ---------- summary ----------
const q = (arr) => { const a = arr.slice().sort((x, y) => x - y); return a.length ? a[0] + ' / ' + a[Math.floor(a.length / 2)] + ' / ' + a[a.length - 1] : '-'; };
const ord = finalUnits.filter(u => u.kind === 'ordinary');
const tiers = {}; for (const u of finalUnits) tiers[u.risk] = (tiers[u.risk] || 0) + 1;
const routeTiers = {}; for (const r of allRoutes) routeTiers[riskByRoute.get(r)] = (routeTiers[riskByRoute.get(r)] || 0) + 1;
console.log('build-hindsight-units summary');
console.log('  distinct routes: ' + allRoutes.length + ' (' + rows.length + ' rows)');
console.log('  units: ' + finalUnits.length + ' (' + ord.length + ' ordinary, 1 shared-core, ' + finalUnits.filter(u => u.kind === 'misc-internal').length + ' misc-internal)');
console.log('  routes per ordinary unit (min / median / max): ' + q(ord.map(u => u.routes.length)));
console.log('  slice_bytes per ordinary unit (min / median / max): ' + q(ord.map(u => u.slice_bytes)));
console.log('  units per risk tier: ' + JSON.stringify(tiers) + '; routes per risk tier: ' + JSON.stringify(routeTiers));
console.log('  routes in misc-internal: ' + miscRoutes.length);
console.log('  oversize units: ' + ord.filter(u => u.oversize).length + (ord.filter(u => u.oversize).length ? ' (' + ord.filter(u => u.oversize).map(u => u.id + ' [' + (u.oversize_handler && u.oversize_handler.name) + ']').join(', ') + ')' : ''));
console.log('  units with shipped null: ' + finalUnits.filter(u => u.kind !== 'shared-core' && u.shipped == null).length + (ages ? '' : ' (no ages.json supplied, nothing dated)'));
console.log('  shared-core functions: ' + sharedList.length + ' (' + dispatcherHandlers.length + ' dispatcher handlers), bytes ' + sharedBytes);
console.log('  review state carried over: ' + carried + ' unit(s); ids kept despite a changed membership: ' + kept + '; membership changed: ' + changed + '; retired: ' + retired.length);
