// rc-listen.js: the shared "Listen" part (Dec 25 2026). Reads ONE item aloud with the phone's own voice and keeps a big-button player at the
// bottom of the screen, made for a phone in a car mount. No server, no cost, nothing leaves the phone.
//
// A page uses it like this (see proposals.html for the first real use):
//   <script src="rc-listen.js"></script>
//   RCListen.config({ above: ['#bulkbar.on'], onChange: fn });          // optional: fixed bars the player must sit on top of
//   RCListen.play({ id, title, parts: ['One idea.', 'Another idea.'],   // parts: plain text, read in order
//     actions: [{ label: 'Approve', kind: 'go', confirm: '', run: async () => ({ say: 'Approved.', actions: [...] }) }],
//     onNext: () => true or false (false = nothing after this one), onLeave: (finished) => {} });
// An action's run() must THROW when the save failed: the player then says so out loud and on screen, and leaves the buttons as they were.
//
// Why it is built this way (Android Chrome): pause() does not work there, and long text can stop half way with no event. So the text is cut into
// short pieces, Pause stops and remembers the piece, and a watchdog notices a voice that never started or stopped by itself.
(function (root) {
  'use strict';
  var MAX = 200, RATES = [1, 1.25, 1.5, 1.75, 0.85], START_MS = 6000, ARM_MS = 6000;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // ── words: turn written text into something that sounds right ──
  function clean(t) {
    return String(t === null || t === undefined ? '' : t)
      .replace(/\bhttps?:\/\/\S+/gi, 'link')
      .replace(/\b20\d\d-(\d\d)-(\d\d)(T[\d:.]+Z?)?/g, function (m, mo, d) { return MONTHS[+mo - 1] ? MONTHS[+mo - 1] + ' ' + (+d) : m; })
      .replace(/^\s*#{1,6}\s+/gm, '').replace(/^\s*[-*•]\s+/gm, '')
      .replace(/\*\*|__|`/g, '')
      .replace(/\bWO-(\d+)/g, 'work order $1')
      .replace(/\b(PR|PRs|item|number)\s*#(\d+)/gi, '$1 $2').replace(/#(\d+)/g, 'number $1')
      .replace(/\be\.g\.,?/gi, 'for example').replace(/\bi\.e\.,?/gi, 'that is').replace(/\betc\./gi, 'et cetera')
      .replace(/\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b/g, '')          // commit ids
      .replace(/\s*(->|→|=>)\s*/g, ' to ').replace(/\s&\s/g, ' and ').replace(/~(?=\d)/g, 'about ')
      .replace(/([A-Za-z0-9])_(?=[A-Za-z0-9])/g, '$1 ')
      .replace(/[\u2600-\u27BF\uFE0F]|[\uD83C-\uD83E][\uDC00-\uDFFF]/g, '')
      .replace(/[ \t]+/g, ' ').trim();
  }
  // Short pieces, cut at the end of a sentence (never inside "worker.js" or "1.25"), then at a comma or a space.
  function chunks(parts) {
    var out = [];
    (Array.isArray(parts) ? parts : [parts]).forEach(function (p) {
      clean(p).split(/\n+|(?<=[.!?])\s+/).forEach(function (s) {
        s = s.trim();
        while (s.length > MAX) {
          var cut = Math.max(s.lastIndexOf(', ', MAX), s.lastIndexOf('; ', MAX), s.lastIndexOf(': ', MAX));
          if (cut < MAX / 3) cut = s.lastIndexOf(' ', MAX);
          if (cut < 1) cut = MAX - 1;
          out.push(s.slice(0, cut + 1).trim()); s = s.slice(cut + 1).trim();
        }
        if (/[A-Za-z0-9\u00C0-\u024F]/.test(s)) out.push(s);
      });
    });
    return out;
  }

  // ── state ──
  // mode: idle | playing | paused | done | saving
  var S = { open: false, mode: 'idle', o: null, list: [], i: 0, finished: false, actions: [], armed: -1, msg: '', bad: false };
  var CFG = { above: [], onChange: null }, gen = 0, timer = null, armTimer = null, utter = null, retried = false, lock = null, lockTimer = null, pad = null, el = null, rate = 1;
  var synth = root.speechSynthesis || null;
  function report(where, e) {
    try { if (typeof root.hubReportFailure === 'function') root.hubReportFailure('listen:' + where, String((e && e.message) || e)); else console.error('listen:' + where, e); }
    catch (e2) { console.error('listen: could not report', where, e, e2); }   // silent-ok: the reporter itself failed, the console is all that is left
  }
  try { rate = RATES.indexOf(+root.localStorage.getItem('rc_listen_rate')) >= 0 ? +root.localStorage.getItem('rc_listen_rate') : 1; } catch (e) { report('speed-read', e); }
  function note(msg, bad) { S.msg = msg || ''; S.bad = !!bad; draw(); }
  function fail(where, words) { stopVoice(); S.mode = 'paused'; report(where, words); note(words, true); }

  // ── voice ──
  function stopVoice() { gen++; clearTimeout(timer); utter = null; if (synth) synth.cancel(); }
  // Says one piece. Everything late from an older piece is ignored through `gen`.
  function voice(text, done, broke) {
    var my = ++gen, u = new root.SpeechSynthesisUtterance(text), started = false;
    utter = u; u.lang = 'en-US'; u.rate = rate;
    clearTimeout(timer);
    timer = setTimeout(function () { if (my === gen && !started) broke('no-start'); }, START_MS);
    u.onstart = function () {
      if (my !== gen) return;
      started = true; clearTimeout(timer);
      timer = setTimeout(function () { if (my === gen) broke('stalled'); }, 6000 + text.length * 200 / rate);
    };
    u.onend = function () { if (my !== gen) return; clearTimeout(timer); done(); };
    u.onerror = function (ev) { if (my !== gen) return; clearTimeout(timer); broke((ev && ev.error) || 'unknown'); };
    var go = function () { if (my === gen) synth.speak(u); };
    if (synth.speaking || synth.pending) { synth.cancel(); setTimeout(go, 80); } else go();   // Android drops a speak() that follows cancel() at once
  }
  function speakPiece() {
    if (S.i >= S.list.length) { S.mode = 'done'; S.finished = true; note('Finished.'); return; }
    S.mode = 'playing'; S.msg = ''; S.bad = false; draw();
    voice(S.list[S.i], function () { retried = false; S.i++; speakPiece(); }, function (why) {
      if (root.document.hidden) { stopVoice(); S.mode = 'playing'; S.waiting = true; return; }                    // carries on when the page is back (see visibilitychange)
      if (why === 'interrupted' || why === 'canceled') { stopVoice(); S.mode = 'paused'; note('Paused. Something else used the speaker. Tap Play to carry on.'); return; }
      if (!retried) { retried = true; stopVoice(); speakPiece(); return; }
      retried = false;
      fail('voice', why === 'no-start' ? 'The phone’s voice did not start. Check the volume, then tap Play.' : 'The phone’s voice stopped (' + why + '). Tap Play to carry on from here.');
    });
  }
  // A short spoken answer after a button. The words are always on screen too, so a silent phone still shows them.
  function say(words, bad) {
    stopVoice(); if (S.mode !== 'done') S.mode = 'paused';
    note(words, bad);
    if (synth) voice(clean(words), function () {}, function (why) { if (why !== 'interrupted' && why !== 'canceled') report('say', why); });
  }

  // ── keep the screen on while the player is reading, and 5 minutes after, so the buttons are still there ──
  function wake(on) {
    clearTimeout(lockTimer);
    if (!on) { if (lock) { var l = lock; lock = null; l.release().catch(function (e) { report('screen-release', e); }); } return; }
    if (root.document.hidden) return;
    if (!root.navigator.wakeLock) { hint(); return; }
    if (S.mode !== 'playing') lockTimer = setTimeout(function () { wake(false); }, 300000);
    if (lock && !lock.released) return;
    root.navigator.wakeLock.request('screen').then(function (l) { if (S.open) lock = l; else return l.release(); }).catch(hint);
  }
  // Battery saver refuses this. It is said on the player (not filed as a failure): the reading still works until the screen goes off.
  function hint() { if (S.hint) return; S.hint = ' Your screen may lock while this reads.'; draw(); }
  root.document.addEventListener('visibilitychange', function () {
    if (root.document.hidden || !S.open) return;
    wake(true);
    if (S.mode === 'playing' && (S.waiting || !(synth.speaking || synth.pending))) { S.waiting = false; stopVoice(); speakPiece(); }
  });
  root.addEventListener('pagehide', function () { if (S.open) stopVoice(); });

  // ── the player ──
  var CSS = '#rc-listen{position:fixed;left:0;right:0;bottom:0;z-index:45;background:var(--surface,#fff);color:var(--text,#1b1f24);border-top:2px solid var(--text,#1b1f24);box-shadow:0 1px 2px rgba(16,23,32,.08),0 1px 8px rgba(16,23,32,.04);padding:12px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}'
    + '#rc-listen[hidden]{display:none}#rc-listen .in{max-width:960px;margin:0 auto}'
    + '#rc-listen .top{display:flex;gap:8px;align-items:flex-start}'
    + '#rc-listen .ttl{flex:1 1 auto;min-width:0;font-size:15px;font-weight:700;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}'
    + '#rc-listen .st{font-size:15px;line-height:1.4;color:#4a5561;margin:4px 0 8px;overflow-wrap:anywhere}#rc-listen .st.bad{color:#a11a21;font-weight:600}'
    + '#rc-listen .r{display:flex;gap:8px;margin-top:8px}'
    + '#rc-listen button{font:inherit;font-size:15px;font-weight:600;color:inherit;background:var(--surface,#fff);border:1px solid #8b96a3;border-radius:8px;padding:0 12px;min-height:44px;min-width:44px;cursor:pointer}'
    + '#rc-listen .r button{flex:1 1 0;min-width:0;min-height:64px !important;font-size:17px;font-weight:700;padding:4px 8px}'      // 64px, over the 52px standard: thumbed at arm's length in a car mount
    + '#rc-listen button.main{background:#1b1f24;border-color:#1b1f24;color:#fff}#rc-listen button.go{background:#0f6b36;border-color:#0f6b36;color:#fff}'
    + '#rc-listen button.armed{background:#7a4700;border-color:#7a4700;color:#fff}#rc-listen button:disabled{opacity:.5;cursor:default}'
    + '#rc-listen button:focus-visible{outline:3px solid #1a3fb0;outline-offset:2px}';
  function build() {
    if (el) return;
    var d = root.document, st = d.createElement('style'); st.textContent = CSS; d.head.appendChild(st);
    el = d.createElement('section'); el.id = 'rc-listen'; el.hidden = true; el.setAttribute('aria-label', 'Listen player');
    el.innerHTML = '<div class="in"><div class="top"><div class="ttl"></div><button type="button" data-l="rate"></button><button type="button" data-l="close">Close</button></div>'
      + '<div class="st" role="status"></div><div class="r acts"></div>'
      + '<div class="r"><button type="button" data-l="replay">Replay</button><button type="button" class="main" data-l="toggle"></button><button type="button" data-l="next">Next</button></div></div>';
    d.body.appendChild(el);
    el.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b || b.disabled) return;
      ev.stopPropagation();
      var k = b.getAttribute('data-l');
      if (k === 'close') close(); else if (k === 'replay') { disarm(); S.i = 0; retried = false; stopVoice(); speakPiece(); }
      else if (k === 'toggle') toggle(); else if (k === 'next') next(); else if (k === 'rate') speed(); else if (k === 'act') act(+b.getAttribute('data-n'));
    });
    root.addEventListener('resize', place);
  }
  function place() {
    if (!el || !S.open) return;
    var up = 0; CFG.above.forEach(function (q) { var b = root.document.querySelector(q); if (b) up += b.offsetHeight; });
    el.style.bottom = up + 'px';
    root.document.body.style.paddingBottom = (el.offsetHeight + up + 24) + 'px';
  }
  function draw() {
    if (!el) return;
    el.hidden = !S.open;
    if (S.open) {
      var busy = S.mode === 'saving', q = function (k) { return el.querySelector('[data-l="' + k + '"]'); };
      el.querySelector('.ttl').textContent = S.o.title || '';
      var st = el.querySelector('.st'); st.className = 'st' + (S.bad ? ' bad' : '');
      var line = S.msg || (busy ? 'Saving…' : S.mode === 'playing' ? 'Reading, part ' + (S.i + 1) + ' of ' + S.list.length : 'Paused at part ' + (S.i + 1) + ' of ' + S.list.length) + (S.hint && !S.bad ? '.' + S.hint : '');
      if (st.textContent !== line) st.textContent = line;
      q('toggle').textContent = S.mode === 'playing' ? 'Pause' : 'Play';
      q('rate').textContent = rate + 'x'; q('rate').setAttribute('aria-label', 'Reading speed ' + rate + ' times. Tap to change');
      ['toggle', 'replay', 'next', 'close'].forEach(function (k) { q(k).disabled = busy; });
      var a = el.querySelector('.acts'), html = S.actions.map(function (x, n) { return '<button type="button" data-l="act" data-n="' + n + '"' + (busy ? ' disabled' : '') + ' class="' + (S.armed === n ? 'armed' : (x.kind === 'go' ? 'go' : '')) + '"></button>'; }).join('');
      a.innerHTML = html; a.style.display = S.actions.length ? '' : 'none';
      Array.prototype.forEach.call(a.children, function (b, n) { b.textContent = S.armed === n ? S.actions[n].confirm : S.actions[n].label; });
      wake(true); place();
    }
    if (CFG.onChange) CFG.onChange();
  }

  // ── buttons ──
  function disarm() { clearTimeout(armTimer); S.armed = -1; }
  function toggle() {
    disarm();
    if (S.mode === 'playing') { stopVoice(); S.mode = 'paused'; S.waiting = false; note(''); return; }
    if (S.i >= S.list.length) S.i = 0;
    retried = false; stopVoice(); speakPiece();
  }
  function speed() {
    rate = RATES[(RATES.indexOf(rate) + 1) % RATES.length];
    try { root.localStorage.setItem('rc_listen_rate', String(rate)); } catch (e) { report('speed-save', e); }
    if (S.mode === 'playing') { stopVoice(); speakPiece(); } else draw();
  }
  function next() {
    disarm(); stopVoice();
    var was = S.o, more = false;
    try { more = !!(was.onNext && was.onNext()); } catch (e) { report('next', e); say('Could not open the next one. ' + String((e && e.message) || e), true); return; }
    if (!more) say('That was the last one on this screen.');
  }
  function act(n) {
    var a = S.actions[n]; if (!a || S.mode === 'saving') return;
    if (a.confirm && S.armed !== n) { disarm(); S.armed = n; armTimer = setTimeout(function () { S.armed = -1; draw(); }, ARM_MS); say(a.confirm + '.'); return; }
    disarm(); stopVoice();
    var o = S.o, before = S.finished ? 'done' : 'paused'; S.mode = 'saving'; S.msg = ''; S.bad = false; draw();
    Promise.resolve().then(a.run).then(function (r) {
      if (S.o !== o) return;
      S.mode = before; if (r && r.actions) S.actions = r.actions; say((r && r.say) || 'Saved.');
    }, function (e) {
      report('action', e); if (S.o !== o) return;
      S.mode = before; say('That did not save. ' + String((e && e.message) || e), true);
    });
  }

  function leave() { var o = S.o; if (o && o.onLeave) { try { o.onLeave(S.finished); } catch (e) { report('leave', e); } } }
  function play(o) {
    build();
    if (S.open) leave();
    disarm(); stopVoice();
    if (!S.open) pad = root.document.body.style.paddingBottom;
    S.o = o; S.list = chunks(o.parts); S.i = 0; S.finished = false; S.actions = o.actions || []; S.open = true; S.waiting = false; retried = false;
    if (!synth || !root.SpeechSynthesisUtterance) { S.mode = 'paused'; report('unsupported', 'no speechSynthesis'); note('This browser cannot read aloud. Open the page in Chrome.', true); return; }
    if (!S.list.length) { S.mode = 'done'; report('empty', 'nothing to read for ' + o.id); say('There is nothing written on this item yet.', true); return; }
    speakPiece();
  }
  function close() {
    if (!S.open) return;
    leave(); disarm(); stopVoice(); S.open = false; S.mode = 'idle'; S.o = null; S.actions = []; S.msg = '';
    root.document.body.style.paddingBottom = pad || ''; wake(false); draw();
  }

  root.RCListen = {
    config: function (c) { Object.keys(c || {}).forEach(function (k) { CFG[k] = c[k]; }); },
    play: play, close: close, place: place, say: say,
    isOpen: function () { return S.open; }, current: function () { return S.open ? S.o.id : ''; },
    _clean: clean, _chunks: chunks
  };
})(window);
