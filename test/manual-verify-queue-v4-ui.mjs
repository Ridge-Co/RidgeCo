// Build Queue v4 (Dec 21 2026, was queue v3 Dec 17 2026): real headless Chromium against the shipped proposals.html with every Hub and GitHub call
// intercepted (mock data only; nothing real is read, written or merged). Replaces manual-verify-queue-v2-ui.mjs (the 5-column board is gone).
// Run: node test/manual-verify-queue-v4-ui.mjs   (CHROME_PATH=/usr/bin/google-chrome to use an installed Chrome)      Screenshots go to $SHOTS (default: <tmp>/queue-v4-shots).
import { chromium } from 'playwright';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { fileURLToPath } from 'url';
import assert from 'node:assert';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PAGE = process.env.PAGE_FILE || path.join(__dirname, '..', 'proposals.html');
const SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'queue-v4-shots');
fs.mkdirSync(SHOTS, { recursive: true });
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; console.log('PASS — ' + m); };
const ago = (h) => new Date(Date.now() - h * 3600e3).toISOString();

const base = (o) => Object.assign({ Timestamp: ago(400), Rank: '', Problem: 'Vendors cannot tell which trade a job is for until they open it.', Impact: 'Fewer wrong-trade declines.', Plain_Impact: '', Kind: '', Effort: 'S', Tag: '', First_Step: 'Add the trade under the job title.', Status: 'proposed', Risk_Class: '', Brett_Note: '', Snooze_Until: '', PR_Number: '', Build_State: '', Build_Updated: '', Stage: '', Stage_Updated: '', Stage_Log: '', Blocked_Reason: '', Blocked_On: '', Pinned: '', Merge_Requested_At: '', Risk_Checked_At: new Date(Date.now() - 36e5).toISOString(), risk_checked: true, Merge_Result: '', PR_Verdict: '', Overlap_Verdict: '', Dup_Of: '', Shipped_Match: '', stuck: false, stage_hours: 5 }, o);
// Every Kind and every stage is here. Expected tabs: Needs you 15 (merge 4, turn on 1, decide 4, approve 6), Proposals 6, In progress 12.
const DATA = () => [
  base({ ID: '101', Title: 'TEST-Show the vendor trade on the job card', Rank: '1', Tag: 'QUICK WIN', stage: 'review', Plain_Impact: 'Vendors will see the trade on each job card, so fewer of them turn down a job by mistake.', Effort: 'M - about a day of work, touches vendor.html and the card renderer, and needs one new column on the work order list before it can ship' }),
  base({ ID: '102', Title: 'TEST-Fix the invoice total when a deposit was already paid', Rank: '2', stage: 'review', Impact: 'Customers stop being billed twice for a deposit.', Overlap_Verdict: 'Combined into #101: it changes the same job card' }),
  base({ ID: '115', Title: '<img src=x onerror=window.__xss=1> TEST-odd title', Rank: '3', stage: 'review', Impact: '' }),
  base({ ID: '114', Title: 'TEST-Approved brief nobody built', Kind: 'brief', stage: 'review', Plain_Impact: 'Moves the API Anything brief from Dec 8 forward.', Shipped_Match: 'looks already built: [FL-20261013-1130-qu]', Dup_Of: '101', Overlap_Verdict: 'Dropped: already built as the Deliveries search' }),
  base({ ID: '116', Title: 'TEST-Plan for crew pages', Kind: 'plan', stage: 'review', Plain_Impact: 'Gives each cleaner their own page.' }),
  base({ ID: '120', Title: 'TEST-Branch with no PR', Kind: 'branch', stage: 'review', Plain_Impact: 'A finished branch that was never opened as a PR.' }),
  base({ ID: '103', Title: 'TEST-Wider cards', Kind: 'brief', Status: 'greenlit', Risk_Class: 'SAFE', stage: 'approved', Effort: 'L: big', Plain_Impact: 'Cards use the whole screen.' }),
  base({ ID: '104', Title: 'TEST-Remember the last filter', Status: 'greenlit', Risk_Class: 'SAFE', stage: 'queued', Pinned: 'TRUE', Plain_Impact: 'The filter you picked stays after a refresh.' }),
  base({ ID: '105', Title: 'TEST-Bulk edit for work order notes', Status: 'building', Build_State: 'building', Risk_Class: 'GATED', stage: 'building', stuck: true, stage_hours: 30, Stage_Updated: ago(30), Plain_Impact: 'Edit many work order notes at once.' }),
  base({ ID: '106', Title: 'TEST-Fix invoice totals', Kind: 'pr', Status: 'done', Build_State: 'pr_open', Risk_Class: 'GATED', PR_Number: '571', stage: 'pr_open', Stage_Updated: ago(6), Stage_Log: ago(6) + ' | build session | building -> pr_open | PR #571', Plain_Impact: 'Invoices will subtract a deposit that was already paid.', Risk_Reason: 'It changes how invoice totals are worked out.', PR_Verdict: JSON.stringify({ verdict: 'ready', reason: 'Checks passed and nothing else changed these files.' }) }),
  base({ ID: '117', Title: 'TEST-Merge already asked for', Kind: 'pr', Risk_Class: 'SAFE', PR_Number: '572', stage: 'pr_open', Merge_Requested_At: ago(0.1), Plain_Impact: 'A label reads better on the Keys page.' }),
  base({ ID: '122', Title: 'TEST-Merge request left waiting', Kind: 'pr', Risk_Class: 'GATED', PR_Verdict: JSON.stringify({ verdict: 'needs_update', reason: 'main moved.' }), PR_Number: '575', stage: 'pr_open', Merge_Requested_At: ago(2), Plain_Impact: 'A heading gets a clearer word.' }),
  base({ ID: '123', Title: 'TEST-PR nobody has safety-checked', Kind: 'pr', Risk_Class: 'GATED', Risk_Checked_At: '', risk_checked: false, PR_Number: '576', stage: 'pr_open', Plain_Impact: 'A tooltip gets clearer words.' }),
  base({ ID: '118', Title: 'TEST-Merge that was refused', Kind: 'pr', Risk_Class: 'SAFE', PR_Number: '573', stage: 'pr_open', Merge_Result: 'The branch is behind main. It needs a check first.', Plain_Impact: 'A button gets a clearer name.' }),
  base({ ID: '121', Title: 'TEST-Broken verdict', Risk_Class: 'SAFE', PR_Number: '574', stage: 'pr_open', PR_Verdict: '{not json', Plain_Impact: 'A small text change.' }),
  base({ ID: '119', Title: 'TEST-Merged but switched off', Kind: 'switch_on', Status: 'done', Build_State: 'live', Risk_Class: 'SAFE', PR_Number: '560', stage: 'merged', Stage_Updated: ago(2), Blocked_Reason: 'Open Hub Config and set CREW_PAGES_ENABLED to true.', Plain_Impact: 'The crew page goes live for cleaners.' }),
  base({ ID: '107', Title: 'TEST-Rename the Keys page tabs', Status: 'held', Build_State: 'held', Risk_Class: 'GATED', stage: 'blocked', Blocked_On: 'brett', Blocked_Reason: 'Needs your call: two tab names are possible.', Plain_Impact: 'The Keys page tabs get clearer names.' }),
  base({ ID: '108', Title: 'TEST-Faster work order search', Status: 'held', Build_State: 'held', Risk_Class: 'SAFE', stage: 'blocked', Blocked_On: 'build', Blocked_Reason: 'Tests are red on the search index.', Plain_Impact: 'Work order search answers faster.' }),
  base({ ID: '109', Title: 'TEST-Sentence case on the Hub buttons', Kind: 'pr', Status: 'done', Build_State: 'live', Risk_Class: 'SAFE', PR_Number: '560', stage: 'merged', Stage_Updated: ago(0.2), Plain_Impact: 'Hub buttons read in normal sentences.' }),
  base({ ID: '110', Title: 'TEST-Bigger tap targets on Trash', Status: 'done', Build_State: 'live', Risk_Class: 'SAFE', PR_Number: '555', stage: 'live', Stage_Updated: ago(48), Plain_Impact: 'Trash buttons are easier to hit.' }),
  base({ ID: '111', Title: 'TEST-Old item finished by hand', Status: 'done', Risk_Class: 'GATED', stage: 'done', Stage_Updated: ago(72) }),
  base({ ID: '112', Title: 'TEST-Snoozed idea', stage: 'snoozed', Snooze_Until: new Date(Date.now() + 5 * 86400e3).toISOString() }),
  base({ ID: '113', Title: 'TEST-Dropped idea', Status: 'dropped', stage: 'dropped', Drop_Reason: 'not worth it' }),
];
const REVIEW = { ok: true, rows: [{ Timestamp: ago(20), Total_Jobs: '30', Success_Rate: '0.93', Escalation_Rate: '0.05', Stuck_Patterns: '', Proposal_JSON: JSON.stringify([
  { rank: 1, title: 'TEST-Archive finished deliveries after ninety days', problem: 'The deliveries list keeps growing.', action: 'Hide delivered rows older than 90 days behind a toggle.', impact: 'Shorter list.', effort: 'S', tag: 'QUICK WIN' },
  { rank: 2, title: 'TEST-Show the vendor trade on the job card', problem: 'Vendors cannot see the trade', action: 'Add the trade', effort: 'M' }]) }] };

