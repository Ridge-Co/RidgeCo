/* hub-checklist-plan.js: checklists on work order templates, with a schedule per item (queue #467, Dec 29 2026).
 * The Worker (checklistPlan) decides what is due from past work orders. This file only shows it:
 *  - New Work Order: the due items are filled in once a property and trade are picked; every one can be removed, and every item left off can be added.
 *  - Edit Work Order: "Add from template" adds due items to the end of the list. Nothing is saved until Save Changes.
 *  - Template editor: one row per item with its schedule.
 * Uses the page's own api, toast, esc, safeArray, checklistRefresh, parseChecklistPaste. */
(function () {
  'use strict';
  var EVERY = [['', 'Every time'], ['once', 'Once, then never again'], ['monthly', 'Monthly'], ['quarterly', 'Quarterly'], ['semiannual', 'Twice a year'], ['annual', 'Yearly']];
  var BOX = { 'new': 'wo-checklist', edit: 'ewo-checklist' }, PANEL = { 'new': 'wo-cl-plan', edit: 'ewo-cl-plan' };
  function $(id) { return document.getElementById(id); }
  function val(id) { return ($(id) || {}).value || ''; }
  function key(t) { return String(t || '').toLowerCase().replace(/\s+/g, ' ').replace(/[.;:,\s]+$/, '').trim(); }
  function linesOf(m) { return val(BOX[m]).split('\n').map(function (l) { return l.trim(); }).filter(Boolean); }
  function setLines(m, lines) { var ta = $(BOX[m]); if (!ta) return false; ta.value = lines.join('\n'); checklistRefresh(BOX[m]); return true; }
  // Auto items go under what he typed. If he is typing in the box, his cursor and the new line he just started stay where they are.
  function putNew(keep, items) {
    var ta = $(BOX['new']), on = ta && document.activeElement === ta, at = on ? ta.selectionStart : 0, lines = keep.concat(items);
    var above = on ? ta.value.slice(0, at) : '', onBlank = on && /(^|\n)[ \t]*$/.test(above) && /^[ \t]*(\n|$)/.test(ta.value.slice(at));
    if (onBlank) {
      var n = above.split('\n').filter(function (l) { return l.trim() && keep.indexOf(l.trim()) >= 0; }).length;
      lines.splice(n, 0, ''); at = lines.slice(0, n).join('\n').length + (n ? 1 : 0);
    }
    else if (on) {   // the cursor keeps its place in the line he is typing, whatever was tidied above it
      var typed = above.split('\n'), col = typed.pop().replace(/^\s+/, '').length;
      var k = typed.filter(function (l) { return l.trim() && keep.indexOf(l.trim()) >= 0; }).length;
      at = lines.slice(0, k).join('\n').length + (k ? 1 : 0) + Math.min(col, (lines[k] || '').length);
    }
    setLines('new', lines);
    if (on) ta.setSelectionRange(Math.min(at, ta.value.length), Math.min(at, ta.value.length));
  }
  // Items this file filled in (not the ones he added with + Add). Anything he deleted by hand is remembered first.
  function noteRemoved(s) { var have = {}; linesOf('new').forEach(function (l) { have[key(l)] = 1; }); s.auto.forEach(function (it) { if (!have[key(it.t)]) s.removed[key(it.t)] = 1; }); }
  function fresh() { return { picked: [], known: {}, auto: [], removed: {}, left: [], home: '', sig: null, seq: 0, loading: false, error: '', needUnit: false, names: [], shown: false }; }
  var S = { 'new': fresh(), edit: fresh() };
  function everyName(v) { var e = EVERY.filter(function (x) { return x[0] === (v || ''); })[0]; return e ? e[1] : 'Every time'; }
  function nice(d) { var p = String(d || '').split('-'); return p.length === 3 ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0] : ''; }
  function why(it) {
    var on = it.wo ? ' on ' + it.wo : '';
    if (it.why === 'removed') return 'You removed it from this job';
    if (it.why === 'open') return 'Already on open job ' + (it.wo || '');
    if (it.why === 'once') return 'One-time item, done ' + nice(it.last) + on;
    if (it.why === 'na') return 'Marked "not applicable" ' + nice(it.last) + on;
    if (it.why === 'cap') return 'Due, saved for the next visit (3 per repair job)';
    return everyName(it.every) + ', done ' + nice(it.last) + on + '. Due again ' + nice(it.next);
  }

  // ── asking the Worker ──
  function form(m) {
    var p = m === 'new' ? 'wo-' : 'ewo-';
    return { property: val(p + 'property'), unit: val(p + 'unit'), trade: val(p + 'trade'), type: val(p + 'type'), wo: m === 'edit' ? val('ewo-id') : '' };
  }
  function sigOf(m) { var f = form(m); return [f.property, f.unit, f.trade, f.type, S[m].picked.join(',')].join('|'); }
  function ask(f, picked, defaults) {
    var path = '/wo-checklist-plan?property_id=' + encodeURIComponent(f.property) + '&unit_id=' + encodeURIComponent(f.unit) + '&trade=' + encodeURIComponent(f.trade) +
      '&type=' + encodeURIComponent(f.type) + '&wo_id=' + encodeURIComponent(f.wo) + '&templates=' + encodeURIComponent(picked.join(',')) + (defaults ? '&defaults=1' : '');
    return api('GET', path).then(function (r) { if (!r || r.error || !Array.isArray(r.add)) { delete _getCache[path]; throw new Error((r && r.error) || 'No answer from the Hub'); } return r; });   // a failed answer is never cached, so Retry really asks again
  }
  function learn(s, items) { (items || []).forEach(function (it) { s.known[key(it.t)] = { rid: it.rid, every: it.every || '' }; }); }

  // ── New Work Order: keeps the list in step with the property, unit and trade ──
  function refresh(force) {
    var s = S['new'], sig = sigOf('new'), f = form('new');
    if (!force && sig === s.sig) return s.wait || Promise.resolve();
    s.sig = sig;
    if (!s.picked.length && (!f.property || !f.trade)) { s.seq++; s.loading = false; s.error = ''; take([], [], false, []); return Promise.resolve(); }
    var seq = ++s.seq; s.loading = true; s.error = ''; render('new');
    s.wait = ask(f, s.picked, true).then(function (r) {
      if (seq !== s.seq) return;
      s.loading = false; take(r.add, r.left, r.need_unit, r.templates, r.unreadable);
    }).catch(function (e) {
      if (seq !== s.seq) return;
      var f2 = form('new'), home = f2.property + '|' + f2.unit;
      if (home === s.home) noteRemoved(s); else s.auto.forEach(function (it) { it.hand = false; });
      var mine = {}; s.auto.forEach(function (it) { if (!it.hand) mine[it.t] = 1; });   // the last unit's items must not ride along on a failed check
      var keep = linesOf('new').filter(function (l) { return !mine[l]; });
      if (keep.length !== linesOf('new').length) putNew(keep, []);
      s.auto = s.auto.filter(function (it) { return it.hand; }); s.left = [];
      s.loading = false; s.error = (e && e.message) || 'Could not check the checklist'; render('new');
    });
    return s.wait;
  }
  function take(add, left, needUnit, tpls, bad) {
    var s = S['new'], f = form('new'), home = f.property + '|' + f.unit, now = linesOf('new');
    if (home !== s.home) { s.removed = {}; s.home = home; s.auto.forEach(function (it) { it.hand = false; }); }   // another unit has its own history: what he added for the last one is looked at afresh
    else noteRemoved(s);
    var mine = {}; s.auto.forEach(function (it) { if (!it.hand) mine[it.t] = 1; });
    var hand = s.auto.filter(function (it) { return it.hand && now.indexOf(it.t) >= 0; });
    var keep = now.filter(function (l) { return !mine[l]; }), kept = {};
    keep.forEach(function (l) { kept[key(l)] = 1; });
    learn(s, add); learn(s, left);
    var off = [];
    s.auto = (add || []).filter(function (it) {
      var k = key(it.t);
      if (s.removed[k]) { off.push(Object.assign({}, it, { why: 'removed' })); return false; }
      return !kept[k];
    });
    var filled = s.auto.map(function (it) { return it.t; }); s.auto = hand.concat(s.auto);
    s.left = off.concat((left || []).filter(function (it) { return !kept[key(it.t)]; }));
    s.needUnit = !!needUnit; s.names = (tpls || []).map(function (t) { return t.name; }); s.bad = (bad || []).map(function (t) { return t.name; });
    if (keep.concat(filled).join('\n') !== now.join('\n')) putNew(keep, filled);
    render('new');
  }
  // Create was tapped: true = go on. Otherwise the check runs first, and Create continues by itself when it added nothing.
  function ready(goOn) {
    var s = S['new'];
    if (!s.loading && s.sig === sigOf('new')) return true;
    var before = linesOf('new').join('\n');
    toast('Checking which checklist items are due…', 'info');
    refresh().then(function () {
      var form1 = $('modal-new-wo');
      if (s !== S['new'] || (form1 && !form1.classList.contains('open'))) return;   // he cancelled while it was checking
      if (s.error) { toast('Could not check the checklist: ' + s.error + '. Tap Create again to go on without it.', 'error', 9000); return; }
      if (linesOf('new').join('\n') !== before) { toast('Checklist items were just filled in. Look them over, then tap Create again.', 'info', 9000); var b = $('wo-checklist-block'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'center' }); return; }
      goOn();
    });
    return false;
  }

  // ── one item on or off ──
  function addOne(m, i) {
    var s = S[m], it = s.left[i]; if (!it) return;
    s.left.splice(i, 1); delete s.removed[key(it.t)]; learn(s, [it]);
    var now = linesOf(m), dup = now.some(function (l) { return key(l) === key(it.t); });
    if (!dup) { now.push(it.t); setLines(m, now); s.auto.push(Object.assign({}, it, { hand: true })); }
    render(m);
  }
  function removeOne(m, i) {
    var s = S[m], it = s.auto[i]; if (!it) return;
    s.auto.splice(i, 1); s.removed[key(it.t)] = 1;
    setLines(m, linesOf(m).filter(function (l) { return l !== it.t; }));
    s.left.unshift(Object.assign({}, it, { why: 'removed' })); render(m);
  }
  function row(m, it, i, on) {
    return '<div style="display:flex;gap:8px;align-items:center;padding:4px 0;border-bottom:1px solid var(--border)"><div style="flex:1;min-width:0;font-size:13px;line-height:1.35;overflow-wrap:anywhere">' + esc(it.t) +
      '<div style="font-size:12px;color:var(--muted)">' + esc(on ? everyName(it.every) + (it.last ? ', last done ' + nice(it.last) : '') : why(it)) + '</div></div>' +
      '<button type="button" class="btn small secondary" style="min-height:44px;flex:none" onclick="ClPlan.' + (on ? 'removeOne' : 'addOne') + '(\'' + m + '\',' + i + ')">' + (on ? 'Remove' : '+ Add') + '</button></div>';
  }
  function render(m) {
    var s = S[m], el = $(PANEL[m]); if (!el) return;
    var h = '';
    if (s.loading) h = '<div style="font-size:13px;color:var(--muted)">Checking which items are due…</div>';
    else if (s.error) h = '<div style="font-size:13px;color:var(--danger)">Could not check which items are due: ' + esc(s.error) + '. No template items were added. <button type="button" class="btn small secondary" style="min-height:44px" onclick="ClPlan.retry(\'' + m + '\')">Retry</button></div>';
    else {
      var have = {}; linesOf(m).forEach(function (l) { have[l] = 1; });
      s.auto = s.auto.filter(function (it) { if (have[it.t]) return true; s.removed[key(it.t)] = 1; if (!s.left.some(function (x) { return key(x.t) === key(it.t); })) s.left.unshift(Object.assign({}, it, { why: 'removed' })); return false; });
      if (s.bad && s.bad.length) h += '<div style="font-size:13px;color:var(--danger)">The checklist on "' + esc(s.bad.join('", "')) + '" can\'t be read. Open that template and save it again.</div>';
      if (s.needUnit) h += '<div style="font-size:13px;color:var(--text)">Pick a unit to get its default checklist.</div>';
      if (s.auto.length) h += '<div style="font-size:13px;font-weight:600;margin-top:4px">' + s.auto.length + (s.auto.length === 1 ? ' item' : ' items') + ' added' + (s.names.length ? ' from ' + esc(s.names.join(', ')) : '') + '</div>' + s.auto.map(function (it, i) { return row(m, it, i, true); }).join('');
      if (s.left.length) h += '<details' + (s.auto.length ? '' : ' open') + ' style="margin-top:6px"><summary style="cursor:pointer;font-size:13px;font-weight:600;min-height:44px;display:flex;align-items:center">▸ ' + s.left.length + ' left off this job (tap to see why or add)</summary>' + s.left.map(function (it, i) { return row(m, it, i, false); }).join('') + '</details>';
    }
    el.innerHTML = h; el.style.display = h ? '' : 'none';
  }

  // ── Edit Work Order: adds only, to the end of the list ──
  function addToEdit(picked, defaults, name) {
    var s = S.edit, f = form('edit'), seq = ++s.seq;
    if (!$(BOX.edit)) { toast("Couldn't apply the template, reopen the work order", 'error'); return Promise.resolve(); }
    s.last = [picked, defaults, name]; s.loading = true; s.error = ''; render('edit');
    return ask(f, picked, defaults).then(function (r) {
      if (seq !== s.seq || f.wo !== val('ewo-id')) return;
      s.loading = false; learn(s, r.add); learn(s, r.left);
      var now = linesOf('edit'), have = {}; now.forEach(function (l) { have[key(l)] = 1; });
      var add = r.add.filter(function (it) { return !have[key(it.t)]; }), dup = r.add.length - add.length;
      if (add.length) setLines('edit', now.concat(add.map(function (it) { return it.t; })));
      s.auto = s.auto.concat(add); add.forEach(function (it) { have[key(it.t)] = 1; });
      s.left = s.left.filter(function (it) { return it.why === 'removed' && !have[key(it.t)]; });
      var had = {}; s.left.forEach(function (it) { had[key(it.t)] = 1; });
      s.left = s.left.concat(r.left.filter(function (it) { return !have[key(it.t)] && !had[key(it.t)]; }));
      s.needUnit = !!r.need_unit; s.bad = (r.unreadable || []).map(function (t) { return t.name; }); s.names = [];
      render('edit');
      toast(add.length ? 'Added ' + add.length + (add.length === 1 ? ' item' : ' items') + ' from ' + name + (dup ? ' (' + dup + ' already on the list)' : '') + '. Tap Save Changes to keep them.'
        : r.need_unit ? 'Pick a unit first to get its default items' : dup ? 'Those items are already on the list' : 'Nothing from ' + name + ' is due here right now', add.length ? 'success' : 'info');
    }).catch(function (e) {
      if (seq !== s.seq) return;
      s.loading = false; s.error = (e && e.message) || 'Could not check the checklist'; render('edit');
    });
  }
  // Puts the item's own id and schedule on the lines being saved, so the next job knows it is the same item.
  function tag(m, json) {
    if (!json) return json;
    var a; try { a = JSON.parse(json); } catch (e) { return json; }   // silent-ok: the Worker refuses and reports a list it cannot read
    a.forEach(function (l) { var k = S[m].known[key(l.t)]; if (k && !l.rid) { l.rid = k.rid; l.every = k.every; } });
    return JSON.stringify(a);
  }

  // ── template editor ──
  var T = { rows: [] };
  function tplRender() {
    var el = $('tmpl-cl-rows'); if (!el) return;
    el.innerHTML = T.rows.map(function (r, i) {
      return '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:6px 0;border-bottom:1px solid var(--border)">' +
        '<input type="text" aria-label="Checklist item ' + (i + 1) + '" maxlength="500" value="' + esc(r.t) + '" oninput="ClPlan.tplSet(' + i + ',\'t\',this.value)" style="flex:1 1 220px;min-width:0;min-height:44px">' +
        '<select aria-label="How often" onchange="ClPlan.tplSet(' + i + ',\'every\',this.value)" style="flex:0 1 180px;min-height:44px">' + EVERY.map(function (e) { return '<option value="' + e[0] + '"' + (e[0] === (r.every || '') ? ' selected' : '') + '>' + e[1] + '</option>'; }).join('') + '</select>' +
        '<button type="button" class="btn small secondary" aria-label="Remove item" style="min-height:44px;min-width:44px" onclick="ClPlan.tplDel(' + i + ')">✕</button></div>';
    }).join('') || '<div style="font-size:13px;color:var(--muted);padding:8px 0">No checklist items yet.</div>';
    var c = $('tmpl-cl-count'); if (c) c.textContent = T.rows.length ? T.rows.length + (T.rows.length === 1 ? ' item' : ' items') : '';
  }
  function tplAdd(lines) {
    var have = {}, n = 0; T.rows.forEach(function (r) { have[key(r.t)] = 1; });
    lines.forEach(function (t) { if (have[key(t)]) return; have[key(t)] = 1; T.rows.push({ t: t, every: val('tmpl-cl-every') }); n++; });
    tplRender(); return n;
  }
  function tplQuick() { var i = $('tmpl-cl-quick'); if (!i) return; var l = parseChecklistPaste(i.value); i.value = ''; if (l.length) tplAdd(l); i.focus(); }
  function tplLoad(t) {
    t = t || {};
    var a = []; T.bad = false;
    if (t.Checklist) { try { a = JSON.parse(t.Checklist); if (!Array.isArray(a)) throw new Error('not a list'); } catch (e) { a = []; T.bad = true; toast('This template\'s saved checklist could not be read. Add the items again and save.', 'error', 9000); } }
    T.rows = a.filter(function (r) { return r && r.t; }).map(function (r) { return { t: r.t, rid: r.rid, every: r.every || '' }; });
    if ($('tmpl-cl-quick')) $('tmpl-cl-quick').value = '';
    if ($('tmpl-cl-every')) $('tmpl-cl-every').value = '';
    if ($('tmpl-default-on')) $('tmpl-default-on').value = t.Default_On || '';
    var on = String(t.Default_Owners || '').split(','), box = $('tmpl-default-owners');
    if (box) box.innerHTML = safeArray(state.owners).filter(function (o) { return o.Active !== 'FALSE' || on.indexOf(String(o.ID)) >= 0; }).map(function (o) { return { id: String(o.ID), n: ownerLabel(o) }; })
      .sort(function (a, b) { return a.n.toLowerCase().localeCompare(b.n.toLowerCase()); })
      .map(function (o) { return '<label style="display:flex;gap:8px;align-items:center;min-height:44px;text-transform:none;letter-spacing:0;color:var(--text);cursor:pointer"><input type="checkbox" value="' + esc(o.id) + '"' + (on.indexOf(o.id) >= 0 ? ' checked' : '') + ' style="width:20px;height:20px;flex:none">' + esc(o.n) + '</label>'; }).join('');
    tplDefaultChanged(); tplRender();
  }
  function tplDefaultChanged() { var w = $('tmpl-default-owners-wrap'); if (w) w.style.display = val('tmpl-default-on') ? '' : 'none'; }
  function tplFromDesc() {
    var d = $('tmpl-desc'), l = parseChecklistPaste(d ? d.value : '');
    if (!l.length) { toast('The description is empty', 'info'); return; }
    var n = tplAdd(l); d.value = '';
    toast(n + (n === 1 ? ' item' : ' items') + ' moved to the checklist. Remove any headings, set how often each is due, then save.', 'success', 9000);
  }
  function tplFields() {
    if (val('tmpl-cl-quick').trim()) tplQuick();   // typed but never tapped Add
    var rows = T.rows.filter(function (r) { return String(r.t || '').trim(); });
    if (rows.length > 100) return { error: 'Max 100 checklist items (this has ' + rows.length + ')' };
    var ids = val('tmpl-default-on') ? Array.prototype.map.call(document.querySelectorAll('#tmpl-default-owners input:checked'), function (c) { return c.value; }) : [];
    if (val('tmpl-default-on') && !rows.length) return { error: 'Add at least one checklist item, or set it to "Only when I pick it"' };
    if (val('tmpl-default-on') === 'trade' && !val('tmpl-trade')) return { error: 'Pick a trade, so the Hub knows which jobs get this list' };
    return { fields: { Checklist: rows.length ? JSON.stringify(rows) : '', Default_On: val('tmpl-default-on'), Default_Owners: ids.join(',') } };
  }
  function count(t) { try { var a = JSON.parse(t.Checklist || '[]'); return Array.isArray(a) ? a.length : 0; } catch (e) { return 0; } }   // silent-ok: the editor and the due check both say when a list cannot be read

  // Typing in the list keeps the rows under it honest (a line deleted by hand moves to "left off").
  document.addEventListener('change', function (e) { var id = e.target && e.target.id; if (id === BOX['new']) render('new'); else if (id === BOX.edit) render('edit'); });

  window.ClPlan = {
    resetNew: function () { var q = S['new'].seq + 1; S['new'] = fresh(); S['new'].seq = q; render('new'); },
    resetEdit: function () { var q = S.edit.seq + 1; S.edit = fresh(); S.edit.seq = q; render('edit'); },
    refresh: refresh, ready: ready, addOne: addOne, removeOne: removeOne, addToEdit: addToEdit, tag: tag, count: count,
    pickNew: function (id) { var p = S['new'].picked; if (p.indexOf(String(id)) < 0) p.push(String(id)); return refresh(true); },
    retry: function (m) { if (m === 'new') refresh(true); else if (S.edit.last) addToEdit.apply(null, S.edit.last); },
    tplLoad: tplLoad, tplFields: tplFields, tplFromDesc: tplFromDesc, tplQuick: tplQuick, tplDefaultChanged: tplDefaultChanged,
    tplSet: function (i, k, v) { if (T.rows[i]) T.rows[i][k] = v; }, tplDel: function (i) { T.rows.splice(i, 1); tplRender(); },
    tplPaste: function (e) { var t = ''; try { t = (e.clipboardData || window.clipboardData).getData('text') || ''; } catch (x) {} if (!/[\r\n]/.test(t.trim())) return; e.preventDefault(); var l = parseChecklistPaste(e.target.value).concat(parseChecklistPaste(t)); e.target.value = ''; tplAdd(l); }   // silent-ok: no clipboard access falls back to a normal paste
  };
})();
