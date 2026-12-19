// Build Queue "how" line (Dec 18 2026): line 2 of every card says what gets built and how. Real headless Chromium against proposals.html with every
// Hub and GitHub call intercepted (mock data only). Run: node test/manual-verify-queue-how-ui.mjs   Screenshots go to $SHOTS (default <tmp>/queue-how-shots).
// Checks: the line sits between the headline and "#ID · title", 14px, muted with 4.5:1 contrast, clamped to 2 lines, full text in Details; blank on an
// open row = amber "How: not worked out yet"; blank on a finished row = nothing; PR cards, the snoozed list and the weekly review show it; 360px has no side scroll.
import { chromium } from 'playwright';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { fileURLToPath } from 'url';
import assert from 'node:assert';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PAGE = process.env.PAGE_FILE || path.join(__dirname, '..', 'proposals.html');
const SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'queue-how-shots');
fs.mkdirSync(SHOTS, { recursive: true });
let n = 0; const ok = (c, m) => { assert.ok(c, m); n++; console.log('PASS — ' + m); };
const ago = (h) => new Date(Date.now() - h * 3600e3).toISOString();
const LONG = 'A Hub page that fills a supply-site cart from a work order parts list through API Anything, checks stock at the two nearest stores first, and is blocked until API Anything loads.';
const base = (o) => Object.assign({ Timestamp: ago(400), Rank: '', Problem: 'Parts runs take too long.', Impact: 'Faster parts runs.', Plain_Impact: '', Kind: '', Effort: 'S', Tag: '', First_Step: 'Review, then approve or close.', Status: 'proposed', Risk_Class: '', Brett_Note: '', Snooze_Until: '', PR_Number: '', Build_State: '', Stage: '', Stage_Log: '', Blocked_Reason: '', Blocked_On: '', Pinned: '', Merge_Requested_At: '', Risk_Checked_At: ago(1), risk_checked: true, Merge_Result: '', PR_Verdict: '', Overlap_Verdict: '', Dup_Of: '', Shipped_Match: '', How_Line: '', stuck: false, stage_hours: 5 }, o);
const DATA = () => [
  base({ ID: '446', Title: 'TEST-Parts carts at supply sites', stage: 'review', Plain_Impact: 'Claude could prepare parts carts at supply sites.', How_Line: LONG }),
  base({ ID: '447', Title: 'TEST-Blank how', stage: 'review', Plain_Impact: 'Vendors see the trade on each card.' }),
  base({ ID: '448', Title: 'TEST-PR card', Kind: 'pr', Status: 'done', Build_State: 'pr_open', Risk_Class: 'SAFE', PR_Number: '781', stage: 'pr_open', Plain_Impact: 'The draft bar lists what it restores.', How_Line: 'One shared script replaces the copied draft block on 9 pages; it lists each entry by label and clears drafts on save.' }),
  base({ ID: '449', Title: 'TEST-Live and blank', Status: 'done', Build_State: 'live', Risk_Class: 'SAFE', stage: 'live', Plain_Impact: 'Trash buttons are easier to hit.' }),
  base({ ID: '450', Title: 'TEST-Snoozed', stage: 'snoozed', Snooze_Until: new Date(Date.now() + 5 * 86400e3).toISOString(), Plain_Impact: 'A snoozed idea.', How_Line: 'Not worked out yet: the brief does not say which page gets the button.' }),
  base({ ID: '451', Title: '<img src=x onerror=window.__xss=1> TEST-odd', stage: 'review', Plain_Impact: 'Odd text.', How_Line: '<img src=x onerror=window.__xss=2> stays text' }),
];
const REVIEW = { ok: true, rows: [{ Timestamp: ago(20), Total_Jobs: '30', Success_Rate: '0.9', Escalation_Rate: '0.05', Stuck_Patterns: '', Proposal_JSON: JSON.stringify([
  { rank: 1, title: 'TEST-Archive old deliveries', problem: 'The list grows.', impact: 'Shorter list.', how: 'A toggle on the Deliveries page hides delivered rows older than 90 days.', effort: 'S' },
  { rank: 2, title: 'TEST-Weekly finding that sent no how line at all', problem: 'Owners ask twice for the same invoice copy.', impact: 'Fewer repeat questions.', effort: 'S' }]) }] };

