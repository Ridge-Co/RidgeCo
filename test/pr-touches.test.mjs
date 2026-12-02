// Work awareness phase 1: acceptance tests for scripts/pr-touches.mjs on a temp git repo built here.
// Run: node test/pr-touches.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wa-pt-'));
const repo = path.join(tmp, 'repo'); fs.mkdirSync(repo);
const g = (...a) => execFileSync('git', ['-C', repo, '-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { encoding: 'utf8' }).trim();
g('init', '-q', '-b', 'main');
const big = Array.from({ length: 200 }, (_, i) => `  total += ${i};`).join('\n');
const base = {
  'worker.js': `// header\nfunction alpha() {\n  return 1;\n}\n\n// spacer one\n\nfunction beta() {\n  return 2;\n}\n\n// spacer two\n\nfunction gamma() {\n  return 3;\n}\n\n// spacer three\n\nfunction bigFn() {\n  let total = 0;\n${big}\n  return total;\n}\n`,
  'page.html': `<html><script>\nfunction one() { return 1; }\n\nfunction two() { return 2; }\n</script></html>\n`,
};
const write = (files) => { for (const [f, c] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(repo, f)), { recursive: true }); fs.writeFileSync(path.join(repo, f), c); } };
write(base); g('add', '-A'); g('commit', '-q', '-m', 'base');
const baseSha = g('rev-parse', 'HEAD');
const branch = (name, edit) => { g('checkout', '-q', '-b', name, baseSha); const files = {}; for (const f of Object.keys(base)) files[f] = fs.readFileSync(path.join(repo, f), 'utf8'); write(edit(files)); g('add', '-A'); g('commit', '-q', '-m', name); const sha = g('rev-parse', 'HEAD'); g('checkout', '-q', 'main'); return sha; };
const sub = (s, a, b) => { if (!s.includes(a)) throw new Error('fixture: ' + a); return s.replace(a, b); };
const shaA = branch('pr-a', f => ({ 'worker.js': sub(f['worker.js'], 'function alpha() {\n  return 1;', 'function alpha() {\n  return 11;') }));
const shaB = branch('pr-b', f => ({ 'worker.js': sub(f['worker.js'], 'function alpha() {\n  return 1;', 'function alpha() {\n  return 12;') }));
const shaC = branch('pr-c', f => ({ 'worker.js': sub(f['worker.js'], 'function beta() {\n  return 2;', 'function beta() {\n  return 22;') }));
const shaD = branch('pr-d', f => ({ 'worker.js': sub(f['worker.js'], 'function gamma() {\n  return 3;', 'function gamma() {\n  return 33;') }));
const shaBig = branch('pr-big', f => ({ 'worker.js': sub(f['worker.js'], '  total += 100;', '  total += 1000;') }));
const shaBad = branch('pr-bad', f => ({ 'worker.js': f['worker.js'] + '\nfunction broken( {\n' }));
const shaHtml = branch('pr-html', f => ({ 'page.html': sub(f['page.html'], 'return 2;', 'return 22;') }));
const shaStaging = branch('pr-staging', f => ({ 'worker.js': sub(f['worker.js'], 'function alpha() {\n  return 1;', 'function alpha() {\n  return 99;') }));

const run = (pr, head, others, extra = []) => {
  const of = path.join(tmp, `others-${pr}.json`); fs.writeFileSync(of, JSON.stringify(others));
  const outDir = path.join(tmp, 'out'); 
  const r = spawnSync('node', [root + 'scripts/pr-touches.mjs', '--repo', repo, '--base', baseSha, '--head', head, '--pr', String(pr), '--others', of, '--out', outDir, ...extra], { encoding: 'utf8' });
  const f = path.join(outDir, 'touches', `${pr}.json`);
  return { r, j: fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null };
};
const other = (number, head_sha, head_ref, base_ref = 'main') => ({ number, head_sha, head_ref, base_ref });
const names = j => j.files.flatMap(f => (f.functions || []).map(x => x.qualified));

// 1. two branches editing the SAME small function: both list it, the trial merge reports conflict
const a = run(1, shaA, [other(2, shaB, 'pr-b')], ['--head-ref', 'pr-a', '--base-ref', 'main']);
const b = run(2, shaB, [other(1, shaA, 'pr-a')], ['--head-ref', 'pr-b', '--base-ref', 'main']);
t('same-function edit: PR 1 lists alpha', a.j && names(a.j).join() === 'alpha', a.r.stderr + JSON.stringify(a.j && a.j.files));
t('same-function edit: PR 2 lists alpha', b.j && names(b.j).join() === 'alpha');
t('same-function edit: trial merge reports conflict with worker.js named', a.j.trial_merges.length === 1 && a.j.trial_merges[0].result === 'conflict' && a.j.trial_merges[0].conflicted_files.includes('worker.js'), a.j.trial_merges);
t('same-function edit: the conflict is symmetric', b.j.trial_merges[0].result === 'conflict');
t('the output records merge base, heads and a timestamp', a.j.merge_base === baseSha && a.j.head_sha === shaA && /^\d{4}-/.test(a.j.built_at));

