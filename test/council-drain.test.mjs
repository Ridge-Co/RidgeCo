// Council drain (queue #241, Dec 20 2026): the Mon-Fri Hub Scheduler job that files ADOPT-TEST items from old video digests and
// radar shortlists (private repo brett332/data, read-only) as PROPOSED queue rows, logging every file in Watch_Council_Log.
// Run: node test/council-drain.test.mjs   (SRC=path/to/worker.js to test another copy)
import fs from 'node:fs';
const src = fs.readFileSync(process.env.SRC || new URL('../worker.js', import.meta.url), 'utf8');
const START = src.indexOf('// ── Council drain (queue #241');
const END = src.indexOf('// ── SMS delivery check (Oct 13 2026)');
if (START < 0 || END < START) throw new Error('council drain block not found in worker.js');
const wi = src.indexOf('async function schedRunCouncilDrain(env) {');
if (wi < 0) throw new Error('schedRunCouncilDrain not found in worker.js');
const block = src.slice(START, END) + '\n' + src.slice(wi, src.indexOf('\n}\n', wi) + 3);

let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };

// ---- fixtures ----
const DIGEST_OK = `---
video: https://www.youtube.com/watch?v=07nIkv31Uc0
title: "Skydive open source + AI coding tools"
published: 2026-12-18T22:24:31+00:00
status: needs-council
---

# Skydive

## Fit for Brett

| Tool / Item | Venture | Concrete Use Case | Effort | Risk | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Vet This** | All Ventures | Vetting GitHub repos before pasting scripts into Workers. | S | Low | **ADOPT-TEST** |
| **LangBot** | Cabin | Guest texts via a chat agent. | M | Low | **WATCH** |
| **Open Skydive** | All | UI navigation. | L | Medium | **SKIP** |

## Red flags
- none

## Council hand-off
- **Vet This:** *Council question:* Can we run vet-this before deploying any open-source script into the Worker stack?
`;
const DIGEST_SKIP = DIGEST_OK.replace('**ADOPT-TEST**', '**SKIP**').replace(/- \*\*Vet This:\*\*.*\n/, 'None required\n');
const DIGEST_HANDOFF_ONLY = `---
title: "Two items"
video: https://youtu.be/x
---
## Council hand-off
- **Alpha:** *Council question:* Is alpha worth a trial?
- **Beta:** *Council question:* Is beta worth a trial?
- **Gamma:** *Council question:* Is gamma worth a trial?
`;
const DIGEST_BAD = 'just some text with no front matter';
const DIGEST_NOSECT = '---\ntitle: "x"\n---\n# Summary only\n';
const radarItem = (repo, fit, verdict, extra) => Object.assign({ repo, url: 'https://github.com/' + repo, fit, verdict, need_id: 'browser-qa', license: 'Apache-2.0', license_class: 'permissive', stars: 100, health: 90, reason: 'Does the thing.', effort: 'M' }, extra || {});
const SHORT = JSON.stringify({ generated: '2026-12-10', items: [radarItem('a/low', 6, 'ADOPT'), radarItem('a/copy', 9, 'COPY'), radarItem('a/best', 10, 'ADOPT'), radarItem('a/gpl', 9, 'PLUG IN', { license: 'AGPL-3.0', license_class: 'copyleft' }), radarItem('a/third', 8, 'ADOPT')] });

