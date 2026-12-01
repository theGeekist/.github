import test from 'node:test';
import assert from 'node:assert/strict';
import { renderArticles, replaceArticles } from './update-articles.mjs';
const article = { title: '<Example>', summary: 'A & B', url: 'https://geekist.co/example/', published_at: '2026-11-07T06:43:52Z', image: {url:'https://geekist.co/feeds/github-profile/1-0123456789abcdef-640.jpg', mime_type:'image/jpeg'} };
const ledger = items => ({schema_version:1, items});
test('renders escaped, linked images and titles; limits to three', () => {
  const result = renderArticles(ledger(Array(5).fill(article)));
  assert.equal((result.match(/<tr>/g) || []).length,3);
  assert.match(result,/&lt;Example&gt;/);
  assert.match(result,/A &amp; B/);
  assert.match(result,/<a href="https:\/\/geekist\.co\/example\/"><img/);
});
test('text-only and empty ledgers are valid; boundaries preserved', () => {
  assert.doesNotMatch(renderArticles(ledger([{...article,image:null}])),/<img/);
  assert.equal(replaceArticles('before<!-- ARTICLES:START -->old<!-- ARTICLES:END -->after',ledger([])),'before<!-- ARTICLES:START -->\n<!-- ARTICLES:END -->after');
});
test('rejects invalid sources and missing markers', () => {
  assert.throws(()=>renderArticles(ledger([{...article,url:'https://other.example/'}])));
  assert.throws(()=>renderArticles(ledger([{...article,image:{...article.image,mime_type:'image/avif'}}])));
  assert.throws(()=>replaceArticles('no markers',ledger([])));
});