async function open(browser, opts) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: opts.w, height: opts.h || 900 } }, opts.touch ? { hasTouch: true, isMobile: true } : {}));
  await ctx.addInitScript(() => { try { localStorage.setItem('mh_auth', 'adm'); } catch (e) { console.warn(e); } });
  const page = await ctx.newPage();
  const st = { rows: opts.rows || DATA(), cards: opts.cards || [], answers: [], posts: [], notes: [], approves: [], failQueue: false, failNext: false, slow: 0, partial: false, failCards: !!opts.failCards, oldWorker: !!opts.oldWorker, leftOut: opts.leftOut || 0, gets: [], blkPosts: [], blockers: opts.blockers || [{ id: 'B1', name: 'No MHIC license', active: true, note: 'Ads wait for it.', check_due: true, last_checked: ago(900) }, { id: 'B2', name: 'Not enough funds', active: false, note: '', check_due: false }] };
  await page.route('https://api.github.com/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
  await page.route('https://maintenance-hub.brett-2f8.workers.dev/**', async route => {
    const u = route.request().url(), m = route.request().method();
    const body = m === 'POST' ? JSON.parse(route.request().postData() || '{}') : null;
    const send = (d, s = 200) => route.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(d) });
    if (u.includes('/ops-review-log')) return send(REVIEW);
    if (m === 'GET') st.gets.push(u.replace(/^https:\/\/[^/]+/, ''));
    if (u.endsWith('/ops-queue/blockers')) {   // v5
      if (m === 'GET') return send({ ok: true, blockers: st.blockers.map(b => Object.assign({}, b, { items: st.rows.filter(r => String(r.Blockers || '').split(',').includes(b.id)).map(r => r.ID) })), learned: [] });
      st.blkPosts.push(body); const b = st.blockers.find(x => x.id === body.id);
      if (b) { if (body.active !== undefined) b.active = body.active; if (body.still_true) b.check_due = false; } else st.blockers.push({ id: 'B9', name: body.name, active: true, note: '', check_due: false });
      st.rows.forEach(r => { const on = String(r.Blockers || '').split(',').map(i => st.blockers.find(z => z.id === i)).filter(z => z && z.active); if (r.held_stage && !on.length) { r.stage = r.held_stage; r.held_by = []; } });
      return send({ ok: true });
    }
    if (u.includes('/ops-queue?view=page') && st.oldWorker) return send({ ok: true, count: st.rows.length, truncated: false, queue: st.rows });   // a Hub without v4 ignores view=page
    if (u.includes('/decision-inbox/cards')) return st.failCards ? send({ error: 'Not found' }, 404) : send({ ok: true, count: st.cards.length, cards: st.cards, mirrored_at: new Date().toISOString(), stale_mirror: false });
    if (u.endsWith('/decision-inbox/answer')) {
      st.answers.push(body);
      const one = (id) => { const c = st.cards.find(x => x.id === id); if (!c) return { id, ok: false, status: 404, error: 'no card' };
        if (body.answer && c.class_c && !body.confirm) return { id, ok: false, status: 409, error: id + ' needs confirm' };
        if (body.answer) { c.answer = body.answer; c.answer_waiting = true; }
        if (body.step_index !== undefined) { (body.step_index === 'all' ? c.steps.map((_, i) => i) : [body.step_index]).forEach(i => { c.steps[i].done = body.done; }); c.steps_all_done = c.steps.every(x => x.done); }
        return { id, ok: true, saved: 1 }; };
      if (Array.isArray(body.ids)) { const results = body.ids.map(one); const failed = results.filter(x => !x.ok).length; return send({ ok: failed === 0, bulk: true, saved: results.length - failed, failed, results }); }
      const r1 = one(body.id); return send(r1, r1.ok ? 200 : r1.status);
    }
    if (u.includes('/ops-queue?view=page')) return st.failQueue ? send({ error: 'could not read the queue sheet: 503' }, 503) : send({ ok: true, view: 'page', count: st.rows.length, left_out: st.leftOut, truncated: false, ticks_error: '', queue: st.rows });
    if (u.includes('/ops-queue?all=1')) return st.failQueue ? send({ error: 'could not read the queue sheet: 503' }, 503) : send({ ok: true, all: true, count: st.rows.length, truncated: false, queue: st.rows });
    if (u.endsWith('/ops-queue/sync')) return send({ ok: true, checked: 0, changed: [], errors: [], stuck: [] });
    if (u.endsWith('/ops-queue-update')) { st.notes.push(body); return send({ success: true }); }
    if (u.endsWith('/ops-approve')) { st.approves.push(body); return send({ ok: true, queued: body.items.length, promoted: 0, already: 0 }); }
    if (u.endsWith('/ops-queue-stage')) {
      st.posts.push(body);
      if (st.slow) await new Promise(r => setTimeout(r, st.slow));
      if (st.failNext) { st.failNext = false; return send({ id: body.id, ok: false, status: 500, error: 'the save did not stick for: Stage' }, 500); }
      const apply = (id) => {
        const r = st.rows.find(x => x.ID === String(id)); if (!r) return { id: String(id), ok: false, status: 404, error: 'not_found: no queue row with that id' };
        if (st.partial && r.ID === '105') return { id: r.ID, ok: false, status: 409, error: 'PR is not merged' };
        if (body.risk_class) r.Risk_Class = body.risk_class === 'AUTO' ? 'SAFE' : body.risk_class;
        if (body.pinned !== undefined) r.Pinned = body.pinned ? 'TRUE' : '';
        if (body.step_index !== undefined) { (body.step_index === 'all' ? r.steps.map((_, i) => i) : [body.step_index]).forEach(i => { r.steps[i].done = body.done; r.steps[i].done_by = 'Brett'; }); r.steps_all_done = r.steps.every(x => x.done); }
        if (body.blockers) { r.Blockers = body.blockers.join(','); const on = body.blockers.map(i => st.blockers.find(z => z.id === i)).filter(z => z.active); if (on.length) { r.held_stage = r.held_stage || r.stage; r.stage = 'blocked'; r.held_by = on.map(z => ({ id: z.id, name: z.name })); } else if (r.held_stage) { r.stage = r.held_stage; r.held_by = []; } }
        if (body.clarify !== undefined) r.Clarify_Ask = body.clarify || 'Say it plainly.';
        if (body.seen) r.Seen_At = new Date().toISOString();
        if (body.business !== undefined) r.Business = body.business;
        if (body.impact_area !== undefined) r.Impact_Area = body.impact_area;
        if (body.merge_requested !== undefined) r.Merge_Requested_At = body.merge_requested ? new Date().toISOString() : '';
        if (body.stage) { r.stage = body.stage; r.stuck = false; r.Stage_Updated = new Date().toISOString(); if (body.stage === 'queued') r.Pinned = 'TRUE'; if (body.stage === 'dropped') r.Drop_Reason = body.reason || ''; if (body.stage === 'snoozed') r.Snooze_Until = new Date(Date.now() + (body.snooze_days || 10) * 86400e3).toISOString(); }
        return { id: r.ID, ok: true, stage: r.stage, risk_class: r.Risk_Class || 'SAFE', risk_reason: '', warnings: [], confirmed: true };
      };
      if (Array.isArray(body.ids)) { const results = body.ids.map(apply); const failed = results.filter(x => !x.ok).length; return send({ ok: failed === 0, bulk: true, saved: results.length - failed, failed, results }); }
      const r1 = apply(body.id); return send(r1, r1.ok ? 200 : r1.status);
    }
    if (u.includes('/version')) return send({ version: 'v1' });
    if (u.includes('/failures/open')) return send({ ok: true, counts: { open: 0, P0: 0, P1: 0, P2: 0, acknowledged: 0 }, failures: [] });
    return send({ ok: true });
  });
  const errors = []; page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file://' + PAGE);
  await page.waitForFunction(() => document.querySelectorAll('.item').length > 2, null, { timeout: 15000 });
  if (opts.w <= 700 && !opts.keepFilters) await page.evaluate(() => document.getElementById('filters').classList.add('open'));   // v5: filters fold away on a phone
  return { ctx, page, st, errors };
}
const noSideScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
const shot = async (page, name, full = false) => { const f = path.join(SHOTS, name + '.png'); await page.screenshot({ path: f, fullPage: full }); console.log('SCREENSHOT ' + f); };
const lastPost = (st) => st.posts[st.posts.length - 1];
const item = (page, id) => page.locator('.layout .main .item[data-id="' + id + '"]');
const tab = async (page, name, tap) => { const b = page.locator('#tabs [data-v=' + name + ']'); await (tap ? b.tap() : b.click()); await page.waitForFunction((nm) => document.querySelector('#tab-' + nm).getAttribute('aria-selected') === 'true', name); };
const tabs = (page) => page.locator('#tabs .tab').evaluateAll(els => els.map(e => e.textContent.replace(/\s+/g, ' ').trim()).join('|'));
const heads = (page) => page.locator('.layout .main .grp h2').allTextContents();
const counts = (page) => page.locator('.layout .main .grp > .colhead .count').allTextContents();

