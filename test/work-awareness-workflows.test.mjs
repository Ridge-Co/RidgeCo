// Work awareness phase 1: guards the two new workflows (right branches, concurrency, permissions, no timer, never a required check).
// Run: node test/work-awareness-workflows.test.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const code = f => fs.readFileSync(root + '.github/workflows/' + f, 'utf8').split('\n').filter(l => !/^\s*#/.test(l)).join('\n');
const ir = code('index-refresh.yml'), pt = code('pr-touches.yml'), pc = code('pr-touches-cleanup.yml');
for (const [n, y] of [['index-refresh.yml', ir], ['pr-touches.yml', pt]]) {
  t(`${n}: no schedule/cron timer`, !/^\s*schedule:/m.test(y) && !/cron:/.test(y));
  t(`${n}: permissions: contents: write at JOB level (none at top level)`, /^    permissions:\n      contents: write$/m.test(y) && !/^permissions:/m.test(y));
  t(`${n}: tabs-free, uses setup-node 24 and checkout with full history`, !/\t/.test(y) && /node-version: '24'/.test(y) && /fetch-depth: 0/.test(y));
  t(`${n}: never force-pushes with raw git (publishing goes through scripts/wa-publish.mjs)`, !/git push/.test(y) && /scripts\/wa-publish\.mjs/.test(y));
}
t('index-refresh: runs on push to main and by hand only', /^on:\n  push:\n    branches: \[main\]\n  workflow_dispatch: \{\}/m.test(ir) && !/pull_request/.test(ir));
t('index-refresh: concurrency group index-refresh with cancel-in-progress', /group: index-refresh\n  cancel-in-progress: true/.test(ir));
t('index-refresh: publishes to branch index-data as an orphan (force) commit, not to pr-touches or main', /--mode orphan --branch index-data/.test(ir) && !/pr-touches/.test(ir.replace(/^name:.*$/m, '')));
t('index-refresh: build runs before publish (a failed build leaves index-data untouched)', ir.indexOf('build-index.mjs') > 0 && ir.indexOf('build-index.mjs') < ir.indexOf('wa-publish.mjs'));
t('pr-touches: pull_request into main (opened, synchronize, reopened) plus workflow_dispatch with pr_number', /pull_request:\n    branches: \[main\]\n    types: \[opened, synchronize, reopened\]/.test(pt) && /workflow_dispatch:\n    inputs:\n      pr_number:/.test(pt));
t('pr-touches: concurrency is per PR number', /group: pr-touches-\$\{\{ github\.event\.pull_request\.number \|\| inputs\.pr_number \}\}/.test(pt));
t('pr-touches: appends (never orphan/force) to branch pr-touches with up to 5 tries, and never targets index-data', /--mode append --branch pr-touches/.test(pt) && /--max-tries 5/.test(pt) && !/index-data/.test(pt) && !/orphan/.test(pt));
t('pr-touches: fetches every open PR head and passes base and other PRs to the script', /refs\/pull\//.test(pt) && /--others/.test(pt) && /--base-ref/.test(pt));
const all = fs.readdirSync(root + '.github/workflows').map(f => [f, fs.readFileSync(root + '.github/workflows/' + f, 'utf8')]);
t('neither new workflow is referenced as a required check anywhere in the repo workflows', !all.some(([f, y]) => f !== 'index-refresh.yml' && f !== 'pr-touches.yml' && /(index-refresh|pr-touches)/.test(y.replace(/^\s*#.*$/gm, ''))));
t('no package.json was added (bare node only)', !fs.existsSync(root + 'package.json'));
t('acorn is vendored with its license and version', /^\/\/ Vendored acorn 8\.\d+\.\d+ .*MIT License/.test(fs.readFileSync(root + 'scripts/vendor/acorn.mjs', 'utf8').split('\n')[0]));
console.log(`\nwork-awareness-workflows: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
