import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const read = (file) => readFileSync(`dist/${file}`, 'utf8');
const main = (path) => read(`${path}index.html`).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
const pages = readdirSync('dist/audio', { withFileTypes: true })
  .filter((d) => d.isDirectory()).map((d) => `audio/${d.name}/`);
const episode = 'books/churiumov/';
const hub = main('audio/');

test('audio directory lists each published recording once, including the book episode', () => {
  const rows = [...hub.matchAll(/<li\b[^>]*data-recording\b[^>]*>([\s\S]*?)<\/li>/g)];
  assert.ok(rows.length >= 86, `Only ${rows.length} entries`);
  const paths = rows.map(([, row]) => decodeURI(row.match(/href="([^"]+)"/)[1]));
  assert.deepEqual(paths.sort(), [...pages.map((p) => `/${p}`), `/${episode}#audio-churiumov`].sort());
  assert.ok(main(episode).includes('id="audio-churiumov"'));
  assert.ok(main('').includes('href="/audio/"'));
  assert.ok(hub.includes('type="search"') && hub.includes('<select'));
  assert.ok(!hub.includes('<iframe'));
  for (const [, row] of rows) {
    const time = row.match(/<time\b[^>]*datetime="PT(\d+)S"[^>]*>([\d:]+)<\/time>/);
    assert.ok(time && Number(time[1]) > 0);
    assert.equal(time[2].split(':').reduce((n, d) => n * 60 + Number(d), 0), Number(time[1]));
  }
});

test('all audio pages have a distinct player, fallback and timed notes', () => {
  const ids = new Set();
  const indexed = new Set(JSON.parse(read('wiki-search-index.json')).map(({ url }) => decodeURI(url)));
  for (const path of [...pages, episode]) {
    const body = main(path);
    assert.ok(indexed.has(`/${path}`), path);
    const player = path === episode ? '5psb8-14eb30f-pb' : 'drive.google.com/file/d/';
    const pos = body.indexOf(player);
    const start = body.indexOf('Конспект записи', pos);
    assert.ok(pos >= 0 && start > pos, path);
    if (path !== episode) {
      const players = [...body.matchAll(/<iframe\b[^>]*src="https:\/\/drive\.google\.com\/file\/d\/([\w-]+)\/preview"/g)];
      assert.equal(players.length, 1, path);
      const id = players[0][1];
      assert.ok(!ids.has(id) && body.includes(`href="https://drive.google.com/file/d/${id}/view`), path);
      ids.add(id);
    }
    const times = [...body.slice(start).matchAll(/<strong>([\d:]+) · [^<]+<\/strong>/g)]
      .map(([, stamp]) => stamp.split(':').reduce((n, d) => 60 * n + Number(d), 0));
    assert.ok(times.length && times.every((t, i) => !i || times[i - 1] < t), path);
  }
});

test('an audio article links back from breadcrumbs; the hub does not link to itself there', () => {
  const trail = (s) => s.match(/<nav class="breadcrumbs"[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.ok(!trail(hub).includes('href="/audio/"'));
  for (const path of pages) assert.ok(trail(main(path)).includes('href="/audio/"'), path);
});
