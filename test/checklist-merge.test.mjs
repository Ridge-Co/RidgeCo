// CHECKLIST SAVES STOP LOSING WORK (Dec 21 2026, queue 451). Numbers follow section 4 of claude/tracked-items-brief-p1a-checklist-save-fix-dec15.md.
// The merge rules run for real; saveChecklist runs for real over stubbed Sheets helpers, including forced failures.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = read('worker.js'), vendor = read('vendor.html'), wo = read('wo.html'), hub = read('index.html');
const grab = (text, sig) => { const i = text.indexOf(sig); assert.ok(i >= 0, 'missing ' + sig); return text.slice(i, text.indexOf('\n}\n', i) + 3); };
const block = src.slice(src.indexOf('const CHECKLIST_REASONS = ['), src.indexOf("// role: 'vendor' for a vendor session"));
const pjc = "const parseJsonCell = (c, fb) => { if (c == null || String(c).trim() === '') return fb; try { return JSON.parse(c); } catch (e) { return fb; } };\n";
const H = new Function(pjc + block + grab(src, 'function parseChecklistItems(') + grab(src, 'function mergeVendorChecklist(') + grab(src, 'function woDupResetChecklist(') + grab(src, 'function helperChecklistMerge(') +
  'return { mergeChecklist, mergeVendorChecklist, parseChecklistItems, woDupResetChecklist, checklistForNew, checklistReadStrict, CHECKLIST_REASONS };')();
const L = (t, o) => Object.assign({ t, done: false, code: '', why: '' }, o);
const P = a => H.parseChecklistItems(a);
const texts = r => r.lines.map(l => l.t).join('|');
const admin = (current, base, incoming, mode = 'structure') => H.mergeChecklist({ current: P(current), base: base && P(base), incoming: P(incoming), role: 'admin', mode });
const vend = (current, changes, base) => H.mergeChecklist({ current: P(current), base: base && P(base), changes, role: 'vendor', mode: 'progress' });

