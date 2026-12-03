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
// --remove (phase 2a): closed PRs are deleted from pr-touches in the same append-safe way
const rm0 = mk('rm0', { 'touches/21.json': '{"pr":21}', 'touches/22.json': '{"pr":22}', 'touches/23.json': '{"pr":23}' });
pub(['--mode', 'append', '--branch', 'rm-test', '--dir', rm0]);
const rm1 = pub(['--mode', 'append', '--branch', 'rm-test', '--remove', 'touches/21.json']);
t('--remove alone (no --dir) deletes only that file, keeps the rest, history kept', rm1.status === 0 && lsTree('rm-test').join() === 'touches/22.json,touches/23.json' && count('rm-test') === 2 && /removed=1/.test(rm1.stdout), rm1.stdout + rm1.stderr);
const rm2 = pub(['--mode', 'append', '--branch', 'rm-test', '--remove', 'touches/21.json']);
t('removing a file that is already gone is a no-op, not an error', rm2.status === 0 && /already up to date/.test(rm2.stdout) && count('rm-test') === 2, rm2.stdout + rm2.stderr);
const rm3 = pub(['--mode', 'append', '--branch', 'rm-test', '--remove', 'touches/22.json', '--remove', 'touches/23.json']);
t('several --remove in one commit; the branch can become empty without an error', rm3.status === 0 && lsTree('rm-test').filter(Boolean).length === 0 && count('rm-test') === 3, rm3.stdout + rm3.stderr);
const rm4 = mk('rm4', { 'touches/30.json': '{"pr":30}' });
pub(['--mode', 'append', '--branch', 'rm-test', '--dir', rm4]);
const rm5 = mk('rm5', { 'touches/31.json': '{"pr":31}' });
const rm6 = pub(['--mode', 'append', '--branch', 'rm-test', '--dir', rm5, '--remove', 'touches/30.json']);
t('add and remove together in one commit', rm6.status === 0 && lsTree('rm-test').join() === 'touches/31.json', lsTree('rm-test'));
for (const bad of ['worker.js', 'touches/../README', 'touches/x.json', 'touches/31.json/', '../touches/31.json', 'touches/31.json ']) {
  const b = pub(['--mode', 'append', '--branch', 'rm-test', '--remove', bad]);
  t(`refuses to remove ${JSON.stringify(bad)}`, b.status !== 0 && /refusing to remove/.test(b.stderr) && lsTree('rm-test').join() === 'touches/31.json', b.stderr);
}
t('--remove is refused in orphan mode', pub(['--mode', 'orphan', '--branch', 'x2', '--dir', rm5, '--remove', 'touches/31.json']).status !== 0);
t('append with neither --dir nor --remove is refused', pub(['--mode', 'append', '--branch', 'rm-test']).status !== 0);
const rm7 = pub(['--mode', 'append', '--branch', 'never-made', '--remove', 'touches/1.json']);
t('removing from a branch that does not exist says so and creates nothing', rm7.status === 0 && /does not exist/.test(rm7.stdout) && spawnSync('git', ['rev-parse', '--verify', 'never-made'], { cwd: bare }).status !== 0, rm7.stdout + rm7.stderr);
const rm8dry = pub(['--mode', 'append', '--branch', 'rm-test', '--remove', 'touches/31.json', '--dry-run']);
t('--remove with --dry-run pushes nothing', rm8dry.status === 0 && /DRY-RUN/.test(rm8dry.stdout) && lsTree('rm-test').join() === 'touches/31.json');
// a concurrent writer while removing: retried, the other writer's file survives
const other2 = path.join(tmp, 'other2'); sh(tmp, 'clone', '-q', '-b', 'rm-test', bare, other2);
fs.mkdirSync(other2 + '/touches', { recursive: true }); fs.writeFileSync(other2 + '/touches/40.json', '{"pr":40}'); sh(other2, 'add', '-A'); sh(other2, 'commit', '-q', '-m', 'concurrent');
const rmRace = pub(['--mode', 'append', '--branch', 'rm-test', '--remove', 'touches/31.json', '--hook-before-push', `git -C ${other2} push -q origin HEAD:rm-test`]);
t('a remove that races another writer is retried and keeps the other writer\'s file', rmRace.status === 0 && /push rejected on attempt 1/.test(rmRace.stdout) && lsTree('rm-test').join() === 'touches/40.json', rmRace.stdout + rmRace.stderr + lsTree('rm-test'));

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\nwa-publish: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
