// Work awareness phase 2a: honest conflict labels in touches/<pr>.json (clean | conflict | pre_existing | both | error, plus conflicts_with_main
// and caused_by_this_pr) on a temp git repo where main has MOVED since the PRs branched. Run: node test/pr-touches-labels.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wa-lab-'));
const repo = path.join(tmp, 'repo'); fs.mkdirSync(repo);
const g = (...a) => execFileSync('git', ['-C', repo, '-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { encoding: 'utf8' }).trim();
const body = (first) => `${first}\nline two\nline three\nline four\n`;
const put = (f, c) => fs.writeFileSync(path.join(repo, f), c);
g('init', '-q', '-b', 'main');
for (const f of ['a.txt', 'b.txt', 'd.txt', 'e.txt', 'f.txt']) put(f, body('base'));
g('add', '-A'); g('commit', '-q', '-m', 'base');
const B0 = g('rev-parse', 'HEAD');
// PRs branch from B0 (before main moved)
const branch = (name, edits) => { g('checkout', '-q', '-b', name, B0); for (const [f, c] of Object.entries(edits)) put(f, body(c)); g('add', '-A'); g('commit', '-q', '-m', name); const sha = g('rev-parse', 'HEAD'); g('checkout', '-q', 'main'); return sha; };
const T  = branch('this-pr', { 'a.txt': 'this A', 'b.txt': 'this B', 'd.txt': 'this D' });   // conflicts with main on a.txt and b.txt
const P1 = branch('p1-clean', { 'e.txt': 'p1 E' });                                         // nothing in common
const P2 = branch('p2-conflict', { 'd.txt': 'p2 D' });                                      // collides with T on d.txt only; clean against main
const P3 = branch('p3-pre', { 'a.txt': 'p3 A' });                                           // collides with T on a.txt, which main also changed
const P4 = branch('p4-both', { 'b.txt': 'p4 B', 'd.txt': 'p4 D' });                          // b.txt (main conflict) and d.txt (new)
const P5 = branch('p5-main-only', { 'f.txt': 'p5 F' });                                      // clean pair
// main moves on: changes a.txt and b.txt line 1
put('a.txt', body('main A')); put('b.txt', body('main B')); g('add', '-A'); g('commit', '-q', '-m', 'main moves');
const M = g('rev-parse', 'HEAD');
const other = (number, sha, ref) => ({ number, head_sha: sha, head_ref: ref, base_ref: 'main' });
const others = [other(1, P1, 'p1'), other(2, P2, 'p2'), other(3, P3, 'p3'), other(4, P4, 'p4'), other(5, P5, 'p5'), other(6, 'deadbeefdeadbeefdeadbeefdeadbeefdeadbeef', 'p6')];
const of = path.join(tmp, 'others.json'); fs.writeFileSync(of, JSON.stringify(others));
const run = (headSha, pr, extra = []) => {
  const outDir = path.join(tmp, 'out' + pr);
  const r = spawnSync('node', [root + 'scripts/pr-touches.mjs', '--repo', repo, '--base', M, '--head', headSha, '--pr', String(pr), '--head-ref', 'this-pr', '--base-ref', 'main', '--others', of, '--out', outDir, ...extra], { encoding: 'utf8' });
  const f = path.join(outDir, 'touches', `${pr}.json`);
  return { r, j: fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null };
};
const { r, j } = run(T, 100);
t('script runs', r.status === 0 && j, r.stderr);
const by = n => j.trial_merges.find(x => x.number === n);
t('this PR conflicts with main: conflicts_with_main lists exactly a.txt and b.txt', JSON.stringify(j.conflicts_with_main) === '["a.txt","b.txt"]', j.conflicts_with_main);
t('clean: pair merges, no files, caused_by_this_pr empty', by(1).result === 'clean' && by(1).conflicted_files.length === 0 && by(1).caused_by_this_pr.length === 0, by(1));
t('conflict: the two PRs collide on d.txt, which neither conflicts with main on', by(2).result === 'conflict' && by(2).conflicted_files.join() === 'd.txt' && by(2).conflicted_with_main.length === 0 && by(2).caused_by_this_pr.join() === 'd.txt', by(2));
t('pre_existing: collision only on a.txt, which main already conflicts on; the other PR\'s own main conflicts are listed', by(3).result === 'pre_existing' && by(3).conflicted_files.join() === 'a.txt' && by(3).conflicted_with_main.join() === 'a.txt', by(3));
t('both: b.txt is a main conflict, d.txt is new', by(4).result === 'both' && by(4).conflicted_files.join() === 'b.txt,d.txt' && by(4).conflicted_with_main.join() === 'b.txt' && by(4).caused_by_this_pr.join() === 'b.txt,d.txt', by(4));
t('clean even though main moved (other PR only edits f.txt)', by(5).result === 'clean', by(5));
t('error: a head that was never fetched is an explicit error entry, not dropped', by(6).result === 'error' && /not fetched/.test(by(6).error), by(6));
t('every entry keeps conflicted_files (back compat) and a head sha', j.trial_merges.every(x => x.head_sha && (x.result === 'error' || Array.isArray(x.conflicted_files))));
// a PR that is clean against main reports an empty conflicts_with_main
const { j: j2 } = run(P1, 101);
t('a PR that merges cleanly with main reports conflicts_with_main []', Array.isArray(j2.conflicts_with_main) && j2.conflicts_with_main.length === 0, j2.conflicts_with_main);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\npr-touches-labels: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
