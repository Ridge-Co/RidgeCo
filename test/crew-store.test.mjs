// Crew store (Crew Pages Phase 1a, Dec 17 2026): the real CrewStore class run against SQLite (node:sqlite). All names, codes and data are invented.
import { CrewStore, codeAllowed, crewVisitPlan, crewSummary, crewSha256, PIN_MAX_FAILS } from '../crew-store.js';
import { makeState } from './_tasks-sql-shim.mjs';
let pass = 0, fail = 0; const t = (n, c) => { if (c) pass++; else { fail++; console.log('FAIL:', n); } };
const mk = () => new CrewStore(makeState(), {});
const call = async (s, mode, path, body) => {
  const r = await s.fetch(new Request('https://crew.internal' + path, { method: 'POST', headers: mode ? { 'X-Crew-Mode': mode } : {}, body: JSON.stringify(body || {}) }));
  return { status: r.status, j: await r.json() };
};
const A = (s, op, b) => call(s, 'admin', '/admin/' + op, b);
const I = (s, op, b) => call(s, 'internal', '/internal/' + op, b);

async function world() {
  const s = mk();
  const cabin = (await A(s, 'site/save', { name: 'Test Cabin', short: 'Cabin', str_property: 'test-ridge' })).j.id;
  const other = (await A(s, 'site/save', { name: 'Test Town House', short: 'Town' })).j.id;
  const ann = (await A(s, 'person/save', { name: 'Ann Tester', str_cleaner_id: 'C1' })).j.id;          // main cleaner: always
  const rae = (await A(s, 'person/save', { name: 'Rae Tester', str_cleaner_id: 'C3' })).j.id;          // fill-in: scheduled only
  const helperRes = (await A(s, 'person/save', { name: 'Dan Helper' })).j, dan = helperRes.id;         // helper: own link
  const tow = (await A(s, 'person/save', { name: 'Tom Town' })).j.id;                                   // other site only
  await A(s, 'assign/save', { person_id: ann, site_id: cabin, role: 'cleaner', code_access: 'always' });
  await A(s, 'assign/save', { person_id: rae, site_id: cabin, role: 'cleaner', code_access: 'scheduled' });
  await A(s, 'assign/save', { person_id: dan, site_id: cabin, role: 'helper', code_access: 'always' });
  await A(s, 'assign/save', { person_id: tow, site_id: other, role: 'inspector', code_access: 'always' });
  const st = (await A(s, 'state')).j;
  const lock = (await A(s, 'location/save', { site_id: cabin, name: 'Supply box 6', kind: 'supply_box', contents: 'Paper towels, test pods' })).j.id;
  const kit = (await A(s, 'location/save', { site_id: cabin, name: 'Kitchen bin 4', kind: 'kitchen_bin', contents: 'Sugar, coffee pods' })).j.id;
  const tlock = (await A(s, 'location/save', { site_id: other, name: 'Back door lockbox', kind: 'lock' })).j.id;
  await A(s, 'code/save', { location_id: lock, code: '9-1-7' });
  await A(s, 'code/save', { location_id: tlock, code: '4242' });
  return { s, cabin, other, ann, rae, dan, tow, helperToken: helperRes.token, lock, kit, tlock, st };
}

// 0. pure rules
t('always -> ok', codeAllowed('always', false).ok);
t('scheduled + not today -> no', !codeAllowed('scheduled', false).ok && codeAllowed('scheduled', false).reason === 'not_scheduled');
t('scheduled + today -> ok', codeAllowed('scheduled', true).ok);
t('never -> no', !codeAllowed('never', true).ok);

// 1. routes need the Worker's mode header
{ const s = mk(); t('no mode -> 401', (await call(s, '', '/admin/state')).status === 401); t('internal mode cannot reach admin', (await call(s, 'internal', '/admin/state')).status === 401); t('admin mode cannot reach internal', (await call(s, 'admin', '/internal/page', {})).status === 401); }

// 2. setup + links
{
  const w = await world();
  t('helper got a one-time link token', typeof w.helperToken === 'string' && w.helperToken.length === 33);
  const who = (await I(w.s, 'whois', { hash: await crewSha256(w.helperToken) })).j;
  t('helper link resolves to the helper', who.person && who.person.id === w.dan);
  t('a made-up link resolves to nobody', (await I(w.s, 'whois', { hash: await crewSha256('cnope') })).j.person === null);
  t('cleaner has no own link until bound', !w.st.people.find(p => p.id === w.ann).link_set);
  const bind = (await I(w.s, 'bind-str', { str_cleaner_id: 'C1', hash: await crewSha256('STRTOKEN-ann-xxxxxxxxxxxx') })).j;
  t('bind-str links the STR token', bind.person && bind.person.id === w.ann);
  t('bound STR token resolves', (await I(w.s, 'whois', { hash: await crewSha256('STRTOKEN-ann-xxxxxxxxxxxx') })).j.person.id === w.ann);
  await I(w.s, 'forget-str', { str_cleaner_id: 'C1' });
  t('forget-str: the old cleaner link stops at once', (await I(w.s, 'whois', { hash: await crewSha256('STRTOKEN-ann-xxxxxxxxxxxx') })).j.person === null);
  t('cleaner role refused without an STR link', (await A(w.s, 'assign/save', { person_id: w.dan, site_id: w.cabin, role: 'cleaner', code_access: 'always' })).status === 400);
  t('"scheduled" refused for a person with no cleaning schedule', (await A(w.s, 'assign/save', { person_id: w.dan, site_id: w.cabin, role: 'helper', code_access: 'scheduled' })).status === 400);
  const nl = (await A(w.s, 'person/new-link', { id: w.dan })).j;
  t('new helper link: old one stops', (await I(w.s, 'whois', { hash: await crewSha256(w.helperToken) })).j.person === null && (await I(w.s, 'whois', { hash: await crewSha256(nl.token) })).j.person.id === w.dan);
}

