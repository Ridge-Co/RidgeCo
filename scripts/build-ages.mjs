#!/usr/bin/env node
// Route ages (queue #320): an honest first-seen date per route string, computed by sampling the history of worker.js.
//   node scripts/build-ages.mjs --routes <routes.json> --out <dir> [--repo <dir>] [--file worker.js] [--samples 60] [--narrow-passes 2] [--narrow-count 8]
// Writes <out>/ages.json. On any failure writes <out>/ages-error.json and exits non-zero (the workflow step is continue-on-error,
// so the index still publishes; the error file makes the failure visible to readers).
// Never uses git blame. Coarse sampling by commit COUNT, then a FIXED number of bisect passes (not wall-clock), so output is deterministic.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const routesPath = opt('routes'), outDir = opt('out'), repo = path.resolve(opt('repo', '.')), file = opt('file', 'worker.js');
const SAMPLES = Number(opt('samples', 60)), PASSES = Number(opt('narrow-passes', 2)), NARROW = Number(opt('narrow-count', 8));
const MIN_RECOVERY = Number(opt('min-recovery', 0.95));
const EARLIEST = opt('earliest', '2026-07-14'); // worker.js was created on this date; anything present in the first sample is "at or before" it

function fail(msg, extra) {
  try { fs.mkdirSync(outDir, { recursive: true }); fs.writeFileSync(path.join(outDir, 'ages-error.json'), JSON.stringify({ error: msg, ...(extra || {}) }, null, 1) + '\n'); } catch (e) { console.error('could not write ages-error.json: ' + e.message); }
  console.error('build-ages FAILED: ' + msg);
  process.exit(1);
}
if (!routesPath || !outDir) fail('usage: --routes <routes.json> --out <dir>');
const git = (a) => execFileSync('git', a, { cwd: repo, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });

// ---- the route-string extractor for historical blobs (the AST index only works on the newest code) ----
const PAT = /path\s*(?:===|==)\s*(['"])(.*?)\1|(['"])(.*?)\3\s*(?:===|==)\s*path\b|path\.startsWith\(\s*(['"])(.*?)\5/g;
export function extractRoutes(src) {
  const s = new Set();
  for (const m of src.matchAll(PAT)) { const r = m[2] ?? m[4] ?? m[6]; if (r && r.startsWith('/')) s.add(r); }
  return s;
}

let routesJson;
try { routesJson = JSON.parse(fs.readFileSync(routesPath, 'utf8')); } catch (e) { fail('cannot read routes file ' + routesPath + ': ' + e.message); }
const wanted = [...new Set(routesJson.routes.map(r => r.route))].sort(); // by STRING, not by row

// ---- commits touching the file, oldest first; committer date, clamped so it never goes backwards ----
let commits;
try {
  commits = git(['log', '--reverse', '--format=%H %cI', '--', file]).trim().split('\n').filter(Boolean).map(l => { const [sha, iso] = l.split(' '); return { sha, iso, t: Date.parse(iso) }; });
} catch (e) { fail('git log failed: ' + e.message); }
if (commits.length < 2) fail('fewer than 2 commits touch ' + file + ' (is this a shallow clone? the workflow needs fetch-depth: 0)');
for (let i = 1; i < commits.length; i++) if (commits[i].t < commits[i - 1].t) { commits[i].t = commits[i - 1].t; commits[i].iso = commits[i - 1].iso; }
const day = (iso) => iso.slice(0, 10);

// ---- blob reads (cached); an unreadable sample is NAMED and the windows around it widen, never skipped quietly ----
const cache = new Map(), errors = [];
function routesAt(i) {
  if (cache.has(i)) return cache.get(i);
  let r = null;
  try { r = extractRoutes(git(['show', commits[i].sha + ':' + file])); } catch (e) { errors.push({ sample_commit: commits[i].sha, error: String(e.message).split('\n')[0] }); }
  cache.set(i, r); return r;
}

// ---- coarse samples evenly spaced by commit count (always the first and the last) ----
const n = commits.length, k = Math.min(SAMPLES, n);
const idx = [...new Set(Array.from({ length: k }, (_, j) => Math.round(j * (n - 1) / (k - 1))))].sort((a, b) => a - b);
const known = new Map(); // commit index -> Set of wanted routes present (null when unreadable)
const probe = (i) => { if (!known.has(i)) { const r = routesAt(i); known.set(i, r); } return known.get(i); };
for (const i of idx) probe(i);