test('1 a vendor tick on an older page keeps the line Brett added since', () => {
  const r = vend([L('A', { id: 'La' }), L('B', { id: 'Lb' }), L('C', { id: 'Lc' })], [{ id: 'La', t: 'A', done: true }], [L('A', { id: 'La' }), L('B', { id: 'Lb' })]);
  assert.equal(texts(r), 'A|B|C'); assert.equal(r.lines[0].done, true); assert.equal(r.refused.length, 0);
});
test('2 a Hub edit from an older page keeps the vendor tick', () => {
  const r = admin([L('A'), L('B', { done: true })], [L('A'), L('B')], [L('A'), L('B'), L('C')]);
  assert.equal(texts(r), 'A|B|C'); assert.equal(r.lines[1].done, true); assert.equal(r.lines[2].done, false);
});
test('2b a line added elsewhere while Brett was editing is kept and he is told; a line removed elsewhere stays removed', () => {
  const r = admin([L('A'), L('X')], [L('A')], [L('A'), L('C')]);
  assert.equal(texts(r), 'A|C|X'); assert.equal(r.warnings.length, 1);
  const q = admin([L('A')], [L('A'), L('B')], [L('A'), L('B')]);
  assert.equal(texts(q), 'A'); assert.match(q.warnings[0], /removed by someone else/);
});
test('3 removing a line the vendor ticked is reported', () => {
  const r = admin([L('A'), L('B', { done: true })], [L('A'), L('B')], [L('A')]);
  assert.equal(texts(r), 'A'); assert.deepEqual(r.dropped_progress.map(x => x.t), ['B']);
});
test('4 rewording a ticked line makes a new unticked line and reports the lost tick', () => {
  const r = admin([L('A', { id: 'La', done: true })], [L('A', { id: 'La' })], [L('A2', { id: 'La' })]);
  assert.equal(texts(r), 'A2'); assert.notEqual(r.lines[0].id, 'La'); assert.equal(r.lines[0].done, false); assert.equal(r.dropped_progress.length, 1);
});
test('5 a change to a line Brett removed is refused in both languages; the others still save', () => {
  const r = vend([L('A', { id: 'La' })], [{ id: 'Lz', t: 'Z', done: true }, { id: 'La', t: 'A', code: 'time' }]);
  assert.equal(r.lines[0].code, 'time'); assert.equal(r.refused.length, 1); assert.match(r.refused[0].why, /removed this item.* \/ .*quitó/);
});
test('6 a vendor can never add, rename, reorder or untick through an old full-list save', () => {
  const cur = [L('A', { id: 'La', done: true }), L('B', { id: 'Lb', code: 'parts', why: 'valve' })];
  const r = H.mergeChecklist({ current: P(cur), incoming: P([L('B'), L('NEW'), L('A')]), role: 'vendor' });
  assert.equal(texts(r), 'A|B'); assert.equal(r.lines[0].done, true); assert.equal(r.lines[1].code, 'parts'); assert.equal(r.refused[0].t, 'NEW');
  for (const mode of ['structure', 'resolve_open']) { const q = H.mergeChecklist({ current: P(cur), incoming: [], role: 'vendor', mode }); assert.ok(q.error); assert.equal(texts(q), 'A|B'); }
});
test('6b a vendor on the new page can undo their own tick', () => {
  assert.equal(vend([L('A', { id: 'La', done: true })], [{ id: 'La', t: 'A', done: false }]).lines[0].done, false);
});
test('7 keys this code does not know survive every kind of save', () => {
  const cur = [L('A', { id: 'La', item_id: 'I1', t_es: 'Á', ph: ['P1'], inv: false, x_future: 1 })];
  for (const r of [vend(cur, [{ id: 'La', t: 'A', done: true, item_id: 'HACK', inv: true }]), admin(cur, cur, [L('A')]), H.mergeChecklist({ current: P(cur), role: 'admin', mode: 'resolve_open' }), H.mergeChecklist({ current: P(cur), incoming: P([L('A', { done: true })]), role: 'vendor' })]) {
    const l = r.lines[0]; assert.deepEqual([l.id, l.item_id, l.t_es, l.ph[0], l.inv, l.x_future], ['La', 'I1', 'Á', 'P1', false, 1]);
  }
});
test('8 ids are given once and stay; a copied job shares none, nor photo proof or answers', () => {
  let r = admin([], [], [L('A'), L('A')]); const ids = r.lines.map(l => l.id);
  assert.match(ids[0], /^L[a-z0-9]{6}$/); assert.notEqual(ids[0], ids[1]);
  for (let i = 0; i < 3; i++) r = admin(r.lines, r.lines, r.lines);
  assert.deepEqual(r.lines.map(l => l.id), ids);
  const c = JSON.parse(H.woDupResetChecklist(JSON.stringify([L('A', { id: 'La', ph: ['P'], ans: 'absent', q_id: 'Q', keep: 1, done: true })])).value)[0];
  assert.deepEqual(c, { t: 'A', done: false, code: '', why: '', keep: 1 });
  assert.match(JSON.parse(H.checklistForNew(JSON.stringify([L('A')])))[0].id, /^L/); assert.equal(H.checklistForNew('not json'), 'not json');
});
test('9 two lines with the same words keep their own state', () => {
  const r = admin([L('A', { id: 'L1', done: true }), L('A', { id: 'L2' })], null, [L('A'), L('A')]);
  assert.deepEqual(r.lines.map(l => l.done), [true, false]);
});
test('10-11 reasons: unknown refused, other needs a note, time works, a tick clears the reason', () => {
  const cur = [L('A', { id: 'La', code: 'parts', why: 'x' })], one = c => vend(cur, [Object.assign({ id: 'La', t: 'A' }, c)]);
  assert.equal(one({ code: 'zzz' }).refused.length, 1); assert.equal(one({ code: 'other' }).refused.length, 1);
  assert.equal(one({ code: 'other', why: 'dog' }).lines[0].why, 'dog'); assert.equal(one({ code: 'time' }).lines[0].code, 'time');
  const d = one({ done: true, code: 'parts', why: 'x' }).lines[0]; assert.deepEqual([d.done, d.code, d.why], [true, '', '']);
  const long = one({ code: 'other', why: 'n'.repeat(301) }); assert.equal(long.refused.length, 1); assert.equal(long.lines[0].code, 'parts');
});
test('12 a money key is stripped; "separate" is not mistaken for one', () => {
  const r = admin([], [], [L('A', { price: 5, Labor_Cost: 1, separate_note: 'ok' })]);
  assert.deepEqual(r.money_keys.sort(), ['Labor_Cost', 'price']); assert.equal(r.lines[0].price, undefined); assert.equal(r.lines[0].separate_note, 'ok');
});
test('13 limits apply to what is being added, never to lines already saved', () => {
  assert.match(admin([], [], Array.from({ length: 101 }, (_, i) => L('i' + i))).error, /at most 100/);
  assert.match(admin([], [], [L('x'.repeat(501))]).error, /over 500/);
  const old = [L('x'.repeat(600))]; assert.equal(admin(old, old, [...old, L('B')]).error, '');
});
test('an old Hub page\'s "Mark all resolved" still works', () => {
  const r = H.mergeChecklist({ current: P([L('A'), L('B', { code: 'parts' })]), incoming: P([L('A', { done: true }), L('B', { code: 'parts' })]), role: 'admin' });
  assert.deepEqual(r.lines.map(l => l.done), [true, false]);
});
test('conflict: the last writer wins on that line and it is listed', () => {
  const r = vend([L('A', { id: 'La', done: true })], [{ id: 'La', t: 'A', code: 'access' }], [L('A', { id: 'La' })]);
  assert.equal(r.lines[0].code, 'access'); assert.equal(r.conflicts.length, 1);
});