// ---- harness: fake GitHub, Sheet, queue ----
function world(files, opts) {
  opts = opts || {};
  const w = { sheet: [['ID', 'Source', 'Key', 'Seen_At', 'Result', 'Queue_ID', 'Note']], submits: [], failures: [], fetches: [], nextId: 500, rows: [] };
  const listing = (dir) => Object.keys(files).filter(p => p.startsWith(dir + '/')).map(p => ({ name: p.split('/').pop(), path: p, type: 'file' }));
  const mkFetch = async (url, init) => {
    w.fetches.push(url);
    if (opts.githubStatus) return { ok: false, status: opts.githubStatus, text: async () => '' };
    const p = decodeURIComponent(url.split('/contents/')[1]);
    if (p === 'video-digests' || p === 'radar/shortlist') return { ok: true, status: 200, text: async () => JSON.stringify(listing(p)) };
    if (opts.failRead && p === opts.failRead) return { ok: false, status: 502, text: async () => '' };
    if (!(p in files)) return { ok: false, status: 404, text: async () => '' };
    return { ok: true, status: 200, text: async () => files[p] };
  };
  const env = opts.noToken ? {} : { GITHUB_READ_TOKEN: 'tok_abc123' };
  const deps = {
    WATCH_REPO: 'brett332/data', fetch: mkFetch,
    ensureTab: async () => {},
    sheetsRequest: async (env_, method, path, body) => {
      if (method === 'GET') return { values: w.sheet.map(r => r.slice()) };
      if (opts.appendFails) throw new Error('Sheets 500');
      for (const r of body.values) w.sheet.push(r.slice());
      if (opts.dropAppend) w.sheet.length = Math.max(1, w.sheet.length - body.values.length);
      return {};
    },
    reportFailure: async (e, f) => { w.failures.push(f); return { ok: true }; },
    opsQueueScoutSubmit: async (e, body) => {
      w.submits.push(body);
      if (opts.submitStatus) return { status: opts.submitStatus, json: async () => ({ error: 'nope' }) };
      const queued_items = [], skipped_duplicates = [];
      for (const it of body.items) {
        if (opts.dupTitles && opts.dupTitles.some(d => it.title.includes(d))) { skipped_duplicates.push({ title: it.title, duplicate_of: '77', status: 'proposed', source_task_id: it.source_task_id }); continue; }
        if (opts.loseItems && it.title.includes(opts.loseItems)) continue;
        const id = String(w.nextId++); w.rows.push(Object.assign({ Status: 'proposed' }, it)); queued_items.push({ source_task_id: it.source_task_id, queue_id: id });
      }
      return { status: 200, json: async () => ({ ok: true, queued: queued_items.length, queued_items, skipped_duplicates }) };
    },
  };
  const names = Object.keys(deps);
  const API = new Function(...names, block + '\nreturn { councilFileEnd, councilPlanFiles, councilParseDigest, councilParseShortlist, councilBuildItem, councilDrainRun, schedRunCouncilDrain, COUNCIL_COLS };')(...names.map(n => deps[n]));
  return { w, env, API };
}
const NOW = Date.parse('2026-12-21T11:00:00Z');   // a Monday 6 AM ET
const noop = world({}).API;

// ---- pure: file dates and the plan ----
t('file date: digest name', noop.councilFileEnd('2026-12-18_07nIkv31Uc0.md') === Date.parse('2026-12-19T00:00:00Z'));
t('file date: none', noop.councilFileEnd('latest.json') === null);
{
  const listing = [
    { path: 'video-digests/2026-12-20_new.md', name: '2026-12-20_new.md', type: 'file', source: 'digest' },        // ends 12-21 00:00, only 11 h old: untouched
    { path: 'video-digests/2026-12-18_a.md', name: '2026-12-18_a.md', type: 'file', source: 'digest' },
    { path: 'video-digests/2026-12-10_b.md', name: '2026-12-10_b.md', type: 'file', source: 'digest' },
    { path: 'video-digests/README.md', name: 'README.md', type: 'file', source: 'digest' },
    { path: 'video-digests/transcripts', name: 'transcripts', type: 'dir', source: 'digest' },
    { path: 'radar/shortlist/latest.json', name: 'latest.json', type: 'file', source: 'radar' },
    { path: 'radar/shortlist/2026-10-14.json', name: '2026-10-14.json', type: 'file', source: 'radar' },
    { path: 'radar/shortlist/2026-12-12.json', name: '2026-12-12.json', type: 'file', source: 'radar' },
    { path: 'video-digests/weird-name.md', name: 'weird-name.md', type: 'file', source: 'digest' },
    { path: 'video-digests/2026-12-01_done.md', name: '2026-12-01_done.md', type: 'file', source: 'digest' },
  ];
  const p = noop.councilPlanFiles(listing, new Set(['video-digests/2026-12-01_done.md']), NOW, 20);
  t('plan: oldest first, newer than 48h skipped, README / dirs / latest.json / already-logged skipped', JSON.stringify(p.read.map(f => f.path)) === JSON.stringify(['video-digests/2026-12-10_b.md', 'radar/shortlist/2026-12-12.json', 'video-digests/2026-12-18_a.md']), p.read.map(f => f.path));
  t('plan: radar file older than 30 days is stale (not read)', p.stale.length === 1 && p.stale[0].path === 'radar/shortlist/2026-10-14.json');
  t('plan: a file with no date is reported, not dropped', p.undated.length === 1 && p.undated[0].path === 'video-digests/weird-name.md');
  t('plan: max files respected', noop.councilPlanFiles(listing, new Set(), NOW, 1).read.length === 1);
}

