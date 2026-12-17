// googleTokenPost (Dec 17 2026): the ONE retrying POST to Google's sign-in server, used by the Sheets, second-Sheets, Calendar and Gmail-refresh
// token fetches. Replays the real Dec 17 blip (Cloudflare "error code: 520" plain text, which used to throw "Unexpected token 'e' ... is not
// valid JSON", pause inspection booking and text Brett) and pins: transient answers are retried, Google's own JSON errors are NOT, every-try-fails
// still throws in plain words, the Calendar caller keeps its calendar_auth code, and the one-time Gmail code exchange is never routed through it.
import fs from 'fs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const helperSrc = src.slice(src.indexOf('const GOOGLE_TOKEN_TRIES'), src.indexOf('let __sheetsToken = '));
function grab(name) {
  let i = src.indexOf('function ' + name + '(');
  if (src.slice(i - 6, i) === 'async ') i -= 6;
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
let pass = 0, fail = 0;
const t = (n, c, got) => { if (c) pass++; else { fail++; console.log('FAIL:', n, got !== undefined ? 'got ' + JSON.stringify(got) : ''); } };

let script = [], calls = 0;
const fakeFetch = async (url, init) => {
  calls++;
  if (String(url) !== 'https://oauth2.googleapis.com/token') throw new Error('unexpected url ' + url);
  const step = script.shift();
  if (!step) throw new Error('no scripted answer left');
  if (step.throw) throw new Error(step.throw);
  return new Response(step.body, { status: step.status });
};
const fastTimeout = (fn) => fn();   // no real pauses in tests
const build = () => new Function('fetch', 'setTimeout', 'b64url', 'importPrivateKey', 'signRS256', helperSrc + '\n' + grab('inspErr') + '\nlet __calTokens = {};\n' + grab('calJwtClaim') + '\n' + grab('calDelegationHelp') + '\n' + grab('calBadUserHelp') + '\n' + grab('getCalendarAccessToken') +
  '\nreturn { googleTokenPost, getCalendarAccessToken, GOOGLE_TOKEN_TRIES };')(fakeFetch, fastTimeout, s => Buffer.from(String(s)).toString('base64url'), async () => 'key', async () => 'sig');
const OK = { status: 200, body: JSON.stringify({ access_token: 'TOK', expires_in: 3600 }) };
const E520 = { status: 520, body: 'error code: 520\n' };
const run = (steps) => { script = steps.slice(); calls = 0; };

(async () => {
  const M = build();
  t('three tries in total', M.GOOGLE_TOKEN_TRIES === 3);

  // the real Dec 17 blip: one 520 page, then Google answers
  run([E520, OK]);
  let r = await M.googleTokenPost('grant_type=x', 'test');
  t('520 then OK -> token returned', r.data.access_token === 'TOK' && calls === 2, { calls, data: r.data });

  run([{ throw: 'network reset' }, { status: 503, body: '{"error":"backendError"}' }, OK]);
  r = await M.googleTokenPost('grant_type=x', 'test');
  t('network error, then 503 JSON, then OK -> token on the 3rd try', r.data.access_token === 'TOK' && calls === 3, calls);

  run([{ status: 429, body: '{"error":"rate_limit"}' }, OK]);
  r = await M.googleTokenPost('grant_type=x', 'test');
  t('429 is retried', r.data.access_token === 'TOK' && calls === 2);

  run([{ status: 200, body: '<html>oops</html>' }, OK]);
  r = await M.googleTokenPost('grant_type=x', 'test');
  t('a 200 that is not JSON is retried', r.data.access_token === 'TOK' && calls === 2);

  // Google's own JSON answer is final, never retried (a revoked key must not be hammered)
  run([{ status: 400, body: '{"error":"invalid_grant","error_description":"Invalid JWT"}' }, OK]);
  r = await M.googleTokenPost('grant_type=x', 'test');
  t('400 invalid_grant is returned at once (1 call), not retried', r.data.error === 'invalid_grant' && r.resp.status === 400 && calls === 1, calls);

  // every try fails -> a plain-words throw, never JSON-parse gibberish
  run([E520, E520, E520, OK]);
  let err = null; try { await M.googleTokenPost('grant_type=x', 'Google Calendar sign-in'); } catch (e) { err = e; }
  t('three 520s -> throws', !!err && calls === 3, calls);
  t('the error says what happened and how many tries', err && /Google Calendar sign-in: Google sign-in answered HTTP 520 with a non-JSON reply/.test(err.message) && /tried 3 times/.test(err.message), err && err.message);
  t('the error is not the old JSON parse message', err && !/Unexpected token/.test(err.message));

  // the Calendar caller: blip recovers; all-fail keeps the calendar_auth code its alerts key on
  run([E520, OK]);
  const tok = await M.getCalendarAccessToken({ GOOGLE_SA_EMAIL: 'sa@x', GOOGLE_SA_KEY: 'k' });
  t('getCalendarAccessToken survives one 520', tok === 'TOK' && calls === 2);
  const M2 = build();
  run([E520, E520, E520]);
  err = null; try { await M2.getCalendarAccessToken({ GOOGLE_SA_EMAIL: 'sa@x', GOOGLE_SA_KEY: 'k' }); } catch (e) { err = e; }
  t('getCalendarAccessToken all-fail -> calendar_auth 503 in plain words', err && err.code === 'calendar_auth' && err.status === 503 && /tried 3 times/.test(err.message), err && { code: err.code, m: err.message });
  const M3 = build();
  run([{ status: 400, body: '{"error":"unauthorized_client"}' }]);
  err = null; try { await M3.getCalendarAccessToken({ GOOGLE_SA_EMAIL: 'sa@x', GOOGLE_SA_KEY: 'k' }, { sub: 'brett@bmoremanagement.com', scope: 'https://www.googleapis.com/auth/calendar.events' }); } catch (e) { err = e; }
  t('delegation-not-approved still gives its own code (no retry)', err && err.code === 'calendar_delegation_not_authorized' && calls === 1, err && err.code);
})().then(() => {
  // wiring: every repeatable Google token fetch goes through the helper; the one-time code exchange does not
  const direct = (src.match(/fetch\('https:\/\/oauth2\.googleapis\.com\/token'/g) || []).length;
  t('only two direct token fetches left: the helper itself and the one-time Gmail code exchange', direct === 2, direct);
  const cb = grab('gmailOAuthCallback');
  t('gmailOAuthCallback (one-time code) is NOT retried', !/googleTokenPost/.test(cb) && /authorization_code/.test(cb));
  for (const fn of ['getAccessToken', 'getAccessToken2', 'getCalendarAccessToken', 'gmailAccessToken']) t(fn + ' uses googleTokenPost', /googleTokenPost\(/.test(grab(fn)));
  t('no resp.json() left on a token answer in those four', !['getAccessToken', 'getAccessToken2', 'getCalendarAccessToken', 'gmailAccessToken'].some(fn => /resp\.json\(\)/.test(grab(fn))));
  console.log(`\ngoogle-token-retry: ${pass} passed, ${fail} failed`);
  if (fail) process.exit(1);
});
