// Queue #257 (Dec 11 2026): weekly appliance recall check against the CPSC list.
// Loads the RECALL-BLOCK out of worker.js and runs it against an in-memory Sheets fake and a fake CPSC.
// Run: node test/asset-recall.test.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pass = 0, fail = 0;
const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
const wsrc = fs.readFileSync(root + 'worker.js', 'utf8');
const gs = fs.readFileSync(root + 'apps-script/hub-scheduler/HubScheduler.gs', 'utf8');
const blockSrc = wsrc.slice(wsrc.indexOf('// ═══ RECALL-BLOCK-START'), wsrc.indexOf('// ═══ RECALL-BLOCK-END'));
t('block found', blockSrc.length > 4000);

function makeEnv(over) {
  over = over || {};
  const st = { tabs: { Asset_Registry: over.assets === undefined ? [] : over.assets, Properties: [{ ID: 'P1', Address: '10 Oak St' }], Units: [{ ID: 'U1', Property_ID: 'P1', Unit_Label: 'Unit 2' }] }, config: Object.assign({}, over.config || {}), failures: [], telemetry: [], adds: 0, failAdd: !!over.failAdd };
  if (over.noRegistry) delete st.tabs.Asset_Registry;
  const stubs = {
    ASSET_TAB: 'Asset_Registry',
    isMissingTabError: e => /missing tab/.test(String(e && e.message)),
    fetchTab: async (env, tab) => { if (!st.tabs[tab]) throw new Error('missing tab ' + tab); return st.tabs[tab].map(r => Object.assign({}, r)); },
    fetchConfig: async () => Object.assign({}, st.config),
    setConfigKey: async (env, b) => { st.config[b.key] = b.value || ''; return { ok: true, clone() { return this; }, json: async () => ({ success: true }) }; },
    ensureTab: async (env, tab) => { if (!st.tabs[tab]) st.tabs[tab] = []; },
    ensureColumns: async () => {},
    invalidateTabCache: () => {},
    addRow: async (env, tab, body) => { st.adds++; if (st.failAdd) return { ok: false, json: async () => ({ error: 'nope' }) }; const id = String(st.tabs[tab].length + 1); st.tabs[tab].push(Object.assign({ ID: id }, body)); return { ok: true, json: async () => ({ id }) }; },
    updateRowVerified: async (env, tab, id, f) => { const r = st.tabs[tab].find(x => String(x.ID) === String(id)); if (!r) throw new Error('row not found'); Object.assign(r, f); return Object.assign({}, r); },
    logTelemetry: async (env, r) => { st.telemetry.push(r); },
    reportFailure: async (env, f) => { st.failures.push(f); return { ok: true }; },
    json: (d, s) => ({ status: s || 200, ok: (s || 200) < 400, body: d, clone() { return this; }, json: async () => d }),
    fiErr: (status, error, message) => ({ status, ok: false, body: { ok: false, error, message } }),
  };
  const names = Object.keys(stubs);
  const fn = new Function(...names, blockSrc + '\nreturn { recallNormModel, recallMatch, recallUrl, recallFetch, recallSince, recallGroupByBrand, schedRunAssetRecallCheck, recallList, recallSetStatus, recallBuildRow, RECALL_BRAND_CAP };');
  return { st, api: fn(...names.map(n => stubs[n])), env: {} };
}
const cpsc = (byBrand, log) => async (url) => {
  const brand = decodeURIComponent(/Manufacturer=([^&]+)/.exec(url)[1]);
  if (log) log.push(brand);
  const v = byBrand[brand];
  if (v instanceof Error) throw v;
  if (typeof v === 'function') return v();
  return { status: 200, text: async () => JSON.stringify(v || []) };
};
const recall = (n, title, desc, model) => ({ RecallNumber: n, RecallDate: '2026-05-01T00:00:00', Title: title, Description: desc, URL: 'https://cpsc.gov/Recalls/' + n, Products: [{ Name: title, Model: model || '', Description: '' }], Manufacturers: [{ Name: 'X' }] });
const asset = (id, brand, model, kind, extra) => Object.assign({ ID: String(id), Property_ID: 'P1', Unit_ID: 'U1', Kind: kind || 'range', Brand: brand, Model: model, Active: 'TRUE' }, extra || {});
const NOW = Date.parse('2026-12-15T12:00:00Z');

