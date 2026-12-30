import test from 'node:test';
import assert from 'node:assert/strict';
const root = 'http://127.0.0.1:4321/theory/formal/3d/';
const local = [...Array.from({length:35}, (_,i) => String(i+1).padStart(2,'0')), 'aspecton','functionon','types'];
const originals = ['socion-cube','socion-hypercube','socion-meta-hypercube'];
async function page(path) {
  const res=await fetch(root+path+'/');
  assert.equal(res.status,200,path);
  return res.text();
}
for (const lang of ['', 'en/']) {
  test(`${lang || 'ru/'} native diagrams open without a Sketchfab iframe`, async () => {
    for (const slug of local) {
      const html=await page(lang+slug);
      assert.match(html, /<details\b[^>]*\bopen(?:="[^"]*")?[^>]*>\s*<summary[^>]*>[\s\S]*?<div\b[^>]*\bdata-socion=/, slug);
      assert.doesNotMatch(html, /<iframe\b[^>]*src="https:\/\/sketchfab\.com\/models\//, slug);
    }
  });
  test(`${lang || 'ru/'} originals without diagrams still have the Sketchfab viewer`, async () => {
    for (const slug of originals) {
      const html=await page(lang+slug);
      assert.match(html, /<iframe\b[^>]*src="https:\/\/sketchfab\.com\/models\//, slug);
      assert.doesNotMatch(html, /<div\b[^>]*\bdata-socion=/, slug);
    }
  });
}
