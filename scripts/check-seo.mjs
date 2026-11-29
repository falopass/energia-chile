import assert from 'node:assert/strict';
import { readdir, writeFile } from 'node:fs/promises';
import worker, { indexablePaths } from '../dist/worker.js';

const origin = 'https://energia-chile.ddiegosebastianbb.workers.dev';
const get = path => worker.fetch(new Request(origin + path), { SITE_ORIGIN: origin });
const assetFiles = new Set((await readdir('dist/assets', { recursive: true })).map(path => '/' + path.replaceAll('\\', '/')));
const paths = new Set([...indexablePaths(), '/404/']);
const decode = text => text.replace(/&(amp|lt|gt|quot|#39);/g, (_, key) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" })[key]);
const inventory = {};
const pages = new Map();
const targets = new Set();
const errors = [];
const seen = { title: new Map(), description: new Map() };
for (const path of paths) {
  const response = await get(path);
  const html = await response.text();
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] || '');
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '');
  const h1 = decode((html.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1] || '').replace(/<[^>]+>/g, ''));
  inventory[path] = { title, description, h1 };
  const ids = new Set([...html.matchAll(/<[^>]+\sid="([^"]+)"/g)].map(match => decode(match[1])));
  pages.set(path, ids);
  if (process.env.SEO_INVENTORY) continue;
  if (response.status !== (path === '/404/' ? 404 : 200)) errors.push(path + ' HTTP ' + response.status);
  if (!title || title.length > 60) errors.push(path + ' title (' + title.length + '): ' + title);
  if (description.length < 150 || description.length > 160) errors.push(path + ' description (' + description.length + '): ' + description);
  for (const [field, values] of Object.entries(seen)) {
    const value = inventory[path][field].trim().toLowerCase();
    if (values.has(value)) errors.push(path + ' repeats ' + field + ' from ' + values.get(value));
    values.set(value, path);
  }
  if (!response.headers.get('content-security-policy')?.includes("script-src 'self'") ||
      /<style\b|<[^<>]+\s(?:style|on[a-z]+)\s*=/i.test(html) ||
      [...html.matchAll(/<script\b([^>]+)>/gi)].some(([, attrs]) => !/\b(?:src=|type="application\/ld\+json")/.test(attrs))) {
    errors.push(path + ' has inline code or a missing CSP');
  }
  if (/\b(?:do not model|no lo presentes|deve ser atualizada|por confirmar|todo:|debe reescribirse|no publicar)\b/i.test(html)) errors.push(path + ' has an editorial note');
  if (/<\/a>\s*[·/]\s*</.test(html)) errors.push(path + ' has an orphan link separator');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
  const article = schemas.find(schema => schema['@type'] === 'Article');
  if (article) {
    const visible = html.match(/<time datetime="(\d{4}-\d{2}-\d{2})"/)?.[1];
    if (!visible || article.dateModified !== visible) errors.push(path + ' Article date differs from the visible date');
    const answer = decode(html.match(/class="direct-answer"><strong>[^<]+<\/strong> ([^<]*)/)?.[1] || '');
    const words = answer.trim().split(/\s+/).length;
    if (words < 40 || words > 60) errors.push(path + ' answer has ' + words + ' words');
  }
  const questions = schemas.find(schema => schema['@type'] === 'FAQPage')?.mainEntity || [];
  for (const question of questions) {
    const visible = [...html.matchAll(/<summary>([^<]+)<\/summary><p>([^<]+)<\/p>/g)]
      .some(([, name, answer]) => decode(name) === question.name && decode(answer) === question.acceptedAnswer.text);
    if (!visible) errors.push(path + ' FAQPage contains an entry missing from the page');
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const url = new URL(decode(href), origin + path);
    if (url.origin === origin) targets.add(url.pathname + url.hash);
  }
}
if (process.env.SEO_INVENTORY) {
  await writeFile(process.env.SEO_INVENTORY, JSON.stringify(inventory, null, 2));
  process.exit(0);
}
const llms = await (await get('/llms.txt')).text();
for (const [target] of llms.matchAll(/https?:\/\/[^\s)]+/g)) targets.add(new URL(target).pathname);
for (const target of targets) {
  const [path, fragment] = target.split('#').map(decodeURIComponent);
  if (pages.has(path)) {
    if (fragment && !pages.get(path).has(fragment)) errors.push('Broken fragment: ' + target);
    continue;
  }
  if (assetFiles.has(path)) continue;
  if ((await get(path)).status !== 200) errors.push('Broken link: ' + target);
}
if (errors.length) console.error(errors.slice(0, 100).join('\n'));
assert.equal(errors.length, 0, 'Fix the SEO, CSP and link errors above');
console.log('Validated SEO, CSP and internal links for ' + paths.size + ' Worker pages.');
