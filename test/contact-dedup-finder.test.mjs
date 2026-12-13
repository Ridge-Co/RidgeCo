// queue #165 phase 1 (of 3): read-only duplicate finder for tenants and vendors.
// Extracts the REAL adminDuplicateContacts from worker.js and runs it against an in-memory Sheets fake (same convention as wo-void.test.mjs).
import fs from 'fs';
const wsrc = fs.readFileSync('worker.js', 'utf8');
function grab(sig) { const st = wsrc.indexOf(sig); if (st < 0) throw new Error('not found: ' + sig); const o = wsrc.indexOf('{', st); let d = 0, i = o; for (; i < wsrc.length; i++) { if (wsrc[i] === '{') d++; else if (wsrc[i] === '}') { d--; if (!d) break; } } return wsrc.slice(st, i + 1); }
function grabRange(a, b) { const st = wsrc.indexOf(a); const en = wsrc.indexOf(b, st); if (st < 0 || en < 0) throw new Error('range not found: ' + a); return wsrc.slice(st, en); }
function grabConst(sig) { const st = wsrc.indexOf(sig); if (st < 0) throw new Error('not found: ' + sig); const en = wsrc.indexOf('\n};', st); return wsrc.slice(st, en + 3); }
let pass = 0, fail = 0;
const t = (n, c) => { if (c) pass++; else { fail++; console.log('  FAIL:', n); } };

const parts = [
  'const CORS = {};',
  grabRange('const __tabCache = new Map();', '// Google throttles Sheets reads'),
  grab('async function sheetsRequest('), grab('function json(data'),
  grab('async function fetchTabs('),
  grab('function demoTrue('), grab('function demoIsDemoRow('), grab('function demoHide('),
  grab('function normalizePhone('), grab('function contactDupName('), grab('function contactDupPhone('), grab('function contactDupGroups('),
  grabConst('const CONTACT_DUP_REFS = {'), grab('async function adminDuplicateContacts('),
  'return { adminDuplicateContacts };',
].join('\n');

function makeDb(tabs) { const db = {}; for (const [n, rows] of Object.entries(tabs)) { const hs = [...new Set(rows.flatMap(r => Object.keys(r)))]; db[n] = { headers: hs, rows: rows.map(r => hs.map(h => r[h] ?? '')) }; } return db; }
function build(db, opts = {}) {
  const log = { writes: [], reads: 0, failures: [] };
  const f = async (url, o) => {
    const full = url.replace(/^https:\/\/sheets\.googleapis\.com\/v4\/spreadsheets\/[^/]+/, '');
    if (o.method !== 'GET') { log.writes.push(o.method + ' ' + full); return { json: async () => ({}) }; }
    log.reads++;
    if (opts.failRead) return { json: async () => ({ error: { code: 500, message: 'backend down' } }) };
    const ranges = [...new URL(url).searchParams.getAll('ranges')];
    return { json: async () => ({ valueRanges: ranges.map(r => { const tab = db[decodeURIComponent(r)]; return { values: tab ? [tab.headers, ...tab.rows] : [] }; }) }) };
  };
  const mk = new Function('getAccessToken', 'fetch', 'setTimeout', 'reportFailure', parts);
  return Object.assign(mk(async () => 'tok', f, (g) => g(), async (env, x) => { log.failures.push(x); return { ok: true }; }), { log });
}
const call = async (db, type, opts) => { const b = build(db, opts); const res = await b.adminDuplicateContacts({ SHEET_ID: 'S' }, new URL('https://x/admin/duplicate-contacts' + (type ? '?type=' + type : ''))); return { status: res.status, body: await res.json(), log: b.log }; };

