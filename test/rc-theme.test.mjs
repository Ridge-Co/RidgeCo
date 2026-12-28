// Dark mode foundation (queue #521, phase D0, Dec 27 2026): rc-theme.js, the dark tokens in rc-ui.css, the Appearance control, DESIGN.md v2.
// Pure parts run in node; apply() runs against a small fake document so the kill switch, forced choices, live device switch and blocked storage are really exercised. All data invented.
import fs from 'node:fs';
import assert from 'node:assert';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; };
const theme = require('../rc-theme.js'), themeSrc = read('rc-theme.js'), css = read('rc-ui.css'), design = read('DESIGN.md'), uiJs = read('rc-ui.js');
const contrast = await import('../scripts/rc-contrast-check.mjs');

// ---- pure parts
ok(theme.KEY === 'rc_theme' && JSON.stringify(theme.PREFS) === '["auto","light","dark"]', 'one storage key rc_theme, three values');
for (const bad of [undefined, null, '', 'DARK', 'blue', 5, {}]) ok(theme.normalizePref(bad) === 'auto', 'an unknown choice acts as auto: ' + JSON.stringify(bad));
ok(theme.normalizePref('light') === 'light' && theme.normalizePref('dark') === 'dark' && theme.normalizePref('auto') === 'auto', 'the three real values pass through');
let r = theme.resolve('auto', true, true); ok(r.dark && r.forced === null, 'auto on a dark device is dark and leaves data-theme unset');
r = theme.resolve('auto', false, true); ok(!r.dark && r.forced === null, 'auto on a light device is light');
r = theme.resolve('light', true, true); ok(!r.dark && r.forced === 'light', 'Light while the device is dark gives light');
r = theme.resolve('dark', false, true); ok(r.dark && r.forced === 'dark', 'Dark while the device is light gives dark');
for (const pref of ['auto', 'light', 'dark']) for (const dev of [true, false]) { r = theme.resolve(pref, dev, false); ok(!r.dark && r.forced === 'light', 'kill switch off: light everywhere (' + pref + ', device dark=' + dev + ')'); }
ok(theme.ENABLED === true && /var RC_DARK_ENABLED = true;/.test(themeSrc), 'the kill switch exists and ships ON');
ok(theme.barColor(true) !== theme.barColor(false), 'the address bar colour differs by mode');
ok(theme.LABELS.en.auto === 'Auto' && theme.LABELS.es.dark === 'Oscuro' && theme.LABELS.es.saved === 'Guardado en este dispositivo', 'English and Spanish labels');
ok(/<script src="rc-theme\.js\?v=2"><\/script>/.test(read('rc-ui-demo.html')) && !/rc-theme\.js[^>]*(defer|async)/.test(read('rc-ui-demo.html')), 'the demo page loads rc-theme.js as a plain blocking script');
const head = read('rc-ui-demo.html').split('</head>')[0]; ok(head.indexOf('rc-theme.js') < head.indexOf('<script', head.indexOf('rc-theme.js') + 10) && head.indexOf('rc-theme.js') < head.indexOf('test-login.js'), 'rc-theme.js is the first script in <head>');
ok((read('rc-ui-demo.html').match(/<meta name="theme-color"/g) || []).length === 2 && /media="\(prefers-color-scheme: dark\)"/.test(read('rc-ui-demo.html')), 'two theme-color meta tags with media queries');
ok(/<meta name="color-scheme" content="light dark">/.test(read('rc-ui-demo.html')), 'color-scheme meta on the demo page');

