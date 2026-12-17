// Queue #226 wiring guards: the portal smoke workflow, the script and the Hub Scheduler row stay inside the rules.
// The browser script itself is the browser test (scripts/smoke-portals.mjs; mock run: test/manual-verify-portal-smoke.mjs).
// Run: node test/portal-smoke-wiring.test.mjs
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const wf = fs.readFileSync(root + '.github/workflows/portal-smoke.yml', 'utf8');
const script = fs.readFileSync(root + 'scripts/smoke-portals.mjs', 'utf8');
const lib = fs.readFileSync(root + 'scripts/portal-smoke-lib.mjs', 'utf8');
const gs = fs.readFileSync(root + 'apps-script/hub-scheduler/HubScheduler.gs', 'utf8');
const code = (s) => s.split('\n').filter(l => !/^\s*(#|\/\/)/.test(l)).join('\n');

// workflow
t('workflow is started by workflow_dispatch', /^on:\s*\n\s+workflow_dispatch:/m.test(wf));
t('workflow has no schedule and no cron', !/^\s*schedule:/m.test(wf) && !/^\s*-?\s*cron:/m.test(wf));
t('workflow runs one at a time and never cancels a live run', /concurrency:\s*\n\s+group: portal-smoke\s*\n\s+cancel-in-progress: false/.test(wf));
t('workflow gets the token only from the secret HUB_TEST_TOKEN', /HUB_TEST_TOKEN: \$\{\{ secrets\.HUB_TEST_TOKEN \}\}/.test(wf) && !/echo[^\n]*HUB_TEST_TOKEN/.test(wf));
t('workflow closes the window again in an always() step', /if: always\(\)\s*\n\s+env:\s*\n\s+HUB_TEST_TOKEN[^\n]*\n\s+run: node scripts\/smoke-portals\.mjs --close-window/.test(wf));
t('workflow keeps screenshots 14 days, even when red', /if: always\(\)\s*\n\s+uses: actions\/upload-artifact@v4[\s\S]*retention-days: 14/.test(wf));
t('workflow has a timeout under 15+ minutes', /timeout-minutes: 15/.test(wf));
t('workflow pins Playwright', /playwright@1\.\d+\.\d+/.test(wf));
t('workflow can only read the repo', /permissions:\s*\n\s+contents: read/.test(wf));

// script: writes only through ?testmode=1, production is look-only
const sc = code(script);
t('script only builds page addresses with testUrl (?testmode=1) for part A', /testUrl\(opts\.pagesUrl/.test(sc) && /liveUrl\(opts\.pagesUrl/.test(sc));
t('the test address carries testmode=1 and the live address does not', /\+ '\?testmode=1'/.test(lib) && !/liveUrl[^\n]*testmode/.test(lib));
t('part B blocks every non-GET to the production Worker', /ctx\.route\(opts\.prodUrl \+ '\/\*\*'/.test(sc) && /isLookOnlyMethod\(req\.method\(\)\)/.test(sc) && /route\.abort\('blockedbyclient'\)/.test(sc));
t('part B fails the run when a write was blocked', /look-only rule broken/.test(sc));
t('script makes no browser POST/PUT/DELETE of its own (its only POST is the staging test window)', (sc.match(/method: '(POST|PUT|PATCH|DELETE)'/g) || []).length === 1 && /staging\/ui-test-window/.test(sc));
t('the one POST goes to staging only', /opts\.stagingUrl \+ '\/staging\/ui-test-window'|stagingUrl \+ '\/staging\/ui-test-window'/.test(sc) && !/prodUrl[^\n]*method: 'POST'/.test(sc));
t('the window is closed in a finally block and a failed close is a failure', /finally \{[\s\S]*close the test window[\s\S]*closeWindow\(opts\)/.test(sc) && /windowClosed\(body\)/.test(sc));
t('the window is never opened for longer than 30 minutes', /WINDOW_MINUTES = 30/.test(sc));
t('the token is redacted before anything is logged', /redact\(/.test(sc) && !/console\.log\(\s*(opts\.token|token|process\.env\.HUB_TEST_TOKEN)\s*\)/.test(sc) && !/log\([^)]*\$\{[^}]*token[^}]*\}/i.test(sc));
t('a missing token is a loud failure, not a silent skip', /HUB_TEST_TOKEN is not set/.test(sc));
t('flaky steps are retried once (default) and pages run one after another', /retries = 1/.test(lib) && !/Promise\.all/.test(sc));
t('script never touches the fixture/vendor/owner/admin write flows yet (first version = tenant sign-in + list)', /PAGES = \[\s*\{ file: 'tenant\.html'/.test(lib));

// Hub Scheduler row
const tbl = gs.slice(gs.indexOf('var JOBS = ['), gs.indexOf('// ═══ 2. FIXED SETTINGS'));
const row = /\{ name: 'ci_portal_smoke'[^\n]*\},?\s*\n/.exec(tbl);
t('the JOBS table has the ci_portal_smoke row', !!row);
if (row) {
  const obj = vm.runInNewContext('(' + row[0].trim().replace(/,$/, '') + ')');
  t('row: GitHub run of portal-smoke.yml on main at 05:30', obj.run === 'github' && obj.repo === 'Ridge-Co/RidgeCo' && obj.workflow === 'portal-smoke.yml' && obj.ref === 'main' && obj.at === '05:30', obj);
  t('row: ships OFF until Brett adds the secret (C11)', obj.enabled === false);
  t('row: only known fields', Object.keys(obj).every(k => ['name', 'run', 'what', 'enabled', 'every_min', 'at', 'day', 'weekdays', 'repo', 'workflow', 'ref', 'inputs', 'quiet'].includes(k)), Object.keys(obj));
}
// checkJobs_ itself: run the real function against the real table
{
  const start = gs.indexOf('var JOBS = ['), end = gs.indexOf('// ═══ 2. FIXED SETTINGS');
  const pieces = ['JOB_FIELDS =', 'RUN_TYPES ='].map(k => { const i = gs.indexOf('var ' + k); return gs.slice(i, gs.indexOf('\n', i)); });
  const fn = gs.slice(gs.indexOf('function checkJobs_()'), gs.indexOf('\n}\n', gs.indexOf('function checkJobs_()')) + 3);
  const helpers = ['validAt_', 'parseQuiet_'].map(n => { const i = gs.indexOf('function ' + n); return gs.slice(i, gs.indexOf('\n}\n', i) + 3); }).join('\n');
  const days = gs.slice(gs.indexOf('var DAYS'), gs.indexOf('\n', gs.indexOf('var DAYS')));
  const tick = gs.slice(gs.indexOf('var TICK_MINUTES'), gs.indexOf('\n', gs.indexOf('var TICK_MINUTES')));
  try {
    const ctx = vm.createContext({});
    vm.runInContext([gs.slice(start, end), pieces.join('\n'), days, tick, helpers, fn, 'var __r = checkJobs_();'].join('\n'), ctx);
    t('checkJobs_ accepts the whole JOBS table including the new row', ctx.__r && ctx.__r.ok === true, ctx.__r);
  } catch (e) { t('checkJobs_ could be run against the real table', false, String(e.message).slice(0, 200)); }
}
// verifyGithubRun_: a red result already emails Brett (confirmed, nothing added)
t('verifyGithubRun_ turns a red conclusion into an alert (so Brett is emailed)', /return finishGh_\(js, false, job\.workflow \+ ' finished ' \+ String\(mine\.conclusion\)\.toUpperCase\(\)/.test(gs) && /if \(v\.alert\) \{ jobFailure_\(/.test(gs));
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
