import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { englishDescriptions } from '../src/lib/english-descriptions.mjs';

const origin = process.env.WIKI_PREVIEW_URL || 'http://127.0.0.1:4321';
const canonical = 'https://fractalsocionics.ru/';
async function page(path) {
  const response = await fetch(origin + '/' + path + '/');
  assert.equal(response.status, 200, path);
  return response.text();
}

test('English description hub lists exactly the sixteen editions, with the two existing translations', async () => {
  assert.equal(englishDescriptions.length, 16);
  assert.equal(new Set(englishDescriptions.map(x=>x.code)).size,16);
  const hub = await page('english/descriptions');
  assert.match(hub, /<html[^>]*lang="en"/);
  const category = await page('categories/tipy');
  const english = await page('english');
  for(const html of [category,english]) assert.ok(html.includes('href="/english/descriptions/"'));
  for(const {en} of englishDescriptions) assert.ok(hub.includes('href="/'+en+'/"'),en);
  assert.ok(hub.includes('/english/sei-semantics-2023/'));
  assert.ok(hub.includes('/english/eii-v15-2026/'));
});

test('English pages have unique indexable canonical URLs, English metadata and reciprocal navigation', async () => {
  const sitemap=fs.readFileSync('dist/sitemap-0.xml','utf8');
  const robots=fs.readFileSync('dist/robots.txt','utf8');
  assert.ok(robots.includes('Allow: /'));
  const pages=['english/descriptions',...englishDescriptions.map(x=>x.en)];
  const seen = new Set();
  for (const slug of pages) {
    const html=await page(slug);
    assert.match(html,/<html[^>]*lang="en"/,slug);
    assert.match(html,/<main[^>]*lang="en"/,slug);
    assert.ok(html.includes('rel="canonical" href="'+canonical+slug+'/"'),slug);
    assert.ok(html.includes('property="og:locale" content="en"'),slug);
    assert.ok(html.includes('"inLanguage":"en"') || html.includes('"inLanguage": "en"'),slug);
    assert.ok(sitemap.includes(canonical+slug+'/'),slug);
    assert.ok(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html),slug);
    const title=html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title&&!seen.has(title),slug);
    seen.add(title);
  }
  for(const record of englishDescriptions) {
    const en=await page(record.en);
    const ru=await page(record.ru);
    assert.ok(en.includes('/english/descriptions/'),record.en);
    assert.ok(ru.includes('/'+record.en+'/'),record.ru);
    if(record.alternate) {
      const enHref=canonical+record.en+'/';
      const ruHref=canonical+encodeURI(record.ru)+'/';
      for(const html of [en,ru]) {
        assert.ok(html.includes('hreflang="en" href="'+enHref+'"'),record.code);
        assert.ok(html.includes('hreflang="ru" href="'+ruHref+'"'),record.code);
      }
    }
  }
});

test('the fourteen new translations retain four blocks and eight functions', () => {
  for(const {code,en} of englishDescriptions.filter(x=>!['sei','eii'].includes(x.code))){
    const md=fs.readFileSync('src/content/docs/'+en+'.md','utf8');
    assert.ok(md.length>9000,code);
    for(const block of ['Ego','Super-Ego','Super-Id','Id']) assert.ok(new RegExp('^## '+block+' block$','mi').test(md),code+' '+block);
    for(const name of ['Leading','Creative','Role','Vulnerable','Suggestive','Activating','Ignoring','Demonstrative']) assert.ok(new RegExp('^### '+name+' ','mi').test(md),code+' '+name);
    assert.ok(!/\bpositions? of Model A\b/i.test(md),code);
  }
});


test('Russian author descriptions have searchable type names, author and indexable canonical URLs', async () => {
  const local = ['categories/tipy', ...englishDescriptions.map(x=>'types/'+x.code), ...englishDescriptions.filter(x=>['lii','eie'].includes(x.code)).map(x=>x.ru)];
  const sitemap = fs.readFileSync('dist/sitemap-0.xml','utf8');
  const seen = new Set();
  for (const slug of local) {
    const html = await page(slug);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title && title.includes('Сергей Шанэри') && /описани/i.test(title), slug);
    assert.ok(!seen.has(title), slug);
    seen.add(title);
    assert.ok(html.includes('rel="canonical" href="'+canonical+encodeURI(slug)+'/"'),slug);
    assert.ok(sitemap.includes(canonical+encodeURI(slug)+'/'),slug);
    assert.ok(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html),slug);
  }
});