// Independent review, Dec 21 2026: each of these failed on the first version.
test('R1 a new job keeps a long list or a long line whole', () => {
  assert.equal(JSON.parse(H.checklistForNew(JSON.stringify(Array.from({ length: 130 }, (_, i) => ({ t: 'i' + i }))))).length, 130);
  const r = JSON.parse(H.checklistForNew([{ t: 'ok' }, { t: 'x'.repeat(700), laborCost: 4 }])); assert.equal(r.length, 2); assert.equal(r[1].t.length, 700); assert.equal(r[1].laborCost, undefined);
});
test('R3 same words twice, no ids yet: the tick or reason lands on the right one', () => {
  const cur = [L('Replace bulb', { done: true }), L('Replace bulb')];
  assert.deepEqual(vend(cur, [{ id: '', t: 'Replace bulb', n: 1, done: true }], cur).lines.map(l => l.done), [true, true]);
  assert.deepEqual(vend([L('B'), L('B')], [{ t: 'B', n: 1, code: 'parts' }]).lines.map(l => l.code), ['', 'parts']);
  assert.equal(vend([L('B')], [{ t: 'B', n: 1, done: true }]).refused.length, 1, 'the second one was removed: refused, never put on the first');
});
test('R6 an old page never takes a saved tick away, but can still change its own reason or note', () => {
  const old = (c, i) => H.mergeChecklist({ current: P(c), incoming: P(i), role: 'vendor' });
  const r = old([L('A', { done: true }), L('B')], [L('A', { code: 'parts' }), L('B', { done: true })]);
  assert.equal(r.stale, true); assert.equal(r.refused.length, 1); assert.deepEqual(r.lines.map(l => l.done), [true, true], 'the rest is saved');
  const n = old([L('A', { code: 'parts' })], [L('A', { code: 'parts', why: 'valve' })]); assert.equal(n.lines[0].why, 'valve'); assert.ok(!n.stale && !n.conflicts.length);
  assert.equal(old([L('A', { code: 'parts', why: 'new' })], [L('A', { code: 'parts', why: 'old' })]).conflicts[0].was, 'parts: new');
  const c = old([L('A', { code: 'parts' })], [L('A', { code: 'access' })]); assert.equal(c.lines[0].code, 'access'); assert.equal(c.conflicts.length, 1);
  assert.equal(old([L('A', { code: 'parts' })], [L('A', { done: true })]).conflicts.length, 1);
});
test('R6b that old page gets a 409 with a reload message, after the rest was saved', async () => {
  const w = world({ checklist: JSON.stringify([L('A', { id: 'La', done: true }), L('B', { id: 'Lb' })]) });
  const r = await w.save({ checklist: [L('A', { code: 'parts' }), L('B', { done: true })] }, 'vendor');
  assert.equal(r.status, 409); assert.match(r.body.error, /Reload.*Recargue/); assert.deepEqual(JSON.parse(w.cell).map(l => l.done), [true, true]);
});
test('every refusal names the page\'s own position, and a replaced answer goes into the job history', async () => {
  const r = vend([L('A')], [{ i: 0, t: 'A', code: 'zzz' }, { i: 1, t: 'Z', done: true }]); assert.deepEqual(r.refused.map(x => x.i), [0, 1]);
  const w = world({ checklist: JSON.stringify([L('A', { id: 'La', code: 'access', why: 'dog' })]) }); await w.save({ checklist: [L('A', { code: 'parts', why: 'old' })] }, 'vendor');
  assert.match(w.audits[0][7], /Replaced a newer answer: A \(was access: dog\)/);
});
test('R3b one of two matching lines was removed: refused, never put on the survivor', () => {
  const r = vend([L('B')], [{ t: 'B', n: 0, done: true }], [L('B'), L('B')]); assert.equal(r.refused.length, 1); assert.equal(r.lines[0].done, false);
});
test('R9 money keys written as laborCost or unitPrice are stripped too', () => {
  assert.deepEqual(admin([], [], [L('A', { laborCost: 1, unitPrice: 2, separate: 3 })]).money_keys.sort(), ['laborCost', 'unitPrice']);
});

