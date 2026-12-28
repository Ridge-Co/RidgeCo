/* vendor-invoice.js — vendor invoice v2: the Job Log and the 4-step "Create invoice" (Dec 15 2026).
   Brief: context/VENDOR_INVOICE_V2_BUILD_BRIEF_v1.0.md (PR 2) plus Brett's Dec 15 update (Ops_Build_Queue row 382).
   Only for a vendor whose jobs carry invoice_v2 === true (Config vendor_invoice_v2). Every other vendor keeps today's card and invoice window.

   A reusable component. It takes a work order object and a container, never a job-card id or index, so the coming vendor job page can embed it:
     VendorInvoice.renderVisits(container, wo, opts)      visits list and the add-visit form. Shows NO dollar amounts.
     VendorInvoice.renderReceipts(container, wo, opts)    receipts list and the add-receipt form (photo uploads in place, in the background). opts.formOnly: the form alone.
     VendorInvoice.renderTruckStock(container, wo, opts)  truck stock held on this phone (marked not sent yet) until the invoice is sent.
     VendorInvoice.openCreate(wo, opts)                   the 4 steps in one sheet. opts.bill = an existing v2 bill to edit (replace in place).
     VendorInvoice.renderBillState(container, bills, wo)  what the vendor sees about a sent v2 invoice: Waiting on Brett / Declined / Approved.
     VendorInvoice.onChange(fn)                           fn({ type: 'visits'|'receipts'|'truck'|'bill', wo_id }) after any save. opts.onChange too.
   Each render refreshes its own container after a save; nothing here waits for loadWorkOrders() to redraw a card.
   Page globals (api, t, esc, session, LANG, toast, rcSheet, rcConfirm, RCUpload, WOStatus, JobOrder) are read at CALL time; configure() can replace them (tests do).
   Money: the vendor sees only their own amounts (their rate, their receipts, their invoice total). Nothing here reads a customer price, markup or margin.
   Spanish: every string goes through t() / tf() and has an entry in vendor-i18n.js (test/vendor-spanish.test.mjs and test/vendor-invoice-v2-portal.test.mjs).
   Nothing fails silently: every failed load shows an error with Retry, every failed save says Not saved on the thing itself. */