{ // pure helpers
  const { api } = makeEnv();
  t('normalize model strips dashes, spaces and slashes', api.recallNormModel('ne63-a6511 /ss') === 'NE63A6511SS');
  t('exact: model appears in the description', api.recallMatch({ Brand: 'Samsung', Model: 'NE63A6511SS', Kind: 'range' }, recall('1', 'Samsung Recalls Ranges', 'Models NE63-A6511SS and NE63A6500SG were sold.')) === 'exact');
  t('exact: model in the Products Model field', api.recallMatch({ Model: 'JJ0212', Kind: 'other' }, recall('2', 'Magnets', 'x', 'JJ0212')) === 'exact');
  t('possible: same kind of appliance, other model', api.recallMatch({ Model: 'ZZ9999X', Kind: 'range' }, recall('3', 'Slide-in Electric Ranges', 'Models AA1111B')) === 'possible');
  t('possible: shares a 6 character model prefix', api.recallMatch({ Model: 'ABC123XYZ', Kind: 'other' }, recall('4', 'Gadgets', 'models ABC123QQ')) === 'possible');
  t('none: unrelated recall', api.recallMatch({ Model: 'ZZ9999X', Kind: 'dishwasher' }, recall('5', 'Lighted Tassels', 'streamers')) === null);
  t('short or digit-free models never match exactly', api.recallMatch({ Model: 'PRO', Kind: 'other' }, recall('6', 'Pro mixer', 'PRO series')) === null && api.recallMatch({ Model: 'ABCDEFG', Kind: 'other' }, recall('7', 'x', 'ABCDEFG')) !== 'exact');
  t('url carries brand and since date, encoded', api.recallUrl('A&B Co', '2026-01-02') === 'https://www.saferproducts.gov/RestWebServices/Recall?format=json&Manufacturer=A%26B%20Co&RecallDateStart=2026-01-02');
  t('first run looks back about 15 years', api.recallSince('', NOW).slice(0, 4) === '2011');
  t('later runs look back to last good run minus 30 days', api.recallSince('2026-12-01T00:00:00.000Z', NOW) === '2026-11-01');
  const g = api.recallGroupByBrand([asset(1, 'Samsung', 'A1B2C3'), asset(2, 'SAMSUNG ', 'D4E5F6'), asset(3, 'LG', ''), asset(4, '', 'X1Y2Z3'), asset(5, 'Bosch', 'B1C2D3', 'dishwasher', { Active: 'FALSE' })]);
  t('one group per distinct brand; rows without brand, model, or inactive are skipped', g.length === 1 && g[0].assets.length === 2, g);
}

{ // fetch failure modes: all throw, none read as "no recalls"
  const { api } = makeEnv();
  const bad = async (res) => { try { await api.recallFetch('Samsung', '2026-01-01', async () => res); return 'returned'; } catch (e) { return String(e.message); } };
  t('HTTP 500 throws', /CPSC check failed for Samsung.*HTTP 500/.test(await bad({ status: 500, text: async () => '' })));
  t('junk body throws', /not JSON/.test(await bad({ status: 200, text: async () => '<html>' })));
  t('JSON that is not a list throws', /not a list/.test(await bad({ status: 200, text: async () => '{"a":1}' })));
  let calls = 0;
  const r = await api.recallFetch('Samsung', '2026-01-01', async () => { calls++; if (calls === 1) throw new Error('network'); return { status: 200, text: async () => '[]' }; });
  t('one retry: a first network error then success returns the list', Array.isArray(r) && calls === 2);
  calls = 0;
  const e2 = await (async () => { try { await api.recallFetch('Samsung', '2026-01-01', async () => { calls++; throw new Error('timeout'); }); } catch (e) { return e; } })();
  t('two failures throw after exactly two tries', e2 && calls === 2);
}