// ── saveChecklist over stubbed Sheets ──
function world({ checklist, failRead, failConfirm, keep = true, missing }) {
  const w = { cell: checklist, reports: [], soft: [], audits: [], writes: 0, reads: 0 };
  const deps = {
    json: (o, s) => ({ status: s || 200, body: o }), ensureColumns: async () => {}, invalidateTabCache: () => {},
    fetchTab: async () => { w.reads++; if ((failRead && w.reads === 1) || (failConfirm && w.reads === 2)) throw new Error('quota'); return missing ? [] : [{ ID: 'WO-1', Checklist: w.cell }]; },
    findWO: (a, id) => a.find(x => x.ID === id) || null, updateWOFields: async (e, id, f) => { w.writes++; if (keep) w.cell = f.Checklist; },
    reportFailure: async (e, f) => { w.reports.push(f); }, softFail: async (e, where) => { w.soft.push(where); }, logWOAudit: async (...a) => { w.audits.push(a); },
  };
  const fn = new Function(...Object.keys(deps), pjc + block + grab(src, 'function parseChecklistItems(') + grab(src, 'function checklistStampDone(') + grab(src, 'async function saveChecklist(') + 'return saveChecklist;')(...Object.values(deps));
  w.save = (body, role) => fn({}, Object.assign({ wo_id: 'WO-1', updated_by: 'T' }, body), role);
  return w;
}
const one = JSON.stringify([L('A', { id: 'La' })]);
test('save: a good vendor save writes, confirms, audits and reports nothing', async () => {
  const w = world({ checklist: one }), r = await w.save({ mode: 'progress', changes: [{ id: 'La', t: 'A', done: true }], updated_by_role: 'admin' }, 'vendor');
  assert.equal(r.status, 200); assert.equal(JSON.parse(w.cell)[0].done, true); assert.equal(w.audits[0][3], 'vendor', 'role is the session\'s, not the body\'s');
  assert.equal(w.reports.length + w.soft.length, 0); assert.equal(r.body.checklist, w.cell);
});
test('save: a vendor cannot use the admin modes, and other roles are refused', async () => {
  for (const mode of ['structure', 'resolve_open']) { const w = world({ checklist: one }), r = await w.save({ mode, checklist: '[]' }, 'vendor'); assert.equal(r.status, 403); assert.equal(w.writes, 0); }
  assert.equal((await world({ checklist: one }).save({ mode: 'structure', checklist: '[]' }, 'tenant')).status, 403);
});
test('17 forced failures: never a success, always reported', async () => {
  let w = world({ checklist: one, failRead: true }), r = await w.save({ mode: 'resolve_open' }); assert.equal(r.status, 503); assert.equal(w.writes, 0); assert.equal(w.soft.length, 1);
  w = world({ checklist: one, keep: false }); r = await w.save({ mode: 'resolve_open' }); assert.equal(r.status, 500); assert.equal(w.reports[0].severity, 'P1'); assert.ok(!r.body.success);
  w = world({ checklist: '{broken' }); r = await w.save({ mode: 'structure', checklist: '[]' }); assert.equal(r.status, 409); assert.equal(w.writes, 0); assert.equal(w.reports.length, 1); assert.equal(w.cell, '{broken');
  w = world({ checklist: one, missing: true }); r = await w.save({ mode: 'resolve_open' }); assert.equal(r.status, 404);
  w = world({ checklist: one }); r = await w.save({ mode: 'structure', checklist: '{nope' }); assert.equal(r.status, 400); assert.equal(w.writes, 0);
  w = world({ checklist: one, failConfirm: true }); r = await w.save({ mode: 'resolve_open' }); assert.equal(r.status, 200); assert.match(r.body.warnings[0], /not confirmed/); assert.equal(w.soft.length, 1);
});
test('R8 an unreadable page copy is refused, not treated as "nothing changed since"', async () => {
  const w = world({ checklist: one }), r = await w.save({ mode: 'structure', checklist: '[]', base_checklist: '{bad' }); assert.equal(r.status, 400); assert.equal(w.cell, one);
});
test('save: a missing list is refused, never read as "delete everything"', async () => {
  const w = world({ checklist: one }), r = await w.save({ mode: 'structure' }); assert.equal(r.status, 400); assert.equal(w.cell, one);
});