// ---- apply() against a fake document
function fake({ stored, deviceDark = false, blockStorage = false, ready = false, text = themeSrc, ok_class = true }) {
  const g = globalThis, saved = {};
  const names = ['document', 'localStorage', 'matchMedia', 'dispatchEvent', 'CustomEvent', 'hubReportFailure', 'RcTheme'];
  for (const k of names) saved[k] = Object.getOwnPropertyDescriptor(g, k);
  const attrs = {}, classes = new Set(ok_class ? ['rc-dark-ok'] : []); const reports = []; const store = new Map(); if (stored != null) store.set('rc_theme', stored);
  const metas = [{ c: '#eceef1', getAttribute() { return this.c; }, setAttribute(k, v) { this.c = v; } }, { c: '#0f141a', getAttribute() { return this.c; }, setAttribute(k, v) { this.c = v; } }];
  const listeners = []; const mq = { matches: deviceDark, addEventListener: (t, f) => listeners.push(f) };
  const el = { classList: { contains: c => classes.has(c), toggle: (c, on) => { on ? classes.add(c) : classes.delete(c); } }, setAttribute: (k, v) => { attrs[k] = v; }, removeAttribute: k => { delete attrs[k]; }, getAttribute: k => attrs[k] ?? null, style: {} };
  const set = (k, v) => Object.defineProperty(g, k, { value: v, configurable: true, writable: true });
  set('document', { documentElement: el, querySelectorAll: () => metas, addEventListener() {} });
  set('localStorage', blockStorage ? { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } } : { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, v) });
  set('matchMedia', () => mq); set('dispatchEvent', () => true); set('CustomEvent', class { constructor(t, o) { this.type = t; this.detail = o && o.detail; } });
  set('hubReportFailure', (w, m) => reports.push(w + ': ' + m));
  new Function(text)();
  const T = g.RcTheme;
  const restore = () => { for (const k of names) { if (saved[k]) Object.defineProperty(g, k, saved[k]); else delete g[k]; } };
  return { T, attrs, classes, el, metas, reports, store, listeners, mq, restore };
}
{ const f = fake({ deviceDark: true }); ok(f.attrs['data-theme'] === undefined && f.el.style.colorScheme === 'dark', 'Auto on a dark device: no data-theme (CSS follows the device), color-scheme dark'); f.restore(); }
{ const f = fake({ deviceDark: false }); ok(f.attrs['data-theme'] === undefined && f.el.style.colorScheme === 'light', 'Auto on a light device: light'); f.restore(); }
{ const f = fake({ stored: 'light', deviceDark: true }); ok(f.attrs['data-theme'] === 'light' && f.el.style.colorScheme === 'light' && f.metas[0].c === '#eceef1' && f.metas[1].c === '#eceef1', 'forced Light on a dark device: data-theme light, both theme-color tags light'); f.restore(); }
{ const f = fake({ stored: 'dark', deviceDark: false }); ok(f.attrs['data-theme'] === 'dark' && f.el.style.colorScheme === 'dark' && f.classes.has('wa-dark') && f.metas[0].c === '#0f141a', 'forced Dark on a light device: data-theme dark, wa-dark hook on, theme-color dark'); f.restore(); }
{ const f = fake({ stored: 'dark', ok_class: false }); ok(f.el.style.colorScheme === 'light' && !f.classes.has('wa-dark') && f.metas[0].c === '#eceef1', 'a page without rc-dark-ok never goes dark, even with Dark saved (theme-color untouched)'); f.restore(); }
{ const f = fake({ stored: 'dark', deviceDark: true, text: themeSrc.replace('var RC_DARK_ENABLED = true;', 'var RC_DARK_ENABLED = false;') }); ok(f.attrs['data-theme'] === 'light' && f.el.style.colorScheme === 'light', 'kill switch false: every page light, even with Dark saved'); f.restore(); }
{ const f = fake({ stored: 'dark', blockStorage: false }); f.T.set('auto'); ok(f.store.get('rc_theme') === 'auto' && f.attrs['data-theme'] === undefined, 'choosing Auto again removes the forced data-theme'); f.T.set('light'); ok(f.store.get('rc_theme') === 'light' && f.attrs['data-theme'] === 'light', 'the choice is saved and applied'); f.restore(); }
{ const f = fake({ stored: 'light' }); f.mq.matches = true; f.listeners.forEach(fn => fn()); ok(f.attrs['data-theme'] === 'light', 'a forced choice ignores a device switch'); f.restore(); }
{ const f = fake({ deviceDark: false }); f.mq.matches = true; f.listeners.forEach(fn => fn()); ok(f.el.style.colorScheme === 'dark', 'Auto follows a live device switch with no reload'); f.restore(); }
{ const f = fake({ blockStorage: true, deviceDark: true }); ok(f.T.get() === 'auto' && f.el.style.colorScheme === 'dark', 'blocked storage reads as Auto and the page still follows the device');
  f.T.set('dark'); ok(f.reports.some(x => /rc-theme:save/.test(x)), 'a failed save is reported through hubReportFailure, not only swallowed'); ok(f.attrs['data-theme'] === 'dark', 'the choice still applies until the page closes'); f.restore(); }

