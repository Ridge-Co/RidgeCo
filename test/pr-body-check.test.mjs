// Queue #510: the PR body check (scripts/pr-body-check.mjs + .github/workflows/pr-body-check.yml + context/PR_BODY_TEMPLATE_v1.0.md).
// Runs the REAL checker against the REAL risk guard from worker.js and real past diffs (test/fixtures/queue-v3). Run: node test/pr-body-check.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const C = await import(new URL('../scripts/pr-body-check.mjs', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
const read = (p) => fs.readFileSync(root + p, 'utf8');
const workerSrc = read('worker.js');
const rules = JSON.parse(read('scripts/pr-body-check-rules.json'));
const guard = C.extractGuard(workerSrc);

const bodyWith = (o = {}) => {
  const v = Object.assign({ Level: 'LOW', Touches: 'context/notes/x.md', 'Could break': 'nothing a user sees', 'Who would notice': 'nobody (silent)', 'How to undo': 'revert this PR', 'Merge order': 'any time' }, o.values || {});
  const heads = o.heads || ['What changed', 'Proof', 'Merge danger', "Brett's steps after merge"];
  const text = { 'What changed': 'Adds a note.', Proof: 'Tests pass.\nNot verified: staging.', "Brett's steps after merge": 'none' };
  return 'Brett approves a doc note.\n\n' + heads.map(h => h === 'Merge danger' ? '## Merge danger\n' + Object.entries(v).filter(([k]) => !(o.drop || []).includes(k)).map(([k, x]) => k + ': ' + x).join('\n') : '## ' + h + '\n' + (o.empty === h ? '' : (o.text && o.text[h]) || text[h])).join('\n\n') + '\nstaging-test-only: true\n';
};
const docFile = [{ filename: 'context/notes/20261223-x.md', patch: '+hello' }];
const ev = (body, files, extra) => C.evaluate(Object.assign({ body, files, rules, guard, baseWorkerSrc: workerSrc }, extra || {}));
const patchOf = (lines) => '@@ -1,1 +1,' + lines.length + ' @@\n' + lines.map(l => '+' + l).join('\n');

// ── the body ──
t('a good LOW body on a docs-only change passes', ev(bodyWith(), docFile).errors.length === 0, ev(bodyWith(), docFile).errors);
t('extra lines (staging-test-only) are tolerated', C.parseBody(bodyWith()).errors.length === 0);
for (const h of ['What changed', 'Proof', 'Merge danger', "Brett's steps after merge"]) {
  const r = C.parseBody(bodyWith({ heads: ['What changed', 'Proof', 'Merge danger', "Brett's steps after merge"].filter(x => x !== h) }));
  t('missing heading "' + h + '" fails', r.errors.some(e => e.includes('"## ' + h + '"')), r.errors);
}
t('headings out of order fail', C.parseBody(bodyWith({ heads: ['Proof', 'What changed', 'Merge danger', "Brett's steps after merge"] })).errors.length > 0);
for (const k of ['Level', 'Touches', 'Could break', 'Who would notice', 'How to undo', 'Merge order']) {
  t('missing line "' + k + ':" fails', C.parseBody(bodyWith({ drop: [k] })).errors.some(e => e.includes('"' + k + ':"')));
  t('empty "' + k + ':" fails', C.parseBody(bodyWith({ values: { [k]: ' ' } })).errors.some(e => e.includes('"' + k + ':"')));
  t('[bracketed] "' + k + ':" fails', C.parseBody(bodyWith({ values: { [k]: '[replace me]' } })).errors.some(e => /square brackets|must start/.test(e)));
}
t('an empty section fails', C.parseBody(bodyWith({ empty: 'Proof' })).errors.some(e => e.includes('"## Proof" is empty')));
t('a section still in [square brackets] fails', C.parseBody(bodyWith({ text: { 'What changed': '[At most 3 lines]' } })).errors.some(e => /square brackets/.test(e)));
t('a bad level fails', C.parseBody(bodyWith({ values: { Level: 'SEVERE' } })).errors.some(e => /LOW, MEDIUM or HIGH/.test(e)));
t('"Level: HIGH (edits the checker)" reads as HIGH', C.parseBody(bodyWith({ values: { Level: 'HIGH (edits the checker)' } })).level === 'HIGH');
t('bold and bulleted labels are read', C.parseBody('## What changed\nx\n## Proof\ny\n## Merge danger\n- **Level:** LOW\n- **Touches:** a\n- **Could break:** b\n- **Who would notice:** nobody\n- **How to undo:** revert this PR\n- **Merge order:** any time\n## Brett\'s steps after merge\nnone').errors.length === 0);
{ const hostile = bodyWith({ values: { Touches: '`rm -rf /` $(touch /tmp/pwned-by-pr-body) ${{ secrets.X }} <img src=x onerror=1>' } });
  let threw = false, r; try { r = C.parseBody(hostile); } catch (e) { threw = true; }
  t('a hostile body (backticks, $(), expressions) is plain text: no throw, no execution', !threw && r.errors.length === 0 && !fs.existsSync('/tmp/pwned-by-pr-body')); }

