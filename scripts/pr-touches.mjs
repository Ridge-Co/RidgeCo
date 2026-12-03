#!/usr/bin/env node
// Work awareness phase 1: for one pull request, records WHICH FUNCTIONS it touches and whether it textually conflicts with every other open PR.
//   node scripts/pr-touches.mjs --repo <git dir> --base <sha> --head <sha> --pr <number> [--head-ref <branch>] [--base-ref main]
//                               [--others others.json] [--out <dir>]        writes <out>/touches/<pr>.json
// others.json = [{ "number": 12, "head_sha": "...", "head_ref": "feat/x", "base_ref": "main" }, ...]
// Rules: PRs whose base is not main (staging twins) are skipped, PRs sharing this PR's head branch are skipped; each skip is written down with its reason.
// Parseable files (worker.js, root *.html / *.js, apps-script/**/*.gs) are compared by function: old-side hunks are mapped onto the base parse, new-side hunks
// onto the head parse, and the names are unioned. Functions over 150 lines record the hunk line windows too. A file that does not parse falls back to file
// level and says so. Trial merges use `git merge-tree --write-tree` (never touches a working tree).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileKind, indexText } from './wa-lib.mjs';

const BIG = 150;
const argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf(n); return i >= 0 && argv[i + 1] !== undefined ? argv[i + 1] : d; };
const REPO = path.resolve(opt('--repo', '.'));
const git = (args, o = {}) => execFileSync('git', ['-C', REPO, ...args], { encoding: 'utf8', maxBuffer: 1 << 28, ...o });
const gitTry = (args) => { const r = spawnSync('git', ['-C', REPO, ...args], { encoding: 'utf8', maxBuffer: 1 << 28 }); return r; };

export function covered(file) {
  if (/^[^/]+\.(html?|js)$/i.test(file)) return true;
  if (/^apps-script\/.+\.gs$/.test(file)) return true;
  return false;
}
function parseHunks(diff) {
  const hunks = [];
  for (const m of diff.matchAll(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/gm)) {
    hunks.push({ oldStart: +m[1], oldCount: m[2] === undefined ? 1 : +m[2], newStart: +m[3], newCount: m[4] === undefined ? 1 : +m[4] });
  }
  return hunks;
}
// does hunk side [a, a+count) touch function range [s,e]?  count 0 = a pure insertion after line a: only inside a function if s <= a < e
function hits(a, count, s, e) {
  if (count === 0) return s <= a && a < e;
  return a <= e && a + count - 1 >= s;
}