const tenantTabs = () => ({
  Tenants: [
    { ID: 'T1', First_Name: 'Ann', Last_Name: 'Lee', Phone: '(410) 555-0101', Email: 'a@x.com', Unit_ID: 'U1', Property_ID: 'P1', PIN: '1234', Active: 'TRUE' },
    { ID: 'T2', First_Name: 'Anna', Last_Name: 'Lee', Phone: '410-555-0101', Email: '', Unit_ID: 'U1', Property_ID: 'P1', PIN: '', Active: 'TRUE' },
    { ID: 'T3', First_Name: 'Bob', Last_Name: 'Ray', Phone: '', Email: 'Bob@X.com ', Unit_ID: 'U2', Property_ID: 'P1', Active: 'TRUE' },
    { ID: 'T4', First_Name: 'Bobby', Last_Name: 'Ray', Phone: '', Email: 'bob@x.com', Unit_ID: 'U2', Property_ID: 'P1', Active: 'TRUE' },
    { ID: 'T5', First_Name: 'Cy', Last_Name: 'Doe', Phone: '', Email: '', Unit_ID: 'U3', Property_ID: 'P2', Active: 'TRUE' },
    { ID: 'T6', First_Name: 'cy ', Last_Name: 'DOE', Phone: '', Email: '', Unit_ID: 'U3', Property_ID: 'P2', Active: 'TRUE' },
    { ID: 'T7', First_Name: 'Cy', Last_Name: 'Doe', Phone: '', Email: '', Unit_ID: 'U9', Property_ID: 'P7', Active: 'TRUE' },
    { ID: 'T8', First_Name: 'Old', Last_Name: 'Gone', Phone: '410-555-0101', Active: 'FALSE' },
    { ID: 'T9', First_Name: 'Sam', Last_Name: '', Phone: '', Unit_ID: 'U4', Property_ID: 'P3', Active: 'TRUE' },
    { ID: 'T10', First_Name: 'Sam', Last_Name: '', Phone: '', Unit_ID: 'U4', Property_ID: 'P3', Active: 'TRUE' },
  ],
  Units: [{ ID: 'U1', Property_ID: 'P1', Tenant_ID: 'T1', Active: 'TRUE' }, { ID: 'U2', Property_ID: 'P1', Tenant_ID: '' }],
  Work_Orders: [{ ID: 'W1', Tenant_ID: 'T1' }, { ID: 'W2', Tenant_ID: 'T1' }, { ID: 'W3', Tenant_ID: 'T2' }, { ID: 'W4', Tenant_ID: 'T2', Voided: 'TRUE' }],
  WO_Tenants: [{ ID: 'L1', WO_ID: 'W3', Tenant_ID: 'T2', Active: 'TRUE' }, { ID: 'L2', WO_ID: 'W1', Tenant_ID: 'T2', Active: 'FALSE' }],
});