{ // happy path: exact + possible rows, one P1 for the exact one, then dedupe on re-run
  const { st, api, env } = makeEnv({ assets: [asset(1, 'Samsung', 'NE63A6511SS', 'range'), asset(2, 'Samsung', 'RF28R7351SR', 'refrigerator')] });
  const log = [];
  const f = cpsc({ Samsung: [recall('24335', 'Samsung Recalls Slide-in Electric Ranges', 'Model NE63A6511SS, fire hazard.')] }, log);
  const r = await api.schedRunAssetRecallCheck(env, { fetchFn: f, now: NOW });
  t('ok with no errors', r.ok && !r.errors.length, r);
  t('one CPSC call for the brand, not per appliance', log.length === 1 && log[0] === 'Samsung', log);
  t('one exact row written, the refrigerator is not matched to a range recall', st.tabs.Asset_Recalls.length === 1 && st.tabs.Asset_Recalls[0].Match_Kind === 'exact' && st.tabs.Asset_Recalls[0].Asset_ID === '1', st.tabs.Asset_Recalls);
  t('one P1 Needs Attention row naming address, unit, model and link', st.failures.length === 1 && st.failures[0].severity === 'P1' && /asset_recall_match/.test(st.failures[0].where) && /10 Oak St Unit 2/.test(st.failures[0].message) && /NE63A6511SS/.test(st.failures[0].message) && /cpsc\.gov\/Recalls\/24335/.test(st.failures[0].message), st.failures);
  t('clean run moves the last-good date and clears progress', st.config.asset_recall_last_ok === new Date(NOW).toISOString() && st.config.asset_recall_progress === '');
  const r2 = await api.schedRunAssetRecallCheck(env, { fetchFn: f, now: NOW + 7 * 86400000 });
  t('re-run raises nothing new for the same recall, only Last_Seen moves', r2.ok && st.failures.length === 1 && st.tabs.Asset_Recalls.length === 1 && st.tabs.Asset_Recalls[0].Last_Seen === new Date(NOW + 7 * 86400000).toISOString() && r2.detail.seen_again === 1, r2);
}

{ // possible matches are saved but never alerted
  const { st, api, env } = makeEnv({ assets: [asset(1, 'Samsung', 'ZZ9999X', 'range')] });
  const r = await api.schedRunAssetRecallCheck(env, { fetchFn: cpsc({ Samsung: [recall('9', 'Samsung Recalls Ranges', 'Models AA1111B')] }), now: NOW });
  t('possible match saved with Match_Kind possible and no alert', r.ok && st.tabs.Asset_Recalls.length === 1 && st.tabs.Asset_Recalls[0].Match_Kind === 'possible' && st.failures.length === 0, { rows: st.tabs.Asset_Recalls, f: st.failures });
}

{ // CPSC outage for one brand: error with a step name, P2 row naming the brand, no all-clear, retry only that brand
  const { st, api, env } = makeEnv({ assets: [asset(1, 'Samsung', 'NE63A6511SS'), asset(2, 'Bosch', 'SHP65T55UC', 'dishwasher')] });
  const log = [];
  const r = await api.schedRunAssetRecallCheck(env, { fetchFn: cpsc({ Samsung: new Error('boom'), Bosch: [] }, log), now: NOW });
  t('outage returns ok:false with a step name per failed brand', !r.ok && r.errors.some(e => e.step === 'cpsc_fetch:Samsung'), r.errors);
  t('a P2 asset_recall_check row names the unchecked brand', st.failures.some(f => f.where === 'asset_recall_check' && f.severity === 'P2' && /Samsung/.test(f.message) && !/Bosch/.test(f.message)), st.failures);
  t('no all-clear is recorded', !st.config.asset_recall_last_ok);
  t('progress keeps the good brand done and only the failed one to retry', JSON.parse(st.config.asset_recall_progress).done.join() === 'bosch', st.config.asset_recall_progress);
  const log2 = [];
  const r2 = await api.schedRunAssetRecallCheck(env, { fetchFn: cpsc({ Samsung: [recall('1', 'Samsung ranges', 'NE63A6511SS')] }, log2), now: NOW + 86400000 });
  t('next run retries only the failed brand and then records the all-clear', log2.join() === 'Samsung' && r2.ok && !!st.config.asset_recall_last_ok && st.failures.filter(f => /asset_recall_match/.test(f.where)).length === 1, { log2, r2 });
}

{ // 40-brand cap resumes on the next tick
  const assets = Array.from({ length: 45 }, (_, i) => asset(i + 1, 'Brand' + String(i).padStart(2, '0'), 'MODEL' + (1000 + i)));
  const { st, api, env } = makeEnv({ assets });
  const log = [];
  const f = cpsc({}, log);
  const r = await api.schedRunAssetRecallCheck(env, { fetchFn: f, now: NOW });
  t('first slice checks 40 brands and returns partial with progress made', r.partial === true && r.progress_made === true && log.length === 40 && !st.config.asset_recall_last_ok, { n: log.length, r });
  const r2 = await api.schedRunAssetRecallCheck(env, { fetchFn: f, now: NOW + 600000 });
  t('second slice checks the other 5 only, then finishes with an all-clear', !r2.partial && r2.ok && log.length === 45 && new Set(log).size === 45 && !!st.config.asset_recall_last_ok, { n: log.length, r2 });
}

