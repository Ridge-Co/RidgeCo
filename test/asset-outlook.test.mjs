// Replacement Outlook, Phase 1 (queue #162, Dec 17 2026). Runs the REAL functions out of worker.js (assetLifeTable, assetInstallYear, assetBand, assetOutlook, assetRoute)
// against an in-memory Sheets fake, plus the REAL page functions out of index.html against a tiny DOM stub. Run: node test/asset-outlook.test.mjs
import fs from 'fs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? 'got ' + JSON.stringify(got).slice(0, 500) : ''); } };
function grab(name, isAsync = false, source = src) {
  const i = source.indexOf((isAsync ? 'async ' : '') + 'function ' + name + '('); if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = source.indexOf('{', i);
  for (; j < source.length; j++) { if (source[j] === '{') d++; else if (source[j] === '}') { d--; if (!d) break; } }
  return source.slice(i, j + 1);
}
function line(prefix, source = src) { const i = source.indexOf(prefix); if (i < 0) throw new Error('missing ' + prefix); return source.slice(i, source.indexOf('\n', i)); }
function obj(prefix) { const i = src.indexOf(prefix); const e = src.indexOf('\n};', i) + 3; return src.slice(i, e); }

function world(opts = {}) {
  const h = { tabs: opts.tabs || {}, batches: [], cfgReads: 0, tele: [], cfg: opts.cfg || {} };
  const fetchTabs = async (env, names) => {
    h.batches.push(names.slice());
    if (h.readFail) throw new Error('Sheets API error on GET /values:batchGet: boom');
    return names.map(n => {
      if (!h.tabs[n]) throw new Error('Sheets API error on GET /values:batchGet?ranges=' + n + ': Unable to parse range: ' + n);
      return h.tabs[n];
    });
  };
  const fetchConfig = async () => { h.cfgReads++; return h.cfg; };
  const json = (data, status = 200) => ({ status, ok: status < 300, body: data, json: async () => data });
  const logTelemetry = async (env, r) => { h.tele.push(r); };
  const f = new Function('h', 'fetchTabs', 'fetchConfig', 'json', 'logTelemetry', `
    ${grab('sheetsQuotaBusyError')}
    ${grab('isMissingTabError')}
    ${grab('fiErr')}
    ${obj('const FI_EQUIP_KINDS')}
    ${grab('assetIsoDate')}
    ${line('const assetEasternToday')}
    ${line('const ASSET_TAB')}
    ${grab('assetTelemetry', true)}
    ${grab('assetRoute', true)}
    ${line('const ASSET_LIFE_CONFIG_KEY')}
    ${obj('const ASSET_LIFE_STARTER')}
    ${line('const ASSET_BANDS')}
    ${grab('assetLifeTable')}
    ${grab('assetInstallYear')}
    ${grab('assetBand')}
    ${grab('assetOutlook', true)}
    return { assetLifeTable, assetInstallYear, assetBand, assetOutlook, assetRoute };
  `);
  return Object.assign({ h, env: {} }, f(h, fetchTabs, fetchConfig, json, logTelemetry));
}
const NOW = new Date('2026-12-18T15:00:00Z');   // Eastern today = 2026-12-18, this year = 2026
const U = q => new URL('https://x/assets/outlook' + (q || ''));
const base = () => ({
  Asset_Registry: [
    { ID: '1', Property_ID: 'P1', Unit_ID: 'U1', Kind: 'refrigerator', Brand: 'GE', Model: 'GTS', Serial: 'SECRET123', Year: '2012', Source: 'nameplate_ocr', Active: 'TRUE' },   // age 14 > 13: past
    { ID: '2', Property_ID: 'P1', Unit_ID: '', Kind: 'refrigerator', Brand: 'LG', Model: 'X', Year: String(2026 - 8), Source: 'manual', Active: 'TRUE' },                  // age 8, opens in 1: soon
    { ID: '3', Property_ID: 'P2', Unit_ID: '', Kind: 'furnace', Brand: 'Carrier', Model: 'F', Year: '', Warranty_Start: '', Active: 'TRUE' },                               // unknown age
    { ID: '4', Property_ID: 'P2', Unit_ID: '', Kind: 'microwave', Brand: 'Sharp', Model: 'M', Year: '2020', Active: 'TRUE' },                                               // no life number
    { ID: '5', Property_ID: 'P1', Unit_ID: '', Kind: 'dishwasher', Brand: 'Bosch', Model: 'D', Year: '', Warranty_Start: '2018-06-01', Warranty_Months: '12', Active: 'TRUE' },    // age 8 via warranty
    { ID: '6', Property_ID: 'P1', Unit_ID: '', Kind: 'range', Brand: 'Old', Model: 'Gone', Year: '1999', Active: 'FALSE' },                                                  // inactive: never listed
    { ID: '7', Property_ID: 'P9', Unit_ID: '', Kind: 'dryer', Brand: 'Orphan', Model: 'O', Year: '2024', Active: 'TRUE' },                                                  // property missing
    { ID: '8', Property_ID: 'P2', Unit_ID: '', Kind: 'washer', Brand: 'Typo', Model: 'T', Year: 'next year', Active: 'TRUE' },                                                // bad year text
  ],
  Properties: [{ ID: 'P1', Address: '10 Main St', Owner_ID: 'O1' }, { ID: 'P2', Address: '20 Oak Ave', Owner_ID: 'O2' }],
  Units: [{ ID: 'U1', Property_ID: 'P1', Label: 'Unit A' }],
  Owners: [{ ID: 'O1', First_Name: 'Ann', Last_Name: 'Lee', Phone: '555-0100', Email: 'ann@example.com' }, { ID: 'O2', First_Name: 'Bo', Last_Name: 'Ray' }],
});

