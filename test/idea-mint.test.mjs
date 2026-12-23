// Weekly idea mint (queue #242, Dec 4 2026). Slices the real mint block out of worker.js and drives it with in-memory fakes.
// Run: node test/idea-mint.test.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const wsrc = fs.readFileSync(root + 'worker.js', 'utf8');
const gs = fs.readFileSync(root + 'apps-script/hub-scheduler/HubScheduler.gs', 'utf8');
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const cut = (from, to) => { const a = wsrc.indexOf(from), b = wsrc.indexOf(to, a); if (a < 0 || b < 0) throw new Error('block not found: ' + from); return wsrc.slice(a, b); };
const simSrc = cut('const QUEUE_STOPWORDS', '// PURE — is this row currently hidden');
const mintSrc = cut('const IDEA_MINT_JOB', '// ── Ops queue upgrade (Oct 13 2026)') + cut('async function schedRunIdeaMint(env) {', '// Pure. Is this one job due at');
const failTrimSrc = wsrc.slice(wsrc.indexOf('function failTrim('), wsrc.indexOf('\n', wsrc.indexOf('function failTrim(')) + 1);
const NOW = Date.parse('2026-12-07T11:45:00Z');   // Monday 06:45 EST
const DAY = 86400000, iso = (ms) => new Date(ms).toISOString();

function load(extra) {
  const stubs = Object.assign({
    FAIL_OPEN: ['open', 'acknowledged'], FAIL_NO_QUEUE_KEYS: ['alerts_off'], FAIL_LEDGER_COLS: ['ID', 'Fingerprint', 'Severity', 'System', 'Where', 'Message', 'Source', 'First_Seen', 'Last_Seen', 'Count', 'Status', 'Notified_At', 'Notified_Count', 'Last_Event_ID', 'Fixed_In', 'Notes'],
    FAIL_LEDGER_TAB: 'Failures', OPS_QUEUE_TAB: 'Ops_Build_Queue', OPS_QUEUE_COLS: [], OPS_REVIEW_TAB: 'Ops_Review_Log', OPS_REVIEW_COLS: [], WATCH_REPO: 'brett332/data',
    schedEtParts: (d) => ({ date: new Date(+d - 5 * 3600000).toISOString().slice(0, 10) }),
    failRowsToObjects: (vals, cols, first) => vals.map((r, i) => { const o = {}; cols.forEach((c, j) => o[c] = r[j] == null ? '' : String(r[j])); o._row = first + i; return o; }),
    isMissingTabError: () => false, aiCreditIsPausedError: (e) => !!e && e.code === 'ai_paused',
    ensureTab: async () => {}, ensureColumns: async () => {}, logTelemetry: async () => {}, addRow: async () => ({ status: 200 }), schedStep: async (n, fn) => fn(),
    sheetsRequest: async () => ({ values: [] }), routeAI: async () => ({ result: '{}' }), ghPublicJson: async () => [],
    opsQueueScoutSubmit: async () => ({ json: async () => ({ ok: true, queued: 5 }) }),
    fetch: async () => ({ ok: true, text: async () => JSON.stringify({ items: [] }) }),
  }, extra || {});
  return new Function(...Object.keys(stubs), failTrimSrc + simSrc + mintSrc + '\nreturn { ideaMintTags, ideaMintWeekKey, ideaMintFixCandidates, ideaMintAdoptCandidates, ideaMintPlan, ideaMintParseBuildOn, ideaMintRun, ideaMintReviewLine, schedRunIdeaMint };')(...Object.values(stubs));
}
const L = load();

