// GitHub REST calls for the PR body check (queue #510): one comment per PR (found by the hidden marker), exactly one danger:* label.
// Any API error throws, so the check goes red with the reason; nothing here swallows a failure. Uses the workflow's built-in token from the environment only.
async function gh(method, url, token, body) {
  const r = await fetch('https://api.github.com' + url, { method, headers: { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json', 'User-Agent': 'pr-body-check' }, body: body ? JSON.stringify(body) : undefined });
  const text = await r.text();
  if (!r.ok) { const err = new Error(method + ' ' + url + ' -> ' + r.status + ' ' + text.slice(0, 200)); err.status = r.status; throw err; }
  return text ? JSON.parse(text) : null;
}
export async function publish({ repo, pr, token, level, comment, marker, labelColors }) {
  const base = '/repos/' + repo;
  const all = await gh('GET', base + '/issues/' + pr + '/comments?per_page=100', token);
  const mine = all.find(c => String(c.body || '').startsWith(marker));
  if (mine) { if (mine.body !== comment) await gh('PATCH', base + '/issues/comments/' + mine.id, token, { body: comment }); }
  else await gh('POST', base + '/issues/' + pr + '/comments', token, { body: comment });
  if (!level) return;
  const want = 'danger:' + level.toLowerCase();
  for (const [name, color] of Object.entries(labelColors)) {
    try { await gh('POST', base + '/labels', token, { name, color }); } catch (e) { if (e.status !== 422) throw e; }   // 422 = already exists
  }
  const cur = (await gh('GET', base + '/issues/' + pr + '/labels?per_page=100', token)).map(l => l.name);
  for (const n of cur) if (n.startsWith('danger:') && n !== want) await gh('DELETE', base + '/issues/' + pr + '/labels/' + encodeURIComponent(n), token);
  if (!cur.includes(want)) await gh('POST', base + '/issues/' + pr + '/labels', token, { labels: [want] });
}
