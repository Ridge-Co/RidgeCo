// Outside Review workflow guards (Dec 16 2026). The review silently never ran because the ocr launcher self-updated mid-step
// and the job's continue-on-error turned the crash into a green check. These checks keep both fixes in place.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const yml = readFileSync(new URL('../.github/workflows/outside-review.yml', import.meta.url), 'utf8');
const code = yml.split('\n').filter(l => !l.trim().startsWith('#')).join('\n');

test('ocr self-update is turned off for the whole job', () => {
  assert.match(code, /OCR_NO_UPDATE:\s*'1'/);
});

test('the version stays pinned to the audited release and commit', () => {
  assert.match(code, /ocr_version:\s*'1\.12\.11'/);
  assert.match(code, /alibaba\/open-code-review@a758d9cbfb689937c7857ad64b2dd66adb58c0c2/);
});

test('a failed review is reported, not hidden as a green check', () => {
  assert.doesNotMatch(code.split('steps:')[0], /continue-on-error/, 'continue-on-error must sit on the review step only, never on the whole job');
  assert.match(code, /id:\s*ocr/);
  assert.match(code, /if:\s*\$\{\{\s*!cancelled\(\)\s*\}\}/);
  assert.match(code, /gh pr comment/);
  assert.match(code, /::warning::Outside Review \$\{kind\}/);
});

test('a partial review (some files failed) is reported with the files it skipped', () => {
  assert.match(code, /\[ "\$status" = "complete" \]/, 'only a complete result counts as reviewed');
  assert.match(code, /manifest\.coverage\.failed/);
  assert.match(code, /NOT reviewed:/);
});

test('reviewer concurrency stays low enough for the Gemini rate limit', () => {
  const m = code.match(/review_concurrency:\s*'(\d+)'/);
  assert.ok(m && Number(m[1]) >= 1 && Number(m[1]) <= 3, 'review_concurrency must be set to 1-3');
});

test('no cron / schedule trigger', () => {
  assert.doesNotMatch(code, /schedule:/);
});
