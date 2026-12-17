// Crew page service worker (Crew Pages Phase 1a, Dec 17 2026). Scope: /crew/ only, so the site-wide push worker (../sw.js) is never replaced.
// It only keeps the page itself and the shared look (rc-ui) so the page opens with no signal at the cabin; the page then shows the info it saved last
// time. Worker (API) calls are never cached here, and codes are never stored anywhere on the phone.
var CACHE = 'crew-shell-v1';
var SHELL = ['./', './index.html', '../rc-ui.css?v=1', '../rc-ui.js?v=1', '../failure-reporter.js'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k.indexOf('crew-shell-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
// Network first (so a fix reaches phones at once), the saved copy only when there is no signal. Same-origin GETs only.
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  var key = req.mode === 'navigate' ? './index.html' : req;
  e.respondWith(fetch(req).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { return c.put(key, copy); }).catch(function (err) { console.error('[crew-sw] could not save a copy:', err); }); }
    return res;
  }).catch(function () {
    return caches.match(key, { ignoreSearch: req.mode === 'navigate' }).then(function (hit) { return hit || new Response('No signal, and this page has not been saved on this phone yet.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); });
  }));
});