// ---- pure functions: life table ----
{
  const { assetLifeTable, assetInstallYear, assetBand } = world();
  const s = assetLifeTable('');
  t('starter values load when the setting is empty', s.table.refrigerator[0] === 9 && s.table.refrigerator[1] === 13 && s.bad.length === 0 && s.from_config.length === 0);
  const c = assetLifeTable('refrigerator:7-10, dishwasher : 6-8');
  t('setting overrides the starter for that kind only', c.table.refrigerator.join() === '7,10' && c.table.dishwasher.join() === '6,8' && c.table.range.join() === '13,15' && c.from_config.join() === 'refrigerator,dishwasher');
  const b = assetLifeTable('refrigerator:abc,dishwasher:9-5,notakind:3-4,furnace:1-99,water_heater:8-12');
  t('bad entries are ignored one by one and reported', b.bad.length === 4 && b.table.refrigerator.join() === '9,13' && b.table.water_heater.join() === '8,12', b);
  t('kind with no number anywhere has no life', assetLifeTable('').table.microwave === undefined);

  // ---- install year ----
  t('Year column wins', assetInstallYear({ Year: '2012', Warranty_Start: '2020-01-01' }, 2026).year === 2012);
  t('year read out of text like "Mfd 2015"', assetInstallYear({ Year: 'Mfd 2015' }, 2026).year === 2015);
  const w = assetInstallYear({ Year: '', Warranty_Start: '2018-06-01' }, 2026);
  t('warranty start year is the fallback and is labelled', w.year === 2018 && w.source === 'warranty_start');
  t('blank year and no warranty is unknown (never guessed from the serial)', assetInstallYear({ Year: '', Serial: 'ABC2019X' }, 2026).year === null);
  t('a future year is not a real install year', assetInstallYear({ Year: '2031' }, 2026).year === null && assetInstallYear({ Year: '2031' }, 2026).bad_year === '2031');

  // ---- band edges for a 9-13 refrigerator ----
  const life = [9, 13];
  t('age 14 is past', assetBand(14, life) === 'past');
  t('age 13 (end of the window) is still soon', assetBand(13, life) === 'soon');
  t('age 9 (window open now) is soon', assetBand(9, life) === 'soon');
  t('age 8 (opens in 1) is soon', assetBand(8, life) === 'soon');
  t('age 7 (opens in 2) is soon', assetBand(7, life) === 'soon');
  t('age 6 (opens in 3) is mid', assetBand(6, life) === 'mid');
  t('age 4 (opens in 5) is mid', assetBand(4, life) === 'mid');
  t('age 3 (opens in 6) is later', assetBand(3, life) === 'later');
  t('age 0 is later', assetBand(0, life) === 'later');
  t('unknown age beats everything', assetBand(null, life) === 'unknown_age' && assetBand(null, null) === 'unknown_age');
  t('known age but no life number is no_life', assetBand(5, null) === 'no_life');
}