// ---- pure: parsing ----
{
  const p = noop.councilParseDigest(DIGEST_OK);
  t('digest: ok with one ADOPT-TEST item (WATCH and SKIP ignored)', p.ok && p.items.length === 1 && p.items[0].name === 'Vet This', p);
  t('digest: venture, use, effort and council question read', p.items[0].venture === 'All Ventures' && /Vetting GitHub/.test(p.items[0].use) && p.items[0].effort === 'S' && /^Can we run vet-this/.test(p.items[0].question), p.items[0]);
  t('digest: SKIP-only with "None required" -> ok, zero items', (() => { const q = noop.councilParseDigest(DIGEST_SKIP); return q.ok && q.items.length === 0; })());
  const h = noop.councilParseDigest(DIGEST_HANDOFF_ONLY);
  t('digest: hand-off list alone still yields items', h.ok && h.items.map(i => i.name).join() === 'Alpha,Beta,Gamma', h);
  t('digest: no front matter -> not ok with a reason', (() => { const q = noop.councilParseDigest(DIGEST_BAD); return !q.ok && /front matter/.test(q.reason); })());
  t('digest: no sections -> not ok with a reason', (() => { const q = noop.councilParseDigest(DIGEST_NOSECT); return !q.ok && /section/.test(q.reason); })());
  t('digest: empty / null text does not throw', !noop.councilParseDigest('').ok && !noop.councilParseDigest(null).ok);
  const s = noop.councilParseShortlist(SHORT);
  t('radar: only ADOPT / PLUG IN with fit 8+, best 2 by fit, rest counted', s.ok && s.items.map(i => i.repo).join() === 'a/best,a/gpl' && s.extra === 1, s);
  t('radar: bad JSON -> not ok', !noop.councilParseShortlist('{oops').ok && !noop.councilParseShortlist('{"x":1}').ok);
  const it = noop.councilBuildItem('radar', 'radar/shortlist/2026-12-12.json', 2, s.items[1], {});
  t('radar: copyleft item carries a LICENSE CHECK, tag stays ADOPT (never COPY)', /LICENSE CHECK: AGPL-3.0/.test(it.problem) && it.tag === 'ADOPT' && it.source_task_id === 'council:radar/shortlist/2026-12-12.json#2', it);
  const d = noop.councilBuildItem('digest', 'video-digests/2026-12-18_a.md', 1, p.items[0], p);
  t('digest item: title, how line, lens, no spend, proposal fields', /^Council: try Vet This/.test(d.title) && d.lens === 'Watch pipeline' && !d.requires_spend && d.how.length > 0 && d.how.length <= 200 && d.effort === 'S', d);
}