export function touchesFor({ base, head, prNumber, headRef, baseRef, mainRef = 'main', others = [] }) {
  const result = { pr: prNumber, head_ref: headRef || null, base_ref: baseRef || null, base_sha: base, head_sha: head };
  if (baseRef && baseRef !== mainRef) return { ...result, skipped: true, reason: `base is ${baseRef}, not ${mainRef} (staging twin or stacked PR)`, files: [], trial_merges: [] };
  const mb = git(['merge-base', base, head]).trim();
  result.merge_base = mb;
  const ns = git(['diff', '--name-status', '--no-renames', '-z', mb, head]).split('\0').filter(Boolean);
  const changed = [];
  for (let i = 0; i + 1 < ns.length; i += 2) changed.push({ status: ns[i][0], path: ns[i + 1] });
  const files = [];
  for (const c of changed) {
    const f = { path: c.path, status: c.status };
    if (!covered(c.path)) { f.level = 'file'; f.note = 'not an indexed code file (compared at file level)'; files.push(f); continue; }
    if (c.status === 'A' || c.status === 'D') { f.level = 'file'; f.note = c.status === 'A' ? 'file added' : 'file deleted'; files.push(f); continue; }
    let oldText, newText, oldIdx, newIdx;
    try {
      oldText = git(['show', `${mb}:${c.path}`]); newText = git(['show', `${head}:${c.path}`]);
    } catch (e) { f.level = 'file'; f.note = 'could not read file versions: ' + String(e.message).split('\n')[0]; files.push(f); continue; }
    try { oldIdx = indexText(c.path, oldText); } catch (e) { f.level = 'file'; f.note = 'parse failed on the base version, fell back to file level: ' + e.message; files.push(f); continue; }
    try { newIdx = indexText(c.path, newText); } catch (e) { f.level = 'file'; f.note = 'parse failed on the head version, fell back to file level: ' + e.message; files.push(f); continue; }
    const hunks = parseHunks(git(['diff', '-U0', '--no-color', '--no-renames', mb, head, '--', c.path]));
    const fns = new Map();    // qualified -> {qualified, lines, windows[]}
    const outside = [];
    const note = (rec, side, hs, he) => {
      const key = rec.qualified;
      if (!fns.has(key)) fns.set(key, { qualified: rec.qualified, kind: rec.kind, old_lines: null, new_lines: null, windows: [] });
      const o = fns.get(key);
      o[side + '_lines'] = [rec.start_line, rec.end_line];
      o.windows.push({ side, start: Math.max(hs, rec.start_line), end: Math.min(he, rec.end_line) });
    };
    for (const h of hunks) {
      let any = false;
      const oEnd = h.oldCount === 0 ? h.oldStart : h.oldStart + h.oldCount - 1;
      for (const r of oldIdx.recs) if (hits(h.oldStart, h.oldCount, r.start_line, r.end_line)) { note(r, 'old', h.oldStart, oEnd); any = true; }
      if (h.newCount > 0) {
        const nEnd = h.newStart + h.newCount - 1;
        for (const r of newIdx.recs) if (hits(h.newStart, h.newCount, r.start_line, r.end_line)) { note(r, 'new', h.newStart, nEnd); any = true; }
      }
      if (!any) outside.push(h.newCount > 0 ? { side: 'new', start: h.newStart, end: h.newStart + h.newCount - 1 } : { side: 'old', start: h.oldStart, end: Math.max(h.oldStart, h.oldStart + h.oldCount - 1) });
    }
    f.level = 'function';
    f.functions = [...fns.values()].map(o => {
      const len = Math.max(o.old_lines ? o.old_lines[1] - o.old_lines[0] + 1 : 0, o.new_lines ? o.new_lines[1] - o.new_lines[0] + 1 : 0);
      const out = { qualified: o.qualified, kind: o.kind, old_lines: o.old_lines, new_lines: o.new_lines };
      if (len > BIG) { out.large = true; out.windows = o.windows; }
      return out;
    }).sort((a, b) => a.qualified.localeCompare(b.qualified));
    if (outside.length) f.outside_functions = outside;
    files.push(f);
  }
  result.files = files;
  // trial merges. Labels say WHO caused a conflict, not only that there is one:
  //   conflicts_with_main  = files where THIS PR alone conflicts with current main (one merge-tree: main vs this head)
  //   per other PR: its own main-conflict files (conflicted_with_main), the pair's files (conflicted_files), and
  //   result = clean         the pair merges cleanly
  //            pre_existing  every pair file is already a main conflict of this PR or of that PR
  //            conflict      no pair file is a main conflict of either: the two PRs collide with each other
  //            both          some pair files are main conflicts and some are not
  //   caused_by_this_pr = pair files that this PR also changed.   error = the merge could not be computed (never dropped)
  const trial = [], skipped = [];
  const conflictFiles = (a, b) => {
    const r = gitTry(['merge-tree', '--write-tree', '--name-only', '--no-messages', a, b]);
    if (r.status === 0) return { conflict: false, files: [] };
    if (r.status === 1) { const cf = []; for (const l of r.stdout.split('\n').slice(1)) { if (!l.trim()) break; cf.push(l.trim()); } return { conflict: true, files: [...new Set(cf)].sort() }; }
    return { error: (r.stderr || r.stdout || 'merge-tree failed').trim().split('\n')[0] };
  };
  const mine = conflictFiles(base, head);
  if (mine.error) { result.conflicts_with_main = null; result.conflicts_with_main_error = mine.error; } else result.conflicts_with_main = mine.files;
  const myChanged = new Set(changed.map(c => c.path));
  for (const o of others) {
    if (String(o.number) === String(prNumber)) continue;
    if (o.base_ref && o.base_ref !== mainRef) { skipped.push({ number: o.number, reason: `base is ${o.base_ref}, not ${mainRef}` }); continue; }
    if (headRef && o.head_ref && o.head_ref === headRef) { skipped.push({ number: o.number, reason: 'same head branch as this PR' }); continue; }
    if (gitTry(['cat-file', '-e', o.head_sha + '^{commit}']).status !== 0) { trial.push({ number: o.number, head_sha: o.head_sha, result: 'error', error: 'head commit not fetched locally' }); continue; }
    const pair = conflictFiles(head, o.head_sha);
    if (pair.error) { trial.push({ number: o.number, head_sha: o.head_sha, result: 'error', error: pair.error }); continue; }
    const theirs = conflictFiles(base, o.head_sha);
    if (theirs.error) { trial.push({ number: o.number, head_sha: o.head_sha, result: 'error', error: 'could not trial-merge that PR against main: ' + theirs.error, conflicted_files: pair.files }); continue; }
    const row = { number: o.number, head_sha: o.head_sha, conflicted_files: pair.files, conflicted_with_main: theirs.files };
    if (!pair.conflict) { trial.push({ ...row, result: 'clean', caused_by_this_pr: [] }); continue; }
    if (mine.error) { trial.push({ ...row, result: 'error', error: 'could not trial-merge this PR against main: ' + mine.error }); continue; }
    const known = new Set([...theirs.files, ...mine.files]);
    const inside = pair.files.filter(f => known.has(f)).length;
    const label = !pair.files.length || inside === 0 ? 'conflict' : inside === pair.files.length ? 'pre_existing' : 'both';
    trial.push({ ...row, result: label, caused_by_this_pr: pair.files.filter(f => myChanged.has(f)) });
  }
  result.trial_merges = trial;
  result.skipped_prs = skipped;
  return result;
}

