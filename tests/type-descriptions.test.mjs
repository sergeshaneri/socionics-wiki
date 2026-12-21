import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { normalizeSlug } from '../src/lib/wiki-links.mjs';

const docs = new URL('../src/content/docs/types/', import.meta.url);
const hub = readFileSync(new URL('../src/components/TypesHub.astro', import.meta.url), 'utf8');
const entries = [...hub.matchAll(/code: '([^']+)'[\s\S]*?primary: \{[^}]*slug: '([^']+)'/g)]
  .map(([, code, slug]) => ({ code, slug }));
const expected = {
  ИЛЭ: ['ЧИ БЛ ЧС БЭ БС ЧЭ БИ ЧЛ', 18],
  СЭИ: ['БС ЧЭ БИ ЧЛ ЧИ БЛ ЧС БЭ', 18],
  ЭСЭ: ['ЧЭ БС ЧЛ БИ БЛ ЧИ БЭ ЧС', 18],
  ЛИИ: ['БЛ ЧИ БЭ ЧС ЧЭ БС ЧЛ БИ', 19],
  ЭИЭ: ['ЧЭ БИ ЧЛ БС БЛ ЧС БЭ ЧИ', 18],
  ЛСИ: ['БЛ ЧС БЭ ЧИ ЧЭ БИ ЧЛ БС', 16],
  СЛЭ: ['ЧС БЛ ЧИ БЭ БИ ЧЭ БС ЧЛ', 17],
  ИЭИ: ['БИ ЧЭ БС ЧЛ ЧС БЛ ЧИ БЭ', 17],
  ЛИЭ: ['ЧЛ БИ ЧЭ БС БЭ ЧС БЛ ЧИ', 20],
  ЭСИ: ['БЭ ЧС БЛ ЧИ ЧЛ БИ ЧЭ БС', 18],
  СЭЭ: ['ЧС БЭ ЧИ БЛ БИ ЧЛ БС ЧЭ', 16],
  ИЛИ: ['БИ ЧЛ БС ЧЭ ЧС БЭ ЧИ БЛ', 19],
  ИЭЭ: ['ЧИ БЭ ЧС БЛ БС ЧЛ БИ ЧЭ', 19],
  СЛИ: ['БС ЧЛ БИ ЧЭ ЧИ БЭ ЧС БЛ', 19],
  ЛСЭ: ['ЧЛ БС ЧЭ БИ БЭ ЧИ БЛ ЧС', 16],
  ЭИИ: ['БЭ ЧИ БЛ ЧС ЧЛ БС ЧЭ БИ', 17],
};
const files = readdirSync(docs).filter((file) => /\.mdx?$/.test(file));
const preview = process.env.WIKI_PREVIEW_URL?.replace(/\/$/, '');
const read = (file) => readFileSync(new URL(file, docs), 'utf8').replace(/\r\n/g, '\n');
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const headings = (html, level) => [...html.matchAll(new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)<\\/h${level}>`, 'g'))]
  .map(([, body]) => text(body));
function article(html) {
  const match = html.match(/<article\b[^>]*class="[^"]*\bsl-markdown-content\b[^"]*"[^>]*>([\s\S]*?)<\/article>/);
  assert.ok(match, 'rendered main article exists');
  return match[1];
}

test('type hub registers exactly the sixteen primary descriptions', () => {
  assert.equal(entries.length, 16);
  assert.deepEqual(entries.map(({ code }) => code).sort(), Object.keys(expected).sort());
  assert.equal(new Set(entries.map(({ slug }) => slug)).size, 16);
});

for (const { code, slug } of entries) {
  const matches = files.filter((file) => `types/${normalizeSlug(file.replace(/\.mdx?$/, ''))}` === slug);
  assert.equal(matches.length, 1, `${code}: exactly one primary source`);
  const markdown = read(matches[0]);
  const aspects = expected[code][0].split(' ');
  const groupSection = markdown.split(`## Признаки и группы ${code}`)[1]?.split('\n## ')[0];
  const groupNames = [...(groupSection ?? '').matchAll(/^### (.+)$/gm)].map(([, label]) => label);

  test(`${code}: consistent block/function template and preserved model coverage`, () => {
    assert.ok(markdown.includes('## Краткий профиль'));
    assert.match(markdown, /<summary><strong>Как читать это описание<\/strong><\/summary>/);
    assert.deepEqual([...markdown.matchAll(/^## Блок (.+)$/gm)].map(([, label]) => label), ['ЭГО', 'СУПЕРЭГО', 'СУПЕРИД', 'ИД']);
    assert.deepEqual([...markdown.matchAll(/^\*\*Аспект:.*?\(([БЧ][ИЛЭС])\)/gm)].map(([, aspect]) => aspect), aspects);
    assert.equal((markdown.match(/^### Роль блока$/gm) ?? []).length, 4);
    assert.equal((markdown.match(new RegExp(`^### Проявление блока у ${code}$`, 'gm')) ?? []).length, 4);
    assert.equal((markdown.match(/^#### Роль функции$/gm) ?? []).length, 8);
    assert.equal((markdown.match(new RegExp(`^#### Проявление у ${code}$`, 'gm')) ?? []).length, 8);
    for (const block of markdown.split(/^## Блок /m).slice(1)) {
      assert.equal((block.split('\n## ')[0].match(/^\*\*Аспект:/gm) ?? []).length, 2);
    }
    assert.equal(groupNames.length, expected[code][1]);
    assert.equal(new Set(groupNames).size, groupNames.length);
    assert.doesNotMatch(markdown, /^\*\*\s*$/m);
  });

  test(`${code}: old route renders complete headings and disclosure`, { skip: !preview }, async () => {
    const response = await fetch(`${preview}/${slug}/`);
    assert.equal(response.status, 200);
    const html = await response.text();
    const body = article(html);
    const h2 = headings(body, 2);
    assert.deepEqual(h2.filter((label) => label.startsWith('Блок ')), ['Блок ЭГО', 'Блок СУПЕРЭГО', 'Блок СУПЕРИД', 'Блок ИД']);
    assert.ok(h2.includes('Краткий профиль'));
    assert.ok(h2.includes(`Признаки и группы ${code}`));
    const h3 = headings(body, 3);
    for (const label of groupNames) assert.ok(h3.includes(label), `rendered group: ${label}`);
    const visible = text(body);
    for (const aspect of aspects) assert.ok(visible.includes(`(${aspect})`), `rendered aspect: ${aspect}`);
    assert.match(body, /<details[^>]*>\s*<summary><strong>Как читать это описание<\/strong><\/summary>/);
    const ids = [...body.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(new Set(ids).size, ids.length, 'all article IDs are unique');
    assert.doesNotMatch(body, /<p>\s*\*\*\s*<\/p>/);
    const toc = html.match(/<starlight-toc\b[^>]*>([\s\S]*?)<\/starlight-toc>/);
    assert.ok(toc, 'desktop table of contents exists');
    for (const [, id] of toc[1].matchAll(/href="#([^"]+)"/g)) {
      assert.ok(html.includes(`id="${id}"`) || html.includes(`id="${decodeURIComponent(id)}"`), `TOC destination: ${id}`);
    }
  });
}

test('primary type descriptions have permanent Latin URLs with exact legacy redirects', () => {
  const redirects = JSON.parse(readFileSync(new URL('../migration-redirects.json', import.meta.url), 'utf8'));
  const historical = [
    ['ile', 'илэ-семантика-2016'], ['sei', 'сэи-семантика-2016'],
    ['ese', 'эсэ-семантика-2016'], ['lii', 'лии-v15-2026'],
    ['eie', 'эиэ-v16-2026'], ['lsi', 'лси-семантика-2016'],
    ['sle', 'слэ-семантика-2016'], ['iei', 'иэи-семантика-2016'],
    ['lie', 'лиэ-семантика-2016'], ['esi', 'эси-семантика-2016'],
    ['see', 'сээ-семантика-2016'], ['ili', 'или-семантика-2016'],
    ['iee', 'иээ-семантика-2016'], ['sli', 'сли-семантика-2016'],
    ['lse', 'лсэ-семантика-2016'], ['eii', 'эии-v15-2026'],
  ];
  assert.deepEqual(entries.map(({ slug }) => slug), historical.map(([code]) => `types/${code}`));
  for (const [code, old] of historical) {
    const target = `/types/${code}/`;
    assert.equal(redirects[`/types/${old}`], target);
    assert.ok(!Object.hasOwn(redirects, target.slice(0, -1)));
    const legacyHtml = readFileSync(new URL(`../dist/types/${old}/index.html`, import.meta.url), 'utf8');
    assert.ok(legacyHtml.includes(`content="0;url=${target}"`) || legacyHtml.includes(`url=${target}`));
    const articleHtml = readFileSync(new URL(`../dist/types/${code}/index.html`, import.meta.url), 'utf8');
    assert.ok(articleHtml.includes(`rel="canonical" href="https://fractalsocionics.ru${target}"`));
  }
});
