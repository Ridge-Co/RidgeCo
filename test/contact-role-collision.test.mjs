// Queue #458 Item 1: the same phone or email in two roles (owner, owner user, tenant, vendor) is found, recorded and never silent.
// Sandbox: the real functions are sliced out of worker.js; Sheets, SMS and the invite are stubs. Run: node test/contact-role-collision.test.mjs
import fs from 'fs';
const src = fs.readFileSync('worker.js', 'utf8');
function grab(name, kind = 'function') {
  const needle = kind === 'const' ? ('const ' + name + ' =') : (((kind === 'async' ? 'async ' : '') + 'function ' + name + '('));
  const i = src.indexOf(needle);
  if (i < 0) throw new Error('missing ' + name);
  if (kind === 'const') { const e = src.indexOf(';\n', i); return src.slice(i, e + 1); }
  let d = 0, j = src.indexOf('{', i);
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? 'got ' + JSON.stringify(got) : ''); } };

const consts = ['OWNER_ONBOARD_TYPES','OWNER_ONBOARD_SUBTYPES','OWNER_ONBOARD_MAX_PROPERTIES','OWNER_ONBOARD_MAX_UNITS','OWNER_ONBOARD_STATES'].map(n => grab(n, 'const')).join('\n');
const syncFns = ['ooClean','ooDigits','ooPhoneOk','ooEmailOk','ownerOnboardPinCheck','ownerOnboardInferMarket','ownerOnboardValidate','rosterNormDate','tenantDatesError','normalizePhone','contactCollisionsIn'].map(n => grab(n)).join('\n');
const asyncFns = ['contactRoleCollision','withContactCollisions','ownerOnboardSubmit'].map(n => grab(n, 'async')).join('\n');

function world(tabs, opts = {}) {
  const log = { updates: [], adds: [], soft: [], tele: [], sms: [] };
  const json = (b, status = 200) => ({ status, ok: status < 400, _b: b, clone() { return { json: async () => b }; } });
  const env = {};
  const stubs = {
    json, log,
    fetchTabs: async (e, names) => names.map(n => tabs[n] || []),
    fetchTab: async (e, n) => (tabs[n] || []),
    ooFindInvite: async () => ({ ID: '3' }), ooInviteState: () => 'pending', ooInviteProblem: () => 'no', ooPinTaken: async () => false, ooToken: () => 'nonce1',
    updateRow: async (e, tab, id, f) => { log.updates.push({ tab, id, f }); if (tab === 'Owner_Invites' && f.Claim_Nonce) tabs.Owner_Invites = [{ ID: '3', Claim_Nonce: f.Claim_Nonce }]; return json({ success: true }); },
    addRow: async (e, tab, f) => { log.adds.push({ tab, f }); return json({ success: true, id: '900' }); },
    addOwnerWithQBSync: async () => json({ success: true, id: '29' }),
    findSimilarProperties: async () => [],
    ensureColumns: async () => {}, fetchConfig: async () => ({}), sendSMS: async (e, to, m) => { log.sms.push(m); },
    softFail: async (e, where, err) => { log.soft.push({ where, msg: String(err && err.message || err) }); },
    logTelemetry: async (e, r) => { log.tele.push(r); },
  };
  if (opts.failFetch) stubs.fetchTabs = async () => { throw new Error('quota'); };
  const names = Object.keys(stubs);
  const make = new Function(...names, consts + '\n' + syncFns + '\n' + asyncFns + '\nreturn { contactCollisionsIn, contactRoleCollision, withContactCollisions, ownerOnboardSubmit };');
  const fns = make(...names.map(n => stubs[n]));
  return { fns, env, log, json };
}
const good = () => ({ token: 'tok', sms_consent: true, owner: { first: 'Pat', last: 'Lee', business_choice: 'name', business_name: '', phone: '(443) 555-0100', billing_email: 'pat@example.com',
  billing_address: { street: '12 Main St', city: 'Baltimore', state: 'MD', zip: '21201' }, pin: 'pat48213' },
  properties: [{ address: '5 Oak Ave', city: 'Baltimore', type: 'house', units: [{ label: '', status: 'tenant', tenant: { first: 'Sam', last: 'Doe', phone: '410-555-0199', email: '', move_in: '2026-01-01' } }] }] });
