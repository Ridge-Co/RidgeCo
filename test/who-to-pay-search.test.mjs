// Dec 28 2026: Brett could not find jobs on Who To Pay by work order number. Runs the REAL payablesSearchMatch from the page.
import fs from 'fs';
import assert from 'node:assert';
const read = (f) => { try { return fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'); } catch (e) { return ''; } };
const H = read('index.html') + '\n' + read('who-to-pay.js');
const st = H.indexOf('function payablesSearchMatch('); assert.ok(st >= 0, 'payablesSearchMatch exists');
let d = 0, i = H.indexOf('{', st); for (; i < H.length; i++) { if (H[i] === '{') d++; else if (H[i] === '}') { d--; if (!d) break; } }
const m = new Function(H.slice(st, i + 1) + '\nreturn payablesSearchMatch;')();
let n = 0; const ok = (c, t) => { assert.ok(c, t); n++; };
const a = 'WO-1251 Sample Vendor 1824 WO-1251 100 N Example St Jane Owner Carpentry shelf fell off the wall', b = 'WO-1276 Sample Vendor 1802 WO-1276 200 N Example St Jane Owner Plumbing pilot light';
for (const q of ['1251', '1251 ', 'WO-1251', 'wo 1251', 'WO1251', '#1251', 'invoice 1251', 'work order 1251', 'Invoice #1824', 'wo #1251', '1251, 1276', 'invoice 1251 and invoice 1276', 'wall shelf', 'sample 1251', '125']) ok(m(a, q), 'finds the job with: ' + q);
for (const q of ['1276', 'wo 1276', 'invoice 1802', 'sample 1276', 'shelf plumbing', '99999']) ok(!m(a, q), 'does not match: ' + q);
ok(m(b, '1251, 1276') && m(b, 'invoice 1251 and invoice 1276'), 'two numbers show both jobs');
ok(m(a, ''), 'an empty search matches everything'); ok(!m('no numbers here', 'invoice'), 'a lone word is still searched as typed');
// _bulkWOMode is set in a later script block: a job card drawn before that block has loaded must not crash (logged live Dec 28 2026, 3:19 PM)
const w = H.indexOf('class="wo-bulk-check"'); ok(/window\._bulkWOMode \?/.test(H.slice(w - 60, w)), 'the job card reads window._bulkWOMode');
console.log(n + ' passed, 0 failed');