// ── the least level ──
const lvl = (files) => C.minimumLevel({ files, rules, guard }).level;
t('docs only: LOW', lvl(docFile) === 'LOW');
t('a vendor page: at least MEDIUM', lvl([{ filename: 'vendor.html', patch: patchOf(['<div class="x">hi</div>']) }]) === 'MEDIUM');
t('an invoice file: HIGH', lvl([{ filename: 'hub-invoice-v2.js', patch: patchOf(['const a = 1;']) }]) === 'HIGH');
t('apps-script and wrangler.toml: HIGH', lvl([{ filename: 'apps-script/hub-scheduler/HubScheduler.gs', patch: '+x' }]) === 'HIGH' && lvl([{ filename: 'wrangler.toml', patch: '+x' }]) === 'HIGH');
t('MEDIUM written on an invoice change fails and says HIGH', ev(bodyWith({ values: { Level: 'MEDIUM' } }), [{ filename: 'hub-invoice-v2.js', patch: '+x' }]).errors.some(e => /too low.*HIGH/.test(e)));
t('LOW written on a vendor page fails', ev(bodyWith({ values: { Level: 'LOW' } }), [{ filename: 'vendor.html', patch: patchOf(['<b>x</b>']) }]).errors.some(e => /too low.*MEDIUM/.test(e)));
t('a higher level than needed is accepted', ev(bodyWith({ values: { Level: 'HIGH' } }), docFile).errors.length === 0);
t('a QuickBooks diff demands HIGH from the Hub guard (reason names it)', (() => { const r = C.minimumLevel({ files: [{ filename: 'worker.js', patch: patchOf(["await qbApi(env, 'invoice?minorversion=73', 'POST', b);"]) }], rules, guard }); return r.level === 'HIGH' && r.reasons.some(x => /QuickBooks/.test(x.why)); })());
t('a code comment that says "author" and a label "Enter your PIN" do not force HIGH', lvl([{ filename: 'about.html', patch: patchOf(['<!-- the author of this page -->', '<p>Enter your PIN</p>']) }, { filename: 'scripts/tool.mjs', patch: patchOf(['// author: Sam, shipping notes']) }]) === 'LOW');
for (const f of ['scripts/pr-body-check.mjs', 'scripts/pr-body-check-rules.json', '.github/workflows/pr-body-check.yml', 'context/PR_BODY_TEMPLATE_v1.0.md']) t('an edit to ' + f + ' demands HIGH', lvl([{ filename: f, patch: '+x' }]) === 'HIGH');
t('the Hub scheduler job table is at least MEDIUM', lvl([{ filename: 'worker.js', patch: patchOf(["  { name: 'x', every: 60 },", 'const SCHED_JOBS = [];']) }]) !== 'LOW');
t('an unreadable patch fails closed (HIGH), never LOW', lvl([{ filename: 'worker.js', patch: '', patch_missing: true }]) === 'HIGH');
t('the guard throwing is not swallowed (the check fails closed)', (() => { try { C.minimumLevel({ files: docFile, rules, guard: () => { throw new Error('boom'); } }); return false; } catch (e) { return e.message === 'boom'; } })());
t('a guard that cannot be extracted throws', (() => { try { C.extractGuard('function nothing() {}'); return false; } catch (e) { return /guard not found/.test(e.message); } })());
t('the guard extracted from the real worker.js is not vacuous (a money diff is GATED, a docs diff SAFE)', guard({ files: [{ filename: 'worker.js', patch: patchOf(['const TotalAmt = 5;']) }] }).risk === 'GATED' && guard({ files: docFile }).risk === 'SAFE');

