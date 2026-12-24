// PR body check (queue #510, Dec 23 2026). Every PR into main must end its body in the shape of context/PR_BODY_TEMPLATE_v1.0.md:
//   ## What changed / ## Proof / ## Merge danger (Level, Touches, Could break, Who would notice, How to undo, Merge order) / ## Brett's steps after merge
// This script reads the body, works out the LEAST danger level the changed files allow, labels the PR danger:low|medium|high from the body's Level,
// keeps ONE comment (hidden marker below) up to date, and exits 1 (red) when the body is wrong, the level is too low or anything fails to run.
// Not a required check. No timer. The workflow runs this file from the BASE commit, so a PR cannot weaken the check and pass on its own edit.
// The PR body is untrusted text: it is only ever read here, from the event JSON, and never reaches a shell, an expression or an env var.
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { publish } from './pr-body-check-github.mjs';   // the GitHub calls (comment and label) live in their own small file

export const MARKER = '<!-- pr-body-check -->';
export const LEVELS = ['LOW', 'MEDIUM', 'HIGH'];
export const HEADINGS = ['What changed', 'Proof', 'Merge danger', "Brett's steps after merge"];
export const DANGER_LINES = ['Level', 'Touches', 'Could break', 'Who would notice', 'How to undo', 'Merge order'];
export const LABEL_COLORS = { 'danger:low': '2da44e', 'danger:medium': 'd4a72c', 'danger:high': 'cf222e' };
const rank = (l) => LEVELS.indexOf(l);

