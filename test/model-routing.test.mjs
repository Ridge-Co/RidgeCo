// B-127 model routing layer — tests the pure/deterministic pieces (validation,
// tier resolution + customer/money-facing pinning, registry shape) against the
// real worker.js source. routeAI/callGemini/callClaude themselves do network
// I/O (fetch) so are exercised live via GET /model-registry + Ops_Telemetry
// rows once GEMINI_API_KEY/ANTHROPIC_API_KEY are set — not mocked here.
import fs from 'fs';
const src = fs.readFileSync('worker.js', 'utf8');
function grab(name, kind = 'function') {
  const needle = kind === 'const' ? ('const ' + name + ' =') : ('function ' + name + '(');
  const i = src.indexOf(needle);
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', i);
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1) + (kind === 'const' ? ';' : '');
}
const { MODEL_REGISTRY, JOB_ROUTES, routeAIValid, modelRegistryInfo } = new Function(
  grab('MODEL_REGISTRY', 'const') + '\n' + grab('JOB_ROUTES', 'const') + '\n' +
  grab('routeAIValid') + '\n' + grab('modelRegistryInfo') +
  '\nreturn { MODEL_REGISTRY, JOB_ROUTES, routeAIValid, modelRegistryInfo };'
)();

let pass = 0, fail = 0;
const t = (n, c) => { if (c) { pass++; } else { fail++; console.log('FAIL:', n); } };

// ── Registry shape (LOCKED providers v1: Gemini CHEAP, Claude REASON/HARD) ──
t('registry has exactly CHEAP/REASON/HARD tiers', Object.keys(MODEL_REGISTRY).sort().join(',') === 'CHEAP,HARD,REASON');
t('CHEAP tier is gemini', MODEL_REGISTRY.CHEAP.provider === 'gemini');
t('REASON tier is anthropic sonnet', MODEL_REGISTRY.REASON.provider === 'anthropic' && MODEL_REGISTRY.REASON.model === 'claude-sonnet-4-6');
t('HARD tier is anthropic opus', MODEL_REGISTRY.HARD.provider === 'anthropic' && MODEL_REGISTRY.HARD.model === 'claude-opus-4-8');

// ── modelRegistryInfo never leaks key env values, only tier/provider/model shape ──
const info = modelRegistryInfo();
t('modelRegistryInfo exposes all 3 tiers', Object.keys(info.tiers).length === 3);
t('modelRegistryInfo never includes a keyEnv field', JSON.stringify(info).indexOf('keyEnv') === -1);
t('modelRegistryInfo never includes cost fields', JSON.stringify(info).indexOf('costPer1k') === -1);
t('modelRegistryInfo exposes the job_routes table', info.job_routes.estimate_markup === 'REASON');

// ── JOB_ROUTES defaults from the brief ──
t('estimate_markup routes REASON (customer/money-adjacent)', JOB_ROUTES.estimate_markup === 'REASON');
t('receipt_parse routes CHEAP (bulk/structured)', JOB_ROUTES.receipt_parse === 'CHEAP');
t('tenant_message routes REASON (customer-facing)', JOB_ROUTES.tenant_message === 'REASON');

// ── routeAIValid — the escalation trigger ──
t('empty text is invalid', routeAIValid({ text: '' }, {}) === false);
t('error attempt is invalid', routeAIValid({ text: 'ok', error: 'boom' }, {}) === false);
t('non-empty text with no schema requirement is valid', routeAIValid({ text: 'ok' }, {}) === true);
t('valid JSON against a schema requirement passes', routeAIValid({ text: '{"a":1}' }, { schema: true }) === true);
t('code-fenced JSON against a schema requirement passes (matches scopeParseJSON convention)', routeAIValid({ text: '```json\n{"a":1}\n```' }, { schema: true }) === true);
t('malformed JSON against a schema requirement fails (triggers escalation)', routeAIValid({ text: 'not json' }, { schema: true }) === false);

