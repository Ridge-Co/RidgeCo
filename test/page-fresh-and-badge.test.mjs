// Dec 28 2026: wasted Google Sheets reads. (1) the Hub reloads only when the page really changed, once per version; (2) the failure badge asks only from the tab
// being looked at and all tabs share one answer; (3) each Worker instance starts its reads on a random one of the two Google accounts.
import fs from 'fs';
const rd = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
let pass = 0, fail = 0; const t = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const store = (m = new Map()) => ({ getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => { m.set(k, String(v)); }, removeItem: k => { m.delete(k); }, m });
const O = 'https://ridge-co.github.io', PAGE = O + '/RidgeCo/index.html', JS = O + '/RidgeCo/rc-ui.js';
const src = rd('rc-page-fresh.js'), MIN = 60000;
function tab(o = {}) {
  const w = { log: { reload: 0, banner: 0, head: 0, pulled: [] }, live: { [PAGE]: 1000, [JS]: 50 }, clock: Date.UTC(2026, 11, 28, 20), busy: false, stamp: 1 };
  const root = { location: { origin: O, pathname: '/RidgeCo/index.html' }, document: { hidden: false }, localStorage: o.local || store(), sessionStorage: o.session || store(),
    performance: { getEntriesByType: k => k === 'navigation' ? [{ decodedBodySize: o.noSize ? 0 : 1000 }] : [{ name: JS + '?v=1', decodedBodySize: 50 }, { name: 'https://maintenance-hub.brett-2f8.workers.dev/x.js', decodedBodySize: 9 }, { name: O + '/RidgeCo/logo.png', decodedBodySize: 9 }] },
    fetch: async (u, i) => { const b = u.split('?')[0]; if (i && i.method === 'HEAD') { w.log.head++; if (w.down) throw new Error('offline'); return { ok: true, headers: { get: () => w.noTag ? null : 'W/"' + (0x6b32f66d + w.stamp).toString(16) + '-' + w.live[b].toString(16) + '"' } }; } w.log.pulled.push(b + '|' + i.cache); return {}; } };
  new Function('window', src)(root); w.root = root;
  w.on = root.RCPageFresh.watcher({ busy: () => w.busy, banner: () => w.log.banner++, reload: () => w.log.reload++, now: () => w.clock });
  w.say = async (v, ago = 0) => { await w.on({ version: v, deployed_at: new Date(w.clock - ago).toISOString() }); await new Promise(r => setTimeout(r, 0)); };
  return w;
}
{ const w = tab(); await w.say('v1'); await w.say('v1');
  t('no new version: nothing is asked or reloaded', w.log.head === 0 && w.log.reload === 0);
  w.stamp = 99; await w.say('v2');
  t('a merge that did not touch this page (every ETag re-stamped, sizes equal): no reload', w.log.reload === 0 && w.log.banner === 0 && w.log.head === 2, w.log);
  w.clock += 3 * MIN; w.live[JS] = 51; await w.say('v2', 3 * MIN);
  t('pages that publish a few minutes after the Worker are still caught', w.log.reload === 1);
  t('the changed file is pulled past the browser copy first', w.log.pulled.join() === JS + '|reload', w.log.pulled); }
{ const w = tab(); await w.say('v1'); await w.say('v2', 11 * MIN); const h = w.log.head; await w.say('v2', 12 * MIN); await w.say('v2', 13 * MIN);
  t('once settled it stops asking', w.log.head === h && w.log.reload === 0); }
{ const w = tab(); await w.say('v1'); w.live[PAGE] = 1001; w.root.document.hidden = true; await w.say('v2');
  t('a hidden tab does nothing', w.log.head === 0 && w.log.reload === 0); w.root.document.hidden = false; await w.say('v2', 5 * 3600000); t('and reloads once when it is shown', w.log.reload === 1); }
{ const local = store(), session = store(); const w = tab({ local, session }); await w.say('v1'); w.live[PAGE] = 1001; await w.say('v2'); t('changed page: one reload', w.log.reload === 1);
  const w2 = tab({ local, session }); w2.live[PAGE] = 1000; await w2.say('v2'); await w2.say('v2'); t('after that reload the new page does NOT reload again (this was the double reload)', w2.log.reload === 0 && w2.log.head === 0);
  const w3 = tab({ local, session: store() }); await w3.say('v2'); t('a second tab opened fresh does not reload', w3.log.reload === 0); }
{ const local = store(new Map([['rc_build_ver', 'v1']])), session = store(); const w = tab({ local, session }); w.live[PAGE] = 1001; await w.say('v2'); t('opened from the browser\'s old copy: reloads once', w.log.reload === 1);
  const w2 = tab({ local: store(new Map([['rc_build_ver', 'v1']])), session }); w2.live[PAGE] = 1001; await w2.say('v2'); t('still old after that reload: offers the button, never loops', w2.log.reload === 0 && w2.log.banner === 1); }
{ const w = tab(); await w.say('v1'); w.live[PAGE] = 1001; w.busy = true; await w.say('v2'); t('unsaved work: banner, no reload', w.log.reload === 0 && w.log.banner === 1); w.busy = false; await w.say('v2'); t('reloads once the work is saved', w.log.reload === 1); }
for (const [n, set] of [['offline', w => { w.down = true; }], ['no size in the answer', w => { w.noTag = true; }]]) { const w = tab(); await w.say('v1'); set(w); await w.say('v2'); await w.say('v2'); t(n + ': waits first', w.log.reload === 0); await w.say('v2'); t(n + ': cannot tell, so it reloads like before', w.log.reload === 1); }
{ const w = tab({ noSize: true }); await w.say('v1'); for (let i = 0; i < 3; i++) await w.say('v2'); t('browser gives no size: reloads like before', w.log.reload === 1); }
const ix = rd('index.html');
t('the Hub loads the checker before it is used and has a fallback without it', ix.indexOf('<script src="rc-page-fresh.js">') > 0 && ix.indexOf('<script src="rc-page-fresh.js">') < ix.indexOf('RCPageFresh.watcher(') && ix.includes('if (d.version !== booted){ autoReload(dirty); }'));

