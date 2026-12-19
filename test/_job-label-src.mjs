// Shared by the tests that lift single functions out of worker.js (Dec 18 2026, job label): the source text of the pure job-label helpers,
// so a test that compiles scopeProposalView / scopeProposalSign / scopeDepositPaidTransition can include them. Never stubbed: the real code.
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
function grabFn(name) {
  const i = src.indexOf('function ' + name + '(');
  if (i < 0) throw new Error('missing ' + name);
  let d = 0, j = src.indexOf('{', src.indexOf(')', i));
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
  return src.slice(i, j + 1);
}
function grabConst(name) {
  const i = src.indexOf('const ' + name + ' = ');
  if (i < 0) throw new Error('missing const ' + name);
  return src.slice(i, src.indexOf(';\n', i) + 1);
}
export const JOB_LABEL_FNS = ['looksLikeAccessDetail', 'scopeSafeTitle', 'scopeTradeTidy', 'scopeJobLabelJoin', 'scopeJobLabel', 'scopeJobLabelProblem',
  'scopeJobLabelWithWo', 'scopeJobLabelPart', 'scopeJobLabelFull', 'scopeJobToken', 'scopeInvoiceHead'];
export const JOB_LABEL_SRC = ['SCOPE_JOB_LABEL_MAX', 'SCOPE_JOB_LABEL_ACRONYMS'].map(grabConst).join('\n') + '\n' + JOB_LABEL_FNS.map(grabFn).join('\n') + '\n';