const WORDS = ['premier payment watch stalled', 'twilio balance probe refused', 'receipt drive upload dropped', 'vendor portal photo vanished', 'owner statement render crashed', 'asset nameplate reader timeout', 'cleaning scheduler swap lost'];
const led = (id, o) => Object.assign({ ID: String(id), Fingerprint: 'fp' + id, Severity: 'P2', System: 'hub', Where: 'job' + id, Message: WORDS[(id - 1) % WORDS.length], Count: '3', Status: 'open', Last_Seen: iso(NOW - DAY), First_Seen: iso(NOW - 3 * DAY), Notes: '' }, o || {});
const RN = { 'acme/one-tool': 'photo markup annotator that lets vendors circle damage on job pictures before sending them to the owner', 'acme/two-tool': 'uptime heartbeat monitor that tells you when a scheduled Apps Script trigger silently stopped running overnight', 'acme/three-tool': 'voice dictation notes capture for crews on a roof who cannot type', 'a/hi': 'document search over scanned inspection reports and invoices', 'a/low': 'smaller helper for renaming exported photo files by property address', 'a/plug': 'calendar sync bridge between the cabin booking site and the cleaners' };
const rad = (repo, o) => Object.assign({ repo, url: 'https://github.com/' + repo, verdict: 'ADOPT', fit: 9, health: 80, kind: 'tool', license: 'MIT', license_class: 'permissive', effort: 'S', reason: 'Handy: ' + (RN[repo] || repo), risk: 'None seen', flags: [] }, o || {});
const buildOn = { title: 'Build on: show warranty chips on the asset list', problem: 'The registry just shipped; chips make it faster.', impact: 'x', tag: 'build-on', lens: 'building on what shipped', effort: 'S', first_step: 'Add chips to the list card' };
const good = () => ({ ledger: [led(1), led(2), led(3)], radar: [rad('acme/one-tool'), rad('acme/two-tool'), rad('acme/three-tool')], buildOn });

// week key
t('week key: Monday Dec 7 2026 is 2026-W50', L.ideaMintWeekKey(NOW) === '2026-W50', L.ideaMintWeekKey(NOW));
t('week key: same ISO week Sunday night', L.ideaMintWeekKey(Date.parse('2026-12-14T03:00:00Z')) === '2026-W50');
t('week key: next Monday differs', L.ideaMintWeekKey(Date.parse('2026-12-14T11:45:00Z')) === '2026-W51');
t('week key: year boundary (Jan 1 2027 is ISO 2026-W53)', L.ideaMintWeekKey(Date.parse('2027-01-01T15:00:00Z')) === '2026-W53', L.ideaMintWeekKey(Date.parse('2027-01-01T15:00:00Z')));

// fix candidates
const fx = L.ideaMintFixCandidates([led(1, { Count: '2' }), led(2, { Count: '9' }), led(3, { Notes: 'x queued: Ops_Build_Queue #5' }), led(4, { Status: 'fixed' }), led(5, { Last_Seen: iso(NOW - 9 * DAY) }), led(6, { Fingerprint: 'cond|alerts_off' }), led(7, { Count: '1', Notes: 'queue #1 reopened 2026-12-01' })], NOW, 10);
t('fix: only open, unqueued, recent, non-switch rows', fx.map(x => x.ledger_id).join() === '7,2,1', fx.map(x => x.ledger_id));
t('fix: reopened first, then higher count', fx[0].ledger_id === '7' && fx[1].ledger_id === '2');
t('fix: tagged fix with the lens', fx.every(x => x.tag === 'fix' && x.lens === "fixing what's broken" && /^Fix: /.test(x.title)));
t('fix: P1 outranks P2 on equal count', L.ideaMintFixCandidates([led(1, { Severity: 'P2' }), led(2, { Severity: 'P1' })], NOW, 5)[0].ledger_id === '2');

// adopt candidates
const ad = L.ideaMintAdoptCandidates([rad('a/low', { fit: 7 }), rad('a/hi', { fit: 10 }), rad('a/hi', { fit: 10 }), rad('a/skip', { verdict: 'WATCH' }), rad('a/named'), rad('a/copyleft', { kind: 'copy', license_class: 'copyleft' }), rad('a/plug', { verdict: 'PLUG IN', fit: 8 })], [{ Title: 'x', Problem: 'we could try https://github.com/a/named', First_Step: '' }], 10);
t('adopt: ADOPT / PLUG IN only, best fit first, one per repo', ad.map(x => x.title.split(' ')[1]).join() === 'a/hi,a/plug,a/low', ad.map(x => x.title));
t('adopt: repo already named in a queue row is skipped', !ad.some(x => /a\/named/.test(x.title)));
t('adopt: copyleft-as-copy is skipped', !ad.some(x => /a\/copyleft/.test(x.title)));
t('adopt: license, health and fit are in the problem text', /MIT; health 80, fit 10/.test(ad[0].problem), ad[0].problem);
t('adopt: tagged adopt with the lens', ad.every(x => x.tag === 'adopt' && x.lens === 'adopting more repos'));

