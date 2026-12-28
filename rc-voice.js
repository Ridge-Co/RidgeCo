/* rc-voice.js — voice to text for every text box, shared by the Hub, the portals and Scope Creator (Dec 28 2026).
 *
 * Replaces the block that was copied into index, vendor, tenant and owner (Aug 18 2026). What was wrong (Brett, Dec 28: "every time I would stop and
 * say something like period ... the text would be deleted and then it would start again"): the browser hands back a LIST of phrases and says which one
 * changed (resultIndex). A pause or the word "period" closes a phrase, and the old code then wrote only the newest phrase over everything said before it.
 * Now the whole list is read every time, so a pause never removes words.
 *
 * Also here:
 *  - Android Chrome repeats itself inside one session ("replace", "replace the", "replace the valve" as three finished phrases). Those are folded into one.
 *  - Spoken punctuation: comma, period, question mark, exclamation point, new paragraph (Spanish: coma, punto, signo de interrogación, nuevo párrafo).
 *    "period" only counts at the end of a phrase and "new line" only when it is the whole phrase, so "ran a new line" and "a waiting period" stay words.
 *  - Typing while the mic is on is kept. A box the page empties (a form that was sent) stays empty. The mic stops when its box closes.
 *  - Listens in Spanish when the page is in Spanish (window.LANG or TLANG === 'es').
 *  - When the mic cannot run it says so under the box; it never just stops.
 *
 * Load with <script src="rc-voice.js" defer></script>. data-auto="off" loads only RCVoice.start, without adding a mic button to every text box.
 */
