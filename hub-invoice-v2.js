/* hub-invoice-v2.js — the Hub side of vendor invoice v2 (Dec 15 2026). PR 3 of the plan in context/VENDOR_INVOICE_V2_BUILD_BRIEF_v1.0.md,
   with Brett's Dec 15 update (Ops_Build_Queue row 382). Loaded by index.html after vendor-invoice.js (whose pure helpers it reuses, so the
   Hub and the vendor portal add up an invoice the same way).

   What Brett sees:
     1. On a work order: a "Waiting on Brett" review card for every v2 invoice that is waiting (why it waits: price raised, over the most the
        job may cost, own-money receipt on a flat job, BOTH PHOTOS SKIPPED with both reasons), with Approve, and Decline + a note the vendor reads.
        The result of the vendor text is shown; a text that did not go out is shown in red and is never retried silently (PR 1 logs it P1).
        Also on the work order: "photos were not checked" (Send anyway) and one receipt photo charged on several jobs for more than its total.
     2. In "Enter a vendor bill", when the vendor picked is switched to v2: the same four steps (are you done, hourly or flat, materials, review),
        built from the vendor's own Job Log. The red list shows, but Brett can always "Save anyway" (his own entries are never hard-blocked).
   Entry points: HubInvoiceV2.mountWO(k, woId, wo), HubInvoiceV2.mountList(el) (Needs Attention), HubInvoiceV2.mountBillPanel(k, woId, wo) + panelShown(k), HubInvoiceV2.reviewCardHtml(bill, ctx).
   Globals used at CALL time: api, esc, toast, state, WOStatus, VendorInvoice. Nothing fails silently: each failed load says so with Retry. */
