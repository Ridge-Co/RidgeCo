// Work awareness phase 1: acceptance tests for scripts/slice.mjs on the REAL tree.
// Run: node test/slice.test.mjs
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { Parser } from '../scripts/vendor/acorn.mjs';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const slice = (...a) => spawnSync('node', [root + 'scripts/slice.mjs', ...a], { encoding: 'utf8', cwd: root, maxBuffer: 1 << 26 });
const worker = fs.readFileSync(root + 'worker.js', 'utf8'), wl = worker.split('\n');
const ast = Parser.parse(worker, { ecmaVersion: 'latest', sourceType: 'module', locations: true });   // independent line ranges
const decl = n => ast.body.find(x => x.type === 'FunctionDeclaration' && x.id.name === n);
// splits stdout into [{header, body}]
const sections = out => out.split(/\n(?=\/\/ ==== )/).map(s => { const i = s.indexOf('\n'); return { header: s.slice(0, i), body: s.slice(i + 1).replace(/\n+$/, '') }; });

const names = ['scopeReturnToWO', 'fetchTab', 'hubTestWriteAllowed'];
const r = slice('worker.js', ...names);
t('slice of 3 named functions exits 0', r.status === 0, r.stderr.slice(0, 300));
const secs = sections(r.stdout);
t('three sections, one header each, in the order asked', secs.length === 3 && names.every((n, i) => secs[i].header.includes(n)), secs.map(s => s.header));
names.forEach((n, i) => {
  const d = decl(n), s = secs[i];
  const want = wl.slice(d.loc.start.line - 1, d.loc.end.line).join('\n');
  t(`${n}: header carries file:start-end`, s.header.includes(`worker.js:${d.loc.start.line}-${d.loc.end.line}`), s.header);
  t(`${n}: slice equals the exact text between the indexed lines`, s.body === want);
  let ok = false; try { const p = Parser.parse(s.body, { ecmaVersion: 'latest', sourceType: 'module' }); ok = p.body.length === 1 && p.body[0].id.name === n; } catch (e) { ok = false; }
  t(`${n}: slice parses on its own as a module`, ok);
});

// a method, by qualified name
const m = slice('worker.js', '_hubWorkerCore.fetch');
const ms = sections(m.stdout)[0];
let mok = false; try { Parser.parse(`({ ${ms.body} })`, { ecmaVersion: 'latest', sourceType: 'module' }); mok = true; } catch (e) { console.log(e.message); }
t('method slice (_hubWorkerCore.fetch) parses when wrapped in ({ ... })', m.status === 0 && mok && /^\s*async fetch\(/.test(ms.body));
t('a long function prints a note pointing at --route', /use --route/.test(m.stderr));

// route branch only
const rb = slice('worker.js', '--route', '/scope/return-to-wo');
const rbs = sections(rb.stdout);
t('--route prints exactly one branch for the router', rb.status === 0 && rbs.length === 1, rb.stderr);
t('--route output is only that branch (one line, handler call, no neighbouring routes)', rbs[0].body.split('\n').length === 1 && /scopeReturnToWO\(env, body\)/.test(rbs[0].body) && !/\/scope\/estimate/.test(rbs[0].body), rbs[0].body);
t('--route header names the route and the router', /route \/scope\/return-to-wo in _hubWorkerCore\.fetch/.test(rbs[0].header), rbs[0].header);
const rb2 = slice('worker.js', 'hubTestWriteAllowed', '--route', '/scope/return-to-wo');
const rb2s = sections(rb2.stdout)[0];
t('--route with a function name searches that function (hubTestWriteAllowed: a multi-line branch)', rb2.status === 0 && rb2s.body.split('\n').length > 5 && /^\s*if \(path === '\/scope\/return-to-wo'\) \{/.test(rb2s.body) && /^\s*\}\s*$/.test(rb2s.body.split('\n').pop()));
const rb3 = slice('worker.js', '--route', '/no/such/route');
t('unknown route exits non-zero with a clear message and prints nothing', rb3.status !== 0 && rb3.stdout === '' && /not found/.test(rb3.stderr), rb3.stderr);

// unknown name
const u = slice('worker.js', 'thisFunctionDoesNotExist');
t('unknown name exits non-zero', u.status !== 0, u.status);
t('unknown name prints a clear message on stderr and nothing on stdout', /no function named "thisFunctionDoesNotExist"/.test(u.stderr) && u.stdout === '', { err: u.stderr, out: u.stdout });
const u2 = slice('worker.js', 'scopeReturnToWO', 'nopeNope');
t('one unknown among known still exits non-zero (and still prints the known one)', u2.status !== 0 && /scopeReturnToWO/.test(u2.stdout) && /nopeNope/.test(u2.stderr));
t('no arguments exits non-zero with usage', slice().status !== 0);
t('missing file exits non-zero', slice('nope.js', 'x').status !== 0);

// file:start-end
const fr = slice('worker.js:1331-1333');
t('file:start-end prints exactly those lines', fr.status === 0 && sections(fr.stdout)[0].body === wl.slice(1330, 1333).join('\n') && /worker\.js:1331-1333/.test(fr.stdout.split('\n')[0]));
// an html function, absolute file lines
const h = slice('vendor.html', 'showAdminViewBar');
const hs = sections(h.stdout)[0];
let hok = false; try { Parser.parse(hs.body, { ecmaVersion: 'latest', sourceType: 'script' }); hok = true; } catch (e) { hok = false; }
const vl = fs.readFileSync(root + 'vendor.html', 'utf8').split('\n');
const hm = /vendor\.html:(\d+)-(\d+)/.exec(hs.header);
t('html slice (vendor.html showAdminViewBar) parses as a script and matches the file lines', h.status === 0 && hok && hm && hs.body === vl.slice(+hm[1] - 1, +hm[2]).join('\n'));
console.log(`\nslice: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
