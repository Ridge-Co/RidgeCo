// Voice to text keeps every word (Dec 28 2026). Brett: "every time I would stop and say something like period ... the text would be deleted and then it
// would start again". The first test fails on the old code (it wrote only the newest phrase over the rest). Plays the browser's result lists back.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const root = new URL('../', import.meta.url), read = p => fs.readFileSync(new URL(p, root), 'utf8');

function world(o = {}) {
  const recs = [];
  class SR { constructor() { recs.push(this); this.starts = 0; } start() { if (o.startThrows) throw new Error('no'); this.starts++; } stop() { this.stopped = true; } abort() { this.aborted = (this.aborted || 0) + 1; } }
  const ls = [];
  const ta = { value: o.value || '', isConnected: true, addEventListener: (_, f) => ls.push(f), removeEventListener: (_, f) => { const i = ls.indexOf(f); if (i >= 0) ls.splice(i, 1); }, dispatchEvent: () => ls.slice().forEach(f => f()) };
  const win = { webkitSpeechRecognition: SR, LANG: o.lang };
  let now = 0;
  const ctx = { window: win, navigator: { userAgent: o.android ? 'Android Chrome' : 'Windows Chrome' }, document: { currentScript: { getAttribute: () => 'off' } }, Event: class {}, Date: { now: () => (now += o.step || 5000) }, console };
  vm.createContext(ctx); vm.runInContext(read('rc-voice.js'), ctx);
  const states = [], errors = [];
  const run = win.RCVoice.start(ta, { onState: s => states.push(s), onError: m => errors.push(m) });
  const list = [];
  // say(text, final): the phrase at the end of the list changes until it is final, exactly like the browser
  const say = (text, final) => { const last = list[list.length - 1]; const r = Object.assign([{ transcript: text }], { isFinal: !!final }); let i; if (last && !last.isFinal) { i = list.length - 1; list[i] = r; } else { i = list.length; list.push(r); } recs[0].onresult({ resultIndex: i, results: list.slice() }); };
  const pause = () => { list.length = 0; recs[0].onend(); };
  return { ta, say, pause, run, states, errors, rec: () => recs[0], type: v => { ta.value = v; ta.dispatchEvent(); }, RC: win.RCVoice };
}

test('a pause or "period" never removes what was already said', () => {
  const w = world();
  w.say('replaced the'); w.say('replaced the shower cartridge period', true);
  assert.equal(w.ta.value, 'Replaced the shower cartridge.');
  w.say('tested for'); assert.equal(w.ta.value, 'Replaced the shower cartridge. Tested for');
  w.say('tested for leaks', true); w.say('period', true); w.say('cleaned up', true);
  assert.equal(w.ta.value, 'Replaced the shower cartridge. Tested for leaks. Cleaned up');
});
test('the browser ending a session after a quiet spell keeps the text and listens again', () => {
  const w = world(); w.say('first part', true); w.pause(); w.say('second part', true); w.pause(); w.say('third', true);
  assert.equal(w.ta.value, 'First part second part third'); assert.equal(w.rec().starts, 3); assert.deepEqual(w.states, [true]);
});
test('text already in the box stays in front', () => { const w = world({ value: 'Unit 2:' }); w.say('new faucet', true); w.say('works', true); assert.equal(w.ta.value, 'Unit 2: new faucet works'); });
test('Android repeats of the same phrase are folded, real new phrases are kept', () => {
  const w = world({ android: true });
  w.say('replace', true); w.say('replace the', true); w.say('replace the valve', true); w.say('replace the valve', true); w.say('checked the pressure', true);
  assert.equal(w.ta.value, 'Replace the valve checked the pressure');
});
test('desktop never folds, so a repeated word is kept', () => { const w = world(); w.say('check', true); w.say('check the vent', true); assert.equal(w.ta.value, 'Check check the vent'); });
test('typing while the mic is on is kept', () => {
  const w = world(); w.say('replaced valve', true); w.type('Replaced the valve'); assert.equal(w.rec().aborted, 1);
  w.pause(); w.say('and tested it', true); assert.equal(w.ta.value, 'Replaced the valve and tested it');
});
test('a box the page emptied after sending does not get the old words back', () => { const w = world(); w.say('old words', true); w.ta.value = ''; w.say('fresh', true); assert.equal(w.ta.value, 'Fresh'); });
test('a box that closed stops the mic', () => { const w = world(); w.say('a', true); w.ta.isConnected = false; w.pause(); assert.deepEqual(w.states, [true, false]); assert.equal(w.rec().starts, 1); });
test('tapping stop still takes the last words, then ends', () => { const w = world(); w.say('almost do'); w.run.stop(); w.say('almost done', true); w.pause(); assert.equal(w.ta.value, 'Almost done'); assert.deepEqual(w.states, [true, false]); assert.equal(w.rec().starts, 1); });
test('spoken punctuation, and trade words that only sound like it', () => {
  const p = world().RC.punctuate;
  assert.equal(p('fixed the leak comma then tested period', 'en-US'), 'fixed the leak, then tested.');
  assert.equal(p('is it done question mark', 'en-US'), 'is it done?');
  assert.equal(p('after a waiting period', 'en-US'), 'after a waiting period');
  assert.equal(p('over a period of time', 'en-US'), 'over a period of time');
  assert.equal(p('ran a new line', 'en-US'), 'ran a new line');
  assert.equal(p('new paragraph', 'en-US'), '\n\n');
  assert.equal(p('cambié la válvula coma probé el agua punto', 'es-US'), 'cambié la válvula, probé el agua.');
  assert.equal(p('en este punto', 'es-US'), 'en este punto');
});
test('punctuation the browser already wrote is not doubled', () => { const w = world(); w.say('done.', true); w.say('period', true); w.say('.', true); w.say('next', true); assert.equal(w.ta.value, 'Done. Next'); });
test('listens in Spanish on a Spanish page', () => { assert.equal(world({ lang: 'es' }).rec().lang, 'es-US'); assert.equal(world().rec().lang, 'en-US'); });
test('FORCED FAILURES are said on screen, and the words stay', () => {
  let w = world({ value: 'kept' }); w.rec().onerror({ error: 'not-allowed' }); assert.match(w.errors[0], /blocked/); assert.deepEqual(w.states, [true, false]); assert.equal(w.ta.value, 'kept');
  w = world({ step: 1 }); w.say('some words', true); w.pause(); for (let i = 0; i < 8; i++) { w.rec().onerror({ error: 'network' }); w.rec().onend(); }
  assert.equal(w.errors.length, 1); assert.match(w.errors[0], /connection/); assert.equal(w.ta.value, 'Some words');
  w = world({ startThrows: true }); assert.equal(w.run, null); assert.equal(w.errors.length, 1);
  w = world(); w.say('ok', true); w.rec().onerror({ error: 'no-speech' }); w.pause(); assert.equal(w.errors.length, 0);
});
test('every page uses the shared script and none kept the old copy', () => {
  for (const f of ['index.html', 'vendor.html', 'tenant.html', 'owner.html', 'scope-creator.html']) {
    const h = read(f); assert.match(h, /<script src="rc-voice\.js"/, f); assert.doesNotMatch(h, /new SR\(\)|e\.resultIndex/, f);
  }
});
test('the messages vendors can see have Spanish', () => { const i18n = read('vendor-i18n.js'); for (const m of Object.values(world().RC.MSG)) assert.ok(i18n.includes(m), m); });
