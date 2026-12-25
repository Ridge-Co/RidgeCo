// Listen button (Dec 25 2026): real Chromium against proposals.html with a stand-in voice (headless Chrome has none) and every Hub call answered
// with made-up data. Run: CHROME_PATH=/usr/bin/google-chrome node test/manual-verify-listen-ui.mjs     Screenshots: $SHOTS
import { chromium } from 'playwright';
import path from 'path'; import os from 'os'; import fs from 'fs'; import { fileURLToPath } from 'url'; import assert from 'node:assert';
const PAGE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'proposals.html');
const SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'listen-shots'); fs.mkdirSync(SHOTS, { recursive: true });
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; console.log('PASS: ' + m); };
const base = (o) => Object.assign({ Timestamp: new Date().toISOString(), Problem: 'Problem text.', Impact: 'Worth text.', First_Step: 'First step text.', Effort: 'S', Status: 'proposed', Risk_Class: '', Business: 'RidgeCo Hub', Impact_Area: 'Operations', steps: [] }, o);
const ago = (h) => new Date(Date.now() - h * 3600e3).toISOString();   // Needs you lists newest first
const ROWS = () => [
  base({ Timestamp: ago(1), ID: '201', Rank: '1', Title: 'TEST-First idea', stage: 'review', Plain_Impact: 'Alpha changes.', How_Line: 'Alpha how.' }),
  base({ Timestamp: ago(2), ID: '202', Rank: '2', Title: 'TEST-Second idea', stage: 'review', Plain_Impact: 'Bravo changes.', Detail: 'Bravo in full. See https://x.test/a.' }),
  base({ Timestamp: ago(3), ID: '203', Rank: '3', Title: 'TEST-Third idea', stage: 'review', Plain_Impact: 'Charlie changes.' }),
  base({ ID: '301', Title: 'TEST-Built one', Kind: 'pr', stage: 'pr_open', PR_Number: '900', Risk_Class: 'GATED', Risk_Reason: 'It changes invoices.', Risk_Checked_At: new Date().toISOString(), risk_checked: true, Plain_Impact: 'Delta changes.' })];
