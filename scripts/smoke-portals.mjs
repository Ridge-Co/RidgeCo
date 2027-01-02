// Nightly real-browser smoke test of the portals at phone size (queue #226). Started by the "Portal smoke test" workflow, which the
// Hub Scheduler presses (row ci_portal_smoke). No timer lives here or in the workflow.
//
// PART A (staging, signed in, WRITES ONLY TEST- DATA): opens the staging test window, loads each page with ?testmode=1 (test-login.js
//   points the page at the STAGING Worker and signs in as a TEST- person), checks the signed-in view, the list leaving "Loading...",
//   no page errors and no sideways scroll, and takes a screenshot of every step. The window is CLOSED in a finally block and again
//   by the workflow's always-run step (--close-window). First version: tenant page, sign-in + list. No write is made yet.
// PART B (production, LOOK ONLY): loads each live page with no sign-in; the sign-in screen must render, no page errors, and the page's
//   build stamp (rc_build_ver) must equal the live GET /version. Any non-GET request to the production Worker is BLOCKED and fails the run.
//
// Env: HUB_TEST_TOKEN (required, GitHub secret, never printed), SMOKE_STAGING_URL, SMOKE_PROD_URL, SMOKE_PAGES_URL, SMOKE_OUT_DIR.
// Usage: node scripts/smoke-portals.mjs            full run     |     node scripts/smoke-portals.mjs --close-window   only close the window
// Exit 0 = every check passed. Exit 1 = anything failed (the summary names the page and the step).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { PAGES, PHONE, consoleProblem, workerCallProblem, isWorkerUrl, pathOf, isLookOnlyMethod, testUrl, liveUrl, windowOpened, windowClosed, versionsMatch, hasSidewaysScroll, listState, redact, runStep, summarize, shotName } from './portal-smoke-lib.mjs';

const DEFAULTS = {
  staging: 'https://maintenance-hub-staging.brett-2f8.workers.dev',
  prod: 'https://maintenance-hub.brett-2f8.workers.dev',
  pages: 'https://ridge-co.github.io/RidgeCo',
};
const WINDOW_MINUTES = 30;