(async () => {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

  // ---------- 1. Phone, 412px, touch ----------
  {
    const { ctx, page, st, errors } = await open(browser, { w: 412, h: 915, touch: true });
    ok((await page.title()) === 'BrettOS — Build Queue' && (await page.locator('h1').textContent()) === 'Build Queue', 'the page is called Build Queue (title and heading)');
    ok(await page.locator('#rc-nav-jump option[value="proposals.html"]').textContent() === 'Build Queue', 'the nav jump lists the page as Build Queue');
    ok((await tabs(page)) === 'Needs you(15)|Proposals(6)|Blocked(0)|In progress(12)|Done', 'five tabs with counts: ' + await tabs(page));
    ok(await page.locator('#tab-needs').getAttribute('aria-selected') === 'true', 'it opens on Needs you');
    ok((await heads(page)).join('|') === 'Merge|Decisions|Clear these|Decide|Approve' && (await counts(page)).join() === '4,0,3,3,5', 'Needs you groups in order Merge, Decisions (shown even at 0), Clear these, Decide, Approve (v5) with counts: ' + (await heads(page)).join('|') + ' ' + (await counts(page)).join());
    const top = (await page.locator('#counts').textContent()).replace(/\s+/g, ' ');
    ok(/waiting on you/.test(top) && /blocked/.test(top) && /stuck/.test(top), 'header line still counts waiting on you, blocked and stuck (' + top.trim() + ')');
    ok(await noSideScroll(page), 'no sideways scroll at 412px');
    ok(await page.evaluate(() => window.__xss) === undefined && (await page.locator('.item[data-id="115"] .impact').first().textContent()).includes('<img src=x'), 'a title containing HTML is shown as text, not run (and a row with no impact falls back to its title)');
    // impact first
    ok((await item(page, '101').locator('.impact').textContent()).startsWith('Vendors will see the trade'), 'the first line of a card is the plain impact, not the title');
    ok((await item(page, '102').locator('.impact').textContent()) === 'Customers stop being billed twice for a deposit.', 'with no plain impact the card falls back to Impact');
    ok(await item(page, '101').locator('.detail').count() === 0, 'phone cards are collapsed to the impact line until tapped');
    // all text across every tab: no maybe wording, no Dup_Of / Shipped_Match display
    let allText = '';
    for (const t of ['needs', 'proposals', 'progress', 'done']) { await tab(page, t, true); allText += ' ' + await page.locator('body').innerText(); }
    ok(!/may overlap|looks already built|probably already built|covered/i.test(allText), 'no "May overlap", "Looks already built" or "covered" wording on any tab');
    ok(!/FL-20261013-1130/.test(allText), 'Shipped_Match text is never shown');
    ok(/Combined into #101: it changes the same job card/.test(allText) && /Dropped: already built as the Deliveries search/.test(allText), 'an Overlap_Verdict is shown as a plain line');
    await tab(page, 'proposals', true);
    ok((await heads(page)).join('|') === 'New proposals' && (await counts(page)).join() === '6', 'Proposals tab shows only items not yet approved (6)');
    ok((await page.locator('.layout .main .item').evaluateAll(els => els.map(e => e.dataset.id).sort().join())) === '101,102,114,115,116,120', 'Proposals holds exactly the stage-review rows');
    const kinds = await page.locator('.layout .main .item .chip.kind').allTextContents();
    ok(kinds.includes('Proposal') && kinds.includes('Approved brief (not built)') && kinds.includes('Plan waiting on your OK') && kinds.includes('Branch without a PR'), 'kind labels are plain words: ' + [...new Set(kinds)].join(' / '));
    await tab(page, 'progress', true);
    ok((await page.locator('.layout .main .item').evaluateAll(els => els.map(e => e.dataset.id).sort().join())) === '103,104,105,106,108,109,117,118,119,121,122,123', 'In progress holds approved, queued, building, PR open and merged rows');
    ok((await page.locator('.layout .main .item .chip.kind').allTextContents()).includes('Built — waiting to merge') && (await page.locator('.layout .main .item .chip.kind').allTextContents()).includes('Merged but not switched on'), 'Built and Merged-but-not-on kind labels show');
    await tab(page, 'done', true);
    ok((await page.locator('.layout .main .item').evaluateAll(els => els.map(e => e.dataset.id).sort().join())) === '110,111,113', 'Done holds live, done and closed rows');
    ok(await page.locator('#sec-snoozed').evaluate(e => !e.open) && /Snoozed \(1\)/.test(await page.locator('#sec-snoozed summary').textContent()), 'snoozed items sit in a collapsed list under Done');
    await tab(page, 'needs', true);
    // chips and expansion
    await item(page, '101').locator('.ctitle').tap();
    const det = item(page, '101').locator('.detail');
    ok(/about a day of work, touches vendor\.html/.test(await det.textContent()), 'the long Effort text is in the card body once it is open');
    ok(await det.locator('details.dd').evaluate(e => !e.open), 'Details is collapsed');
    ok(/Why:/.test(await det.locator('.plain').allTextContents().then(a => a.join(' '))) && /First step:/.test(await det.locator('.plain').allTextContents().then(a => a.join(' '))), 'v5: with no written description, why and first step show as soon as the item is open');
    ok(await det.locator('select.risk').inputValue() === 'SAFE' && !/Decide for me/i.test(await page.content()), 'Approve defaults to Safe and "Decide for me" is gone');
    ok((await det.locator('select.risk option').allTextContents()).join('|') === 'Safe (default)|Gated: I will supervise', 'the risk menu offers Safe (default) and Gated: I will supervise');
    ok(await det.locator('input.days').inputValue() === '21', 'snooze defaults to 21 days');
    const chipInfo = await page.evaluate(() => { const c = document.querySelector('.layout .main .item[data-id="101"]'); const cr = c.getBoundingClientRect(); const chips = [...c.querySelectorAll('.chip')]; return { texts: chips.map(x => x.textContent), inside: chips.every(x => x.getBoundingClientRect().right <= cr.right + 1), ws: getComputedStyle(chips[0]).whiteSpace }; });
    ok(chipInfo.inside && chipInfo.ws !== 'nowrap', 'chips wrap and stay inside the card');
    ok(chipInfo.texts.includes('Effort M') && !chipInfo.texts.some(t => /about a day/.test(t)), 'the Effort chip is just the size letter');
    // sizes, tap targets, contrast
    const audit = await page.evaluate(() => {
      const vis = (e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
      const small = [], tiny = [], lowc = [];
      const lum = (c) => { const a = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
      const rgb = (s) => { const m = /rgba?\(([^)]+)\)/.exec(s); if (!m) return null; const p = m[1].split(',').map(x => parseFloat(x)); return { c: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 }; };
      const bgOf = (e) => { for (let x = e; x; x = x.parentElement) { const b = rgb(getComputedStyle(x).backgroundColor); if (b && b.a > 0.95) return b.c; } return [255, 255, 255]; };
      for (const e of document.querySelectorAll('body *')) {
        if (!vis(e) || e.closest('#rc-navbar select') || e.tagName === 'OPTION' || e.tagName === 'OPTGROUP' || e.tagName === 'SCRIPT' || e.tagName === 'STYLE') continue;
        const hasText = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
        if (hasText) {
          const cs = getComputedStyle(e);
          if (parseFloat(cs.fontSize) < 13) small.push(e.tagName + '.' + e.className + ' ' + cs.fontSize + ' "' + e.textContent.trim().slice(0, 20) + '"');
          if (!e.disabled && !e.closest(':disabled')) { const f = rgb(cs.color), b = bgOf(e); if (f) { const l1 = lum(f.c), l2 = lum(b); const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); if (ratio < 4.5) lowc.push(e.tagName + '.' + e.className + ' ' + ratio.toFixed(2) + ' "' + e.textContent.trim().slice(0, 20) + '"'); } }
        }
        if (e.matches('button, select, summary, a.back, a.btn, label.pick')) { const r = e.getBoundingClientRect(); if (r.height < 43.5 || (e.matches('button, label.pick') && r.width < 43.5)) tiny.push(e.tagName + '.' + e.className + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' "' + e.textContent.trim().slice(0, 14) + '"'); }
      }
      return { small, tiny, lowc, coarse: matchMedia('(hover:none) and (pointer:coarse)').matches, realButtons: [...document.querySelectorAll('[data-act]')].every(e => e.tagName === 'BUTTON') };
    });
    ok(audit.small.length === 0, 'no text under 13px ' + JSON.stringify(audit.small.slice(0, 5)));
    ok(audit.coarse && audit.tiny.length === 0, 'every button, menu and checkbox target is at least 44px on touch ' + JSON.stringify(audit.tiny.slice(0, 5)));
    ok(audit.lowc.length === 0, 'text contrast is at least 4.5:1 everywhere ' + JSON.stringify(audit.lowc.slice(0, 5)));
    ok(audit.realButtons, 'every action is a real <button>');
    await shot(page, 'phone-412-needs', true);
    await item(page, '101').locator('.ctitle').tap();

    // Merge flow (gated, green verdict)
    const m106 = item(page, '106');
    ok(/What changes when you merge:/.test(await m106.locator('.impact').textContent()) && /Invoices will subtract a deposit/.test(await m106.locator('.impact').textContent()), 'a merge card leads with "What changes when you merge:" and the plain impact');
    ok(/Gated: It changes how invoice totals are worked out/.test(await m106.textContent()) && !/Touches money/.test(await m106.textContent()), 'a GATED merge card says the recorded reason');
    await m106.locator('.ctitle').tap();
    ok(/Checked: ready to merge\. Checks passed and nothing else/.test(await m106.locator('.detail').textContent()) && (await m106.locator('.detail a.btn', { hasText: 'Open PR' }).getAttribute('href')) === 'https://github.com/Ridge-Co/RidgeCo/pull/571', 'the detail shows the check result and Open PR is a small secondary link');
    await m106.locator('.ctitle').tap();
    await m106.locator('.iact [data-act=merge]').tap();
    await page.waitForFunction(() => /Merge requested\. It goes through once the merge helper runs \(it checks the PR is still good first\)\./.test(document.querySelector('.layout .main .item[data-id="106"]').textContent));
    ok(JSON.stringify(lastPost(st)) === JSON.stringify({ id: '106', merge_requested: true }), 'Merge posts merge_requested:true to /ops-queue-stage');
    ok((await m106.locator('[data-act=cancelmerge]').count()) >= 1 && (await m106.locator('[data-act=merge]').count()) === 0, 'after Merge the card shows the requested note and a Cancel, not another Merge button');
    await m106.locator('.flag [data-act=cancelmerge]').tap();
    await page.waitForFunction(() => document.querySelector('.layout .main .item[data-id="106"] [data-act=merge]'));
    ok(JSON.stringify(lastPost(st)) === JSON.stringify({ id: '106', merge_requested: false }), 'Cancel posts merge_requested:false and the Merge button comes back');
    ok(/Merge requested\. It goes through once the merge helper runs/.test(await item(page, '117').textContent()) && !/15 minutes/.test(await page.locator('body').textContent()), 'a row that already has Merge_Requested_At shows the requested note, with no 15-minute promise');
    ok(/Merge request waiting over an hour/.test(await item(page, '122').textContent()) && (await item(page, '122').locator('[data-act=cancelmerge]').count()) >= 1, 'a merge request older than an hour shows the amber waiting line with Cancel');
    ok(/Marked gated \(no reason recorded\)/.test(await item(page, '122').textContent()), 'a gated row with no Risk_Reason says so instead of a generic money sentence');
    ok(/Not checked yet/.test(await item(page, '123').locator('.chips').textContent()) && !/Gated|Safe/.test(await item(page, '123').locator('.chips').textContent()) && /The safety check has not run on this PR yet\. The merge helper runs it before merging\./.test(await item(page, '123').textContent()) && (await item(page, '123').locator('.iact [data-act=merge]').count()) === 1, 'an open PR with no safety check shows an amber Not checked yet chip and the explanation, and Merge still works');
    ok(/Safe|Gated/.test(await item(page, '106').locator('.chips').textContent()) && !/Not checked yet/.test(await item(page, '106').textContent()), 'checked PRs keep their Safe/Gated chip');
    await item(page, '122').locator('.ctitle').tap();
    ok(/Needs updating to the latest code first\. main moved\./.test(await item(page, '122').locator('.detail').textContent()) && (await item(page, '122').locator('[data-act=merge]').count()) === 0, 'detail shows the plain verdict, and the Merge button appears once (not again inside the open card)');
    await item(page, '122').locator('.ctitle').tap();
    ok(/The merge did not go through: The branch is behind main\. It needs a check first\./.test(await item(page, '118').textContent()) && (await item(page, '118').locator('.flag.red,.flag.amber').count()) >= 1, 'a Merge_Result is shown in plain words in a red or amber box');
    ok((await page.locator('.layout .main .grp[data-g=decide] .item').evaluateAll(els => els.map(e => e.dataset.id).sort().join())) === '105,118,122', 'Decide holds the stuck row, the refused merge and the merge request waiting over an hour (v4: blocked-on-you moved to Clear these)');
    ok((await page.locator('.layout .main .grp[data-g=clear] .item').evaluateAll(els => els.map(e => e.dataset.id).sort().join())) === '107,116,119', 'Clear these holds the Turn on row, the blocked-on-you row and the plan');
    await item(page, '121').locator('.ctitle').tap();
    ok(!/could not be read|Checked:|Needs updating/.test(await item(page, '121').textContent()) && (await item(page, '121').locator('.detail').count()) === 1, 'a damaged PR verdict shows nothing extra and does not break the card');
    await item(page, '121').locator('.ctitle').tap();
    // Turn on (v4: no steps yet = no Done, Q2)
    const t119 = item(page, '119');
    ok(/What is left:\s*Open Hub Config and set CREW_PAGES_ENABLED to true\./.test(await t119.textContent()) && /Steps being written/.test(await t119.textContent()) && (await t119.locator('[data-act=stepsdone],[data-act=turnondone]').count()) === 0, 'Turn on with no steps yet: shows what is left and "Steps being written", and no blank Done (Q2)');
    ok(/Blocked by:\s*Needs your call: two tab names are possible\./.test(await item(page, '107').textContent()), 'a blocked-on-you card says what is blocked on the card itself');
    // approve with the default (Safe)
    await item(page, '101').locator('.ctitle').tap();
    await item(page, '101').locator('.detail [data-act=approve]').tap();
    await page.waitForFunction(() => !document.querySelector('.layout .main .item[data-id="101"]'));
    ok(JSON.stringify(lastPost(st)) === JSON.stringify({ id: '101', stage: 'approved', risk_class: 'SAFE' }), 'Approve posts stage approved with risk SAFE');
    ok(/Approved as safe/.test(await page.locator('#toast').textContent()), 'the result says it was approved as safe');
    await item(page, '102').locator('.iact [data-act=approve]').tap();
    await page.waitForFunction(() => !document.querySelector('.layout .main .item[data-id="102"]'));
    ok(lastPost(st).risk_class === 'SAFE', 'Approve straight from the list row also defaults to SAFE');
    // snooze, send back, close, pin
    await tab(page, 'proposals', true);
    await item(page, '115').locator('.ctitle').tap();
    await item(page, '115').locator('.detail input.days').fill('7');
    const preSn = st.posts.length; await item(page, '115').locator('.detail [data-act=snooze]').tap();
    ok(st.posts.length === preSn && /reason under Why/.test(await page.locator('#toast').textContent()), 'v5: snooze asks why first');
    await item(page, '115').locator('.detail input.why').fill('no money until spring');
    await item(page, '115').locator('.detail [data-act=snooze]').tap();
    await page.waitForFunction(() => !document.querySelector('.layout .main .item[data-id="115"]'));
    ok(lastPost(st).stage === 'snoozed' && lastPost(st).snooze_days === 7 && lastPost(st).feedback === 'no money until spring', 'snooze with days and the reason');
    await tab(page, 'progress', true);
    await item(page, '105').locator('.ctitle').tap();
    ok(/No change for 30 hours/.test(await item(page, '105').textContent()) && (await item(page, '105').locator('[data-act=retry-build]').count()) >= 1, 'a stuck build says so and offers Retry');
    ok((await item(page, '105').locator('.detail [data-act=toreview]').textContent()) === 'Send back', 'the back-to-review control is labelled Send back');
    await item(page, '105').locator('.detail textarea.note').fill('rethink the filter');
    await item(page, '105').locator('.detail [data-act=toreview]').tap();
    await page.waitForFunction(() => !document.querySelector('.layout .main .item[data-id="105"]'));
    ok(JSON.stringify(lastPost(st)) === JSON.stringify({ id: '105', stage: 'review' }) && st.notes.some(x => x.id === '105' && x.note === 'rethink the filter'), 'Send back saves the note, then moves the row back to review');
    await item(page, '108').locator('.ctitle').tap();
    const before = st.posts.length;
    ok((await item(page, '108').locator('.detail [data-act=drop]').textContent()) === 'Close', 'the drop control is labelled Close');
    await item(page, '108').locator('.detail [data-act=drop]').tap();
    ok(st.posts.length === before && /reason under Why first/.test(await page.locator('#toast').textContent()), 'Close asks for a reason and sends nothing without one');
    await item(page, '108').locator('.detail input.why').fill('covered by #103');
    await item(page, '108').locator('.detail [data-act=drop]').tap();
    await page.waitForFunction(() => !document.querySelector('.layout .main .item[data-id="108"]'));
    ok(lastPost(st).stage === 'dropped' && lastPost(st).reason === 'covered by #103', 'close with a reason');
    await item(page, '103').locator('.ctitle').tap();
    await item(page, '103').locator('.detail [data-act=pin]').tap();
    await page.waitForFunction(() => document.querySelector('.layout .main .item[data-id="103"].pinned'));
    ok(lastPost(st).pinned === true, 'Pin to top saves');
    // error + retry
    st.failNext = true;
    await item(page, '109').locator('[data-act=marklive]').first().tap();
    await page.waitForSelector('#toast .banner [data-act=retry]');
    ok(/That did not save\. the save did not stick/.test(await page.locator('#toast').textContent()), 'a failed save is shown with the reason and Try again');
    ok(await item(page, '109').locator('[data-act=marklive]').first().isEnabled(), 'the button is usable again after a failure');
    await page.locator('#toast [data-act=retry]').tap();
    await page.waitForFunction(() => /Marked live/.test(document.querySelector('#toast').textContent));
    ok(st.rows.find(r => r.ID === '109').stage === 'live', 'Try again repeats the save and it lands');
    // double-tap guard on Merge
    st.slow = 400; const c0 = st.posts.length;
    await tab(page, 'needs', true);
    await page.evaluate(() => { const b = document.querySelector('.layout .main .item[data-id="121"] [data-act=merge]'); b.click(); b.click(); b.click(); });
    await page.waitForFunction(() => /Merge requested/.test(document.querySelector('.layout .main .item[data-id="121"]').textContent));
    st.slow = 0;
    ok(st.posts.length === c0 + 1, 'three fast taps on Merge make exactly one save');
    // bulk
    await tab(page, 'progress', true);
    await item(page, '104').locator('input.bulk').check(); await item(page, '106').locator('input.bulk').check();
    ok(await page.locator('#bulkbar').isVisible() && (await page.locator('#bulkN').textContent()) === '2 selected', 'selecting rows shows the bulk bar');
    await page.locator('#bulkbar [data-act=bgated]').tap();
    await page.waitForFunction(() => /2 items set to gated/.test(document.querySelector('#toast').textContent));
    ok(JSON.stringify(lastPost(st).ids.slice().sort()) === '["104","106"]' && lastPost(st).risk_class === 'GATED', 'bulk set risk sends one request with every id');
    ok((await page.locator('#bulkbar [data-act=bdropask]').textContent()) === 'Close', 'the bulk drop control is labelled Close');
    // weekly list lives on Proposals and approves as SAFE
    await tab(page, 'proposals', true);
    await page.locator('#sec-week input.wkbox').first().check();
    await page.locator('#wkGo').tap();
    await page.waitForFunction(() => /Approved 1 item/.test(document.querySelector('#toast').textContent));
    ok(st.approves.length === 1 && st.approves[0].items[0].risk_class === 'SAFE' && (await page.locator('#sec-week input.wkbox').count()) === 1, 'weekly review: only the new finding is offered, and it is approved as SAFE');
    // queue cannot load
    st.failQueue = true; await page.locator('#refresh').tap();
    await page.waitForSelector('#body .banner');
    ok(/Could not load the queue/.test(await page.locator('#body .banner').textContent()) && (await page.locator('#body [data-act=reload]').count()) === 1, 'if the queue cannot load the page says so with a Try again button');
    st.failQueue = false; await page.locator('#body [data-act=reload]').tap(); await page.waitForSelector('.item');
    ok(await noSideScroll(page), 'still no sideways scroll after all of that');
    ok(errors.length === 0, 'no page errors ' + JSON.stringify(errors));
    await ctx.close();
  }

  // ---------- 2. Tablet, 900px: one full-width list, detail inline ----------
  {
    const { ctx, page } = await open(browser, { w: 900, h: 900 });
    ok(await page.evaluate(() => getComputedStyle(document.querySelector('.grp .list')).gridTemplateColumns.split(' ').length) === 1, 'one list column at 900px');
    const wd = await page.evaluate(() => ({ list: document.querySelector('.grp .list').getBoundingClientRect().width, w: window.innerWidth }));
    ok(wd.list > wd.w * 0.9, 'the list uses the full width at 900px (' + Math.round(wd.list) + ' of ' + wd.w + ')');
    ok(await page.evaluate(() => getComputedStyle(document.getElementById('pane')).display) === 'none' && await noSideScroll(page), 'no detail pane and no sideways scroll at 900px');
    await item(page, '106').locator('.ctitle').click();
    ok((await item(page, '106').locator('.detail').count()) === 1 && /Merge/.test(await item(page, '106').locator('.detail').textContent()), 'detail opens inline at 900px');
    await tab(page, 'proposals');
    await shot(page, 'tablet-900-proposals');
    await tab(page, 'needs');
    await shot(page, 'tablet-900-needs');
    await ctx.close();
  }

  // ---------- 3. Laptop 1366 and desktop 1920: list + detail pane ----------
  for (const w of [1366, 1920]) {
    const { ctx, page, st, errors } = await open(browser, { w, h: w === 1366 ? 768 : 1080 });
    const geo = await page.evaluate(() => {
      const main = document.querySelector('.layout .main').getBoundingClientRect(), pane = document.getElementById('pane').getBoundingClientRect();
      const it = document.querySelector('.layout .main .item[data-id="106"]'), ir = it.getBoundingClientRect(), imp = it.querySelector('.impact').getBoundingClientRect(), bt = it.querySelector('.iact').getBoundingClientRect();
      return { main: main.width, mainRight: main.right, paneLeft: pane.left, paneW: pane.width, itemW: ir.width, impactLeft: imp.left, btnLeft: bt.left, btnRight: bt.right, itemRight: ir.right, board: !!document.querySelector('.board'), bodyW: document.querySelector('.wrap').getBoundingClientRect().width };
    });
    ok(!geo.board, w + 'px: the 5-column board is gone');
    ok(geo.paneW >= 340 && geo.paneLeft >= geo.mainRight, w + 'px: the detail pane sits to the right of the list (' + Math.round(geo.paneW) + 'px wide)');
    ok(geo.bodyW > w * 0.95 && geo.itemW > w * 0.5, w + 'px: the page uses the full width, each row is ' + Math.round(geo.itemW) + 'px wide');
    ok(geo.btnLeft > geo.impactLeft && geo.itemRight - geo.btnRight < 24, w + 'px: the main button sits at the right end of the row');
    ok(await noSideScroll(page), 'no sideways scroll at ' + w + 'px');
    const over = await page.evaluate(() => [...document.querySelectorAll('.layout .main .item')].filter(it => [...it.querySelectorAll('.impact,.isub,.chip,.flag,.btn')].some(e => { const r = e.getBoundingClientRect(), p = it.getBoundingClientRect(); return r.width > 0 && (r.right > p.right + 1 || r.left < p.left - 1); })).map(e => e.dataset.id));
    ok(over.length === 0, w + 'px: no text or chip runs outside its row ' + JSON.stringify(over));
    await shot(page, 'desktop-' + w + '-needs');
    await item(page, '106').locator('.ctitle').click();
    const pane = page.locator('#pane');
    const firstLines = (await pane.innerText()).split('\n').map(s => s.trim()).filter(Boolean);
    ok(/TEST-Fix invoice totals/.test(firstLines[0]) && /^What changes when you merge:/.test(firstLines[1]), w + 'px: the pane opens with the title, then "What changes" first');
    ok(await pane.locator('details.dd').evaluate(e => !e.open) && /Why Gated/.test(await pane.locator('details.dd').textContent()), w + 'px: Details is collapsed and holds the risk reason');
    ok(await page.evaluate(() => getComputedStyle(document.querySelector('.layout .main .item[data-id="106"] .detail')).display) === 'none', w + 'px: the row itself stays compact');
    await pane.locator('[data-act=merge]').click();
    await page.waitForFunction(() => /Merge requested/.test(document.getElementById('pane').textContent));
    ok(lastPost(st).id === '106' && lastPost(st).merge_requested === true && /TEST-Fix invoice totals/.test(await pane.textContent()), w + 'px: Merge from the pane saves and the row stays selected');
    await shot(page, 'desktop-' + w + '-detail');
    await tab(page, 'proposals');
    ok((await heads(page)).join('|') === 'New proposals', w + 'px: the Proposals tab');
    await shot(page, 'desktop-' + w + '-proposals');
    if (w === 1920) {
      await tab(page, 'progress'); await shot(page, 'desktop-1920-progress');
      await tab(page, 'done'); await shot(page, 'desktop-1920-done');
    }
    ok(errors.length === 0, w + 'px: no page errors ' + JSON.stringify(errors));
    await ctx.close();
  }

  // ---------- 4. Phone and tablet shots of the other tabs ----------
  {
    const { ctx, page } = await open(browser, { w: 412, h: 915, touch: true });
    await tab(page, 'proposals', true); await shot(page, 'phone-412-proposals', true);
    await tab(page, 'progress', true); await shot(page, 'phone-412-progress', true);
    await ctx.close();
  }

  // ---------- 5. Missing new fields: the page still works (PR A not deployed yet) ----------
  {
    const old = DATA().map(r => { const o = {}; for (const k of Object.keys(r)) if (!['Kind', 'Plain_Impact', 'Merge_Requested_At', 'Merge_Result', 'PR_Verdict', 'Overlap_Verdict', 'Risk_Reason'].includes(k)) o[k] = r[k]; return o; });
    const { ctx, page, errors } = await open(browser, { w: 1366, h: 768, rows: old });
    ok((await item(page, '101').locator('.impact').textContent()) === 'Fewer wrong-trade declines.', 'without Plain_Impact the impact line falls back to Impact');
    ok((await item(page, '106').locator('.iact [data-act=merge]').count()) === 1 && (await item(page, '106').locator('.chip.kind').textContent()) === 'Built — waiting to merge', 'a PR-open row with a number is still a Merge row without a Kind column');
    ok(errors.length === 0, 'no page errors when the new columns are missing ' + JSON.stringify(errors));
    await ctx.close();
  }

  // ---------- 6. Build Queue v4: Clear these, steps, cards, groups, bulk Done / Yes / Merge chain ----------
  const STEP = (text, done, check) => ({ text, check: check || 'you confirm', key: 'k' + text.length + text.charCodeAt(0), done: !!done, done_at: done ? ago(1) : '', done_by: done ? 'Brett' : '', note: '' });
  const V4ROWS = () => [
    base({ ID: '201', Title: 'TEST-Turn on push-first texts', Kind: 'switch_on', Status: 'done', Build_State: 'live', Risk_Class: 'SAFE', PR_Number: '791', stage: 'merged', Business: 'Your AI System', Impact_Area: 'Saves You Time', Plain_Impact: 'Texts to you try a free push first.',
      Blocked_Reason: 'Flip push_first on.', steps: [STEP('Open Hub Config', true, 'Claude reads Config'), STEP('Set push_first to TRUE', false, 'Claude reads Config push_first'), STEP('Send yourself a test alert')], steps_all_done: false }),
    base({ ID: '202', Title: 'TEST-Turn on the cabin freeze alert', Kind: 'switch_on', Status: 'done', Build_State: 'live', Risk_Class: 'SAFE', PR_Number: '780', stage: 'merged', Business: 'Cabin', Impact_Area: 'Safety & Fixes', Plain_Impact: 'You get a text before the cabin pipes freeze.',
      steps: [STEP('Plug the sensor in'), STEP('Check the reading on the page', false, 'Claude reads the sensor log')], steps_all_done: false }),
    base({ ID: '203', Title: 'TEST-Turn on delivery cleanup', Kind: 'switch_on', Status: 'done', Build_State: 'live', Risk_Class: 'SAFE', PR_Number: '799', stage: 'merged', Business: 'RidgeCo Hub', Impact_Area: 'Operations', Plain_Impact: 'Old delivery rows tidy themselves.', Blocked_Reason: 'Run the cleanup once.', steps: [] }),
    base({ ID: '210', Title: 'queue #64 Phase 0 of 4: slim read', Kind: 'pr', Risk_Class: 'SAFE', PR_Number: '810', stage: 'pr_open', Business: 'Your AI System', Impact_Area: 'Cost', Plain_Impact: 'The overnight run reads 15 KB instead of 600 KB.', chain_after: '', chain_why: '' }),
    base({ ID: '211', Title: 'queue #64 Phase 1 of 4: next', Kind: 'pr', Risk_Class: 'GATED', Risk_Reason: 'It changes QuickBooks invoice totals.', PR_Number: '811', stage: 'pr_open', Business: 'Your AI System', Impact_Area: 'Cost', Plain_Impact: 'The build run uses the slim read.', chain_after: '810', chain_why: 'merge #810 first (Phase 0 of 4)' }),
    base({ ID: '212', Title: 'TEST-Untagged proposal', stage: 'review', Plain_Impact: 'A proposal with no group yet.' }),
  ];
  const V4CARDS = () => [
    { id: 'D-60', title: 'TEST: merge the push-first PR?', status: 'open', class: 'B', class_c: false, why: 'Texts to you would try a free push first.', recommend: 'Yes: merge #791.', source: 'nightly', created: ago(2), asked_count: 0, steps: [], steps_all_done: false, business: 'Your AI System', impact_area: 'Saves You Time', blocked: 'The push-first switch waits on this.', answer: '', answer_waiting: false, stuck: false, stuck_reason: '' },
    { id: 'D-61', title: 'TEST: drop the old SMS fallback?', status: 'open', class: 'B', class_c: false, why: 'Nobody has used it in 60 days.', recommend: 'Yes.', created: ago(100), asked_count: 1, steps: [], steps_all_done: false, business: 'RidgeCo Hub', impact_area: 'Cost', blocked: '', answer: '', answer_waiting: false, stuck: true, stuck_reason: 'open for 4 days' },
    { id: 'D-55', title: 'TEST: pay Cesar early this week?', status: 'open', class: 'C', class_c: true, why: 'He asked for the money before Friday.', recommend: 'No.', created: ago(3), asked_count: 0, steps: [], steps_all_done: false, business: 'RidgeCo Hub', impact_area: 'Revenue', blocked: '', answer: '', answer_waiting: false, stuck: false, stuck_reason: '' },
    { id: 'D-41', title: 'TEST: set up the YubiKey', status: 'answered', class: 'B', class_c: false, why: '', created: ago(200), asked_count: 0, steps: [STEP('Plug in the key'), STEP('Tap it on the sign-in page', false, 'Claude checks the login')], steps_all_done: false, business: '', impact_area: '', blocked: '', answer: '', answer_waiting: false, stuck: false, stuck_reason: '' },
  ];
  {
    const { ctx, page, st, errors } = await open(browser, { w: 412, h: 915, touch: true, rows: V4ROWS(), cards: V4CARDS(), leftOut: 7 });
    await tab(page, 'needs', true);
    ok((await heads(page)).slice(0, 3).join('|') === 'Merge|Decisions|Clear these' && (await counts(page)).slice(1, 3).join() === '4,3', 'v5: Merge, then the 4 decision cards on their own, then the 3 Turn on items: ' + (await heads(page)).join('|') + ' ' + (await counts(page)).join());
    ok(/7 older finished items not shown/.test(await page.locator('#counts').textContent()), 'the header says how many older finished rows were left out (no toast)');
    ok(st.gets.some(g => g.startsWith('/ops-queue?view=page')) && !st.gets.some(g => g.includes('all=1')), 'the page reads ?view=page, not the old newest-400 read');
    // v5: decision cards have their own section, so the group order is checked on both
    const bizOf = (g) => page.locator('.grp[data-g=' + g + '] details.fold.biz > summary > span:first-child').allTextContents();
    const co = await bizOf('cards'), so = await bizOf('clear');
    ok(co.join('|') === 'RidgeCo Hub|Your AI System|Untagged' && so.join('|') === 'RidgeCo Hub|Cabin|Your AI System', 'both lists are grouped by business in Brett\'s order, Untagged last: ' + co.join('|') + ' / ' + so.join('|'));
    const hubImp = await page.locator('.grp[data-g=cards] details.fold.biz[data-fold="cards|RidgeCo Hub"] details.fold.imp > summary > span:first-child').allTextContents();
    ok(hubImp.join('|') === 'Revenue|Cost', 'inside a business, impact groups follow the fixed order: ' + hubImp.join('|'));
    ok(/1 stuck/.test(await page.locator('.grp[data-g=cards] details.fold.biz[data-fold="cards|RidgeCo Hub"] > summary').textContent()), 'a group header shows its stuck count');
    // steps on the card itself
    const c201 = item(page, '201');
    ok((await c201.locator('.steps li').count()) === 3 && (await c201.locator('.stepbox:checked').count()) === 1 && /Claude checks: Claude reads Config push_first/.test(await c201.textContent()) && /You confirm this one/.test(await c201.textContent()), 'a Turn on card lists its steps with tick boxes and how each is checked');
    ok(/What is left:\s*Flip push_first on\./.test(await c201.textContent()), 'the card says what is left');
    ok((await item(page, '203').locator('.stepbox').count()) === 0 && /Steps being written/.test(await item(page, '203').textContent()) && (await item(page, '203').locator('[data-act=stepsdone]').count()) === 0, 'no steps yet: "Steps being written" and no Done');
    await c201.locator('.stepbox').nth(1).tap();
    await page.waitForFunction(() => document.querySelectorAll('.layout .main .item[data-id="201"] .stepbox:checked').length === 2);
    ok(JSON.stringify(lastPost(st)) === JSON.stringify({ id: '201', step_index: 1, done: true }), 'ticking one step posts that step only (never the whole list)');
    const d41 = item(page, 'card:D-41');
    await d41.locator('.stepbox').first().tap();
    await page.waitForFunction(() => document.querySelectorAll('.layout .main .item[data-id="card:D-41"] .stepbox:checked').length === 1);
    ok(JSON.stringify(st.answers[st.answers.length - 1]) === JSON.stringify({ id: 'D-41', step_index: 0, done: true }), 'a step on a carried-out decision card is ticked through the decision route');
    // bulk Done
    await item(page, '201').locator('input.bulk').check(); await item(page, '202').locator('input.bulk').check(); await item(page, '203').locator('input.bulk').check();
    ok(await page.locator('#bulkbar [data-act=bdone]').isVisible() && !(await page.locator('#bulkbar [data-act=byes]').isVisible()) && !(await page.locator('#bulkbar [data-act=bmerge]').isVisible()), 'with Turn on items selected the bar offers Done (not Answer Yes or Merge)');
    const before = st.posts.length;
    await page.locator('#bulkbar [data-act=bdone]').tap();
    await page.waitForFunction(() => /done/.test(document.getElementById('toast').textContent));
    ok(JSON.stringify(st.posts.slice(before)) === JSON.stringify([{ ids: ['201', '202'], step_index: 'all', done: true }]), 'Done on 3 items: one request ticks every step of the two that have steps');
    ok(/2 items done/.test(await page.locator('#toast').textContent()) && /Not ticked \(no steps yet\): #203/.test(await page.locator('#toast').textContent()), 'the item with no steps is named, never skipped quietly: ' + (await page.locator('#toast').textContent()).trim());
    // Answer Yes: class C refused in bulk, the rest go
    await item(page, 'card:D-60').locator('input.bulk').check(); await item(page, 'card:D-55').locator('input.bulk').check();
    const a0 = st.answers.length;
    await page.locator('#bulkbar [data-act=byes]').tap();
    ok(st.answers.length === a0 && /each one is answered on its own card: D-55/.test(await page.locator('#toast').textContent()), 'a bulk Yes that includes a money/login card is refused with the reason, nothing sent');
    await item(page, 'card:D-55').locator('input.bulk').uncheck(); await item(page, 'card:D-61').locator('input.bulk').check();
    await page.locator('#bulkbar [data-act=byes]').tap();
    await page.waitForFunction(() => /answered Yes/.test(document.getElementById('toast').textContent));
    ok(JSON.stringify(st.answers[st.answers.length - 1]) === JSON.stringify({ ids: ['D-60', 'D-61'], answer: 'yes' }), 'Answer Yes on two cards sends one bulk answer');
    ok(/You said yes\. Claude carries it out on the next hourly run/.test(await item(page, 'card:D-60').textContent()), 'an answered card says what happens next');
    // class C one at a time with a confirm
    const d55 = item(page, 'card:D-55');
    await d55.locator('[data-act=cyes]').tap();
    ok(await d55.locator('.confirmrow').isVisible() && st.answers[st.answers.length - 1].id !== 'D-55', 'Yes on a money card shows a confirm line first and sends nothing');
    await d55.locator('[data-act=cconfirm]').tap();
    await page.waitForFunction(() => /D-55: yes saved/.test(document.getElementById('toast').textContent));
    ok(JSON.stringify(st.answers[st.answers.length - 1]) === JSON.stringify({ id: 'D-55', answer: 'yes', confirm: true }), 'Confirm Yes sends the answer with confirm:true');
    // More info
    const d61 = item(page, 'card:D-61');
    ok(/Stuck: open for 4 days/.test(await d61.textContent()), 'a stuck card says why (Q7)');
    // filters
    await page.locator('#fStuck').tap();
    ok((await page.locator('.layout .main .item').evaluateAll(els => els.map(e => e.dataset.id).join())).includes('card:D-61'), 'the Stuck filter includes stuck decision cards');
    await page.locator('#fStuck').tap(); await page.locator('#fMine').tap();
    const mine = await page.locator('.layout .main .item').evaluateAll(els => els.map(e => e.dataset.id));
    ok(['card:D-60', 'card:D-61', 'card:D-55', 'card:D-41', '201'].every(id => mine.includes(id)) && !mine.includes('212'), 'Waiting on me includes every decision card and the Turn on items, not plain proposals');
    await page.locator('#fMine').tap();
    await page.selectOption('#fBiz', 'Cabin');
    ok((await page.locator('.layout .main .item').evaluateAll(els => els.map(e => e.dataset.id).join())) === '202', 'the Business filter narrows to one business');
    await page.selectOption('#fBiz', '');
    // Move to group
    await item(page, '212').locator('.ctitle').tap();
    await item(page, '212').locator('select.mbiz').selectOption('New Ventures'); await item(page, '212').locator('select.mimp').selectOption('Revenue');
    await item(page, '212').locator('[data-act=movegroup]').tap();
    await page.waitForFunction(() => /Moved to New Ventures/.test(document.getElementById('toast').textContent));
    ok(JSON.stringify(lastPost(st)) === JSON.stringify({ id: '212', business: 'New Ventures', impact_area: 'Revenue' }), 'Move to group saves Business and Impact');
    // collapse remembered
    // (closed directly: headless touch emulation sometimes delivers one tap on a <summary> as two clicks, which reopens it)
    await page.locator('.grp[data-g=clear] details.fold.biz[data-fold="clear|Cabin"]').evaluate(d => { d.open = false; });
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('prop_folds') || '{}')['clear|Cabin'] === 0, null, { timeout: 3000 }).catch(() => {});
    ok(await page.evaluate(() => JSON.parse(localStorage.getItem('prop_folds') || '{}')['clear|Cabin'] === 0), 'a collapsed group is saved on this device');
    await page.reload(); await page.waitForFunction(() => document.querySelectorAll('.item').length > 2);
    await tab(page, 'needs', true);
    ok(await page.locator('.grp[data-g=clear] details.fold.biz[data-fold="clear|Cabin"]').evaluate(e => !e.open) && /1/.test(await page.locator('.grp[data-g=clear] details.fold.biz[data-fold="clear|Cabin"] > summary .count').textContent()), 'after a reload the group is still collapsed and its header still shows the count');
    await shot(page, 'v4-phone-412-clear', true);
    const audit = await page.evaluate(() => {
      const small = [], tiny = [];
      document.querySelectorAll('body *').forEach(e => { if (!e.offsetParent && e.tagName !== 'BODY') return; const cs = getComputedStyle(e); if (e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(cs.fontSize) < 13) small.push(e.tagName + '.' + e.className + ' ' + cs.fontSize); });
      document.querySelectorAll('.stp, details.fold > summary, .grp button, #bulkbar button').forEach(e => { if (!e.offsetParent) return; const r = e.getBoundingClientRect(); if (r.height < 44) tiny.push(e.className + ' ' + Math.round(r.height)); });
      return { small, tiny };
    });
    ok(audit.small.length === 0, 'v4: no text under 13px ' + JSON.stringify(audit.small.slice(0, 5)));
    ok(audit.tiny.length === 0, 'v4: step rows, group headers and buttons are at least 44px tall ' + JSON.stringify(audit.tiny.slice(0, 5)));
    ok(await noSideScroll(page), 'v4: no sideways scroll at 412px');
    ok(errors.length === 0, 'v4 phone: no page errors ' + JSON.stringify(errors));
    await ctx.close();
  }
  // bulk Merge with a chain, at desktop width
  for (const w of [900, 1366, 1920]) {
    const { ctx, page, st, errors } = await open(browser, { w, h: w === 1920 ? 1080 : 800, rows: V4ROWS(), cards: V4CARDS() });
    if (w === 1366) {
      ok((await item(page, '211').locator('.iact button:not([data-act=listen])').textContent()) === 'Merge #810 first' && await item(page, '211').locator('.iact button:not([data-act=listen])').isDisabled(), 'the later PR in a chain is locked: "Merge #810 first"');
      ok(/Merge #810 first \(Phase 0 of 4\)\. Select both and press Merge/.test(await item(page, '211').textContent()), 'the chain is described on the card');
      await item(page, '211').locator('input.bulk').check();
      await page.locator('#bulkbar [data-act=bmerge]').click();
      ok(/Not sent: PR #811 \(merge #810 first; select it too\)/.test(await page.locator('#mclist').textContent()) && await page.locator('#mcgo').isDisabled(), 'Merge on the later PR alone: the confirm screen says it is not sent and why');
      await page.locator('[data-act=closemerge]').click();
      await item(page, '210').locator('input.bulk').check();
      await page.locator('#bulkbar [data-act=bmerge]').click();
      const rows = await page.locator('#mclist .mrow').allTextContents();
      ok(rows.length === 2 && /PR #810/.test(rows[0]) && /PR #811/.test(rows[1]) && /Waits for #810/.test(rows[1]), 'with both picked the confirm screen lists them in chain order: ' + rows.join(' / '));
      ok(/1 of these is gated/.test(await page.locator('#mclist').textContent()) && /Gated: It changes QuickBooks invoice totals/.test(rows[1]), 'money PRs are flagged on the confirm screen');
      await shot(page, 'v4-desktop-1366-merge-confirm');
      const p0 = st.posts.length;
      await page.locator('#mcgo').click();
      await page.waitForFunction(() => /sent to merge/.test(document.getElementById('toast').textContent));
      ok(JSON.stringify(st.posts.slice(p0)) === JSON.stringify([{ ids: ['210', '211'], merge_requested: true, merge_after: { '211': '810' } }]), 'one tap sends both, in order; only the chained one carries a wait-for (an order the helper stored is never cleared)');
    }
    await tab(page, 'needs');
    await shot(page, 'v4-' + w + '-needs', true);
    ok(await noSideScroll(page), 'v4: no sideways scroll at ' + w + 'px');
    ok(errors.length === 0, 'v4 ' + w + 'px: no page errors ' + JSON.stringify(errors));
    await ctx.close();
  }
  // cards cannot be read; old Hub without the v4 read
  {
    const { ctx, page, errors } = await open(browser, { w: 412, h: 915, touch: true, rows: V4ROWS(), failCards: true });
    await tab(page, 'needs', true);
    ok(/Decision cards could not be loaded: Not found/.test(await page.locator('.grp[data-g=cards]').textContent()) && (await page.locator('.grp[data-g=cards] [data-act=reload]').count()) === 1, 'when the cards cannot be read the Clear these section says so with Try again');
    ok(errors.length === 0, 'no page errors when the cards fail ' + JSON.stringify(errors));
    await ctx.close();
  }
  {
    const { ctx, page, st, errors } = await open(browser, { w: 1366, h: 768, rows: V4ROWS(), oldWorker: true });
    ok(st.gets.some(g => g.includes('all=1')), 'a Hub without the v4 read: the page falls back to the old read');
    ok(errors.length === 0, 'no page errors on an old Hub ' + JSON.stringify(errors));
    await ctx.close();
  }

  // ---------- 7. v5 (Dec 22 2026): waiting bar, new vs looked at, plain descriptions, blockers ----------
  {
    const rows = () => [
      base({ ID: '301', Title: 'TEST-Ads for deck repair', stage: 'review', Plain_Impact: 'More deck jobs.' }),
      base({ ID: '302', Title: 'TEST-Written up', stage: 'review', Detail: 'What gets built: a page.\nWhat it is worth: two hours a week.', Plain_Impact: 'Saves two hours.' }),
      base({ ID: '303', Title: 'TEST-Seen last week', stage: 'review', Seen_At: ago(100), Plain_Impact: 'Old one.' }),
      base({ ID: '304', Title: 'TEST-Needs the license', stage: 'blocked', held_stage: 'review', Blockers: 'B1', held_by: [{ id: 'B1', name: 'No MHIC license' }], Plain_Impact: 'Home shows.' }),
      base({ ID: '305', Title: 'TEST-A PR', Kind: 'pr', Risk_Class: 'SAFE', PR_Number: '813', stage: 'pr_open', Plain_Impact: 'Ticks stop vanishing.' }),
    ];
    const cards = [{ id: 'D-1', title: 'TEST: a question', status: 'open', class: 'B', class_c: false, why: 'x', steps: [], steps_all_done: false }, { id: 'D-2', title: 'TEST: answered long ago', status: 'answered', class: 'B', class_c: false, steps: [], steps_all_done: false, stuck: true, stuck_reason: 'answered 9 days ago' }];
    const ctx0 = await open(browser, { w: 412, h: 915, touch: true, rows: rows(), cards });
    const { ctx, page, st, errors } = ctx0;
    await page.evaluate(() => localStorage.setItem('prop_tab', 'proposals')); await page.reload(); await page.waitForFunction(() => document.querySelectorAll('.item').length > 1);
    ok(!(await page.locator('#fStage').isVisible()), 'v5: on a phone the filters are folded away'); await page.locator('#fToggle').tap(); ok(await page.locator('#fStage').isVisible(), '...and open with one tap'); await page.locator('#fToggle').tap();
    ok(await page.locator('#tab-needs').getAttribute('aria-selected') === 'true', 'v5: with a merge or decision waiting the page opens on Needs you, whatever tab was used last');
    await tab(page, 'proposals', true);
    ok((await page.locator('#waitbar').innerText()).replace(/\s+/g, ' ').trim() === '1 to merge 1 decisions 0 to clear 2 new proposals', 'the waiting bar is on every tab: ' + (await page.locator('#waitbar').innerText()).replace(/\s+/g, ' '));
    ok((await page.locator('.layout .main .item').evaluateAll(e => e.map(x => x.dataset.id).sort().join())) === '301,302', 'Proposals shows only the new ones');
    await page.locator('[data-act=showseen]').tap(); ok(await item(page, '303').count() === 1, 'the looked-at ones open on request');
    await shot(page, 'v5-412-proposals', true);
    await item(page, '302').locator('.ctitle').tap();
    ok(/two hours a week/.test(await item(page, '302').locator('.plain').textContent()) && !/raw notes/.test(await item(page, '302').textContent()), 'an open item shows its plain description, not behind Details');
    await item(page, '301').locator('.ctitle').tap();
    ok(/raw notes/.test(await item(page, '301').textContent()), 'an item with none says so');
    await shot(page, 'v5-412-open-item', true);
    await item(page, '301').locator('[data-act=clarifyask]').tap(); await item(page, '301').locator('input.cask').fill('what is it?'); await item(page, '301').locator('[data-act=clarify]').tap();
    await page.waitForFunction(() => /Asked\. Claude rewrites it/.test(document.getElementById('toast').textContent));
    ok(JSON.stringify(lastPost(st)) === JSON.stringify({ id: '301', clarify: 'what is it?' }) && /You asked for a clearer description/.test(await item(page, '301').textContent()), 'Make this clearer sends the question and shows it is asked');
    await item(page, '301').locator('input.blkpick[value=B1]').check(); await item(page, '301').locator('input.why').fill('cannot advertise'); await item(page, '301').locator('[data-act=saveblockers]').tap();
    await page.waitForFunction(() => !document.querySelector('.layout .main .item[data-id="301"]'));
    ok(JSON.stringify(lastPost(st)) === JSON.stringify({ id: '301', blockers: ['B1'], feedback: 'cannot advertise' }), 'blocking an item saves the blocker and the reason, and it leaves Proposals');
    await page.locator('[data-act=seenall]').tap(); await page.waitForFunction(() => /marked as looked at/.test(document.getElementById('toast').textContent));
    ok(JSON.stringify(lastPost(st)) === JSON.stringify({ ids: ['302'], seen: true }), 'Mark all as looked at covers the new ones only');
    await tab(page, 'held', true);
    ok(/holding 2 items/.test(await page.locator('[data-blk=B1]').textContent()) && /Is this still true\?/.test(await page.locator('[data-blk=B1]').textContent()) && (await page.locator('.grp[data-g="held-B1"] .item').count()) === 2, 'the Blocked tab lists each blocker, how many it holds, and asks if it is still true');
    ok((await page.locator('.grp[data-g="held-B1"] [data-act=approve]').count()) === 0, 'a held item offers no Approve button on its card');
    await shot(page, 'v5-412-blocked', true);
    ok(await noSideScroll(page), 'v5: no sideways scroll');
    const small = await page.evaluate(() => [...document.querySelectorAll('#waitbar button, #sec-blockers button, .blkset label')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 44).length);
    ok(small === 0, 'v5 buttons are at least 44px tall');
    await page.locator('[data-blk=B1] [data-act=blkoff]').tap(); await page.waitForFunction(() => /No MHIC license cleared\. 2 items/.test(document.getElementById('toast').textContent));
    ok(JSON.stringify(st.blkPosts[0]) === JSON.stringify({ id: 'B1', active: false }) && (await page.locator('.grp[data-g="held-B1"]').count()) === 0, 'No longer blocked opens everything it held');
    await page.locator('#newBlk').fill('No Friday availability'); await page.locator('[data-act=blkadd]').tap(); await page.waitForFunction(() => /Added No Friday/.test(document.getElementById('toast').textContent));
    ok(st.blkPosts[1].name === 'No Friday availability' && await page.locator('[data-blk=B9]').count() === 1, 'a new blocker can be added');
    await page.locator('#waitbar [data-g=cards]').tap();
    ok(await page.locator('#tab-needs').getAttribute('aria-selected') === 'true' && /You answered, Claude has not finished \(1\)/.test(await page.locator('.grp[data-g=cards]').textContent()), 'the bar jumps to Decisions, which also lists answers nobody finished');
    await shot(page, 'v5-412-needs', true);
    ok(errors.length === 0, 'v5: no page errors ' + JSON.stringify(errors)); await ctx.close();
    const d = await open(browser, { w: 1366, h: 800, rows: rows(), cards }); await shot(d.page, 'v5-1366-needs', true); await tab(d.page, 'proposals'); await item(d.page, '301').locator('input.bulk').check(); await item(d.page, '302').locator('input.bulk').check(); await d.page.locator('#bulkBlk').selectOption('B1'); await d.page.locator('[data-act=bblock]').click(); await d.page.waitForFunction(() => /blocked by No MHIC license/.test(document.getElementById('toast').textContent)); ok(JSON.stringify(lastPost(d.st)) === JSON.stringify({ ids: ['301', '302'], blockers: ['B1'] }) || JSON.stringify(lastPost(d.st).blockers) === '["B1"]', 'several items can be blocked at once'); await tab(d.page, 'held'); await shot(d.page, 'v5-1366-blocked', true); ok(await noSideScroll(d.page) && !d.errors.length, 'v5: desktop is clean'); await d.ctx.close();
  }

  await browser.close();
  console.log('\nqueue-v4 UI: ' + n + '/' + n + ' checks passed. Screenshots in ' + SHOTS);
})().catch(e => { console.error('FAILED — ' + (e && e.stack || e)); process.exit(1); });