const CARDS = () => [{ id: 'D-1', title: 'TEST-Plain card', why: 'Because.', recommend: 'Yes.', status: 'open', class_c: false, steps: [] }, { id: 'D-2', title: 'TEST-Money card', why: 'Because money.', status: 'open', class_c: true, steps: [] }];
async function open(browser, o = {}) {
  const ctx = await browser.newContext(o.w > 700 ? { viewport: { width: o.w, height: 900 } } : { viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true });
  await ctx.addInitScript((mode) => {
    localStorage.setItem('mh_auth', 'adm'); if (!localStorage.getItem('prop_tab')) localStorage.setItem('prop_tab', 'needs');
    const V = window.__v = { said: [], mode, ms: 25, cur: null, cancels: 0, fails: [] };
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    const s = { speaking: false, pending: false,
      cancel() { V.cancels++; const u = V.cur; V.cur = null; s.speaking = false; if (u && u.onerror) setTimeout(() => u.onerror({ error: 'interrupted' }), 1); },   // Android fires this late
      speak(u) { V.said.push(u.text); V.rate = u.rate; if (V.mode === 'silent') return; V.cur = u; s.speaking = true; setTimeout(() => { if (V.cur !== u) return; u.onstart && u.onstart(); if (V.mode === 'hold') return; if (V.mode === 'error') { V.cur = null; s.speaking = false; return u.onerror({ error: 'synthesis-failed' }); } setTimeout(() => { if (V.cur !== u) return; V.cur = null; s.speaking = false; u.onend(); }, V.ms); }, 3); } };
    if (mode === 'none') { delete window.SpeechSynthesisUtterance; Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true }); } else Object.defineProperty(window, 'speechSynthesis', { value: s, configurable: true });
  }, o.mode || 'ok');
  const page = await ctx.newPage(), st = { rows: ROWS(), cards: CARDS(), posts: [], answers: [], fail: false, ver: 'v1' }, errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.route(/^https?:/, async (route) => {
    const u = route.request().url(), m = route.request().method(), body = m === 'POST' ? JSON.parse(route.request().postData() || '{}') : null;
    const send = (d, s = 200) => route.fulfill({ status: s, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(d) });
    if (u.includes('api.github.com')) return send([]);
    if (u.endsWith('/version')) return send({ version: st.ver });
    if (u.includes('/ops-review-log')) return send({ ok: true, rows: [] });
    if (u.includes('/ops-queue/blockers')) return send({ ok: true, blockers: [] });
    if (u.includes('/decision-inbox/cards')) return send({ ok: true, cards: st.cards, mirrored_at: new Date().toISOString() });
    if (u.endsWith('/decision-inbox/answer')) { st.answers.push(body); st.cards.find((c) => c.id === body.id).answer_waiting = true; return send({ ok: true }); }
    if (u.includes('/ops-queue?view=page')) return send({ ok: true, view: 'page', queue: st.rows });
    if (u.endsWith('/ops-queue-stage')) {
      st.posts.push(body); if (st.fail) return send({ ok: false, error: 'the save did not stick' }, 500);
      const one = (id) => { const r = st.rows.find((x) => x.ID === id); if (body.stage) r.stage = body.stage; if (body.seen) r.Seen_At = new Date().toISOString(); if (body.merge_requested !== undefined) r.Merge_Requested_At = body.merge_requested ? new Date().toISOString() : ''; if (body.risk_class) r.Risk_Class = body.risk_class; return { id, ok: true, risk_class: r.Risk_Class || 'SAFE', warnings: [] }; };
      return body.ids ? send({ ok: true, bulk: true, results: body.ids.map(one) }) : send(one(body.id));
    }
    return send({ ok: true });
  });
  await page.goto('file://' + PAGE); await page.waitForSelector('.item');
  return { ctx, page, st, errors };
}
const P = '#rc-listen', status = (p) => p.locator(P + ' .st').textContent(), said = (p) => p.evaluate(() => window.__v.said), listen = (p, id) => p.locator('.main .item[data-id="' + id + '"] [data-act=listen]').click();
const press = (p, t) => p.locator(P + ' button', { hasText: new RegExp('^' + t + '$') }).click(), until = (p, t) => p.waitForFunction((x) => document.querySelector('#rc-listen .st').textContent.includes(x), t, { timeout: 20000 });
const shot = async (p, f) => { await p.screenshot({ path: path.join(SHOTS, f + '.png') }); };

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
{ // one item only, then approve, undo, next
  const { ctx, page, st, errors } = await open(browser);
  ok(await page.locator('.main .item').count() === await page.locator('.main [data-act=listen]').count(), 'every item and decision card has a Listen button');
  await listen(page, '201'); await until(page, 'Finished');
  let t = (await said(page)).join(' ');
  ok(/Item 201\. TEST-First idea.*What changes: Alpha changes\..*How: Alpha how\./.test(t), 'reads the picked item, title first'); ok(!/Bravo|Charlie|Delta/.test(t), 'and nothing from the items around it');
  ok(st.posts.length === 0, 'listening alone changes nothing');
  await shot(page, 'phone-finished');
  for (const b of await page.locator(P + ' .r button').all()) { const r = await b.boundingBox(); ok(r.height >= 64 && r.width >= 90, 'big button: ' + await b.textContent()); }
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no sideways scroll');
  await press(page, 'Approve'); await until(page, 'Approved as safe');
  ok(st.posts.length === 1 && st.posts[0].stage === 'approved' && st.posts[0].id === '201', 'Approve saves once, on the right item'); ok((await said(page)).at(-1) === 'Approved as safe.', 'and says so out loud');
  await press(page, 'Undo approve'); await until(page, 'Sent back'); ok(st.rows[0].stage === 'review', 'Undo puts it back');
  await press(page, 'Approve'); await until(page, 'Approved as safe');
  await press(page, 'Next'); await page.waitForFunction(() => window.RCListen.current() === '202'); await until(page, 'Finished');
  t = (await said(page)).join(' '); ok(/Bravo in full\. See link/.test(t), 'Next goes to the one after it, even though the approved one left the list'); ok(!/x\.test/.test(t), 'links are not spelled out');
  st.fail = true; await press(page, 'Approve'); await until(page, 'did not save');
  ok(/bad/.test(await page.locator(P + ' .st').getAttribute('class')) && /did not save/.test((await said(page)).at(-1)), 'a failed save is shown and spoken'); ok(await page.locator(P + ' .acts button', { hasText: 'Approve' }).isEnabled(), 'and Approve can be tapped again'); await shot(page, 'phone-failed');
  st.fail = false; await press(page, 'Snooze'); await until(page, 'Snoozed'); ok(st.posts.at(-1).snooze_days === 21, 'Snooze uses the page default');
  await press(page, 'Next'); await until(page, 'Finished'); const c = st.posts.length; await press(page, 'Next'); await until(page, 'last one'); await page.waitForTimeout(100);
  ok(st.posts.length === c, 'the end of the list says so');
  await press(page, 'Close'); await page.waitForTimeout(150); ok(st.posts.at(-1).seen === true && st.posts.at(-1).ids[0] === '203', 'an item heard to the end is marked looked at'); ok(!await page.locator(P).isVisible(), 'Close closes');
  ok(!errors.length, 'no page errors ' + errors); await ctx.close();
}
{ // pause, speed, stop, merge, cards
  const { ctx, page, st, errors } = await open(browser);
  await page.evaluate(() => { window.__v.mode = 'hold'; });
  await listen(page, '201'); await until(page, 'part 1 of'); await shot(page, 'phone-reading');
  await page.evaluate(() => { window.__v.mode = 'ok'; window.__v.ms = 300; }); await press(page, 'Pause'); await press(page, 'Play'); await until(page, 'part 3 of'); await press(page, 'Pause');
  const a = (await said(page)).length; await page.waitForTimeout(500); ok((await said(page)).length === a && /Paused at part 3/.test(await status(page)), 'Pause really stops');
  await press(page, 'Play'); await page.waitForTimeout(30); ok((await said(page)).at(-1) === (await said(page))[a - 1], 'Play carries on from the same sentence');
  await press(page, '1x'); await page.waitForTimeout(120); ok(await page.evaluate(() => window.__v.rate) === 1.25, 'speed changes while reading');
  await listen(page, '202'); await page.waitForTimeout(150); ok((await said(page)).at(-1).startsWith('Item 202'), 'tapping another item switches to it'); ok(await page.locator('.main [data-act=listen]', { hasText: 'Stop' }).count() === 1, 'only one item shows Stop');
  await page.locator('.main [data-act=listen]', { hasText: 'Stop' }).click(); ok(!await page.locator(P).isVisible(), 'Stop on the item closes the player');
  await page.waitForTimeout(100); ok(!st.posts.some((p) => p.seen), 'half-heard items are not marked looked at');
  await page.evaluate(() => { window.__v.ms = 10; });
  await listen(page, '301'); await until(page, 'Finished'); ok(/PR 900, item 301.*It is gated\. It changes invoices/.test((await said(page)).join(' ')), 'a PR says it is gated and why');
  await press(page, 'Merge'); await page.waitForTimeout(150); ok(!st.posts.some((p) => p.merge_requested) && (await said(page)).at(-1) === 'Tap again to merge.', 'one tap on Merge does nothing but ask'); await shot(page, 'phone-merge-armed');
  await press(page, 'Tap again to merge'); await until(page, 'Merge requested'); ok(st.posts.filter((p) => p.merge_requested).length === 1, 'the second tap asks for the merge once'); await press(page, 'Cancel merge'); await until(page, 'cancelled'); ok(st.rows[3].Merge_Requested_At === '', 'and it can be taken back');
  await listen(page, 'card:D-2'); await until(page, 'Finished'); ok(await page.locator(P + ' .acts button').count() === 0, 'a money card has no buttons in the player');
  await listen(page, 'card:D-1'); await until(page, 'Finished'); await press(page, 'Yes'); await page.waitForTimeout(100); ok(!st.answers.length, 'Yes asks first'); await press(page, 'Tap again for yes'); await until(page, 'You said yes'); ok(st.answers.length === 1 && st.answers[0].answer === 'yes', 'then answers once');
  await page.locator('.main .item[data-id="202"] input.bulk').check(); const q = await page.evaluate(() => [document.getElementById('rc-listen').getBoundingClientRect().bottom, document.getElementById('bulkbar').getBoundingClientRect().top]); ok(q[0] <= q[1] + 1, 'the player sits above the selection bar'); 
  ok(!errors.length, 'no page errors ' + errors); await ctx.close();
}
for (const [mode, want] of [['silent', 'did not start'], ['error', 'voice stopped'], ['none', 'cannot read aloud']]) {
  const { ctx, page, errors } = await open(browser, { mode }); await listen(page, '201'); await until(page, want); ok(/bad/.test(await page.locator(P + ' .st').getAttribute('class')) && !errors.length, 'voice problem is shown, never silent: ' + mode); await ctx.close();
}
{ // another app takes the speaker; a deploy lands while listening
  const { ctx, page, st } = await open(browser); await page.evaluate(() => { window.__v.mode = 'hold'; }); await listen(page, '201'); await until(page, 'part 1'); await page.waitForTimeout(50);
  await page.evaluate(() => window.__v.cur.onerror({ error: 'interrupted' })); await until(page, 'Something else used the speaker'); ok(true, 'a phone call or another app pauses it with a reason');
  await page.evaluate(() => { window.__stay = 1; }); st.ver = 'v2'; await page.waitForTimeout(61000); ok(await page.evaluate(() => window.__stay === 1), 'a new version does not reload the page mid-listen'); await ctx.close();
}
{ const { ctx, page } = await open(browser, { w: 1366 }); await listen(page, '202'); await until(page, 'Finished'); await shot(page, 'desktop'); ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'desktop: no sideways scroll'); await ctx.close(); }
await browser.close(); console.log('\nlisten UI: ' + n + ' checks passed. Screenshots in ' + SHOTS);
