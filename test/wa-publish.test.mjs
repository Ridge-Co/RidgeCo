// Work awareness phase 1: scripts/wa-publish.mjs against a local bare "remote" (guards: right branch, index-data is force-pushed as ONE commit,
// pr-touches is append-only with retry and never loses another PR's file). Run: node test/wa-publish.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wa-pub-'));
const sh = (cwd, ...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd, encoding: 'utf8' }).trim();
const bare = path.join(tmp, 'remote.git'); fs.mkdirSync(bare); sh(bare, 'init', '-q', '--bare', '-b', 'main');
const work = path.join(tmp, 'work'); sh(tmp, 'clone', '-q', bare, work);
fs.writeFileSync(work + '/README', 'x'); sh(work, 'add', '-A'); sh(work, 'commit', '-q', '-m', 'init'); sh(work, 'push', '-q', 'origin', 'HEAD:main');
const mainBefore = sh(bare, 'rev-parse', 'main');
const pub = (args) => spawnSync('node', [root + 'scripts/wa-publish.mjs', '--repo', work, ...args], { encoding: 'utf8' });
const mk = (name, files) => { const d = path.join(tmp, name); for (const [f, c] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true }); fs.writeFileSync(path.join(d, f), c); } return d; };
const lsTree = br => sh(bare, 'ls-tree', '-r', '--name-only', br).split('\n').sort();
const count = br => +sh(bare, 'rev-list', '--count', br);

// index-data: orphan, force, single commit
const d1 = mk('i1', { 'TOC.md': 'one', 'code/a.md': 'a' });
const p1 = pub(['--mode', 'orphan', '--branch', 'index-data', '--dir', d1]);
t('orphan publish succeeds and names the target branch in its log line', p1.status === 0 && /target=origin refs\/heads\/index-data \(force\)/.test(p1.stdout), p1.stderr + p1.stdout);
t('index-data holds exactly the generated files', lsTree('index-data').join() === 'TOC.md,code/a.md');
const d2 = mk('i2', { 'TOC.md': 'two' });
const p2 = pub(['--mode', 'orphan', '--branch', 'index-data', '--dir', d2]);
t('second publish replaces the content (old files gone) and leaves ONE commit, no history', p2.status === 0 && lsTree('index-data').join() === 'TOC.md' && count('index-data') === 1, count('index-data'));
t('main was never touched', sh(bare, 'rev-parse', 'main') === mainBefore);
t('the working tree of the checked-out repo was not touched', fs.readdirSync(work).filter(f => f !== '.git').join() === 'README' && sh(work, 'status', '--porcelain') === '');

// dry run pushes nothing but prints the target
const dr = pub(['--mode', 'orphan', '--branch', 'dry-branch', '--dir', d1, '--dry-run']);
t('dry run prints the target and pushes nothing', dr.status === 0 && /refs\/heads\/dry-branch/.test(dr.stdout) && /DRY-RUN/.test(dr.stdout) && spawnSync('git', ['rev-parse', '--verify', 'dry-branch'], { cwd: bare }).status !== 0);
t('refuses to publish to main / staging', pub(['--mode', 'orphan', '--branch', 'main', '--dir', d1]).status !== 0 && pub(['--mode', 'append', '--branch', 'staging', '--dir', d1]).status !== 0 && sh(bare, 'rev-parse', 'main') === mainBefore);
t('empty or missing dir exits non-zero', pub(['--mode', 'orphan', '--branch', 'x', '--dir', path.join(tmp, 'nope')]).status !== 0);

// pr-touches: append-only
const t1 = mk('t1', { 'touches/1.json': '{"pr":1}' });
const a1 = pub(['--mode', 'append', '--branch', 'pr-touches', '--dir', t1]);
t('first append creates the branch', a1.status === 0 && lsTree('pr-touches').join() === 'touches/1.json' && /refs\/heads\/pr-touches \(no force\)/.test(a1.stdout), a1.stderr + a1.stdout);
const t2 = mk('t2', { 'touches/2.json': '{"pr":2}' });
const a2 = pub(['--mode', 'append', '--branch', 'pr-touches', '--dir', t2]);
t('second append keeps PR 1 and adds PR 2 on top (history kept)', a2.status === 0 && lsTree('pr-touches').join() === 'touches/1.json,touches/2.json' && count('pr-touches') === 2);
const t1b = mk('t1b', { 'touches/1.json': '{"pr":1,"v":2}' });
pub(['--mode', 'append', '--branch', 'pr-touches', '--dir', t1b]);
t('re-publishing the same PR overwrites only its own file', sh(bare, 'show', 'pr-touches:touches/1.json') === '{"pr":1,"v":2}' && sh(bare, 'show', 'pr-touches:touches/2.json') === '{"pr":2}');
const same = pub(['--mode', 'append', '--branch', 'pr-touches', '--dir', t1b]);
t('publishing identical content again is a no-op, not an error', same.status === 0 && /already up to date/.test(same.stdout) && count('pr-touches') === 3);

// race: another writer pushes between our fetch and our push -> retry succeeds and keeps both
const other = path.join(tmp, 'other'); sh(tmp, 'clone', '-q', '-b', 'pr-touches', bare, other);
fs.mkdirSync(other + '/touches', { recursive: true }); fs.writeFileSync(other + '/touches/9.json', '{"pr":9}'); sh(other, 'add', '-A'); sh(other, 'commit', '-q', '-m', 'concurrent');
const t3 = mk('t3', { 'touches/3.json': '{"pr":3}' });
const race = pub(['--mode', 'append', '--branch', 'pr-touches', '--dir', t3, '--hook-before-push', `git -C ${other} push -q origin HEAD:pr-touches`]);
t('a concurrent push is detected and retried (attempt 2 succeeds)', race.status === 0 && /push rejected on attempt 1/.test(race.stdout) && /attempt 2\/5/.test(race.stdout), race.stdout + race.stderr);
t('after the race the branch has PR 1, 2, 3 and the concurrent writer\'s PR 9 (nothing overwritten)', lsTree('pr-touches').join() === 'touches/1.json,touches/2.json,touches/3.json,touches/9.json', lsTree('pr-touches'));
// the push never force-overwrites: with max-tries 1 and a race it fails loudly
const t4 = mk('t4', { 'touches/4.json': '{"pr":4}' });
fs.writeFileSync(other + '/touches/10.json', '{"pr":10}'); sh(other, 'add', '-A'); sh(other, 'commit', '-q', '-m', 'concurrent 2');
sh(other, 'pull', '-q', '--rebase', 'origin', 'pr-touches');
const lose = pub(['--mode', 'append', '--branch', 'pr-touches', '--dir', t4, '--max-tries', '1', '--hook-before-push', `git -C ${other} push -q origin HEAD:pr-touches`]);
t('out of tries fails loudly (exit 1) and leaves the other writer\'s file in place', lose.status === 1 && /could not push to pr-touches after 1 attempts/.test(lose.stderr) && lsTree('pr-touches').includes('touches/10.json'), lose.stderr);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\nwa-publish: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
