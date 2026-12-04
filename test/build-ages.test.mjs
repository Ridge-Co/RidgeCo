// Route ages (queue #320): scripts/build-ages.mjs against a fixture git repo of known commits.
// Run: node test/build-ages.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ages-'));
const repo = path.join(tmp, 'repo'); fs.mkdirSync(repo);
const g = (env, ...a) => execFileSync('git', a, { cwd: repo, env: { ...process.env, ...env }, encoding: 'utf8' });
g({}, 'init', '-q'); g({}, 'config', 'user.email', 't@t'); g({}, 'config', 'user.name', 't'); g({}, 'config', 'commit.gpgsign', 'false');
const commit = (body, date) => { fs.writeFileSync(path.join(repo, 'worker.js'), body); g({}, 'add', 'worker.js'); g({ GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date }, 'commit', '-q', '-m', 'c ' + date); };
const A = "if (path === '/old') return 1;\n";
commit(A, '2026-07-14T10:00:00Z');
commit(A + "if (path === '/second') return 2;\n", '2026-08-01T10:00:00Z');
commit(A + "if (path === '/second') return 2;\nif (path.startsWith('/third/')) return 3;\n", '2026-09-01T10:00:00Z');
// /second is removed then re-added; '/fourth' appears last
commit(A + "if (path.startsWith('/third/')) return 3;\n", '2026-09-15T10:00:00Z');
commit(A + "if (path === '/second') return 2;\nif (path.startsWith('/third/')) return 3;\nif ('/fourth' === path) return 4;\n", '2026-10-01T10:00:00Z');
const routes = path.join(tmp, 'routes.json');
const rows = ['/old', '/second', '/third/', '/fourth'].map(r => ({ route: r, handler: 'h' }));
fs.writeFileSync(routes, JSON.stringify({ router: 'x', routes: rows.concat([{ route: '/old', handler: 'dup' }]) })); // a repeated string must count once
const run = (out, extra = []) => spawnSync('node', [root + 'scripts/build-ages.mjs', '--routes', routes, '--out', out, '--repo', repo, '--samples', '5', ...extra], { encoding: 'utf8' });
const out1 = path.join(tmp, 'o1'), out2 = path.join(tmp, 'o2');
const r1 = run(out1); t('exits 0 on the fixture', r1.status === 0, r1.stderr);
const ages = JSON.parse(fs.readFileSync(out1 + '/ages.json', 'utf8')), R = ages.routes;
t('one entry per distinct route string (4, not 5 rows)', Object.keys(R).length === 4, Object.keys(R));
t('/old is censored: at-or-before, no precision', R['/old'].censored === true && R['/old'].first_seen_bound === 'at-or-before' && R['/old'].precision_days === null && R['/old'].first_seen === '2026-07-14', R['/old']);
t('/second dated to its commit, exact', R['/second'].first_seen === '2026-08-01' && R['/second'].first_seen_bound === 'exact' && R['/second'].censored === false, R['/second']);
t('/third/ (startsWith form) dated 2026-09-01', R['/third/'].first_seen === '2026-09-01', R['/third/']);
t('/fourth (reversed equality form) dated 2026-10-01', R['/fourth'].first_seen === '2026-10-01', R['/fourth']);
t('three ordered dates among the uncensored routes', ['/second', '/third/', '/fourth'].map(r => R[r].first_seen).join() === '2026-08-01,2026-09-01,2026-10-01');
t('a route removed and re-added is flagged reappeared, others are not', R['/second'].reappeared === true && R['/old'].reappeared === false && R['/fourth'].reappeared === false, [R['/second'].reappeared, R['/old'].reappeared]);
t('summary counts censored and undated and newest-blob recovery', ages.summary.censored === 1 && ages.summary.undated === 0 && ages.summary.newest_blob_recovery === 1 && ages.summary.routes === 4, ages.summary);
t('every commit sha is a real commit and no date is in the future or before 2026-07-14', Object.values(R).every(e => /^[0-9a-f]{40}$/.test(e.commit) && e.first_seen >= '2026-07-14' && e.first_seen <= new Date().toISOString().slice(0, 10)));
const r2 = run(out2); t('deterministic: a second run is byte-identical', fs.readFileSync(out1 + '/ages.json', 'utf8') === fs.readFileSync(out2 + '/ages.json', 'utf8') && r2.status === 0);
// an undated route is null AND counted, and the newest-blob recovery gate stops a broken extractor
const routes2 = path.join(tmp, 'routes2.json'); fs.writeFileSync(routes2, JSON.stringify({ routes: rows.concat([{ route: '/ghost', handler: 'g' }]) }));
const o3 = path.join(tmp, 'o3');
const r3 = spawnSync('node', [root + 'scripts/build-ages.mjs', '--routes', routes2, '--out', o3, '--repo', repo, '--samples', '5', '--min-recovery', '0.5'], { encoding: 'utf8' });
const a3 = JSON.parse(fs.readFileSync(o3 + '/ages.json', 'utf8'));
t('a route in no sampled blob gets first_seen null with a reason, and is counted', r3.status === 0 && a3.routes['/ghost'].first_seen === null && a3.summary.undated === 1 && /never found/.test(a3.routes['/ghost'].undated_reason), a3.summary);
const o4 = path.join(tmp, 'o4');
const r4 = spawnSync('node', [root + 'scripts/build-ages.mjs', '--routes', routes2, '--out', o4, '--repo', repo, '--samples', '5'], { encoding: 'utf8' });
t('recovery below 95% exits non-zero, writes ages-error.json and NO ages.json', r4.status !== 0 && fs.existsSync(o4 + '/ages-error.json') && !fs.existsSync(o4 + '/ages.json') && /recovery/.test(fs.readFileSync(o4 + '/ages-error.json', 'utf8')));
const o5 = path.join(tmp, 'o5');
const r5 = spawnSync('node', [root + 'scripts/build-ages.mjs', '--routes', path.join(tmp, 'nope.json'), '--out', o5, '--repo', repo], { encoding: 'utf8' });
t('an unreadable routes file fails loudly with ages-error.json', r5.status !== 0 && fs.existsSync(o5 + '/ages-error.json'));
// TOC.md gets one ages line (idempotent)
const o6 = path.join(tmp, 'o6'); fs.mkdirSync(o6); fs.writeFileSync(o6 + '/TOC.md', '# TOC\n');
run(o6); run(o6);
t('TOC.md lists ages.json exactly once after two runs', (fs.readFileSync(o6 + '/TOC.md', 'utf8').match(/ages\.json:/g) || []).length === 1);
// the workflow wiring
const wf = fs.readFileSync(root + '.github/workflows/index-refresh.yml', 'utf8').split('\n').filter(l => !/^\s*#/.test(l)).join('\n');
const step = wf.slice(wf.indexOf('- name: Route ages'), wf.indexOf('- name: Publish'));
t('workflow: ages step sits between build and publish, continue-on-error, own timeout, reads the freshly built routes.json', wf.indexOf('build-index.mjs') < wf.indexOf('build-ages.mjs') && wf.indexOf('build-ages.mjs') < wf.indexOf('wa-publish.mjs') && /continue-on-error: true/.test(step) && /timeout-minutes: 10/.test(step) && /index-out\/routes\.json/.test(step));
t('workflow: still no schedule or cron', !/^\s*schedule:/m.test(wf) && !/cron:/.test(wf));
t('script never uses git blame', !/['"]blame['"]/.test(fs.readFileSync(root + 'scripts/build-ages.mjs', 'utf8')));
console.log(`\nbuild-ages: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
