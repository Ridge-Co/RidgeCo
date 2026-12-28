/* rc-bill-draft.js — save an unfinished invoice and come back to it on any device (Dec 28 2026, Brett).
 * Shared by the Hub's bill form (index.html, hub-invoice-v2.js) and the vendor portal (vendor.html, vendor-invoice.js). A draft bills nothing, changes no
 * status and texts nobody; the Worker keeps it in its own tab (/vendor-bill/draft in worker.js). Uses the page's own api('GET'|'POST', path, body) and t().
 *   load(wo, vendor)                 -> Promise { draft|null, saved_at }        rejects with a plain message when it could not be read
 *   save(wo, vendor, draft)          -> Promise { saved_at } or null when the person kept the newer draft; rejects when it did not save
 *   discard(wo, vendor)              -> Promise
 *   hasWork(draft)                   -> is there anything worth keeping?
 */
var RCBillDraft = (function () {
  'use strict';
  var seen = {};   // "wo|vendor" -> Saved_At this page last loaded or wrote; the Worker refuses to overwrite a newer one it never showed
  function G(n) { return typeof window !== 'undefined' ? window[n] : undefined; }
  function T(s) { var f = G('t'); return typeof f === 'function' ? f(s) : s; }
  function es() { return G('LANG') === 'es'; }
  function key(w, v) { return String(w) + '|' + String(v); }
  function call(m, p, b) { return Promise.resolve(G('api')(m, p, b)); }
  function msg(res, fb) { return (res && ((es() && res.error_es) || res.error)) || T(fb); }
  function when(iso) {
    var d = new Date(iso); if (isNaN(d)) return '';
    return d.toLocaleString(es() ? 'es-US' : 'en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }
  function hasWork(d) {
    return !!d && Object.keys(d).some(function (k) {
      if (k === 'type' || k === 'rate' || k === 'pay_method') return false;
      var v = d[k]; return Array.isArray(v) ? v.length > 0 : String(v == null ? '' : v).trim() !== '';
    });
  }
  function load(w, v) {
    return call('GET', '/vendor-bill/draft?wo_id=' + encodeURIComponent(w) + '&vendor_id=' + encodeURIComponent(v) + '&_=' + Date.now()).then(function (r) {
      if (!r || !r.success) throw new Error(msg(r, 'Your saved draft could not be read.'));
      seen[key(w, v)] = r.saved_at || '';
      return { draft: r.draft || null, saved_at: r.saved_at || '' };
    });
  }
  function save(w, v, draft, force) {
    return call('POST', '/vendor-bill/draft', { WO_ID: String(w), Vendor_ID: String(v), draft: draft, seen_at: seen[key(w, v)] || '', force: !!force }).then(function (r) {
      if (r && r.conflict && !force) return ask(r.saved_at).then(function (mine) { return mine ? save(w, v, draft, true) : null; });
      if (!r || !r.success) throw new Error(msg(r, 'The draft was NOT saved. Keep this screen open and try again.'));
      seen[key(w, v)] = r.saved_at;
      return { saved_at: r.saved_at };
    });
  }
  function discard(w, v) {
    return call('POST', '/vendor-bill/draft/delete', { WO_ID: String(w), Vendor_ID: String(v) }).then(function (r) {
      if (!r || !r.success) throw new Error(msg(r, 'The draft was not deleted. Try again.'));
      delete seen[key(w, v)];
    });
  }
  function ask(iso) {
    var q = T('A newer draft of this invoice was saved on another device') + ' (' + when(iso) + '). ' + T('Replace it with what is on this screen?'), f = G('rcConfirm');
    if (typeof f === 'function') return Promise.resolve(f({ title: T('Replace the newer draft?'), message: q, okLabel: T('Replace it') }));
    return Promise.resolve(G('confirm')(q));
  }
  return { load: load, save: save, discard: discard, hasWork: hasWork, when: when };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = RCBillDraft;