const inviteJson = (log) => JSON.parse(log.updates.filter(u => u.tab === 'Owner_Invites' && u.f.Status === 'used')[0].f.Result_Summary);

// ── pure matcher ──
{
  const { fns } = world({});
  const tabs = {
    Owners: [{ ID: '1', First_Name: 'A', Last_Name: 'B', Phone: '+14435550100', Active: 'TRUE' }, { ID: '2', First_Name: 'Old', Last_Name: 'Owner', Billing_Phone: '(443) 555-0100', Active: 'FALSE' }],
    Owner_Users: [{ ID: '5', Name: 'Ou', Email: 'Pat@Example.com ', Active: 'TRUE' }],
    Tenants: [{ ID: '147', First_Name: 'John', Last_Name: 'Doe', Phone: '4435550100', Email: 'pat@example.com', Active: 'FALSE' }],
    Vendors: [{ ID: '9', Name: 'Acme', Phone: '1-443-555-0100', Email: 'x@y.com', Active: 'TRUE' }],
  };
  const hits = fns.contactCollisionsIn(tabs, { phones: ['443-555-0100'], emails: ['pat@example.com'] });
  const has = (role, id, field) => hits.some(h => h.role === role && h.id === id && h.field === field);
  t('phone formats +1 443-555-0100, 4435550100 and (443) 555-0100 all match', has('owner', '1', 'phone') && has('tenant', '147', 'phone') && has('vendor', '9', 'phone') && has('owner', '2', 'phone'), hits);
  t('inactive rows match and say so', hits.find(h => h.id === '147' && h.field === 'phone').active === false && hits.find(h => h.id === '2').active === false);
  t('email-only match is found (case and spaces ignored)', has('owner_user', '5', 'email') && has('tenant', '147', 'email'));
  t('vendor with a different email is not an email hit', !has('vendor', '9', 'email'));
  t('excludeRole + excludeId skips the row being edited', !fns.contactCollisionsIn(tabs, { phones: ['4435550100'], excludeRole: 'tenant', excludeId: '147' }).some(h => h.role === 'tenant'));
  t('same id in another role is NOT skipped', fns.contactCollisionsIn(tabs, { phones: ['4435550100'], excludeRole: 'vendor', excludeId: '1' }).some(h => h.role === 'owner' && h.id === '1'));
  t('blank, short and malformed values match nothing', fns.contactCollisionsIn(tabs, { phones: ['', '123', null], emails: ['', 'nope', null] }).length === 0);
}

// ── onboarding submit ──
{ // active owner with the same phone: refused, nothing written, invite not burned
  const w = world({ Owners: [{ ID: '1', Phone: '+14435550100', Active: 'TRUE' }] });
  const r = await w.fns.ownerOnboardSubmit(w.env, good(), '1.2.3.4');
  t('active owner phone: 409', r.status === 409, r.status);
  t('409 writes nothing (invite not claimed, no rows)', w.log.updates.length === 0 && w.log.adds.length === 0, w.log);
}
{ // the DuPont case: owner phone and email match an inactive tenant. Not refused; recorded on the invite.
  const w = world({ Tenants: [{ ID: '147', First_Name: 'John', Last_Name: 'Doe', Phone: '4435550100', Email: 'pat@example.com', Active: 'FALSE' }] });
  const r = await w.fns.ownerOnboardSubmit(w.env, good(), '1.2.3.4');
  t('tenant overlap does not refuse', r.status === 200 && r._b.success === true, r);
  const inv = w.log.updates.filter(u => u.tab === 'Owner_Invites' && u.f.Status === 'used')[0];
  t('invite marked Needs_Review', inv && inv.f.Needs_Review === 'TRUE', inv && inv.f);
  const s = inviteJson(w.log);
  t('Result_Summary lists the collision (phone and email)', s.collisions.filter(c => c.role === 'tenant' && c.id === '147').map(c => c.field).sort().join() === 'email,phone', s.collisions);
  t('warning names the tenant and says inactive', s.warnings.some(x => /inactive tenant John Doe \(ID 147\)/.test(x)), s.warnings);
  t('the public answer carries no collision detail', JSON.stringify(r._b).indexOf('147') < 0 && JSON.stringify(r._b).indexOf('John') < 0, r._b);
}
{ // a tenant typed in the form with the owner's own phone (the invented tenant)
  const w = world({});
  const b = good(); b.properties[0].units[0].tenant.phone = '443-555-0100';
  const r = await w.fns.ownerOnboardSubmit(w.env, b, '1.2.3.4');
  const s = inviteJson(w.log);
  t('tenant using the owner phone is flagged for review', r.status === 200 && s.warnings.some(x => /owner may have invented a tenant/.test(x)), s.warnings);
}
{ // clean submission: no collisions, no new warning
  const w = world({});
  const r = await w.fns.ownerOnboardSubmit(w.env, good(), '1.2.3.4');
  const inv = w.log.updates.filter(u => u.tab === 'Owner_Invites' && u.f.Status === 'used')[0];
  t('clean submission: no collisions and no review flag', r.status === 200 && inv.f.Needs_Review === 'FALSE' && inviteJson(w.log).collisions.length === 0, inv && inv.f);
}
{ // the read that checks collisions fails: the submission must fail loudly, not skip the check
  const w = world({}, { failFetch: true });
  let threw = '';
  try { await w.fns.ownerOnboardSubmit(w.env, good(), '1.2.3.4'); } catch (e) { threw = String(e.message); }
  t('a failed collision read is not skipped (the submit stops, invite unclaimed)', threw === 'quota' && w.log.updates.length === 0, { threw, u: w.log.updates });
}

