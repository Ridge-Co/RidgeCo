// Plate photos -> equipment registry (Dec 21 2026). Hub only (admin). Two places:
//   1. Work order detail: "Appliance plates" card with the "Read plates from this job" button and the result list (plateSlotLoad).
//   2. Replacement Outlook page: "Plates to review" (held readings, replacement yes/no, missing plates, wrong-slot fixes, undo) (plateReviewLoad).
// Uses the Hub's own api(), esc() and toast(). The tint tokens carry their DESIGN.md value as a fallback: index.html does not load rc-ui.css.
// Every load has a loading, an empty and an error state; nothing on a result is hidden.
(function () {
  'use strict';
  var BTN = 'min-height:44px;font-size:15px;padding:0 16px';
  var REASON = {
    which_unit: 'Which unit? This property has more than one. Pick it under Plates to review.',
    kinds_disagree: 'The two readers named different appliances.',
    unreadable: 'The plate could not be read. Retake the photo closer and straight on.',
    no_model_serial: 'No model or serial number could be read. Retake it closer.',
    no_filter_size: 'No filter size could be read.',
    no_hvac_row: 'No furnace, heat pump or A/C is on file for this unit yet, so the filter size has nowhere to go.',
    several_hvac_rows: 'This unit has more than one HVAC system on file; pick which one the filter belongs to.',
    filter_size_differs: 'A different filter size is already on file. Nothing was changed.'
  };
  function reasonText(r, x) {
    if (r === 'kinds_disagree' && x) return 'The quick check said ' + (x.pre_kind_label || x.pre_kind || '?') + ', the full reader said ' + (x.kind_label || x.kind || '?') + '.';
    return REASON[r] || r || '';
  }
  function thumb(fileId, name) {
    var id = encodeURIComponent(fileId || '');
    return '<a href="https://drive.google.com/file/d/' + id + '/view" target="_blank" rel="noopener" style="display:inline-block;width:72px;height:72px;flex:none;border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--surface2)">' +
      '<img src="https://drive.google.com/thumbnail?id=' + id + '&sz=w200" alt="' + esc(name || 'job photo') + '" loading="lazy" style="width:72px;height:72px;object-fit:cover;display:block"></a>';
  }
  function what(x) {
    if (x.kind === 'hvac_filter') return 'HVAC filter' + (x.filter ? ' \u00b7 ' + esc(x.filter) : '');
    return esc(x.kind_label || 'Equipment') + ((x.brand || x.model) ? ' \u00b7 ' + esc((x.brand + ' ' + x.model).trim()) : '') + (x.serial ? ' \u00b7 serial \u2026' + esc(String(x.serial).slice(-4)) : '');
  }
  function row(x, extra) {
    return '<div style="display:flex;gap:12px;align-items:flex-start;padding:8px 0;border-top:1px solid var(--border)">' + thumb(x.file_id, x.name) +
      '<div style="min-width:0;font-size:15px;line-height:1.45">' + extra + '</div></div>';
  }
  function group(title, items, render, open, tint) {
    if (!items.length) return '';
    return '<details' + (open ? ' open' : '') + ' style="margin-top:8px"><summary style="min-height:44px;display:flex;align-items:center;cursor:pointer;font-size:15px;font-weight:600">' +
      '<span style="background:' + (tint || 'var(--surface2)') + ';border:1px solid var(--border);border-radius:8px;padding:4px 8px">' + esc(title) + ' (' + items.length + ')</span></summary>' + items.map(render).join('') + '</details>';
  }
  function resultHtml(woId, res, spend) {
    var g = (res && res.groups) || {}, q = res && res.queue;
    var none = !res || !res.total;
    var h = '';
    if (q && q.status === 'queued' && q.last_error) h += '<div role="status" style="background:var(--warn-bg, #fdf2e2);border:1px solid var(--warn);color:var(--warn-text, #8a4b00);border-radius:8px;padding:8px 12px;margin-top:8px;font-size:13px">' + esc(q.last_error) + '</div>';
    if (q && q.status === 'failed') h += '<div role="alert" style="background:var(--danger-bg, #fdecea);border:1px solid var(--danger);color:var(--danger);border-radius:8px;padding:8px 12px;margin-top:8px;font-size:13px">Some photos could not be read after 3 tries: ' + esc(q.last_error || '') + '</div>';
    if (none) return h + '<div style="color:var(--muted);font-size:13px;margin-top:8px">' + (q ? 'Queued to be read. Press the button to read now.' : 'Not read yet. Jobs finished from Dec 21, 2026 on are read by themselves within about 15 minutes of Complete; press the button for an older job.') + '</div>';
    h += group('Saved to the registry', g.saved || [], function (x) { return row(x, what(x) + (x.reason ? '<div style="color:var(--muted);font-size:13px">' + esc(x.reason) + '</div>' : '')); }, true, 'var(--success-bg, #eaf6ee)');
    h += group('Saved under the right appliance', g.corrected || [], function (x) { return row(x, what(x) + '<div style="color:var(--warn-text, #8a4b00);font-size:13px">This photo was for the ' + esc(x.corrected_from_label || x.corrected_from) + ', but the plate is a ' + esc(x.kind_label) + '. Filed as ' + esc(x.kind_label) + '.</div>'); }, true, 'var(--warn-bg, #fdf2e2)');
    h += group('Already on file', g.already || [], function (x) { return row(x, what(x) + '<div style="color:var(--muted);font-size:13px">' + esc(x.reason || 'Already in the registry; marked as seen.') + '</div>'); }, false);
    h += group('Held for your review', g.held || [], function (x) { return row(x, what(x) + '<div style="color:var(--warn-text, #8a4b00);font-size:13px">' + esc(reasonText(x.reason, x)) + '</div>'); }, true, 'var(--warn-bg, #fdf2e2)');
    var miss = (res.missing || []);
    if (miss.length) h += '<div style="margin-top:8px;font-size:15px"><div style="font-weight:600">Still missing</div>' + miss.map(function (m) { return '<div>' + esc(m.label) + ': no photo found.</div>'; }).join('') + '</div>';
    h += group('Waiting', g.pending || [], function (x) { return row(x, (x.kind ? what(x) + '<br>' : '') + '<span style="color:var(--muted);font-size:13px">' + esc(x.outcome === 'read' ? 'Read; filed once the other photos are done.' : (x.reason || x.outcome)) + '</span>'); }, true);
    h += group('Could not be read', g.failed || [], function (x) { return row(x, '<span style="color:var(--danger);font-size:13px">' + esc(x.reason || 'failed') + '</span>'); }, true, 'var(--danger-bg, #fdecea)');
    h += group('Not a plate', g.not_plate || [], function (x) {
      return row(x, '<span style="color:var(--muted);font-size:13px">' + esc(x.outcome === 'not_image' ? 'Not a photo.' : 'The quick check saw no readable label.') + '</span>' +
        (x.outcome === 'not_image' ? '' : '<div><button type="button" class="btn small secondary" style="' + BTN + ';margin-top:4px" data-plate-force="' + esc(x.file_id) + '">Read this one</button></div>'));
    }, false);
    if (spend) h += '<div style="color:var(--muted);font-size:13px;margin-top:8px">Paid reads today: ' + spend.used + ' of ' + spend.cap + '.</div>';
    return h;
  }
  function slotRender(woId, data, busy) {
    var slot = document.getElementById('plate-slot');
    if (!slot || slot.getAttribute('data-wo') !== String(woId)) return;
    var res = data && data.result;
    slot.innerHTML = '<section aria-label="Appliance plates" style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:12px">' +
      '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div style="font-size:17px;font-weight:600">Appliance plates</div>' +
      '<button type="button" class="btn" style="' + BTN + '" id="plate-read-btn"' + (busy ? ' disabled' : '') + '>' + (busy ? esc(busy) : 'Read plates from this job') + '</button></div>' +
      (data && data.message ? '<div role="status" style="margin-top:8px;font-size:13px;color:var(--warn-text, #8a4b00);background:var(--warn-bg, #fdf2e2);border-radius:8px;padding:8px 12px">' + esc(data.message) + '</div>' : '') +
      ((data && data.errors && data.errors.length) ? '<div role="alert" style="margin-top:8px;font-size:13px;color:var(--danger)">' + data.errors.map(esc).join('<br>') + '</div>' : '') +
      resultHtml(woId, res, data && data.spend) + '</section>';
    var b = document.getElementById('plate-read-btn');
    if (b) b.onclick = function () { plateRun(woId, []); };
    Array.prototype.forEach.call(slot.querySelectorAll('[data-plate-force]'), function (el) {
      el.onclick = function () { el.disabled = true; el.textContent = 'Reading\u2026'; plateRun(woId, [el.getAttribute('data-plate-force')]); };
    });
  }
  function slotError(woId, msg) {
    var slot = document.getElementById('plate-slot');
    if (!slot || slot.getAttribute('data-wo') !== String(woId)) return;
    slot.innerHTML = '<div role="alert" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:var(--danger-bg, #fdecea);border:1px solid var(--danger);border-radius:8px;padding:8px 12px;margin-bottom:12px;font-size:13px;color:var(--danger)">' +
      '<span>Could not load the appliance plates (' + esc(String(msg || 'no answer').slice(0, 140)) + ').</span><button type="button" class="btn small secondary" style="' + BTN + '" id="plate-retry">Retry</button></div>';
    var r = document.getElementById('plate-retry'); if (r) r.onclick = function () { plateSlotLoad(woId, true); };
  }
  function plateSlotLoad(woId, isRetry) {
    var slot = document.getElementById('plate-slot');
    if (!slot) return;
    slot.setAttribute('data-wo', String(woId));
    slot.innerHTML = '<div style="color:var(--muted);font-size:13px;margin-bottom:12px">Loading appliance plates\u2026</div>';
    api('GET', '/plates/wo?wo_id=' + encodeURIComponent(woId) + (isRetry ? '&retry=' + Date.now() : '')).then(function (res) {
      if (!res || res.ok !== true) { slotError(woId, res && (res.message || res.error)); return; }
      slotRender(woId, res);
    }).catch(function (e) { slotError(woId, e && e.message); });
  }
  var running = {};
  function plateRun(woId, fileIds) {
    if (running[woId]) return;
    running[woId] = true;
    var last = null, rounds = 0;
    function step() {
      rounds++;
      slotRender(woId, last || { result: null }, 'Reading plates\u2026' + (rounds > 1 ? ' (part ' + rounds + ')' : ''));
      return api('POST', '/plates/read', { wo_id: woId, file_ids: rounds === 1 ? fileIds : [] }, 120000).then(function (res) {
        if (!res || res.ok !== true) throw new Error((res && (res.message || res.error)) || 'no answer');
        last = res;
        if (res.more && rounds < 12) return step();
        return res;
      });
    }
    step().then(function (res) {
      running[woId] = false;
      slotRender(woId, res);
      var g = (res.result && res.result.groups) || {};
      toast('Plates: ' + (g.saved || []).length + ' saved, ' + (g.corrected || []).length + ' fixed, ' + (g.held || []).length + ' to review', (res.errors && res.errors.length) ? 'error' : 'success');
    }).catch(function (e) {
      running[woId] = false;
      if (last) { last.errors = (last.errors || []).concat(['Not finished: ' + ((e && e.message) || 'network error')]); slotRender(woId, last); }
      else slotError(woId, (e && e.message) || 'network error');
      toast('Reading plates stopped: ' + ((e && e.message) || 'network error'), 'error');
    });
  }

  // ── Plates to review (Replacement Outlook page) ──
  var _review = null;
  function kindOptions(sel) {
    return (_review.kinds || []).map(function (k) { return '<option value="' + esc(k.kind) + '"' + (k.kind === sel ? ' selected' : '') + '>' + esc(k.label) + '</option>'; }).join('');
  }
  function field(id, label, val, hint) {
    return '<div style="margin-top:8px"><label for="' + id + '" style="display:block;font-size:13px;font-weight:600">' + esc(label) + '</label>' +
      '<input id="' + id + '" value="' + esc(val || '') + '" style="width:100%;min-height:44px;font-size:16px;padding:0 12px;border:1px solid var(--border);border-radius:8px;box-sizing:border-box">' + (hint ? '<div style="font-size:13px;color:var(--muted)">' + esc(hint) + '</div>' : '') + '</div>';
  }
  function heldCard(x) {
    var p = 'pr-' + x.read_id;
    var units = x.units || [];
    return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px" data-read="' + esc(x.read_id) + '">' +
      '<div style="display:flex;gap:12px;align-items:flex-start">' + thumb(x.file_id, x.name) + '<div style="min-width:0"><div style="font-size:17px;font-weight:600">' + esc(x.place) + '</div>' +
      '<div style="font-size:13px;color:var(--muted)">From ' + esc(x.ref) + '</div><div style="font-size:13px;color:var(--warn-text, #8a4b00)">' + esc(reasonText(x.reason, x).replace(' Pick it under Plates to review.', ' Pick the unit below.')) + (x.corrected_from_label ? ' The photo was for the ' + esc(x.corrected_from_label) + '.' : '') + '</div></div></div>' +
      '<div style="margin-top:8px"><label for="' + p + '-kind" style="display:block;font-size:13px;font-weight:600">What the plate belongs to</label><select id="' + p + '-kind" style="width:100%;min-height:44px;font-size:16px;border:1px solid var(--border);border-radius:8px">' + kindOptions(x.kind) + '</select></div>' +
      (units.length > 1 || x.reason === 'which_unit' ? '<div style="margin-top:8px"><label for="' + p + '-unit" style="display:block;font-size:13px;font-weight:600">Unit</label><select id="' + p + '-unit" style="width:100%;min-height:44px;font-size:16px;border:1px solid var(--border);border-radius:8px"><option value="">Pick the unit</option>' + units.map(function (u) { return '<option value="' + esc(u.id) + '"' + (u.id === x.unit_id ? ' selected' : '') + '>' + esc(u.label) + '</option>'; }).join('') + '</select></div>' : '') +
      field(p + '-brand', 'Brand', x.brand) + field(p + '-model', 'Model', x.model) + field(p + '-serial', 'Serial', x.serial) + field(p + '-year', 'Year (optional)', x.year) + field(p + '-filter', 'Filter size (only for an HVAC filter)', x.filter, 'Like 16x25x1') +
      '<div role="alert" id="' + p + '-err" style="font-size:13px;color:var(--danger);margin-top:4px"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn" style="' + BTN + '" data-act="save">Save to registry</button><button type="button" class="btn small secondary" style="' + BTN + '" data-act="dismiss">Not a plate / skip</button></div></div>';
  }
  function replCard(x) {
    var old = (x.old || []).map(function (o) { return o.missing ? 'asset ' + esc(o.id) + ' (not found)' : esc((o.brand + ' ' + o.model).trim() || 'asset ' + o.id) + (o.serial_last4 ? ' (serial \u2026' + esc(o.serial_last4) + ')' : '') + (o.active ? '' : ' (already inactive)'); }).join(', ');
    return '<div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px" data-read="' + esc(x.read_id) + '"><div style="display:flex;gap:12px">' + thumb(x.file_id, x.name) +
      '<div style="min-width:0;font-size:15px"><div style="font-size:17px;font-weight:600">Possible replacement at ' + esc(x.place) + '</div>Old: ' + old + '<br>New: ' + what(x) + '<div style="font-size:13px;color:var(--muted)">Mark the old one replaced?</div></div></div>' +
      '<div role="alert" id="pr-' + esc(x.read_id) + '-err" style="font-size:13px;color:var(--danger)"></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn" style="' + BTN + '" data-act="repl-yes">Yes, old one replaced</button><button type="button" class="btn small secondary" style="' + BTN + '" data-act="repl-no">No, both are real</button></div></div>';
  }
  function reviewRender() {
    var el = document.getElementById('plate-review');
    if (!el || !_review) return;
    var r = _review, grid = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;margin-top:8px';
    var h = '<h2 style="font-size:20px;margin:16px 0 4px">Plates to review</h2>';
    if (!r.held.length && !r.replacements.length && !r.missing.length) h += '<div style="color:var(--muted);font-size:15px">Nothing to review. Plates from finished jobs are filed by themselves; anything unsure shows up here.</div>';
    if (r.held.length) h += '<div style="font-size:15px;font-weight:600;margin-top:8px">Held readings (' + r.held.length + ')</div><div style="' + grid + '">' + r.held.map(heldCard).join('') + '</div>';
    if (r.replacements.length) h += '<div style="font-size:15px;font-weight:600;margin-top:16px">Possible replacements (' + r.replacements.length + ')</div><div style="' + grid + '">' + r.replacements.map(replCard).join('') + '</div>';
    if (r.missing.length) h += '<div style="font-size:15px;font-weight:600;margin-top:16px">Plates still missing (' + r.missing.length + ')</div>' + r.missing.map(function (m) {
      return '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:8px 0;border-top:1px solid var(--border);font-size:15px" data-miss="' + esc(m.id) + '"><span>' + esc(m.label) + ' \u00b7 ' + esc(m.place) + ' <span style="color:var(--muted);font-size:13px">(' + esc(m.ref) + (m.note ? ', ' + esc(m.note) : '') + ')</span></span><button type="button" class="btn small secondary" style="' + BTN + '" data-act="miss-dismiss">Dismiss</button></div>';
    }).join('');
    h += '<details style="margin-top:16px"><summary style="min-height:44px;display:flex;align-items:center;cursor:pointer;font-size:15px;font-weight:600">Filed under another appliance, last 30 days (' + r.corrections.length + ')</summary>' +
      (r.corrections.length ? r.corrections.map(function (x) { return row(x, esc(x.place) + '<br>' + what(x) + '<div style="font-size:13px;color:var(--warn-text, #8a4b00)">Photo was for the ' + esc(x.corrected_from_label) + ' (' + esc(x.ref) + ')</div>'); }).join('') : '<div style="color:var(--muted);font-size:13px">None.</div>') + '</details>';
    h += '<details style="margin-top:8px"><summary style="min-height:44px;display:flex;align-items:center;cursor:pointer;font-size:15px;font-weight:600">Saved from plate photos (' + r.auto_saved.length + ', newest first)</summary>' +
      (r.auto_saved.length ? r.auto_saved.map(function (a) {
        return '<div style="padding:8px 0;border-top:1px solid var(--border);font-size:15px" data-asset="' + esc(a.asset_id) + '"><div>' + esc(a.kind_label) + ' \u00b7 ' + esc((a.brand + ' ' + a.model).trim()) + (a.serial_last4 ? ' \u00b7 serial \u2026' + esc(a.serial_last4) : '') + ' \u00b7 ' + esc(a.place) + ' <span style="color:var(--muted);font-size:13px">(' + esc(a.ref) + (a.corrected_from ? ', photo was for ' + esc(a.corrected_from) : '') + ')</span></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end;margin-top:4px"><div style="flex:1;min-width:200px"><label for="undo-' + esc(a.asset_id) + '" style="display:block;font-size:13px;font-weight:600">Why remove it (if wrong)</label><input id="undo-' + esc(a.asset_id) + '" placeholder="wrong appliance" style="width:100%;min-height:44px;font-size:16px;padding:0 12px;border:1px solid var(--border);border-radius:8px;box-sizing:border-box"></div>' +
          '<button type="button" class="btn small secondary" style="' + BTN + '" data-act="undo">Remove from registry</button></div><div role="alert" id="undo-' + esc(a.asset_id) + '-err" style="font-size:13px;color:var(--danger)"></div></div>';
      }).join('') : '<div style="color:var(--muted);font-size:13px">None yet.</div>') + '</details>';
    el.innerHTML = h;
    Array.prototype.forEach.call(el.querySelectorAll('button[data-act]'), function (b) { b.onclick = function () { reviewAct(b); }; });
  }
  function reviewAct(b) {
    var act = b.getAttribute('data-act'), card = b.closest('[data-read],[data-miss],[data-asset]');
    if (!card) return;
    var readId = card.getAttribute('data-read'), p = 'pr-' + readId, errEl, path, payload, label = b.textContent;
    var v = function (s) { var x = document.getElementById(p + '-' + s); return x ? x.value : undefined; };
    if (act === 'save') { path = '/plates/review/save'; payload = { read_id: readId, kind: v('kind'), unit_id: v('unit'), brand: v('brand'), model: v('model'), serial: v('serial'), year: v('year'), filter_size: v('filter') }; errEl = document.getElementById(p + '-err'); }
    else if (act === 'dismiss') { path = '/plates/review/dismiss'; payload = { read_id: readId }; errEl = document.getElementById(p + '-err'); }
    else if (act === 'repl-yes' || act === 'repl-no') { path = '/plates/review/replacement'; payload = { read_id: readId, answer: act === 'repl-yes' ? 'yes' : 'no' }; errEl = document.getElementById(p + '-err'); }
    else if (act === 'miss-dismiss') { path = '/plates/missing/dismiss'; payload = { id: card.getAttribute('data-miss') }; }
    else if (act === 'undo') {
      var aid = card.getAttribute('data-asset'), inp = document.getElementById('undo-' + aid);
      errEl = document.getElementById('undo-' + aid + '-err');
      if (!inp || !inp.value.trim()) { if (errEl) errEl.textContent = 'Say why first (for example "wrong appliance").'; return; }
      path = '/plates/asset/deactivate'; payload = { asset_id: aid, reason: inp.value.trim() };
    }
    b.disabled = true; b.textContent = 'Saving\u2026';
    api('POST', path, payload).then(function (res) {
      if (!res || res.ok !== true) throw new Error((res && (res.message || res.error)) || 'no answer');
      toast(act === 'undo' ? 'Removed from the registry (kept in history).' : act === 'save' ? 'Saved to the registry.' : 'Done.', 'success');
      plateReviewLoad(true);
    }).catch(function (e) {
      b.disabled = false; b.textContent = label;
      var m = 'Not saved: ' + ((e && e.message) || 'network error');
      if (errEl) errEl.textContent = m; else toast(m, 'error');
    });
  }
  function plateReviewLoad(isRetry) {
    var el = document.getElementById('plate-review');
    if (!el) return;
    if (!_review) el.innerHTML = '<div class="loading"><span class="spinner"></span>Loading plates to review\u2026</div>';
    api('GET', '/plates/review' + (isRetry ? '?retry=' + Date.now() : '')).then(function (res) {
      if (!res || res.ok !== true) throw new Error((res && (res.message || res.error)) || 'no answer');
      _review = res; reviewRender();
    }).catch(function (e) {
      el.innerHTML = '<div role="alert" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:var(--danger-bg, #fdecea);border:1px solid var(--danger);border-radius:8px;padding:8px 12px;font-size:13px;color:var(--danger)"><span>Could not load plates to review (' + esc(String((e && e.message) || 'network error').slice(0, 140)) + ').</span><button type="button" class="btn small secondary" style="' + BTN + '" id="plate-review-retry">Retry</button></div>';
      var r = document.getElementById('plate-review-retry'); if (r) r.onclick = function () { plateReviewLoad(true); };
    });
  }
  window.plateSlotLoad = plateSlotLoad;
  window.plateReviewLoad = plateReviewLoad;
})();
