// Ridge Co push notifications panel (Nov 5 2026). One script, included by the admin, tenant, owner and vendor pages.
// It adds a small bell button once the person is signed in. The panel lets them turn push on for THIS device (Android, iPhone, Chromebook or a Windows/desktop
// computer), and switch each of THEIR OWN devices on or off, test it, or remove it. It reads the page's own globals: WORKER (worker address) and SECRET (portal
// session token) or AUTH_TOKEN (admin). Nothing is sent anywhere until the person taps "Turn on".
(function(){
  'use strict';
  var LS_HIDE = 'rp_hide_fab';
  // Queue #265 (Dec 2 2026): the Add-to-Home-Screen card. RELEASE SWITCH: shipped OFF on purpose. No real Hub message goes out by push yet (queue #225), so asking an
  // iPhone user to install something that then stays silent would be a bad first impression. Flip to true in the same release that wires the first real push message.
  var A2HS_CARD_ON = false;
  var LS_A2HS_DONE = 'rp_a2hs_dismissed', LS_A2HS_SNOOZE = 'rp_a2hs_snooze_until', LS_A2HS_NOTIF_SNOOZE = 'rp_a2hs_notif_snooze_until';
  var A2HS_SNOOZE_MS = 14 * 24 * 3600 * 1000;
  var TXT = {
    en: { homeNeed: 'On iPhone, push only works from the Home Screen. Tap the Share button, choose Add to Home Screen, then open Ridge Co from that new icon and come back here.',
      title: 'Get Ridge Co updates on this iPhone', safari: 'Open this page in Safari first.',
      steps: ['1. Tap the Share button (the square with an arrow) at the bottom of Safari.', '2. Scroll down and tap Add to Home Screen.', '3. Open Ridge Co from the new icon and tap the bell to turn on notifications.'],
      gotIt: 'Got it', notNow: 'Not now', notifTitle: 'Turn on notifications', notifBody: 'Ridge Co is on your Home Screen. Tap the button to allow notifications on this iPhone.', turnOn: 'Turn on' },
    es: { homeNeed: 'En iPhone, los avisos solo funcionan desde la pantalla de inicio. Toque el boton Compartir, elija Agregar a inicio, abra Ridge Co desde el icono nuevo y regrese aqui.',
      title: 'Reciba avisos de Ridge Co en este iPhone', safari: 'Primero abra esta pagina en Safari.',
      steps: ['1. Toque el boton Compartir (el cuadro con una flecha) en la parte de abajo de Safari.', '2. Baje y toque Agregar a inicio.', '3. Abra Ridge Co desde el icono nuevo y toque la campana para activar los avisos.'],
      gotIt: 'Entendido', notNow: 'Ahora no', notifTitle: 'Active los avisos', notifBody: 'Ridge Co esta en su pantalla de inicio. Toque el boton para permitir avisos en este iPhone.', turnOn: 'Activar' }
  };
  // The vendor portal keeps its chosen language in the page global LANG ('en' | 'es'); the other portals have none, so they stay English.
  function tx(){ return TXT[(window.LANG === 'es') ? 'es' : 'en']; }
  var PLATFORM_NAME = { android: 'Android phone', iphone: 'iPhone', chromebook: 'Chromebook', desktop: 'Windows / desktop computer' };
  var state = { open: false, devices: null, endpoint: '', busy: false, msg: '', bad: false, key: '' };
  var fab, panel;

  function base(){ return String(window.WORKER || '').replace(/\/+$/, ''); }
  function token(){ return String(window.AUTH_TOKEN || window.SECRET || ''); }
  function detectPlatform(){
    var ua = navigator.userAgent || '';
    if (/CrOS/.test(ua)) return 'chromebook';
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iphone';
    if (/Android/.test(ua)) return 'android';
    return 'desktop';
  }
  function standalone(){ return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true; }
  function supported(){ return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
  function b64uToBytes(s){ s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var b = atob(s), o = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return o; }
  function api(method, path, body){
    return fetch(base() + path, { method: method, headers: { 'Content-Type': 'application/json', 'X-Auth-Token': token() }, body: body ? JSON.stringify(body) : undefined })
      .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ if (!r.ok || j.ok === false) { var e = new Error(j.message || j.error || ('Request failed (' + r.status + ')')); e.status = r.status; throw e; } return j; }); });
  }
  function el(tag, attrs, kids){
    var e = document.createElement(tag);
    for (var k in (attrs || {})) { if (k === 'text') e.textContent = attrs[k]; else if (k === 'style') e.style.cssText = attrs[k]; else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function(c){ if (c) e.appendChild(c); });
    return e;
  }
  var BTN = 'min-height:44px;min-width:44px;padding:8px 14px;border-radius:8px;border:1px solid #253562;background:#fff;color:#253562;font-size:15px;cursor:pointer';
  var BTN_GO = 'min-height:44px;padding:10px 16px;border-radius:8px;border:0;background:#253562;color:#fff;font-size:16px;font-weight:600;cursor:pointer;width:100%';

  function currentSub(){
    if (!supported()) return Promise.resolve(null);
    return navigator.serviceWorker.getRegistration().then(function(reg){ return reg ? reg.pushManager.getSubscription() : null; }).catch(function(){ return null; });
  }
  function refresh(){
    return currentSub().then(function(sub){
      state.endpoint = sub ? sub.endpoint : '';
      return api('GET', '/push/devices' + (state.endpoint ? '?endpoint=' + encodeURIComponent(state.endpoint) : ''));
    }).then(function(j){ state.devices = j.devices || []; }).catch(function(e){ state.msg = 'Could not load your devices: ' + e.message; state.bad = true; state.devices = state.devices || []; }).then(render);
  }
  function say(msg, bad){ state.msg = msg; state.bad = !!bad; render(); }
  function enableHere(){
    if (state.busy) return;
    state.busy = true; say('Turning on…');
    var reg;
    navigator.serviceWorker.register('sw.js').then(function(){ return navigator.serviceWorker.ready; })
      .then(function(r){ reg = r; return Notification.requestPermission(); })
      .then(function(p){ if (p !== 'granted') throw new Error(p === 'denied' ? 'Notifications are blocked for this site in your browser settings. Allow them for this site, then try again.' : 'You did not allow notifications.'); return api('GET', '/push/vapid-key'); })
      .then(function(k){ return reg.pushManager.getSubscription().then(function(old){ return old ? old.unsubscribe().then(function(){ return k; }) : k; }); })
      .then(function(k){ return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToBytes(k.key) }); })
      .then(function(sub){ var j = sub.toJSON(); return api('POST', '/push/subscribe', { subscription: { endpoint: j.endpoint, keys: j.keys }, platform: detectPlatform() }); })
      .then(function(){ state.busy = false; state.msg = 'Notifications are on for this device.'; state.bad = false; return refresh(); })
      .catch(function(e){ state.busy = false; say(e.message || 'Could not turn notifications on.', true); });
  }
  function setEnabled(d, on){ api('POST', '/push/device', { id: d.id, enabled: on }).then(function(){ return refresh(); }).catch(function(e){ say(e.message, true); }); }
  function removeDev(d){
    var here = d.this_device;
    api('POST', '/push/remove', { id: d.id }).then(function(){ return here ? currentSub().then(function(s){ return s && s.unsubscribe(); }) : null; }).then(function(){ return refresh(); }).catch(function(e){ say(e.message, true); });
  }
  function testDev(d){ say('Sending a test…'); api('POST', '/push/test', d ? { id: d.id } : {}).then(function(j){ say(j.sent + ' sent' + (j.failed ? ', ' + j.failed + ' failed' : '') + '. It should appear in a few seconds.', j.failed > 0 && !j.sent); }).catch(function(e){ say(e.message, true); }); }

  function hereBlock(){
    var p = detectPlatform(), name = PLATFORM_NAME[p], box = el('div', { style: 'border:1px solid #d0d5e0;border-radius:10px;padding:12px;margin:10px 0;background:#f6f8fc' });
    box.appendChild(el('div', { text: 'This device: ' + name, style: 'font-weight:600;margin-bottom:6px' }));
    var already = (state.devices || []).some(function(d){ return d.this_device; });
    if (!supported()) {
      box.appendChild(el('div', { text: p === 'iphone' && !standalone() ? tx().homeNeed : 'This browser does not support push notifications. Try Chrome, Edge, Firefox or Safari (iPhone: add this page to the Home Screen first).' }));
    } else if (p === 'iphone' && !standalone()) {
      box.appendChild(el('div', { text: tx().homeNeed }));
    } else if (Notification.permission === 'denied') {
      box.appendChild(el('div', { text: 'Notifications are blocked for this site in your browser settings. Allow them for this site, then reload this page.' }));
    } else if (already) {
      box.appendChild(el('div', { text: 'Notifications are on for this device.', style: 'color:#166534' }));
    } else {
      box.appendChild(el('button', { text: 'Turn on notifications on this device', style: BTN_GO, onclick: enableHere }));
    }
    return box;
  }
  function deviceRow(d){
    var row = el('div', { style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid #e5e8f0;padding:10px 0' });
    var info = el('div', { style: 'flex:1;min-width:150px' }, [
      el('div', { text: (d.label || PLATFORM_NAME[d.platform]) + (d.this_device ? ' (this device)' : ''), style: 'font-weight:600' }),
      el('div', { text: d.last_error ? 'Last problem: ' + d.last_error : (d.last_success_at ? 'Last delivered ' + new Date(d.last_success_at).toLocaleString() : 'Nothing delivered yet'), style: 'font-size:12px;color:#555' })
    ]);
    var cb = el('input', { type: 'checkbox', 'aria-label': 'Receive notifications on ' + (d.label || PLATFORM_NAME[d.platform]), style: 'width:22px;height:22px' });
    cb.checked = !!d.enabled; cb.addEventListener('change', function(){ setEnabled(d, cb.checked); });
    var sw = el('label', { style: 'display:flex;align-items:center;gap:6px;min-height:44px;font-size:14px' }, [cb, el('span', { text: 'On' })]);
    row.appendChild(info); row.appendChild(sw);
    row.appendChild(el('button', { text: 'Test', style: BTN, onclick: function(){ testDev(d); } }));
    row.appendChild(el('button', { text: 'Remove', style: BTN, onclick: function(){ removeDev(d); } }));
    return row;
  }
  function render(){
    if (!panel) return;
    panel.innerHTML = '';
    var head = el('div', { style: 'display:flex;justify-content:space-between;align-items:center' }, [ el('h2', { text: 'Notifications', style: 'margin:0;font-size:20px' }), el('button', { text: 'Close', style: BTN, onclick: function(){ state.open = false; panel.style.display = 'none'; } }) ]);
    panel.appendChild(head);
    panel.appendChild(el('p', { text: 'Get messages as push notifications instead of texts. Turn it on for each phone or computer you use, and switch off any device you do not want buzzing.', style: 'margin:8px 0;font-size:14px;color:#333' }));
    panel.appendChild(hereBlock());
    if (state.msg) panel.appendChild(el('div', { text: state.msg, role: 'status', style: 'margin:8px 0;padding:8px 10px;border-radius:8px;font-size:14px;' + (state.bad ? 'background:#fdecec;color:#8a1c1c' : 'background:#e8f5ec;color:#166534') }));
    var list = state.devices;
    if (list === null) panel.appendChild(el('div', { text: 'Loading your devices…' }));
    else if (!list.length) panel.appendChild(el('div', { text: 'No devices yet.', style: 'color:#555;font-size:14px' }));
    else { panel.appendChild(el('div', { text: 'Your devices', style: 'font-weight:600;margin-top:10px' })); list.forEach(function(d){ panel.appendChild(deviceRow(d)); }); if (list.length > 1) panel.appendChild(el('button', { text: 'Send a test to all my devices', style: BTN + ';margin-top:8px', onclick: function(){ testDev(null); } })); }
  }
  function openPanel(){
    if (!panel) { panel = el('div', { role: 'dialog', 'aria-label': 'Notifications', style: 'position:fixed;left:12px;right:12px;bottom:70px;max-width:460px;max-height:75vh;overflow:auto;background:#fff;color:#111;border:1px solid #c9cfdd;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.25);padding:14px;z-index:2147483000;font-family:inherit' }); document.body.appendChild(panel); }
    state.open = true; panel.style.display = 'block'; state.msg = ''; render(); refresh();
  }
  // ---- Add-to-Home-Screen card (queue #265) ----
  function a2hsStore(key, val){ try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); return val; } catch (e) { console.error('a2hs card: storage unavailable', e); return val === undefined ? null : val; } }   // silent-ok: logged to the console; private mode can throw and the card then shows once per page load and still works
  function a2hsSnoozed(key){ var v = Number(a2hsStore(key)); return isFinite(v) && v > Date.now(); }
  function inAppBrowser(){ return !/Safari\//.test(navigator.userAgent || ''); }
  // True only for a signed-in tenant / owner / vendor on an iPhone who is not on the admin Hub (it has AUTH_TOKEN) and not in a demo session.
  function a2hsPortalOk(){ return A2HS_CARD_ON && detectPlatform() === 'iphone' && !!token() && !window.AUTH_TOKEN && !document.getElementById('demoBanner'); }
  function a2hsShouldShow(){ return a2hsPortalOk() && !standalone() && a2hsStore(LS_A2HS_DONE) !== '1' && !a2hsSnoozed(LS_A2HS_SNOOZE); }
  // Second card: opened from the Home Screen icon, push is possible, permission not asked yet, and this device is not registered.
  function a2hsNotifShouldShow(sub){ return a2hsPortalOk() && standalone() && supported() && Notification.permission === 'default' && !sub && !a2hsSnoozed(LS_A2HS_NOTIF_SNOOZE); }
  var a2hsEl = null;
  function a2hsClose(){ if (a2hsEl && a2hsEl.parentNode) a2hsEl.parentNode.removeChild(a2hsEl); a2hsEl = null; }
  var A2HS_BOX = 'position:fixed;left:12px;right:12px;bottom:72px;max-height:45vh;overflow:auto;background:#fff;color:#111;border:1px solid #253562;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.25);padding:14px;z-index:2147482998;font-size:16px;line-height:1.4;font-family:inherit';
  var A2HS_LINK = BTN + ';margin-top:8px;width:100%;border:0;background:transparent;text-decoration:underline';
  function a2hsBuild(kind){
    var T = tx(), kids = [];
    if (kind === 'install') {
      kids.push(el('div', { text: T.title, style: 'font-weight:700;font-size:17px;margin-bottom:8px' }));
      if (inAppBrowser()) kids.push(el('div', { text: T.safari, style: 'font-weight:600;margin-bottom:6px' }));
      T.steps.forEach(function(st){ kids.push(el('div', { text: st, style: 'margin:4px 0' })); });
      kids.push(el('button', { type: 'button', text: T.gotIt, style: BTN_GO + ';margin-top:12px', onclick: function(){ a2hsStore(LS_A2HS_DONE, '1'); a2hsClose(); } }));
      kids.push(el('button', { type: 'button', text: T.notNow, style: A2HS_LINK, onclick: function(){ a2hsStore(LS_A2HS_SNOOZE, String(Date.now() + A2HS_SNOOZE_MS)); a2hsClose(); } }));
    } else {
      kids.push(el('div', { text: T.notifTitle, style: 'font-weight:700;font-size:17px;margin-bottom:8px' }));
      kids.push(el('div', { text: T.notifBody, style: 'margin:4px 0' }));
      kids.push(el('button', { type: 'button', text: T.turnOn, style: BTN_GO + ';margin-top:12px', onclick: function(){ a2hsClose(); openPanel(); } }));
      kids.push(el('button', { type: 'button', text: T.notNow, style: A2HS_LINK, onclick: function(){ a2hsStore(LS_A2HS_NOTIF_SNOOZE, String(Date.now() + A2HS_SNOOZE_MS)); a2hsClose(); } }));
    }
    return el('div', { role: 'region', 'aria-label': kind === 'install' ? T.title : T.notifTitle, style: A2HS_BOX }, kids);
  }
  function a2hsMount(){
    try {
      if (a2hsEl || !A2HS_CARD_ON) return;
      if (a2hsShouldShow()) { a2hsEl = a2hsBuild('install'); document.body.appendChild(a2hsEl); return; }
      if (!a2hsPortalOk() || !standalone() || !supported()) return;
      currentSub().then(function(sub){ try { if (!a2hsEl && a2hsNotifShouldShow(sub)) { a2hsEl = a2hsBuild('notif'); document.body.appendChild(a2hsEl); } } catch (e) { console.error('a2hs card failed', e); } });   // silent-ok: logged to the console; a card error must never break the bell
    } catch (e) { console.error('a2hs card failed', e); }   // silent-ok: logged to the console; a card error must never break the bell
  }

  function showFab(){
    if (fab) return;
    // A page can set window.RC_PUSH_MOUNT = '<element id>' to have the bell sit inside its header instead of floating in the corner.
    var mount = window.RC_PUSH_MOUNT ? document.getElementById(window.RC_PUSH_MOUNT) : null;
    fab = el('button', { text: '🔔', 'aria-label': 'Notification settings', title: 'Notification settings', style: mount ? 'width:44px;height:44px;min-width:44px;min-height:44px;border-radius:8px;border:1px solid #c9cfdd;background:#fff;font-size:20px;line-height:1;cursor:pointer;padding:0' : 'position:fixed;left:12px;bottom:12px;width:48px;height:48px;min-width:48px;min-height:48px;border-radius:24px;border:1px solid #253562;background:#fff;font-size:22px;line-height:1;cursor:pointer;z-index:2147482999;box-shadow:0 2px 8px rgba(0,0,0,.2);padding:0', onclick: function(){ if (state.open) { state.open = false; panel.style.display = 'none'; } else openPanel(); } });
    (mount || document.body).appendChild(fab);
  }
  // The bell appears only once the person is signed in (the page sets its session token after PIN / access-code login) and the page has a worker address.
  var tries = 0;
  var t = setInterval(function(){
    tries++;
    if (base() && token()) { clearInterval(t); try { if (localStorage.getItem(LS_HIDE) !== '1') showFab(); } catch (e) { showFab(); } a2hsMount(); }
    else if (tries > 7200) clearInterval(t);
  }, 1000);
  window.RidgePush = { open: openPanel, platform: detectPlatform, a2hs: { shouldShow: a2hsShouldShow, notifShouldShow: a2hsNotifShouldShow, mount: a2hsMount, close: a2hsClose } };
})();
