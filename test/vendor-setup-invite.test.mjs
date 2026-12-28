// Queue #390: the two public vendor-setup routes need a single-use invite link. Handlers are source-sliced from
// worker.js and run against a fake sheet with stubbed helpers (no network, no AI call).
import fs from 'fs';
const src = fs.readFileSync('worker.js', 'utf8');
function grab(name, kind = 'function') {
  const needle = kind === 'const' ? ('const ' + name + ' =') : (kind === 'async' ? ('async function ' + name + '(') : ('function ' + name + '('));
  const i = src.indexOf(needle);
  if (i < 0) throw new Error('missing ' + name);
  if (kind === 'const') { const e = src.indexOf('\n', i); return src.slice(i, e); }
  let d = 0, j = src.indexOf('{', i);
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? 'got ' + JSON.stringify(got) : ''); } };

function world() {
  const tabs = { Vendor_Invites: [], Vendors: [] };
  const w = { tabs, ai: 0, softFails: [], failWrites: false, nextId: 1 };
  const json = (o, status = 200) => ({ ok: status < 400, status, _body: o, clone() { return this; }, async json() { return o; } });
  const stubs = {
    json,
    PORTAL_BASE: 'https://portal.example',
    ensureTab: async () => {},
    ensureColumns: async () => {},
    fetchTab: async (env, tab) => tabs[tab].map(r => ({ ...r })),
    addRow: async (env, tab, f) => { if (w.failWrites && tab === 'Vendors') throw new Error('sheet down'); const row = { ID: String(w.nextId++), ...f }; tabs[tab].push(row); return json({ success: true, id: row.ID }); },
    updateRowVerified: async (env, tab, id, f) => { const r = tabs[tab].find(x => String(x.ID) === String(id)); if (!r) throw new Error('no row'); Object.assign(r, f); },
    softFail: async (env, where, e, o) => { w.softFails.push({ where, severity: o && o.severity }); },
    contactCardExtractFromBody: async () => { w.ai++; return json({ first_name: 'A' }); },
    ooToken: () => 'T'.repeat(24) + String(w.nextId),
  };
  const names = Object.keys(stubs);
  const code = ['VENDOR_INVITE_HEADERS', 'VENDOR_INVITE_EXTRACT_CAP', 'VENDOR_EXTRACT_MAX_B64', 'VENDOR_SETUP_TRY_AGAIN'].map(n => grab(n, 'const')).join('\n') + '\n' +
    ['ooClean', 'ooDigits', 'vendorInviteState', 'vendorInviteProblem'].map(n => grab(n)).join('\n') + '\n' +
    ['vendorInviteTab', 'vendorInviteFind', 'vendorInviteGate', 'vendorSetupInviteCreate', 'vendorSetupInviteRevoke', 'vendorSetupContactExtract', 'vendorSetupSubmit'].map(n => grab(n, 'async')).join('\n') +
    '\nreturn { vendorSetupInviteCreate, vendorSetupInviteRevoke, vendorSetupContactExtract, vendorSetupSubmit, vendorInviteState };';
  w.h = new Function(...names, code)(...names.map(n => stubs[n]));
  return w;
}
const good = { Name: 'Sam Vendor', Phone: '(410) 555-0142', Email: 'sam@example.com', Markets: 'Baltimore' };
const mk = async (w, days) => (await w.h.vendorSetupInviteCreate({}, { days }))._body;

// create: link and token shape
let w = world(); let c = await mk(w);
t('create returns a link with a 20-40 char token', /vendor-setup\.html\?t=[A-Za-z0-9_-]{20,40}$/.test(c.link), c.link);
t('create saves one pending invite', w.tabs.Vendor_Invites.length === 1 && w.tabs.Vendor_Invites[0].Status === 'pending');
t('default lifetime is 14 days', Math.round((Date.parse(c.expires) - Date.now()) / 86400000) === 14);
const tok = (cc) => cc.link.split('t=')[1];

// no token, junk token, unknown token: 403, no row, no AI
for (const bad of [undefined, '', 'short', 'x'.repeat(24), 'bad token with spaces and more']) {
  w = world(); await mk(w);
  let r = await w.h.vendorSetupSubmit({}, { ...good, t: bad });
  t('submit refused for token ' + JSON.stringify(bad), r.status === 403 && w.tabs.Vendors.length === 0, r.status);
  r = await w.h.vendorSetupContactExtract({}, { base64: 'AAAA', t: bad });
  t('extract refused for token ' + JSON.stringify(bad) + ' and no AI call', r.status === 403 && w.ai === 0, r.status);
}
t('refusal message is in English and Spanish', /Este enlace/.test((await world().h.vendorSetupSubmit({}, good))._body.message));

// valid submit: one pending_review row, invite used, second submit refused
w = world(); c = await mk(w);
let r = await w.h.vendorSetupSubmit({}, { ...good, t: tok(c) });
t('valid submit saves exactly one pending_review row', r.ok && w.tabs.Vendors.length === 1 && w.tabs.Vendors[0].Status === 'pending_review');
t('phone cleaned to 10 digits', w.tabs.Vendors[0].Phone === '4105550142', w.tabs.Vendors[0].Phone);
t('invite marked used with vendor id', w.tabs.Vendor_Invites[0].Status === 'used' && w.tabs.Vendor_Invites[0].Vendor_ID === w.tabs.Vendors[0].ID && !!w.tabs.Vendor_Invites[0].Used_Date);
r = await w.h.vendorSetupSubmit({}, { ...good, t: tok(c) });
t('second submit on the same link refused, no second row', r.status === 403 && w.tabs.Vendors.length === 1);

