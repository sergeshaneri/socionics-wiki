import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const expected = new Map([
  ['отличия-габена-от-бальзака', 'ejUhaTZ4Gjo'],
  ['соционика-и-информатика', '6HD3F9M5o10'],
  ['doklad-formalnaya-socionika', 'vno1FwZhAIE'],
  ['doklad-teoriya-pokolenij-dihotomij', 'HkdYpTe5P4g'],
]);
const read = path => readFileSync(`dist/video/${path}`, 'utf8');
const ids = html => [...html.matchAll(/<iframe\b[^>]*src="https:\/\/www\.youtube\.com\/embed\/([\w-]+)"/g)].map(m => m[1]);

test('four verified YouTube videos have the correct distinct players and hub links', () => {
  const hub = new Set([...read('index.html').matchAll(/href="([^"]+)"/g)].map(([,href]) => { try { return decodeURI(href); } catch { return href; } }));
  const all = readdirSync('dist/video', {withFileTypes: true}).filter(d=>d.isDirectory());
  for (const [slug, id] of expected) {
    assert.deepEqual(ids(read(`${slug}/index.html`)), [id], slug);
    assert.ok(hub.has(`/video/${slug}/`), slug);
    const owners = all.filter(d => ids(read(`${d.name}/index.html`)).includes(id)).map(d => d.name);
    assert.deepEqual(owners, [slug], id);
  }
});