// ── real past diffs (the same fixtures test/queue-v3.test.mjs uses) ──
const FX = root + 'test/fixtures/queue-v3/';
const splitDiff = (text) => text.split(/^diff --git /m).filter(x => x.trim()).map(part => { const m = /^a\/(\S+) b\/(\S+)/.exec(part); return { filename: m ? m[2] : '', patch: part }; });
const realLevel = (sha) => lvl(splitDiff(fs.readFileSync(FX + sha + '.diff', 'utf8')));
t('real PR a723b87c (QuickBooks BillPayment query): HIGH', realLevel('a723b87c') === 'HIGH');
t('real PR 05c3b759 (raise a sent invoice): HIGH', realLevel('05c3b759') === 'HIGH');
t('real PR 87f8c5b8 (docs only, full of invoice wording): LOW', realLevel('87f8c5b8') === 'LOW');
t('real PR 8e1594e5 (staging banner CSS on an admin page): LOW', realLevel('8e1594e5') === 'LOW');

// ── undo honesty ──
const colDiff = [{ filename: 'worker.js', patch: patchOf(["await ensureColumns(env, 'Owners', ['Site_Contact']);"]) }];
t('"revert this PR" alone with a new Sheet column fails', ev(bodyWith({ values: { Level: 'HIGH', 'How to undo': 'Revert this PR.' } }), colDiff).errors.some(e => /does not undo/.test(e)));
t('naming the extra steps passes', ev(bodyWith({ values: { Level: 'HIGH', 'How to undo': 'Revert this PR, then delete the Site_Contact column on Properties by hand.' } }), colDiff).errors.length === 0);
t('apps-script change: a bare revert fails', ev(bodyWith({ values: { Level: 'HIGH' } }), [{ filename: 'apps-script/x/Code.gs', patch: '+x' }]).errors.some(e => /does not undo/.test(e)));
t('a new env name in code is an undo signal; an old one is not', C.undoSignals({ files: [{ filename: 'worker.js', patch: '+const a = env.BRAND_NEW_SECRET_X;' }], rules, baseWorkerSrc: workerSrc }).length === 1 && C.undoSignals({ files: [{ filename: 'worker.js', patch: '+const a = env.WORKER_SECRET;' }], rules, baseWorkerSrc: workerSrc }).length === 0);
t('a test file mentioning ensureColumns is not an undo signal', C.undoSignals({ files: [{ filename: 'test/x.test.mjs', patch: "+ensureColumns(env, 'T', ['A'])" }], rules, baseWorkerSrc: workerSrc }).length === 0);
t('onlyRevert: "revert this PR" yes, steps no', C.onlyRevert('Revert this PR') && C.onlyRevert('revert this PR.') && !C.onlyRevert('Revert this PR and delete the column'));