// ── pages ──
test('reason lists match in the Worker, both vendor pages and the Hub', () => {
  const codes = H.CHECKLIST_REASONS.map(r => r.code);
  for (const [name, text] of [['vendor.html', vendor], ['wo.html', wo]]) {
    const m = /var CL_REASONS\s*=\s*(\[[\s\S]*?\]);/.exec(text); assert.deepEqual(new Function('return ' + m[1])().map(r => r[0]), codes, name);
  }
  const h = /var CODES=(\{na:[^}]*\});/.exec(hub); assert.deepEqual(Object.keys(new Function('return ' + h[1])()), codes);
});
test('pages always send the full list too, so a Worker that is not updated yet never blanks it', () => {
  assert.match(vendor, /mode: 'progress', changes: changes, checklist: checklistState\(idx\)/);
  assert.match(wo, /mode:'progress',changes:ch,checklist:CL,/);
  assert.match(hub, /mode:'resolve_open', checklist:sentList/); assert.match(hub, /w\.Checklist=typeof res\.checklist==='string'\?res\.checklist:sentList/); assert.match(wo, /typeof res\.checklist!=='string'/); assert.match(hub, /mode:'structure', checklist:checklistVal, base_checklist:_ewoBase/);
});
test('Hub checklistFromText keeps every key, and duplicate lines keep their own state', () => {
  const f = new Function(grab(hub, 'function checklistFromText(') + 'return checklistFromText;')();
  const out = JSON.parse(f('A\nA\nB', JSON.stringify([L('A', { id: 'L1', inv: false, done: true }), L('A', { id: 'L2' })])));
  assert.deepEqual(out.map(l => [l.id, l.done, l.inv]), [['L1', true, false], ['L2', false, undefined], [undefined, false, undefined]]);
});
test('admin-update refuses a Checklist field; combined edits cannot bypass the merge', () => {
  assert.match(grab(src, 'async function adminUpdateWO('), /if \('Checklist' in body\.fields\) return json\(\{ error:/);
});