// ── Queue #246: one fallback model on a provider/network failure ──
const fb = new Function('AI_CREDIT_CODE', grab('ROUTE_AI_FALLBACKS', 'const') + '\n' + grab('routeAIRetryable') + '\n' + grab('routeAITimeoutMs') + '\n' + grab('routeAIFetchError') + '\nreturn { ROUTE_AI_FALLBACKS, routeAIRetryable, routeAITimeoutMs, routeAIFetchError };')('ai_credit_paused');
t('fallback table: REASON goes up to HARD', fb.ROUTE_AI_FALLBACKS.REASON === 'HARD');
t('fallback table: HARD goes down to REASON (non-pinned only, enforced in routeAI)', fb.ROUTE_AI_FALLBACKS.HARD === 'REASON');
t('fallback table: CHEAP has no entry (it already escalates) and Gemini is never a fallback', !fb.ROUTE_AI_FALLBACKS.CHEAP && !Object.values(fb.ROUTE_AI_FALLBACKS).includes('CHEAP'));
for (const st of [408, 429, 500, 502, 503, 504, 529]) t('HTTP ' + st + ' is retryable', fb.routeAIRetryable({ status: st }) === true);
for (const st of [400, 401, 403, 404]) t('HTTP ' + st + ' is NOT retryable', fb.routeAIRetryable({ status: st }) === false);
t('timeout is retryable', fb.routeAIRetryable({ code: 'timeout' }) === true);
t('network error is retryable', fb.routeAIRetryable({ network: true }) === true);
t('AI credit pause is never retried', fb.routeAIRetryable({ code: 'ai_credit_paused', status: 429 }) === false);
t('a plain bad answer / no error is not retryable', fb.routeAIRetryable(null) === false && fb.routeAIRetryable({}) === false);
t('timeouts: 45 s text, 90 s with media, job.timeoutMs wins', fb.routeAITimeoutMs({}) === 45000 && fb.routeAITimeoutMs({ media: {} }) === 90000 && fb.routeAITimeoutMs({ timeoutMs: 5000 }) === 5000);
t('a fetch timeout becomes a retryable timeout error', fb.routeAIRetryable(fb.routeAIFetchError({ name: 'TimeoutError' })) === true);
t('a dropped connection (TypeError) becomes a retryable network error', fb.routeAIRetryable(fb.routeAIFetchError(new TypeError('fetch failed'))) === true);
t('an unreadable error page (SyntaxError) is treated as a network failure', fb.routeAIRetryable(fb.routeAIFetchError(new SyntaxError('Unexpected token <'))) === true);
const keyErr = new Error('ANTHROPIC_API_KEY not configured');
t('a missing key keeps its own error and is NOT retried', fb.routeAIFetchError(keyErr) === keyErr && fb.routeAIRetryable(fb.routeAIFetchError(keyErr)) === false);
// wiring (source-level): the real routeAI keeps the rules the brief locked
const routeSrc = src.slice(src.indexOf('async function routeAI(env, job)'), src.indexOf('async function routeAICall'));
t('routeAI never falls HARD down to REASON for pinned jobs', /goesDown && pinned/.test(routeSrc));
t('routeAI honours the Config kill switch route_ai_fallback_enabled', /routeAIFallbackEnabled\(env\)/.test(routeSrc) && /route_ai_fallback_enabled/.test(src));
t('routeAI caps total time before a fallback', /ROUTE_AI_TOTAL_MS_CAP/.test(routeSrc));
t('routeAI records fallback_from in telemetry Notes only', /fallback_from:/.test(routeSrc) && !/fallback_from/.test(src.slice(src.indexOf('function modelRegistryInfo'))));
t('routeAI never retries the credit pause code', /attempt\.code !== AI_CREDIT_CODE && routeAIRetryable/.test(routeSrc));
t('both adapters attach the HTTP status to thrown errors', (src.match(/err\.status = resp\.status/g) || []).length >= 2);

console.log(`\n${pass} passed, ${fail} failed`);
if (fail > 0) process.exit(1);