async function windowCall(stagingUrl, token, minutes) {
  const r = await fetch(stagingUrl + '/staging/ui-test-window', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Auth-Token': token }, body: JSON.stringify({ minutes }) });
  let body = null; try { body = await r.json(); } catch (e) { body = null; }
  if (!r.ok) throw new Error(`staging test window answered HTTP ${r.status}${body && body.error ? ' (' + body.error + ')' : ''}`);
  return body;
}

export async function closeWindow(opts) {
  const body = await windowCall(opts.stagingUrl, opts.token, 0);
  if (!windowClosed(body)) throw new Error('the staging test window did NOT report closed: ' + JSON.stringify(body));
}

// Queue #354: besides uncaught page errors, a page also fails the run on a console.error and on a failed or 5xx call to the Hub Worker.
// Paths only (never a query string) and every message is redacted, because the test token can appear in a URL.
// A request the look-only rule aborted (ERR_BLOCKED_BY_CLIENT, Chromium adds a suffix such as ".Inspector") is already reported as
// "look-only rule broken", so it is not counted twice.
function watchPage(page, errs, opts, secrets) {
  const origins = [opts.stagingUrl, opts.prodUrl];
  page.on('console', (m) => { const p = consoleProblem(m.type(), m.text()); if (p) errs.push('console: ' + redact(p, ...secrets)); });
  page.on('requestfailed', (r) => {
    const f = r.failure();
    if (isWorkerUrl(r.url(), origins) && f && !String(f.errorText).includes('ERR_BLOCKED_BY_CLIENT')) errs.push(redact('request failed: ' + pathOf(r.url()) + ' ' + f.errorText, ...secrets));
  });
  page.on('response', (r) => { const p = workerCallProblem(r.url(), r.status(), origins); if (p) errs.push(redact(p, ...secrets)); });
}

export async function run(o = {}) {
  const opts = {
    token: o.token ?? process.env.HUB_TEST_TOKEN ?? '',
    stagingUrl: (o.stagingUrl ?? process.env.SMOKE_STAGING_URL ?? DEFAULTS.staging).replace(/\/+$/, ''),
    prodUrl: (o.prodUrl ?? process.env.SMOKE_PROD_URL ?? DEFAULTS.prod).replace(/\/+$/, ''),
    pagesUrl: o.pagesUrl ?? process.env.SMOKE_PAGES_URL ?? DEFAULTS.pages,
    outDir: o.outDir ?? process.env.SMOKE_OUT_DIR ?? 'smoke-screenshots',
    log: o.log ?? ((m) => console.log(m)),
    launch: o.launch ?? null,        // test hook: () => browser
    onContext: o.onContext ?? null,  // test hook: (ctx, part) => void (the mock harness routes the Workers here)
    pages: o.pages ?? PAGES,
  };
  const { log } = opts, secrets = [opts.token];
  const results = [], extra = [];
  if (!opts.token) { extra.push('setup: HUB_TEST_TOKEN is not set. Add it as a GitHub repository secret (Settings > Secrets and variables > Actions). Nothing was tested.'); return finish(results, extra, log, opts); }
  fs.mkdirSync(opts.outDir, { recursive: true });
  const { chromium } = o.playwright ?? createRequire(import.meta.url)('playwright');
  const browser = opts.launch ? await opts.launch() : await chromium.launch();
  let windowWasOpened = false;
  try {
    // ---------------- PART A: staging, signed in, TEST- data only ----------------
    const opened = await runStep('staging / open the test window', async () => {
      const body = await windowCall(opts.stagingUrl, opts.token, WINDOW_MINUTES);
      windowWasOpened = true; // it may be open even if the check below fails, so always close it
      if (!windowOpened(body, Date.now())) throw new Error('the window did not report open with a future end time: ' + JSON.stringify(body));
    }, { log, secrets });
    results.push(opened);
    if (opened.ok) {
      for (const pg of opts.pages) {
        const label = `staging / ${pg.file}`;
        const ctx = await browser.newContext(PHONE);
        if (opts.onContext) await opts.onContext(ctx, 'A');
        const page = await ctx.newPage(); page.setDefaultTimeout(15000);
        const errs = [];
        page.on('pageerror', (e) => errs.push(String(e && e.message || e)));
        watchPage(page, errs, opts, secrets);
        const shot = async (step) => { try { await page.screenshot({ path: path.join(opts.outDir, shotName('A', pg.file, step)) }); } catch (e) { log('  (screenshot failed: ' + redact(e.message, ...secrets) + ')'); } };
        // sequential on purpose: staging's Sheets read quota is shared
        results.push(await runStep(`${label} / signed-in view appears`, async () => {
          errs.length = 0;
          await page.goto(testUrl(opts.pagesUrl, pg.file), { waitUntil: 'domcontentloaded' });
          try { await page.waitForSelector(pg.dashSelector, { state: 'visible' }); }
          catch (e) { const why = await page.evaluate(() => window.__testmodeError || '').catch(() => ''); await shot('signin-failed'); throw new Error('no signed-in view' + (why ? ' (test sign-in said: ' + why + ')' : '')); }
          await shot('signed-in');
        }, { log, secrets }));
        results.push(await runStep(`${label} / list leaves Loading`, async () => {
          const deadline = Date.now() + 15000; let st = 'loading';
          while (Date.now() < deadline) {
            const m = await page.evaluate((sel) => { const el = document.querySelector(sel); if (!el) return { found: false }; return { found: true, text: el.innerText.slice(0, 200), hasError: !!el.querySelector('.load-error'), hasCards: !!el.querySelector('.wo-card'), hasEmpty: !!el.querySelector('.empty') }; }, pg.listSelector);
            st = listState(m);
            if (st === 'ready' || st === 'error' || st === 'missing') break;
            await page.waitForTimeout(500);
          }
          await shot('list');
          if (st !== 'ready') throw new Error('the list is ' + st);
        }, { log, secrets }));
        results.push(await runStep(`${label} / no page errors, no sideways scroll`, async () => {
          const m = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth }));
          await shot('layout');
          if (errs.length) throw new Error('page error: ' + errs.slice(0, 2).join(' | '));
          if (hasSidewaysScroll(m)) throw new Error(`sideways scroll (${m.scrollWidth}px wide on a ${m.innerWidth}px screen)`);
        }, { log, secrets, retries: 0 }));
        await ctx.close();
      }
    }
    // ---------------- PART B: production, look only ----------------
    for (const pg of opts.pages) {
      const label = `production / ${pg.file}`;
      const ctx = await browser.newContext(PHONE);
      if (opts.onContext) await opts.onContext(ctx, 'B');
      const blocked = [];
      // Look only: anything but a read aimed at the production Worker is refused here, and fails the run.
      await ctx.route(opts.prodUrl + '/**', async (route) => {
        const req = route.request();
        if (!isLookOnlyMethod(req.method())) { blocked.push(req.method() + ' ' + new URL(req.url()).pathname); return route.abort('blockedbyclient'); }
        return route.fallback();
      });
      const page = await ctx.newPage(); page.setDefaultTimeout(15000);
      const errs = [];
      page.on('pageerror', (e) => errs.push(String(e && e.message || e)));
      watchPage(page, errs, opts, secrets);
      results.push(await runStep(`${label} / sign-in screen renders, no page errors, build matches /version`, async () => {
        errs.length = 0;
        await page.goto(liveUrl(opts.pagesUrl, pg.file), { waitUntil: 'domcontentloaded' });
        for (const sel of pg.loginSelectors) await page.waitForSelector(sel, { state: 'visible' }).catch(() => { throw new Error('sign-in screen is missing ' + sel); });
        // the page writes rc_build_ver after its first /version poll
        await page.waitForFunction(() => { try { return !!localStorage.getItem('rc_build_ver'); } catch (e) { return false; } }, null, { timeout: 15000 }).catch(() => { throw new Error('the page never recorded its build stamp (rc_build_ver)'); });
        const pageVer = await page.evaluate(() => localStorage.getItem('rc_build_ver'));
        const r = await fetch(opts.prodUrl + '/version'); const live = r.ok ? (await r.json()).version : null;
        try { await page.screenshot({ path: path.join(opts.outDir, shotName('B', pg.file, 'sign-in')) }); } catch (e) { /* screenshot is best effort; the checks below are the test */ }
        if (errs.length) throw new Error('page error: ' + errs.slice(0, 2).join(' | '));
        if (!r.ok) throw new Error('GET /version on production answered HTTP ' + r.status);
        if (!versionsMatch(pageVer, live)) throw new Error(`the page's build stamp (${pageVer}) does not match the live /version (${live})`);
      }, { log, secrets }));
      if (blocked.length) extra.push(`${label} / look-only rule broken: the page tried ${blocked.join(', ')} on production (blocked)`);
      await ctx.close();
    }
  } catch (e) {
    extra.push('the smoke script itself crashed: ' + redact((e && e.stack) || e, ...secrets).split('\n').slice(0, 3).join(' | '));
  } finally {
    // The window is closed after EVERY run, pass or fail. A failed close is itself a failure.
    if (windowWasOpened) {
      const closed = await runStep('staging / close the test window', () => closeWindow(opts), { log, secrets, retries: 2 });
      results.push(closed);
    }
    await browser.close().catch(() => {});
  }
  return finish(results, extra, log, opts);
}

