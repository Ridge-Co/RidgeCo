// Listen button (Dec 25 2026): the words and the pieces that rc-listen.js speaks, and the pins that keep the Build Queue wired to it.
import fs from 'fs';
import vm from 'vm';
import assert from 'node:assert';
let n = 0; const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; }; const ok = (c, m) => { assert.ok(c, m); n++; };
const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = read('rc-listen.js'), page = read('proposals.html');
const win = { document: { addEventListener() {}, hidden: false }, addEventListener() {}, navigator: {}, localStorage: { getItem: () => null, setItem() {} } };
vm.runInNewContext(src, { window: win, console, setTimeout, clearTimeout, Promise });
const { _clean: clean, _chunks: ch } = win.RCListen, chunks = (p) => Array.from(ch(p));

eq(clean('See https://github.com/x/y/pull/8 now'), 'See link now', 'a web address is not spelled out');
eq(clean('PR #829 fixes #12 on WO-1310'), 'PR 829 fixes number 12 on work order 1310', 'numbers read naturally');
eq(clean('Merged 2026-12-22T18:22:28.742Z at 6fc61326cd44 -> live'), 'Merged December 22 at to live', 'dates are spoken, commit ids are dropped');
eq(clean('Set `CREW_PAGES_ENABLED` to **true**'), 'Set CREW PAGES ENABLED to true', 'code marks and underscores go');
eq(clean('- one\n- two\n## Three'), 'one\ntwo\nThree', 'list and heading marks go');
eq(clean('Saves $1,250 a year, 15% more'), 'Saves $1,250 a year, 15% more', 'money and percents are left for the voice');
eq(clean('order 1234567 stays'), 'order 1234567 stays', 'a plain long number is not taken for a commit id');
eq(clean(null), '', 'nothing in, nothing out');
eq(chunks(['Edit worker.js now. It costs $1.25 today! Done?']), ['Edit worker.js now.', 'It costs $1.25 today!', 'Done?'], 'cuts at sentence ends only');
const long = Array(120).fill('word').join(' ') + ', then more words here.', cut = chunks([long]);
ok(cut.length > 2 && cut.every((c) => c.length <= 200), 'long text is cut into pieces Android will finish');
eq(cut.join(' '), long, 'and no word is lost');
ok(chunks(['x'.repeat(950)]).every((c) => c.length <= 200), 'one endless word cannot hang it');
eq(chunks(['...', '', null, ' - ']), [], 'nothing speakable gives no pieces');

ok(/<script src="rc-listen\.js/.test(page) && page.indexOf('rc-listen.js') < page.indexOf('const _p=new URLSearchParams'), 'the page loads the player before its own script');
ok(/RCListen\.isOpen\(\)\) return;/.test(page), 'an update never reloads the page while an item is being read');
ok(/x\.status!=='open'\|\|x\.class_c\) return \[\]/.test(page), 'money and login cards get no buttons in the player');
ok(/label:'Merge',kind:'go',confirm:'Tap again to merge'/.test(page), 'merge takes a second tap');
ok(!/catch\s*\(\w*\)\s*\{\s*\}|catch\(function\(\w*\)\{\}\)/.test(src), 'no swallowed errors in the player');
ok(!/fetch\(|XMLHttpRequest/.test(src), 'the player sends nothing anywhere');
console.log('listen-button: ' + n + ' checks passed');