// ── exempt, skipped, comments ──
t('old PR is exempt, new PR is not, no cutoff = no exemption', C.isExempt('2026-12-20T00:00:00Z', '2026-12-24T00:00:00Z') && !C.isExempt('2026-12-25T00:00:00Z', '2026-12-24T00:00:00Z') && !C.isExempt('2026-12-20T00:00:00Z', ''));
t('the exempt comment says so and carries the marker', /exempt: opened before 2026-12-24/.test(C.renderComment({ exempt: 'exempt: opened before 2026-12-24.' })) && C.renderComment({ exempt: 'x' }).startsWith(C.MARKER));
const red = ev(bodyWith({ values: { Level: 'LOW' } }), [{ filename: 'hub-invoice-v2.js', patch: '+x' }]);
const cmt = C.renderComment({ result: red, touchesNote: 'Touches: from the diff, work-awareness data not ready for this commit.' });
t('a red comment names the problem, the file and the touches source', /RED/.test(cmt) && /too low/.test(cmt) && /hub-invoice-v2\.js/.test(cmt) && /work-awareness data not ready/.test(cmt));
t('a green comment is green', /green/.test(C.renderComment({ result: ev(bodyWith(), docFile) })));
{ // CLI: a base other than main is skipped (exit 0); a broken event fails loudly (exit 1) with the reason on stderr
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'prbc-'));
  const evFile = (o) => { const f = path.join(dir, 'ev' + Math.random().toString(36).slice(2) + '.json'); fs.writeFileSync(f, JSON.stringify(o)); return f; };
  const run = (f) => spawnSync(process.execPath, [root + 'scripts/pr-body-check.mjs'], { cwd: root, env: { PATH: process.env.PATH, GITHUB_EVENT_PATH: f }, encoding: 'utf8' });
  const skipped = run(evFile({ repository: { full_name: 'o/r' }, pull_request: { number: 1, base: { ref: 'staging' }, head: { repo: { full_name: 'o/r' } }, body: 'x' } }));
  t('base staging is skipped with exit 0', skipped.status === 0 && /skipped: base is staging/.test(skipped.stdout), skipped);
  const noEvent = run(path.join(dir, 'missing.json'));
  t('a missing event file is red with a reason (exit 1)', noEvent.status === 1 && /could not run/.test(noEvent.stderr), noEvent.stderr);
  const noPr = run(evFile({ repository: { full_name: 'o/r' } }));
  t('an event with no pull_request is red (exit 1)', noPr.status === 1 && /no pull_request/.test(noPr.stderr), noPr.stderr);
  const noToken = run(evFile({ repository: { full_name: 'o/r' }, pull_request: { number: 1, created_at: '2026-12-24T00:00:00Z', base: { ref: 'main', sha: 'a'.repeat(40) }, head: { sha: 'b'.repeat(40), repo: { full_name: 'o/r' } }, body: 'x' } }));
  t('nothing can be written without a token or a readable diff: red, never green (exit 1)', noToken.status === 1, noToken.stderr);
}