// ---------- body ----------
const isPlaceholder = (v) => /^\[[^\]]*\]$/.test(String(v || '').trim());
export function parseBody(text) {
  const errors = [], values = {}, sections = {};
  const lines = String(text || '').replace(/\r\n?/g, '\n').split('\n');
  const heads = [];
  lines.forEach((l, i) => { const m = /^##\s+(.+?)\s*#*\s*$/.exec(l); if (m) heads.push({ name: m[1].replace(/[’‘]/g, "'").trim(), i }); });
  let at = -1;
  for (const h of HEADINGS) {
    const found = heads.findIndex((x, k) => k > at && x.name.toLowerCase() === h.toLowerCase());
    if (found < 0) { errors.push(`The heading "## ${h}" is missing` + (heads.some(x => x.name.toLowerCase() === h.toLowerCase()) ? ' (or is out of order)' : '') + '.'); continue; }
    at = found;
    const end = heads[found + 1] ? heads[found + 1].i : lines.length;
    sections[h] = lines.slice(heads[found].i + 1, end).join('\n').trim();
  }
  for (const h of HEADINGS) {
    if (h === 'Merge danger' || sections[h] === undefined) continue;
    if (!sections[h]) errors.push(`"## ${h}" is empty.`);
    else if (isPlaceholder(sections[h])) errors.push(`"## ${h}" still holds the template text in [square brackets].`);
  }
  if (sections['Merge danger'] !== undefined) {
    const body = sections['Merge danger'].split('\n');
    const labelRe = new RegExp('^\\s*(?:[-*]\\s*)?(?:\\*\\*|__)?(' + DANGER_LINES.join('|') + ')(?:\\*\\*|__)?\\s*:(?:\\*\\*|__)?\\s*(.*)$', 'i');
    let cur = null;
    for (const l of body) {
      const m = labelRe.exec(l);
      if (m) { cur = DANGER_LINES.find(x => x.toLowerCase() === m[1].toLowerCase()); if (values[cur] === undefined) values[cur] = m[2].trim(); else errors.push(`"${cur}:" appears twice.`); }
      else if (cur && l.trim()) values[cur] += ' ' + l.trim();
    }
    for (const k of DANGER_LINES) {
      if (values[k] === undefined) errors.push(`The line "${k}:" is missing under "## Merge danger".`);
      else if (!values[k].trim()) errors.push(`"${k}:" is empty.`);
      else if (isPlaceholder(values[k])) errors.push(`"${k}:" still holds the template text in [square brackets].`);
    }
  }
  let level = null;
  if (values.Level) {
    const w = /^[^A-Za-z]*([A-Za-z]+)/.exec(values.Level);
    const up = w ? w[1].toUpperCase() : '';
    if (LEVELS.includes(up)) level = up; else if (!isPlaceholder(values.Level)) errors.push('"Level:" must start with LOW, MEDIUM or HIGH.');
  }
  return { errors, level, values, sections };
}

// ---------- paths ----------
export function globToRe(g) {
  let s = '';
  for (let i = 0; i < g.length; i++) {
    const c = g[i];
    if (c === '*') { if (g[i + 1] === '*') { s += '.*'; i++; if (g[i + 1] === '/') i++; } else s += '[^/]*'; }
    else s += c.replace(/[.+^${}()|[\]\\?]/g, '\\$&');
  }
  return new RegExp('^' + s + '$');
}
const anyGlob = (list, name) => (list || []).some(g => globToRe(g).test(name)) || (list || []).some(g => !g.includes('/') && globToRe(g).test(name.split('/').pop()));

// Pulls QUEUE_RISK_RULES + queueRiskGuard out of worker.js BY NAME (read only, same way test/queue-v3.test.mjs does) and runs them in a sandbox.
// Anything that goes wrong here throws: the check fails closed and never falls back to LOW.
export function extractGuard(workerSrc) {
  const cut = (needle, open, close) => {
    const i = workerSrc.indexOf(needle);
    if (i < 0) throw new Error('guard not found in worker.js: ' + needle);
    let d = 0, j = workerSrc.indexOf(open, i);
    for (; j < workerSrc.length; j++) { const c = workerSrc[j]; if (c === open) d++; else if (c === close) { d--; if (!d) break; } }
    return workerSrc.slice(i, workerSrc.indexOf(';', j) > j && open === '[' ? workerSrc.indexOf(';', j) + 1 : j + 1);
  };
  const code = cut('const QUEUE_RISK_RULES = ', '[', ']') + '\n' + cut('function queueRiskGuard(', '{', '}') + '\nthis.guard = queueRiskGuard;';
  const sandbox = {};
  vm.runInNewContext(code, sandbox, { timeout: 5000 });
  if (typeof sandbox.guard !== 'function') throw new Error('queueRiskGuard did not load');
  return sandbox.guard;
}

// files: [{ filename, patch }] (patch = unified diff of that file). Returns { level, reasons: [{ level, why, file }] }.
export function minimumLevel({ files, rules, guard }) {
  const reasons = [];
  const bump = (level, why, file) => reasons.push({ level, why, file: file || '' });
  const g = guard({ files: files.map(f => ({ filename: f.filename, patch: f.patch === undefined ? '' : f.patch, patch_missing: !!f.patch_missing })) });
  if (g.risk === 'GATED') for (const r of g.reasons.length ? g.reasons : [{ plain: 'the Hub risk guard says GATED', where: '' }]) bump('HIGH', 'the Hub risk guard: ' + r.plain, String(r.where || '').replace(/^(file|changed lines in) /, ''));
  for (const f of files) {
    const n = f.filename;
    if (anyGlob(rules.checker_self_high, n)) bump('HIGH', 'edits the PR body check itself (a PR must not weaken its own check)', n);
    else if (anyGlob(rules.high, n)) bump('HIGH', 'invoice, Apps Script or deploy settings file', n);
    else if (anyGlob(rules.medium, n)) bump('MEDIUM', 'a screen or file that vendors, tenants or owners use', n);
    if (!anyGlob(rules.skip_paths, n)) for (const s of rules.medium_diff_signals || []) if (addedLines(f.patch).some(l => new RegExp(s.pattern).test(l))) bump('MEDIUM', s.why, n);
  }
  const top = reasons.reduce((m, r) => Math.max(m, rank(r.level)), 0);
  return { level: LEVELS[top], reasons };
}
const addedLines = (patch) => String(patch || '').split('\n').filter(l => /^\+/.test(l) && !/^\+\+\+/.test(l)).map(l => l.slice(1));

// What a plain "revert this PR" does NOT undo. baseWorkerSrc is used to tell a NEW env/secret name from one that already exists.
export function undoSignals({ files, rules, baseWorkerSrc }) {
  const out = [];
  const baseEnv = new Set([...String(baseWorkerSrc || '').matchAll(/\benv\.([A-Z][A-Z0-9_]{3,})\b/g)].map(m => m[1]));
  for (const f of files) {
    const n = f.filename;
    if (anyGlob(rules.undo_paths, n)) out.push({ why: 'changes ' + n + ' (a revert does not redeploy or repaste it)', file: n });
    if (anyGlob(rules.skip_paths, n)) continue;
    const added = addedLines(f.patch);
    for (const s of rules.undo_diff_signals || []) if (added.some(l => new RegExp(s.pattern).test(l))) out.push({ why: s.why, file: n });
    const fresh = new Set();
    for (const l of added) for (const m of l.matchAll(/\benv\.([A-Z][A-Z0-9_]{3,})\b/g)) if (!baseEnv.has(m[1]) && n.endsWith('.js')) fresh.add(m[1]);
    if (fresh.size) out.push({ why: 'names a new secret or setting (' + [...fresh].slice(0, 3).join(', ') + ') that has to be set by hand', file: n });
  }
  return out;
}
export const isExempt = (createdAt, cutoff) => !!cutoff && Number.isFinite(Date.parse(createdAt)) && Date.parse(createdAt) < Date.parse(cutoff);
export const onlyRevert = (text) => { const t = String(text || '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim(); return t === '' || /^(just |simply )?(revert|reverting) (this |the )?(pr|pull request|change|commit)?( is enough| works| only)?$/.test(t) || /^revert( this)?( pr)?$/.test(t); };

// The whole decision, pure. Returns { errors, level (as written), min, reasons, undo }.
export function evaluate({ body, files, rules, guard, baseWorkerSrc }) {
  const p = parseBody(body);
  const errors = [...p.errors];
  const m = minimumLevel({ files, rules, guard });
  if (p.level && rank(p.level) < rank(m.level)) {
    const why = m.reasons.filter(r => r.level === m.level).slice(0, 3).map(r => r.why + (r.file ? ' (' + r.file + ')' : '')).join('; ');
    errors.push(`"Level: ${p.level}" is too low. The least this PR can be is ${m.level}: ${why}.`);
  }
  const undo = undoSignals({ files, rules, baseWorkerSrc });
  if (undo.length && p.values['How to undo'] && onlyRevert(p.values['How to undo'])) {
    errors.push('"How to undo:" says only "revert this PR", but a revert does not undo this: ' + undo.slice(0, 3).map(u => u.why + (u.file ? ' (' + u.file + ')' : '')).join('; ') + '. Say the extra steps.');
  }
  return { errors, level: p.level, min: m.level, reasons: m.reasons, undo, values: p.values };
}

export function renderComment({ result, touchesNote, exempt, skipped, bootstrap, mode }) {
  const L = [MARKER];
  if (skipped) L.push('**PR body check: skipped.** ' + skipped);
  else if (exempt) L.push('**PR body check: ' + exempt + '**');
  else {
    L.push(result.errors.length ? '**PR body check: RED.** Fix the PR description (edit it; the check runs again by itself).' : '**PR body check: green.**');
    if (result.errors.length) L.push('', ...result.errors.map(e => '- ' + e));
    L.push('', 'Level written: ' + (result.level || 'none') + ' | least allowed by the changed files: ' + result.min + (mode === 'fork' ? ' | fork PR: no label or comment is written' : ''));
    if (result.reasons.length) L.push('', 'Why not lower: ' + result.reasons.slice(0, 4).map(r => r.why + (r.file ? ' (' + r.file + ')' : '')).join('; '));
    if (touchesNote) L.push('', touchesNote);
    if (bootstrap) L.push('', 'Bootstrap run: this check is not on main yet, so its code came from this PR. It cannot be used to approve itself: Brett still taps the merge.');
  }
  L.push('', 'Template: context/PR_BODY_TEMPLATE_v1.0.md. Not a required check. A bad check is removed by reverting the PR that added it.');
  return L.join('\n');
}

// ---------- git / GitHub (CLI only) ----------
const git = (args, opts) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, ...(opts || {}) });
export function changedFiles(baseSha, headRef) {
  const names = git(['diff', '--name-status', '--no-renames', baseSha + '...' + headRef]).split('\n').filter(Boolean);
  return names.map(l => {
    const [st, ...rest] = l.split('\t'); const filename = rest.join('\t');
    let patch = '', patch_missing = false;
    try { patch = git(['diff', '--no-color', '-U0', baseSha + '...' + headRef, '--', filename]); } catch (e) { patch_missing = true; }
    if (patch.length > 4 * 1024 * 1024) { patch = ''; patch_missing = true; }
    return { filename, status: st, patch, patch_missing };
  });
}
function touchesNoteFor(pr, headSha) {
  try {
    git(['fetch', '--no-tags', '--depth=1', 'origin', 'pr-touches']);   // the work-awareness data branch; name only here by design
    const j = JSON.parse(git(['show', 'FETCH_HEAD:touches/' + pr + '.json']));
    if (j.head_sha === headSha && !j.skipped) {
      const fns = [...new Set((j.files || []).flatMap(f => f.functions || []))];
      return 'Touches (from the work-awareness data): ' + (fns.length ? fns.slice(0, 12).join(', ') + (fns.length > 12 ? ', and ' + (fns.length - 12) + ' more' : '') : 'no functions listed') + '.';
    }
  } catch (e) { /* fall through: said out loud below */ }
  return 'Touches: from the diff, work-awareness data not ready for this commit.';
}
export async function main(argv, env) {
  const summary = (t) => { if (env.GITHUB_STEP_SUMMARY) fs.appendFileSync(env.GITHUB_STEP_SUMMARY, t + '\n'); console.log(t); };
  const ev = JSON.parse(fs.readFileSync(env.GITHUB_EVENT_PATH, 'utf8'));
  const prj = ev.pull_request;
  if (!prj) throw new Error('this event has no pull_request');
  const pr = prj.number, repo = ev.repository.full_name, token = env.GITHUB_TOKEN;
  const fork = !prj.head.repo || prj.head.repo.full_name !== repo;
  const post = async (level, comment) => { if (fork) return; if (!token) throw new Error('GITHUB_TOKEN is missing, so the comment and label cannot be written'); await publish({ repo, pr, token, level, comment, marker: MARKER, labelColors: LABEL_COLORS }); };
  if (prj.base.ref !== 'main') { summary('PR body check skipped: base is ' + prj.base.ref + ', not main.'); return 0; }
  let cutoff = '';
  try { cutoff = git(['log', '--diff-filter=A', '--format=%cI', 'origin/main', '--', '.github/workflows/pr-body-check.yml']).trim().split('\n').filter(Boolean).pop() || ''; } catch (e) { throw new Error('could not read the check\'s start date from git: ' + e.message); }
  if (isExempt(prj.created_at, cutoff)) {
    const msg = 'exempt: opened before ' + cutoff.slice(0, 10) + '.';
    await post(null, renderComment({ exempt: msg })); summary('PR body check ' + msg); return 0;
  }
  const rules = JSON.parse(fs.readFileSync(new URL('./pr-body-check-rules.json', import.meta.url), 'utf8'));
  const baseWorker = fs.readFileSync('worker.js', 'utf8');          // the base checkout (the workflow checks out the base commit)
  const guard = extractGuard(baseWorker);
  const files = changedFiles(prj.base.sha, 'refs/remotes/pr/head');
  const result = evaluate({ body: prj.body || '', files, rules, guard, baseWorkerSrc: baseWorker });
  const comment = renderComment({ result, touchesNote: touchesNoteFor(pr, prj.head.sha), bootstrap: env.PR_BODY_CHECK_BOOTSTRAP === '1', mode: fork ? 'fork' : '' });
  await post(result.level, comment);
  summary(result.errors.length ? 'PR body check RED:\n' + result.errors.map(e => '- ' + e).join('\n') : 'PR body check green (Level ' + result.level + ', least allowed ' + result.min + ').');
  return result.errors.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2), process.env).then(c => process.exit(c), e => {
    const msg = 'PR body check could not run: ' + String((e && e.message) || e).slice(0, 400);
    console.error(msg);
    try { if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, msg + '\n'); } catch (e2) { console.error('(and the step summary could not be written: ' + e2.message + ')'); }
    process.exit(1);
  });
}
