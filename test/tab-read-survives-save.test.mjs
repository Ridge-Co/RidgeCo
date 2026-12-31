// Dec 30 2026 (WO-1007): the QuickBooks preview said "Work order not found, trade defaulted to General" and "No owner found" about good records.
// Approving a bill saves the memo to the work order and opens the preview at the same moment. The save cleared the shared tab cache while fetchTabs
// was still waiting for its other tabs, and fetchTabs then went back to that cache for its answer: an empty list, with no error.
// Runs the REAL functions from worker.js.
import fs from 'fs';
const w = fs.readFileSync('worker.js', 'utf8');
function grab(sig) {
  const s = w.indexOf(sig); if (s < 0) throw new Error('not found: ' + sig);
  let i = w.indexOf(') {', s) + 2, d = 0;
  for (; i < w.length; i++) { if (w[i] === '{') d++; else if (w[i] === '}' && !--d) break; }
  return w.slice(s, i + 1);
}
const a = w.indexOf('const __tabCache = new Map();'), b = w.indexOf('// Google throttles Sheets reads');
let pass = 0, fail = 0;
const t = (n, c) => { if (c) pass++; else { fail++; console.log('FAIL:', n); } };
const DATA = {
  Work_Orders: [['ID', 'Property_ID', 'Trade'], ['WO-1', '13', 'Appliance']],
  Properties: [['ID', 'Owner_ID'], ['13', '3']],
  Owners: [['ID', 'Last_Name'], ['3', 'Sample']],
};
const env = { SHEET_ID: 'S' };

// Every Google call waits until the test lets it go, so the order is exact and nothing depends on timing.
function world(opts = {}) {
  const calls = [];
  const fetchImpl = (url, o) => new Promise((res, rej) => {
    const q = [...new URL(url).searchParams.getAll('ranges')];
    const body = o.method !== 'GET' ? {} : q.length ? { valueRanges: q.map(x => ({ values: DATA[x] })) } : { values: DATA[decodeURIComponent(url.split('/values/')[1])] };
    calls.push({ method: o.method, tabs: q, go: () => res({ status: 200, json: async () => body }), die: () => rej(new Error('network down')) });
  });
  const m = new Function('getAccessToken', 'fetch', 'BUILD_VERSION', w.slice(a, b) + '\n' + grab('async function sheetsRequest(') + '\n' + grab('async function fetchTab(') + '\n' +
    grab('async function fetchTabs(') + '\nreturn { sheetsRequest, fetchTab, fetchTabs, __tabCache };')(async () => 'tok', fetchImpl, 'x');
  const until = async (n) => { for (let i = 0; i < 200 && calls.length < n; i++) await new Promise(r => setImmediate(r)); if (calls.length < n) throw new Error('expected call ' + n); return calls[n - 1]; };
  return { ...m, calls, until };
}
const ALL = ['Work_Orders', 'Properties', 'Owners'];
const resolve = ([wo, pr, ow]) => {
  const x = wo.find(r => r.ID === 'WO-1') || {}, p = pr.find(r => r.ID === x.Property_ID) || {}, o = ow.find(r => r.ID === p.Owner_ID);
  return { trade: x.Trade, owner: o && o.Last_Name };
};
async function warm(m) { const p = m.fetchTab(env, 'Work_Orders'); (await m.until(1)).go(); await p; }

// 1. The exact WO-1007 order: work orders already loaded, save in flight, preview starts, save lands, other tabs arrive.
{
  const m = world(); await warm(m);
  const save = m.sheetsRequest(env, 'PUT', '/values/Work_Orders!A2:C2', { values: [['x']] }); const put = await m.until(2);
  const read = m.fetchTabs(env, ALL); const get = await m.until(3);
  t('only the tabs not already loaded are read', get.tabs.join() === 'Properties,Owners');
  put.go(); await save;
  t('the save really cleared the shared copy', !m.__tabCache.has('Work_Orders'));
  get.go(); const r = resolve(await read);
  t('trade survives a save landing mid-read', r.trade === 'Appliance');
  t('owner survives a save landing mid-read', r.owner === 'Sample');
}
// 2. Two screens sharing one read, with everything cleared the moment it arrives.
{
  const m = world();
  const r1 = m.fetchTabs(env, ALL), r2 = m.fetchTabs(env, ALL); const get = await m.until(1);
  const set = m.__tabCache.set.bind(m.__tabCache);
  m.__tabCache.set = (k, v) => { set(k, v); m.__tabCache.delete(k); return m.__tabCache; };
  get.go();
  t('reader 1 keeps its own answer', resolve(await r1).owner === 'Sample');
  t('reader 2 (joined) keeps its own answer', resolve(await r2).owner === 'Sample');
  t('still one Google read for both', m.calls.length === 1);
}
// 3. After a save the next read is fresh, never the old copy.
{
  const m = world(); await warm(m);
  const save = m.sheetsRequest(env, 'PUT', '/values/Work_Orders!A2:C2', { values: [['x']] }); (await m.until(2)).go(); await save;
  const read = m.fetchTabs(env, ['Work_Orders']); const get = await m.until(3);
  t('work orders are read again after a save', get.tabs.join() === 'Work_Orders'); get.go(); await read;
}
// 4. A failed read is still an error, never an empty list.
{
  const m = world(); const read = m.fetchTabs(env, ALL).then(() => 'ok', e => e.message); (await m.until(1)).die();
  t('a failed read throws', (await read) === 'network down');
}
// 5. Second line of defence in the QuickBooks send: forced empty list is reported, refused, and not blamed on the property.
{
  const reports = [];
  const guard = new Function('softFail', 'json', grab('async function qbCoreListsUnread(') + '\nreturn qbCoreListsUnread;')(
    async (_e, where, err, o) => { reports.push({ where, msg: err.message, o }); }, (body, status) => ({ body, status }));
  const row = [{ ID: '1' }];
  const bad = await guard(env, 'qbSendInvoice', '177', { Work_Orders: [], Properties: row, Owners: row, Vendors: row });
  t('refused with 503', bad && bad.status === 503 && bad.body.ok === false);
  t('says what could not load and that nothing was sent', /work orders/.test(bad.body.error) && /nothing was sent/.test(bad.body.error));
  t('reported once as P1', reports.length === 1 && reports[0].o.severity === 'P1');
  t('good lists pass and report nothing', (await guard(env, 'x', '1', { Work_Orders: row, Properties: row, Owners: row, Vendors: row })) === null && reports.length === 1);
  const send = grab('async function qbSendInvoice(');
  t('the guard runs before any owner or trade is worked out', send.indexOf('qbCoreListsUnread(') > 0 && send.indexOf('qbCoreListsUnread(') < send.indexOf('resolveTrade('));
}
console.log(`tab-read-survives-save: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
