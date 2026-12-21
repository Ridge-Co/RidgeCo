// rc-draft.js (Dec 18 2026): the "Recovered unsaved entries" bar moved out of nine pages into one shared script. These checks keep it
// that way and keep the fixes in place. The browser behaviour itself is checked by test/manual-verify-draft-bar-ui.mjs (Playwright).
import fs from 'node:fs';
let n = 0, bad = 0;
const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL — ' + m); } else console.log('PASS — ' + m); };
const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

const PAGES = ['index.html', 'command-center.html', 'customer.html', 'owner.html', 'owner-submit.html', 'proposals.html', 'submit.html', 'tenant-wo-access.html', 'tenant.html'];
for (const f of PAGES) {
  const s = read(f);
  ok((s.match(/<script src="rc-draft\.js" defer><\/script>/g) || []).length === 1, f + ' loads rc-draft.js once');
  ok(!/function dOffer|Recovered ' \+ ids\.length|rc_draft:' \+ location\.pathname/.test(s), f + ' no longer carries its own copy of the draft block');
}
// no other page grew a copy
const all = fs.readdirSync(new URL('../', import.meta.url)).filter((f) => f.endsWith('.html'));
ok(all.filter((f) => /function dOffer\(/.test(read(f))).length === 0, 'no page has an inline dOffer() any more');

const js = read('rc-draft.js');
ok(/var restoring = false/.test(js) && /if \(restoring\) return;/.test(js), 'events fired by a restore are not saved as a new draft');
ok(/forget\(done\)/.test(js), 'restored entries leave storage');
ok(/window\.rcDraftClear = function/.test(js), 'rcDraftClear(container) is exported for save handlers');
ok(/addEventListener\('submit'/.test(js), 'a real <form> clears its draft on submit');
ok(/modal-overlay/.test(js) && /if \(before && !now && wrote\.get\(m\)\) window\.rcDraftClear\(m\)/.test(js), 'a window clears its draft only when it closes after a successful write (Cancel keeps it)');
ok(/if \(res && res\.ok\) wins\.forEach/.test(js) && /method === 'GET' \|\| method === 'HEAD'/.test(js), 'only a write request answered OK counts as the save');
ok(/function visible\(el\)/.test(js) && /if \(!visible\(el\)\) return false;/.test(js), 'a field is only filled while it is on screen (a closed window resets its form on open)');
ok(/setTimeout\(function \(\) \{ fillPending\(m\); \}, 80\)/.test(js), 'waiting entries fill after the window opens and resets');
ok(/data-no-draft/.test(js) && /filter\|sort\|search/.test(js), 'filters, sort, search and data-no-draft fields are skipped');
ok(/var CONTAINER = 'form, \.modal-overlay, dialog, \[role="dialog"\], \[data-draft-form\]'/.test(js), 'only fields inside a form, a window or a data-draft-form area are kept');
ok(/valueOf\(el\) === x\.v\) return false/.test(js), 'an entry whose value is already in the field is not offered');
ok(/pin\|pass\|card\|cvc\|cvv\|ssn\|routing\|account/.test(js) && /'password'/.test(js), 'PIN, password, card and bank fields are still never kept');
ok(/VAL_MAX = 60/.test(js), 'values are cut to 60 characters in the bar');
ok(/Restore all/.test(js) && /Discard all/.test(js) && /'Restore'/.test(js), 'Restore per entry, Restore all and Discard all');
ok(/min-height:44px/.test(js) && /600 15px/.test(js), 'bar buttons meet DESIGN.md (44px tall, 15px, weight 600)');
ok(/DMAX = 30 \* 60 \* 1000/.test(js), 'drafts still expire after 30 minutes');

// the areas that hold real work on pages with no form or window, and the save hooks that clear them
ok(/<div class="main" data-draft-form="Billing information">/.test(read('customer.html')), 'customer.html billing area is marked');
ok(/id="panelSubmit"[^>]*data-draft-form="New work order"/.test(read('owner.html')), 'owner.html new work order panel is marked');
for (const f of ['submit.html', 'owner-submit.html']) ok(/id="form-screen"[^>]*data-draft-form="Work order request"/.test(read(f)), f + ' request form is marked');
ok(/data-draft-form="Wishlist idea"/.test(read('index.html')), 'index.html wishlist box is marked');
ok(/window\.rcDraftClear\('form-screen'\)/.test(read('submit.html')) && /window\.rcDraftClear\('form-screen'\)/.test(read('owner-submit.html')), 'tenant and owner request pages clear the draft after a successful send');
ok(/window\.rcDraftClear\('panelSubmit'\)/.test(read('owner.html')), 'owner portal clears the draft after a work order is created');
ok(/rcDraftClear\(document\.querySelector\('\[data-draft-form\]'\)\)/.test(read('customer.html')), 'billing page clears the draft after saving');
ok(/rcDraftClear\('wishlist-input'\)/.test(read('index.html')), 'the Hub wishlist clears the draft after adding an idea');

console.log('draft-bar: ' + (n - bad) + '/' + n + ' passing');
if (bad) process.exit(1);
