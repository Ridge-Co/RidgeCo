#!/usr/bin/env node
// Work awareness phase 1: builds the always-current code index (no AI, plain node, only the vendored acorn).
//   node scripts/build-index.mjs [--out <dir>] [--root <repo root>]
// Default --out is context/index-out/ (git-ignored). The index-refresh workflow writes it to the `index-data` branch instead.
// Any parse failure in any covered file fails the whole run (exit 1) with the file and error. Nothing is skipped and nothing is
// written until every file has been parsed, so a failed run never leaves a half-built index behind.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { REPO_ROOT, fileKind, parseUnits, inventory, enrich, routeTests, gitBlobSha, lineStarts } from './wa-lib.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 && args[i + 1] ? args[i + 1] : d; };
const ROOT = path.resolve(opt('--root', REPO_ROOT));
const OUT = path.resolve(opt('--out', path.join(ROOT, 'context/index-out')));
const MD_LIMIT = 22000;        // bytes per code/*.md chunk (the hard ceiling checked by the test is 25,000)
const BIG_FN_LINES = 300;      // functions at least this long get their `path === '/x'` branches recorded
const t0 = Date.now();

function fail(msg) { console.error('build-index FAILED: ' + msg); process.exit(1); }

// ---------- file discovery ----------
const rd = d => { try { return fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }); } catch { return []; } };
const rootFiles = rd('.').filter(e => e.isFile()).map(e => e.name).sort();
const codeFiles = [];
if (rootFiles.includes('worker.js')) codeFiles.push({ file: 'worker.js', group: 'worker' });
for (const f of rootFiles) if (/\.html?$/i.test(f)) codeFiles.push({ file: f, group: 'html' });
for (const f of rootFiles) if (/\.js$/.test(f) && f !== 'worker.js') codeFiles.push({ file: f, group: 'root-js' });
(function gs(dir) {
  for (const e of rd(dir).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = dir + '/' + e.name;
    if (e.isDirectory()) gs(p); else if (/\.gs$/.test(e.name)) codeFiles.push({ file: p, group: 'apps-script' });
  }
})('apps-script');
const testFiles = rd('test').filter(e => e.isFile() && /\.test\.mjs$/.test(e.name)).map(e => 'test/' + e.name).sort();
const docFiles = [...rd('context').filter(e => e.isFile() && /\.md$/.test(e.name)).map(e => 'context/' + e.name).sort(),
                  ...rd('context/notes').filter(e => e.isFile() && /\.md$/.test(e.name)).map(e => 'context/notes/' + e.name).sort()];
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

// ---------- parse everything (collect ALL failures, then fail) ----------
const parsed = [], failures = [];
for (const c of codeFiles) {
  const text = read(c.file);
  try {
    const units = parseUnits(c.file, text);
    const inv = inventory(c.file, text, units);
    parsed.push({ ...c, text, units, ...inv });
  } catch (e) { failures.push(`${c.file}: ${e.message}`); }
}
if (failures.length) fail('parse failure in ' + failures.length + ' file(s):\n  ' + failures.join('\n  '));

// ---------- global tables ----------
const consts = new Map();
for (const p of parsed) for (const [k, v] of p.consts) if (!consts.has(k)) consts.set(k, v);
const topNames = new Set();
for (const p of parsed) for (const r of p.recs) if (r.qualified === r.name) topNames.add(r.name);

// test mentions
const testTokens = testFiles.map(f => ({ name: path.basename(f).replace(/\.test\.mjs$/, ''), toks: new Set(read(f).match(/[A-Za-z_$][\w$]*/g) || []) }));
const testsFor = r => {
  const hit = [];
  const dotted = r.qualified !== r.name;
  const obj = dotted ? r.qualified.split('.')[0] : null;
  for (const t of testTokens) if (t.toks.has(r.name) && (!dotted || t.toks.has(obj))) hit.push(t.name);
  return hit;
};