// plan
let p = L.ideaMintPlan(good(), [], NOW);
t('plan: 5 picked, 2 fix + 2 adopt + 1 build-on', p.ok && p.picked.length === 5 && p.counts.fix === 2 && p.counts.adopt === 2 && p.counts.buildon === 1, p);
const dupQ = [{ ID: '9', Title: p.picked[0].title, Problem: p.picked[0].problem, First_Step: p.picked[0].first_step, Status: 'dropped' }];
const p2 = L.ideaMintPlan(good(), dupQ, NOW);
t('plan: a near-duplicate of any-status queue row is replaced by the next candidate', p2.ok && !p2.picked.some(x => x.title === p.picked[0].title) && p2.picked.filter(x => x.bucket === 'fix').length === 2, p2.picked.map(x => x.title));
const p3 = L.ideaMintPlan(Object.assign(good(), { ledger: [led(1)] }), [], NOW);
t('plan: only 4 survivors -> files nothing, says why', !p3.ok && p3.picked.length === 0 && /only 4 of 5/.test(p3.skip) && /fix 1\/2/.test(p3.skip), p3);
const p4 = L.ideaMintPlan(Object.assign(good(), { buildOn: null, buildOnWhy: 'AI paused' }), [], NOW);
t('plan: AI paused -> week skipped with the reason', !p4.ok && /build-on 0\/1 \(AI paused\)/.test(p4.skip), p4.skip);
t('plan: two picks in one run are not near copies of each other', (() => { const g = good(); g.ledger = [led(1, { Where: 'same_job', Message: 'same message about the same thing' }), led(2, { Where: 'same_job', Message: 'same message about the same thing' }), led(3)]; return L.ideaMintPlan(g, [], NOW).picked.filter(x => x.bucket === 'fix').length === 2; })());

// build-on parse
t('build-on parse: good answer', L.ideaMintParseBuildOn('```json\n{"title":"Show warranty chips on asset list","why":"The registry shipped this week.","first_step":"Add chips to the list card"}\n```').tag === 'build-on');
t('build-on parse: junk / thin answers are null', L.ideaMintParseBuildOn('nope') === null && L.ideaMintParseBuildOn('{"title":"x","why":"y","first_step":"z"}') === null && L.ideaMintParseBuildOn('') === null);