// ── the GitHub calls (fake fetch): one comment edited in place, exactly one danger label, failures are loud ──
{
  const G = await import(new URL('../scripts/pr-body-check-github.mjs', import.meta.url));
  const realFetch = globalThis.fetch;
  const mk = (state) => async (url, o) => {
    const u = url.replace('https://api.github.com', ''); const m = o.method; state.calls.push(m + ' ' + u);
    const ok = (b, status = 200) => ({ ok: status < 400, status, text: async () => (b === undefined ? '' : JSON.stringify(b)) });
    if (state.failOn && state.failOn.test(m + ' ' + u)) return { ok: false, status: 500, text: async () => 'boom' };
    if (m === 'GET' && /\/comments/.test(u)) return ok(state.comments);
    if (m === 'GET' && /\/labels/.test(u)) return ok(state.labels.map(name => ({ name })));
    if (m === 'POST' && /\/labels$/.test(u) && !/issues/.test(u)) return state.exists ? ok({ message: 'already_exists' }, 422) : ok({});
    return ok({});
  };
  const args = { repo: 'o/r', pr: 7, token: 'x', level: 'HIGH', comment: C.MARKER + ' new', marker: C.MARKER, labelColors: C.LABEL_COLORS };
  let st = { calls: [], comments: [{ id: 5, body: C.MARKER + ' old' }, { id: 6, body: 'someone else' }], labels: ['danger:low', 'bug'], exists: true };
  globalThis.fetch = mk(st); await G.publish(args);
  t('an existing bot comment is edited in place, not duplicated', st.calls.includes('PATCH /repos/o/r/issues/comments/5') && !st.calls.some(c => c === 'POST /repos/o/r/issues/7/comments'), st.calls);
  t('the other danger label is removed, the wanted one added, unrelated labels untouched', st.calls.includes('DELETE /repos/o/r/issues/7/labels/danger%3Alow') && st.calls.includes('POST /repos/o/r/issues/7/labels') && !st.calls.some(c => /DELETE.*bug/.test(c)), st.calls);
  st = { calls: [], comments: [], labels: ['danger:high'], exists: true };
  globalThis.fetch = mk(st); await G.publish(args);
  t('first run creates the comment; the right label already there is left alone', st.calls.includes('POST /repos/o/r/issues/7/comments') && !st.calls.some(c => /DELETE/.test(c)) && !st.calls.includes('POST /repos/o/r/issues/7/labels'), st.calls);
  st = { calls: [], comments: [], labels: [], exists: true, failOn: /POST \/repos\/o\/r\/issues\/7\/comments/ };
  globalThis.fetch = mk(st); let err = ''; try { await G.publish(args); } catch (e) { err = e.message; }
  t('a failed comment write throws with the status (the check goes red)', /500/.test(err), err);
  st = { calls: [], comments: [], labels: [], exists: false, failOn: /POST \/repos\/o\/r\/labels/ };
  globalThis.fetch = mk(st); err = ''; try { await G.publish(args); } catch (e) { err = e.message; }
  t('a failed label create (not "already exists") throws', /500/.test(err), err);
  st = { calls: [], comments: [], labels: [], exists: true };
  globalThis.fetch = mk(st); await G.publish(Object.assign({}, args, { level: null }));
  t('no level (exempt) writes the comment and touches no label', st.calls.some(c => /POST .*comments/.test(c)) && !st.calls.some(c => /labels/.test(c)), st.calls);
  globalThis.fetch = realFetch;
}