// 3. page never carries codes; people only see their own sites
{
  const w = await world();
  const pg = (await I(w.s, 'page', { person_id: w.ann })).j;
  const text = JSON.stringify(pg);
  t('page lists the cabin only', pg.sites.length === 1 && pg.sites[0].id === w.cabin);
  t('page shows locations', pg.sites[0].locations.length === 2 && pg.sites[0].locations.some(l => l.name === 'Supply box 6' && l.has_code));
  t('page never contains a code value', !text.includes('9-1-7') && !text.includes('4242'));
  const town = (await I(w.s, 'page', { person_id: w.tow })).j;
  t('other-site person never sees cabin data', town.sites.length === 1 && !JSON.stringify(town).includes('Test Cabin') && !JSON.stringify(town).includes('Supply box'));
  const st = JSON.stringify((await A(w.s, 'state')).j);
  t('admin state never contains a code value', !st.includes('9-1-7') && !st.includes('4242') && st.includes('"code_set":true'));
}

// 4. PIN + codes
{
  const w = await world();
  t('codes before a PIN -> pin_not_set', (await I(w.s, 'codes', { person_id: w.ann, site_id: w.cabin, pin: '1234' })).j.error === 'pin_not_set');
  t('bad PIN format refused', (await I(w.s, 'set-pin', { person_id: w.ann, pin: '12a4' })).status === 400);
  t('set PIN', (await I(w.s, 'set-pin', { person_id: w.ann, pin: '2468' })).j.ok === true);
  t('cannot overwrite a PIN from the page', (await I(w.s, 'set-pin', { person_id: w.ann, pin: '1111' })).status === 409);
  const wrong = await I(w.s, 'codes', { person_id: w.ann, site_id: w.cabin, pin: '0000' });
  t('wrong PIN -> 401, no codes', wrong.status === 401 && !wrong.j.codes);
  const good = await I(w.s, 'codes', { person_id: w.ann, site_id: w.cabin, pin: '2468' });
  t('right PIN -> the cabin codes only', good.j.ok && good.j.codes.length === 1 && good.j.codes[0].code === '9-1-7');
  t('codes for another site refused (not assigned)', (await I(w.s, 'codes', { person_id: w.ann, site_id: w.other, pin: '2468' })).status === 404);
  for (let i = 0; i < PIN_MAX_FAILS - 1; i++) await I(w.s, 'codes', { person_id: w.ann, site_id: w.cabin, pin: '0000' });
  const fifth = await I(w.s, 'codes', { person_id: w.ann, site_id: w.cabin, pin: '0000' });
  t('5th wrong PIN locks', fifth.status === 429 && fifth.j.error === 'pin_locked');
  t('locked: even the right PIN is refused', (await I(w.s, 'codes', { person_id: w.ann, site_id: w.cabin, pin: '2468' })).j.error === 'pin_locked');
  await A(w.s, 'pin/reset', { id: w.ann });
  t('after reset the person makes a new PIN', (await I(w.s, 'codes', { person_id: w.ann, site_id: w.cabin, pin: '2468' })).j.error === 'pin_not_set');
  const views = (await A(w.s, 'views')).j.views;
  t('every view and refusal is logged', views.length >= 8 && views.some(v => v.ok === 1) && views.some(v => v.reason === 'pin_locked'));
  t('the view log never holds a code', !JSON.stringify(views).includes('9-1-7'));
  // scheduled-only cleaner
  await I(w.s, 'set-pin', { person_id: w.rae, pin: '1357' });
  t('Rae (scheduled only): refused on a day she is not cleaning', (await I(w.s, 'codes', { person_id: w.rae, site_id: w.cabin, pin: '1357', scheduled_today: false })).j.error === 'not_scheduled');
  t('Rae: shown on her scheduled day', (await I(w.s, 'codes', { person_id: w.rae, site_id: w.cabin, pin: '1357', scheduled_today: true })).j.codes.length === 1);
  // one-click switch-off
  await I(w.s, 'set-pin', { person_id: w.dan, pin: '9999' });
  await A(w.s, 'person/flags', { id: w.dan, codes_off: true });
  t('codes switched off for a person', (await I(w.s, 'codes', { person_id: w.dan, site_id: w.cabin, pin: '9999' })).j.error === 'switched_off');
  t('page shows codes off', (await I(w.s, 'page', { person_id: w.dan })).j.sites[0].codes === 'off');
}

