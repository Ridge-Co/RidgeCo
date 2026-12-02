// Tasks app service worker (Nov 30 2026). Caches ONLY the static app shell so the page opens offline. It NEVER touches an API call: anything cross-origin
// (the Worker) or under /tasks/ goes straight to the network untouched, so a stale answer can never be served for data (R25). Data lives in IndexedDB.
var SHELL = 'tasks-shell-v2';
var FILES = ['tasks.html', 'tasks.css', 'tasks-app.js', 'tasks-theme.js', 'rc-ui.css', 'failure-reporter.js', 'icon.svg', 'manifest-tasks.webmanifest'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(SHELL).then(function (c) { return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () { return null; }); })); }).then(function () { return self.skipWaiting(); })); });   // silent-ok: one missing static file must not block install
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== SHELL && k.indexOf('tasks-shell') === 0; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.indexOf('/tasks/') === 0) return;   // never intercept API paths
  var name = url.pathname.split('/').pop();
  if (FILES.indexOf(name) < 0) return;
  // network first (so a deploy shows up at once), cache as the offline fallback
  e.respondWith(fetch(req).then(function (res) { var copy = res.clone(); caches.open(SHELL).then(function (c) { c.put(req, copy); }); return res; }).catch(function () { return caches.match(req); }));
});