// ── workflow, template, CLAUDE.md, rules ──
const wf = read('.github/workflows/pr-body-check.yml');
const wfCode = wf.split('\n').filter(l => !/^\s*#/.test(l)).join('\n');
t('workflow: no schedule and no cron', !/\bschedule:|\bcron:/.test(wf));
t('workflow: the work-awareness branch and job names appear nowhere outside comments (test/work-awareness-workflows.test.mjs bans them)', !/pr-touches|index-refresh/.test(wfCode));
t('workflow: pull_request into main with the four types', /pull_request:\s*\n\s*branches: \[main\]\s*\n\s*types: \[opened, edited, synchronize, reopened\]/.test(wfCode));
t('workflow: checks out the BASE sha, full history', /ref: \$\{\{ github\.event\.pull_request\.base\.sha \}\}\s*\n\s*fetch-depth: 0/.test(wfCode));
t('workflow: permissions are exactly contents read, pull-requests write, issues write', /permissions:\s*\n\s*contents: read\s*\n\s*pull-requests: write\s*\n\s*issues: write\s*\n/.test(wfCode));
t('workflow: concurrency per PR with cancel-in-progress, node 24, no npm install', /group: pr-body-check-\$\{\{ github\.event\.pull_request\.number \}\}/.test(wfCode) && /cancel-in-progress: true/.test(wfCode) && /node-version: '24'/.test(wfCode) && !/npm (i|ci|install)/.test(wfCode));
t('workflow: the PR body never reaches the shell or an expression', !/pull_request\.body|\.title|head_ref/.test(wfCode));
t('workflow: the PR head is fetched as git data, never checked out', /refs\/remotes\/pr\/head/.test(wfCode) && (wfCode.match(/actions\/checkout/g) || []).length === 1);
t('no package.json was added', !fs.existsSync(root + 'package.json'));
const tpl = read('context/PR_BODY_TEMPLATE_v1.0.md');
{ const at = ['## What changed', '## Proof', '## Merge danger', "## Brett's steps after merge"].map(h => tpl.indexOf('\n' + h + '\n', tpl.indexOf('```')));
  t('template: the four headings in order', at.every((x, i) => x > 0 && (i === 0 || x > at[i - 1])), at); }
{ const at = ['Level:', 'Touches:', 'Could break:', 'Who would notice:', 'How to undo:', 'Merge order:'].map(l => tpl.indexOf('\n' + l, tpl.indexOf('## Merge danger')));
  t('template: the six labelled lines in order', at.every((x, i) => x > 0 && (i === 0 || x > at[i - 1])), at); }
t('template: the level rules and the "revert is not enough" rule are written', /\*\*HIGH:\*\*/.test(tpl) && /\*\*MEDIUM:\*\*/.test(tpl) && /\*\*LOW:\*\*/.test(tpl) && /pick the higher level/.test(tpl) && /does NOT undo/.test(tpl) && /reverting the PR that added it/.test(tpl));
t('template: its own example body passes the parser once the brackets are filled in', (() => { const ex = /```\n([\s\S]*?)```/.exec(tpl)[1].replace(/\[[^\]]*\]/g, (m) => m.includes('LOW, MEDIUM') ? 'LOW' : 'filled in'); return C.parseBody(ex).errors.length === 0; })());
t('template: left as-is (all brackets), the example body is refused', C.parseBody(/```\n([\s\S]*?)```/.exec(tpl)[1]).errors.length >= 6);
const cl = read('CLAUDE.md');
t('CLAUDE.md: the PR body rule is there and the pinned strings are kept', /MANDATORY: PR body format/.test(cl) && /PR_BODY_TEMPLATE_v1\.0\.md/.test(cl) && /MANDATORY: pre-build design gate/.test(cl) && /PRE_BUILD_GATE_v1\.0\.md/.test(cl) && /NO CRON ANYWHERE/.test(cl) && /NOTHING EVER FAILS SILENTLY/.test(cl));
t('CLAUDE.md: the PR body rule sits right after the pre-build gate block', cl.indexOf('MANDATORY: pre-build design gate') < cl.indexOf('MANDATORY: PR body format') && cl.indexOf('MANDATORY: PR body format') < cl.indexOf('## Stack (non-negotiable)'));
t('rules file: every glob list is a list of strings', ['checker_self_high', 'high', 'medium', 'undo_paths', 'skip_paths'].every(k => Array.isArray(rules[k]) && rules[k].every(x => typeof x === 'string')) && rules.medium_diff_signals.every(s => { new RegExp(s.pattern); return true; }) && rules.undo_diff_signals.every(s => { new RegExp(s.pattern); return true; }));
const later = read('context/LATER_PLAN_POCOCK_v1.0.md');
t('later plan: B1 to B5 are there with a trigger each, and the already-covered line', ['B1', 'B2', 'B3', 'B4', 'B5'].every(b => new RegExp('\\| ' + b + ' \\|').test(later)) && /Already covered, no action/.test(later));
// a real workflow file parse sanity: every workflow still has a name and an on:
t('the new workflow has name and on', /^name: PR body check$/m.test(wf) && /^on:$/m.test(wf));
// Dec 25 2026: the first real run died because the first-run step copied two of the three files. Every file the checker needs must be copied.
{
  const src = read('scripts/pr-body-check.mjs');
  const need = ['pr-body-check.mjs', ...[...src.matchAll(/['"]\.\/(pr-body-check[\w-]*\.(?:mjs|json))['"]/g)].map(m => m[1])];
  t('the checker needs three files', new Set(need).size === 3, need);
  for (const f of new Set(need)) t('the first-run step copies ' + f, wfCode.includes('git show refs/remotes/pr/head:scripts/' + f + ' > scripts/' + f));
}
t('node --check on the script', (() => { try { execFileSync(process.execPath, ['--check', root + 'scripts/pr-body-check.mjs']); return true; } catch (e) { return false; } })());

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
