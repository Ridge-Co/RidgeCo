// Pure helpers for scripts/smoke-portals.mjs (queue #226). No network, no browser, no clock: everything here is testable on its own
// (test/portal-smoke-lib.test.mjs). The script itself is the browser test.

// The pages this smoke test looks at. First version: the tenant page only (queue #226 "smallest shippable version").
// To add a page later: add a row here, give it a `signedIn` / `listReady` check in smoke-portals.mjs, and add it to the wiring test.
export const PAGES = [
  { file: 'tenant.html', role: 'tenant', loginSelectors: ['#screenLogin', '#nameInput', '#pinInput', '#loginBtn'], dashSelector: '#screenDash.active', listSelector: '#woList' },
];

export const PHONE = { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

// Part B (production) may only LOOK. A request with any other method to the production Worker is blocked and reported.
export function isLookOnlyMethod(method) {
  return ['GET', 'HEAD', 'OPTIONS'].includes(String(method || '').toUpperCase());
}

// Part A address: the live page with test mode on (test-login.js then points it at STAGING and signs in as a TEST- person).
export function testUrl(pagesBase, file) { return joinUrl(pagesBase, file) + '?testmode=1'; }
// Part B address: the live page exactly as a customer opens it. Never carries test mode.
export function liveUrl(pagesBase, file) { return joinUrl(pagesBase, file); }
export function joinUrl(base, file) { return String(base).replace(/\/+$/, '') + '/' + String(file).replace(/^\/+/, ''); }

// Test window answers. open must be true with a future `until`; closed must be open:false and no `until`.
export function windowOpened(resp, nowMs) {
  return !!(resp && resp.ok === true && resp.open === true && Date.parse(resp.until || '') > nowMs);
}
export function windowClosed(resp) {
  return !!(resp && resp.ok === true && resp.open === false && !resp.until);
}

// The version the page booted with (localStorage rc_build_ver, written after its first /version poll) must equal the Worker's live /version.
export function versionsMatch(pageVersion, liveVersion) {
  return typeof pageVersion === 'string' && pageVersion.length > 0 && pageVersion === liveVersion;
}

// Sideways scroll: the document is wider than the viewport.
export function hasSidewaysScroll(m) { return !!m && m.scrollWidth > m.innerWidth + 1; }

// The list is "ready" when it shows no Loading text and no error panel: cards or a real empty message are both fine.
export function listState(m) {
  if (!m || !m.found) return 'missing';
  if (m.hasError) return 'error';
  if (/loading/i.test(m.text || '') && !m.hasCards && !m.hasEmpty) return 'loading';
  if (m.hasCards || m.hasEmpty) return 'ready';
  return 'blank';
}

// Console and network watch (queue #354). Exact known-benign browser console messages go here, each with a one-line reason.
// Starts EMPTY on purpose: a real but harmless message is added in a follow-up with its reason, never as a blanket filter.
export const IGNORED_CONSOLE = [];

// A console.error the page printed. The browser's own "Failed to load resource: ..." line is skipped because the same event is judged
// by workerCallProblem (Worker answered 5xx) and the request-failed listener; a 4xx (for example a signed-out 401) is not a problem in Phase 1.
export function consoleProblem(type, text) {
  if (type !== 'error') return null;
  const s = String(text == null ? '' : text);
  if (/^Failed to load resource:/.test(s)) return null;
  if (IGNORED_CONSOLE.includes(s)) return null;
  return s.slice(0, 200);
}

// Path only, never the query string (the token can travel in a URL).
export function pathOf(url) {
  try { return new URL(String(url)).pathname; } catch (e) { return String(url == null ? '' : url).split('?')[0].slice(0, 120); }
}

// True when the URL belongs to one of the Worker origins (staging or production).
export function isWorkerUrl(url, origins) {
  let o = '';
  try { o = new URL(String(url)).origin; } catch (e) { return false; }
  return (origins || []).some((b) => { try { return new URL(String(b)).origin === o; } catch (e) { return false; } });
}

// A Worker answering 5xx is a problem; 4xx is not in Phase 1 (a signed-out page may get 401 on purpose).
export function workerCallProblem(url, status, origins) {
  if (!isWorkerUrl(url, origins)) return null;
  return Number(status) >= 500 ? `${pathOf(url)} answered HTTP ${status}` : null;
}

// Never let the token reach a log, a summary or an annotation.
export function redact(text, ...secrets) {
  let s = String(text == null ? '' : text);
  for (const x of secrets) if (x && String(x).length >= 4) s = s.split(String(x)).join('[token]');
  return s;
}

// Run one named step; a flaky step is retried ONCE, a second failure fails the step and names it.
export async function runStep(label, fn, { retries = 1, log = () => {}, secrets = [] } = {}) {
  let lastErr = null;
  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    try { const value = await fn(attempt); return { label, ok: true, attempts: attempt, value }; }
    catch (e) {
      lastErr = redact((e && e.message) || e, ...secrets);
      log(`  ${attempt <= retries ? 'retrying' : 'FAILED'} ${label} (attempt ${attempt}): ${lastErr}`);
    }
  }
  return { label, ok: false, attempts: retries + 1, error: lastErr };
}

// Plain-words summary for the run page ($GITHUB_STEP_SUMMARY) and the log. Names the page and step of every failure.
export function summarize(results, extra = []) {
  const failed = results.filter(r => !r.ok), lines = [];
  lines.push(failed.length || extra.length ? `Portal smoke test: RED (${failed.length + extra.length} problem${failed.length + extra.length === 1 ? '' : 's'})` : `Portal smoke test: GREEN (${results.length} checks)`);
  for (const r of results) lines.push(`${r.ok ? 'ok  ' : 'FAIL'} ${r.label}${r.ok && r.attempts > 1 ? ' (passed on retry)' : ''}${r.ok ? '' : ': ' + r.error}`);
  for (const x of extra) lines.push(`FAIL ${x}`);
  return { red: failed.length > 0 || extra.length > 0, text: lines.join('\n'), failedLabels: failed.map(r => r.label).concat(extra) };
}

export function shotName(part, file, step) {
  return `${part}-${String(file).replace(/\.html$/, '')}-${String(step).replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.png`;
}