// ---------- enrich every record ----------
const knownTabs = new Set();
let allRecs = [];
for (const p of parsed) {
  for (const r of p.recs) {
    r.file = p.file;
    const big = (r.end_line - r.start_line + 1) >= BIG_FN_LINES || (r.file === 'worker.js' && r.qualified === '_hubWorkerCore.fetch');
    const ifs = enrich(r, consts, big);
    r._ifs = big ? ifs : null; r._starts = p.starts;
    for (const t of r.tabsExplicit) knownTabs.add(t);
    allRecs.push(r);
  }
}
const routerRec = allRecs.find(r => r.file === 'worker.js' && r.qualified === '_hubWorkerCore.fetch');
if (!routerRec && parsed.some(p => p.file === 'worker.js')) fail('could not find the router _hubWorkerCore.fetch in worker.js (the index depends on it)');
for (const r of allRecs) {
  const tabs = new Set(r.tabsExplicit);
  for (const t of r.tabCand) if (knownTabs.has(t)) tabs.add(t);
  r.tabs = [...tabs].sort();
  r.callsOut = [...r.calls].filter(c => topNames.has(c) && c !== r.name);
  r.tests = testsFor(r);
  r.routes = []; r.branches = [];
  if (r._ifs) {
    const isRouter = r === routerRec;
    const rt = routeTests(r, r._ifs, r._starts, topNames, isRouter);
    if (isRouter) r.routes = rt;
    else r.branches = rt.map(x => ({ route: x.route, start_line: x.start_line, end_line: x.end_line }));
  }
  delete r._ifs; delete r._starts;
}

// ---------- areas ----------
const mdLine = r => {
  let s = `${r.qualified}  L${r.start_line}-${r.end_line}  ${r.kind}${r.async ? ' async' : ''}`;
  if (r === routerRec) s += `  routes: ${r.routes.length} (see routes.md)`;
  else if (r.branches.length) s += `  route-branches: ${r.branches.length} (slice --route)`;
  if (r.tabs.length) s += `  tabs: ${r.tabs.join(', ')}`;
  if (r.callsOut.length) s += `  calls: ${r.callsOut.slice(0, 12).join(', ')}${r.callsOut.length > 12 ? ` (+${r.callsOut.length - 12})` : ''}`;
  if (r.tests.length) s += `  tests: ${r.tests.slice(0, 4).join(', ')}${r.tests.length > 4 ? ` (+${r.tests.length - 4})` : ''}`;
  return s;
};
const jsonRec = r => {
  const o = { name: r.name, qualified: r.qualified, file: r.file, start_line: r.start_line, end_line: r.end_line, kind: r.kind };
  if (r.async) o.async = true;
  if (r.block) o.block = r.block;
  o.routes = r.routes; if (r.branches.length) o.route_branches = r.branches;
  o.tabs = r.tabs; o.calls = r.callsOut; o.tests = r.tests;
  return o;
};
function chunk(recs) {
  const chunks = []; let cur = [], size = 0, lastFile = null;
  for (const r of recs) {
    const line = mdLine(r);
    const extra = (r.file !== lastFile ? r.file.length + 6 : 0);
    if (cur.length && size + line.length + extra + 2 > MD_LIMIT) { chunks.push(cur); cur = []; size = 0; lastFile = null; }
    if (r.file !== lastFile) { size += r.file.length + 6; lastFile = r.file; }
    cur.push(r); size += line.length + 2;
  }
  if (cur.length) chunks.push(cur);
  return chunks;
}
const areas = [];   // {name, recs, files}
const byFile = f => allRecs.filter(r => r.file === f);
const addAreas = (base, recs) => {
  const cs = chunk(recs);
  cs.forEach((c, i) => areas.push({ name: cs.length > 1 ? `${base}-${i + 1}` : base, recs: c }));
};
addAreas('worker', allRecs.filter(r => r.file === 'worker.js').sort((a, b) => a.start_line - b.start_line));
const noFunctions = [];
for (const p of parsed.filter(p => p.group === 'html')) {
  const rs = byFile(p.file).sort((a, b) => a.start_line - b.start_line);
  if (!rs.length) { noFunctions.push(p.file); continue; }
  addAreas('html-' + p.file.replace(/\.html?$/i, ''), rs);
}
for (const p of parsed.filter(p => p.group === 'root-js')) if (!byFile(p.file).length) noFunctions.push(p.file);
addAreas('root-js', allRecs.filter(r => parsed.find(p => p.file === r.file).group === 'root-js').sort((a, b) => a.file.localeCompare(b.file) || a.start_line - b.start_line));
for (const p of parsed.filter(p => p.group === 'apps-script')) if (!byFile(p.file).length) noFunctions.push(p.file);
addAreas('apps-script', allRecs.filter(r => parsed.find(p => p.file === r.file).group === 'apps-script').sort((a, b) => a.file.localeCompare(b.file) || a.start_line - b.start_line));