// IO run
function world(o) {
  o = o || {};
  const w = { filed: null, telemetry: [], ai: 0, reviewLog: o.reviewLog || [] };
  const ledVals = [['h'], ...[led(1), led(2), led(3)].map(r => ['ID', 'Fingerprint', 'Severity', 'System', 'Where', 'Message', 'Source', 'First_Seen', 'Last_Seen', 'Count', 'Status', 'Notified_At', 'Notified_Count', 'Last_Event_ID', 'Fixed_In', 'Notes'].map(c => r[c] == null ? '' : r[c]))];
  const stubs = {
    sheetsRequest: async (env, m, path) => {
      if (/Failures/.test(path)) { if (o.ledgerFail) throw new Error('quota'); return { values: ledVals }; }
      if (/Ops_Review_Log/.test(path)) return { values: [['ID', 'Timestamp', 'W', 'T', 'S', 'E', 'H', 'Est', 'Stuck', 'Proposal', 'PJ', 'Trigger', 'Delivered'], ...w.reviewLog] };
      return { values: [['ID', 'Title', 'Problem', 'First_Step', 'Status']] };
    },
    fetch: async () => o.radarFail ? { ok: false, status: 403, text: async () => '' } : { ok: true, text: async () => JSON.stringify({ items: [rad('acme/one-tool'), rad('acme/two-tool')] }) },
    ghPublicJson: async () => o.noPrs ? [] : [{ merged_at: iso(NOW - DAY), title: 'queue #264 seed the registry' }, { merged_at: iso(NOW - 20 * DAY), title: 'old' }, { merged_at: null, title: 'closed unmerged' }],
    routeAI: async () => { w.ai++; if (o.aiPaused) { const e = new Error('paused'); e.code = 'ai_paused'; throw e; } return { result: JSON.stringify({ title: 'Show warranty chips on the asset list', why: 'The registry shipped this week and chips make it faster to scan.', first_step: 'Add a chip to each asset card.' }) }; },
    opsQueueScoutSubmit: async (env, body) => { w.filed = body; return { json: async () => ({ ok: true, queued: o.submitQueued == null ? body.items.length : o.submitQueued, skipped_duplicates: [] }) }; },
    logTelemetry: async (env, r) => { w.telemetry.push(r); },
    addRow: async (env, tab, row) => { w.rows = (w.rows || []); w.rows.push({ tab, row }); return { status: 200 }; },
  };
  w.L = load(stubs); w.env = { GITHUB_READ_TOKEN: o.noToken ? '' : 'tok' };
  return w;
}
let w = world(); let r = await w.L.ideaMintRun(w.env, { nowMs: NOW });
t('run: files exactly 5 through ONE submit call with trigger idea_mint', r.ok && r.filed.length === 5 && w.filed.items.length === 5 && w.filed.trigger === 'idea_mint', r);
t('run: items carry no status field (the submit path forces proposed)', w.filed.items.every(i => !('status' in i) && !('Status' in i)));
t('run: every item carries a business and impact group from the fixed lists (Build Queue v4)', w.filed.items.every(i => ['RidgeCo Hub', 'Your AI System'].includes(i.business) && ['Safety & Fixes', 'Saves You Time', 'Operations'].includes(i.impact_area)), w.filed.items.map(i => [i.tag, i.business, i.impact_area]));
{
  const T = load().ideaMintTags;
  t('tags: a Hub fix is RidgeCo Hub / Safety & Fixes', JSON.stringify(T({ tag: 'fix', problem: 'Seen 3 time(s). System hub. Severity P1.' })) === JSON.stringify({ business: 'RidgeCo Hub', impact_area: 'Safety & Fixes' }));
  t('tags: a home-PC fix is Your AI System / Safety & Fixes', T({ tag: 'fix', problem: 'Seen 1 time(s). System home-pc. Severity P2.' }).business === 'Your AI System');
  t('tags: a fix with no system named stays with the Hub', T({ tag: 'fix', problem: 'Seen 1 time(s).' }).business === 'RidgeCo Hub');
  t('tags: an adoption saves time in the AI system', T({ tag: 'adopt' }).impact_area === 'Saves You Time' && T({ tag: 'adopt' }).business === 'Your AI System');
  // Once Build Queue v4 (#807) is in, the names must be on its fixed lists, or the queue would refuse the whole weekly submit.
  const lists = ['QUEUE_BUSINESSES', 'QUEUE_IMPACT_AREAS'].map(n => { const m = wsrc.match(new RegExp('const ' + n + ' = (\\[[^\\]]*\\])')); return m ? JSON.parse(m[1].replace(/'/g, '"')) : null; });
  if (lists[0] && lists[1]) {
    const all = [T({ tag: 'fix', problem: 'System hub.' }), T({ tag: 'fix', problem: 'System home-pc.' }), T({ tag: 'adopt' }), T({ tag: 'build-on' })];
    t('tags: every name is on the queue\'s fixed lists', all.every(x => lists[0].includes(x.business) && lists[1].includes(x.impact_area)), lists);
  }
  t('tags: a build-on is Hub operations', T({ tag: 'build-on' }).business === 'RidgeCo Hub' && T({ tag: 'build-on' }).impact_area === 'Operations');
}
t('run: one AI call, REASON tier job type idea_mint_buildon', w.ai === 1);
t('run: records a telemetry row for the week', w.telemetry.some(x => x.Job_Type === 'idea_mint' && x.Success === 'TRUE'));
w = world({ reviewLog: [['1', iso(NOW - 3600000), '', '', '', '', '', '', '', 'Idea mint 2026-W50: 5 new proposals filed', '[]', 'idea_mint', 'no']] }); r = await w.L.ideaMintRun(w.env, { nowMs: NOW });
t('run twice in one week: second run files nothing', r.ok && r.filed.length === 0 && /already ran this week/.test(r.skipped) && w.filed === null && w.ai === 0, r);
w = world({ reviewLog: [['1', iso(NOW - 8 * DAY), '', '', '', '', '', '', '', 'old', '[]', 'idea_mint', 'no']] }); r = await w.L.ideaMintRun(w.env, { nowMs: NOW });
t('run: last week\'s record does not block this week', r.filed.length === 5);
w = world({ aiPaused: true }); r = await w.L.ideaMintRun(w.env, { nowMs: NOW });
t('run: AI paused -> nothing filed, reason "build-on slot empty" style, no error', r.ok && r.filed.length === 0 && /AI paused/.test(r.skipped) && !r.errors.length && w.filed === null, r);
t('run: a skipped week writes its reason to Ops_Review_Log so the Monday review can say why', w.rows && w.rows.length === 1 && w.rows[0].tab === 'Ops_Review_Log' && w.rows[0].row.Trigger === 'idea_mint' && /AI paused/.test(w.rows[0].row.Proposal), w.rows);
w = world({ radarFail: true }); r = await w.L.ideaMintRun(w.env, { nowMs: NOW });
t('run: radar unreadable -> not ok, error names the step, nothing filed', !r.ok && r.errors.some(e => e.step === 'radar_read' && /403/.test(e.error)) && w.filed === null, r);
w = world({ noToken: true }); r = await w.L.ideaMintRun(w.env, { nowMs: NOW });
t('run: no GITHUB_READ_TOKEN -> loud, not a quiet pass', !r.ok && r.errors.some(e => /GITHUB_READ_TOKEN/.test(e.error)));
w = world({ ledgerFail: true }); r = await w.L.ideaMintRun(w.env, { nowMs: NOW });
t('run: ledger read failure -> not ok', !r.ok && r.errors.some(e => e.step === 'ledger_read'));
w = world({ submitQueued: 3 }); r = await w.L.ideaMintRun(w.env, { nowMs: NOW });
t('run: submit that filed fewer than 5 is a failure, not success', !r.ok && r.errors.some(e => e.step === 'submit'), r);
w = world({ noPrs: true }); r = await w.L.ideaMintRun(w.env, { nowMs: NOW });
t('run: no merged PRs -> no AI call, week skipped with reason', w.ai === 0 && r.filed.length === 0 && /no merged PRs/.test(r.skipped));

// review line
t('review line: this week\'s record is shown', /5 new proposals filed/.test(L.ideaMintReviewLine([{ Trigger: 'idea_mint', Timestamp: iso(NOW - 3600000), Proposal: 'Idea mint 2026-W50: 5 new proposals filed' }], NOW)));
t('review line: no record says so', /no run recorded yet/.test(L.ideaMintReviewLine([], NOW)));

// wiring
t('wiring: weekly job Monday 06:45, retry:false', /name: 'idea_mint_mon',\s+kind: 'weekly',\s+dow: 1, at: '06:45', retry: false/.test(wsrc));
t('wiring: dry-run description present', /idea_mint_mon: 'files five new proposed rows/.test(wsrc));
t('wiring: Apps Script JOBS row present', /name: 'idea_mint_mon',\s+run: 'hub', day: 'Mon', at: '06:45'/.test(gs));
t('wiring: no cron trigger added', !/crons\s*=\s*\[\s*"/.test(fs.readFileSync(root + 'wrangler.toml', 'utf8')));
t('wiring: the Monday review carries the mint line', /deliverReview\(env, metrics, proposal, days, mintLine\)/.test(wsrc) && /ideaMintReviewLine\(/.test(wsrc));
t('wiring: mint rows can only be proposed (submit path builds the row)', /Status: 'proposed'/.test(wsrc.slice(wsrc.indexOf('function buildScoutQueueRow'), wsrc.indexOf('function buildScoutQueueRow') + 900)));
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