var HubInvoiceV2 = (function () {
  'use strict';
  function G(n) { return typeof window !== 'undefined' ? window[n] : undefined; }
  function esc(s) { var f = G('esc'); return typeof f === 'function' ? f(s) : String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // Dec 20 2026: "[ES] … [EN] …" vendor text -> the English half (failures.html has no renderVendorText).
  function englishHalf(s) { var t = String(s == null ? '' : s), m = t.match(/\[EN\]\s*([\s\S]*)$/); return (m && m[1].trim()) ? m[1].trim() : t.replace(/^\s*\[ES\]\s*/, ''); }
  function api(m, p, b) { var f = G('api'); return typeof f === 'function' ? Promise.resolve(f(m, p, b)) : Promise.reject(new Error('api() missing')); }
  function toast(m, k) { var f = G('toast'); if (typeof f === 'function') f(m, k); else console.error('[hub-invoice-v2] ' + m); }
  function VI() { return G('VendorInvoice'); }
  function r2(n) { return Math.round((parseFloat(n) || 0) * 100) / 100; }
  function money(n) { return '$' + r2(n).toFixed(2); }
  function fresh(p) { return p + (p.indexOf('?') >= 0 ? '&' : '?') + '_=' + Date.now(); }   // the Hub caches GETs for 3 seconds by path; after a write we want the new answer

  // ── pure ─────────────────────────────────────────────────────────────────────────────
  var SKIP_LABELS = { hidden: "Finished work can't be seen (inside a wall, underground)", denied: 'Tenant or owner did not allow photos', phone: 'Phone or camera problem', other: 'Other', wo: 'Skipped on the work order' };
  // Photo_Skip_JSON: '' | one { side, reason, note } | a list of them (both sides). Same reading as photoSkipsFromJson in worker.js.
  function skipsOf(bill) {
    var v = String((bill && bill.Photo_Skip_JSON) || '').trim();
    if (!v) return [];
    try { var j = JSON.parse(v); return Array.isArray(j) ? j.filter(function (x) { return x && typeof x === 'object'; }) : (j && typeof j === 'object' ? [j] : []); }
    catch (e) { return [{ side: '?', reason: 'unreadable', note: v.slice(0, 200) }]; }   // silent-ok: shown to Brett as its raw text
  }
  function isWaiting(b) { return !!b && String(b.Active || '').toUpperCase() !== 'FALSE' && String(b.Status || '').toLowerCase() === 'waiting_review'; }
  // A bill the invoice builder may price: live and not waiting on Brett or declined (same as vendorBillBillable in worker.js, plus voided rows out).
  function billPickable(b) {
    if (!b || String(b.Active || '').toUpperCase() === 'FALSE') return false;
    var s = String(b.Status || '').trim().toLowerCase();
    return s !== 'waiting_review' && s !== 'declined';
  }
  function listed(cfgValue, vendorId) { var id = String(vendorId == null ? '' : vendorId).trim(); return !!id && String(cfgValue == null ? '' : cfgValue).split(',').map(function (s) { return s.trim(); }).indexOf(id) >= 0; }
  // Why a v2 invoice is waiting, as plain lines for Brett. estTotal = newest approved estimate total; ceiling = the most the job may cost.
  function waitingReasons(bill, estTotal, ceiling) {
    var out = [], flat = String(bill.Bill_Type || '').toLowerCase() === 'flat', total = r2(bill.Total);
    if (flat && estTotal > 0 && r2(bill.Flat_Rate) > estTotal + 0.004) out.push('Flat price ' + money(bill.Flat_Rate) + ' is above the approved estimate ' + money(estTotal) + '.');
    if (flat && r2(bill.Receipts_Reimburse_Total) > 0) out.push('Own-money receipts of ' + money(bill.Receipts_Reimburse_Total) + ' on a flat-price job.');
    if (ceiling > 0 && total > ceiling + 0.004) out.push('Total ' + money(total) + ' is above the most this job may cost (' + money(ceiling) + ').');
    var sk = skipsOf(bill);
    if (sk.length >= 2) out.push('Both photos skipped.');
    if (!out.length) out.push('Waiting on your review.');
    return out;
  }
  function skipLine(s) { return (s.side === 'before' ? 'Before photo' : s.side === 'after' ? 'After photo' : 'Photo') + ' skipped: ' + (SKIP_LABELS[s.reason] || s.reason || '') + (s.note ? ' — ' + s.note : ''); }
  function reviewCardHtml(bill, ctx) {
    ctx = ctx || {};
    var sk = skipsOf(bill), id = esc(bill.ID);
    return '<div class="hubv2-card" data-bill="' + id + '" style="margin-top:10px;background:#fdf2e2;border:2px solid #b45309;border-radius:8px;padding:12px">' +
      '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b style="color:#8a4b00">Waiting on Brett: ' + esc(bill.Vendor_Name || ('vendor ' + bill.Vendor_ID)) + '</b><b>' + esc(money(bill.Total)) + '</b></div>' +
      '<div style="font-size:13px;color:#8a4b00;margin-top:4px">' + waitingReasons(bill, ctx.estTotal || 0, ctx.ceiling || 0).map(function (r) { return '<div>• ' + esc(r) + '</div>'; }).join('') + '</div>' +
      (sk.length ? '<div style="font-size:13px;margin-top:6px">' + (sk.length >= 2 ? '<b>Both photos skipped</b>' : '') + sk.map(function (s) { return '<div>' + esc(skipLine(s)) + '</div>'; }).join('') + '</div>' : '') +
      (bill.Increase_Reason ? '<div style="font-size:13px;margin-top:6px"><b>Vendor\'s reason:</b> ' + esc(bill.Increase_Reason) + '</div>' : '') +
      (String(bill.Photo_Check_Failed || '').toUpperCase() === 'TRUE' ? '<div style="font-size:13px;margin-top:6px;color:#b42318"><b>Photos were not checked</b> when this invoice was sent (the photo list could not be read).</div>' : '') +
      '<div style="font-size:13px;margin-top:6px">' + esc(String(bill.Bill_Type || '').toLowerCase() === 'flat' ? 'Flat ' + money(bill.Flat_Rate) : (bill.Hours || '0') + ' h = ' + money(bill.Labor_Total)) +
        (r2(bill.Receipts_Reimburse_Total) ? ' · own-money receipts ' + esc(money(bill.Receipts_Reimburse_Total)) : '') + (r2(bill.Truck_Stock) ? ' · truck stock ' + esc(money(bill.Truck_Stock)) : '') + '</div>' +
      (bill.Invoice_Description ? '<div style="font-size:13px;margin-top:6px;white-space:pre-wrap"><b>What they did:</b> ' + (typeof window.renderVendorText === 'function' ? window.renderVendorText(bill.Invoice_Description) : esc(englishHalf(bill.Invoice_Description))) + '</div>' : '') +
      '<textarea data-hv="note" rows="2" placeholder="Note for the vendor (needed to decline; they read it)" style="width:100%;margin-top:8px;font-size:16px;padding:8px;border:1px solid #dce0e6;border-radius:8px;box-sizing:border-box"></textarea>' +
      '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">' +
        '<button type="button" class="btn" data-hv="approve" style="min-height:44px;flex:1 1 140px;background:#166534;color:#fff">Approve</button>' +
        '<button type="button" class="btn" data-hv="decline" style="min-height:44px;flex:1 1 140px;background:#b42318;color:#fff">Decline with note</button>' +
      '</div><div data-hv="msg" role="status" style="margin-top:6px;font-size:13px"></div></div>';
  }
  // The result of /vendor-bill/review in plain words. A text that did not go out is said loudly (never retried silently).
  function reviewResultHtml(res, decision) {
    if (!res || !res.success) return '<div style="color:#b42318;font-weight:600">Not saved: ' + esc((res && res.error) || 'no answer from the server') + '. Nothing was sent.</div>';
    var what = decision === 'approve' ? 'Approved. The invoice is now in Review Bills like any other.' : 'Declined. The vendor sees your note on the job.';
    if (res.unchanged) what = 'Already decided earlier; nothing changed and nothing was sent.';
    var sms = res.sms_failed ? '<div style="color:#b42318;font-weight:700;margin-top:4px">The vendor was NOT texted' + (res.sms_reason ? ' (' + esc(res.sms_reason) + ')' : '') + '. They see it in their portal. It is not retried; tell them yourself if it matters.</div>'
      : (res.sms_sent ? '<div>The vendor was texted.</div>' : '');
    return '<div style="color:#166534;font-weight:600">' + esc(what) + '</div>' + sms;
  }

  // ── on a work order ──────────────────────────────────────────────────────────────────────
  function mountWO(k, woId, wo, bust) {
    var el = typeof document !== 'undefined' ? document.getElementById('hubv2-wo-' + k) : null;
    if (!el) return Promise.resolve();
    wo = wo || { ID: woId };
    var billsPath = '/vendor-bills?wo_id=' + encodeURIComponent(woId);   // same path the work order screen already asked for (the Hub's 3-second read cache answers it); a fresh read only after a decision
    // Dec 15 2026 (validator): the estimate and receipts are read only when this job can have a v2 invoice (its vendor is switched on, or a
    // v2 invoice is already on it), not on every work order Brett opens. The bills read is the one the work order screen already made.
    var cfgErr = '';
    return Promise.all([api('GET', bust ? fresh(billsPath) : billsPath), v2List().catch(function (e) { cfgErr = (e && e.message) || 'Config could not be read'; return null; })])
      .then(function (r0) {
        var bills = r0[0];
        if (!Array.isArray(bills)) throw new Error((bills && bills.error) || 'the vendor bills could not be read');
        if (!needsV2(bills, r0[1], wo)) return [bills, null, null, false];
        return Promise.all([api('GET', '/estimates?wo_id=' + encodeURIComponent(woId)), api('GET', '/receipts?wo_id=' + encodeURIComponent(woId))]).then(function (r) { return [bills, r[0], r[1], true]; });
      })
      .then(function (r) {
        var bills = r[0], ests = r[1], rcs = r[2], v2 = r[3];
        var v = VI(), estTotal = v && Array.isArray(ests) ? v.estimateTotal(v.newestApproved(ests, woId)) : 0, ceiling = v && Array.isArray(ests) ? v.ceilingFor(wo, ests) : 0;
        var waiting = bills.filter(isWaiting), html = '';
        html += waiting.map(function (b) { return reviewCardHtml(b, { estTotal: estTotal, ceiling: ceiling }); }).join('');
        bills.filter(function (b) { return String(b.Active || '').toUpperCase() !== 'FALSE' && String(b.Status || '').toLowerCase() === 'declined'; }).forEach(function (b) {
          html += '<div style="margin-top:10px;background:#fdecea;border:1px solid #b42318;border-radius:8px;padding:10px;font-size:13px;color:#b42318"><b>Declined invoice from ' + esc(b.Vendor_Name || b.Vendor_ID) + ' (' + esc(money(b.Total)) + ').</b> Your note: ' + esc(b.Review_Note || '') + '. The vendor can edit and resend it, or withdraw it.</div>';
        });
        bills.filter(function (b) { return String(b.Active || '').toUpperCase() !== 'FALSE' && !isWaiting(b) && String(b.Photo_Check_Failed || '').toUpperCase() === 'TRUE'; }).forEach(function (b) {
          html += '<div style="margin-top:10px;background:#fdecea;border:1px solid #b42318;border-radius:8px;padding:10px;font-size:13px;color:#b42318"><b>Photos were not checked</b> on invoice ' + esc(b.ID) + ' from ' + esc(b.Vendor_Name || b.Vendor_ID) + ' (the vendor used Send anyway).</div>';
        });
        if (cfgErr && !v2 && String(wo.Vendor_ID || '').trim()) html += '<div style="margin-top:10px;color:#b42318;font-size:13px">Could not read which vendors use the new invoice (' + esc(cfgErr) + '), so only invoices already on this job were checked.</div>';
        if (v2 && !Array.isArray(rcs)) html += '<div style="margin-top:10px;color:#b42318;font-size:13px">The receipts list could not be read, so the shared-photo check did not run. ' + esc((rcs && rcs.error) || '') + '</div>';
        else if (v2) {   // the shared-photo check only runs where a v2 invoice can be
          var seen = {};
          rcs.forEach(function (rc) {
            (Array.isArray(rc.Shared_Photo_Warning) ? rc.Shared_Photo_Warning : rc.Shared_Photo_Warning ? [rc.Shared_Photo_Warning] : []).forEach(function (w) {
              var key = (w && w.source_file_id) || JSON.stringify(w); if (seen[key]) return; seen[key] = 1;
              html += '<div style="margin-top:10px;background:#fdf2e2;border:1px solid #b45309;border-radius:8px;padding:10px;font-size:13px;color:#8a4b00"><b>One receipt photo is charged on several jobs for more than its total.</b> Receipt total ' + esc(money(w.receipt_total)) + ', charged ' + esc(money(w.charged)) + ' across ' + esc((w.wo_ids || []).join(', ')) + '.</div>';
            });
          });
        }
        el.innerHTML = html;
        bindReview(el, function () { mountWO(k, woId, wo, true); });
      }).catch(function (e) {
        el.innerHTML = '<div style="margin-top:10px;color:#b42318;font-size:13px">Could not check this job for invoices waiting on you: ' + esc((e && e.message) || 'no connection') + ' <button type="button" class="btn small" data-hv="retry">Retry</button></div>';
        el.onclick = function (ev) { if (ev.target && ev.target.getAttribute && ev.target.getAttribute('data-hv') === 'retry') mountWO(k, woId, wo); };
      });
  }
  // PURE. Does this job need the v2 extras (estimate, receipts)? Yes when a live v2 invoice is on it, or its vendor is on the v2 list.
  function needsV2(bills, cfgValue, wo) {
    var anyV2 = (bills || []).some(function (b) { return String(b.Active || '').toUpperCase() !== 'FALSE' && String(b.Estimate_Items_JSON || '').trim() !== ''; });
    return anyV2 || (cfgValue != null && listed(cfgValue, wo && wo.Vendor_ID));
  }
  function bindReview(root, after) {
    root.onclick = function (ev) {
      var b = ev.target, act = b && b.getAttribute && b.getAttribute('data-hv');
      if (act !== 'approve' && act !== 'decline') return;
      var card = b.closest('.hubv2-card'), id = card.getAttribute('data-bill'), note = (card.querySelector('[data-hv="note"]').value || '').trim(), msg = card.querySelector('[data-hv="msg"]');
      if (act === 'decline' && note.length < 3) { msg.innerHTML = '<span style="color:#b42318;font-weight:600">Write a note for the vendor first (they read it).</span>'; return; }
      card.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
      msg.textContent = act === 'approve' ? 'Approving…' : 'Declining…';
      api('POST', '/vendor-bill/review', { bill_id: id, decision: act, note: note }).then(function (res) {
        msg.innerHTML = reviewResultHtml(res, act);
        if (res && res.success) { toast(act === 'approve' ? 'Invoice approved' : 'Invoice declined', res.sms_failed ? 'error' : 'success'); setTimeout(after, res.sms_failed ? 8000 : 1500); }
        else card.querySelectorAll('button').forEach(function (x) { x.disabled = false; });
      }).catch(function (e) { msg.innerHTML = reviewResultHtml({ error: (e && e.message) || 'no connection' }, act); card.querySelectorAll('button').forEach(function (x) { x.disabled = false; }); });
    };
  }

  // ── Needs Attention (failures.html): every v2 invoice waiting on Brett, across all jobs ─────────
  function mountList(el) {
    if (!el) return Promise.resolve();
    el.innerHTML = '<div style="font-size:13px;color:#5c6672">Checking for vendor invoices waiting on you…</div>';
    return api('GET', fresh('/vendor-bills?status=waiting_review')).then(function (bills) {
      if (!Array.isArray(bills)) throw new Error((bills && bills.error) || 'the list could not be read');
      var waiting = bills.filter(isWaiting);
      el.innerHTML = waiting.length ? '<h2 style="font-size:17px;margin:12px 0 4px">Vendor invoices waiting on you (' + waiting.length + ')</h2>' +
        waiting.map(function (b) { return '<div style="font-size:13px;color:#5c6672;margin-top:10px">Work order ' + esc(b.WO_ID) + '</div>' + reviewCardHtml(b, {}); }).join('') : '';
      bindReview(el, function () { mountList(el); });
    }).catch(function (e) {
      el.innerHTML = '<div style="color:#b42318;font-size:13px;margin:8px 0">Could not check for vendor invoices waiting on you: ' + esc((e && e.message) || 'no connection') + ' <button type="button" class="btn" data-hv="retry">Retry</button></div>';
      el.onclick = function (ev) { if (ev.target && ev.target.getAttribute && ev.target.getAttribute('data-hv') === 'retry') mountList(el); };
    });
  }

  // ── "Enter a vendor bill" for a v2 vendor: the same four steps, Save anyway for Brett ──────
  var _cfg = null;
  function v2List() {
    if (_cfg) return Promise.resolve(_cfg);
    return api('GET', '/config').then(function (c) { if (!c || c.error) throw new Error((c && c.error) || 'Config could not be read'); _cfg = String(c.vendor_invoice_v2 || ''); return _cfg; });
  }
  var panels = {}, checks = {};
  function panelShown(k) { if (checks[k]) checks[k](); }
  function mountBillPanel(k, woId, wo) {
    var sel = typeof document !== 'undefined' ? document.getElementById('hb-vendor-' + k) : null;
    if (!sel || sel.getAttribute('data-hv-bound')) return;
    sel.setAttribute('data-hv-bound', '1');
    var check = function () {
      var vid = sel.value, form = document.getElementById('hubbill-form-' + k), host = document.getElementById('hubv2-bill-' + k);
      if (!form || !host) return;
      if (form.style.display === 'none') return;   // nothing is read until Brett opens "Enter a vendor bill" (keeps the Sheets read budget for work order screens)
      if (!vid) { form.classList.remove('hubv2-on'); host.innerHTML = ''; return; }
      v2List().then(function (list) {
        if (sel.value !== vid) return;
        if (!listed(list, vid)) { form.classList.remove('hubv2-on'); host.innerHTML = ''; return; }
        form.classList.add('hubv2-on');
        panels[k] = { woId: woId, wo: wo || { ID: woId }, vendorId: vid, vendorName: (sel.options[sel.selectedIndex] || {}).text || '', type: '', visits: null, receipts: null, est: [], estDone: [], flat: '', truck: '', truckDesc: '', desc: '', reason: '', notes: '', missing: null, msg: '' };
        loadPanel(k);
      }).catch(function (e) { host.innerHTML = '<div style="color:#b42318;font-size:13px">Could not tell whether this vendor uses the new invoice: ' + esc((e && e.message) || '') + '. The old form below still works.</div>'; });
    };
    sel.addEventListener('change', check);
    checks[k] = check;   // hubBillToggle calls panelShown(k) when the panel opens (by Show or by hubBillOpen)
    check();
  }
  function loadPanel(k) {
    var p = panels[k], host = document.getElementById('hubv2-bill-' + k), w = encodeURIComponent(p.woId), v = encodeURIComponent(p.vendorId);
    host.innerHTML = '<div style="font-size:13px;color:#5c6672">Loading the vendor\'s Job Log…</div>';
    Promise.all([api('GET', fresh('/time-entries?wo_id=' + w + '&vendor_id=' + v)), api('GET', fresh('/receipts?wo_id=' + w + '&vendor_id=' + v)), api('GET', fresh('/vendor-bills?wo_id=' + w + '&vendor_id=' + v)), api('GET', '/estimates?wo_id=' + w), api('GET', '/attachments?wo_id=' + w)])
      .then(function (r) {
        for (var i = 0; i < 4; i++) if (!Array.isArray(r[i])) throw new Error((r[i] && r[i].error) || 'a list could not be read');
        var vi = VI();
        p.entries = r[0]; p.allReceipts = r[1].filter(function (x) { return String(x.Active || '').toUpperCase() !== 'FALSE'; }); p.bills = r[2]; p.estimates = r[3];
        p.photos = Array.isArray(r[4]) ? { before: r[4].filter(function (a) { return String(a.File_Type || '').toLowerCase() === 'before' && a.Active !== 'FALSE'; }).length, after: r[4].filter(function (a) { return String(a.File_Type || '').toLowerCase() === 'after' && a.Active !== 'FALSE'; }).length } : null;
        p.free = vi.freeVisits(p.entries, '');
        var taken = vi.takenReceipts(p.bills, '');
        p.avail = p.allReceipts.filter(function (x) { return !taken[String(x.ID)]; });
        p.visits = p.free.map(function (x) { return x.id; }); p.receipts = p.avail.map(function (x) { return String(x.ID); });
        var est = vi.newestApproved(p.estimates, p.woId); p.lines = vi.estimateLines(est); p.estTotal = vi.estimateTotal(est); p.hasEst = !!est;
        p.estDone = p.lines.map(function () { return false; }); p.flat = est ? String(p.estTotal) : '';
        p.type = p.type || (p.free.length ? 'hourly' : (est ? 'flat' : 'hourly'));
        drawPanel(k); openDraft(k, false);
      }).catch(function (e) { host.innerHTML = '<div style="color:#b42318;font-size:13px">Could not load the vendor\'s Job Log: ' + esc((e && e.message) || 'no connection') + ' <button type="button" class="btn small" data-hv="reload">Retry</button></div>'; host.onclick = function (ev) { if (ev.target.getAttribute('data-hv') === 'reload') loadPanel(k); }; });
  }
  // Drafts (Dec 28 2026): the same Bill_Drafts store as the plain form (rc-bill-draft.js). A refused save keeps a draft too.
  function red(m) { return '<span style="color:#b42318;font-weight:700">' + esc(m) + '</span>'; }
  function openDraft(k, force) {
    var p = panels[k], D = G('RCBillDraft'), find = G('hubDraftFor'), m = D && typeof find === 'function' ? find(p.woId, p.vendorId) : null;
    if (!m || (!force && p.draftAt === m.at)) return;
    p.draftAt = m.at;
    D.load(p.woId, p.vendorId).then(function (r) {
      if (panels[k] !== p || !r.draft) return;
      var d = r.draft, keep = function (list, want) { return Array.isArray(want) ? list.filter(function (id) { return want.map(String).indexOf(id) >= 0; }) : list; };
      p.type = d.type === 'flat' ? 'flat' : 'hourly'; p.flat = d.flat || p.flat; p.truck = d.truck || ''; p.truckDesc = d.truck_desc || ''; p.desc = d.desc || p.desc; p.reason = d.reason || ''; p.notes = d.notes || '';
      p.visits = keep(p.free.map(function (x) { return String(x.id); }), d.visits); p.receipts = keep(p.avail.map(function (x) { return String(x.ID); }), d.receipt_ids);
      if (Array.isArray(d.est_done) && d.est_done.length === p.lines.length) p.estDone = d.est_done.map(Boolean);
      p.msg = '<span style="color:#1d4ed8">Your draft from ' + esc(D.when(r.saved_at)) + ' is filled in. Check it, then save.</span>'; drawPanel(k);
    }).catch(function (e) { p.draftAt = ''; p.msg = red((e && e.message) || 'Your saved draft could not be read.'); drawPanel(k); });
  }
  function reloadDraft(k, force) {
    var form = typeof document !== 'undefined' ? document.getElementById('hubbill-form-' + k) : null;
    if (!form || !form.classList.contains('hubv2-on') || !panels[k] || !panels[k].entries) return false;
    openDraft(k, force); return true;
  }
  function saveDraft(k, why) {
    var p = panels[k], D = G('RCBillDraft'); if (!D) return;
    // empty lists are sent as "none ticked"
    var d = { type: p.type, flat: p.type === 'flat' ? p.flat : '', truck: p.truck, truck_desc: p.truckDesc, desc: p.desc, reason: p.reason, notes: p.notes, visits: p.visits.length ? p.visits : ['none'], receipt_ids: p.receipts.length ? p.receipts : ['none'], est_done: p.estDone };
    D.save(p.woId, p.vendorId, d).then(function (r) {
      if (!r) { p.msg = (why || '') + red(' Not saved: the newer draft was kept.'); drawPanel(k); return; }
      p.draftAt = r.saved_at; var mark = G('hubDraftMark'); if (typeof mark === 'function') mark(k, p.woId, p.vendorId, r.saved_at);
      p.msg = (why || '') + ' <span style="color:#166534;font-weight:700">✓ Saved as a draft, ' + esc(D.when(r.saved_at)) + '. Nothing was billed and the status did not change.</span>'; drawPanel(k);
    }).catch(function (e) { p.msg = (why || '') + ' ' + red((e && e.message) || 'The draft was NOT saved.'); drawPanel(k); });
  }
  function panelTotals(p) {
    var vi = VI(), ents = p.entries.filter(function (e) { return p.visits.indexOf(String(e.ID)) >= 0; }), rc = p.allReceipts.filter(function (x) { return p.receipts.indexOf(String(x.ID)) >= 0; });
    var vend = ((G('state') || {}).vendors || []).filter(function (x) { return String(x.ID) === String(p.vendorId); })[0] || {};
    return { c: vi.computeTotals({ type: p.type, entries: ents, receipts: rc, vendorRate: vend.Hourly_Rate, flat: p.flat, truck: p.truck }), ents: ents, rc: rc };
  }
  function drawPanel(k) {
    var p = panels[k], host = document.getElementById('hubv2-bill-' + k), vi = VI(), W = G('WOStatus');
    var red = [];
    if (W && p.wo && p.wo.Status && !W.inSet('DONE_THROUGH_PAID', p.wo.Status)) red.push('The job is not marked Complete (saving moves it to Complete).');
    if (p.photos === null) red.push('The photo list could not be read.');
    else { if (p.photos.before < 1) red.push('No BEFORE photo.'); if (p.photos.after < 1 && !String((p.wo && p.wo.After_Photo_Skip) || '').trim()) red.push('No AFTER photo.'); }
    var tt = panelTotals(p), c = tt.c;
    var box = 'background:#fff;border:1px solid #dce0e6;border-radius:8px;padding:10px;margin-top:8px';
    var h = '<div style="font-size:13px;font-weight:700;margin:4px 0">New invoice for a v2 vendor (built from their Job Log)</div>';
    h += '<div style="' + box + '"><b>1. Are they done?</b>' + (red.length ? '<div style="color:#b42318;font-weight:700;margin-top:4px">' + red.map(function (x) { return '<div>✗ ' + esc(x) + '</div>'; }).join('') + '<div style="font-weight:400;color:#5c6672">You can still save; the vendor would be blocked.</div></div>' : '<div style="color:#166534">✓ Complete with before and after photos.</div>') + '</div>';
    h += '<div style="' + box + '"><b>2. Hourly or flat</b><div style="display:flex;gap:8px;margin:6px 0"><button type="button" class="btn small" data-hv="type" data-type="hourly" style="flex:1;min-height:44px;' + (p.type === 'hourly' ? 'background:#1d4ed8;color:#fff' : '') + '">Hourly</button><button type="button" class="btn small" data-hv="type" data-type="flat" style="flex:1;min-height:44px;' + (p.type === 'flat' ? 'background:#1d4ed8;color:#fff' : '') + '">Flat</button></div>';
    if (p.type === 'hourly') h += p.free.length ? p.free.map(function (x) { return '<label style="display:flex;gap:8px;align-items:center;min-height:44px;font-size:13px;text-transform:none;letter-spacing:0;color:#1b1f24"><input type="checkbox" data-hv="visit" data-id="' + esc(x.id) + '"' + (p.visits.indexOf(x.id) >= 0 ? ' checked' : '') + '> ' + esc(x.day) + ' · ' + esc(vi.fmtMinutes(x.minutes)) + ' · ' + esc(x.type) + ' · ' + esc(x.what) + '</label>'; }).join('') + '<div style="font-size:13px;margin-top:4px">' + esc(c.hours + ' h × ' + money(c.rate) + '/h = ' + money(c.labor)) + (c.rateMissing ? ' <b style="color:#b42318">(no hourly rate on the vendor)</b>' : '') + '</div>'
      : '<div style="color:#b42318;font-size:13px">No unbilled visits in this vendor\'s Job Log.</div>';
    else if (!p.hasEst) h += '<div style="color:#b42318;font-size:13px">No approved estimate, so flat is not possible (Save anyway still records it).</div>';
    else h += p.lines.map(function (l, i) { return '<label style="display:flex;gap:8px;align-items:center;min-height:44px;font-size:13px;text-transform:none;letter-spacing:0;color:#1b1f24"><input type="checkbox" data-hv="est" data-i="' + i + '"' + (p.estDone[i] ? ' checked' : '') + '> Done: ' + esc(l.desc) + ' (' + esc(money(l.amount)) + ')</label>'; }).join('') +
      '<label style="font-size:12px">Flat price $ (estimate ' + esc(money(p.estTotal)) + ')</label><input type="number" step="0.01" data-hv="flat" value="' + esc(p.flat) + '" style="width:100%;font-size:16px;min-height:44px">';
    h += '</div><div style="' + box + '"><b>3. Materials</b>' + (p.avail.length ? p.avail.map(function (x) { return '<label style="display:flex;gap:8px;align-items:center;min-height:44px;font-size:13px;text-transform:none;letter-spacing:0;color:#1b1f24"><input type="checkbox" data-hv="rc" data-id="' + esc(x.ID) + '"' + (p.receipts.indexOf(String(x.ID)) >= 0 ? ' checked' : '') + '> ' + esc(money(x.Amount)) + ' · ' + esc(x.Store || '') + ' · ' + (String(x.Payment_Source) === 'vendor_reimburse' ? 'their own money' : 'Ridge Co card') + '</label>'; }).join('') : '<div style="font-size:13px;color:#5c6672">No receipts in their Job Log.</div>') +
      '<div style="display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:6px"><input type="number" step="0.01" data-hv="truck" placeholder="Truck stock $" value="' + esc(p.truck) + '" style="font-size:16px;min-height:44px"><input type="text" data-hv="truckdesc" placeholder="What truck stock was used" value="' + esc(p.truckDesc) + '" style="font-size:16px;min-height:44px"></div></div>';
    if (!p.desc) p.desc = vi.descriptionFrom(p.type, p.free.filter(function (x) { return p.visits.indexOf(x.id) >= 0; }), p.lines);
    h += '<div style="' + box + '"><b>4. Review and save</b><div style="font-size:15px;font-weight:700;margin:6px 0">Total ' + esc(money(c.total)) + '</div>' +
      '<label style="font-size:12px">What they did (goes to the customer)</label><textarea data-hv="desc" rows="3" style="width:100%;font-size:16px">' + esc(p.desc) + '</textarea>' +
      '<label style="font-size:12px">Reason (only if the price is raised or over the max)</label><textarea data-hv="reason" rows="2" style="width:100%;font-size:16px">' + esc(p.reason) + '</textarea>' +
      (p.missing && p.missing.length ? '<div style="color:#b42318;font-weight:700;margin-top:6px">' + p.missing.map(function (m) { return '<div>✗ ' + esc(m.en || m.key) + (m.desc ? ' (' + esc(m.desc) + ')' : '') + '</div>'; }).join('') + '</div>' : '') +
      (p.msg ? '<div style="margin-top:6px">' + p.msg + '</div>' : '') +
      '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn" data-hv="save" style="flex:1 1 160px;min-height:44px;background:#1d4ed8;color:#fff">Save this invoice</button>' +
      '<button type="button" class="btn secondary" data-hv="draft" style="flex:1 1 160px;min-height:44px">Save draft, finish later</button>' +
      (p.missing && p.missing.length ? '<button type="button" class="btn" data-hv="anyway" style="flex:1 1 160px;min-height:44px;background:#b45309;color:#fff">Save anyway</button>' : '') + '</div></div>';
    host.innerHTML = h;
    var grab = function () { ['flat', 'truck', 'truckdesc', 'desc', 'reason'].forEach(function (f) { var e = host.querySelector('[data-hv="' + f + '"]'); if (e) p[{ truckdesc: 'truckDesc' }[f] || f] = e.value; }); };
    host.onclick = function (ev) {
      var t = ev.target, a = t && t.getAttribute && t.getAttribute('data-hv'); if (!a) return;
      if (a === 'type') { grab(); p.type = t.getAttribute('data-type'); p.desc = ''; drawPanel(k); }
      else if (a === 'visit' || a === 'rc') { grab(); var list = a === 'visit' ? p.visits : p.receipts, id = t.getAttribute('data-id'), i = list.indexOf(id); if (i >= 0) list.splice(i, 1); else list.push(id); if (a === 'visit') p.desc = ''; drawPanel(k); }
      else if (a === 'est') { grab(); p.estDone[+t.getAttribute('data-i')] = t.checked; drawPanel(k); }
      else if (a === 'draft') { grab(); t.disabled = true; t.textContent = 'Saving draft…'; saveDraft(k); }
      else if (a === 'save' || a === 'anyway') { grab(); save(k, a === 'anyway', t); }
    };
    host.onchange = function (ev) { var a = ev.target && ev.target.getAttribute('data-hv'); if (a === 'flat' || a === 'truck') { grab(); drawPanel(k); } };
  }
  function save(k, anyway, btn) {
    var p = panels[k], vi = VI(), tt = panelTotals(p);
    btn.disabled = true; btn.textContent = 'Saving…'; p.msg = '';
    var body = vi.buildPayload({ woId: p.woId, vendorId: p.vendorId, vendorName: p.vendorName.replace(/ \(assigned\)$/, ''), type: p.type, visitIds: tt.ents.map(function (e) { return String(e.ID); }),
      receiptIds: tt.rc.map(function (x) { return String(x.ID); }), flat: p.flat, truck: p.truck, truckDesc: p.truckDesc, total: tt.c.total, description: p.desc, notes: '', reason: p.reason, estDone: p.estDone, skips: [], photoCheckFailed: false });
    body.Entered_By = 'hub';
    if (anyway) body.save_anyway = true;
    api('POST', '/vendor-bill/add', body).then(function (res) {
      if (res && res.success) {
        p.missing = null; p.msg = '<span style="color:#166534;font-weight:700">Saved as invoice ' + esc(res.id) + ' (' + esc(money(res.total)) + ').' + (res.duplicate ? ' It was already saved.' : '') + '</span>';
        toast('Vendor invoice saved', 'success'); { var mark = G('hubDraftMark'); if (typeof mark === 'function') mark(k, p.woId, p.vendorId, ''); } p.desc = ''; p.reason = ''; p.truck = ''; p.truckDesc = ''; loadPanel(k);
        return;
      }
      p.missing = res && Array.isArray(res.missing) ? res.missing : null;
      p.msg = '<span style="color:#b42318;font-weight:700">Not saved: ' + esc((res && res.error) || 'no answer') + '</span>';
      drawPanel(k); saveDraft(k, p.msg);
    }).catch(function (e) { p.msg = '<span style="color:#b42318;font-weight:700">Not saved: ' + esc((e && e.message) || 'no connection') + '</span>'; drawPanel(k); });
  }

  return { mountWO: mountWO, mountList: mountList, mountBillPanel: mountBillPanel, panelShown: panelShown, reloadDraft: reloadDraft, reviewCardHtml: reviewCardHtml, reviewResultHtml: reviewResultHtml, waitingReasons: waitingReasons, skipsOf: skipsOf, billPickable: billPickable, isWaiting: isWaiting, listed: listed, needsV2: needsV2 };
})();