const files = new Map();   // relative path -> content of every generated file
const areaMeta = [];
for (const a of areas) {
  const fl = [...new Set(a.recs.map(r => r.file))];
  const lo = Math.min(...a.recs.map(r => r.start_line)), hi = Math.max(...a.recs.map(r => r.end_line));
  let md = `# ${a.name} - ${fl.join(', ')}${fl.length === 1 ? ` lines ${lo}-${hi}` : ''}\n`;
  md += `One line per function: name, line range, kind, tabs, calls (top-level names), tests that mention it. Slice code: node scripts/slice.mjs <file> <name>\n\n`;
  let lastFile = null;
  for (const r of a.recs) {
    if (fl.length > 1 && r.file !== lastFile) { md += `\n## ${r.file}\n`; lastFile = r.file; }
    md += mdLine(r) + '\n';
  }
  files.set(`code/${a.name}.md`, md);
  files.set(`code/${a.name}.json`, JSON.stringify({ area: a.name, files: fl, lines: [lo, hi], records: a.recs.map(jsonRec) }, null, 0) + '\n');
  a.files = fl; a.lo = lo; a.hi = hi; a.mdBytes = Buffer.byteLength(md);
  areaMeta.push({ name: a.name, files: fl, lo, hi, md_bytes: a.mdBytes, count: a.recs.length });
}

// ---------- routes ----------
const byQual = new Map(); for (const r of allRecs) if (r.file === 'worker.js' && !byQual.has(r.qualified)) byQual.set(r.qualified, r);
const routeRows = routerRec ? routerRec.routes.map(x => {
  const h = x.handler === '<inline>' ? null : byQual.get(x.handler);
  return { route: x.route, handler: x.handler, handler_file: h ? h.file : null, handler_start_line: h ? h.start_line : null, handler_end_line: h ? h.end_line : null,
           router_test_line: x.line, router_branch: [x.start_line, x.end_line], ...(x.not_in_if ? { not_in_if: true } : {}) };
}) : [];
files.set('routes.json', JSON.stringify({ router: routerRec ? `worker.js:${routerRec.start_line}-${routerRec.end_line} (${routerRec.qualified})` : null, routes: routeRows }, null, 0) + '\n');
const sortedRoutes = [...routeRows].sort((a, b) => a.route.localeCompare(b.route) || a.router_test_line - b.router_test_line);
files.set('routes.md', `# Routes (${routeRows.length} \`path === '...'\` tests in the router ${routerRec ? routerRec.qualified : ''})\n` +
  `route -> handler  handler lines  | router branch lines. '<inline>' = handled inside the router branch itself (slice it with: node scripts/slice.mjs worker.js --route <route>).\n\n` +
  sortedRoutes.map(r => `${r.route} -> ${r.handler}  ${r.handler_file ? `${r.handler_file}:${r.handler_start_line}-${r.handler_end_line}` : '-'}  | router ${r.router_branch[0]}-${r.router_branch[1]}`).join('\n') + '\n');