// ---- the dark tokens
const L = contrast.lightTokens(css), D = contrast.darkTokens(css);
ok(JSON.stringify(Object.entries(D.auto).sort()) === JSON.stringify(Object.entries(D.forced).sort()) && Object.keys(D.forced).length === 17, 'the automatic and the forced dark blocks hold the same 17 colours');
ok(Object.keys(L).every(k => D.forced[k]), 'every light colour token has a dark value');
ok(/@media screen and \(prefers-color-scheme: dark\) \{\s*html\.rc-dark-ok:not\(\[data-theme="light"\]\)/.test(css), 'auto dark applies only under html.rc-dark-ok and not when Light is forced');
ok(/html\.rc-dark-ok\[data-theme="dark"\],\s*\.rc-theme-dark \{/.test(css), 'forced dark applies only under html.rc-dark-ok');
ok(/@media screen \{\s*html\.rc-dark-ok\[data-theme="dark"\]/.test(css), 'both dark blocks are screen-only, so print stays light');
{ const lp = /\.rc-theme-light \{([\s\S]*?)\n\}/.exec(css)[1]; const t = contrast.tokensIn(lp); ok(Object.keys(L).every(k => t[k] === L[k]), 'the light panel (.rc-theme-light) holds exactly the light values'); }
for (const [k, v] of Object.entries(D.forced)) ok(!/^#0{6}$/i.test(v) || k !== 'bg', 'dark page is never pure black: ' + k);
// a page not marked rc-dark-ok is identical in light and dark device modes: no dark rule exists outside html.rc-dark-ok / .rc-theme-dark
{ const outside = css.replace(/\/\* dark-tokens:start \*\/[\s\S]*?\/\* dark-tokens:end \*\//, ''); ok(!/prefers-color-scheme/.test(outside.replace(/\/\*[\s\S]*?\*\//g, '')), 'no prefers-color-scheme rule outside the gated dark block'); }
const res = spawnSync(process.execPath, ['scripts/rc-contrast-check.mjs'], { cwd: new URL('..', import.meta.url).pathname, encoding: 'utf8' });
ok(res.status === 0 && /every pair passes/.test(res.stdout), 'scripts/rc-contrast-check.mjs passes on the dark palette: ' + res.stdout.split('\n').filter(l => /^FAIL/.test(l)).join(' | '));
{ // the checker really catches a bad palette (otherwise a passing run proves nothing)
  const badDark = { ...D.forced, text: '#555555' }; const { failed } = contrast.run(L, badDark); ok(failed > 0, 'a dim text colour is caught by the contrast script');
  const badChip = { ...D.forced, 'success-bg': D.forced['success'] }; ok(contrast.run(L, badChip).failed > 0, 'a chip with no contrast is caught');
}

// ---- DESIGN.md v2 and the control
ok(/\*\*Version 2, Dec 27 2026\.\*\*/.test(design) && !/Light theme only/.test(design.split('## Changes')[0]) && /## 2b\. Dark theme/.test(design) && /- v2, Dec 27 2026/.test(design), 'DESIGN.md is v2, has section 2b and a Changes line, and no longer says "Light theme only"');
for (const [k, v] of Object.entries(D.forced)) ok(design.includes('`--' + k + '` | `' + v + '`'), 'DESIGN.md 2b lists dark --' + k + ' = ' + v);
ok(/Stays light on purpose[\s\S]*photos[\s\S]*print[\s\S]*signature/i.test(design), 'DESIGN.md lists what stays light');
ok(/RC\.appearanceControl = function/.test(uiJs) && /classList\.contains\('rc-dark-ok'\)/.test(uiJs), 'rc-ui.js has the Appearance control and only shows it on an rc-dark-ok page');
ok(!/filter\s*:/.test(css.replace(/\.rc-btn:(hover|active)\s*\{[^}]*\}/g, '')), 'no CSS filter anywhere that could touch a photo (only the old button hover brightness)');
for (const f of ['vendor-i18n.js', 'tenant-i18n.js']) for (const w of ['Appearance', 'Apariencia', 'Automático', 'Claro', 'Oscuro', 'Guardado en este dispositivo']) ok(read(f).includes(w), f + ' has "' + w + '" (Spanish in the same commit)');
// D0 changes no real page: no page file carries rc-dark-ok yet and none loads rc-theme.js except the demo
for (const f of fs.readdirSync(new URL('..', import.meta.url)).filter(x => x.endsWith('.html') && x !== 'rc-ui-demo.html')) { const s = read(f); ok(!/rc-dark-ok/.test(s) && !/rc-theme\.js/.test(s), f + ' is not converted yet (no rc-dark-ok, no rc-theme.js): D0 changes no real page look'); }
ok(!fs.readdirSync(new URL('..', import.meta.url)).includes('tasks-theme.js') || /7pm/.test(read('tasks-theme.js')), 'the Tasks page keeps its own 7pm rule');
console.log('rc-theme: ' + n + ' checks passed');
