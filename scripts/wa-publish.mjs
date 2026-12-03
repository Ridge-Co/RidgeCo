#!/usr/bin/env node
// Work awareness phase 1: publishes a directory to a branch WITHOUT touching the checked-out working tree (git plumbing only).
//   node scripts/wa-publish.mjs --mode orphan --branch index-data --dir <dir>        one fresh root commit, FORCE-pushed (no history is kept)
//   node scripts/wa-publish.mjs --mode append --branch pr-touches  --dir <dir>       adds/overwrites only the files in <dir> on top of the branch's
//                                                                                    current tip, plain (non-force) push, up to --max-tries (5) attempts
//   ... --remove touches/12.json [--remove touches/13.json]   (append mode only) also deletes those files in the same commit. --dir may then be left out
//                                                                                    (remove only). Only paths of the form touches/<number>.json are accepted.
// Options: --remote origin  --repo .  --message "..."  --dry-run (builds the commit, prints the target, pushes nothing)  --max-tries 5
// Every run prints one line naming the remote and branch it targets. A failed push after all tries exits 1 (never silent).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] !== undefined ? argv[i + 1] : d; };
const has = n => argv.includes(n);
const die = (m) => { console.error('wa-publish FAILED: ' + m); process.exit(1); };
const mode = opt('--mode'), branch = opt('--branch'), dir = opt('--dir') && path.resolve(opt('--dir'));
const removes = argv.flatMap((a, i) => a === '--remove' && argv[i + 1] !== undefined ? [argv[i + 1]] : []);
const remote = opt('--remote', 'origin'), repo = path.resolve(opt('--repo', '.'));
const message = opt('--message', mode === 'orphan' ? 'Generated index (single commit, history is not kept)' : 'Update PR touches');
const maxTries = +opt('--max-tries', '5');
const dry = has('--dry-run');
const hook = opt('--hook-before-push');           // test-only: a shell command run once before the first push (simulates a concurrent writer)
if (!['orphan', 'append'].includes(mode) || !branch || (!dir && !(mode === 'append' && removes.length))) die('usage: --mode orphan|append --branch <name> --dir <dir> [--remove touches/<n>.json ...] [--remote origin] [--repo .] [--dry-run]');
if (removes.length && mode !== 'append') die('--remove only works with --mode append');
for (const r of removes) if (!/^touches\/\d+\.json$/.test(r)) die('refusing to remove ' + JSON.stringify(r) + ' (only touches/<number>.json)');
if (dir && !fs.existsSync(dir)) die('directory not found: ' + dir);
if (['main', 'master', 'staging'].includes(branch)) die('refusing to publish to ' + branch);

const gitDir = execFileSync('git', ['-C', repo, 'rev-parse', '--absolute-git-dir'], { encoding: 'utf8' }).trim();
const ident = { GIT_AUTHOR_NAME: 'work-awareness', GIT_AUTHOR_EMAIL: '41898282+github-actions[bot]@users.noreply.github.com', GIT_COMMITTER_NAME: 'work-awareness', GIT_COMMITTER_EMAIL: '41898282+github-actions[bot]@users.noreply.github.com' };
const g = (args, env = {}, input) => execFileSync('git', ['--git-dir', gitDir, ...args], { encoding: 'utf8', cwd: dir || repo, env: { ...process.env, ...ident, ...env }, input, maxBuffer: 1 << 28 }).trim();
const gt = (args, env = {}) => spawnSync('git', ['--git-dir', gitDir, ...args], { encoding: 'utf8', cwd: dir || repo, env: { ...process.env, ...ident, ...env } });
const listFiles = (d, rel = '') => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? listFiles(path.join(d, e.name), rel + e.name + '/') : [rel + e.name]);
const files = dir ? listFiles(dir) : [];
if (!files.length && !removes.length) die('nothing to publish: ' + dir + ' is empty');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wa-publish-'));
const idx = path.join(tmp, 'index');
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

try {
  if (mode === 'orphan') {
    const env = { GIT_INDEX_FILE: idx };
    g(['--work-tree', dir, 'add', '-A', '--force', '.'], env);
    const tree = g(['write-tree'], env);
    const commit = g(['commit-tree', tree, '-m', message], env);
    console.log(`wa-publish: mode=orphan target=${remote} refs/heads/${branch} (force) commit=${commit} files=${files.length}${dry ? ' DRY-RUN, nothing pushed' : ''}`);
    if (!dry) { const r = gt(['push', '--force', remote, `${commit}:refs/heads/${branch}`]); if (r.status !== 0) die('push failed: ' + (r.stderr || r.stdout)); console.log('wa-publish: pushed ' + commit + ' to ' + branch); }
  } else {
    let done = false;
    for (let attempt = 1; attempt <= maxTries && !done; attempt++) {
      const env = { GIT_INDEX_FILE: idx };
      fs.rmSync(idx, { force: true });
      const ls = gt(['ls-remote', '--heads', remote, `refs/heads/${branch}`]);
      if (ls.status !== 0) die('cannot reach remote ' + remote + ': ' + (ls.stderr || '').trim());
      let parent = null;
      if (ls.stdout.trim()) {
        const f = gt(['fetch', '--no-tags', remote, `refs/heads/${branch}`]);
        if (f.status !== 0) die('fetch failed: ' + (f.stderr || '').trim());
        parent = g(['rev-parse', 'FETCH_HEAD']);
        g(['read-tree', parent], env);
      }
      if (!parent && !files.length) { console.log(`wa-publish: mode=append target=${remote} refs/heads/${branch}: branch does not exist and there is nothing to add, nothing to remove`); done = true; break; }
      for (const rel of files) {
        const blob = g(['hash-object', '-w', path.join(dir, rel)]);
        g(['update-index', '--add', '--cacheinfo', `100644,${blob},${rel}`], env);
      }
      for (const rel of removes) g(['update-index', '--force-remove', '--', rel], env);
      const tree = g(['write-tree'], env);
      if (parent && g(['rev-parse', parent + '^{tree}']) === tree) { console.log(`wa-publish: mode=append target=${remote} refs/heads/${branch}: already up to date, nothing to commit`); done = true; break; }
      const commit = g(['commit-tree', tree, ...(parent ? ['-p', parent] : []), '-m', message], env);
      console.log(`wa-publish: mode=append target=${remote} refs/heads/${branch} (no force) attempt ${attempt}/${maxTries} commit=${commit} files=${files.length} removed=${removes.length}${dry ? ' DRY-RUN, nothing pushed' : ''}`);
      if (dry) { done = true; break; }
      if (hook && attempt === 1) spawnSync('sh', ['-c', hook], { stdio: 'inherit' });
      const r = gt(['push', remote, `${commit}:refs/heads/${branch}`]);
      if (r.status === 0) { console.log('wa-publish: pushed ' + commit + ' to ' + branch); done = true; }
      else { console.log(`wa-publish: push rejected on attempt ${attempt} (${(r.stderr || '').trim().split('\n').pop()}), fetching and retrying`); sleep(500 * attempt); }
    }
    if (!done) die(`could not push to ${branch} after ${maxTries} attempts`);
  }
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
