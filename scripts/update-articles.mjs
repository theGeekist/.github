import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const origin = 'https://geekist.co';
const start = '<!-- ARTICLES:START -->';
const end = '<!-- ARTICLES:END -->';

function esc(value) {
  return value.replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);
}
function checkedUrl(value, image = false) {
  if (typeof value !== 'string') throw new Error('Missing URL');
  const u = new URL(value);
  if (u.origin !== origin || u.search || u.hash || u.username || u.password) throw new Error('Unexpected public URL');
  if (image && !/^\/feeds\/github-profile\/\d+-[a-f0-9]{16}-640\.jpg$/.test(u.pathname)) throw new Error('Unexpected thumbnail URL');
  return esc(u.href);
}
export function renderArticles(payload) {
  if (payload?.schema_version !== 1 || !Array.isArray(payload.items)) throw new Error('Unsupported ledger');
  const rows = payload.items.slice(0, 3).map(item => {
    if (!item || typeof item.title !== 'string' || typeof item.summary !== 'string' || typeof item.published_at !== 'string') throw new Error('Malformed article record');
    const date = new Date(item.published_at);
    if (Number.isNaN(date.getTime())) throw new Error('Invalid publication date');
    const url = checkedUrl(item.url);
    let thumbnail = '';
    if (item.image !== null) {
      if (item.image?.mime_type !== 'image/jpeg') throw new Error('Unsupported thumbnail');
      thumbnail = '<a href="' + url + '"><img src="' + checkedUrl(item.image.url, true) + '" alt="" width="180" /></a>';
    }
    return [
      '  <tr>',
      '    <td width="190" valign="top">' + thumbnail + '</td>',
      '    <td valign="top">',
      '      <h3><a href="' + url + '">' + esc(item.title) + '</a></h3>',
      '      <sub>' + date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) + '</sub>',
      '      <p>' + esc(item.summary) + '</p>',
      '    </td>',
      '  </tr>'
    ].join('\n');
  });
  return rows.length ? '<table>\n' + rows.join('\n') + '\n</table>' : '';
}
export function replaceArticles(readme, payload) {
  const a = readme.indexOf(start);
  const b = readme.indexOf(end);
  if (a < 0 || b <= a || readme.lastIndexOf(start) !== a || readme.lastIndexOf(end) !== b) throw new Error('Missing or ambiguous article markers');
  const articles = renderArticles(payload);
  return readme.slice(0, a + start.length) + '\n' + (articles ? '\n' + articles + '\n\n' : '') + readme.slice(b);
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const response = await fetch(origin + '/feeds/github-profile.json', { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error('Geekist ledger: HTTP ' + response.status);
  const path = 'profile/README.md';
  const old = await readFile(path, 'utf8');
  const updated = replaceArticles(old, await response.json());
  if (updated !== old) await writeFile(path, updated);
}