// ── admin wrapper ──
{
  const tabs = { Tenants: [{ ID: '147', First_Name: 'John', Last_Name: 'Doe', Phone: '4435550100', Active: 'FALSE' }] };
  const w = world(tabs);
  const saved = w.json({ success: true, id: '77' });
  const r = await w.fns.withContactCollisions(w.env, saved, { role: 'owner', id: '29', phones: ['443-555-0100'], emails: [], where: '/owner/update' }, null);
  t('admin save gets a collisions list and keeps its fields', r._b.success === true && r._b.collisions.length === 1 && r._b.collisions[0].id === '147', r._b);
  t('the collision is also logged to telemetry (not only in the response)', w.log.tele.length === 1 && w.log.tele[0].Job_Type === 'contact_role_collision' && w.log.tele[0].Success === 'FALSE', w.log.tele);
  const p = await w.fns.withContactCollisions(w.env, saved, { role: 'owner', id: '29', phones: ['443-555-0100'], emails: [], where: '/owner/billing' }, 'owner');
  t('a portal session never gets the list', p === saved && !p._b.collisions);
  const none = await w.fns.withContactCollisions(w.env, saved, { role: 'owner', id: '29', phones: ['410-555-9999'], emails: [] }, null);
  t('no overlap: the response is returned untouched', none === saved);
  const err = await w.fns.withContactCollisions(w.env, w.json({ error: 'bad' }, 400), { role: 'owner', id: '29', phones: ['443-555-0100'] }, null);
  t('a failed save is passed through (no check, no collisions)', err.status === 400 && !err._b.collisions);
  const bad = world(tabs, { failFetch: true });
  const f = await bad.fns.withContactCollisions(bad.env, bad.json({ success: true, id: '77' }), { role: 'owner', id: '29', phones: ['443-555-0100'], where: '/owner/update' }, null);
  t('a failed check still returns the save, flags collision_check_failed and reports P1', f._b.success === true && f._b.collision_check_failed === true && bad.log.soft.length === 1 && /^contactRoleCollision:/.test(bad.log.soft[0].where), { b: f._b, s: bad.log.soft });
}

// ── wiring (structure) ──
for (const route of ['/tenant/add', '/tenant/update', '/owner/update', '/owner/billing', '/vendor/add', '/vendor/update']) {
  const line = src.split('\n').find(l => l.includes("path === '" + route + "'") && l.includes('withContactCollisions'));
  t('route ' + route + ' passes its save through withContactCollisions with callerRole', !!line && /callerRole \)/.test(line.replace(/\s+/g, ' ').replace('callerRole)', 'callerRole )')), line && line.slice(0, 120));
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