(function () {
  'use strict';

  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/g, ' ').trim(); }

  // results = the browser's list. fold = Android's growing repeats are one phrase. Returns the finished phrases in order plus the one still being heard.
  function phrases(results, from, fold) {
    var done = [], live = '';
    for (var i = from || 0; i < results.length; i++) {
      var r = results[i], txt = String((r && r[0] && r[0].transcript) || '').trim();
      if (!txt) continue;
      var prev = done.length ? norm(done[done.length - 1]) : '', now = norm(txt);
      var grows = fold && prev && now && (now === prev || now.indexOf(prev + ' ') === 0);
      if (r.isFinal) { if (grows) done[done.length - 1] = txt; else done.push(txt); }
      else if (grows) { done.pop(); live = txt; }
      else live = fold ? txt : (live ? live + ' ' + txt : txt);
    }
    return { done: done, live: live };
  }

  var EN_NOT_PERIOD = /(?:^|\s)(?:a|an|the|this|that|each|every|per|day|week|month|year|hour|minute|waiting|trial|grace|time|rental|lease|billing|pay|notice|warranty|cure|curing|drying|long|short|same)\s+period$/i;
  var ES_NOT_PUNTO = /(?:^|\s)(?:el|un|este|ese|aquel|cada|al|del|mismo|algún|ningún|qué|en)\s+punto$/i;
  function punctuate(txt, lang) {
    var s = String(txt || '').trim(), es = /^es/i.test(lang || '');
    if (es) {
      if (/^(?:nueva línea|nueva linea|punto y aparte)[.]?$/i.test(s)) return /^punto/i.test(s) ? '.\n' : '\n';
      if (/^(?:nuevo párrafo|nuevo parrafo)[.]?$/i.test(s)) return '\n\n';
      s = s.replace(/\s*\b(?:cierre de interrogación|signo de interrogación|signo de interrogacion)(?=\s|$|[.,])/gi, '?').replace(/\s*\b(?:signo de exclamación|signo de exclamacion)(?=\s|$|[.,])/gi, '!').replace(/\s+coma(?=\s|$)/gi, ',').replace(/^coma(?=\s|$)/i, ',');
      if (/^punto$/i.test(s)) return '.';
      if (/\spunto$/i.test(s) && !ES_NOT_PUNTO.test(s)) s = s.replace(/\s+punto$/i, '.');
      return s;
    }
    if (/^(?:new|next) line[.]?$/i.test(s)) return '\n';
    if (/^new paragraph[.]?$/i.test(s)) return '\n\n';
    s = s.replace(/\s*\bquestion mark\b[.]?/gi, '?').replace(/\s*\bexclamation (?:point|mark)\b[.]?/gi, '!').replace(/\s*\bcomma\b/gi, ',').replace(/,{2,}/g, ',');
    if (/^(?:period|full stop)$/i.test(s)) return '.';
    if (/\s(?:period|full stop)$/i.test(s) && !EN_NOT_PERIOD.test(s)) s = s.replace(/\s+(?:period|full stop)$/i, '.');
    return s;
  }

  // One space between phrases, none before punctuation, none after a line break, a capital at the start of a sentence.
  function join(base, add) {
    if (!add) return base;
    if (/^[.,?!]/.test(add)) {
      var b = base.replace(/[ \t]+$/, '');
      if (/[.,?!]$/.test(b)) { if (add.charAt(0) === b.charAt(b.length - 1) || add.charAt(0) === '.') add = add.slice(1); }   // "." heard twice stays one
      return b + add;
    }
    if (/^\n/.test(add)) return base.replace(/[ \t]+$/, '') + add;
    if (!base.trim() || /[.?!]["')]?\s*$/.test(base) || /\n\s*$/.test(base)) add = add.charAt(0).toUpperCase() + add.slice(1);
    return base + (base && !/\s$/.test(base) ? ' ' : '') + add;
  }
  function compose(base, results, from, opts) {
    var p = phrases(results, from, opts && opts.fold), out = base;
    p.done.forEach(function (x) { out = join(out, punctuate(x, opts && opts.lang)); });
    if (p.live) out = join(out, punctuate(p.live, opts && opts.lang));
    return out;
  }

  function pageLang() { return (typeof window !== 'undefined' && (window.LANG === 'es' || window.TLANG === 'es')) ? 'es-US' : 'en-US'; }
  function isAndroid() { return typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent || ''); }
  function SRClass() { return typeof window === 'undefined' ? null : (window.SpeechRecognition || window.webkitSpeechRecognition); }
  function tr(s) { try { return typeof window.t === 'function' ? window.t(s) : s; } catch (e) { return s; } }   // silent-ok: no translation just means English
  var MSG = {
    blocked: 'The microphone is blocked. Allow it for this site in your browser, or use the microphone key on your keyboard.',
    nomic: 'No microphone was found. Use the microphone key on your keyboard.',
    network: 'Voice typing lost its connection and stopped. Your words are still here. Tap the microphone to go on.'
  };
  var current = null;   // one mic at a time: the browser allows only one

  // Starts listening into a text box. o = { onState(listening), onError(message), lang }. Returns { stop }.
  function start(ta, o) {
    o = o || {};
    var SR = SRClass();
    if (!SR) return null;
    if (current) current.stop();
    var rec = new SR(), lang = o.lang || pageLang(), fold = isAndroid();
    var base = ta.value, wrote = ta.value, from = 0, stopping = false, over = false, startedAt = 0, heard = false, emptyRuns = 0, mine = false, restarting = false;
    rec.lang = lang; rec.interimResults = true; rec.continuous = true;

    function onType() { if (mine || over) return; base = wrote = ta.value; restarting = true; try { rec.abort(); } catch (e) { restarting = false; } }   // silent-ok: the mic had already ended; onend picks up the new text
    function gone() { return ta.isConnected === false || (ta.getClientRects && !ta.getClientRects().length); }
    function finish(msg) {
      if (over) return;
      over = true; ta.removeEventListener('input', onType);
      if (current === api) current = null;
      if (o.onState) o.onState(false);
      if (msg && o.onError) o.onError(tr(msg));
    }
    rec.onresult = function (e) {
      if (over || restarting) return;
      if (gone()) { stopping = true; rec.stop(); return; }
      if (ta.value !== wrote) { base = wrote = ta.value; from = e.resultIndex || 0; }   // the page changed the box (sent, cleared, filled): never write the old words back
      heard = true;
      var next = compose(base, e.results, from, { lang: lang, fold: fold });
      if (next === ta.value) return;
      mine = true;
      try { ta.value = wrote = next; ta.dispatchEvent(new Event('input', { bubbles: true })); wrote = ta.value; } finally { mine = false; }
    };
    rec.onerror = function (e) {
      var k = e && e.error;
      if (k === 'not-allowed' || k === 'service-not-allowed') { stopping = true; finish(MSG.blocked); }
      else if (k === 'audio-capture') { stopping = true; finish(MSG.nomic); }
      // no-speech and aborted are ordinary pauses; anything else is counted in onend and reported if it keeps happening
      else if (k && k !== 'no-speech' && k !== 'aborted') emptyRuns += 2;
    };
    // The browser ends a session after a few quiet seconds. That is a pause, not the end: listen again, and keep every word so far.
    rec.onend = function () {
      if (over) return;
      base = wrote = ta.value; from = 0;
      if (stopping || gone()) { finish(); return; }
      if (!restarting && !heard && Date.now() - startedAt < 1000) emptyRuns++; else if (heard) emptyRuns = 0;
      restarting = false;
      if (emptyRuns >= 5) { finish(MSG.network); return; }
      try { go(); } catch (e) { finish(MSG.network); }
    };
    function go() { heard = false; startedAt = Date.now(); rec.start(); }
    var api = { stop: function () { if (over) return; stopping = true; try { rec.stop(); } catch (e) { finish(); } } };   // silent-ok: the mic had already ended
    ta.addEventListener('input', onType);
    try { go(); } catch (e) { finish(MSG.network); return null; }
    current = api;
    if (o.onState) o.onState(true);
    return api;
  }

  var RCVoice = { start: start, compose: compose, phrases: phrases, punctuate: punctuate, join: join, MSG: MSG, supported: function () { return !!SRClass(); } };
  if (typeof module !== 'undefined' && module.exports) module.exports = RCVoice;
  if (typeof window === 'undefined') return;
  if (window.RCVoice) return;
  window.RCVoice = RCVoice;

  // ── a mic button on every text box, now and any added later ──
  var me = document.currentScript;
  if (!SRClass() || (me && me.getAttribute('data-auto') === 'off')) return;
  var seen = new WeakSet();
  function attach(ta) {
    if (!ta || ta.tagName !== 'TEXTAREA' || seen.has(ta) || ta.disabled || ta.readOnly || !ta.parentNode) return;
    if (ta.parentNode.classList && ta.parentNode.classList.contains('rc-voice-wrap')) return;
    seen.add(ta);
    var wrap = document.createElement('span');
    wrap.className = 'rc-voice-wrap';
    wrap.style.cssText = 'position:relative;display:block;width:100%';
    ta.parentNode.insertBefore(wrap, ta);
    wrap.appendChild(ta);
    if ((parseInt(getComputedStyle(ta).paddingRight, 10) || 0) < 32) ta.style.paddingRight = '32px';
    var btn = document.createElement('button'), note = null, run = null;
    btn.type = 'button'; btn.title = 'Voice to text'; btn.textContent = '🎤';
    btn.setAttribute('aria-label', 'Voice to text'); btn.setAttribute('aria-pressed', 'false');
    btn.style.cssText = 'position:absolute;right:6px;bottom:6px;z-index:5;width:24px;height:24px;border-radius:50%;border:1px solid var(--border);background:var(--surface);color:var(--muted);font-size:12px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 1px 3px rgba(0,0,0,.15)';
    function show(on) {
      if (!on) run = null;
      btn.textContent = on ? '⏺' : '🎤'; btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.style.background = on ? 'var(--danger)' : 'var(--surface)'; btn.style.color = on ? '#fff' : 'var(--muted)';
    }
    function say(msg) {
      if (note) { note.remove(); note = null; }
      if (!msg) return;
      note = document.createElement('div'); note.setAttribute('role', 'alert');
      note.style.cssText = 'color:var(--danger);font-size:13px;line-height:1.4;margin-top:4px;text-transform:none;letter-spacing:0';
      note.textContent = msg; wrap.parentNode.insertBefore(note, wrap.nextSibling);
    }
    btn.onclick = function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      if (run) { run.stop(); return; }
      say('');
      run = start(ta, { onState: show, onError: say });
    };
    wrap.appendChild(btn);
  }
  function scan(root) { Array.prototype.forEach.call((root || document).querySelectorAll('textarea'), attach); }
  function boot() {
    scan();
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType !== 1) return; if (n.tagName === 'TEXTAREA') attach(n); else if (n.querySelectorAll) scan(n); });
      });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