async function open(browser, w, scheme) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, colorScheme: scheme || 'light' });
  await ctx.addInitScript(() => { try { localStorage.setItem('mh_auth', 'adm'); } catch (e) { console.warn(e); } });
  const page = await ctx.newPage();
  const rows = DATA();
  await page.route('https://api.github.com/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
  await page.route('https://maintenance-hub.brett-2f8.workers.dev/**', async route => {
    const u = route.request().url();
    const send = (d, s = 200) => route.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(d) });
    if (u.includes('/ops-review-log')) return send(REVIEW);
    if (u.includes('/ops-queue?all=1')) return send({ ok: true, all: true, count: rows.length, truncated: false, queue: rows });
    if (u.endsWith('/ops-queue/sync')) return send({ ok: true, checked: 0, changed: [], errors: [], stuck: [] });
    if (u.includes('/failures/open')) return send({ ok: true, counts: { open: 0 }, failures: [] });
    return send({ ok: true });
  });
  const errors = []; page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file://' + PAGE);
  await page.waitForFunction(() => document.querySelectorAll('.item').length > 1, null, { timeout: 15000 });
  return { ctx, page, errors };
}
// WCAG contrast of an element's text on the nearest painted background
const contrast = (page, sel) => page.locator(sel).first().evaluate((el) => {
  const rgb = (s) => (s.match(/[\d.]+/g) || []).slice(0, 4).map(Number);
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  let bg = null, n = el;
  while (n && n.nodeType === 1) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length >= 3 && (c[3] === undefined || c[3] > 0.5)) { bg = c; break; } n = n.parentElement; }
  bg = bg || [255, 255, 255];
  const fg = rgb(getComputedStyle(el).color), a = lum(fg), b = lum(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
});
const item = (page, id) => page.locator('.item[data-id="' + id + '"]');

(async () => {
  const browser = await chromium.launch();
  for (const scheme of ['light', 'dark']) {
    const { ctx, page, errors } = await open(browser, 412, scheme);
    await page.locator('#tabs [data-v=proposals]').click().catch(() => null);
    await page.waitForTimeout(300);
    const c446 = item(page, '446');
    const order = await c446.locator('.ctitle').evaluate((b) => [...b.children].map(c => c.className));
    ok(order[0] === 'impact' && order[1] === 'how' && order[2] === 'isub', scheme + ': line 1 what changes, line 2 how, line 3 #ID · title (' + order.join(',') + ')');
    const fs14 = await c446.locator('.how').evaluate((e) => getComputedStyle(e).fontSize);
    ok(fs14 === '14px', scheme + ': the how line is 14px');
    const lines = await c446.locator('.how').evaluate((e) => Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)));
    ok(lines <= 2, scheme + ': a long how line is clamped to 2 lines at 412px (' + lines + ')');
    const cr = await contrast(page, '.item[data-id="446"] .how');
    ok(cr >= 4.5, scheme + ': the how line has ' + cr.toFixed(2) + ':1 contrast (needs 4.5)');
    ok((await item(page, '447').locator('.how.none').textContent()) === 'How: not worked out yet', scheme + ': a blank how line reads "How: not worked out yet"');
    const cra = await contrast(page, '.item[data-id="447"] .how.none');
    ok(cra >= 4.5, scheme + ': the amber blank state has ' + cra.toFixed(2) + ':1 contrast');
    await c446.locator('.ctitle').click();
    await page.waitForTimeout(200);
    const det = await page.locator('.item[data-id="446"] .detail').first().textContent();
    ok(det.includes('What gets built and how') && det.includes('blocked until API Anything loads.'), scheme + ': Details holds the full how sentence');
    ok(!(await page.evaluate(() => window.__xss)), scheme + ': a how line with markup stays text');
    if (scheme === 'light') await page.screenshot({ path: path.join(SHOTS, 'how-412-light.png') });
    if (scheme === 'dark') await page.screenshot({ path: path.join(SHOTS, 'how-412-dark.png') });
    ok(errors.length === 0, scheme + ': no page errors ' + JSON.stringify(errors));
    await ctx.close();
  }
  // PR card, finished row, snoozed list, weekly review
  {
    const { ctx, page, errors } = await open(browser, 1366);
    const all = await page.locator('body').innerText();
    await page.locator('#tabs [data-v=needs]').click().catch(() => null);
    await page.waitForTimeout(200);
    const prHow = await page.locator('.item[data-id="448"] .how').first().textContent().catch(() => '');
    ok(/One shared script replaces/.test(prHow), 'PR card shows its how line');
    await page.locator('#tabs [data-v=done]').click().catch(() => null);
    await page.waitForTimeout(300);
    ok((await page.locator('.item[data-id="449"] .how').count()) === 0, 'a finished (live) row with no how line shows nothing, not the amber line');
    await page.locator('#sec-snoozed summary').click().catch(() => null);
    const sn = await page.locator('#sec-snoozed').innerText().catch(() => '');
    ok(/Not worked out yet: the brief does not say/.test(sn), 'the snoozed list shows the how line');
    await page.screenshot({ path: path.join(SHOTS, 'how-1366.png'), fullPage: true });
    await page.locator('#tabs [data-v=proposals]').click().catch(() => null);
    await page.waitForTimeout(300);
    const wk = await page.locator('#sec-week').textContent().catch(() => '');
    ok(/A toggle on the Deliveries page hides delivered rows/.test(wk) && /How: not worked out yet/.test(wk), 'the weekly review shows each finding\'s how line (and the blank state)');
    ok(errors.length === 0, 'desktop: no page errors ' + JSON.stringify(errors));
    await ctx.close();
  }
  {
    const { ctx, page } = await open(browser, 360);
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), '360px: no side scroll');
    await page.screenshot({ path: path.join(SHOTS, 'how-360.png') });
    await ctx.close();
  }
  await browser.close();
  console.log('queue-how UI: ' + n + '/' + n + ' checks passed. Screenshots in ' + SHOTS);
})().catch((e) => { console.error('FAIL — ' + e.message); process.exit(1); });