// ---- endpoint: bands, filters, privacy, single read ----
{
  const w = world({ tabs: base() });
  const r = await w.assetOutlook(w.env, U(), NOW);
  const b = r.body;
  t('returns ok with the Eastern year', r.status === 200 && b.ok === true && b.this_year === 2026 && b.today === '2026-12-18', b);
  t('inactive rows never listed', !b.rows.some(x => x.id === '6'));
  const by = id => b.rows.find(x => x.id === id);
  t('2012 refrigerator is Past expected life', by('1').band === 'past' && by('1').age === 14 && by('1').life_low === 9 && by('1').life_high === 13, by('1'));
  t('this-year-minus-8 refrigerator is Within 2 years', by('2').band === 'soon' && by('2').age === 8);
  t('blank Year shows under Age unknown (own group, not hidden)', by('3').band === 'unknown_age' && by('3').age === null && by('3').install_year === null);
  t('kind with no life number lands in No life number set', by('4').band === 'no_life');
  t('warranty-start year is used and labelled', by('5').install_year === 2018 && by('5').year_source === 'warranty_start' && by('5').band === 'soon', by('5'));
  t('garbage Year is unknown age and warned about', by('8').band === 'unknown_age' && b.warnings.some(x => /Year that is not a real year/.test(x)), b.warnings);
  t('orphan property is shown, not dropped, and warned', by('7').property === '(property not found)' && b.warnings.some(x => /no longer exists/.test(x)));
  t('counts add up to the rows', Object.values(b.counts).reduce((a, c) => a + c, 0) === b.rows.length && b.count === b.rows.length);
  t('rows are ordered by band: past first, no_life last', b.rows[0].band === 'past' && ['past','soon','mid','later','unknown_age','no_life'].indexOf(b.rows[b.rows.length - 1].band) >= 4 && JSON.stringify(b.rows.map(x => ['past','soon','mid','later','unknown_age','no_life'].indexOf(x.band))) === JSON.stringify(b.rows.map(x => ['past','soon','mid','later','unknown_age','no_life'].indexOf(x.band)).sort((x, y) => x - y)), b.rows.map(x => x.band));
  t('unit name is resolved and the owner comes back as an ID only (no names, phone or email)', by('1').unit === 'Unit A' && by('1').owner_id === 'O1' && !('owner' in by('1')));
  const wire = JSON.stringify(b);
  t('no serial, phone, email, price or cost leaves the endpoint', !/SECRET123|555-0100|ann@example|Serial|Phone|Email|cost|price|\$/i.test(wire.replace(/this_year/, '')), wire.match(/SECRET123|555-0100|ann@example|Serial|Phone|Email|cost|price/i));
  t('ONE batched tab read per page load (plus one Config read)', w.h.batches.length === 1 && w.h.batches[0].join() === 'Asset_Registry,Properties,Units' && w.h.cfgReads === 1, w.h.batches);
  t('filter lists come from all active rows', b.filters.owner_ids.length === 2 && b.filters.properties.length === 3);
  t('a clean call writes one OK telemetry row', w.h.tele.length === 1 && w.h.tele[0].Success === 'TRUE' && w.h.tele[0].Skill_Or_Endpoint === '/assets/outlook', w.h.tele);

  const wo = world({ tabs: base() });
  const ro = (await wo.assetOutlook(wo.env, U('?owner_id=O1'), NOW)).body;
  t('owner filter keeps only that owner\'s properties', ro.rows.every(x => x.owner_id === 'O1') && ro.rows.length === 3 && ro.filters.owner_ids.length === 2, ro.rows.map(x => x.id));
  const rp = (await wo.assetOutlook(wo.env, U('?property_id=P2'), NOW)).body;
  t('property filter', rp.rows.map(x => x.id).sort().join() === '3,4,8');
  const rn = (await wo.assetOutlook(wo.env, U('?owner_id=NOPE'), NOW)).body;
  t('unknown owner gives an empty list, not an error', rn.ok === true && rn.rows.length === 0 && rn.count === 0);
}