// ---------- tabs ----------
const tabMap = new Map();
for (const r of allRecs) for (const t of r.tabs) { if (!tabMap.has(t)) tabMap.set(t, []); tabMap.get(t).push(r); }
const tabNames = [...tabMap.keys()].sort();
files.set('tabs.json', JSON.stringify(Object.fromEntries(tabNames.map(t => [t, tabMap.get(t).map(r => ({ qualified: r.qualified, file: r.file, start_line: r.start_line, end_line: r.end_line }))])), null, 0) + '\n');
files.set('tabs.md', `# Sheet tabs -> functions that touch them (${tabNames.length} tabs)\nA tab is "touched" when its name is a string literal (or a top-level const holding one) passed to fetchTab / fetchTabs / ensureColumns / updateRow / addRow / sheetsRequest ranges, or to another call alongside a known tab name.\n\n` +
  tabNames.map(t => `## ${t} (${tabMap.get(t).length})\n` + tabMap.get(t).map(r => `${r.qualified}  ${r.file}:${r.start_line}-${r.end_line}`).join('\n')).join('\n\n') + '\n');

// ---------- docs ----------
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const pad = n => String(n).padStart(2, '0');
function docDate(name, text) {
  let m = /^(\d{4})(\d{2})(\d{2})-/.exec(name); if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  const head = text.split('\n').slice(0, 15).join('\n');
  m = /\b(20\d\d-\d\d-\d\d)\b/.exec(head); if (m) return m[1];
  m = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (\d{1,2})(?:st|nd|rd|th)?,? (20\d\d)\b/i.exec(head);
  if (m) return `${m[3]}-${pad(MONTHS[m[1].toLowerCase()])}-${pad(+m[2])}`;
  m = /-(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)(\d{1,2})\.md$/i.exec(name);
  if (m) return `2026-${pad(MONTHS[m[1].toLowerCase()])}-${pad(+m[2])}~`;     // year assumed 2026 (marked with ~)
  return '';
}
function docOneLine(text) {
  const lines = text.split('\n');
  const pick = (i, stopAtHeading) => {
    for (; i < lines.length; i++) {
      const l = lines[i].trim();
      if (!l) continue;
      if (/^#{1,6}\s/.test(l)) { if (stopAtHeading) return ''; continue; }
      if (/^(---|\*\*\*|<!--|```)/.test(l)) continue;
      return l.length > 240 ? l.slice(0, 237) + '...' : l;
    }
    return '';
  };
  const ci = lines.findIndex(l => /^##\s+CURRENT\b/.test(l));
  return (ci >= 0 && pick(ci + 1, true)) || pick(0, false);
}
const archiveList = new Set((fs.existsSync(path.join(ROOT, 'context/archive-list.txt')) ? read('context/archive-list.txt').split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#')) : []));
const docInfo = docFiles.map(f => {
  const text = read(f), name = path.basename(f);
  const tm = /^#{1,6}\s+(.+)$/m.exec(text);
  const vm = /_v(\d+)\.(\d+)\.md$/.exec(name);
  const base = name.replace(/^\d{8}-/, '').replace(/_v\d+\.\d+\.md$/, '.md');
  return { path: f, name, title: tm ? tm[1].trim() : name, date: docDate(name, text), line: docOneLine(text), ver: vm ? [+vm[1], +vm[2]] : [0, 0], base, dir: path.dirname(f) };
});
for (const d of docInfo) {
  const peers = docInfo.filter(o => o !== d && o.dir === d.dir && o.base === d.base);
  const higher = peers.some(o => o.ver[0] > d.ver[0] || (o.ver[0] === d.ver[0] && o.ver[1] > d.ver[1]) ||
    (o.ver[0] === d.ver[0] && o.ver[1] === d.ver[1] && o.name.slice(0, 8) > d.name.slice(0, 8) && /^\d{8}-/.test(d.name) && /^\d{8}-/.test(o.name)));
  d.status = (higher || archiveList.has(d.path)) ? 'superseded' : 'current';
}
files.set('docs.md', `# Context docs (${docInfo.length} files: context/*.md and context/notes/*.md)\npath | status | date | title | first line (verbatim, from the "## CURRENT" paragraph when there is one)\nsuperseded = a higher version of the same base name exists, or the path is in context/archive-list.txt (optional file). Date with ~ = year assumed.\n\n` +
  docInfo.map(d => `${d.path} | ${d.status} | ${d.date || '-'} | ${d.title} | ${d.line || '-'}`).join('\n') + '\n');

// ---------- sources.json ----------
let commit = process.env.GITHUB_SHA || null;
try { commit = execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(); } catch (e) { if (!commit) console.error('build-index warning: could not read the git commit sha (' + e.message.split('\n')[0] + ')'); }
const areasOfFile = new Map(); for (const a of areas) for (const f of a.files) { if (!areasOfFile.has(f)) areasOfFile.set(f, []); areasOfFile.get(f).push(a.name); }
const src = {};
const addSrc = (f, kind) => { src[f] = { sha: gitBlobSha(fs.readFileSync(path.join(ROOT, f))), kind, ...(areasOfFile.has(f) ? { areas: areasOfFile.get(f) } : {}) }; };
for (const c of codeFiles) addSrc(c.file, 'code');
for (const f of testFiles) addSrc(f, 'test');
for (const f of docFiles) addSrc(f, 'doc');
const builtAt = new Date().toISOString();
files.set('sources.json', JSON.stringify({ main_commit: commit, built_at: builtAt, note: 'Staleness is decided per file: compare a file\'s current git blob sha with files[path].sha. Never use main_commit to decide.', files: src }, null, 1) + '\n');

// ---------- names.json (one name -> where it lives, so a lookup by name needs one read instead of one per area file) ----------
// Compact form: areas[] and files[] are index tables; each entry is [areaIdx, fileIdx, start_line, end_line, kind]. Keyed by `name` and, when it differs, `qualified`.
// Built in a Map and written by hand, sorted by key, so names like "constructor" or "__proto__" can never hit an object prototype.
const nameAreas = areas.map(a => a.name);
const nameFiles = [...new Set(areas.flatMap(a => a.recs.map(r => r.file)))].sort();
const nameMap = new Map();
areas.forEach((a, ai) => {
  for (const r of a.recs) {
    const row = [ai, nameFiles.indexOf(r.file), r.start_line, r.end_line, r.kind];
    for (const k of new Set([r.name, r.qualified])) { if (!nameMap.has(k)) nameMap.set(k, []); nameMap.get(k).push(row); }
  }
});
const nameKeys = [...nameMap.keys()].sort((x, y) => (x < y ? -1 : x > y ? 1 : 0));
for (const k of nameKeys) nameMap.get(k).sort((x, y) => x[0] - y[0] || x[1] - y[1] || x[2] - y[2]);
const namesJson = `{"built_from":${JSON.stringify(commit)},"areas":${JSON.stringify(nameAreas)},"files":${JSON.stringify(nameFiles)},"names":{` +
  nameKeys.map(k => JSON.stringify(k) + ':' + JSON.stringify(nameMap.get(k))).join(',') + '}}\n';
files.set('names.json', namesJson);
const NAMES_LIMIT = 400 * 1024;
if (Buffer.byteLength(namesJson) >= NAMES_LIMIT) fail(`names.json is ${Buffer.byteLength(namesJson)} bytes, over the ${NAMES_LIMIT} byte limit`);

// ---------- TOC ----------
const kb = n => (n / 1024).toFixed(1);
const nFn = allRecs.length, nRoutes = routeRows.length, nInline = routeRows.filter(r => r.handler === '<inline>').length;
let toc = `# Code index TOC (generated, do not edit)\n`;
toc += `Built ${builtAt} from main ${commit ? commit.slice(0, 10) : 'unknown'} in ${((Date.now() - t0) / 1000).toFixed(1)}s. ${nFn} functions, ${nRoutes} routes (${nRoutes - nInline} mapped, ${nInline} inline), ${tabNames.length} tabs, ${docInfo.length} docs, ${testFiles.length} test files.\n\n`;
toc += `## How to use (read this file first, then only what you need)\n`;
toc += `1. Find a function: grep its name in code/*.md (name, line range, tabs, calls, tests). Find a route: grep routes.md. Find a tab: tabs.md. Find a doc: docs.md.\n`;
toc += `2. Read the code: node scripts/slice.mjs worker.js <name> [<name>...]  (also file:start-end, _hubWorkerCore.fetch, or --route /path for a big router branch).\n`;
toc += `3. Never load worker.js (4 MB) or index.html (1.5 MB) whole. Line numbers here are from the build; if a file's blob sha in sources.json differs from the file now, re-run: node scripts/build-index.mjs\n`;
toc += `4. Same data as .json beside each .md. Which files this index covers, with blob shas: sources.json (staleness is per file, not per commit).\n`;
toc += `5. names.json: one-read name lookup ({built_from, areas[], files[], names:{name:[[areaIdx,fileIdx,start,end,kind],...]}}), ${kb(Buffer.byteLength(namesJson))} KB, ${nameKeys.length} names.\n\n`;
toc += `## Area files (code/<area>.md, KB of md, source lines)\n`;
for (const a of areaMeta) toc += `${a.name}: ${a.files.length === 1 ? a.files[0] + ' ' + a.lo + '-' + a.hi : a.files.length + ' files'}, ${a.count} fn, ${kb(a.md_bytes)}KB\n`;
toc += `\n## Source map (file -> area files)\n`;
const mapLines = new Map();
for (const [f, as] of areasOfFile) { if (f.endsWith('worker.js')) continue; mapLines.set(f, as.join(',')); }
const grouped = new Map();
for (const [f, a] of mapLines) { if (!grouped.has(a)) grouped.set(a, []); grouped.get(a).push(f); }
toc += `worker.js -> ${areas.filter(a => a.files.includes('worker.js')).map(a => a.name).join(', ')}\n`;
for (const [a, fs2] of grouped) { if (/^(root-js|apps-script)/.test(a)) toc += `${fs2.length > 6 ? fs2.length + ' files' : fs2.join(', ')} -> ${a}\n`; }
const htmlPages = parsed.filter(p => p.group === 'html').map(p => p.file);
toc += `html pages with functions: ${htmlPages.filter(f => areasOfFile.has(f)).map(f => f.replace(/\.html?$/, '')).join(' ')} (area = html-<page>[-n])\n`;
toc += `html/js/gs files with no indexed functions: ${noFunctions.join(' ') || 'none'}\n`;
toc += `context docs -> docs.md; tests -> the "tests:" field of each function (names that appear in test/*.test.mjs); routes -> routes.md; tabs -> tabs.md\n`;
files.set('TOC.md', toc);

// ---------- write (only now, after everything succeeded) ----------
fs.rmSync(path.join(OUT, 'code'), { recursive: true, force: true });
for (const f of ['routes.json', 'routes.md', 'tabs.json', 'tabs.md', 'docs.md', 'TOC.md', 'sources.json', 'names.json']) fs.rmSync(path.join(OUT, f), { force: true });
for (const [rel, content] of files) { const p = path.join(OUT, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, content); }
console.log(`build-index: ${nFn} functions, ${nRoutes} routes (${nRoutes - nInline} mapped, ${nInline} inline), ${tabNames.length} tabs, ${docInfo.length} docs, ${areas.length} area files -> ${OUT} (TOC.md ${Buffer.byteLength(toc)} bytes) in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
