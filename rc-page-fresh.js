/* rc-page-fresh.js (Dec 28 2026): "did the page I have open really change?"
 *
 * Every merge gives the Worker a new /version, and GitHub Pages re-stamps EVERY file (new ETag and Last-Modified) even when only a note changed, so neither
 * one says whether THIS page changed. The size half of the ETag ("<stamp>-<size in hex>") does, and the browser already knows the size of what it loaded.
 * compare() -> { state: 'same' | 'changed' | 'unknown', files: [changed urls] }. It never throws; anything it cannot tell is 'unknown', and the page then
 * reloads as it always did. Known gap: an edit that leaves a file exactly the same size reads as 'same' until the next change or a manual refresh.
 */
(function (root) {
  'use strict';
  function sizeOf(etag) { var m = /"[0-9a-f]+-([0-9a-f]+)"/i.exec(String(etag || '')); return m ? parseInt(m[1], 16) : null; }
  // The page and every script/stylesheet of ours it loaded: { url: bytes }. null when the browser does not say.
  function loaded() {
    try {
      var nav = root.performance.getEntriesByType('navigation')[0];
      if (!nav || !(nav.decodedBodySize > 0)) return null;
      var here = root.location, out = {};
      out[here.origin + here.pathname] = nav.decodedBodySize;
      root.performance.getEntriesByType('resource').forEach(function (e) {
        var u = String(e.name).split(/[?#]/)[0];
        if (u.indexOf(here.origin + '/') !== 0 || !/\.(js|css)$/.test(u) || out[u] || !(e.decodedBodySize > 0)) return;
        out[u] = e.decodedBodySize;
      });
      return out;
    } catch (e) { return null; }   // silent-ok: null means 'unknown', and the page then reloads the way it always did
  }
  function compare() {
    var have = loaded();
    if (!have) return Promise.resolve({ state: 'unknown', files: [] });
    return Promise.all(Object.keys(have).map(function (u) {
      return root.fetch(u + '?_fresh=' + Date.now().toString(36), { method: 'HEAD', cache: 'no-store' }).then(function (r) {
        var live = r.ok ? sizeOf(r.headers.get('etag')) : null;
        return { url: u, state: live === null ? 'unknown' : (live === have[u] ? 'same' : 'changed') };
      });
    })).then(function (rows) {
      var changed = rows.filter(function (x) { return x.state === 'changed'; }).map(function (x) { return x.url; });
      if (changed.length) return { state: 'changed', files: changed };
      return { state: rows.some(function (x) { return x.state === 'unknown'; }) ? 'unknown' : 'same', files: [] };
    }).catch(function () { return { state: 'unknown', files: [] }; });   // silent-ok: 'unknown' three times in a row makes the page reload the old way
  }
  // Pull the changed files past the browser's 10-minute copy, so the reload that follows really gets the new ones.
  function refresh(files) {
    return Promise.all((files || []).map(function (u) { return root.fetch(u, { cache: 'reload' }).catch(function () { return null; }); }));   // silent-ok: the reload still happens
  }
  /* watcher({ busy, banner, reload, now }) -> onVersion(d): what to do about a /version answer.
   * Reloads at most ONCE per version in a tab, only when the page really changed, only while the tab is being looked at, never over unsaved work. */
  var SETTLE_MS = 10 * 60 * 1000;   // the Worker and the pages publish separately: keep looking this long after a deploy before calling it "no change"
  function watcher(o) {
    var booted = null, pend = null, running = false, LAST = 'rc_build_ver', DONE = 'rc_reloaded_for', now = o.now || Date.now;
    function get(s, k) { try { return root[s].getItem(k); } catch (e) { return null; } }            // silent-ok: storage blocked, treated as never seen
    function put(s, k, v) { try { root[s].setItem(k, v); } catch (e) { return false; } return true; } // silent-ok: storage blocked, handled by the caller
    function act(files) {
      if (o.busy()) { o.banner(); return; }
      var v = pend.v;
      // Already reloaded for this version (or it cannot be remembered): offer the button, never loop.
      if (get('sessionStorage', DONE) === v || !put('sessionStorage', DONE, v)) { o.banner(); booted = v; pend = null; return; }
      running = true;
      refresh(files).then(function () { running = false; if (root.document.hidden) { put('sessionStorage', DONE, ''); return; } if (o.busy()) o.banner(); else o.reload(); });
    }
    return function onVersion(d) {
      if (!d || !d.version) return Promise.resolve();
      if (booted === null) {
        booted = d.version;
        var last = get('localStorage', LAST); put('localStorage', LAST, d.version);
        if (last && last !== d.version) { pend = { v: d.version, at: now(), bad: 0 }; }   // this load may have come from the browser's old copy: check, do not assume
      } else if (d.version !== booted && (!pend || pend.v !== d.version)) { pend = { v: d.version, at: now(), bad: 0 }; put('localStorage', LAST, d.version); }
      if (!pend || running || root.document.hidden) return Promise.resolve();
      running = true;
      var mine = pend, dep = Date.parse(d.deployed_at || '') || mine.at;
      return compare().then(function (r) {
        running = false;
        if (pend !== mine) return;
        if (r.state === 'changed') { act(r.files); return; }
        if (r.state === 'unknown') { if (++mine.bad >= 3) act([]); return; }
        if (now() - dep >= SETTLE_MS) { booted = mine.v; pend = null; }   // nothing on this page changed: no reload
      });
    };
  }
  root.RCPageFresh = { compare: compare, watcher: watcher, _sizeOf: sizeOf };
})(window);