var VendorInvoice = (function () {
  'use strict';

  // ── environment ────────────────────────────────────────────────────────────────────────────
  var envOver = {};
  function G(n) { return (typeof window !== 'undefined' && window[n] !== undefined) ? window[n] : undefined; }
  function E(n) { return envOver[n] !== undefined ? envOver[n] : G(n); }
  function configure(o) { for (var k in (o || {})) if (Object.prototype.hasOwnProperty.call(o, k)) envOver[k] = o[k]; }
  function T(s) { var f = E('t'); return typeof f === 'function' ? f(s) : s; }
  // A whole sentence with {placeholders}: translate the TEMPLATE, then fill it in (never glue translated pieces together).
  function tf(key, vars) { return String(T(key)).replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] !== undefined ? String(vars[k]) : m; }); }
  // A visit type in the vendor language, in sentence case (the shared dictionary also holds an all-caps LABOR heading that would win otherwise).
  function typeLabel(x) { var o = String(T(x)); return (o === o.toUpperCase() && x !== String(x).toUpperCase()) ? o.charAt(0) + o.slice(1).toLowerCase() : o; }
  function esc(s) { var f = E('esc'); if (typeof f === 'function') return f(s); return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  // Dec 20 2026: the Worker stores a Spanish vendor's text as "[ES] <their words>\n[EN] <English for the owner>". The vendor sees and edits only their words.
  function ownText(s) { var t = String(s == null ? '' : s), m = t.match(/^\s*\[ES\]\s*([\s\S]*?)\s*\[EN\][\s\S]*$/); return m ? m[1].trim() : t; }
  function lang() { return E('LANG') === 'es' ? 'es' : 'en'; }
  function sess() { return E('session') || {}; }
  function vendorId() { return String(sess().vendor_id || ''); }
  function call(method, path, body) {
    var f = E('api');
    if (typeof f !== 'function') return Promise.reject(new Error('the page is missing its connection helper'));
    return Promise.resolve(f(method, path, body));
  }
  function say(msg, kind) { var r = E('rcToast'); if (typeof r === 'function') { r(msg, { kind: kind }); return; } var f = E('toast'); if (typeof f === 'function') f(msg, kind); else console.error('[vendor-invoice] ' + msg); }
  function report(where, msg) { var f = E('hubReportFailure'); if (typeof f === 'function') { try { f('vendor_invoice:' + where, String(msg).slice(0, 300)); } catch (e) { console.error('[vendor-invoice] reporter failed', e); } } else console.error('[vendor-invoice] ' + where + ': ' + msg); }   // silent-ok: the reporter itself failed, the console has it
  // The server refusal, in the vendor language (every v2 refusal carries error_es).
  function serverMsg(res, fallback) {
    if (res && lang() === 'es' && res.error_es) return String(res.error_es);
    if (res && res.error) return T(String(res.error));
    return T(fallback);
  }

  // ── pure helpers (tested directly) ─────────────────────────────────────────────────────────
  var VISIT_TYPES = ['Labor', 'Travel', 'Materials Run', 'Measurement / Quote', 'Other'];
  var QUICK = [['15m', 15], ['30m', 30], ['1h', 60], ['2h', 120], ['4h', 240], ['8h', 480]];
  var MIN_DESC = 10;   // same as JobOrder.MIN_DESC and INVOICE_V2_MIN_DESC in worker.js
  function r2(n) { return Math.round((parseFloat(n) || 0) * 100) / 100; }
  function money(n) { return '$' + r2(n).toFixed(2); }
  function isOff(x) { return String((x && x.Active) || '').toUpperCase() === 'FALSE'; }
  function idList(v) { return String(v == null ? '' : v).split(',').map(function (s) { return s.trim(); }).filter(Boolean); }
  function fmtMinutes(m) { m = Math.round(parseFloat(m) || 0); var h = Math.floor(m / 60), mn = m % 60; return h > 0 ? h + 'h' + (mn ? ' ' + mn + 'm' : '') : mn + 'm'; }
  function dayOf(e) { return String((e && (e.Start_DateTime || e.Work_Date || e.Date || e.Created_Date)) || '').slice(0, 10); }   // Work_Date: the day picked for a quick-duration visit
  function fmtDay(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); if (!m) return '';
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    try { return d.toLocaleDateString(lang() === 'es' ? 'es-US' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' }); }
    catch (e) { return iso; }   // silent-ok: an old browser without locale dates shows the plain date
  }
  function today() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }

  // Visits as the vendor sees them: date, time spent, type, what they did, their private note. No rate, no amount.
  function visitRows(entries) {
    return (entries || []).filter(function (e) { return !isOff(e); }).map(function (e) {
      return { id: String(e.ID), day: dayOf(e), minutes: parseFloat(e.Duration_Minutes) || 0, type: String(e.Entry_Type || 'Labor'),
        what: ownText(e.Invoice_Description), note: String(e.Notes || ''),
        billed: e.Billed_Bill_ID === null ? null : String(e.Billed_Bill_ID || e.Bill_ID || '') };
    }).sort(function (a, b) { return a.day < b.day ? -1 : a.day > b.day ? 1 : 0; });
  }
  // Visits that can go on THIS invoice: not on another live invoice. billed === null means the server could not tell: never offered.
  function freeVisits(entries, editingBillId) {
    return visitRows(entries).filter(function (v) { return v.billed !== null && (v.billed === '' || (editingBillId && v.billed === String(editingBillId))); });
  }
  // Receipt ids already on another LIVE invoice of this vendor (Vendor_Bills.Receipt_IDs).
  function takenReceipts(bills, editingBillId) {
    var out = {};
    (bills || []).forEach(function (b) {
      if (isOff(b) || String(b.ID) === String(editingBillId || '')) return;
      idList(b.Receipt_IDs).forEach(function (id) { out[id] = String(b.ID); });
      // A v2 invoice also lists its Ridge Co card receipts in Receipts_JSON; on the page they read as used too, so nobody lists them twice.
      if (String(b.Estimate_Items_JSON || '').trim()) { var j = []; try { j = JSON.parse(b.Receipts_JSON || '[]'); } catch (e) { j = []; } (Array.isArray(j) ? j : []).forEach(function (x) { if (x && x.id && !out[String(x.id)]) out[String(x.id)] = String(b.ID); }); }   // silent-ok: an unreadable list only means those receipts show as free; the Worker re-checks
    });
    return out;
  }
  function receiptPay(r) { return String(r && r.Payment_Source) === 'vendor_reimburse' ? 'reimburse' : 'account'; }
  function receiptHasPhoto(r) { return !!(String((r && r.Source_File_ID) || '').trim() || String((r && r.Source_File_URL) || '').trim()); }
  // The invoice total, the same formula the Worker uses (invoiceV2Compute): hours x rate (or the flat price) + truck stock + what the vendor paid out of pocket.
  // Ridge Co card receipts are recorded on the invoice but are not owed to the vendor.
  function computeTotals(o) {
    var vRate = parseFloat(o.vendorRate) > 0 ? parseFloat(o.vendorRate) : 0, minutes = 0, labor = 0, rateMissing = false;
    (o.entries || []).forEach(function (e) {
      var m = parseFloat(e.Duration_Minutes) || 0, r = parseFloat(e.Hourly_Rate) > 0 ? parseFloat(e.Hourly_Rate) : vRate;
      if (!(r > 0)) rateMissing = true;
      minutes += m; labor += (m / 60) * r;
    });
    var flatType = o.type === 'flat';
    labor = flatType ? 0 : r2(labor);
    var hours = flatType ? 0 : Math.round(minutes / 60 * 100) / 100;
    var reimburse = r2((o.receipts || []).filter(function (r) { return receiptPay(r) === 'reimburse'; }).reduce(function (t, r) { return t + r2(r.Amount); }, 0));
    var card = r2((o.receipts || []).filter(function (r) { return receiptPay(r) !== 'reimburse'; }).reduce(function (t, r) { return t + r2(r.Amount); }, 0));
    var flat = flatType ? r2(o.flat) : 0, truck = r2(o.truck);
    return { minutes: minutes, hours: hours, labor: labor, rateMissing: rateMissing, rate: hours > 0 ? r2(labor / hours) : 0, flat: flat, truck: truck, reimburse: reimburse, card: card,
      total: r2((flatType ? flat : labor) + truck + reimburse) };
  }
  function newestApproved(estimates, woId) {
    var list = (estimates || []).filter(function (e) {
      if (isOff(e)) return false;
      if (woId && e.WO_ID !== undefined && String(e.WO_ID) !== String(woId)) return false;
      var s = String(e.Status || '').trim().toLowerCase(); return s === 'approved' || s === 'converted';
    }).sort(function (a, b) { return (parseInt(b.Version || '0', 10) || 0) - (parseInt(a.Version || '0', 10) || 0); });
    return list[0] || null;
  }
  function estimateLines(est) {
    var li = est ? est.Line_Items : null;
    if (typeof li === 'string') { try { li = JSON.parse(li); } catch (e) { li = []; } }   // silent-ok: the server re-reads the estimate and refuses a bad one with a message
    return (Array.isArray(li) ? li : []).map(function (l) { return { desc: String((l && (l.desc || l.description || l.name)) || ''), amount: r2(l && l.amount) }; });
  }
  function estimateTotal(est) {
    if (!est) return 0;
    var s = parseFloat(String(est.Subtotal == null ? '' : est.Subtotal).replace(/[$,\s]/g, ''));
    return isFinite(s) ? r2(s) : r2(estimateLines(est).reduce(function (t, l) { return t + l.amount; }, 0));
  }
  // The most this invoice may come to before Brett has to look (same as vendorBillCeilingV2 in worker.js). 0 = no ceiling.
  function ceilingFor(wo, estimates) {
    var max = parseFloat(String((wo && wo.Max_Price) == null ? '' : wo.Max_Price).replace(/[$,\s]/g, ''));
    max = isFinite(max) && max > 0 ? r2(max) : 0;
    var est = estimateTotal(newestApproved(estimates, wo && wo.ID));
    return max ? Math.max(max, est) : est;
  }
  // The Add receipt form. Returns error keys: 'total' | 'charge' | 'over'.
  function checkReceiptForm(f) {
    var errs = [], tot = parseFloat(f && f.total), ch = parseFloat(f && f.charge);
    if (!(tot > 0)) errs.push('total');
    if (!(ch > 0)) errs.push('charge');
    else if (tot > 0 && ch > tot + 0.004) errs.push('over');
    return errs;
  }
  // Why this invoice will wait for Brett (same reasons as invoiceV2Check in worker.js): raise, own_money_flat, ceiling, photos_skipped.
  function reviewReasons(s) {
    var out = [];
    if (s.type === 'flat') {
      if (s.estTotal > 0 && r2(s.flat) > s.estTotal + 0.004) out.push('raise');
      if ((s.receipts || []).some(function (r) { return receiptPay(r) === 'reimburse' && r2(r.Amount) > 0; })) out.push('own_money_flat');
    }
    if (s.ceiling > 0 && s.total > s.ceiling + 0.004) out.push('ceiling');
    if (s.bothSkipped) out.push('photos_skipped');
    return out;
  }
  // The customer-facing description, built from what the vendor wrote on each visit (hourly) or the estimate lines (flat). The vendor can edit it.
  function descriptionFrom(type, visits, lines) {
    var parts = type === 'flat' ? (lines || []).map(function (l) { return l.desc; }) : (visits || []).map(function (v) { return v.what; });
    var seen = {}, out = [];
    parts.forEach(function (p) { p = String(p || '').replace(/\s+/g, ' ').trim(); if (p && !seen[p.toLowerCase()]) { seen[p.toLowerCase()] = 1; out.push(p); } });
    return out.join('\n');
  }
  // PURE (Dec 15 2026, validator). Which photo sides step 1 shows as red, driven ONLY by JobOrder.photoRule's missing list (the same rule the
  // Worker runs), so step 1 can never be green while Send would refuse. 'photos_none' = no photos at all: every side whose skip has no note
  // of 3+ characters (a skip Brett set on the job with no note, for example) still needs one.
  function photoSidesToFix(missing, skips) {
    var m = missing || [], sk = skips || {}, out = [];
    ['before', 'after'].forEach(function (side) {
      var noted = !!sk[side] && String(sk[side].note || '').trim().length >= 3;
      if (m.indexOf(side) >= 0 || (m.indexOf('photos_none') >= 0 && !noted)) out.push(side);
    });
    return out;
  }
  // What the vendor card says about a sent invoice. 'old' = an invoice from before v2 (no Estimate_Items_JSON).
  function billPhase(b) {
    if (!b || isOff(b)) return 'none';
    if (String(b.Estimate_Items_JSON || '').trim() === '') return 'old';
    var st = String(b.Status || '').toLowerCase(), dec = String(b.Review_Decision || '').toLowerCase();
    if (st === 'waiting_review') return 'waiting';
    if (st === 'declined') return 'declined';
    if (dec === 'approve' || (st !== '' && st !== 'submitted')) return 'locked';   // reviewed, paid and anything later: only Brett can change it
    return 'sent';
  }
  // Truck stock lives on this phone until the invoice is sent (D15). Key per vendor and job.
  function truckKey(vid, woId) { return 'rc_vi_truck_' + vid + '_' + woId; }
  function storageOf() { var s = E('localStorage'); if (s) return s; try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch (e) { return null; } }   // silent-ok: storage blocked; callers say so on screen
  function truckLoad(key) {
    var st = storageOf(); if (!st) return { ok: false, items: [] };
    try { var v = JSON.parse(st.getItem(key) || '[]'); return { ok: true, items: Array.isArray(v) ? v : [] }; }
    catch (e) { report('truck_read', e && e.message); return { ok: false, items: [] }; }
  }
  function truckSave(key, items) {
    var st = storageOf(); if (!st) return false;
    try { if (items.length) st.setItem(key, JSON.stringify(items)); else st.removeItem(key); return true; }
    catch (e) { report('truck_write', e && e.message); return false; }
  }
  function truckSum(items) { return r2((items || []).reduce(function (t, x) { return t + r2(x.amount); }, 0)); }
  function truckDesc(items) { return (items || []).map(function (x) { return String(x.desc || '').trim() + ' (' + money(x.amount) + ')'; }).join('; '); }
  // The body for /vendor-bill/add (and /vendor-bill/replace with bill_id). Totals are recomputed by the Worker; Total is sent so a stale page is caught.
  function buildPayload(s) {
    var body = {
      invoice_v2: true, WO_ID: s.woId, Vendor_ID: s.vendorId, Vendor_Name: s.vendorName || '', Bill_Type: s.type,
      time_entry_ids: s.type === 'hourly' ? s.visitIds.join(',') : '', receipt_ids: s.receiptIds.join(','),
      Flat_Rate: s.type === 'flat' ? r2(s.flat) : '', Truck_Stock: r2(s.truck), Truck_Desc: s.truckDesc || '',
      Total: r2(s.total), Invoice_Description: String(s.description || '').trim(), Notes: String(s.notes || '').trim(),
      increase_reason: String(s.reason || '').trim(),
      estimate_items: s.type === 'flat' ? (s.estDone || []).map(function (d) { return { done: d === true }; }) : [],
      photo_skip: s.skips && s.skips.length ? (s.skips.length === 1 ? s.skips[0] : s.skips) : null,
      photo_check_failed: s.photoCheckFailed === true
    };
    if (s.billId) body.bill_id = s.billId;
    return body;
  }

  // ── listeners ──────────────────────────────────────────────────────────────────────────────
  var listeners = [];
  function onChange(fn) { listeners.push(fn); return function () { listeners = listeners.filter(function (x) { return x !== fn; }); }; }
  function changed(type, wo, opts) {
    var ev = { type: type, wo_id: String(wo && wo.ID) };
    listeners.concat(opts && typeof opts.onChange === 'function' ? [opts.onChange] : []).forEach(function (fn) { try { fn(ev); } catch (e) { report('onChange', e && e.message); } });
  }

  // ── shared bits of markup ──────────────────────────────────────────────────────────────────
  var CSS = '.vi{font-size:15px;line-height:1.45;color:var(--rc-text)}' +
    '.vi label,.vi .vi-l{display:block;font-size:13px;font-weight:600;color:var(--rc-text);letter-spacing:0;text-transform:none;margin:8px 0 4px}' +
    '.vi input,.vi select,.vi textarea{width:100%;font-size:16px;min-height:44px;padding:10px 12px;border:1px solid var(--rc-border);border-radius:8px;background:var(--rc-surface);color:var(--rc-text);font-family:var(--rc-font);box-sizing:border-box}' +
    '.vi textarea{min-height:72px;resize:vertical}.vi input[type=checkbox],.vi input[type=radio]{width:24px;height:24px;min-height:24px;flex:none;margin:0}' +
    '.vi-box{background:var(--rc-surface2);border:1px solid var(--rc-border);border-radius:8px;padding:12px;margin-top:8px}' +
    '.vi-h{font-size:17px;font-weight:700;margin:0 0 4px}.vi-hint{font-size:13px;color:var(--rc-muted)}' +
    '.vi-row{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--rc-border);flex-wrap:wrap}' +
    '.vi-row:last-child{border-bottom:0}.vi-grow{flex:1 1 160px;min-width:0}.vi-strong{font-weight:600}' +
    '.vi-chip{display:inline-block;font-size:13px;font-weight:600;padding:4px 8px;border-radius:8px;max-width:100%}' +
    '.vi-chip--warn{background:var(--rc-warn-bg);color:var(--rc-warn-text)}.vi-chip--ok{background:var(--rc-success-bg);color:var(--rc-success)}' +
    '.vi-chip--info{background:var(--rc-info-bg);color:var(--rc-accent)}.vi-chip--bad{background:var(--rc-danger-bg);color:var(--rc-danger)}' +
    '.vi-red{background:var(--rc-danger-bg);border:2px solid var(--rc-danger);border-radius:8px;padding:12px;margin:8px 0;color:var(--rc-danger)}' +
    '.vi-red div{font-weight:700;font-size:15px;line-height:1.5}.vi-warn{background:var(--rc-warn-bg);border:1px solid var(--rc-warn);border-radius:8px;padding:12px;margin:8px 0;color:var(--rc-warn-text)}' +
    '.vi-ok{background:var(--rc-success-bg);border:1px solid var(--rc-success);border-radius:8px;padding:12px;margin:8px 0;color:var(--rc-success);font-weight:600}' +
    '.vi-err{color:var(--rc-danger);font-size:13px;font-weight:600;margin-top:4px}.vi-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}' +
    '.vi-btns .rc-btn{flex:1 1 140px}.vi-quick{display:flex;flex-wrap:wrap;gap:8px}.vi-quick .rc-btn{flex:1 1 60px;min-width:60px}' +
    '.vi label.vi-pick{display:flex;gap:12px;align-items:center;min-height:44px;padding:8px 0;margin:0;cursor:pointer;font-weight:400;font-size:15px}.vi-pick .vi-strong{white-space:nowrap}' +
    '.vi-sum{display:flex;justify-content:space-between;gap:8px;padding:4px 0}.vi-total{font-size:20px;font-weight:700;border-top:1px solid var(--rc-border);margin-top:8px;padding-top:8px}' +
    '.vi-steps{font-size:13px;color:var(--rc-muted);margin-bottom:8px}.vi-sel{outline:2px solid var(--rc-accent);outline-offset:2px}';
  function ensureCss() {
    var d = E('document') || (typeof document !== 'undefined' ? document : null);
    if (!d || !d.getElementById || d.getElementById('vi-css')) return;
    var st = d.createElement('style'); st.id = 'vi-css'; st.textContent = CSS; (d.head || d.body).appendChild(st);
  }
  function btn(label, act, kind, extra) { return '<button type="button" class="rc-btn rc-btn--' + (kind || 'secondary') + '" data-vi="' + act + '"' + (extra || '') + '>' + esc(label) + '</button>'; }
  function loadingHtml(what) { return '<div class="vi-hint" role="status">' + esc(tf('Loading {what}…', { what: T(what) })) + '</div>'; }
  function errorHtml(msg) { return '<div class="vi-red" role="alert"><div>' + esc(msg) + '</div><div class="vi-btns">' + btn(T('Try again'), 'retry', 'secondary') + '</div></div>'; }
  function q(container, sel) { return container && container.querySelector ? container.querySelector(sel) : null; }
  function val(container, name) { var el = q(container, '[data-f="' + name + '"]'); return el ? String(el.value || '') : ''; }
  function bind(container, handlers) {
    container.onclick = function (ev) {
      var t = ev && ev.target; while (t && t !== container && !(t.getAttribute && t.getAttribute('data-vi'))) t = t.parentNode;
      if (!t || t === container || !t.getAttribute) return;
      var h = handlers[t.getAttribute('data-vi')]; if (h) { if (ev.preventDefault) ev.preventDefault(); h(t, ev); }
    };
  }
  // "Message Brett" (Dec 15 2026, Brett): a text (sms:) plus a Call (tel:) to the number in Config `vendor_contact_sms`, which the Worker puts
  // on each v2 job as contact_sms (blank key = the office default), so the number changes without code. The page keeps the same default.
  var CONTACT_DEFAULT = '+14439617927';
  function contactNumber(wo) {
    var n = String((wo && wo.contact_sms) || '').replace(/[^\d+]/g, '');
    return n.replace(/\D/g, '').length >= 10 ? n : CONTACT_DEFAULT;
  }
  function messageBrettHtml(wo) {
    var num = contactNumber(wo), body = tf('About work order {wo}:', { wo: (wo && wo.ID) || '' }) + ' ';
    return '<a class="rc-btn rc-btn--secondary" style="flex:1 1 140px" href="sms:' + esc(num) + '?body=' + encodeURIComponent(body) + '">' + esc(T('Message Brett')) + '</a>' +
      '<a class="rc-btn rc-btn--ghost" style="flex:0 1 110px" href="tel:' + esc(num) + '">' + esc(T('Call Brett')) + '</a>';
  }

  // ── Visits (no dollar amounts, ever) ───────────────────────────────────────────────────────
  function renderVisits(container, wo, opts) {
    if (!container || !wo) return;
    ensureCss(); opts = opts || {};
    var st = { quick: 0, adding: false, msg: '' };
    container.innerHTML = '<div class="vi">' + loadingHtml('your visits') + '</div>';
    bind(container, { retry: function () { renderVisits(container, wo, opts); } });
    return call('GET', '/time-entries?wo_id=' + encodeURIComponent(wo.ID) + '&vendor_id=' + encodeURIComponent(vendorId())).then(function (entries) {
      if (!Array.isArray(entries)) throw new Error(serverMsg(entries, 'Could not load your visits.'));
      draw(visitRows(entries));
    }).catch(function (e) {
      container.innerHTML = '<div class="vi">' + errorHtml(tf('Could not load your visits: {why}', { why: (e && e.message) || T('no connection') })) + '</div>';
      bind(container, { retry: function () { renderVisits(container, wo, opts); } });
    });

    function draw(rows) {
      var total = rows.reduce(function (t, v) { return t + v.minutes; }, 0);
      var list = rows.map(function (v) {
        var on = v.billed ? '<span class="vi-chip vi-chip--ok">' + esc(T('On an invoice')) + '</span>' : v.billed === null ? '<span class="vi-chip vi-chip--warn">' + esc(T('Not sure if billed')) + '</span>' : '';
        return '<div class="vi-row"><div class="vi-grow"><div class="vi-strong">' + esc(fmtDay(v.day) || v.day) + ' · ' + esc(fmtMinutes(v.minutes)) + ' · ' + esc(typeLabel(v.type)) + '</div>' +
          (v.what ? '<div>' + esc(v.what) + '</div>' : '') + (v.note ? '<div class="vi-hint">' + esc(T('Private note:')) + ' ' + esc(v.note) + '</div>' : '') + on + '</div>' +
          (v.billed === '' ? btn(T('Delete'), 'del', 'ghost', ' data-id="' + esc(v.id) + '" aria-label="' + esc(T('Delete this visit')) + '"') : '') + '</div>';
      }).join('');
      var types = VISIT_TYPES.map(function (x) { return '<option value="' + esc(x) + '">' + esc(typeLabel(x)) + '</option>'; }).join('');
      var quick = QUICK.map(function (q2) { return btn(q2[0], 'quick', st.quick === q2[1] ? 'primary' : 'secondary', ' data-min="' + q2[1] + '" aria-pressed="' + (st.quick === q2[1]) + '"'); }).join('');
      container.innerHTML = '<div class="vi">' +
        '<div class="vi-hint">' + esc(T('Optional: log your time here and it goes into your invoice.')) + '</div>' +
        (rows.length ? '<div class="vi-box">' + list + '<div class="vi-hint" style="margin-top:8px">' + esc(tf('Total time logged: {time}', { time: fmtMinutes(total) })) + '</div></div>'
          : '<div class="vi-hint" style="margin-top:8px">' + esc(T('No visits logged yet.')) + '</div>') +
        (st.adding ? '<div class="vi-box">' +
          '<label for="vi-vt-' + esc(wo.ID) + '">' + esc(T('Visit type')) + '</label><select id="vi-vt-' + esc(wo.ID) + '" data-f="type">' + types + '</select>' +
          '<label for="vi-vd-' + esc(wo.ID) + '">' + esc(T('Date')) + '</label><input type="date" id="vi-vd-' + esc(wo.ID) + '" data-f="date" value="' + today() + '">' +
          '<div class="vi-l">' + esc(T('How long?')) + '</div><div class="vi-quick">' + quick + '</div>' +
          '<div class="vi-hint" style="margin-top:4px">' + esc(T('Or type the start and end time:')) + '</div>' +
          '<div style="display:flex;gap:8px"><input type="time" data-f="start" aria-label="' + esc(T('Start time')) + '"><input type="time" data-f="end" aria-label="' + esc(T('End time')) + '"></div>' +
          '<label for="vi-vw-' + esc(wo.ID) + '">' + esc(T('What did you do? (the customer reads this)')) + '</label><textarea id="vi-vw-' + esc(wo.ID) + '" data-f="what"></textarea>' +
          '<label for="vi-vn-' + esc(wo.ID) + '">' + esc(T('Private note for Ridge Co (optional)')) + '</label><textarea id="vi-vn-' + esc(wo.ID) + '" data-f="note"></textarea>' +
          (st.msg ? '<div class="vi-err" role="alert">' + esc(st.msg) + '</div>' : '') +
          '<div class="vi-btns">' + btn(T('Save visit'), 'save', 'primary') + btn(T('Cancel'), 'cancel', 'ghost') + '</div></div>'
          : '<div class="vi-btns">' + btn(T('+ Add visit'), 'add', 'secondary') + '</div>') +
        '</div>';
      bind(container, {
        add: function () { st.adding = true; st.msg = ''; draw(rows); },
        cancel: function () { st.adding = false; st.msg = ''; draw(rows); },
        quick: function (b) { st.quick = parseInt(b.getAttribute('data-min'), 10) || 0; keep(function () { draw(rows); }); },
        del: function (b) { delVisit(b.getAttribute('data-id'), b); },
        save: function (b) { saveVisit(b, rows); }
      });
    }
    // Redraw without losing what was typed.
    function keep(redraw) {
      var f = {}; ['type', 'date', 'start', 'end', 'what', 'note'].forEach(function (k) { f[k] = val(container, k); });
      redraw();
      ['type', 'date', 'start', 'end', 'what', 'note'].forEach(function (k) { var el = q(container, '[data-f="' + k + '"]'); if (el && f[k]) el.value = f[k]; });
    }
    function saveVisit(b, rows) {
      var date = val(container, 'date') || today(), start = val(container, 'start'), end = val(container, 'end'), what = val(container, 'what').trim();
      var fail = function (m) { st.msg = m; keep(function () { draw(rows); }); };
      if (!(st.quick > 0) && !(start && end)) return fail(T('Tap how long, or type the start and end time.'));
      if (what.length < 3) return fail(T('Write what you did on this visit.'));
      b.disabled = true; b.textContent = T('Saving…');
      call('POST', '/time-entry/add', {
        wo_id: wo.ID, entered_by: sess().vendor_name || 'Vendor', entered_by_id: vendorId(), role: 'vendor', entry_type: val(container, 'type') || 'Labor',
        start_datetime: (start && end) ? date + 'T' + start : null, end_datetime: (start && end) ? date + 'T' + end : null,
        duration_minutes_raw: (start && end) ? null : st.quick, date: date,
        notes: val(container, 'note'), invoice_description: what, billable: 'TRUE', hourly_rate: sess().vendor_rate || '0'
      }).then(function (res) {
        if (!res || !res.success) return fail(serverMsg(res, 'Not saved. Try again.'));
        st.adding = false; st.quick = 0; st.msg = '';
        say(res.duplicate ? T('Already logged. No copy was made.') : T('Visit saved'), 'success');
        changed('visits', wo, opts);
        renderVisits(container, wo, opts);
      }).catch(function () { fail(T('Not saved. Check your signal and try again.')); });
    }
    function delVisit(id, b) {
      var ask = E('rcConfirm');
      var go = function () {
        b.disabled = true;
        call('POST', '/time-entry/delete', { id: id }).then(function (res) {
          if (res && res.error) { b.disabled = false; say(serverMsg(res, 'Not deleted. Try again.'), 'error'); return; }
          changed('visits', wo, opts); renderVisits(container, wo, opts);
        }).catch(function () { b.disabled = false; say(T('Not deleted. Check your signal and try again.'), 'error'); });
      };
      if (typeof ask === 'function') ask({ title: T('Delete this visit?'), okLabel: T('Delete'), danger: true }).then(function (yes) { if (yes) go(); });
      else go();
    }
  }

  // ── Receipts (photo uploads in place; the receipt saves once its photo is up) ─────────────
  var PENDING_KEY = 'rc_vi_pending_receipts';
  var memPending = [];   // used only when this phone cannot store the waiting receipt
  function pendingAll() {
    var st = storageOf();
    if (!st) return memPending.slice();
    try { var v = JSON.parse(st.getItem(PENDING_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { report('pending_read', e && e.message); return memPending.slice(); }
  }
  function pendingPut(list) {
    var st = storageOf();
    if (!st) { memPending = list; return false; }
    try { if (list.length) st.setItem(PENDING_KEY, JSON.stringify(list)); else st.removeItem(PENDING_KEY); return true; }
    catch (e) { report('pending_write', e && e.message); memPending = list; return false; }
  }
  var receiptViews = {};   // wo id -> [{container, wo, opts}] so a receipt that finishes uploading redraws every place it shows
  function redrawReceipts(woId) { (receiptViews[woId] || []).forEach(function (v) { if (v.container && v.container.isConnected !== false) renderReceipts(v.container, v.wo, v.opts); }); }
  function postReceipt(p, fileId, fileUrl) {
    var body = { wo_id: p.wo_id, amount: p.charge, receipt_total: p.total, store: p.store, description: p.desc, date: p.date,
      added_by: sess().vendor_name || 'Vendor', added_by_id: vendorId(), role: 'vendor', payment_source: p.pay };
    if (fileId) { body.source_file_id = fileId; body.source_file_url = fileUrl || ''; body.from_upload_queue = true; }   // the Worker links the queue's gallery row instead of adding a second one
    return call('POST', '/receipt/add', body);
  }
  // A receipt whose photo finished uploading: save it now. Called by the upload queue and by resume().
  function finishPending(p, row) {
    if (p.saving) return;
    p.saving = true;
    postReceipt(p, row.file_id, row.file_url).then(function (res) {
      p.saving = false;
      if (!res || !res.success) { p.err = serverMsg(res, 'Not saved. Try again.'); savePending(p); redrawReceipts(p.wo_id); return; }
      pendingPut(pendingAll().filter(function (x) { return x.upload_id !== p.upload_id; }));
      changed('receipts', { ID: p.wo_id }, null);
      (receiptViews[p.wo_id] || []).forEach(function (v) { if (v.opts && typeof v.opts.onChange === 'function') { try { v.opts.onChange({ type: 'receipts', wo_id: String(p.wo_id) }); } catch (e) { report('onChange', e && e.message); } } });
      redrawReceipts(p.wo_id);
    }).catch(function () { p.saving = false; p.err = T('Not saved. Check your signal and try again.'); savePending(p); redrawReceipts(p.wo_id); });
  }
  function savePending(p) { var all = pendingAll().filter(function (x) { return x.upload_id !== p.upload_id; }); all.push(p); pendingPut(all); }
  var resumed = false;
  function resume() {
    var up = E('RCUpload');
    if (!up || resumed) return;
    resumed = true;
    up.onChange(function (ev) {
      if (!ev || !ev.row) return;
      var p = pendingAll().filter(function (x) { return x.upload_id === ev.row.id; })[0];
      if (!p) return;
      if (ev.type === 'done' && ev.row.file_id) finishPending(p, ev.row);
      else if (ev.type === 'failed') redrawReceipts(p.wo_id);
    });
    pendingAll().forEach(function (p) {   // finished while the page was closed
      var row = (up.list({ id: p.upload_id }) || [])[0];
      if (row && row.state === 'done' && row.file_id) finishPending(p, row);
    });
  }
  function renderReceipts(container, wo, opts) {
    if (!container || !wo) return;
    ensureCss(); opts = opts || {};
    var views = receiptViews[wo.ID] = (receiptViews[wo.ID] || []).filter(function (v) { return v.container !== container; });
    views.push({ container: container, wo: wo, opts: opts });
    resume();
    var st = { adding: false, pay: 'company_card', msg: '', file: null };
    container.innerHTML = '<div class="vi">' + loadingHtml('your receipts') + '</div>';
    bind(container, { retry: function () { renderReceipts(container, wo, opts); } });
    return Promise.all([
      call('GET', '/receipts?wo_id=' + encodeURIComponent(wo.ID) + '&vendor_id=' + encodeURIComponent(vendorId())),
      call('GET', '/vendor-bills?wo_id=' + encodeURIComponent(wo.ID) + '&vendor_id=' + encodeURIComponent(vendorId()))
    ]).then(function (r) {
      if (!Array.isArray(r[0])) throw new Error(serverMsg(r[0], 'Could not load your receipts.'));
      if (!Array.isArray(r[1])) throw new Error(serverMsg(r[1], 'Could not load your invoices.'));
      draw(r[0].filter(function (x) { return !isOff(x); }), takenReceipts(r[1], ''));
    }).catch(function (e) {
      container.innerHTML = '<div class="vi">' + errorHtml(tf('Could not load your receipts: {why}', { why: (e && e.message) || T('no connection') })) + '</div>';
      bind(container, { retry: function () { renderReceipts(container, wo, opts); } });
    });

    function draw(rows, taken) {
      var up = E('RCUpload');
      var waiting = pendingAll().filter(function (p) { return String(p.wo_id) === String(wo.ID); }).map(function (p) {
        var row = up ? (up.list({ id: p.upload_id }) || [])[0] : null, failed = row && row.state === 'failed';
        return '<div class="vi-row"><div class="vi-grow"><div class="vi-strong">' + esc(tf('{charge} of a {total} receipt', { charge: money(p.charge), total: money(p.total) })) + (p.store ? ' · ' + esc(p.store) : '') + '</div>' +
          '<span class="vi-chip ' + (failed || p.err ? 'vi-chip--bad' : 'vi-chip--warn') + '">' + esc(failed ? T('Photo did not upload') : p.err ? p.err : T('Photo uploading. The receipt saves when the photo is up.')) + '</span></div>' +
          ((failed || p.err) ? btn(T('Try again'), 'pretry', 'secondary', ' data-id="' + esc(p.upload_id) + '"') + btn(T('Save without the photo'), 'pnophoto', 'ghost', ' data-id="' + esc(p.upload_id) + '"') : '') + '</div>';
      }).join('');
      var list = rows.map(function (r) {
        var own = receiptPay(r) === 'reimburse', photo = receiptHasPhoto(r), onBill = taken[String(r.ID)];
        var tot = parseFloat(r.Receipt_Total) > 0 ? tf('{charge} of a {total} receipt', { charge: money(r.Amount), total: money(r.Receipt_Total) }) : money(r.Amount);
        return '<div class="vi-row"><div class="vi-grow"><div class="vi-strong">' + esc(tot) + (r.Store ? ' · ' + esc(r.Store) : '') + '</div>' +
          (r.Description ? '<div>' + esc(r.Description) + '</div>' : '') +
          '<span class="vi-chip ' + (own ? 'vi-chip--warn' : 'vi-chip--ok') + '">' + esc(own ? T('My own money') : T('Ridge Co card')) + '</span> ' +
          (photo ? '<span class="vi-chip vi-chip--info">' + esc(T('Photo attached')) + '</span>' : (own ? '<span class="vi-chip vi-chip--bad">' + esc(T('No photo: needed to pay you back')) + '</span>' : '<span class="vi-chip vi-chip--info">' + esc(T('No photo')) + '</span>')) +
          (onBill ? ' <span class="vi-chip vi-chip--ok">' + esc(T('On an invoice')) + '</span>' : '') + '</div>' +
          (onBill ? '' : btn(T('Delete'), 'del', 'ghost', ' data-id="' + esc(r.ID) + '" aria-label="' + esc(T('Delete this receipt')) + '"')) + '</div>';
      }).join('');
      var cardOn = st.pay === 'company_card';
      container.innerHTML = '<div class="vi">' +
        (opts.formOnly ? (waiting ? '<div class="vi-box">' + waiting + '</div>' : '') : (list || waiting) ? '<div class="vi-box">' + waiting + list + '</div>' : '<div class="vi-hint" style="margin-top:8px">' + esc(T('No receipts yet.')) + '</div>') +
        (st.adding ? '<div class="vi-box">' +
          '<div class="vi-l">' + esc(T('Receipt photo')) + '</div>' +
          '<button type="button" class="rc-btn rc-btn--secondary" data-vi="pick" style="width:100%">' + esc(st.file ? tf('Photo picked: {name}', { name: st.file.name }) : T('Take or pick the receipt photo')) + '</button>' +
          '<input type="file" accept="image/*,application/pdf" data-f="photo" style="display:none">' +
          '<label for="vi-rs-' + esc(wo.ID) + '">' + esc(T('Store')) + '</label><input type="text" id="vi-rs-' + esc(wo.ID) + '" data-f="store">' +
          '<label for="vi-rt-' + esc(wo.ID) + '">' + esc(T('Receipt total $')) + '</label><input type="number" inputmode="decimal" step="0.01" min="0" id="vi-rt-' + esc(wo.ID) + '" data-f="total">' +
          '<label for="vi-rc-' + esc(wo.ID) + '">' + esc(T('Charge to this job $')) + '</label><input type="number" inputmode="decimal" step="0.01" min="0" id="vi-rc-' + esc(wo.ID) + '" data-f="charge">' +
          '<div class="vi-hint">' + esc(T('Leave it the same as the receipt total unless part of the receipt was for another job.')) + '</div>' +
          '<label for="vi-rd-' + esc(wo.ID) + '">' + esc(T('What did you buy? (optional)')) + '</label><input type="text" id="vi-rd-' + esc(wo.ID) + '" data-f="desc">' +
          '<label for="vi-rdt-' + esc(wo.ID) + '">' + esc(T('Date')) + '</label><input type="date" id="vi-rdt-' + esc(wo.ID) + '" data-f="date" value="' + today() + '">' +
          '<div class="vi-l">' + esc(T('Who paid?')) + '</div><div class="vi-btns">' +
            btn(T('Ridge Co card'), 'pay', cardOn ? 'primary' : 'secondary', ' data-pay="company_card" aria-pressed="' + cardOn + '"') +
            btn(T('My own money'), 'pay', !cardOn ? 'primary' : 'secondary', ' data-pay="vendor_reimburse" aria-pressed="' + (!cardOn) + '"') + '</div>' +
          (st.msg ? '<div class="vi-err" role="alert">' + esc(st.msg) + '</div>' : '') +
          '<div class="vi-btns">' + btn(T('Save receipt'), 'save', 'primary') + btn(T('Cancel'), 'cancel', 'ghost') + '</div></div>'
          : '<div class="vi-btns">' + btn(T('+ Add receipt'), 'add', 'secondary') + '</div>') +
        '</div>';
      var fi = q(container, '[data-f="photo"]');
      if (fi) fi.onchange = function () { st.file = fi.files && fi.files[0] ? fi.files[0] : null; keep(function () { draw(rows, taken); }); };
      bind(container, {
        add: function () { st.adding = true; st.msg = ''; draw(rows, taken); },
        cancel: function () { st.adding = false; st.file = null; st.msg = ''; draw(rows, taken); },
        pick: function () { var f = q(container, '[data-f="photo"]'); if (f) f.click(); },
        pay: function (b) { st.pay = b.getAttribute('data-pay'); keep(function () { draw(rows, taken); }); },
        del: function (b) { delReceipt(b.getAttribute('data-id'), b); },
        save: function (b) { saveReceipt(b, rows, taken); },
        pretry: function (b) { var id = b.getAttribute('data-id'), u = E('RCUpload'), p = pendingAll().filter(function (x) { return x.upload_id === id; })[0]; if (!p) return; p.err = ''; savePending(p); var row = u ? (u.list({ id: id }) || [])[0] : null; if (row && row.state === 'done' && row.file_id) finishPending(p, row); else if (u) u.retry(id); draw(rows, taken); },
        pnophoto: function (b) { var id = b.getAttribute('data-id'), p = pendingAll().filter(function (x) { return x.upload_id === id; })[0]; if (p) finishPending(p, { file_id: '', file_url: '' }); }
      });
    }
    function keep(redraw) {
      var f = {}; ['store', 'total', 'charge', 'desc', 'date'].forEach(function (k) { f[k] = val(container, k); });
      redraw();
      ['store', 'total', 'charge', 'desc', 'date'].forEach(function (k) { var el = q(container, '[data-f="' + k + '"]'); if (el && f[k]) el.value = f[k]; });
    }
    function saveReceipt(b, rows, taken) {
      var p = { wo_id: String(wo.ID), store: val(container, 'store').trim(), total: val(container, 'total'), charge: val(container, 'charge') || val(container, 'total'),
        desc: val(container, 'desc').trim(), date: val(container, 'date') || today(), pay: st.pay };
      var errs = checkReceiptForm(p);
      var fail = function (m) { st.msg = m; keep(function () { draw(rows, taken); }); };
      if (errs.length) return fail(T({ total: 'Enter the receipt total.', charge: 'Enter what to charge to this job.', over: 'The amount charged to this job cannot be more than the receipt total.' }[errs[0]]));
      b.disabled = true; b.textContent = T('Saving…');
      if (!st.file) {
        return postReceipt(p, '', '').then(function (res) {
          if (!res || !res.success) { b.disabled = false; return fail(serverMsg(res, 'Not saved. Try again.')); }
          st.adding = false; st.msg = '';
          say(res.duplicate ? T('Already added. No copy was made.') : T('Receipt saved'), 'success');
          changed('receipts', wo, opts); renderReceipts(container, wo, opts);
        }).catch(function () { b.disabled = false; fail(T('Not saved. Check your signal and try again.')); });
      }
      var up = E('RCUpload');
      if (!up) { b.disabled = false; return fail(T('The photo upload tool did not load. Reload the page, or save the receipt without the photo.')); }
      up.enqueue([st.file], { record_type: 'wo', record_id: String(wo.ID), file_type: 'receipt', uploader_role: 'vendor', uploader_id: vendorId(), property: wo.property_address || '', label: String(wo.ID) })
        .then(function (made) {
          var row = made && made[0];
          if (!row) throw new Error('no upload row');
          p.upload_id = row.id;
          var stored = pendingPut(pendingAll().concat([p]));
          st.adding = false; st.file = null; st.msg = '';
          say(stored ? T('Receipt saved on this phone. It is sent when the photo finishes uploading.') : T('Stay on this page until the photo finishes uploading. This phone cannot hold the receipt.'), stored ? 'success' : 'error');
          renderReceipts(container, wo, opts);
        }).catch(function (e) { b.disabled = false; report('receipt_enqueue', e && e.message); fail(T('Could not save this photo. Pick it again.')); });
    }
    function delReceipt(id, b) {
      var ask = E('rcConfirm');
      var go = function () {
        b.disabled = true;
        call('POST', '/receipt/delete', { id: id }).then(function (res) {
          if (res && res.error) { b.disabled = false; say(serverMsg(res, 'Not deleted. Try again.'), 'error'); return; }
          changed('receipts', wo, opts); renderReceipts(container, wo, opts);
        }).catch(function () { b.disabled = false; say(T('Not deleted. Check your signal and try again.'), 'error'); });
      };
      if (typeof ask === 'function') ask({ title: T('Delete this receipt?'), okLabel: T('Delete'), danger: true }).then(function (yes) { if (yes) go(); });
      else go();
    }
  }

  // ── Truck stock (on this phone until the invoice is sent) ──────────────────────────────────
  function renderTruckStock(container, wo, opts) {
    if (!container || !wo) return;
    ensureCss(); opts = opts || {};
    var key = truckKey(vendorId(), wo.ID), st = { adding: false, msg: '' };
    draw();
    function draw() {
      var got = truckLoad(key);
      if (!got.ok) {
        container.innerHTML = '<div class="vi"><div class="vi-warn">' + esc(T('This phone cannot hold truck stock until you send the invoice. Type it in step 3 of the invoice instead.')) + '</div></div>';
        return;
      }
      var list = got.items.map(function (x) {
        return '<div class="vi-row"><div class="vi-grow"><div class="vi-strong">' + esc(x.desc) + ' · ' + esc(money(x.amount)) + '</div>' +
          '<span class="vi-chip vi-chip--warn">' + esc(T('Not sent yet: on this phone only')) + '</span></div>' +
          btn(T('Delete'), 'del', 'ghost', ' data-id="' + esc(x.id) + '" aria-label="' + esc(T('Delete this truck stock')) + '"') + '</div>';
      }).join('');
      container.innerHTML = '<div class="vi">' +
        '<div class="vi-hint">' + esc(T('Truck stock: material you used from your own truck. It goes on your invoice.')) + '</div>' +
        (list ? '<div class="vi-box">' + list + '</div>' : '') +
        (st.adding ? '<div class="vi-box">' +
          '<label for="vi-td-' + esc(wo.ID) + '">' + esc(T('What did you use?')) + '</label><input type="text" id="vi-td-' + esc(wo.ID) + '" data-f="tdesc">' +
          '<label for="vi-ta-' + esc(wo.ID) + '">' + esc(T('Amount $')) + '</label><input type="number" inputmode="decimal" step="0.01" min="0" id="vi-ta-' + esc(wo.ID) + '" data-f="tamt">' +
          (st.msg ? '<div class="vi-err" role="alert">' + esc(st.msg) + '</div>' : '') +
          '<div class="vi-btns">' + btn(T('Save truck stock'), 'save', 'primary') + btn(T('Cancel'), 'cancel', 'ghost') + '</div></div>'
          : '<div class="vi-btns">' + btn(T('+ Add truck stock'), 'add', 'secondary') + '</div>') +
        '</div>';
      bind(container, {
        add: function () { st.adding = true; st.msg = ''; draw(); },
        cancel: function () { st.adding = false; st.msg = ''; draw(); },
        save: function () {
          var d = val(container, 'tdesc').trim(), a = parseFloat(val(container, 'tamt'));
          if (d.length < 2 || !(a > 0)) { var keepD = d, keepA = val(container, 'tamt'); st.msg = T('Write what you used and the amount.'); draw(); var e1 = q(container, '[data-f="tdesc"]'), e2 = q(container, '[data-f="tamt"]'); if (e1) e1.value = keepD; if (e2) e2.value = keepA; return; }
          var items = truckLoad(key).items.concat([{ id: 't' + Date.now().toString(36), desc: d, amount: r2(a), at: new Date().toISOString() }]);
          if (!truckSave(key, items)) { st.msg = T('Not saved: this phone could not store it. Type it in step 3 of the invoice instead.'); draw(); return; }
          st.adding = false; st.msg = ''; changed('truck', wo, opts); draw();
        },
        del: function (b) { var id = b.getAttribute('data-id'); truckSave(key, truckLoad(key).items.filter(function (x) { return x.id !== id; })); changed('truck', wo, opts); draw(); }
      });
    }
  }

  // ── What the card says about a sent v2 invoice ─────────────────────────────────────────────
  function renderBillState(container, bills, wo, opts) {
    if (!container) return;
    ensureCss(); opts = opts || {};
    var live = (bills || []).filter(function (b) { return !isOff(b) && billPhase(b) !== 'old'; });
    if (!live.length) { container.innerHTML = ''; return; }
    container.innerHTML = '<div class="vi">' + live.map(function (b) {
      var ph = billPhase(b), head = '', body = '', acts = '';
      if (ph === 'waiting') {
        head = '<span class="vi-chip vi-chip--warn">' + esc(T('Waiting on Brett')) + '</span>';
        body = '<div class="vi-hint">' + esc(T('Brett will look at this invoice before it is paid. You will get a text when he decides.')) + '</div>';
        acts = messageBrettHtml(wo);
      } else if (ph === 'declined') {
        head = '<span class="vi-chip vi-chip--bad">' + esc(T('Declined')) + '</span>';
        body = '<div class="vi-red"><div>' + esc(tf('Declined: {note}', { note: b.Review_Note || '' })) + '</div></div>';
        acts = btn(T('Edit and send again'), 'edit', 'primary', ' data-id="' + esc(b.ID) + '"') + btn(T('Withdraw'), 'withdraw', 'danger', ' data-id="' + esc(b.ID) + '"');
      } else if (ph === 'locked') {
        head = '<span class="vi-chip vi-chip--ok">' + esc(T('Approved')) + '</span>';
        body = '<div class="vi-hint">' + esc(T('Message Brett to change this.')) + '</div>';
        acts = messageBrettHtml(wo);
      } else {
        head = '<span class="vi-chip vi-chip--info">' + esc(T('Invoice sent')) + '</span>';
        acts = btn(T('Edit invoice'), 'edit', 'secondary', ' data-id="' + esc(b.ID) + '"');
      }
      return '<div class="vi-box"><div class="vi-sum"><span>' + head + '</span><span class="vi-strong">' + esc(money(b.Total)) + '</span></div>' + body +
        '<div class="vi-btns">' + acts + '</div></div>';
    }).join('') + '</div>';
    bind(container, {
      edit: function (b) { var bill = live.filter(function (x) { return String(x.ID) === b.getAttribute('data-id'); })[0]; if (bill) openCreate(wo, { bill: bill, onChange: opts.onChange }); },
      withdraw: function (b) {
        var id = b.getAttribute('data-id'), ask = E('rcConfirm');
        var go = function () {
          b.disabled = true;
          call('POST', '/vendor-bill/withdraw', { bill_id: id, WO_ID: wo.ID, Vendor_ID: vendorId() }).then(function (res) {
            if (!res || !res.success) { b.disabled = false; say(serverMsg(res, 'Not withdrawn. Try again.'), 'error'); return; }
            say(T('Invoice withdrawn. Your hours and receipts are free to use again.'), 'success');
            changed('bill', wo, opts);
          }).catch(function () { b.disabled = false; say(T('Not withdrawn. Check your signal and try again.'), 'error'); });
        };
        if (typeof ask === 'function') ask({ title: T('Withdraw this invoice?'), message: T('The invoice is taken back. Your visits and receipts can go on a new invoice.'), okLabel: T('Withdraw'), danger: true }).then(function (yes) { if (yes) go(); });
        else go();
      }
    });
  }

  // ── Create invoice: 4 steps in one sheet ───────────────────────────────────────────────────
  function openCreate(wo, opts) {
    opts = opts || {};
    ensureCss();
    var sheetFn = E('rcSheet'), d = E('document') || document;
    var editing = opts.bill || null;
    var s = {
      step: 1, wo: wo, type: editing ? String(editing.Bill_Type || 'hourly').toLowerCase() : '', data: null, loadErr: '',
      pickedVisits: null, pickedReceipts: null, estDone: [], flat: '', reason: editing ? String(editing.Increase_Reason || '') : '',
      skips: {}, skipOpen: '', photoTries: 0, photoCheckFailed: false, description: editing ? ownText(editing.Invoice_Description) : '', notes: editing ? String(editing.Notes || '') : '',
      truckManual: { desc: editing ? ownText(editing.Truck_Desc) : '', amount: editing ? String(parseFloat(editing.Truck_Stock) > 0 ? r2(editing.Truck_Stock) : '') : '' },
      sending: false, result: null, serverMissing: null, msg: '', draftMsg: '', draftBad: false, draftBusy: false, draftTried: false
    };
    if (editing) {
      var oldSk = []; try { var j = JSON.parse(editing.Photo_Skip_JSON || '[]'); oldSk = Array.isArray(j) ? j : (j ? [j] : []); } catch (e) { oldSk = []; }   // silent-ok: a bad old value only means the vendor picks the skip again
      oldSk.forEach(function (x) { if (x && (x.side === 'before' || x.side === 'after') && x.source !== 'wo') s.skips[x.side] = { side: x.side, reason: x.reason, note: x.note }; });
      if (s.type === 'flat') s.flat = String(r2(editing.Flat_Rate));
    }
    var body = d.createElement('div'); body.className = 'vi';
    var title = editing ? T('Edit your invoice') : T('Create invoice');
    var sh = typeof sheetFn === 'function' ? sheetFn({ title: title, body: body }) : null;
    if (!sh) { report('openCreate', 'rcSheet is missing'); say(T('The invoice screen could not open. Reload the page.'), 'error'); return null; }
    load();
    return { el: body, close: sh.close, state: s };

    function load() {
      s.data = null; s.loadErr = ''; draw();
      var vid = vendorId(), w = encodeURIComponent(wo.ID);
      Promise.all([
        call('GET', '/time-entries?wo_id=' + w + '&vendor_id=' + encodeURIComponent(vid)),
        call('GET', '/receipts?wo_id=' + w + '&vendor_id=' + encodeURIComponent(vid)),
        call('GET', '/vendor-bills?wo_id=' + w + '&vendor_id=' + encodeURIComponent(vid)),
        wo.is_helper ? Promise.resolve([]) : call('GET', '/estimates?wo_id=' + w)   // Dec 18 2026: a helper never reads the estimate (the Worker refuses it)
      ]).then(function (r) {
        var names = ['your visits', 'your receipts', 'your invoices', 'the estimate'];
        for (var i = 0; i < 4; i++) if (!Array.isArray(r[i])) throw new Error(tf('Could not load {what}.', { what: T(names[i]) }) + ' ' + serverMsg(r[i], ''));
        s.data = { entries: r[0], receipts: r[1].filter(function (x) { return !isOff(x); }), bills: r[2], estimates: r[3], photos: undefined };
        var est = newestApproved(s.data.estimates, wo.ID), lines = estimateLines(est);
        if (editing && editing.Estimate_Items_JSON) { try { var ei = JSON.parse(editing.Estimate_Items_JSON); if (Array.isArray(ei)) s.estDone = ei.map(function (x) { return !!(x && x.done); }); } catch (e) { s.estDone = []; } }   // silent-ok: ticks start empty and the vendor ticks again
        if (s.estDone.length !== lines.length) s.estDone = lines.map(function (_, i) { return !!s.estDone[i]; });
        if (s.flat === '' && est) s.flat = String(estimateTotal(est));
        var editId = editing ? String(editing.ID) : '';
        // New invoice: every free visit starts ticked. Edit: the visits already on this invoice start ticked.
        s.pickedVisits = freeVisits(s.data.entries, editId).filter(function (v) { return editing ? v.billed === editId : true; }).map(function (v) { return v.id; });
        var taken = takenReceipts(s.data.bills, editId);
        var inBill = editing ? (function () { var ids = idList(editing.Receipt_IDs); try { (JSON.parse(editing.Receipts_JSON || '[]') || []).forEach(function (x) { if (x && x.id && ids.indexOf(String(x.id)) < 0) ids.push(String(x.id)); }); } catch (e) { ids = ids.slice(); } return ids; })() : null;   // silent-ok: an unreadable old list means the vendor re-ticks receipts
        s.pickedReceipts = s.data.receipts.filter(function (x) { return !taken[String(x.ID)] && (!inBill || inBill.indexOf(String(x.ID)) >= 0); }).map(function (x) { return String(x.ID); });
        loadPhotos(); openDraft();
      }).catch(function (e) { s.loadErr = (e && e.message) || T('no connection'); draw(); });
    }
    // Drafts (Dec 28 2026, rc-bill-draft.js): keep the unfinished invoice, open it again on any device. Only for a new invoice, never for one already sent.
    function openDraft() {
      var D = E('RCBillDraft'); if (editing || !D || !wo.bill_draft_at || s.draftTried) return;
      s.draftTried = true; s.draftBad = false; s.draftMsg = T('Opening your saved draft…'); draw();
      D.load(wo.ID, vendorId()).then(function (r) {
        s.draftMsg = ''; if (!r.draft) { wo.bill_draft_at = ''; draw(); return; }
        var d = r.draft, free = freeVisits(s.data.entries, '').map(function (v) { return v.id; }), taken = takenReceipts(s.data.bills, '');
        if (d.type) s.type = d.type === 'flat' ? 'flat' : 'hourly';
        if (Array.isArray(d.visits)) s.pickedVisits = free.filter(function (id) { return d.visits.map(String).indexOf(String(id)) >= 0; });
        if (Array.isArray(d.receipt_ids)) s.pickedReceipts = s.data.receipts.map(function (x) { return String(x.ID); }).filter(function (id) { return !taken[id] && d.receipt_ids.map(String).indexOf(id) >= 0; });
        if (Array.isArray(d.est_done) && d.est_done.length === s.estDone.length) s.estDone = d.est_done.map(Boolean);
        if (d.flat) s.flat = String(d.flat);
        s.description = d.desc || s.description; s.notes = d.notes || s.notes; s.reason = d.reason || s.reason;
        (Array.isArray(d.skips) ? d.skips : []).forEach(function (x) { if (x && (x.side === 'before' || x.side === 'after')) s.skips[x.side] = { side: x.side, reason: x.reason, note: x.note }; });
        var got = truckLoad(truckKey(vendorId(), wo.ID));
        if (got.ok && !got.items.length && (r2(d.truck) > 0 || d.truck_desc)) truckSave(truckKey(vendorId(), wo.ID), [{ desc: String(d.truck_desc || ''), amount: r2(d.truck) }]);   // truck stock lives on the phone; bring it over
        else if (!got.ok) s.truckManual = { desc: String(d.truck_desc || ''), amount: String(d.truck || '') };
        s.draftMsg = T('Your saved draft is filled in. It has not been sent.'); draw();
      }).catch(function (e) { s.draftTried = false; s.draftBad = true; s.draftMsg = (e && e.message) || T('Your saved draft could not be read.'); draw(); });
    }
    function draftHtml() {
      if (editing || !E('RCBillDraft')) return '';
      return (s.draftMsg ? '<div class="' + (s.draftBad ? 'vi-red' : 'vi-ok') + '" role="status"><div>' + esc(s.draftMsg) + '</div>' + (s.draftBad && wo.bill_draft_at && !s.draftTried ? '<div class="vi-btns">' + btn(T('Try again'), 'draftretry', 'secondary') + '</div>' : '') + '</div>' : '') +
        '<div class="vi-btns">' + btn(s.draftBusy ? T('Saving…') : T('Save draft'), 'draft', 'secondary', s.draftBusy ? ' disabled' : '') + '</div>';
    }
    function saveDraft() {
      var D = E('RCBillDraft'); if (!D || editing || s.draftBusy) return;
      var tr = truck();
      s.draftBusy = true; s.draftMsg = ''; draw();
      D.save(wo.ID, vendorId(), { type: s.type, flat: s.type === 'flat' ? s.flat : '', truck: tr.amount ? String(tr.amount) : '', truck_desc: tr.desc, desc: s.description, notes: s.notes, reason: s.reason,
        visits: s.pickedVisits.length ? s.pickedVisits : ['none'], receipt_ids: s.pickedReceipts.length ? s.pickedReceipts : ['none'], est_done: s.estDone, skips: ['before', 'after'].map(function (k) { return s.skips[k]; }).filter(Boolean) }).then(function (r) {
        s.draftBusy = false;
        if (!r) { s.draftBad = true; s.draftMsg = T('Not saved: the newer draft was kept. Close this window and open it again to see it.'); draw(); return; }
        wo.bill_draft_at = r.saved_at; s.draftTried = true; s.draftBad = false; s.draftMsg = '✓ ' + T('Draft saved. It has NOT been sent. Come back to it on any phone or computer.');
        var mark = E('billDraftMark'); if (typeof mark === 'function') mark(wo.ID, r.saved_at);
        draw();
      }).catch(function (e) { s.draftBusy = false; s.draftBad = true; s.draftMsg = (e && e.message) || T('The draft was NOT saved. Keep this screen open and try again.'); draw(); });
    }
    // What still stops this invoice from being sent (step 1's list). A draft may be written before these are done; sending may not.
    function notReady() { var ps = photoState(); return !isDone() || openChecklist() > 0 || !!ps.loading || (ps.missing || []).length > 0; }
    function loadPhotos() {
      call('GET', '/attachments?wo_id=' + encodeURIComponent(wo.ID)).then(function (items) {
        if (!Array.isArray(items)) throw new Error('unreadable');
        var live = items.filter(function (f) { return !isOff(f); });
        s.data.photos = { before: live.filter(function (f) { return String(f.File_Type || '').toLowerCase() === 'before'; }).length, after: live.filter(function (f) { return String(f.File_Type || '').toLowerCase() === 'after'; }).length };
        draw();
      }).catch(function () { s.photoTries++; s.data.photos = null; draw(); });
    }
    // ── state the steps share ──
    function jo() { return E('JobOrder'); }
    function readSkips() { var J = jo(), list = ['before', 'after'].map(function (k) { return s.skips[k]; }).filter(Boolean); return J && J.readPhotoSkips ? J.readPhotoSkips(wo, list) : { before: s.skips.before || null, after: s.skips.after || null, invalid: false }; }
    function photoState() {
      if (wo.is_helper) return { missing: [], bothSkipped: false };   // Dec 18 2026: photos are optional for a helper (the Worker agrees)
      var p = s.data && s.data.photos;
      if (p === undefined) return { loading: true, missing: [], bothSkipped: false };
      if (p === null) return { unreadable: true, missing: s.photoCheckFailed ? [] : ['photos_unreadable'], bothSkipped: false };
      var J = jo(), rule = J && J.photoRule ? J.photoRule(p, readSkips()) : { missing: [], bothSkipped: false };
      return { missing: rule.missing, bothSkipped: rule.bothSkipped, counts: p };
    }
    function isDone() { var W = E('WOStatus'); return !!wo.is_helper || !W || W.inSet('DONE_THROUGH_PAID', wo.Status); }   // Dec 18 2026: no Complete-first rule for a helper
    function openChecklist() { if (wo.is_helper) return 0; return openChecklistAll(); }   // Dec 18 2026: no checklist rule for a helper
    function openChecklistAll() { var items = []; try { items = JSON.parse(wo.Checklist || '[]') || []; } catch (e) { items = []; } return items.filter(function (it) { return it && !it.done && !it.code; }).length; }   // silent-ok: an unreadable checklist reads as none here; the server re-checks it before the invoice saves
    function picked() {
      var visits = freeVisits(s.data.entries, editing ? editing.ID : '').filter(function (v) { return s.pickedVisits.indexOf(v.id) >= 0; });
      var entries = s.data.entries.filter(function (e) { return visits.some(function (v) { return v.id === String(e.ID); }); });
      var receipts = s.data.receipts.filter(function (x) { return s.pickedReceipts.indexOf(String(x.ID)) >= 0; });
      return { visits: visits, entries: entries, receipts: receipts };
    }
    function truck() {
      var got = truckLoad(truckKey(vendorId(), wo.ID));
      if (editing || !got.ok) return { items: [], amount: r2(s.truckManual.amount), desc: String(s.truckManual.desc || '').trim(), device: got.ok && !editing };
      return { items: got.items, amount: truckSum(got.items), desc: truckDesc(got.items), device: true };
    }
    function totals() {
      var p = picked(), tr = truck(), est = newestApproved(s.data.estimates, wo.ID);
      var c = computeTotals({ type: s.type, entries: p.entries, receipts: p.receipts, vendorRate: sess().vendor_rate, flat: s.flat, truck: tr.amount });
      var ceiling = ceilingFor(wo, s.data.estimates), ps = photoState();
      return { c: c, p: p, tr: tr, est: est, estTotal: estimateTotal(est), lines: estimateLines(est), ceiling: ceiling,
        reasons: reviewReasons({ type: s.type, flat: s.flat, estTotal: estimateTotal(est), receipts: p.receipts, ceiling: ceiling, total: c.total, bothSkipped: ps.bothSkipped }) };
    }
    function stepHead() { return '<div class="vi-steps">' + esc(tf('Step {n} of 4', { n: s.step })) + '</div>'; }
    function draw() {
      if (s.result) return drawResult();
      if (s.loadErr) { body.innerHTML = errorHtml(tf('Could not open the invoice: {why}', { why: s.loadErr })); bind(body, { retry: load }); return; }
      if (!s.data) { body.innerHTML = loadingHtml('your job log'); return; }
      ({ 1: step1, 2: step2, 3: step3, 4: step4 })[s.step]();
    }
    function keepTyping(fields, redraw) { var f = {}; fields.forEach(function (k) { f[k] = val(body, k); }); redraw(); fields.forEach(function (k) { var el = q(body, '[data-f="' + k + '"]'); if (el && f[k]) el.value = f[k]; }); }

    // Step 1: Are you done?
    function step1() {
      var lines = [], ps = photoState(), n = openChecklist(), done = isDone();
      if (!done) lines.push('<div>✗ ' + esc(T('Mark the job Complete first')) + '</div><div class="vi-btns">' + btn(T('Mark the job Complete now'), 'complete', 'primary') + '</div>');
      if (n) lines.push('<div>✗ ' + esc(tf('{n} checklist items are not checked off. Check them off on the job, then save the checklist.', { n: n })) + '</div>');
      var skipForm = function (side) {
        var J = jo(), reasons = (J && J.SKIP_REASONS) || [];
        if (s.skipOpen !== side) return '<div class="vi-btns">' + btn(side === 'before' ? T('Skip the before photo') : T('Skip the after photo'), 'skipopen', 'secondary', ' data-side="' + side + '"') + '</div>';
        return '<div class="vi-box" style="color:var(--rc-text)"><div class="vi-l">' + esc(side === 'before' ? T('Why is there no before photo?') : T('Why is there no after photo?')) + '</div>' +
          reasons.map(function (r) { return '<label class="vi-pick"><input type="radio" name="vi-skip-' + side + '" value="' + esc(r.code) + '" data-f="skipr"><span>' + esc(T(r.en)) + '</span></label>'; }).join('') +
          '<label for="vi-skn-' + side + '">' + esc(T('A short note for Brett')) + '</label><textarea id="vi-skn-' + side + '" data-f="skipn"></textarea>' +
          (s.msg ? '<div class="vi-err" role="alert">' + esc(s.msg) + '</div>' : '') +
          '<div class="vi-btns">' + btn(T('Save the reason'), 'skipsave', 'primary', ' data-side="' + side + '"') + btn(T('Cancel'), 'skipcancel', 'ghost') + '</div></div>';
      };
      if (ps.loading) lines.push('<div>' + esc(T('Checking your photos…')) + '</div>');
      else if (ps.unreadable && !s.photoCheckFailed) {
        lines.push('<div>✗ ' + esc(T('We could not read your photos.')) + '</div><div class="vi-btns">' + btn(T('Try again'), 'photoretry', 'secondary') +
          (s.photoTries >= 2 ? btn(T('Send anyway (Brett will see the photos were not checked)'), 'photoanyway', 'danger') : '') + '</div>');
      } else if (!ps.unreadable) {
        photoSidesToFix(ps.missing, readSkips()).forEach(function (side) {
          lines.push('<div>✗ ' + esc(side === 'before' ? T('Add at least 1 BEFORE photo, or skip it with a reason') : T('Add at least 1 AFTER photo, or skip it with a reason')) + '</div>' + skipForm(side));
        });
      }
      var skipped = ['before', 'after'].filter(function (k) { return s.skips[k]; }).map(function (k) {
        return '<div class="vi-row"><div class="vi-grow">' + esc(k === 'before' ? T('Before photo skipped:') : T('After photo skipped:')) + ' ' + esc(T((jo() && jo().skipReasonLabel ? jo().skipReasonLabel(s.skips[k].reason) : s.skips[k].reason))) + ' · ' + esc(s.skips[k].note) + '</div>' +
          btn(T('Undo'), 'skipundo', 'ghost', ' data-side="' + k + '"') + '</div>';
      }).join('');
      body.innerHTML = stepHead() + '<div class="vi-h">' + esc(T('Are you done?')) + '</div>' +
        (lines.length ? '<div class="vi-red" role="alert"><div style="margin-bottom:4px">⚠ ' + esc(T('Before you can send an invoice:')) + '</div>' + lines.join('') + '</div>'
          : '<div class="vi-ok">✓ ' + esc(T('The job is complete and the photos are in.')) + '</div>') +
        (skipped ? '<div class="vi-box">' + skipped + '</div>' : '') +
        (ps.bothSkipped ? '<div class="vi-warn">' + esc(T('Both photos skipped. Brett will review this invoice before it is paid.')) + '</div>' : '') +
        (s.photoCheckFailed ? '<div class="vi-warn">' + esc(T('Your photos could not be checked. Brett will see that on the invoice.')) + '</div>' : '') +
        '<div class="vi-btns">' + btn(T('Next'), 'next', 'primary', lines.length ? ' disabled' : '') + (lines.length && !editing ? btn(T('Write a draft for now'), 'writedraft', 'secondary') : '') + btn(T('Close'), 'close', 'ghost') + '</div>' +
        (s.draftMsg ? draftHtml() : '');
      bind(body, {
        draft: saveDraft, draftretry: openDraft,
        writedraft: function () { s.step = 2; s.msg = ''; draw(); },
        next: function () { if (!lines.length) { s.step = 2; s.msg = ''; draw(); } },
        close: function () { sh.close(); },
        complete: function (b) { markComplete(b); },
        photoretry: function () { s.data.photos = undefined; draw(); loadPhotos(); },
        photoanyway: function () { s.photoCheckFailed = true; draw(); },
        skipopen: function (b) { s.skipOpen = b.getAttribute('data-side'); s.msg = ''; draw(); },
        skipcancel: function () { s.skipOpen = ''; s.msg = ''; draw(); },
        skipundo: function (b) { delete s.skips[b.getAttribute('data-side')]; draw(); },
        skipsave: function (b) {
          var side = b.getAttribute('data-side'), r = body.querySelector('input[name="vi-skip-' + side + '"]:checked'), note = val(body, 'skipn').replace(/\s+/g, ' ').trim();
          if (!r) { s.msg = T('Pick a reason.'); keepTyping(['skipn'], draw); return; }
          if (note.length < 3) { s.msg = T('Write a short note for Brett.'); draw(); return; }
          s.skips[side] = { side: side, reason: r.value, note: note }; s.skipOpen = ''; s.msg = ''; draw();
        }
      });
    }
    function markComplete(b) {
      b.disabled = true; b.textContent = T('Marking complete…');
      call('POST', '/status', { wo_id: wo.ID, status: 'Complete', notes: 'Marked complete from the invoice screen.', updated_by: sess().vendor_name, updated_by_role: 'vendor', vendor_id: vendorId(), lang: lang() })
        .then(function (res) {
          if (!res || !res.success) { b.disabled = false; b.textContent = T('Mark the job Complete now'); say(serverMsg(res, 'Could not mark the job complete. Try again.'), 'error'); return; }
          wo.Status = 'Complete'; changed('status', wo, opts); draw();
        }).catch(function () { b.disabled = false; b.textContent = T('Mark the job Complete now'); say(T('Could not mark the job complete. Try again.'), 'error'); });
    }

    // Step 2: Hourly or Flat
    function step2() {
      var tt = totals(), est = tt.est, free = freeVisits(s.data.entries, editing ? editing.ID : ''), html = stepHead() + '<div class="vi-h">' + esc(T('How do you bill this job?')) + '</div>';
      html += '<div class="vi-btns">' + btn(T('Hourly'), 'type', s.type === 'hourly' ? 'primary' : 'secondary', ' data-type="hourly" aria-pressed="' + (s.type === 'hourly') + '"') +
        btn(T('Flat price'), 'type', s.type === 'flat' ? 'primary' : 'secondary', ' data-type="flat" aria-pressed="' + (s.type === 'flat') + '"') + '</div>';
      var ok = false;
      if (s.type === 'hourly') {
        if (!free.length) html += '<div class="vi-red"><div>' + esc(T('Add at least one visit to the Job Log first.')) + '</div></div>';
        else {
          html += '<div class="vi-box">' + free.map(function (v) {
            var on = s.pickedVisits.indexOf(v.id) >= 0;
            return '<label class="vi-pick"><input type="checkbox" data-vi="visit" data-id="' + esc(v.id) + '"' + (on ? ' checked' : '') + '><span class="vi-grow"><span class="vi-strong">' + esc(fmtDay(v.day) || v.day) + ' · ' + esc(fmtMinutes(v.minutes)) + ' · ' + esc(typeLabel(v.type)) + '</span><br>' + esc(v.what) + '</span></label>';
          }).join('') + '</div>';
          var c = tt.c;
          if (c.rateMissing) html += '<div class="vi-red"><div>' + esc(T('Your hourly rate is not set. Message Brett')) + '</div><div class="vi-btns">' + messageBrettHtml(wo) + '</div></div>';
          else if (!tt.p.entries.length) html += '<div class="vi-red"><div>' + esc(T('Tick at least one visit.')) + '</div></div>';
          else { html += '<div class="vi-box vi-strong">' + esc(tf('{hours} hours × {rate}/hour = {labor}', { hours: c.hours, rate: money(c.rate), labor: money(c.labor) })) + '</div>'; ok = true; }
        }
      } else if (s.type === 'flat') {
        if (!est) html += '<div class="vi-red"><div>' + esc(T('Flat price needs an approved estimate. Propose one first')) + '</div><div class="vi-btns">' + btn(T('Propose a new estimate'), 'propose', 'secondary') + '</div></div>';
        else {
          var undone = tt.lines.filter(function (_, i) { return !s.estDone[i]; });
          html += '<div class="vi-l">' + esc(T('Tick every estimate item you finished')) + '</div><div class="vi-box">' + tt.lines.map(function (l, i) {
            return '<label class="vi-pick"><input type="checkbox" data-vi="estdone" data-i="' + i + '"' + (s.estDone[i] ? ' checked' : '') + '><span class="vi-grow">' + esc(l.desc) + '</span><span class="vi-strong">' + esc(money(l.amount)) + '</span></label>';
          }).join('') + '</div>';
          if (undone.length) html += '<div class="vi-red" role="alert">' + undone.map(function (l) { return '<div>✗ ' + esc(tf('Not done: {item}', { item: l.desc })) + '</div>'; }).join('') +
            '<div class="vi-hint" style="color:var(--rc-danger)">' + esc(T('You can only bill a flat price when every item is done. Message Brett or propose a new estimate.')) + '</div>' +
            '<div class="vi-btns">' + messageBrettHtml(wo) + btn(T('Propose a new estimate'), 'propose', 'secondary') + '</div></div>';
          html += '<label for="vi-flat">' + esc(T('Flat price $')) + '</label><input type="number" inputmode="decimal" step="0.01" min="0" id="vi-flat" data-f="flat" value="' + esc(s.flat) + '">' +
            '<div class="vi-hint">' + esc(tf('The approved estimate is {amount}. A lower price sends normally. A higher price waits for Brett.', { amount: money(tt.estTotal) })) + '</div>';
          if (r2(s.flat) > tt.estTotal + 0.004) html += '<div class="vi-warn">' + esc(T('This is more than the approved estimate. You will be asked why, and Brett will review it before it is paid.')) + '</div>';
          ok = !undone.length && parseFloat(s.flat) > 0;
        }
      }
      html += '<div class="vi-btns">' + btn(T('Back'), 'back', 'ghost') + btn(T('Next'), 'next', 'primary', ok ? '' : ' disabled') + '</div>' + draftHtml();
      body.innerHTML = html;
      var fl = q(body, '[data-f="flat"]'); if (fl) fl.onchange = function () { s.flat = fl.value; draw(); };
      bind(body, {
        draft: function () { if (fl) s.flat = fl.value; saveDraft(); }, draftretry: openDraft,
        type: function (b) { s.type = b.getAttribute('data-type'); draw(); },
        visit: function (b) { toggle(s.pickedVisits, b.getAttribute('data-id')); draw(); },
        estdone: function (b) { var i = +b.getAttribute('data-i'); s.estDone[i] = !s.estDone[i]; if (fl) s.flat = fl.value; draw(); },
        propose: function () { var f = opts.onProposeEstimate || E('viProposeEstimate'); sh.close(); if (typeof f === 'function') f(wo); },
        back: function () { if (fl) s.flat = fl.value; s.step = 1; draw(); },
        next: function () { if (fl) s.flat = fl.value; if (ok) { s.step = 3; draw(); } }
      });
    }
    function toggle(list, id) { var i = list.indexOf(id); if (i >= 0) list.splice(i, 1); else list.push(id); }

    // Step 3: Materials
    function step3() {
      var taken = takenReceipts(s.data.bills, editing ? editing.ID : ''), avail = s.data.receipts.filter(function (x) { return !taken[String(x.ID)]; });
      var tr = truck(), html = stepHead() + '<div class="vi-h">' + esc(T('Materials')) + '</div>';
      html += '<div class="vi-l">' + esc(T('Receipts from your Job Log')) + '</div>';
      html += avail.length ? '<div class="vi-box">' + avail.map(function (r) {
        var on = s.pickedReceipts.indexOf(String(r.ID)) >= 0, own = receiptPay(r) === 'reimburse', noPic = own && !receiptHasPhoto(r);
        return '<label class="vi-pick"><input type="checkbox" data-vi="rcpt" data-id="' + esc(r.ID) + '"' + (on ? ' checked' : '') + '><span class="vi-grow"><span class="vi-strong">' + esc(money(r.Amount)) + (r.Store ? ' · ' + esc(r.Store) : '') + '</span><br>' +
          esc(own ? T('My own money: paid back to you') : T('Ridge Co card: recorded, not paid to you')) + (noPic ? '<br><span class="vi-chip vi-chip--bad">' + esc(T('No photo: needed to pay you back')) + '</span>' : '') + '</span></label>';
      }).join('') + '</div>' : '<div class="vi-hint">' + esc(T('No receipts in your Job Log for this job.')) + '</div>';
      html += '<div data-slot="rc"></div>';
      html += '<div class="vi-l">' + esc(T('Truck stock')) + '</div>';
      if (tr.device) html += '<div data-slot="truck"></div>';
      else html += '<div class="vi-hint">' + esc(editing ? T('Truck stock on this invoice:') : T('This phone cannot hold truck stock. Type it here for this invoice:')) + '</div>' +
        '<label for="vi-tmd">' + esc(T('What did you use?')) + '</label><input type="text" id="vi-tmd" data-f="tmd" value="' + esc(s.truckManual.desc) + '">' +
        '<label for="vi-tma">' + esc(T('Amount $')) + '</label><input type="number" inputmode="decimal" step="0.01" min="0" id="vi-tma" data-f="tma" value="' + esc(s.truckManual.amount) + '">';
      var noPic = picked().receipts.filter(function (r) { return receiptPay(r) === 'reimburse' && !receiptHasPhoto(r); });
      if (noPic.length) html += '<div class="vi-red" role="alert"><div>✗ ' + esc(T('Upload the receipt picture for a receipt you paid yourself, or untick it.')) + '</div></div>';
      var waiting = pendingAll().filter(function (p) { return String(p.wo_id) === String(wo.ID); }).length;
      if (waiting) html += '<div class="vi-warn">' + esc(tf('{n} receipt photos are still uploading. Wait for them, or send without them.', { n: waiting })) + '</div>';
      html += '<div class="vi-btns">' + btn(T('Back'), 'back', 'ghost') + btn(T('Next'), 'next', 'primary', noPic.length ? ' disabled' : '') + '</div>' + draftHtml();
      body.innerHTML = html;
      var slotR = q(body, '[data-slot="rc"]'), slotT = q(body, '[data-slot="truck"]');
      var refresh = function (ev) {   // a receipt added here: reload the list and tick the new one
        if (!ev || ev.type !== 'receipts') return;
        call('GET', '/receipts?wo_id=' + encodeURIComponent(wo.ID) + '&vendor_id=' + encodeURIComponent(vendorId())).then(function (rows) {
          if (!Array.isArray(rows)) throw new Error(serverMsg(rows, 'Could not load your receipts.'));
          var before = s.data.receipts.map(function (x) { return String(x.ID); });
          s.data.receipts = rows.filter(function (x) { return !isOff(x); });
          s.data.receipts.forEach(function (x) { if (before.indexOf(String(x.ID)) < 0 && s.pickedReceipts.indexOf(String(x.ID)) < 0) s.pickedReceipts.push(String(x.ID)); });
          if (s.step === 3) draw();
        }).catch(function (e) { say(tf('Could not load your receipts: {why}', { why: (e && e.message) || T('no connection') }), 'error'); });
      };
      if (slotR) renderReceipts(slotR, wo, { onChange: refresh, formOnly: true });   // the list is the tick list above; the slot is only the add form
      if (slotT) renderTruckStock(slotT, wo, {});
      var saveManual = function () { if (!tr.device) { s.truckManual.desc = val(body, 'tmd'); s.truckManual.amount = val(body, 'tma'); } };
      bind(body, {
        draft: function () { saveManual(); saveDraft(); }, draftretry: openDraft,
        rcpt: function (b) { saveManual(); toggle(s.pickedReceipts, b.getAttribute('data-id')); draw(); },
        back: function () { saveManual(); s.step = 2; draw(); },
        next: function () { saveManual(); if (!noPic.length) { s.step = 4; draw(); } }
      });
      // the slots bind their own clicks; keep this sheet's handler for its own buttons only
      [slotR, slotT].forEach(function (el) { if (el) el.addEventListener && el.addEventListener('click', function (ev) { if (ev.stopPropagation) ev.stopPropagation(); }); });
    }

    // Step 4: Review and send
    function step4() {
      var tt = totals(), c = tt.c, html = stepHead() + '<div class="vi-h">' + esc(T('Review and send')) + '</div>';
      if (!s.description) s.description = descriptionFrom(s.type, tt.p.visits, tt.lines);
      if (s.serverMissing && s.serverMissing.length) html += '<div class="vi-red" role="alert"><div style="margin-bottom:4px">⚠ ' + esc(T('Not sent. The invoice still needs:')) + '</div>' +
        s.serverMissing.map(function (m) { return '<div>✗ ' + esc((lang() === 'es' ? m.es : m.en) || m.key) + (m.desc ? ' (' + esc(m.desc) + ')' : '') + '</div>'; }).join('') + '</div>';
      if (s.msg) html += '<div class="vi-red" role="alert"><div>' + esc(s.msg) + '</div></div>';
      html += '<div class="vi-box">' +
        (s.type === 'hourly' ? '<div class="vi-sum"><span>' + esc(tf('{hours} hours × {rate}/hour', { hours: c.hours, rate: money(c.rate) })) + '</span><span>' + esc(money(c.labor)) + '</span></div>'
          : '<div class="vi-sum"><span>' + esc(T('Flat price')) + '</span><span>' + esc(money(c.flat)) + '</span></div>') +
        (c.reimburse ? '<div class="vi-sum"><span>' + esc(T('Receipts you paid (paid back to you)')) + '</span><span>' + esc(money(c.reimburse)) + '</span></div>' : '') +
        (c.truck ? '<div class="vi-sum"><span>' + esc(T('Truck stock')) + '</span><span>' + esc(money(c.truck)) + '</span></div>' : '') +
        (c.card ? '<div class="vi-sum vi-hint"><span>' + esc(T('Ridge Co card receipts (recorded, not paid to you)')) + '</span><span>' + esc(money(c.card)) + '</span></div>' : '') +
        '<div class="vi-sum vi-total"><span>' + esc(T('Your invoice total')) + '</span><span>' + esc(money(c.total)) + '</span></div></div>';
      var why = tt.reasons.filter(function (r) { return r !== 'photos_skipped'; });
      if (tt.reasons.length) {
        html += '<div class="vi-warn"><div class="vi-strong">' + esc(T('This invoice will wait for Brett:')) + '</div>' + tt.reasons.map(function (r) {
          return '<div>• ' + esc(T({ raise: 'The flat price is higher than the approved estimate.', own_money_flat: 'A receipt you paid yourself is on a flat-price job.', ceiling: 'The total is more than the most this job may cost.', photos_skipped: 'Both photos were skipped.' }[r])) + '</div>';
        }).join('') + '</div>';
        if (tt.reasons.indexOf('ceiling') >= 0) html += '<div class="vi-hint">' + esc(tf('The most this job may cost is {max}.', { max: money(tt.ceiling) })) + '</div>' +
          (s.type === 'flat' && tt.ceiling - c.reimburse - c.truck > 0 ? '<div class="vi-btns">' + btn(T('Lower to the max'), 'lower', 'secondary') + '</div>' : '');
        if (why.length) html += '<label for="vi-why">' + esc(T('Why? (Brett reads this)')) + '</label><textarea id="vi-why" data-f="reason">' + esc(s.reason) + '</textarea>';
      }
      html += '<label for="vi-desc">' + esc(T('What you did (the customer reads this)')) + '</label><textarea id="vi-desc" data-f="desc">' + esc(s.description) + '</textarea>' +
        '<label for="vi-notes">' + esc(T('Private note for Ridge Co (optional)')) + '</label><textarea id="vi-notes" data-f="notes">' + esc(s.notes) + '</textarea>' +
        '<div class="vi-btns">' + btn(T('Back'), 'back', 'ghost') + '</div>' +
        '<button type="button" class="rc-btn rc-btn--primary rc-btn--big" data-vi="send" style="margin-top:8px"' + (s.sending ? ' disabled aria-busy="true"' : '') + '>' + esc(s.sending ? T('Sending…') : (editing ? T('Send the changed invoice') : T('Send invoice'))) + '</button>' + draftHtml();
      body.innerHTML = html;
      var grab = function () { s.description = val(body, 'desc'); s.notes = val(body, 'notes'); var r = q(body, '[data-f="reason"]'); if (r) s.reason = r.value; };
      bind(body, {
        back: function () { grab(); s.step = 3; s.serverMissing = null; s.msg = ''; draw(); },
        lower: function () { grab(); s.flat = String(r2(tt.ceiling - c.reimburse - c.truck)); draw(); },
        draft: function () { grab(); saveDraft(); }, draftretry: openDraft,
        send: function (b) { grab(); if (!editing && notReady()) { s.step = 1; s.msg = ''; saveDraft(); return; } send(b, tt); }   // not ready: keep the work, show what is missing
      });
    }
    function send(b, tt) {
      if (s.sending) return;
      var why = tt.reasons.filter(function (r) { return r !== 'photos_skipped'; });
      if (String(s.description || '').replace(/\s+/g, ' ').trim().length < MIN_DESC) { s.msg = T('Write what you did (a short description)'); draw(); return; }
      if (why.length && String(s.reason || '').trim().length < 3) { s.msg = T('Write why, so Brett can review it.'); draw(); return; }
      s.sending = true; s.msg = ''; s.serverMissing = null; b.disabled = true;
      var tr = tt.tr, skips = ['before', 'after'].map(function (k) { return s.skips[k]; }).filter(Boolean);
      var payload = buildPayload({
        woId: wo.ID, vendorId: vendorId(), vendorName: sess().vendor_name, type: s.type, visitIds: tt.p.entries.map(function (e) { return String(e.ID); }),
        receiptIds: tt.p.receipts.map(function (r) { return String(r.ID); }), flat: s.flat, truck: tr.amount, truckDesc: tr.desc, total: tt.c.total,
        description: s.description, notes: s.notes, reason: why.length ? s.reason : '', estDone: s.estDone, skips: skips, photoCheckFailed: s.photoCheckFailed,
        billId: editing ? editing.ID : ''
      });
      call('POST', editing ? '/vendor-bill/replace' : '/vendor-bill/add', payload).then(function (res) {
        s.sending = false;
        if (res && res.success) {
          if (tr.device && !editing) truckSave(truckKey(vendorId(), wo.ID), []);
          wo.bill_draft_at = '';   // the Worker retires the draft with the sent invoice
          s.result = res; changed('bill', wo, opts); changed('visits', wo, opts); changed('receipts', wo, opts); draw(); return;
        }
        if (res && Array.isArray(res.missing) && res.missing.length) s.serverMissing = res.missing;
        else s.msg = serverMsg(res, 'Not sent. Try again.');
        draw(); saveDraft();
      }).catch(function () { s.sending = false; s.msg = T('Not sent. Check your signal and try again.'); draw(); });
    }
    function drawResult() {
      var r = s.result, waiting = r.status === 'waiting_review';
      body.innerHTML = (waiting ? '<div class="vi-warn"><div class="vi-h">' + esc(T('Sent. Waiting on Brett.')) + '</div><div>' + esc(T('Brett will look at this invoice before it is paid. You will get a text when he decides.')) + '</div></div>'
        : '<div class="vi-ok"><div class="vi-h">✓ ' + esc(r.duplicate ? T('This invoice was already sent.') : T('Invoice sent.')) + '</div><div>' + esc(tf('Total: {total}', { total: money(r.total || 0) })) + '</div></div>') +
        (r.photo_check_failed ? '<div class="vi-hint">' + esc(T('Brett will see that your photos could not be checked.')) + '</div>' : '') +
        '<button type="button" class="rc-btn rc-btn--primary rc-btn--big" data-vi="close" style="margin-top:8px">' + esc(T('Done')) + '</button>';
      bind(body, { close: function () { sh.close(); } });
    }
  }

  return {
    // page parts
    renderVisits: renderVisits, renderReceipts: renderReceipts, renderTruckStock: renderTruckStock, openCreate: openCreate, renderBillState: renderBillState,
    onChange: onChange, configure: configure, resume: resume,
    // pure helpers (tests)
    VISIT_TYPES: VISIT_TYPES, MIN_DESC: MIN_DESC, tf: tf, visitRows: visitRows, freeVisits: freeVisits, takenReceipts: takenReceipts, computeTotals: computeTotals,
    newestApproved: newestApproved, estimateLines: estimateLines, estimateTotal: estimateTotal, ceilingFor: ceilingFor, checkReceiptForm: checkReceiptForm,
    reviewReasons: reviewReasons, descriptionFrom: descriptionFrom, billPhase: billPhase, photoSidesToFix: photoSidesToFix, truckKey: truckKey, truckLoad: truckLoad, truckSave: truckSave,
    truckSum: truckSum, buildPayload: buildPayload, fmtMinutes: fmtMinutes
  };
})();