function finish(results, extra, log, opts) {
  const s = summarize(results, extra);
  log('\n' + s.text);
  const f = process.env.GITHUB_STEP_SUMMARY;
  if (f) { try { fs.appendFileSync(f, '```\n' + s.text + '\n```\n'); } catch (e) { log('(could not write the run summary: ' + e.message + ')'); } }
  if (process.env.GITHUB_ACTIONS && s.red) for (const l of s.failedLabels) console.log('::error title=Portal smoke test failed::' + redact(l, opts.token).replace(/[\r\n]+/g, ' '));
  return { red: s.red, results, extra, text: s.text };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const token = process.env.HUB_TEST_TOKEN || '';
  if (process.argv.includes('--close-window')) {
    const staging = (process.env.SMOKE_STAGING_URL || DEFAULTS.staging).replace(/\/+$/, '');
    if (!token) { console.log('HUB_TEST_TOKEN is not set: cannot close the window (nothing could have opened it).'); process.exit(0); }
    closeWindow({ stagingUrl: staging, token }).then(() => { console.log('staging test window is closed.'); process.exit(0); },
      (e) => { console.log('FAIL closing the staging test window: ' + redact(e.message, token)); process.exit(1); });
  } else {
    run().then((r) => process.exit(r.red ? 1 : 0), (e) => { console.log('FAIL smoke crashed: ' + redact(e && e.stack || e, token)); process.exit(1); });
  }
}