{ // registry not set up (tab missing) and empty registry are clear results, not crashes
  const a = makeEnv({ noRegistry: true });
  const r = await a.api.schedRunAssetRecallCheck(a.env, { fetchFn: cpsc({}), now: NOW });
  t('missing Asset_Registry tab: ok with "registry not set up"', r.ok && r.detail.registry === 'not_set_up' && /not set up/.test(r.message), r);
  const b = makeEnv({ assets: [] });
  const r2 = await b.api.schedRunAssetRecallCheck(b.env, { fetchFn: cpsc({}), now: NOW });
  t('empty registry: ok, nothing to check, CPSC never called', r2.ok && /nothing to check/.test(r2.message));
}

{ // a failed Asset_Recalls write is an error, never a silent skip, and raises no alert
  const { st, api, env } = makeEnv({ assets: [asset(1, 'Samsung', 'NE63A6511SS')], failAdd: true });
  const r = await api.schedRunAssetRecallCheck(env, { fetchFn: cpsc({ Samsung: [recall('1', 'Samsung ranges', 'NE63A6511SS')] }), now: NOW });
  t('write refusal lands in errors with a step name and no alert is raised for an unsaved row', !r.ok && r.errors.some(e => /^save_match:1:1/.test(e.step)) && st.failures.length === 0, r.errors);
}

{ // status route: written and read back; bad input refused
  const { st, api, env } = makeEnv({ assets: [asset(1, 'Samsung', 'NE63A6511SS')] });
  await api.schedRunAssetRecallCheck(env, { fetchFn: cpsc({ Samsung: [recall('1', 'Samsung ranges', 'NE63A6511SS')] }), now: NOW });
  const ok = await api.recallSetStatus(env, { id: '1', status: 'handled', note: 'Called the owner', by: 'Brett' });
  const row = st.tabs.Asset_Recalls[0];
  t('handled keeps who, when and the note', ok.body.ok && row.Status === 'handled' && row.Status_By === 'Brett' && !!row.Status_At && row.Status_Note === 'Called the owner', row);
  const open = await api.recallList(env, { searchParams: new URLSearchParams('') });
  t('handled recall leaves the open list', open.body.count === 0);
  const handled = await api.recallList(env, { searchParams: new URLSearchParams('status=handled') });
  t('and is on the handled list', handled.body.count === 1);
  t('bad status is refused with 400', (await api.recallSetStatus(env, { id: '1', status: 'banana' })).status === 400);
  t('unknown id is refused with 404', (await api.recallSetStatus(env, { id: '99', status: 'handled' })).status === 404);
  t('missing id is refused with 400', (await api.recallSetStatus(env, { status: 'handled' })).status === 400);
}

{ // wiring
  t('SCHED_JOBS entry is weekly Tuesday 07:45', /\{ name: 'asset_recall_check', kind: 'weekly', dow: 2, at: '07:45'/.test(wsrc));
  t('Apps Script JOBS row exists (Tue 07:45, hub)', /name: 'asset_recall_check',\s+run: 'hub', day: 'Tue', at: '07:45'/.test(gs));
  t('severities: match is P1, check is P2', /\[\/\^asset_recall_match\/, 'P1'\]/.test(wsrc) && /\[\/\^asset_recall_check\/, 'P2'\]/.test(wsrc));
  t('dry-run description present (SCHED_PF_WHAT)', /asset_recall_check: 'compares the brand and model/.test(wsrc));
  t('both routes are admin only: not in PUBLIC_PATHS, ROLE_SCOPES or the Hub write lists', ['PUBLIC_PATHS', 'HUB_PROD_WRITE_PATHS', 'HUB_TEST_WRITE_PATHS'].every(n => { const i = wsrc.indexOf('const ' + n + ' = '); return i < 0 || !/assets\/recall/.test(wsrc.slice(i, wsrc.indexOf(';\n', i))); }) && !/assets\/recall/.test(wsrc.slice(wsrc.indexOf('const ROLE_SCOPES = {'), wsrc.indexOf('\n};', wsrc.indexOf('const ROLE_SCOPES = {')))));
  t('block has no swallowing catch (every catch reports, returns or rethrows)', !/catch \([a-z0-9]*\) \{\s*\}/.test(blockSrc));
  t('block never writes to Properties, Units or Work_Orders', !/addRow\(env, '(Properties|Units|Work_Orders)'/.test(blockSrc) && !/updateRow(Verified)?\(env, '(Properties|Units|Work_Orders)'/.test(blockSrc));
  t('block has no cron and no schedule trigger', !/crons|CronTrigger/.test(blockSrc));
  t('block never sends a text, email or QuickBooks call', !/sendSms|sendEmail|sendText|qbRequest|twilio/i.test(blockSrc.replace(/^\/\/.*$/gm, '')));
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
