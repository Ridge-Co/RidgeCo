/* rc-theme.js - dark mode for the Hub and the vendor, tenant and owner portals (queue #521, phase D0, Dec 27 2026).
   Load it as the FIRST script in <head>, a plain blocking tag with the version:  <script src="rc-theme.js?v=2"></script>
   (never defer/async: the theme must be decided before first paint, so there is no white flash). test/rc-ui.test.mjs keeps ?v= equal to RC_UI_VERSION.
   What it does: reads the device choice "rc_theme" (auto | light | dark, default auto). Auto leaves <html data-theme> unset so rc-ui.css follows the
   device through CSS alone (that also works if this script fails or JS is off). A forced choice sets data-theme="light"|"dark". It sets
   color-scheme on <html>, updates the two theme-color meta tags when forced, and follows a device switch live with no reload.
   Only pages whose <html> has class "rc-dark-ok" go dark (rc-ui.css); this file never adds that class (each phase's page does, once its raw-color count is 0).
   The pure parts are unit-tested in node (test/rc-theme.test.mjs). Appearance is per device and per web address, no Sheet column, no Worker call. */
(function (root) {
  'use strict';
  var RC_DARK_ENABLED = true;   // KILL SWITCH: false makes every page light everywhere (data-theme="light" is forced on every load)
  var KEY = 'rc_theme';
  var PREFS = ['auto', 'light', 'dark'];
  // theme-color values used when a person forces a mode (the address bar / status bar colour). Same values as the rc-ui.css tokens: light --rc-bg, dark --rc-bg.
  var BAR = { light: '#eceef1', dark: '#0f141a' };   // token: allowed raw colour, see rc-ui.css token blocks

  function normalizePref(p) { return PREFS.indexOf(p) >= 0 ? p : 'auto'; }
  // The mode in use. forced is what goes into data-theme (null = leave it unset so CSS follows the device).
  function resolve(pref, deviceDark, enabled) {
    if (enabled === false) return { dark: false, forced: 'light', mode: 'light' };
    var p = normalizePref(pref);
    if (p === 'light') return { dark: false, forced: 'light', mode: 'light' };
    if (p === 'dark') return { dark: true, forced: 'dark', mode: 'dark' };
    return { dark: !!deviceDark, forced: null, mode: deviceDark ? 'dark' : 'light' };
  }
  function barColor(dark) { return dark ? BAR.dark : BAR.light; }
  // What the Appearance control shows, English and Spanish (also in vendor-i18n.js and tenant-i18n.js for the portals).
  var LABELS = {
    en: { appearance: 'Appearance', auto: 'Auto', light: 'Light', dark: 'Dark', saved: 'Saved on this device' },
    es: { appearance: 'Apariencia', auto: 'Automático', light: 'Claro', dark: 'Oscuro', saved: 'Guardado en este dispositivo' }
  };
  var pure = { normalizePref: normalizePref, resolve: resolve, barColor: barColor, KEY: KEY, PREFS: PREFS, LABELS: LABELS, ENABLED: RC_DARK_ENABLED };
  if (typeof module !== 'undefined' && module.exports) { module.exports = pure; return; }

  function report(where, e) {
    try { if (typeof root.hubReportFailure === 'function') root.hubReportFailure('rc-theme:' + where, String((e && e.message) || e)); else console.error('rc-theme: ' + where, e); }
    catch (e2) { console.error('rc-theme: ' + where, e); }   // silent-ok: the reporter itself failed, so the console is all that is left
  }
  var memPref = 'auto';   // the choice for this page load when storage is blocked
  function getPref() { try { return normalizePref(root.localStorage.getItem(KEY)); } catch (e) { return memPref; } }   // silent-ok: storage blocked (private mode); the in-memory choice (Auto at first) still works
  var mq = null;
  function deviceDark() { try { return !!(mq && mq.matches); } catch (e) { return false; } }   // silent-ok: no matchMedia, light is the safe default
  var barDefaults = null;
  function setBars(r) {
    var d = root.document, metas = d.querySelectorAll('meta[name="theme-color"]');
    if (!barDefaults) { barDefaults = []; for (var i = 0; i < metas.length; i++) barDefaults.push(metas[i].getAttribute('content')); }
    for (var j = 0; j < metas.length; j++) metas[j].setAttribute('content', r.forced ? barColor(r.dark) : barDefaults[j]);
  }
  function apply() {
    try {
      var el = root.document.documentElement, r = resolve(getPref(), deviceDark(), RC_DARK_ENABLED);
      if (r.forced) el.setAttribute('data-theme', r.forced); else el.removeAttribute('data-theme');
      // Only a page marked rc-dark-ok can be dark; on any other page the browser-drawn parts stay light too.
      var dark = r.dark && el.classList.contains('rc-dark-ok');
      el.style.colorScheme = dark ? 'dark' : 'light';
      if (el.classList.contains('rc-dark-ok')) setBars(r);
      // Hook for the vendor job page (Web Awesome): it adds class wa-dark to follow the mode. Nothing loads Web Awesome yet (Dec 27 2026).
      el.classList.toggle('wa-dark', dark);
      return r;
    } catch (e) { report('apply', e); return null; }
  }
  function setPref(p) {
    p = normalizePref(p); memPref = p;
    try { root.localStorage.setItem(KEY, p); } catch (e) { report('save', e); }   // reported, not hidden: the choice then lasts until the page closes only
    var r = apply();
    try { root.dispatchEvent(new root.CustomEvent('rc-theme-change', { detail: { pref: p, dark: !!(r && r.dark) } })); } catch (e) { report('event', e); }
    return r;
  }
  try {
    mq = root.matchMedia ? root.matchMedia('(prefers-color-scheme: dark)') : null;
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', apply); else if (mq.addListener) mq.addListener(apply); }
  } catch (e) { report('matchMedia', e); }
  root.RcTheme = { get: getPref, set: setPref, apply: apply, pure: pure };
  apply();
  // rc-dark-ok is normally on <html> in the page's own markup, so the first apply() sees it. If a page adds it later, re-apply once the DOM is ready.
  root.document.addEventListener('DOMContentLoaded', apply);
})(typeof window !== 'undefined' ? window : globalThis);
