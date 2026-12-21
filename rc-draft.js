/* rc-draft.js — draft autosave and the "Recovered unsaved entries" bar, shared by the Hub and the portals (Dec 18 2026).
 *
 * Replaces the "Dec 2 2026 draft autosave" block that was copied into nine pages. What changed and why (Brett, Dec 18):
 *  - The bar used to show only a count ("Recovered 3 unsaved entries"), so he could not tell what he was restoring.
 *    It now lists each entry: the field's label and a short value, grouped by the form or window it came from,
 *    with Restore per entry, Restore all and Discard all.
 *  - Restoring fired input/change events, the autosave caught them and saved the same draft again, so the bar came back
 *    on every reload for 30 minutes. Events fired by a restore are now ignored, and restored entries leave storage.
 *  - A draft was never cleared when its form was saved, so saved work was offered back. A window (.modal-overlay, dialog)
 *    clears its entries when it closes after a successful write request (the save); Cancel keeps them. A real <form> clears
 *    on submit, and save handlers call rcDraftClear(container).
 *  - An entry is only filled into a field that is on screen; one inside a closed window waits until that window opens
 *    (the page resets the form as it opens, so filling it earlier would lose the draft).
 *  - Every field with an id counted, filters and sort menus too. Only fields inside a form, a window, or an area marked
 *    data-draft-form="Title" are kept now; anything marked data-no-draft (or itself or a parent) is skipped, and so is
 *    anything whose id or name says filter, sort or search. Entries whose value already matches the field are not offered.
 *  - Unchanged: drafts expire after 30 minutes and never include PIN, password, card or bank fields.
 *
 * Pages load it with <script src="rc-draft.js" defer></script>. It needs no other file. Public API:
 *   window.rcDraftClear(el)  forget the draft entries for the fields inside el (an element or its id); no argument clears the page.
 */