// 5. switch (old page forwards only when ON) and inactive people
{
  const w = await world();
  t('switch off by default', (await I(w.s, 'switch-status', { str_cleaner_id: 'C1' })).j.crew_page_on === false);
  await A(w.s, 'person/flags', { id: w.ann, crew_page_on: true });
  t('switch on', (await I(w.s, 'switch-status', { str_cleaner_id: 'C1' })).j.crew_page_on === true);
  await A(w.s, 'person/flags', { id: w.ann, crew_page_on: false });
  t('switch is reversible', (await I(w.s, 'switch-status', { str_cleaner_id: 'C1' })).j.crew_page_on === false);
  t('unknown cleaner -> off (never forwards)', (await I(w.s, 'switch-status', { str_cleaner_id: 'C9' })).j.crew_page_on === false);
  await A(w.s, 'person/save', { id: w.dan, name: 'Dan Helper', active: false });
  t('inactive person: page refused', (await I(w.s, 'page', { person_id: w.dan })).status === 404);
}

// 6. bulk paste of locations, codes stay out of it
{
  const w = await world();
  const r = (await A(w.s, 'location/bulk', { site_id: w.cabin, text: 'Supply box 1 | supply_box | Toilet paper, paper towels\nFootlocker (small cabin) | footlocker | Cleaning backups\nKitchen bin 4 | kitchen_bin | Sugar, coffee, tea' })).j;
  t('bulk: 2 added, 1 updated by name', r.added === 2 && r.updated === 1);
  t('bulk refuses a line with no name', (await A(w.s, 'location/bulk', { site_id: w.cabin, text: ' | other | x' })).status === 400);
}

// 7. visit plan (work day / turnover / unknown)
{
  const today = '2026-12-17';
  const v = (kind, date, status, mine) => ({ kind, date, status: status || 'covered', mine: !!mine, next: '2026-12-20' });
  t('cleaner: own pre-arrival clean = work day', crewVisitPlan({ views: [v('checkout', '2026-12-18', 'covered', false), v('prearrival', '2026-12-19', 'covered', true)], today, role: 'cleaner' }).layout === 'work_day');
  t('cleaner: own checkout clean = turnover', crewVisitPlan({ views: [v('checkout', '2026-12-17', 'covered', true)], today, role: 'cleaner' }).layout === 'turnover');
  t('cleaner with nothing scheduled = none', crewVisitPlan({ views: [v('checkout', '2026-12-18')], today, role: 'cleaner' }).layout === 'none');
  const unk = crewVisitPlan({ views: [v('prearrival', '2026-12-17', 'ext_covered')], today, role: 'helper', feedChecked: true, feedOk: false });
  t('calendar-typed visit + unreadable bookings = says so, never guesses', unk.layout === 'unknown' && unk.warning === 'bookings_unreadable');
  t('helper sees the next site visit', crewVisitPlan({ views: [v('prearrival', '2026-12-18', 'ext_covered')], today, role: 'helper', feedChecked: true, feedOk: true }).layout === 'work_day');
  t('past visits ignored', crewVisitPlan({ views: [v('prearrival', '2026-12-16', 'covered', true)], today, role: 'cleaner' }).layout === 'none');
}

// 8. summary email (Phase 0): skipped when empty, groups by kind, events acked once
{
  t('nothing to say -> no email', crewSummary({ events: [], headsUps: [], today: '2026-12-17' }) === null);
  const m = crewSummary({ today: '2026-12-17', headsUps: [{ text: 'Fri Dec 19: work day at Test Cabin (no guests since last clean).' }], events: [{ kind: 'code_view', person_name: 'Ann', site_name: 'Test Cabin' }, { kind: 'code_view', person_name: 'Ann', site_name: 'Test Cabin' }, { kind: 'pin_locked', text: 'Rae typed a wrong PIN 5 times.' }] });
  t('summary has the heads-up, a grouped view line and the problem', m && m.html.includes('work day') && m.html.includes('Ann at Test Cabin (2 times)') && m.html.includes('Needs a look'));
  t('summary escapes HTML', crewSummary({ today: 'x', headsUps: [], events: [{ kind: 'admin_change', text: '<b>x</b>' }] }).html.includes('&lt;b&gt;'));
  const w = await world();
  const pend = (await I(w.s, 'summary-pending', { keys: ['hu|2026-12-19'] })).j;
  t('pending events listed, heads-up key not sent yet', pend.events.length > 0 && pend.already_sent.length === 0);
  await I(w.s, 'summary-ack', { ids: pend.events.map(e => e.id), keys: ['hu|2026-12-19'] });
  const again = (await I(w.s, 'summary-pending', { keys: ['hu|2026-12-19'] })).j;
  t('after ack: no repeat events, heads-up marked sent', again.events.length === 0 && again.already_sent[0] === 'hu|2026-12-19');
  t('events never hold a code', !JSON.stringify(pend.events).includes('9-1-7'));
}

console.log(`crew-store: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