// 2. different functions in the same file: different names, clean merge
const c = run(3, shaC, [other(4, shaD, 'pr-d')], ['--head-ref', 'pr-c', '--base-ref', 'main']);
const d = run(4, shaD, [other(3, shaC, 'pr-c')], ['--head-ref', 'pr-d', '--base-ref', 'main']);
t('different functions: names differ (beta vs gamma)', names(c.j).join() === 'beta' && names(d.j).join() === 'gamma', [names(c.j), names(d.j)]);
t('different functions in one file: trial merge is clean', c.j.trial_merges[0].result === 'clean' && d.j.trial_merges[0].result === 'clean' && c.j.trial_merges[0].conflicted_files.length === 0, c.j.trial_merges);
t('small functions record names only (no windows)', c.j.files[0].functions[0].windows === undefined && c.j.files[0].level === 'function');

// 3. an edit inside a >150-line function records hunk windows
const bg = run(5, shaBig, [], ['--head-ref', 'pr-big', '--base-ref', 'main']);
const bf = bg.j.files[0].functions[0];
t('big function edit: name recorded', bf.qualified === 'bigFn' && bf.large === true, bf);
const baseLines = execFileSync('git', ['-C', repo, 'show', baseSha + ':worker.js'], { encoding: 'utf8' }).split('\n');
const editLine = baseLines.findIndex(l => l === '  total += 100;') + 1;
t('big function edit: hunk windows recorded on both sides at the edited line', bf.windows.length === 2 && bf.windows.every(w => w.start === editLine && w.end === editLine) && bf.windows.map(w => w.side).sort().join() === 'new,old', bf.windows);

// 4. a PR whose base is staging is skipped, and as someone else's PR it is left out of the trial merges
const st = run(6, shaStaging, [], ['--head-ref', 'pr-staging', '--base-ref', 'staging']);
t('a PR whose own base is staging is skipped with the reason written down', st.j && st.j.skipped === true && /staging/.test(st.j.reason) && st.j.files.length === 0, st.j);
const withSt = run(7, shaA, [other(6, shaStaging, 'pr-staging', 'staging'), other(2, shaB, 'pr-b')], ['--head-ref', 'pr-a', '--base-ref', 'main']);
t('a staging-based other PR is not trial-merged and is listed as skipped', withSt.j.trial_merges.length === 1 && withSt.j.trial_merges[0].number === 2 && withSt.j.skipped_prs.some(x => x.number === 6 && /staging/.test(x.reason)), withSt.j);
const same = run(8, shaA, [other(9, shaB, 'pr-a')], ['--head-ref', 'pr-a', '--base-ref', 'main']);
t('another PR sharing the same head branch is skipped', same.j.trial_merges.length === 0 && same.j.skipped_prs.some(x => /same head branch/.test(x.reason)), same.j);
const self = run(10, shaA, [other(10, shaA, 'pr-a')], ['--head-ref', 'pr-a', '--base-ref', 'main']);
t('a PR is never trial-merged with itself', self.j.trial_merges.length === 0);

// 5. a file that does not parse falls back to file level and says so
const bd = run(11, shaBad, [], ['--head-ref', 'pr-bad', '--base-ref', 'main']);
t('unparseable file: file level with a note that says it fell back', bd.r.status === 0 && bd.j.files[0].level === 'file' && /parse failed on the head version, fell back to file level/.test(bd.j.files[0].note) && !bd.j.files[0].functions, bd.j && bd.j.files);

// 6. html: old-side and new-side hunks map to the script's functions with absolute file lines
const ht = run(12, shaHtml, [], ['--head-ref', 'pr-html', '--base-ref', 'main']);
t('html edit: names the inline function and nothing else', ht.j.files[0].path === 'page.html' && ht.j.files[0].functions.map(x => x.qualified).join() === 'two', ht.j.files);
t('html edit: function line numbers are absolute in the html file', ht.j.files[0].functions[0].new_lines[0] === 4, ht.j.files[0].functions);

// 7. a trial merge against a head that was never fetched is reported as an error, not dropped
const miss = run(13, shaA, [other(14, 'deadbeefdeadbeefdeadbeefdeadbeefdeadbeef', 'x')], ['--head-ref', 'pr-a', '--base-ref', 'main']);
t('an unfetched other head is an explicit error entry', miss.j.trial_merges.length === 1 && miss.j.trial_merges[0].result === 'error', miss.j.trial_merges);
// 8. bad arguments
const na = spawnSync('node', [root + 'scripts/pr-touches.mjs'], { encoding: 'utf8' });
t('missing arguments exit non-zero with a message', na.status !== 0 && /need --base/.test(na.stderr));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\npr-touches: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