// field caps
w = world(); c = await mk(w);
await w.h.vendorSetupSubmit({}, { Name: 'N'.repeat(500), Markets: 'M'.repeat(900), Rate_Notes: 'R'.repeat(900), Phone: '1'.repeat(30), t: tok(c) });
const v = w.tabs.Vendors[0];
t('field lengths capped', v.Name.length <= 120 && v.Markets.length <= 300 && v.Rate_Notes.length <= 300 && v.Phone.length <= 10, [v.Name.length, v.Markets.length, v.Phone.length]);
w = world(); c = await mk(w);
r = await w.h.vendorSetupSubmit({}, { Name: '  ', t: tok(c) });
t('blank name is 400 and the invite is not spent', r.status === 400 && w.tabs.Vendor_Invites[0].Status === 'pending');

// expired / revoked / used states
w = world(); c = await mk(w); w.tabs.Vendor_Invites[0].Expires_Date = new Date(Date.now() - 1000).toISOString();
r = await w.h.vendorSetupSubmit({}, { ...good, t: tok(c) });
t('expired link refused with its own message', r.status === 403 && r._body.error === 'invite_expired' && w.tabs.Vendors.length === 0);
w = world(); c = await mk(w);
await w.h.vendorSetupInviteRevoke({}, { id: w.tabs.Vendor_Invites[0].ID });
r = await w.h.vendorSetupSubmit({}, { ...good, t: tok(c) });
t('revoked link refused', r.status === 403 && r._body.error === 'invite_revoked' && w.tabs.Vendors.length === 0);
r = await w.h.vendorSetupInviteRevoke({}, {}); t('revoke needs an id', r.status === 400);
r = await w.h.vendorSetupInviteRevoke({}, { id: '999' }); t('revoke of unknown id is 404', r.status === 404);

// contact-extract: valid token reads, 6th is 429, big file is 413 before AI
w = world(); c = await mk(w);
for (let i = 1; i <= 5; i++) { r = await w.h.vendorSetupContactExtract({}, { base64: 'AAAA', t: tok(c) }); t('read ' + i + ' allowed', r.ok); }
t('five reads called the AI five times', w.ai === 5, w.ai);
r = await w.h.vendorSetupContactExtract({}, { base64: 'AAAA', t: tok(c) });
t('sixth read is 429 and does not call the AI', r.status === 429 && w.ai === 5);
t('extract does not spend the invite', w.tabs.Vendor_Invites[0].Status === 'pending');
w = world(); c = await mk(w);
r = await w.h.vendorSetupContactExtract({}, { base64: 'A'.repeat(8000001), t: tok(c) });
t('oversize upload is 413 before any AI call', r.status === 413 && w.ai === 0);
r = await w.h.vendorSetupContactExtract({}, { t: tok(c) }); t('missing file is 400', r.status === 400 && w.ai === 0);

// a failed Vendors write gives the invite back, loudly
w = world(); c = await mk(w); w.failWrites = true;
r = await w.h.vendorSetupSubmit({}, { ...good, t: tok(c) });
t('failed save answers 503 and logs a P1', r.status === 503 && w.softFails.some(f => f.severity === 'P1' && f.where === 'vendorSetupSubmit:write'), w.softFails);
t('failed save gives the invite back', w.tabs.Vendor_Invites[0].Status === 'pending');

// routing: public vs admin
const pub = src.slice(src.indexOf('const PUBLIC_PATHS'), src.indexOf(']', src.indexOf('const PUBLIC_PATHS')));
t('vendor-setup submit and contact-extract stay public (handlers self-verify)', pub.includes("'/vendor-setup/submit'") && pub.includes("'/vendor-setup/contact-extract'"));
t('invite create and revoke are NOT public', !pub.includes('/vendor-setup/invite'));
t('router sends the public paths to the invite-checked handlers', src.includes("path === '/vendor-setup/contact-extract') return await vendorSetupContactExtract(env, body)") && src.includes("path === '/vendor-setup/submit')      return await vendorSetupSubmit(env, body)"));
t('logged-in Hub paths unchanged', src.includes("path === '/contact-card/extract')     return await contactCardExtractFromBody(env, body)"));

// pages
const page = fs.readFileSync('vendor-setup.html', 'utf8');
t('vendor page sends the link token on public calls only', /else \{ body = Object\.assign\(\{\}, body \|\| \{\}, \{t: INVITE_T\}\); \}/.test(page));
t('vendor page explains a missing link in English and Spanish', /NO_LINK_MSG[^;]*\/ Esta p/.test(page));
t('vendor page shows no money words', !/payment|invoice|profit|cost/i.test(page.replace(/Payment_Address/g, '')));
const idx = fs.readFileSync('index.html', 'utf8');
t('Hub has the copy-a-setup-link action', idx.includes("copyVendorSetupLink()") && idx.includes("'/vendor-setup/invite/create'"));

console.log(`vendor-setup-invite: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
