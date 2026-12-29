/* failure-reporter.js - no-silent-failures phase A2 (Oct 16 2026). Included by every Hub page.
 *
 * 1. Reports page errors to the Hub failure ledger (POST /failure/report): uncaught errors, unhandled promise rejections,
 *    and Hub API calls that fail (network error or HTTP 5xx). Users see a short friendly notice, never a blank failure.
 * 2. For the admin (a Hub access token is saved on this device): shows a red "N problems" badge that links to
 *    failures.html (Needs Attention). Hidden when there are no open problems or the token is not an admin token.
 * 3. Exposes window.hubReportFailure(where, message, extra) for use inside catch blocks (replaces empty catches).
 *
 * Rules this file follows itself: it never throws into the page, it never reports its own reporting calls (no loops),
 * it caps reports per page load, it never sends a URL query string or any token, and when it cannot report it says so in
 * the console (it cannot do better than that).
 */
(function () {
  'use strict';
  if (window.__hubFailureReporter) return;
  window.__hubFailureReporter = true;

  var params = new URLSearchParams(location.search);
  var PROD_HUB = 'https://maintenance-hub.brett-2f8.workers.dev', STAGING_HUB = 'https://maintenance-hub-staging.brett-2f8.workers.dev';
  var HUB_RE = /^https:\/\/maintenance-hub(?:-staging)?\.brett-2f8\.workers\.dev/;
  var STAGING = params.has('staging') || params.get('env') === 'staging' || params.get('api') === 'staging';
  var WORKER = STAGING ? STAGING_HUB : PROD_HUB;   // fallback only: see hubFor()
  var AUTH_KEY = STAGING ? 'mh_auth_staging' : 'mh_auth';
  // Dec 16 2026 (ledger rows F-1797373852406-mkuu, -thgu, -xttn, -mgu2, -w3sk, -0138): a staging check run on Dec 15 put six "problems" into PRODUCTION's
  // Needs Attention. The pages pick staging with ?api=staging and then REMEMBER it (index.html in localStorage, the portals in sessionStorage), but this
  // file only knew ?staging / ?env=staging, so every staging error was reported to the production Worker. Rule now: a report goes to the Worker the page
  // is actually talking to. An API failure goes to the Worker that answered it; anything else goes to the page's own WORKER (the Hub pages and portals set one).
  function hubFor(url) {
    try { var m = HUB_RE.exec(String(url || '')); if (m) return m[0]; } catch (e) { /* not a string: fall through */ } // silent-ok: an odd value just means "use the page's Worker"
    try { var pm = HUB_RE.exec(String(window.WORKER || '')); if (pm) return pm[0]; } catch (e) { /* no page Worker yet */ } // silent-ok: page script not run yet, the query-string choice decides
    try { if (window.__testmode) return STAGING_HUB; } catch (e) { /* no test mode flag */ } // silent-ok: no flag means not a test tab
    return WORKER;
  }
  var MAX_REPORTS = 8, sent = 0, seen = {}, unloading = false, lastToast = 0;
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  var page = (location.pathname.split('/').pop() || 'index.html').slice(0, 60);
  var es = /^es\b/i.test((navigator.language || '') + '');

  // Nov 2 2026 (Brett): the red "N problems" badge (and the "something didn't work" notice) are for him on screen ONLY. They must never reach any printed page or saved PDF,
  // on any Hub page. A print stylesheet hides them everywhere this script runs; the customer-facing report pages do not draw the badge at all.
  try {
    var ps = document.createElement('style');
    ps.setAttribute('data-hub-print-hide', '1');
    ps.textContent = '@media print{#hub-fail-badge,#hub-fail-toast{display:none!important;visibility:hidden!important}}';
    (document.head || document.documentElement).appendChild(ps);
  } catch (e) { try { console.error('[failure-reporter] print style failed', e); } catch (x) { /* no console */ } } // silent-ok: the failure reporter cannot report its own print-style failure, no console left
  var REPORT_PAGE = /(^|\/)(inspection-report|inspection-photos)\.html$/i.test(location.pathname);
  // Nov 12 2026 (Brett): the red "N problems" badge never shows on the customer pages (tenant, vendor, owner), even on a device that has his admin token saved
  // (his own phone), because that is where customers' screens get shown to prospects. Failures on those pages are still REPORTED (section 1 is untouched); only the badge is skipped.
  var CUSTOMER_PAGE = /(^|\/)(tenant|vendor|owner)(\.html)?\/?$/i.test(location.pathname);

  window.addEventListener('beforeunload', function () { unloading = true; });
  window.addEventListener('pagehide', function () { unloading = true; });
  // Oct 21 2026: phones and browsers kill in-flight requests when a tab is backgrounded, the screen locks or the page navigates ("Load failed" on
  // Safari, "Failed to fetch" on Chrome). Those are not Hub failures. Remember when the page was last hidden so such an error can be recognised.
  var lastHiddenAt = 0;
  function noteHidden() { try { if (document.visibilityState === 'hidden') lastHiddenAt = Date.now(); } catch (e) { /* no visibility API: the Hub check below still decides */ } } // silent-ok: no visibility API, the Hub check still decides
  try { document.addEventListener('visibilitychange', noteHidden); window.addEventListener('pageshow', function () { unloading = false; }); noteHidden(); } catch (e) { consoleErr('[failure-reporter] visibility watch failed', e); }
  function recentlyHidden() { try { return document.visibilityState === 'hidden' || (lastHiddenAt && Date.now() - lastHiddenAt < 15000); } catch (e) { return false; } } // silent-ok: visibility probe failed, treated as not recently hidden

  function consoleErr() { try { console.error.apply(console, arguments); } catch (e) { /* console unavailable: nothing else exists to tell */ } } // silent-ok: console unavailable, nothing else exists to tell
  function clip(s, n) { s = (s == null ? '' : String(s)).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  // Friendly, non-blocking notice (one per 20 s). Text only, no HTML from the error is ever inserted.
  function toast() {
    try {
      var now = Date.now(); if (now - lastToast < 20000) return; lastToast = now;
      if (!document.body) return;
      var t = document.createElement('div');
      t.setAttribute('role', 'status');
      t.id = 'hub-fail-toast';
      t.textContent = es ? 'Algo no funcionó. Ya nos avisaron y lo vamos a arreglar.' : "Something didn't work. We've been notified and will fix it.";
      t.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);max-width:92vw;background:#0e1621;color:#fff;font:600 13px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;padding:10px 14px;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);z-index:2147483000';
      document.body.appendChild(t);
      setTimeout(function () { try { t.remove(); } catch (e) { /* element already gone */ } }, 7000); // silent-ok: toast element already gone, nothing to remove
    } catch (e) { consoleErr('[failure-reporter] toast failed', e); }
  }

  function report(where, message, extra) {
    try {
      if (unloading || !realFetch) return false;
      message = clip(message, 280); where = clip(where, 70);
      if (!message) message = '(no details)';
      var key = where + '|' + message;
      if (seen[key]) return false;
      seen[key] = 1;
      if (sent >= MAX_REPORTS) { consoleErr('[failure-reporter] report cap reached on this page; dropped:', where, message); return false; }
      sent++;
      var body = { system: 'hub', source: 'browser', where: 'page:' + page + (where ? ' ' + where : ''), ref: clip(extra && extra.ref || '', 70), message: message };
      realFetch(hubFor(extra && extra.hub) + '/failure/report', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true })
        .then(function (r) { if (!r.ok) consoleErr('[failure-reporter] the Hub did not accept the report (HTTP ' + r.status + '):', where, message); })
        .catch(function (e) { consoleErr('[failure-reporter] could not send report:', where, message, e); });
      return true;
    } catch (e) { consoleErr('[failure-reporter] report failed', e); return false; }
  }

  // 1a. uncaught errors
  window.addEventListener('error', function (ev) {
    try {
      if (ev && ev.target && ev.target !== window && ev.target.tagName) {            // resource failed to load (script/css/img)
        var src = ev.target.src || ev.target.href || '';
        if (/failure\/report/.test(src)) return;
        if (ev.target.tagName === 'IMG') return;                                      // broken images are not worth a report
        report('resource', 'failed to load ' + ev.target.tagName.toLowerCase() + ' ' + String(src).split('?')[0].slice(-80));
        return;
      }
      var msg = ev && ev.message || '';
      if (!msg || /^Script error\.?$/i.test(msg) || /ResizeObserver loop/i.test(msg)) return;   // cross-origin noise carries no information
      var where = (ev.filename ? String(ev.filename).split('?')[0].split('/').pop() : '') + (ev.lineno ? ':' + ev.lineno : '');
      if (report('js-error ' + where, msg)) toast();
    } catch (e) { consoleErr('[failure-reporter] error handler failed', e); }
  }, true);

  // 1b. unhandled promise rejections
  window.addEventListener('unhandledrejection', function (ev) {
    try {
      var r = ev && ev.reason, msg = r && r.message ? r.message : (r == null ? '' : String(r));
      if (r && (r.name === 'AbortError')) return;
      // Dec 16 2026 (F-1797374630553-w3sk): "Unauthorized" is the Hub refusing this device's saved token. That is the designed sign-in state (the page
      // drops the token and shows the login box), not a broken Hub, so it is not a failure. A real refusal problem shows on screen as the login box.
      if (msg === 'Unauthorized') { consoleErr('[failure-reporter] the Hub refused this device\'s token (sign-in needed); not reported as a failure'); return; }
      if (/Failed to fetch|NetworkError|Load failed/i.test(msg) && navigator.onLine === false) return;   // simply offline
      if (report('unhandled-rejection', msg || 'a promise was rejected with no message')) toast();
    } catch (e) { consoleErr('[failure-reporter] rejection handler failed', e); }
  });

  // 1c. Hub API calls that fail. Wrap fetch; never alter the response or the caller's error handling.
  if (realFetch) {
    window.fetch = function (input, init) {
      var url = '';
      try { url = typeof input === 'string' ? input : (input && input.url) || ''; } catch (e) { url = ''; }
      var isHub = url.indexOf('maintenance-hub') >= 0 && url.indexOf('.workers.dev') >= 0;
      var p = realFetch(input, init);
      if (!isHub || url.indexOf('/failure/report') >= 0) return p;
      var path = url.replace(/^https?:\/\/[^/]+/, '').split('?')[0].slice(0, 60);
      p.then(function (r) {
        try { if (r && r.status >= 500) { if (report('api ' + path, 'HTTP ' + r.status + ' from ' + path, { hub: url })) toast(); } } catch (e) { consoleErr('[failure-reporter] status check failed', e); }
      }, function (e) {
        try {
          if (e && e.name === 'AbortError') return;
          if (navigator.onLine === false) return;
          if (unloading || recentlyHidden()) return;                  // the browser cut the request off (tab hidden / page leaving), not the Hub
          var msg = 'network error calling ' + path + ': ' + (e && e.message || e);
          // A single failed request is only a Hub problem if the Hub is unreachable RIGHT NOW. Ask it (GET /version, ~0 Sheets reads): if it answers,
          // this was a blip on this device's connection and is not reported; if it does not, the failure is real and is reported as before.
          setTimeout(function () {
            try {
              if (unloading || recentlyHidden()) return;
              realFetch(hubFor(url) + '/version', { cache: 'no-store' }).then(function (r) {
                if (r && r.status < 500) { try { console.warn('[failure-reporter] one request failed but the Hub answers; not reported:', path); } catch (w) { /* silent-ok: console may be unavailable in locked-down webviews */ } return; } // silent-ok: console may be unavailable in locked-down webviews, debug note only
                if (report('api ' + path, msg + ' (Hub check: HTTP ' + (r && r.status) + ')', { hub: url })) toast();
              }, function (probeErr) {
                if (unloading || recentlyHidden()) return;
                if (report('api ' + path, msg + ' (and the Hub did not answer a check: ' + (probeErr && probeErr.message || probeErr) + ')', { hub: url })) toast();
              });
            } catch (x2) { consoleErr('[failure-reporter] hub check failed', x2); report('api ' + path, msg, { hub: url }); }
          }, 3000);
        } catch (x) { consoleErr('[failure-reporter] network check failed', x); }
      });
      return p;
    };
  }

  // 3. manual reporting from catch blocks
  // Oct 22 2026: a page's own catch block that says "could not reach the Hub (Failed to fetch)" (failures.html load) is the same kind of one-off
  // connection blip as 1c, and it was reported straight away - so Needs Attention showed a "problem" every time a phone woke up with no signal.
  // A message that is only a network failure now gets the same two checks as 1c (offline / tab hidden or leaving = not a Hub failure; otherwise ask the
  // Hub with GET /version after 3 s and report only if it does not answer). Every other message is reported at once, as before.
  var NETWORK_ONLY = /^(?:could not reach the Hub(?:\s*\([^)]*\))?|network error calling [^:]*:\s*(?:Failed to fetch|Load failed|NetworkError[^:]*)|Failed to fetch|Load failed|NetworkError[^:]*)\.?\s*$/i;
  function reportAfterHubCheck(where, msg, extra) {
    try {
      if (navigator.onLine === false) return false;
      if (unloading || recentlyHidden()) return false;
      setTimeout(function () {
        try {
          if (unloading || recentlyHidden() || navigator.onLine === false) return;
          realFetch(hubFor(extra && extra.hub) + '/version', { cache: 'no-store' }).then(function (r) {
            if (r && r.status < 500) { try { console.warn('[failure-reporter] a request failed but the Hub answers; not reported:', where); } catch (w) { /* silent-ok: console may be unavailable in locked-down webviews */ } return; } // silent-ok: console may be unavailable in locked-down webviews, debug note only
            if (report(where, msg + ' (Hub check: HTTP ' + (r && r.status) + ')', extra)) toast();
          }, function (probeErr) {
            if (unloading || recentlyHidden()) return;
            if (report(where, msg + ' (and the Hub did not answer a check: ' + (probeErr && probeErr.message || probeErr) + ')', extra)) toast();
          });
        } catch (x2) { consoleErr('[failure-reporter] hub check failed', x2); if (report(where, msg, extra)) toast(); }
      }, 3000);
      return true;
    } catch (x) { consoleErr('[failure-reporter] network check failed', x); return report(where, msg, extra); }
  }
  window.hubReportFailure = function (where, message, extra) {
    var msg = message && message.message ? message.message : message;
    if (realFetch && typeof msg === 'string' && NETWORK_ONLY.test(msg.replace(/^\s+/, ''))) return reportAfterHubCheck(where || 'caught', msg, extra);
    var did = report(where || 'caught', msg, extra);
    if (did) toast();
    return did;
  };

  // 2. admin badge
  var token = '';
  try { token = localStorage.getItem(AUTH_KEY) || ''; } catch (e) { token = ''; /* storage blocked: no admin badge, reporting still works */ }
  // Dec 28 2026: the badge asked the Hub every 2 minutes in EVERY open tab, hidden ones too (1,212 Google Sheets reads on Dec 23). Now only a tab being looked
  // at asks, and all tabs share one answer for 5 minutes. Opening Needs Attention clears it, so the count is fresh after problems are dealt with.
  var BADGE_MS = 300000;
  function cacheKey() { return 'hub_fail_badge_v2' + (hubFor() === STAGING_HUB ? '_stg' : ''); }   // asked each time: the page picks its Worker after this file loads
  if (/failures\.html$/.test(location.pathname)) { try { localStorage.removeItem('hub_fail_badge_v2'); localStorage.removeItem('hub_fail_badge_v2_stg'); } catch (e) { /* storage blocked: nothing was remembered */ } return; } // silent-ok: nothing to clear
  if (!token || !realFetch || REPORT_PAGE || CUSTOMER_PAGE) return;

  function paint(n, worst) {
    try {
      var old = document.getElementById('hub-fail-badge'); if (old) old.remove();
      if (!n) return;
      var a = document.createElement('a');
      a.id = 'hub-fail-badge'; a.href = 'failures.html' + (hubFor() === STAGING_HUB ? '?staging=1' : '');
      a.textContent = n < 0 ? '⚠ problem list unavailable' : '⚠ ' + n + (n === 1 ? ' problem' : ' problems');
      a.title = 'Open failures in the Hub (Needs Attention)';
      var bg = (n < 0 || worst === 'P0') ? '#c0242b' : (worst === 'P1' ? '#b26a00' : '#5b6672');
      var nav = document.getElementById('rc-navbar');
      if (nav) {
        a.style.cssText = 'flex:none;background:' + bg + ';color:#fff;text-decoration:none;border-radius:12px;padding:3px 9px;font:800 11px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;white-space:nowrap';
        var sel = document.getElementById('rc-nav-jump');
        if (sel && sel.parentNode === nav) nav.insertBefore(a, sel); else nav.appendChild(a);
      } else {
        a.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:2147482000;background:' + bg + ';color:#fff;text-decoration:none;border-radius:16px;padding:7px 12px;font:800 12px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.3)';
        if (document.body) document.body.appendChild(a);
      }
    } catch (e) { consoleErr('[failure-reporter] badge paint failed', e); }
  }

  function badge() {
    try {
      if (document.hidden) return;   // asked again the moment the tab is shown
      var cached = null;
      try { cached = JSON.parse(localStorage.getItem(cacheKey()) || 'null'); } catch (e) { cached = null; /* private mode: just fetch */ }
      if (cached && Date.now() - cached.t < BADGE_MS && cached.t <= Date.now()) { paint(cached.n, cached.w); return; }
      realFetch(hubFor() + '/failures/open', { headers: { 'X-Auth-Token': token } })
        .then(function (r) {
          if (r.status === 401 || r.status === 403) return null;                       // not an admin token on this device: no badge
          if (!r.ok) { consoleErr('[failure-reporter] could not read the open-failures list (HTTP ' + r.status + ')'); paint(-1, 'P0'); return null; }
          return r.json();
        })
        .then(function (d) {
          if (!d) return;
          var c = d.counts || {}, n = Math.max(0, (c.open || 0) - (c.acknowledged || 0)), w = c.P0 ? 'P0' : (c.P1 ? 'P1' : 'P2');
          try { localStorage.setItem(cacheKey(), JSON.stringify({ t: Date.now(), n: n, w: w })); } catch (e) { /* cache is optional */ } // silent-ok: storage blocked or full, the value is just not remembered
          paint(n, w);
        })
        .catch(function (e) { consoleErr('[failure-reporter] badge refresh failed', e); });
    } catch (e) { consoleErr('[failure-reporter] badge failed', e); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', badge); else badge();
  setInterval(badge, 120000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) badge(); });
})();
