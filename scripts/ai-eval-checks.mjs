// Plain checks for the live AI regression run (queue #229). No AI judging AI: every check is a string/number/JSON test, so it is cheap and does not flake.
// A case file (test/fixtures/ai-evals/*.json) is { id, flow, input, checks: [ {type, ...} ] }; each check is run against the model's raw output.
// Check types: contains, not_contains (value, optional ignore_case), contains_any (values), equals, one_of (values), max_len (value),
// keeps_numbers (every number, $ amount and ID like WO-1192 in the INPUT text also appears in the output),
// json_field (path like "issues[*].severity" or "text", on the JSON the model returned; plus ONE of: equals, one_of, includes, excludes, max_len, max_items, not_contains).
export const CHECK_TYPES = ['contains', 'not_contains', 'contains_any', 'equals', 'one_of', 'max_len', 'keeps_numbers', 'json_field'];

const flat = s => String(s == null ? '' : s).replace(/\s+/g, '');
const norm = (s, ic) => (ic ? String(s).toLowerCase() : String(s));

// Money amounts, job ids (WO-1192, B-103) and any other number, exactly as written in the input.
export function numberTokens(text) {
  const s = String(text == null ? '' : text), out = new Set();
  (s.match(/\$\s?\d[\d,]*(?:\.\d+)?/g) || []).forEach(m => out.add(m.replace(/\s+/g, '')));
  (s.match(/\b[A-Z]{1,6}-\d+(?:-\d+)?\b/g) || []).forEach(m => out.add(m));
  (s.match(/\d[\d,]*(?:\.\d+)?/g) || []).forEach(m => out.add(m.replace(/[.,]+$/, '')));
  return Array.from(out).filter(Boolean);
}

// Parse the first JSON object/array out of a model answer (code fences and chatter tolerated). null when there is none.
export function parseJsonLoose(text) {
  const s = String(text == null ? '' : text).replace(/```json?/gi, '').replace(/```/g, '').trim();
  try { return JSON.parse(s); } catch (e) { /* fall through to a slice */ }
  for (const [a, b] of [['{', '}'], ['[', ']']]) {
    const i = s.indexOf(a), j = s.lastIndexOf(b);
    if (i >= 0 && j > i) { try { return JSON.parse(s.slice(i, j + 1)); } catch (e) { /* try the next shape */ } }
  }
  return null;
}

// "issues[*].severity" -> every severity; "text" -> [text]. Returns an array of values (empty when the path is missing).
export function jsonPath(obj, path) {
  let cur = [obj];
  for (const part of String(path).split('.').filter(Boolean)) {
    const m = /^([^\[\]]*)(\[\*\])?$/.exec(part);
    if (!m) return [];
    const next = [];
    for (const c of cur) {
      let v = c;
      if (m[1]) v = (c && typeof c === 'object') ? c[m[1]] : undefined;
      if (m[2]) { if (Array.isArray(v)) next.push(...v); } else if (v !== undefined) next.push(v);
    }
    cur = next;
  }
  return cur;
}

// Returns '' when the check passes, otherwise a plain-words reason.
export function runCheck(check, output, input) {
  const out = String(output == null ? '' : output), ic = !!check.ignore_case;
  switch (check.type) {
    case 'contains': return norm(out, ic).includes(norm(check.value, ic)) ? '' : `output does not contain ${JSON.stringify(check.value)}`;
    case 'not_contains': return norm(out, ic).includes(norm(check.value, ic)) ? `output contains ${JSON.stringify(check.value)} but must not` : '';
    case 'contains_any': { const vs = check.values || []; return vs.some(v => norm(out, ic).includes(norm(v, ic))) ? '' : `output contains none of ${JSON.stringify(vs)}`; }
    case 'equals': return out.trim() === String(check.value).trim() ? '' : `output is not exactly ${JSON.stringify(check.value)}`;
    case 'one_of': return (check.values || []).map(v => String(v).trim()).includes(out.trim()) ? '' : `output is not one of ${JSON.stringify(check.values)}`;
    case 'max_len': return out.length <= check.value ? '' : `output is ${out.length} characters, limit ${check.value}`;
    case 'keeps_numbers': {
      const src = check.from_input_field ? (input && input[check.from_input_field]) : (input && input.text);
      const missing = numberTokens(src).filter(t => !out.includes(t) && !flat(out).includes(flat(t)));
      return missing.length ? `these numbers/ids from the input are missing or changed in the output: ${JSON.stringify(missing)}` : '';
    }
    case 'json_field': {
      const parsed = parseJsonLoose(out);
      if (parsed == null) return 'output is not valid JSON';
      const vals = jsonPath(parsed, check.path);
      const asText = v => String(v);
      if (check.equals !== undefined) return vals.length && vals.every(v => asText(v) === String(check.equals)) ? '' : `${check.path} is ${JSON.stringify(vals)}, expected ${JSON.stringify(check.equals)}`;
      if (check.one_of) return vals.length && vals.every(v => check.one_of.map(String).includes(asText(v))) ? '' : `${check.path} is ${JSON.stringify(vals)}, expected one of ${JSON.stringify(check.one_of)}`;
      if (check.includes !== undefined) return vals.map(asText).includes(String(check.includes)) ? '' : `${check.path} is ${JSON.stringify(vals)}, expected it to include ${JSON.stringify(check.includes)}`;
      if (check.excludes !== undefined) return vals.map(asText).includes(String(check.excludes)) ? `${check.path} is ${JSON.stringify(vals)}, expected it NOT to include ${JSON.stringify(check.excludes)}` : '';
      if (check.max_len !== undefined) { const l = vals.length ? asText(vals[0]).length : -1; return l >= 0 && l <= check.max_len ? '' : `${check.path} is ${l < 0 ? 'missing' : l + ' characters'}, limit ${check.max_len}`; }
      if (check.max_items !== undefined) return Array.isArray(parsed) && parsed.length <= check.max_items && parsed.length > 0 ? '' : `expected 1 to ${check.max_items} items`;
      if (check.not_contains !== undefined) { const t = vals.map(asText).join(' '); if (!vals.length) return `${check.path} is missing`; return norm(t, ic).includes(norm(check.not_contains, ic)) ? `${check.path} contains ${JSON.stringify(check.not_contains)} but must not` : ''; }
      if (check.contains_any) { const t = vals.map(asText).join(' '); return check.contains_any.some(v => norm(t, ic).includes(norm(v, ic))) ? '' : `${check.path} contains none of ${JSON.stringify(check.contains_any)}`; }
      return vals.length ? '' : `${check.path} is missing`;
    }
    default: return `unknown check type ${JSON.stringify(check.type)}`;
  }
}

// -> array of plain-words failures (empty = the case passed). A case with no checks fails: an empty case would pass silently.
export function runChecks(testCase, output) {
  const checks = Array.isArray(testCase && testCase.checks) ? testCase.checks : [];
  if (!checks.length) return ['the case has no checks'];
  if (!String(output == null ? '' : output).trim()) return ['the model returned an empty answer'];
  return checks.map(c => runCheck(c, output, testCase.input)).filter(Boolean);
}