// ---- settings change the bands with no deploy; bad setting is ignored for that kind, warned, and logged ----
{
  const w = world({ tabs: base(), cfg: { asset_life_years: 'refrigerator:20-25' } });
  const b = (await w.assetOutlook(w.env, U(), NOW)).body;
  t('changing the life setting changes the bands on the next load', b.rows.find(x => x.id === '1').band === 'later' && b.rows.find(x => x.id === '2').band === 'later', b.rows.map(x => [x.id, x.band]));
  t('the settings editor gets the saved raw text back (for the read-back check)', b.life.raw === 'refrigerator:20-25' && b.life.kinds.find(k => k.kind === 'refrigerator').from_config === true);
  const w2 = world({ tabs: base(), cfg: { asset_life_years: 'refrigerator:oops,dishwasher:6-8' } });
  const b2 = (await w2.assetOutlook(w2.env, U(), NOW)).body;
  t('invalid entry ignored for that kind only', b2.rows.find(x => x.id === '1').band === 'past' && b2.life.kinds.find(k => k.kind === 'dishwasher').low === 6);
  t('page gets a warning naming the bad entry', b2.warnings.some(x => /refrigerator:oops/.test(x)), b2.warnings);
  t('a telemetry row (Success FALSE) names the bad setting', w2.h.tele.some(x => x.Success === 'FALSE' && /bad_life_config: refrigerator:oops/.test(x.Notes)), w2.h.tele);
}

// ---- empty registry and failures ----
{
  const tabs = base(); delete tabs.Asset_Registry;
  const w = world({ tabs });
  const r = await w.assetOutlook(w.env, U(), NOW);
  t('missing Asset_Registry tab = empty list, not an error', r.status === 200 && r.body.ok === true && r.body.rows.length === 0 && r.body.count === 0, r.body);
  t('the empty case re-reads only the other two tabs', w.h.batches.length === 2 && w.h.batches[1].join() === 'Properties,Units', w.h.batches);
  const w2 = world({ tabs: base() }); w2.h.readFail = true;
  const r2 = await w2.assetRoute(w2.env, 'outlook', () => w2.assetOutlook(w2.env, U(), NOW));
  t('forced Sheets failure is a loud 500 (retry-able), never an empty "none"', r2.status === 500 && r2.body.ok === false && !('rows' in r2.body), r2.body);
  t('the failure is logged to Ops_Telemetry', w2.h.tele.some(x => x.Success === 'FALSE' && x.Skill_Or_Endpoint === '/assets/outlook' && /route_error/.test(x.Notes)), w2.h.tele);
}