// per-route state: lo = latest probed index known ABSENT before first presence, hi = earliest probed index PRESENT
function state(route) {
  const ps = [...known.keys()].sort((a, b) => a - b).filter(i => known.get(i));
  let hi = null, lo = null;
  for (const i of ps) { if (known.get(i).has(route)) { hi = i; break; } lo = i; }
  // reappeared: absent in a probed sample after one that contained it
  let seen = false, reappeared = false;
  for (const i of ps) { const has = known.get(i).has(route); if (has) seen = true; else if (seen) reappeared = true; }
  return { hi, lo, reappeared };
}

// ---- fixed number of bisect passes on the widest windows (by commit count); ties broken by lower index ----
for (let pass = 0; pass < PASSES; pass++) {
  const wins = new Map();
  for (const r of wanted) { const s = state(r); if (s.hi != null && s.lo != null) wins.set(s.lo + ':' + s.hi, [s.lo, s.hi]); }
  const widest = [...wins.values()].filter(([a, b]) => b - a > 1).sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]) || a[0] - b[0]).slice(0, NARROW);
  for (const [a, b] of widest) probe(Math.floor((a + b) / 2));
}

// ---- results ----
const firstIdx = idx[0], lastIdx = idx[idx.length - 1];
const lastSet = known.get(lastIdx);
if (!lastSet) fail('the newest blob could not be read', { errors });
const recovered = wanted.filter(r => lastSet.has(r)).length;
const recovery = wanted.length ? recovered / wanted.length : 0;
const entries = {}; let censored = 0, undated = 0, reapp = 0; const widths = [];
for (const r of wanted) {
  const s = state(r);
  if (s.hi == null) { entries[r] = { first_seen: null, first_seen_bound: null, commit: null, precision_days: null, censored: false, reappeared: s.reappeared, undated_reason: 'never found in any sampled blob' }; undated++; continue; }
  const c = commits[s.hi];
  const isCens = s.lo == null && s.hi === firstIdx;
  if (isCens) { censored++; entries[r] = { first_seen: EARLIEST, first_seen_bound: 'at-or-before', commit: c.sha, precision_days: null, censored: true, reappeared: s.reappeared }; }
  else {
    const lo = s.lo != null ? commits[s.lo] : commits[0];
    const pd = Math.max(0, Math.round((c.t - lo.t) / 86400000)); widths.push(s.hi - (s.lo ?? 0));
    entries[r] = { first_seen: day(c.iso), first_seen_bound: 'exact', commit: c.sha, precision_days: pd, censored: false, reappeared: s.reappeared };
  }
  if (s.reappeared) reapp++;
}
widths.sort((a, b) => a - b);
const dates = Object.values(entries).filter(e => e.first_seen).map(e => e.first_seen).sort();
const summary = {
  routes: wanted.length, sampled_commits: known.size, commits_touching_file: n, censored, undated, reappeared: reapp,
  oldest: dates[0] || null, newest: dates[dates.length - 1] || null,
  median_window_commits: widths.length ? widths[Math.floor(widths.length / 2)] : null,
  newest_blob_recovery: Number(recovery.toFixed(4)), unreadable_samples: errors.length,
};
fs.mkdirSync(outDir, { recursive: true });
const out = { version: 1, file, earliest_possible: EARLIEST, note: 'first_seen is the date of the first SAMPLED commit that contains the route (committer date, never earlier than the sample before it). at-or-before = present in the earliest sample, true age unknown. A route removed and re-added carries the re-add window and reappeared: true.', summary, unreadable_samples: errors, routes: entries };
const errPath = path.join(outDir, 'ages-error.json'); if (fs.existsSync(errPath)) fs.unlinkSync(errPath);
console.log('build-ages: ' + JSON.stringify(summary));
if (recovery < MIN_RECOVERY) fail('newest-blob recovery ' + (recovery * 100).toFixed(1) + '% is below ' + (MIN_RECOVERY * 100) + '%: the historical extractor is broken, not publishing ages.json', { summary });
if (dates.some(d => d > new Date(Date.now() + 86400000).toISOString().slice(0, 10))) fail('a first_seen date is in the future', { summary });
fs.writeFileSync(path.join(outDir, 'ages.json'), JSON.stringify(out, null, 1) + '\n');
// make readers who navigate by TOC.md aware of the file (idempotent; a missing TOC.md is reported, not ignored)
const tocPath = path.join(outDir, 'TOC.md');
const tocLine = 'ages.json: first-seen date per route string (' + summary.routes + ' routes, ' + censored + ' only known as at-or-before ' + EARLIEST + '); an honest bound per route, see its first_seen_bound';
if (fs.existsSync(tocPath)) { const toc = fs.readFileSync(tocPath, 'utf8'); if (!toc.includes('ages.json:')) fs.writeFileSync(tocPath, toc.replace(/\n*$/, '\n') + '\n' + tocLine + '\n'); }
else console.error('build-ages: warning, no TOC.md in ' + outDir + ', ages.json not listed there');
