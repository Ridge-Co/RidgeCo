// Dec 3 2026: ghPublicJson must retry anonymously when GitHub answers a token request with 403 (e.g. a fine-grained token owned by another account).
import fs from 'fs';
const src = fs.readFileSync('worker.js', 'utf8');
function grab(sig) { const a = src.indexOf(sig); if (a < 0) throw new Error('not found: ' + sig); const o = src.indexOf('{', a); let d = 0, i = o; for (; i < src.length; i++) { if (src[i] === '{') d++; else if (src[i] === '}') { d--; if (!d) break; } } return src.slice(a, i + 1); }
let fail = 0; const t = (n, c, x) => { if (!c) { fail++; console.log('  ✗ FAIL:', n, x === undefined ? '' : JSON.stringify(x)); } };
const body = [
  "const QUEUE_REPO = 'Ridge-Co/RidgeCo'; const GH_TOKEN_SKIP_MS = 1000;",
  "const _ghTok = { bad: '', until: 0, pending: null, last403: '' };",
  'async function ghTokenRejected() {}',
  grab('async function ghErrText('), grab('async function ghPublicJson('),
  'return ghPublicJson;'].join('\n');
const mk = (calls, fn) => new Function('fetch', body)(fn);
const mkRes = (status, msg) => ({ status, ok: status < 400, headers: { get: () => '' }, text: async () => JSON.stringify({ message: msg }), json: async () => ({ state: 'open' }) });
{ const calls = []; const f = mk(calls, async (u, o) => { calls.push(!!(o.headers.Authorization)); return o.headers.Authorization ? mkRes(403, 'Resource not accessible by personal access token') : mkRes(200); });
  const r = await f('/pulls/1', { GITHUB_READ_TOKEN: 'abc' }); t('token 403 then anonymous 200 succeeds', r.state === 'open' && calls.join() === 'true,false', calls); }
{ const f = mk([], async () => mkRes(403, 'rate limit'));
  let e = ''; try { await f('/pulls/1', { GITHUB_READ_TOKEN: 'abc' }); } catch (x) { e = x.message; }
  t('both refused: still HTTP 403 and keeps GitHub words', /HTTP 403/.test(e) && /token also refused: rate limit/.test(e), e); }
{ const f = mk([], async () => mkRes(403, 'rate limit'));
  let e = ''; try { await f('/pulls/1', {}); } catch (x) { e = x.message; }
  t('no token: unchanged message', /HTTP 403/.test(e) && !/token also refused/.test(e), e); }
console.log(fail ? fail + ' failed' : 'ok'); process.exit(fail ? 1 : 0);