// ---- role gate (static): admin only, no write path, no public path ----
{
  const pub = src.slice(src.indexOf('const PUBLIC_PATHS = ['), src.indexOf('];', src.indexOf('const PUBLIC_PATHS = [')));
  const roles = src.slice(src.indexOf('const ROLE_SCOPES = {'), src.indexOf('\n};', src.indexOf('const ROLE_SCOPES = {')));
  const ro = src.slice(src.indexOf('HUB_PROD_RO_READ_PATHS'), src.indexOf('HUB_PROD_RO_READ_PATHS') + 1500);
  t('/assets/outlook not in PUBLIC_PATHS', !pub.includes('/assets/outlook'));
  t('/assets/outlook not in ROLE_SCOPES (owner, vendor, tenant sessions get 403)', !roles.includes('/assets/outlook'));
  const wp = src.slice(src.indexOf('const HUB_PROD_WRITE_PATHS = ['), src.indexOf('];', src.indexOf('const HUB_PROD_WRITE_PATHS = [')));
  t('/assets/outlook not in the prod write allow-list', !wp.includes('/assets/outlook'));
  t('route is wired exactly once, as a GET', (src.match(/path === '\/assets\/outlook'/g) || []).length === 1);
  t('no assetOutlook write call (read-only)', !/assetOutlook[\s\S]{0,6000}?(addRow|updateRow|setConfigKey|sheetsRequest\(env, 'POST'|sheetsRequest\(env,'POST')/.test(grab('assetOutlook', true)));
  t('no cron / scheduler row was added for it', !/assetOutlook/.test(fs.readFileSync(new URL('../apps-script/hub-scheduler/HubScheduler.gs', import.meta.url), 'utf8')));
  t('the outlook never reads the owner tab (the existing asset-registry PII guard still holds)', !/Owners|Phone|Email/.test(grab('assetOutlook', true).replace(/\/\/[^\n]*/g, '')));
  t('no swallowing catch in the new code', !/catch\s*\(\w*\)\s*\{\s*\}/.test(grab('assetOutlook', true)));
}

// ---- the page (real functions out of index.html, tiny DOM stub) ----
{
  const names = ['assetOwnerName', 'assetOutlookCardHTML', 'assetOutlookRender', 'assetOutlookFilters', 'assetOutlookLifeEditorHTML', 'assetOutlookLifeValue', 'assetOutlookLoad', 'assetOutlookSaveLife'];
  const els = {}; const mk = id => (els[id] = els[id] || { id, innerHTML: '', textContent: '', value: '' });
  const toasts = [], fails = [];
  const posts = [];
  let apiImpl;
  const factory = new Function('document', 'safeArray', 'esc', 'toast', 'hubReportFailure', 'api', 'state', 'ownerLabel', `
    var _assetOutlook = null;
    ${html.slice(html.indexOf('var ASSET_BAND_INFO'), html.indexOf('function assetOutlookCardHTML'))}
    ${names.map(n => grab(n, false, html)).join('\n')}
    return { assetOutlookCardHTML, assetOutlookRender, assetOutlookFilters, assetOutlookLifeEditorHTML, assetOutlookLifeValue, assetOutlookLoad, assetOutlookSaveLife, set: v => { _assetOutlook = v; }, get: () => _assetOutlook };
  `);
  const document = { getElementById: id => mk(id), querySelectorAll: () => [] };
  const safeArray = a => Array.isArray(a) ? a : [];
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const api = (...a) => apiImpl(...a);
  const state = { owners: [{ ID: 'O1', First_Name: 'Ann', Last_Name: 'Lee' }, { ID: 'O2', First_Name: 'Bo', Last_Name: 'Ray' }] };
  const ownerLabel = o => (o.First_Name + ' ' + o.Last_Name);
  const P = factory(document, safeArray, esc, (m, k) => toasts.push([m, k]), (k, m) => fails.push([k, m]), api, state, ownerLabel);
  const w = world({ tabs: base() });
  const data = (await w.assetOutlook(w.env, U(), NOW)).body;
  P.set(data); P.assetOutlookRender();
  const body = els['asset-outlook-body'].innerHTML;
  t('page shows every group that has rows', ['Past expected life', 'Window opens within 2 years', 'Age unknown, check at next visit', 'No life number set for this kind'].every(s => body.includes(s)), body.slice(0, 200));
  t('the Later group is collapsed, Past is open', /<details open style="margin-bottom:12px"><summary[^>]*><span[^>]*>\d+<\/span>Past expected life/.test(body) && !/<details open[^>]*><summary[^>]*><span[^>]*>\d+<\/span>Later/.test(body), body.slice(0, 300));
  t('Age unknown rows are visible with the plain words', /Install year not recorded/.test(body));
  t('card says where the year came from', /from the warranty start/.test(body));
  t('card never prints a serial, price or cost', !/SECRET123|\$|cost|price/i.test(body));
  t('owner names are looked up from the Hub owners the page already has', /Owner: Ann Lee/.test(body) && /Owner: Bo Ray/.test(body));
  t('summary line counts', /past expected life/.test(els['asset-outlook-summary'].textContent));
  t('warnings render as a visible banner', /no longer exists/.test(els['asset-outlook-warnings'].innerHTML));
  P.set({ rows: [], counts: {}, warnings: [], owner_id: '', property_id: '' }); P.assetOutlookRender();
  t('empty registry shows the empty message, not an error', /No equipment recorded yet/.test(els['asset-outlook-body'].innerHTML) && !/Could not load/.test(els['asset-outlook-body'].innerHTML));
  // error state with retry
  apiImpl = () => Promise.reject(new Error('boom'));
  await P.assetOutlookLoad();
  t('failed load shows a visible error and a retry button (never "none")', /Could not load the outlook: boom/.test(els['asset-outlook-body'].innerHTML) && /Try again/.test(els['asset-outlook-body'].innerHTML) && fails.length === 1, els['asset-outlook-body'].innerHTML);
  // life value builder
  const v = P.assetOutlookLifeValue([{ kind: 'refrigerator', label: 'Refrigerator', low: '9', high: '13' }, { kind: 'range', label: 'Range', low: '', high: '' }, { kind: 'dryer', label: 'Dryer', low: '10', high: '12' }]);
  t('editor builds kind:low-high text and skips blank pairs', v.value === 'refrigerator:9-13,dryer:10-12', v);
  t('one box filled is an error, never guessed', !!P.assetOutlookLifeValue([{ kind: 'dryer', label: 'Dryer', low: '10', high: '' }]).error);
  t('high below low is an error', !!P.assetOutlookLifeValue([{ kind: 'dryer', label: 'Dryer', low: '12', high: '10' }]).error);
  t('both blank everywhere = empty setting (back to starting values)', P.assetOutlookLifeValue([{ kind: 'dryer', label: 'Dryer', low: '', high: '' }]).value === '');
  t('editor shows starting vs your number', /starting value/.test(P.assetOutlookLifeEditorHTML(data.life)));
}

// ---- wiring in index.html ----
{
  t('page div exists once', (html.match(/id="page-asset-outlook"/g) || []).length === 1);
  t('showPage loads it', /if \(name === 'asset-outlook'\) \{ assetOutlookLoad\(\); \}/.test(html));
  t('tool tile exists once on the tools page', (html.match(/data-tool="asset-outlook"/g) || []).length === 1);
  t('page calls only the one read endpoint and /config/set', (html.match(/'\/assets\/outlook'/g) || []).length === 1 && /key: key, value: built\.value/.test(html));
  const page = html.slice(html.indexOf('id="page-asset-outlook"'), html.indexOf('id="page-vendor-onboarding"'));
  t('selects are 16px and 44px tall', (page.match(/min-height:44px;font-size:16px/g) || []).length >= 2);
  t('page carries the "estimates, not a guarantee" line', /not a guarantee or an inspection/.test(page));
}
console.log(`asset-outlook: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
