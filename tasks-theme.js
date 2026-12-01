/* Tasks dark mode (Dec 1 2026, Brett): dark from 7pm to 6am Eastern, light the rest of the day. Settings > Appearance can force Light or Dark.
   Loaded in <head> before the page paints so there is no white flash at night. The pure parts are unit-tested in node (test/tasks-theme.test.mjs). */
(function (root) {
  'use strict';
  var KEY = 'tasks_theme', DARK_FROM = 19, DARK_TO = 6;
  function etHour(d) { return Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', hour12: false }).format(d || new Date())) % 24; }   // some engines print midnight as 24
  function isNight(h) { return h >= DARK_FROM || h < DARK_TO; }
  function wantDark(pref, hour) { return pref === 'dark' || (pref !== 'light' && isNight(hour)); }
  var pure = { etHour: etHour, isNight: isNight, wantDark: wantDark };
  if (typeof module !== 'undefined' && module.exports) { module.exports = pure; return; }
  function getPref() { try { return root.localStorage.getItem(KEY) || 'auto'; } catch (e) { return 'auto'; } }   // silent-ok: storage blocked (private mode), the automatic 7pm rule still works
  function apply() {
    var dark = wantDark(getPref(), etHour());
    root.document.documentElement.classList.toggle('dark', dark);
    var m = root.document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', dark ? '#0f141a' : '#253562');
  }
  function setPref(p) { try { root.localStorage.setItem(KEY, p); } catch (e) { /* silent-ok: storage blocked, the choice lasts until the page closes only */ } apply(); }   // silent-ok: storage blocked, the choice lasts until the page closes only
  root.TasksTheme = { get: getPref, set: setPref, apply: apply, pure: pure };
  apply();
  setInterval(apply, 60000);
  root.document.addEventListener('visibilitychange', apply);
})(typeof window !== 'undefined' ? window : globalThis);