// badge
const fr = rd('failure-reporter.js'), bs = fr.slice(fr.indexOf('  function badge() {'), fr.indexOf('  if (document.readyState === \'loading\') document.addEventListener(\'DOMContentLoaded\', badge)'));
const shared = store(); let clock = 1e12, hits = 0;
const mk = (hidden, hub = 'P') => { const d = { hidden }, painted = []; const f = new Function('document', 'localStorage', 'Date', 'realFetch', 'hubFor', 'token', 'paint', 'consoleErr', 'BADGE_MS', 'cacheKey', bs + 'return badge;')(d, shared, { now: () => clock }, async () => { hits++; return { ok: true, status: 200, json: async () => ({ counts: { open: 3, acknowledged: 1, P1: 1 } }) }; }, () => 'x', 't', n => painted.push(n), () => {}, 300000, () => 'k' + hub); return { d, painted, run: async () => { f(); await new Promise(r => setTimeout(r, 0)); } }; };
const a = mk(false), b = mk(false), h = mk(true);
await h.run(); t('badge: a hidden tab asks nothing', hits === 0);
await a.run(); await b.run(); t('badge: two tabs, one question', hits === 1 && a.painted[0] === 2 && b.painted[0] === 2, { hits });
for (let i = 0; i < 30; i++) { clock += 120000; await a.run(); await b.run(); await h.run(); } t('badge: three tabs for an hour ask at most 12 times (was 90)', hits - 1 <= 12, hits);
hits = 0; await mk(false, 'S').run(); t('badge: staging and live never share a count', hits === 1);
t('badge: opening Needs Attention clears the shared count', /failures\\\.html\$\/\.test\(location\.pathname\)\) \{ try \{ localStorage\.removeItem\('hub_fail_badge_v2'\)/.test(fr));

// accounts
const w = rd('worker.js'); const fnSrc = w.slice(w.indexOf('function sa2PickSecond('), w.indexOf('async function sa2Report(')) + w.slice(w.indexOf('async function sa2ReadToken('), w.indexOf('// A read that went out on the second account'));
let second = 0; const N = 400;
for (let i = 0; i < N; i++) { const pick = {}; await new Function('sa2Parse', 'getAccessToken2', 'sa2Report', 'SA2_RETRY_AFTER_MS', 'let __readRR = -1, __sa2Broken = null;' + fnSrc + 'return sa2ReadToken;')(() => ({ ok: true }), async () => 'T', async () => {}, 1)({}, pick); if (pick.second) second++; }
t('first reads of 400 new instances split about evenly between the accounts', second > N * 0.38 && second < N * 0.62, second);
t('the start is not chosen at load time (Workers forbid that)', /let __readRR = -1;/.test(w));
console.log(`page-fresh-and-badge: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