if (process.argv[1] && process.argv[1].endsWith('pr-touches.mjs')) {   // run as a command (tests import touchesFor instead)
  const base = opt('--base'), head = opt('--head'), pr = opt('--pr');
  if (!base || !head || !pr) { console.error('pr-touches: need --base <sha> --head <sha> --pr <number>'); process.exit(2); }
  let others = [];
  if (opt('--others')) { try { others = JSON.parse(fs.readFileSync(opt('--others'), 'utf8')); } catch (e) { console.error('pr-touches: cannot read --others: ' + e.message); process.exit(1); } }
  let res;
  try { res = touchesFor({ base, head, prNumber: pr, headRef: opt('--head-ref'), baseRef: opt('--base-ref'), mainRef: opt('--main-ref', 'main'), others }); }
  catch (e) { console.error('pr-touches FAILED: ' + e.message); process.exit(1); }
  res.built_at = new Date().toISOString();
  const outDir = path.resolve(opt('--out', '.'), 'touches');
  fs.mkdirSync(outDir, { recursive: true });
  const file = path.join(outDir, `${pr}.json`);
  fs.writeFileSync(file, JSON.stringify(res, null, 1) + '\n');
  const nf = res.files.reduce((n, f) => n + (f.functions ? f.functions.length : 0), 0);
  console.log(`pr-touches: PR ${pr} ${res.skipped ? 'SKIPPED (' + res.reason + ')' : `${res.files.length} file(s), ${nf} function(s), ${res.trial_merges.length} trial merge(s) (${res.trial_merges.filter(t => t.result === 'conflict').length} conflict, ${res.trial_merges.filter(t => t.result === 'error').length} error), ${res.skipped_prs.length} PR(s) skipped`} -> ${file}`);
}