// ---- IO: the happy path and idempotence ----
const FILES = {
  'video-digests/2026-12-10_a.md': DIGEST_OK,
  'video-digests/2026-12-11_b.md': DIGEST_SKIP,
  'video-digests/2026-12-12_c.md': DIGEST_BAD,
  'video-digests/2026-12-20_fresh.md': DIGEST_OK,
};
{
  const { w, env, API } = world(FILES);
  const r = await API.councilDrainRun(env, NOW);
  t('run: ok, one filed, one no_action, one unparsed, fresh file untouched', r.ok && r.filed === 1 && r.no_action === 1 && r.unparsed === 1 && r.files_read === 3, r);
  t('run: exactly one queue item submitted with a source id', w.submits.length === 1 && w.submits[0].items.length === 1 && /^council:video-digests\/2026-12-10_a\.md#1$/.test(w.submits[0].items[0].source_task_id), w.submits);
  const log = w.sheet.slice(1);
  t('run: three log rows (filed with queue id, no_action, unparsed); fresh file not logged', log.length === 3 && log.some(x => x[2] === 'video-digests/2026-12-10_a.md' && x[4] === 'filed' && x[5] === '#500') && log.some(x => x[4] === 'no_action') && log.some(x => x[4] === 'unparsed') && !log.some(x => /fresh/.test(x[2])), log);
  t('run: the unparsed file is reported to the failure ledger as P2, once', w.failures.length === 1 && w.failures[0].severity === 'P2' && /unparsed/.test(w.failures[0].message), w.failures);
  const r2 = await API.councilDrainRun(env, NOW + 3600000);
  t('second run files nothing and submits nothing (idempotent)', r2.ok && r2.filed === 0 && w.submits.length === 1 && w.sheet.length === 4, r2);
}
// ---- cap ----
{
  const files = {}; for (let i = 1; i <= 5; i++) files['video-digests/2026-12-0' + i + '_x' + i + '.md'] = DIGEST_OK.replace('Vet This', 'Tool ' + i).replace('Vet This', 'Tool ' + i);
  const { w, env, API } = world(files);
  const r = await API.councilDrainRun(env, NOW);
  t('cap: two files filed (2 new rows), the other three wait for the next run', r.ok && r.filed === 2 && r.left === 3 && w.sheet.length === 3, r);
  const r2 = await API.councilDrainRun(env, NOW + 86400000);
  t('cap: next run continues with the next two', r2.filed === 2 && r2.left === 1, r2);
}
{
  const { w, env, API } = world({ 'video-digests/2026-12-05_h.md': DIGEST_HANDOFF_ONLY });
  const r = await API.councilDrainRun(env, NOW);
  t('cap: a single file with 3 items is taken whole (progress is never blocked)', r.ok && r.filed === 3 && w.sheet.length === 2, r);
}
// ---- duplicates ----
{
  const { w, env, API } = world({ 'video-digests/2026-12-10_a.md': DIGEST_OK }, { dupTitles: ['Vet This'] });
  const r = await API.councilDrainRun(env, NOW);
  t('duplicate: logged "duplicate" with the existing queue id, nothing filed', r.ok && r.filed === 0 && r.duplicates === 1 && w.sheet[1][4] === 'duplicate' && /#77/.test(w.sheet[1][6]), w.sheet);
}
// ---- radar ----
{
  const { w, env, API } = world({ 'radar/shortlist/2026-12-12.json': SHORT, 'radar/shortlist/latest.json': SHORT, 'radar/shortlist/2026-10-14.json': SHORT });
  const r = await API.councilDrainRun(env, NOW);
  t('radar: the Oct file is logged stale without being read; latest.json ignored; best two filed', r.ok && r.filed === 2 && r.files_read === 1 && w.sheet.filter(x => x[4] === 'no_action' && /30 days/.test(x[6])).length === 1, { r, sheet: w.sheet });
  t('radar: the log row says one more qualifying item was not filed', /1 more qualifying/.test(w.sheet.find(x => x[2] === 'radar/shortlist/2026-12-12.json')[6]));
}
// ---- failures are loud, nothing is logged for a failed submit ----
{
  const { w, env, API } = world(FILES, { githubStatus: 403 });
  const r = await API.councilDrainRun(env, NOW);
  t('GitHub 403: not ok, one P1 failure naming the repo and the secret, nothing logged', !r.ok && r.errors[0].step === 'github' && w.failures.length === 1 && w.failures[0].severity === 'P1' && /GITHUB_READ_TOKEN/.test(w.failures[0].message) && w.sheet.length === 1, { r, f: w.failures });
  const nt = world(FILES, { noToken: true });
  const r2 = await nt.API.councilDrainRun(nt.env, NOW);
  t('no token: not ok, P1, no network call', !r2.ok && nt.w.failures[0].severity === 'P1' && nt.w.fetches.length === 0, r2);
  const ws = world(FILES, { submitStatus: 500 });
  const r3 = await ws.API.councilDrainRun(ws.env, NOW);
  t('queue refuses: not ok, the filed file is NOT logged (retried next run), the others are', !r3.ok && r3.errors.some(e => e.step === 'submit') && !ws.w.sheet.some(x => x[2] === 'video-digests/2026-12-10_a.md') && ws.w.sheet.some(x => x[4] === 'no_action'), ws.w.sheet);
  const wl = world({ 'video-digests/2026-12-10_a.md': DIGEST_OK }, { loseItems: 'Vet This' });
  const r4 = await wl.API.councilDrainRun(wl.env, NOW);
  t('an item the queue neither filed nor called a duplicate is not confirmed: error, no log row', !r4.ok && r4.errors.some(e => /not confirmed/.test(e.error)) && wl.w.sheet.length === 1, r4);
  const wr = world(FILES, { failRead: 'video-digests/2026-12-11_b.md' });
  const r5 = await wr.API.councilDrainRun(wr.env, NOW);
  t('a file that cannot be read: not ok, error names it, the rest of the run is still saved', !r5.ok && r5.errors.some(e => /2026-12-11_b/.test(e.error)) && wr.w.sheet.some(x => x[2] === 'video-digests/2026-12-10_a.md'), r5);
  const wa = world({ 'video-digests/2026-12-11_b.md': DIGEST_SKIP }, { appendFails: true });
  const r6 = await wa.API.councilDrainRun(wa.env, NOW);
  t('log write fails: not ok with step log_write', !r6.ok && r6.errors.some(e => e.step === 'log_write'), r6);
  const wd = world({ 'video-digests/2026-12-11_b.md': DIGEST_SKIP }, { dropAppend: true });
  const r7 = await wd.API.councilDrainRun(wd.env, NOW);
  t('log row that does not read back: not ok with step log_verify (writes are verified)', !r7.ok && r7.errors.some(e => e.step === 'log_verify'), r7);
  const wj = world(FILES);
  const jr = await wj.API.schedRunCouncilDrain(wj.env);
  t('scheduler wrapper returns { ok, errors, detail }', typeof jr.ok === 'boolean' && Array.isArray(jr.errors) && jr.detail && typeof jr.detail.filed === 'number', jr);
  const wt = world(FILES); wt.env.GITHUB_READ_TOKEN = 'bad token';
  const r8 = await wt.API.councilDrainRun(wt.env, NOW);
  t('a token with a space is refused before any call', !r8.ok && wt.w.fetches.length === 0);
}

// ---- wiring: scheduler rows, plain-words lines, Apps Script table, no cron, no swallowing catch ----
const gs = fs.readFileSync(new URL('../apps-script/hub-scheduler/HubScheduler.gs', import.meta.url), 'utf8');
for (const [n, dow, day] of [['mon', 1, 'Mon'], ['tue', 2, 'Tue'], ['wed', 3, 'Wed'], ['thu', 4, 'Thu'], ['fri', 5, 'Fri']]) {
  t('SCHED_JOBS has council_drain_' + n, new RegExp(`name: 'council_drain_${n}',\\s+kind: 'weekly',\\s+dow: ${dow}, at: '06:00', run: \\(env\\) => schedRunCouncilDrain\\(env\\)`).test(src));
  t('SCHED_PF_WHAT has council_drain_' + n, new RegExp(`council_drain_${n}: '`).test(src));
  t('HubScheduler.gs JOBS table has council_drain_' + n, new RegExp(`name: 'council_drain_${n}',\\s+run: 'hub', day: '${day}', at: '06:00'`).test(gs));
}
t('crons stay empty', /crons\s*=\s*\[\]/.test(fs.readFileSync(new URL('../wrangler.toml', import.meta.url), 'utf8')));
t('the drain only reads the data repo (no write verb to GitHub in the block)', !/method:\s*'(PUT|POST|PATCH|DELETE)'/.test(block));
t('no empty catch in the block', !/catch\s*(\([^)]*\))?\s*\{\s*\}/.test(block));
t('items are always proposals: tag ADOPT, never COPY', /tag: 'ADOPT'/.test(block) && !/tag: 'COPY'/.test(block));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