(function () {
  if (window.__rcDraftLoaded) return;
  window.__rcDraftLoaded = true;

  var DKEY = 'rc_draft:' + location.pathname;
  var DMAX = 30 * 60 * 1000;
  var VAL_MAX = 60;
  var CONTAINER = 'form, .modal-overlay, dialog, [role="dialog"], [data-draft-form]';
  var touched = {};       // id -> {v, l, g}; what this page load has typed
  var stored = null;      // the draft found in storage when the page opened (entries not yet restored or discarded)
  var timer = null;
  var restoring = false;  // true while a restore fires events, so the restore is not saved as a new draft

  function readStore() {
    try { return JSON.parse(localStorage.getItem(DKEY) || 'null'); }
    catch (e) { return null; } // silent-ok: an unreadable draft is treated as no draft at all
  }
  function writeStore(f) {
    try {
      if (Object.keys(f).length) localStorage.setItem(DKEY, JSON.stringify({ t: Date.now(), v: 2, f: f }));
      else localStorage.removeItem(DKEY);
    } catch (e) { /* storage blocked or full */ } // silent-ok: storage blocked or full, so the draft is just not kept
  }

  function isSensitive(t) {
    var ty = (t.type || '').toLowerCase();
    if (ty === 'password' || ty === 'file' || ty === 'hidden' || ty === 'search' || ty === 'submit' || ty === 'button' || ty === 'reset') return true;
    return /pin|pass|card|cvc|cvv|ssn|routing|account/i.test(t.id + ' ' + (t.name || ''));
  }
  function container(t) { return t.closest ? t.closest(CONTAINER) : null; }
  function skip(t) {
    if (!t || !t.id || !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return true;
    if (isSensitive(t)) return true;
    if (t.closest('[data-no-draft]')) return true;
    if (/filter|sort|search/i.test(t.id + ' ' + (t.name || ''))) return true;
    return !container(t);
  }

  function clean(s) { return String(s || '').replace(/\s+/g, ' ').replace(/[*:]+\s*$/, '').trim(); }
  // "Max price (optional — vendor sees it ...)" reads as "Max price" in the bar
  function short(s) { return clean(clean(s).replace(/\s*\([^)]*\)\s*$/, '').replace(/\s*\([^)]*$/, '')).slice(0, 50); }
  function labelOf(t) {
    var l = t.id && document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(t.id) : t.id) + '"]');
    if (l && clean(l.textContent)) return short(l.textContent);
    if (t.closest('label') && clean(t.closest('label').textContent)) return short(t.closest('label').textContent);
    var by = t.getAttribute('aria-labelledby');
    if (by && document.getElementById(by)) return clean(document.getElementById(by).textContent);
    if (t.getAttribute('aria-label')) return clean(t.getAttribute('aria-label'));
    // a <label> with no "for" that sits just before the field, or as the first label in the field's wrapper
    var p = t.previousElementSibling;
    while (p && p.tagName !== 'LABEL' && !/^(INPUT|TEXTAREA|SELECT)$/.test(p.tagName)) p = p.previousElementSibling;
    if (p && p.tagName === 'LABEL' && clean(p.textContent)) return short(p.textContent);
    for (var w = t.parentElement, i = 0; w && i < 3; w = w.parentElement, i++) {
      var lab = w.querySelector(':scope > label');
      if (lab && clean(lab.textContent)) return short(lab.textContent);
    }
    if (t.placeholder) return clean(t.placeholder).slice(0, 50);
    if (t.title) return clean(t.title);
    return t.id.replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^\w/, function (c) { return c.toUpperCase(); });
  }
  function groupOf(t) {
    var c = container(t);
    if (!c) return 'This page';
    if (c.getAttribute('data-draft-form')) return c.getAttribute('data-draft-form');
    var h = c.querySelector('.modal-title, .modal-header h2, .modal-header h3, h2, h3, legend');
    var s = h ? clean(h.textContent) : '';
    return s ? s.slice(0, 60) : 'Unsaved form';
  }
  function valueOf(t) { return (t.type === 'checkbox' || t.type === 'radio') ? (t.checked ? '1' : '0') : t.value; }
  function shown(t, v) {
    if (t && (t.type === 'checkbox' || t.type === 'radio')) return v === '1' ? 'Ticked' : 'Unticked';
    if (t && t.tagName === 'SELECT') {
      for (var i = 0; i < t.options.length; i++) if (t.options[i].value === v) { v = t.options[i].text || v; break; }
    }
    v = clean(v);
    return v.length > VAL_MAX ? v.slice(0, VAL_MAX - 1) + '…' : v;
  }

  function note(e) {
    if (restoring) return;
    var t = e && e.target;
    if (skip(t)) return;
    // a field in a window that is already closed (the "change" a blur fires as the window shuts) is not new work,
    var c = container(t);
    if (c && c.classList.contains('modal-overlay') && !wasOpen(c)) return;
    // nor is one that is no longer on screen (a form hidden after it was sent fires "change" on blur)
    if (!t.getClientRects().length) return;
    touched[t.id] = { v: valueOf(t), l: labelOf(t), g: groupOf(t), at: Date.now() };
    clearTimeout(timer); timer = setTimeout(save, 700);
  }
  function save() {
    var f = {};
    // entries from before the reload that are still waiting stay in storage until restored or discarded
    // (before the bar has read them, a quick second reload must not wipe them)
    var base = stored || ((readStore() || {}).f) || {};
    Object.keys(base).forEach(function (k) { f[k] = base[k]; });
    Object.keys(touched).forEach(function (k) {
      var x = touched[k];
      if (x.v && x.v !== '0') f[k] = x; else delete f[k];
    });
    writeStore(f);
  }
  function forget(ids) {
    ids.forEach(function (k) { delete touched[k]; if (stored) delete stored[k]; });
    var cur = readStore(), f = (cur && cur.f) || {};
    ids.forEach(function (k) { delete f[k]; });
    writeStore(f);
    redraw();
  }

  window.rcDraftClear = function (el) {
    if (typeof el === 'string') el = document.getElementById(el);
    if (!el) { touched = {}; stored = null; writeStore({}); redraw(); return; }
    var ids = [];
    el.querySelectorAll('input[id], textarea[id], select[id]').forEach(function (x) { ids.push(x.id); });
    if (el.id) ids.push(el.id);
    forget(ids);
  };

  document.addEventListener('input', note, true);
  document.addEventListener('change', note, true);
  window.addEventListener('pagehide', function () { if (!restoring) save(); });
  // a real <form> that is submitted has been saved
  document.addEventListener('submit', function (e) { if (e.target && e.target.tagName === 'FORM') window.rcDraftClear(e.target); }, true);
  // A window (.modal-overlay or <dialog>) clears its entries when it closes AFTER a save: a successful write request (POST/PUT/PATCH/DELETE answered
  // 2xx) while it was open counts as the save. Closing it with Cancel, Escape or the backdrop keeps the draft (Brett's brief: clear on a successful save).
  function wasOpen(m) { return m.classList.contains('open') || m.style.display === 'flex' || m.style.display === 'block'; }
  function openWindows() {
    var out = [];
    document.querySelectorAll('.modal-overlay').forEach(function (m) { if (wasOpen(m)) out.push(m); });
    document.querySelectorAll('dialog[open]').forEach(function (d) { out.push(d); });
    return out;
  }
  var openState = new WeakMap(), wrote = new WeakMap();
  if (window.fetch && !window.fetch.__rcDraft) {
    var _fetch = window.fetch;
    var wrapped = function (input, init) {
      var method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      var wins = method === 'GET' || method === 'HEAD' ? [] : openWindows();
      return _fetch.apply(this, arguments).then(function (res) {
        if (res && res.ok) wins.forEach(function (w) { wrote.set(w, true); });
        return res;
      });
    };
    wrapped.__rcDraft = true;
    window.fetch = wrapped;
  }
  var revealTimer = null;
  new MutationObserver(function (recs) {
    // a waiting entry is filled as soon as its field shows (a portal shows its form only after the PIN; a tab or panel is switched in)
    if (Object.keys(pending).length && !revealTimer) revealTimer = setTimeout(function () { revealTimer = null; fillPending(null); }, 80);
    recs.forEach(function (r) {
      var m = r.target;
      if (!m.classList || !m.classList.contains('modal-overlay')) return;
      var now = wasOpen(m), before = !!openState.get(m);
      openState.set(m, now);
      if (!before && now) { wrote.set(m, false); setTimeout(function () { fillPending(m); }, 80); }   // after the page's own reset of the form
      if (before && !now && wrote.get(m)) window.rcDraftClear(m);
    });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'], subtree: true });
  document.addEventListener('close', function (e) { var d = e.target; if (d && d.tagName === 'DIALOG' && wrote.get(d)) window.rcDraftClear(d); }, true);

  // ── restore ─────────────────────────────────────────────────────────────
  // A field is filled only while it is on screen. An entry whose window is closed waits (and stays in storage) until that window opens: the page
  // resets a form as it opens it, so filling a hidden field first would be wiped and the draft lost.
  var pending = {}, mo = null;
  function visible(el) { return !!(el && el.getClientRects().length); }
  function apply(id, v) {
    var el = document.getElementById(id);
    if (!visible(el)) return false;
    restoring = true;
    try {
      if (el.type === 'checkbox' || el.type === 'radio') { el.checked = (v === '1'); el.dispatchEvent(new Event('change', { bubbles: true })); }
      else {
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        if (el.tagName === 'SELECT') el.dispatchEvent(new Event('change', { bubbles: true }));
      }
    } finally { restoring = false; }
    return true;
  }
  function fillPending(scope) {
    var got = Object.keys(pending).filter(function (k) {
      var el = document.getElementById(k);
      return el && (!scope || scope.contains(el)) && apply(k, pending[k]);
    });
    got.forEach(function (k) { delete pending[k]; });
    if (got.length) forget(got);
    if (!Object.keys(pending).length && mo) { mo.disconnect(); mo = null; }
  }
  function restore(ids) {
    var done = [];
    ids.forEach(function (k) { if (stored && stored[k]) { if (apply(k, stored[k].v)) done.push(k); else pending[k] = stored[k].v; } });
    forget(done);
    if (Object.keys(pending).length && !mo) {
      // a form that is drawn later (not a window that opens) is filled the moment its field appears
      mo = new MutationObserver(function () { fillPending(null); });
      mo.observe(document.body, { childList: true, subtree: true });
    }
    return Object.keys(pending).length;
  }

  // ── the bar ─────────────────────────────────────────────────────────────
  var bar = null, msgEl = null;
  function offerable() {
    if (!stored) return [];
    return Object.keys(stored).filter(function (k) {
      var x = stored[k];
      if (!x || !x.v || x.v === '0' || pending[k]) return false;
      var el = document.getElementById(k);
      if (el && (el.closest('[data-no-draft]') || isSensitive(el) || /filter|sort|search/i.test(k + ' ' + (el.name || '')))) return false;
      if (el && valueOf(el) === x.v) return false;   // already on screen, nothing to restore
      return true;
    });
  }
  function button(label, kind, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.style.cssText = 'min-height:44px;min-width:44px;padding:0 16px;border-radius:8px;font:600 15px system-ui,-apple-system,sans-serif;cursor:pointer;' +
      (kind === 'primary' ? 'background:#fff;color:#7c2d12;border:2px solid #fff' : 'background:transparent;color:#fff;border:2px solid rgba(255,255,255,.85)');
    b.onclick = fn;
    return b;
  }
  function redraw() {
    if (!bar) return;
    var ids = offerable();
    if (!ids.length) {
      var waiting = Object.keys(pending).length;
      if (waiting && msgEl) {
        var names = {}; Object.keys(pending).forEach(function (k) { var g = stored && stored[k] && stored[k].g; if (g) names[g] = 1; });
        bar.querySelector('[data-rc-list]').innerHTML = '';
        msgEl.textContent = 'Restored. ' + waiting + ' more will fill in when you open ' + (Object.keys(names).join(', ') || 'that form') + '.';
        setTimeout(close, 8000);
      }
      else close();
      return;
    }
    msgEl.textContent = ids.length + ' unsaved ' + (ids.length === 1 ? 'entry' : 'entries') + ' from before the page reloaded';
    var list = bar.querySelector('[data-rc-list]');
    list.innerHTML = '';
    var groups = {};
    ids.forEach(function (k) { var g = stored[k].g || 'Unsaved form'; (groups[g] = groups[g] || []).push(k); });
    Object.keys(groups).forEach(function (g) {
      var h = document.createElement('div');
      h.textContent = g;
      h.style.cssText = 'font:700 13px system-ui,-apple-system,sans-serif;text-transform:none;opacity:.9;margin:10px 0 4px';
      list.appendChild(h);
      groups[g].forEach(function (k) {
        var x = stored[k], el = document.getElementById(k);
        var row = document.createElement('div');
        row.setAttribute('data-rc-entry', k);
        row.style.cssText = 'display:flex;gap:8px;align-items:center;justify-content:space-between;padding:6px 0;border-top:1px solid rgba(255,255,255,.25)';
        var txt = document.createElement('div');
        txt.style.cssText = 'min-width:0;flex:1;font:400 15px system-ui,-apple-system,sans-serif;line-height:1.35;overflow-wrap:anywhere';
        var lb = document.createElement('strong');
        lb.textContent = (x.l || k) + ': ';
        lb.style.fontWeight = '700';
        var vv = document.createElement('span');
        vv.textContent = shown(el, x.v);
        txt.appendChild(lb); txt.appendChild(vv);
        row.appendChild(txt);
        row.appendChild(button('Restore', 'secondary', function () { restore([k]); }));
        list.appendChild(row);
      });
    });
  }
  function close() { if (bar && bar.parentNode) bar.parentNode.removeChild(bar); bar = null; }
  function offer() {
    var d = readStore();
    if (!d || !d.f) return;
    // drafts saved by the old block (Dec 2) were {id: value}; they carry no label, so the label is read from the page now
    stored = {};
    Object.keys(d.f).forEach(function (k) {
      var x = d.f[k];
      if (typeof x === 'string') {
        var el = document.getElementById(k);
        if (!el || skip(el)) return;          // old drafts kept filters and loose fields; those are dropped
        x = { v: x, l: labelOf(el), g: groupOf(el), at: d.t };
      }
      // each entry expires 30 minutes after it was typed (a reload does not extend it)
      if (x && x.v && x.v !== '0' && Date.now() - (x.at || d.t || 0) <= DMAX) stored[k] = x;
    });
    writeStore(stored);
    if (!offerable().length) return;
    bar = document.createElement('div');
    bar.id = 'rc-draft-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Recovered unsaved entries');
    bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:99998;background:#7c2d12;color:#fff;padding:10px 14px 12px;' +
      'font:600 15px system-ui,-apple-system,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.3);max-height:60vh;overflow:auto;box-sizing:border-box';
    var inner = document.createElement('div');
    inner.style.cssText = 'max-width:720px;margin:0 auto';
    var top = document.createElement('div');
    top.style.cssText = 'display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap';
    msgEl = document.createElement('div');
    msgEl.style.cssText = 'flex:1 1 200px';
    var acts = document.createElement('div');
    acts.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
    acts.appendChild(button('Restore all', 'primary', function () { restore(offerable()); }));
    acts.appendChild(button('Discard all', 'secondary', function () { forget(Object.keys(stored || {})); pending = {}; close(); }));
    top.appendChild(msgEl); top.appendChild(acts);
    var list = document.createElement('div');
    list.setAttribute('data-rc-list', '');
    inner.appendChild(top); inner.appendChild(list);
    bar.appendChild(inner);
    document.body.appendChild(bar);
    redraw();
  }
  function start() { setTimeout(offer, 1500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.__rcDraft = { offer: offer, save: save, key: DKEY }; // for tests
})();