{
  const db = makeDb(tenantTabs());
  const before = JSON.stringify(db);
  const r = await call(db, 'tenant');
  t('tenant finder succeeds', r.status === 200 && r.body.success === true);
  const g = r.body.duplicates;
  t('phone group first', g[0].reason === 'phone' && g[0].rows.map(x => x.id).sort().join() === 'T1,T2');
  t('inactive row with the same phone is not in the group', !g[0].rows.some(x => x.id === 'T8'));
  t('phone format differences still match', g[0].rows.length === 2);
  t('email group second, case/space-insensitive', g[1].reason === 'email' && g[1].rows.map(x => x.id).sort().join() === 'T3,T4');
  t('name group = same name at the SAME property only', g[2].reason === 'name' && g[2].rows.map(x => x.id).sort().join() === 'T5,T6');
  t('same name at a different property is not grouped', !g.some(x => x.rows.some(y => y.id === 'T7')));
  t('first-name-only matches are not called duplicates', !g.some(x => x.rows.some(y => y.id === 'T9')));
  t('three groups in all', g.length === 3);
  const t1 = g[0].rows.find(x => x.id === 'T1'), t2 = g[0].rows.find(x => x.id === 'T2');
  t('work order counts (voided not counted)', t1.work_orders === 2 && t2.work_orders === 1);
  t('link counts (inactive link not counted; unit pointer counted)', t1.links === 1 && t2.links === 1);
  t('login flag from PIN', t1.has_login === true && t2.has_login === false);
  t('phone/email-matched tenants are flagged as possibly two people', g[0].may_be_two_people === true && g[2].may_be_two_people === false);
  t('read-only: no write calls at all', r.log.writes.length === 0);
  t('read-only: sheet data unchanged', JSON.stringify(db) === before);
  t('ONE batched read', r.log.reads === 1);
}
{
  const db = makeDb({
    Vendors: [
      { ID: 'V1', Name: 'Acme Plumbing', Phone: '4105550199', Email: '', PIN: 'abc', QBO_Vendor_ID: '55', Active: 'TRUE' },
      { ID: 'V2', Name: 'Acme Plumbing LLC', Phone: '+1 410 555 0199', Email: '', Active: 'TRUE', QBO_Vendor_ID: '56' },
      { ID: 'V3', Name: 'Zed  Roofing', Phone: '', Email: '', Active: 'TRUE' },
      { ID: 'V4', Name: 'zed roofing', Phone: '', Email: '', Active: 'TRUE' },
    ],
    Work_Orders: [{ ID: 'W1', Vendor_ID: 'V1' }, { ID: 'W2', Vendor_ID: 'V2' }, { ID: 'W3', Vendor_ID: 'V2' }],
    Vendor_Bills: [{ ID: 'B1', Vendor_ID: 'V2', Active: 'TRUE' }, { ID: 'B2', Vendor_ID: 'V2', Active: 'FALSE' }],
    Estimates: [{ ID: 'E1', Vendor_ID: 'V1' }], Time_Entries: [{ ID: 'X1', Vendor_ID: 'V1' }],
  });
  const before = JSON.stringify(db);
  const r = await call(db, 'vendor');
  const g = r.body.duplicates;
  t('vendor phone group', g[0].reason === 'phone' && g[0].rows.length === 2);
  t('vendor name group (spacing/case)', g[1].reason === 'name' && g[1].rows.map(x => x.id).sort().join() === 'V3,V4');
  const v1 = g[0].rows.find(x => x.id === 'V1'), v2 = g[0].rows.find(x => x.id === 'V2');
  t('vendor counts: work orders, bills, links', v1.work_orders === 1 && v1.bills === 0 && v1.links === 2 && v2.work_orders === 2 && v2.bills === 1);
  t('vendor login flag and QuickBooks id shown', v1.has_login === true && v2.has_login === false && v1.qb_id === '55' && v2.qb_id === '56');
  t('vendor read-only', r.log.writes.length === 0 && JSON.stringify(db) === before);
}
{
  const r = await call(makeDb(tenantTabs()), 'tenant', { failRead: true });
  t('failed read is an error, not "no duplicates"', r.status === 500 && /Could not check contacts/.test(r.body.error) && r.body.duplicates === undefined);
  t('failed read is reported to the failure log', r.log.failures.length === 1 && r.log.failures[0].where === 'duplicate_contacts_read');
  t('failed read writes to no contact tab', r.log.writes.length === 0);
}
{
  const r = await call(makeDb(tenantTabs()), 'owner');
  t('unknown type is a 400', r.status === 400);
  const r2 = await call(makeDb(tenantTabs()), '');
  t('missing type is a 400', r2.status === 400);
}
{
  const db = makeDb({ Tenants: [{ ID: 'T1', First_Name: 'A', Last_Name: 'B', Phone: '4105550101', Active: 'TRUE' }], Units: [{ ID: 'U1' }], Work_Orders: [{ ID: 'W1' }], WO_Tenants: [{ ID: 'L1' }] });
  const r = await call(db, 'tenant');
  t('no duplicates gives an empty list with success', r.status === 200 && r.body.success === true && r.body.duplicates.length === 0);
}
{
  const r = await call(makeDb({ ...tenantTabs(), Tenants: [{ ID: 'DT1', First_Name: 'Demo', Last_Name: 'One', Phone: '4105550000', Is_Demo: 'TRUE', Active: 'TRUE' }, { ID: 'DT2', First_Name: 'Demo', Last_Name: 'Two', Phone: '4105550000', Is_Demo: 'TRUE', Active: 'TRUE' }] }), 'tenant');
  t('demo rows are left out', r.body.duplicates.length === 0);
}
{
  const route = wsrc.indexOf("path === '/admin/duplicate-contacts'");
  t('route exists', route > 0);
  t('route is not in any portal scope list', !/ROLE_SCOPES[^;]{0,4000}duplicate-contacts/.test(wsrc));
  const sec = wsrc.slice(wsrc.indexOf('async function adminDuplicateContacts('), wsrc.indexOf('// POST /admin/merge-owner'));
  t('finder source has no write helpers', !/\b(updateRow|addRow|ensureColumns|ensureTab|deleteRow)\b/.test(sec));
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
