// Ops_Build_Queue #265 (Dec 2 2026) - the Add-to-Home-Screen card in push-client.js. Runs the REAL script in a VM with a tiny fake DOM, fake storage and fake timers.
// Pins: the show / hide matrix (platform, Home Screen, signed in, admin Hub, demo, dismissed, 14-day snooze, storage that throws), Spanish for the vendor portal,
// the release switch OFF renders nothing, real <button>s of at least 44px, the second "Turn on notifications" card, and that a failure inside the card never breaks the bell.
// Run from the repo root: node test/push-a2hs-card.test.mjs
import fs from 'fs'; import vm from 'vm'; import assert from 'assert';
const raw = fs.readFileSync('push-client.js', 'utf8');
assert(/var A2HS_CARD_ON = false;/.test(raw), 'the release switch ships OFF');
const UA = { iphone: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
  inapp: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/450.0]',
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36', desktop: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36' };
function node(tag) {
  const n = { tag, children: [], attrs: {}, listeners: {}, style: { cssText: '' }, parentNode: null, textContent: '', innerHTML: '',
    setAttribute(k, v) { n.attrs[k] = v; }, addEventListener(k, f) { n.listeners[k] = f; },
    appendChild(c) { c.parentNode = n; n.children.push(c); return c; }, removeChild(c) { n.children = n.children.filter(x => x !== c); c.parentNode = null; } };
  return n;
}
const all = (n, f, out = []) => { if (f(n)) out.push(n); n.children.forEach(c => all(c, f, out)); return out; };
function boot(o = {}) {
  const store = o.storage || {}; const body = node('body'); const ids = {}; let intervalFn = null; let sw = { sub: o.sub || null };
  const doc = { body, createElement: node, getElementById: (id) => ids[id] || (id === 'demoBanner' && o.demo ? node('div') : null) };
  const sandbox = { console: { error: (...a) => { sandbox.__errors.push(a.join(' ')); }, log() {} }, __errors: [], Date, Math, Number, String, JSON, Array, Object, Promise, isFinite, Uint8Array,
    document: doc, WORKER: 'https://w', navigator: { userAgent: UA[o.ua || 'iphone'], maxTouchPoints: 5, standalone: !!o.standalone, serviceWorker: o.noPush ? undefined : { getRegistration: async () => ({ pushManager: { getSubscription: async () => sw.sub } }) } },
    localStorage: o.storageThrows ? { getItem() { throw new Error('private mode'); }, setItem() { throw new Error('private mode'); } } : { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    setInterval: (f) => { intervalFn = f; return 1; }, clearInterval() {}, fetch: async () => ({ ok: true, json: async () => ({}) }), atob: (s) => Buffer.from(s, 'base64').toString('binary') };
  sandbox.window = sandbox; sandbox.matchMedia = () => ({ matches: false });
  if (!o.noPush) { sandbox.PushManager = function () {}; sandbox.Notification = { permission: o.perm || 'default', requestPermission: async () => 'granted' }; }
  if (o.admin) sandbox.AUTH_TOKEN = 'admin-token'; else if (o.signedIn !== false) sandbox.SECRET = 'portal-session';
  if (o.lang) sandbox.LANG = o.lang;
  vm.createContext(sandbox);
  let code = raw; if (o.on !== false) code = code.replace('var A2HS_CARD_ON = false;', 'var A2HS_CARD_ON = true;');
  if (o.brokenBuild) code = code.replace('function a2hsBuild(kind){', 'function a2hsBuild(kind){ throw new Error("boom");');
  vm.runInContext(code, sandbox);
  return { sandbox, body, store, tick: async () => { intervalFn && intervalFn(); await new Promise(r => setTimeout(r, 5)); }, cards: () => body.children.filter(c => c.attrs.role === 'region'), fab: () => all(body, n => n.attrs['aria-label'] === 'Notification settings')[0] };
}
let pass = 0; const t = async (n, f) => { try { await f(); pass++; console.log('PASS', n); } catch (e) { console.log('FAIL', n, e.message); process.exitCode = 1; } };
const texts = (n) => all(n, x => x.textContent).map(x => x.textContent);

await t('iPhone Safari, signed in, not installed: the card shows once with the three steps, the bell still shows', async () => {
  const b = boot(); await b.tick(); assert.strictEqual(b.cards().length, 1); assert(b.fab());
  const tt = texts(b.cards()[0]); assert(tt.includes('Get Ridge Co updates on this iPhone')); assert(tt.some(x => /^1\. Tap the Share button/.test(x)) && tt.some(x => /^3\. Open Ridge Co/.test(x)));
  assert(!tt.includes('Open this page in Safari first.'));
  await b.tick(); assert.strictEqual(b.cards().length, 1, 'mounting twice does not stack cards');
});
await t('"Got it" hides it for good on that phone; a new page load does not bring it back', async () => {
  const b = boot(); await b.tick(); const btn = all(b.cards()[0], n => n.tag === 'button' && n.textContent === 'Got it')[0]; btn.listeners.click();
  assert.strictEqual(b.cards().length, 0); assert.strictEqual(b.store.rp_a2hs_dismissed, '1');
  const b2 = boot({ storage: b.store }); await b2.tick(); assert.strictEqual(b2.cards().length, 0);
});
await t('"Not now" hides it for 14 days, then it comes back', async () => {
  const b = boot(); await b.tick(); all(b.cards()[0], n => n.textContent === 'Not now')[0].listeners.click();
  const until = Number(b.store.rp_a2hs_snooze_until); const days = (until - Date.now()) / 86400000; assert(days > 13.99 && days <= 14.01, days);
  const b2 = boot({ storage: b.store }); await b2.tick(); assert.strictEqual(b2.cards().length, 0);
  const b3 = boot({ storage: { rp_a2hs_snooze_until: String(Date.now() - 1) } }); await b3.tick(); assert.strictEqual(b3.cards().length, 1, 'expired snooze shows again');
});
await t('tapping outside does nothing (no click handler on the card itself)', async () => { const b = boot(); await b.tick(); assert.deepStrictEqual(Object.keys(b.cards()[0].listeners), []); });
await t('never shows: Android, desktop, admin Hub, demo session, signed out, switch OFF', async () => {
  for (const o of [{ ua: 'android' }, { ua: 'desktop' }, { admin: true }, { demo: true }, { signedIn: false }, { on: false }]) { const b = boot(o); await b.tick(); assert.strictEqual(b.cards().length, 0, JSON.stringify(o)); }
});
await t('switch OFF renders nothing at all: no card of either kind, bell unaffected', async () => {
  const b = boot({ on: false, standalone: true }); await b.tick(); assert.strictEqual(b.cards().length, 0); assert(b.fab());
});
await t('in-app browser (no Safari token): first line says open it in Safari first, steps follow', async () => {
  const b = boot({ ua: 'inapp' }); await b.tick(); const tt = texts(b.cards()[0]); assert.strictEqual(tt[1], 'Open this page in Safari first.'); assert(tt.some(x => /^1\. /.test(x)));
});
await t('iPad that reports as a Mac with touch counts as iPhone', async () => {
  const b = boot({ ua: 'iphone' }); b.sandbox.navigator.userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17 Safari/605.1.15'; const r = b.sandbox.RidgePush.platform(); assert.strictEqual(r, 'iphone');
});
await t('storage that throws: the card still shows once per load and Got it does not crash', async () => {
  const b = boot({ storageThrows: true }); await b.tick(); assert.strictEqual(b.cards().length, 1);
  all(b.cards()[0], n => n.textContent === 'Got it')[0].listeners.click(); assert.strictEqual(b.cards().length, 0); assert(b.sandbox.__errors.some(e => /storage unavailable/.test(e)), 'the storage problem is logged, not swallowed');
});
await t('Spanish vendor sees the Spanish card, buttons and bell-panel sentence', async () => {
  const b = boot({ lang: 'es' }); await b.tick(); const tt = texts(b.cards()[0]);
  for (const s of ['Reciba avisos de Ridge Co en este iPhone', 'Entendido', 'Ahora no']) assert(tt.includes(s), s);
  assert(tt.some(x => /^1\. Toque el boton Compartir/.test(x)) && tt.some(x => /Agregar a inicio/.test(x)));
  b.fab().listeners.click(); const panel = b.body.children.find(c => c.attrs.role === 'dialog'); assert(panel, 'panel opened');
  await new Promise(r => setTimeout(r, 5)); assert(texts(panel).some(x => /^En iPhone, los avisos solo funcionan desde la pantalla de inicio/.test(x)), 'bell panel sentence is Spanish');
});
await t('English portals and an English vendor stay English; bell panel keeps its English sentence', async () => {
  const b = boot({ lang: 'en' }); await b.tick(); b.fab().listeners.click(); const panel = b.body.children.find(c => c.attrs.role === 'dialog');
  assert(texts(panel).some(x => /^On iPhone, push only works from the Home Screen/.test(x)));
});
await t('buttons are real <button type=button> at least 44px tall, and the card sits above the bell without covering it', async () => {
  const b = boot(); await b.tick(); const bs = all(b.cards()[0], n => n.tag === 'button'); assert.strictEqual(bs.length, 2);
  for (const x of bs) { assert.strictEqual(x.attrs.type, 'button'); assert(/min-height:44px/.test(x.style.cssText)); }
  const css = b.cards()[0].style.cssText; assert(/bottom:72px/.test(css) && /left:12px;right:12px/.test(css) && /max-height:45vh/.test(css));
  const z = (s) => Number(/z-index:(\d+)/.exec(s)[1]); assert(z(css) < z(b.fab().style.cssText), 'bell stays on top of the card');
});
await t('Home Screen app: no install card; the "Turn on notifications" card shows when permission is default and the device is not registered', async () => {
  const b = boot({ standalone: true }); await b.tick(); assert.strictEqual(b.cards().length, 1); assert(texts(b.cards()[0]).includes('Turn on notifications'));
  for (const o of [{ standalone: true, perm: 'granted' }, { standalone: true, perm: 'denied' }, { standalone: true, sub: { endpoint: 'x' } }, { standalone: true, noPush: true }]) { const c = boot(o); await c.tick(); assert.strictEqual(c.cards().length, 0, JSON.stringify(o)); }
});
await t('"Turn on" opens the bell panel and closes the card; its Not now snoozes 14 days separately', async () => {
  const b = boot({ standalone: true }); await b.tick(); all(b.cards()[0], n => n.textContent === 'Turn on')[0].listeners.click();
  assert.strictEqual(b.cards().length, 0); assert(b.body.children.some(c => c.attrs.role === 'dialog'));
  const c = boot({ standalone: true }); await c.tick(); all(c.cards()[0], n => n.textContent === 'Not now')[0].listeners.click(); assert(Number(c.store.rp_a2hs_notif_snooze_until) > Date.now());
  const d = boot({ standalone: true, storage: c.store }); await d.tick(); assert.strictEqual(d.cards().length, 0);
});
await t('a failure inside the card never breaks the bell, and is logged', async () => {
  const b = boot({ brokenBuild: true }); await b.tick(); assert(b.fab(), 'bell still mounted'); assert.strictEqual(b.cards().length, 0); assert(b.sandbox.__errors.some(e => /a2hs card failed/.test(e)));
});
await t('wording makes no promise that texts stop or that alerts are already flowing', async () => {
  const b = boot({ standalone: false }); await b.tick(); const all1 = texts(b.cards()[0]).join(' ').toLowerCase(); assert(!/instead of texts|no more texts|stop texting|instantly|real.time/.test(all1));
});
console.log(pass + ' passed');
