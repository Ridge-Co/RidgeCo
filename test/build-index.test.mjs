// Work awareness phase 1: acceptance tests for scripts/build-index.mjs, on the REAL tree plus small fixtures.
// Run: node test/build-index.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Parser } from '../scripts/vendor/acorn.mjs';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wa-bi-'));
const run = (rootDir, out) => spawnSync('node', [root + 'scripts/build-index.mjs', '--root', rootDir, '--out', out], { encoding: 'utf8', maxBuffer: 1 << 28 });

// ---------- the real tree ----------
const out = path.join(tmp, 'real');
const r = run(root, out);
t('build-index runs on the real tree (exit 0)', r.status === 0, (r.stderr || '').slice(0, 400));
const rj = f => JSON.parse(fs.readFileSync(path.join(out, f), 'utf8'));
const codeJson = fs.readdirSync(path.join(out, 'code')).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(out, 'code', f), 'utf8')));
const recs = codeJson.flatMap(a => a.records);
const worker = fs.readFileSync(root + 'worker.js', 'utf8');
const wl = worker.split('\n');

// every top-level function declaration in worker.js, found by an INDEPENDENT parse (acorn with line locations)
const ast = Parser.parse(worker, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
const decls = ast.body.filter(n => n.type === 'FunctionDeclaration' && n.id);
t('worker.js has hundreds of top-level function declarations (sanity)', decls.length > 500, decls.length);
const wrecs = recs.filter(x => x.file === 'worker.js');
const byQ = new Map(); for (const x of wrecs) { if (!byQ.has(x.qualified)) byQ.set(x.qualified, []); byQ.get(x.qualified).push(x); }
let missing = [], wrong = [];
for (const d of decls) {
  const hit = (byQ.get(d.id.name) || []).filter(x => x.start_line === d.loc.start.line && x.end_line === d.loc.end.line);
  if (!(byQ.get(d.id.name) || []).length) missing.push(d.id.name); else if (!hit.length) wrong.push(`${d.id.name} expected ${d.loc.start.line}-${d.loc.end.line}`);
}
t('every top-level function declaration in worker.js is indexed', missing.length === 0, missing.slice(0, 10));
t('every top-level function declaration has the correct start and end line', wrong.length === 0, wrong.slice(0, 10));
// 50 random ones: re-slice the indexed lines and check the text is exactly that function
let seed = 12345; const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
let reslice = 0;
for (let i = 0; i < 50; i++) {
  const d = decls[rnd(decls.length)];
  const x = (byQ.get(d.id.name) || [])[0];
  if (!x) continue;
  const text = wl.slice(x.start_line - 1, x.end_line).join('\n');
  let ok = false;
  try { const p = Parser.parse(text, { ecmaVersion: 'latest', sourceType: 'module' }); ok = p.body.length === 1 && p.body[0].type === 'FunctionDeclaration' && p.body[0].id.name === d.id.name; } catch (e) { ok = false; }
  if (ok) reslice++; else console.log('FAIL reslice', d.id.name, x.start_line, x.end_line);
}
t('50 random functions re-sliced from the indexed lines each parse back to exactly that one function', reslice === 50, reslice);

// routes: count the router's `path === '...'` tests independently by regex over the router's lines
const rtStart = wl.findIndex(l => /^const _hubWorkerCore = \{/.test(l));
let rtEnd = rtStart + 1; while (rtEnd < wl.length && !/^\};?\s*$/.test(wl[rtEnd])) rtEnd++;
const rxCount = (wl.slice(rtStart, rtEnd + 1).join('\n').match(/path\s*===\s*'[^']*'/g) || []).length;
const routes = rj('routes.json').routes;
const mapped = routes.filter(x => x.handler !== '<inline>');
const unmapped = routes.filter(x => x.handler === '<inline>').map(x => `${x.route}@${x.router_test_line}`);
console.log(`routes: regex count in router = ${rxCount}; indexed ${routes.length}; mapped ${mapped.length}; inline ${unmapped.length}: ${unmapped.join(' ')}`);
t('every router path === test is indexed (matches an independent regex count)', routes.length === rxCount, { indexed: routes.length, regex: rxCount });
t('at least 97% of router path tests are mapped to a handler (inline ones are recorded with their line)', mapped.length / routes.length >= 0.97, { mapped: mapped.length, total: routes.length });
t('every unmapped route is recorded as <inline> with a router line', routes.every(x => x.handler === '<inline>' ? Number.isInteger(x.router_test_line) : x.handler_file === 'worker.js' && x.handler_start_line > 0));
t('a known route maps to its handler: /scope/return-to-wo -> scopeReturnToWO', routes.some(x => x.route === '/scope/return-to-wo' && x.handler === 'scopeReturnToWO'));
t('the router itself is indexed as _hubWorkerCore.fetch and is huge', wrecs.some(x => x.qualified === '_hubWorkerCore.fetch' && x.end_line - x.start_line > 1000));

// every root html page and root js file appears
const sources = rj('sources.json');
const toc = fs.readFileSync(path.join(out, 'TOC.md'), 'utf8');
const rootCode = fs.readdirSync(root).filter(f => /\.(html|js)$/.test(f) && fs.statSync(root + f).isFile());
const notIn = rootCode.filter(f => !sources.files[f]);
t('every root *.html and *.js file is in sources.json', notIn.length === 0 && rootCode.length >= 70, notIn);
const lost = rootCode.filter(f => !(sources.files[f] && sources.files[f].areas && sources.files[f].areas.length) && !toc.includes(f));
t('every root html/js file is either in an area file or named in the TOC as having no indexed functions', lost.length === 0, lost);
t('apps-script .gs files are covered', Object.keys(sources.files).filter(f => f.endsWith('.gs')).length === 4);

// sizes
const mdSizes = fs.readdirSync(path.join(out, 'code')).filter(f => f.endsWith('.md')).map(f => [f, fs.statSync(path.join(out, 'code', f)).size]);
t('every code/*.md is under 25 KB', mdSizes.every(([, s]) => s < 25000), mdSizes.filter(([, s]) => s >= 25000));
t('TOC.md is under 8 KB', fs.statSync(path.join(out, 'TOC.md')).size < 8000, fs.statSync(path.join(out, 'TOC.md')).size);
t('TOC.md says how to use the index and shows counts and build time', /How to use/.test(toc) && /Built \d{4}-\d\d-\d\dT/.test(toc) && /functions,/.test(toc));

// sources.json: blob sha for every covered file, equal to git hash-object
const paths = Object.keys(sources.files);
const hashes = execFileSync('git', ['-C', root, 'hash-object', '--stdin-paths'], { input: paths.join('\n') + '\n', encoding: 'utf8', maxBuffer: 1 << 26 }).trim().split('\n');
const badSha = paths.filter((p, i) => sources.files[p].sha !== hashes[i]);
t('sources.json has a blob sha for every covered file, equal to git hash-object', badSha.length === 0 && paths.length > 600, badSha.slice(0, 5));
t('sources.json records the main commit sha', /^[0-9a-f]{40}$/.test(String(sources.main_commit)) || process.env.GITHUB_SHA, sources.main_commit);

// other outputs
const docs = fs.readFileSync(path.join(out, 'docs.md'), 'utf8');
const ctxMd = fs.readdirSync(root + 'context').filter(f => f.endsWith('.md')).map(f => 'context/' + f).concat(fs.readdirSync(root + 'context/notes').filter(f => f.endsWith('.md')).map(f => 'context/notes/' + f));
t('docs.md lists every context/*.md and context/notes/*.md', ctxMd.every(p => docs.includes(p + ' | ')), ctxMd.filter(p => !docs.includes(p + ' | ')).slice(0, 5));
t('docs.md marks an older version superseded and the newest current', /CONTINUOUS_IMPROVEMENT_STRATEGY_v1\.0\.md \| superseded/.test(docs) && /CONTINUOUS_IMPROVEMENT_STRATEGY_v1\.2\.md \| current/.test(docs));
const tabs = rj('tabs.json');
t('tabs.json knows the main Sheet tabs', ['Work_Orders', 'Properties', 'Vendors'].every(x => (tabs[x] || []).length > 5), Object.keys(tabs).length);
const NOT_TABS = ['Commercial_Subtype', 'Card_Last4', 'Latency_ms', 'Tokens_In', 'Confirmed_Amount', 'Description', 'Notes', 'Total', 'ID', 'Status'];
t('tabs.json does not contain column names (queue #319)', NOT_TABS.every(x => !(x in tabs)), NOT_TABS.filter(x => x in tabs));
t('tabs.json tab count is sane: 40-130 (was 788 with column names mixed in; measured 97 on Dec 4 2026) (queue #319)', Object.keys(tabs).length >= 40 && Object.keys(tabs).length <= 130, Object.keys(tabs).length);
t('tests are mapped: a function named in a test file lists that test', recs.some(x => x.qualified === 'scopeReturnToWO' && x.tests.length > 0) || recs.filter(x => x.tests.length).length > 500);
t('index-out is git-ignored', /context\/index-out\//.test(fs.readFileSync(root + '.gitignore', 'utf8')));

// names.json: one-read lookup, every record present, compact, sorted, under 400 KB, prototype-safe
const namesRaw = fs.readFileSync(path.join(out, 'names.json'), 'utf8');
const nj = JSON.parse(namesRaw);
const namesBytes = Buffer.byteLength(namesRaw);
console.log(`names.json: ${namesBytes} bytes, ${Object.keys(nj.names).length} names, ${nj.areas.length} areas, ${nj.files.length} files`);
t('names.json has the compact shape {built_from, areas, files, names}', Object.keys(nj).join() === 'built_from,areas,files,names' && Array.isArray(nj.areas) && Array.isArray(nj.files), Object.keys(nj));
t('names.json is under 400 KB', namesBytes < 400 * 1024, namesBytes);
t('names.json built_from equals the main commit in sources.json', nj.built_from === sources.main_commit, [nj.built_from, sources.main_commit]);
t('names.json is compact (no whitespace between tokens) and its keys are sorted', namesRaw.trimEnd() === JSON.stringify(nj) && Object.keys(nj.names).every((k, i, a) => i === 0 || a[i - 1] < k), 'not compact or not sorted');
let namesMissing = [];
for (const a of codeJson) for (const x of a.records) {
  for (const key of new Set([x.name, x.qualified])) {
    const rows = Object.hasOwn(nj.names, key) ? nj.names[key] : [];
    const ok = rows.some(([ai, fi, s, e, k]) => nj.areas[ai] === a.area && nj.files[fi] === x.file && s === x.start_line && e === x.end_line && k === x.kind);
    if (!ok) namesMissing.push(`${key} in ${a.area}`);
  }
}
t('every record in every code/*.json appears in names.json under its name and its qualified name', namesMissing.length === 0 && recs.length > 6000, namesMissing.slice(0, 5));
t('names.json has no entry that points at a record that does not exist', Object.entries(nj.names).every(([k, rows]) => rows.every(([ai, fi, s, e]) => recs.some(x => (x.name === k || x.qualified === k) && x.file === nj.files[fi] && x.start_line === s && x.end_line === e))), 'dangling entry');
t('names.json: "constructor" really exists in the index and is an own, array-valued key', recs.some(x => x.name === 'constructor') && Object.hasOwn(nj.names, 'constructor') && Array.isArray(nj.names.constructor));
t('names.json: a name that is not in the index is not found (prototype keys never leak in)', !Object.hasOwn(nj.names, 'toString') && !Object.hasOwn(nj.names, '__proto__') && !Object.hasOwn(nj.names, 'hasOwnProperty'));
t('TOC.md reports the names.json size', new RegExp(`names\\.json: .*${(namesBytes / 1024).toFixed(1)} KB`).test(toc), toc.split('\n').filter(l => /names\.json/.test(l)));

// ---------- a small fixture: routes, tabs, docs, tests ----------
const fx = path.join(tmp, 'fx'); fs.mkdirSync(fx + '/context/notes', { recursive: true }); fs.mkdirSync(fx + '/test', { recursive: true });
fs.writeFileSync(fx + '/worker.js', `const TAB_X = 'Widgets';
async function listWidgets(env) { return await fetchTab(env, TAB_X); }
async function saveWidget(env, body) { await ensureColumns(env, 'Gadgets', ['Col_Name']); return await updateRow(env, 'Widgets', body.id, {}); }
async function loadPair(env) { return await fetchTabs(env, ['A_Tab', 'B_Tab']); }
function constructor() { return 1; }
function __proto__() { return 2; }
function toString() { return 3; }
const _hubWorkerCore = {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/widgets') return await listWidgets(env);
    if (path === '/save' || path === '/save2') { return json(await saveWidget(env, {})); }
    if (path === '/inline') { return new Response('hi'); }
    return null;
  },
};
export default { fetch(r, e) { return _hubWorkerCore.fetch(r, e); } };
`);
fs.writeFileSync(fx + '/page.html', `<html><body><script>\nfunction hello(){ return listWidgets(); }\n(function(){ function inner(){ return 1; } })();\n</script><script src="x.js"></script></body></html>\n`);
fs.writeFileSync(fx + '/sw.js', `self.addEventListener('push', function(e){ return 1; });\n`);
fs.writeFileSync(fx + '/test/widgets.test.mjs', `import x from '../worker.js'; listWidgets(); saveWidget();\n`);
fs.writeFileSync(fx + '/context/FOO_v1.0.md', '# Foo v1.0\n\nold text\n');
fs.writeFileSync(fx + '/context/FOO_v1.1.md', '# Foo v1.1\n\nnew text\n');
fs.writeFileSync(fx + '/context/notes/20261201-thing.md', '# Thing\n\n## CURRENT\n\nThe current state line.\nsecond line\n\n## Other\n\nx\n');
const fxo = path.join(tmp, 'fxo');
const r2 = run(fx, fxo);
t('fixture builds', r2.status === 0, r2.stderr);
const frt = JSON.parse(fs.readFileSync(fxo + '/routes.json', 'utf8')).routes;
t('fixture routes: handler found through json(await ...), || routes share a branch, inline recorded',
  frt.find(x => x.route === '/widgets').handler === 'listWidgets' && frt.find(x => x.route === '/save').handler === 'saveWidget' && frt.find(x => x.route === '/save2').handler === 'saveWidget' && frt.find(x => x.route === '/inline').handler === '<inline>', frt);
const ftabs = JSON.parse(fs.readFileSync(fxo + '/tabs.json', 'utf8'));
t('fixture tabs: literal, const-resolved and ensureColumns tabs', ftabs.Widgets.map(x => x.qualified).sort().join() === 'listWidgets,saveWidget' && ftabs.Gadgets.length === 1, ftabs);
t('fixture tabs: a column name passed to ensureColumns is NOT registered as a tab (queue #319)', !('Col_Name' in ftabs) && !('A' in ftabs), Object.keys(ftabs));
t('fixture tabs: fetchTabs(env, [A_Tab, B_Tab]) yields both tabs (array argument)', ftabs.A_Tab && ftabs.B_Tab && ftabs.A_Tab[0].qualified === 'loadPair' && ftabs.B_Tab[0].qualified === 'loadPair', Object.keys(ftabs));
const fx0 = JSON.parse(fs.readFileSync(fxo + '/code/worker.json', 'utf8')).records;
t('fixture calls and tests', fx0.find(x => x.name === 'listWidgets').tests.includes('widgets') && fx0.find(x => x.qualified === '_hubWorkerCore.fetch').calls.includes('listWidgets'), fx0.map(x => [x.qualified, x.calls, x.tests]));
const fnm = JSON.parse(fs.readFileSync(fxo + '/names.json', 'utf8'));
t('fixture names.json: prototype-named functions are own keys with their lines; absent names are not found',
  ['constructor', '__proto__', 'toString'].every(k => Object.hasOwn(fnm.names, k) && fnm.names[k].length === 1 && fnm.areas[fnm.names[k][0][0]] === 'worker' && fnm.files[fnm.names[k][0][1]] === 'worker.js') && !Object.hasOwn(fnm.names, 'valueOf') && fnm.names.listWidgets[0][4] === 'function', Object.keys(fnm.names));
t('fixture names.json: the key is the plain text "__proto__" in the file (hand-written, not an object assignment)', fs.readFileSync(fxo + '/names.json', 'utf8').includes('"__proto__":[['));
const fh = JSON.parse(fs.readFileSync(fxo + '/code/html-page.json', 'utf8')).records;
t('fixture html: top-level and IIFE functions get absolute file line numbers', fh.find(x => x.name === 'hello').start_line === 2 && fh.find(x => x.name === 'inner').start_line === 3, fh.map(x => [x.name, x.start_line]));
t('fixture root js callback is indexed', JSON.parse(fs.readFileSync(fxo + '/code/root-js.json', 'utf8')).records.some(x => x.qualified === "self.addEventListener('push')"));
const fdocs = fs.readFileSync(fxo + '/docs.md', 'utf8');
t('fixture docs: version supersede, CURRENT line taken verbatim, date from name',
  /FOO_v1\.0\.md \| superseded/.test(fdocs) && /FOO_v1\.1\.md \| current/.test(fdocs) && /20261201-thing\.md \| current \| 2026-12-01 \| Thing \| The current state line\./.test(fdocs), fdocs);

// ---------- a parse failure fails the run, names the file, and writes nothing ----------
const bad = path.join(tmp, 'bad'); fs.mkdirSync(bad);
fs.writeFileSync(bad + '/worker.js', 'function ok() { return 1; }\nexport default {};\n');
fs.writeFileSync(bad + '/broken.html', '<html><script>\nfunction nope( {\n</script></html>\n');
const bo = path.join(tmp, 'bad-out');
const r3 = run(bad, bo);
t('a deliberately broken fixture file makes build-index exit non-zero', r3.status !== 0, r3.status);
t('the failure names the file and the error', /broken\.html/.test(r3.stderr) && /parse error/i.test(r3.stderr), r3.stderr.slice(0, 300));
t('a failed run writes no index (previous output is left alone)', !fs.existsSync(bo));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\nbuild-index: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
