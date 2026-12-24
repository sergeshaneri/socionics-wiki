import test from 'node:test';
import assert from 'node:assert/strict';

const origin = 'http://127.0.0.1:4321';

async function page(path) {
  const response = await fetch(`${origin}${path}`);
  assert.equal(response.status, 200, `GET ${path}`);
  return response.text();
}

test('home lists a dated release after the hub cards', async () => {
  const html = await page('/');
  assert.ok(html.includes('Две работы Чурюмова о строгой упорядоченности социона'));
  assert.ok(html.includes('/updates/2026-12-24-tosus/'));
  assert.ok(html.indexOf('Две работы Чурюмова о строгой упорядоченности социона') > html.indexOf('Методика типирования'));
});

test('article right sidebar links to the release', async () => {
  const html = await page('/relations/зеркальные-отношения/');
  assert.ok(html.includes('right-sidebar-panel'));
  assert.ok(html.includes('/updates/2026-12-24-tosus/'));
});

test('release post lists the published materials and an explicit date', async () => {
  const html = await page('/updates/2026-09-26-otnosheniya/');
  assert.ok(html.includes('26 сентября 2026'));
  assert.ok(html.includes('/relations/зеркальные-отношения/'));
  assert.ok(html.includes('/relations/миражные-отношения/'));
});

test('every material linked from the release resolves', async () => {
  const html = await page('/updates/2026-09-26-otnosheniya/');
  for (const slug of [
    'зеркальные-отношения',
    'зеркальные-отношения-иэи-эиэ',
    'миражные-отношения',
    'суперэго',
    'metodologiya-opisaniya-ito-po-churyumovu',
    'asimmetrichnye-ito',
  ]) {
    assert.ok(html.includes(`/relations/${slug}/`), `missing link: ${slug}`);
    await page(`/relations/${slug}/`);
  }
});

test('release includes the other publications and the expanded hub', async () => {
  const html = await page('/updates/2026-09-26-otnosheniya/');
  for (const path of [
    '/functions/funkcional/',
    '/information-elements/lsp-bs/',
    '/applied/lsp-bs-coaching/',
    '/duality/index.html',
    '/ai-socionics/',
    '/information-elements/',
    '/categories/semanticheskaya-socionika/',
    '/relations/дуальные-ито-2018/',
  ]) {
    assert.ok(html.includes(`${path}`), `missing release link: ${path}`);
    await page(path);
  }
});

test('archive exposes the release', async () => {
  const html = await page('/updates/');
  assert.ok(html.includes('Обновления 26 сентября: отношения, аспекты и ИИ'));
});

test('November release remains in the archive and links to the corrected materials', async () => {
  const release = '/updates/2026-11-20-bloki-i-oprosnik/';
  for (const path of ['/updates/']) {
    const html = await page(path);
    const feed = [...html.matchAll(/<section[^>]*aria-label="Новое"[\s\S]*?<\/section>/g)].map((m) => m[0]).sort((a,b) => b.length-a.length)[0];
    assert.ok(feed, `updates feed on ${path}`);
    assert.ok([...feed.matchAll(/<time datetime="([^"]+)"[^>]*>[^<]*<\/time>\s*<a href="([^"]+)"/g)].some((m) => m[1] === '2026-11-20' && m[2] === release));
  }
  const html = await page(release);
  assert.ok(html.includes('Обновления 20 ноября: блоки модели А и исправления опросника'));
  for (const path of [
    '/functions/blok-ego/',
    '/functions/blok-superego/',
    '/functions/blok-superid/',
    '/functions/blok-id-semantika/',
    '/functions/funkcional/',
    '/functions/model-a-2016/',
    '/applied/oprosnik-ehkspress-tipirovanie-novoe/',
  ]) {
    assert.ok(html.includes(`${path}`), `release link: ${path}`);
    await page(path);
  }
});

const datedReleases = [
  {
    "slug": "2026-11-21-stoimost-konsultaciy",
    "date": "2026-11-21",
    "links": [
      "/services/"
    ]
  },
  {
    "slug": "2026-12-17-udobstvo-chteniya",
    "date": "2026-12-17",
    "links": [
      "/categories/tipy/",
      "/signs/formuly-dihotomij-arp/",
      "/english/dichotomies-formulas/",
      "/signs/4-svezhak/"
    ]
  },
  {
    "slug": "2026-12-19-tipy-po-churyumovu",
    "date": "2026-12-19",
    "links": [
      "/types/типы-по-чурюмову/",
      "/books/churiumov/"
    ]
  },
  {
    "slug": "2026-12-19-tetrahotomii-i-oktohotomii",
    "date": "2026-12-19",
    "links": [
      "/signs/4-svezhak/",
      "/signs/oktohotomii/",
      "/english/socion-tetrachotomies/"
    ]
  },
  {
    "slug": "2026-12-21-novyj-domen",
    "date": "2026-12-21",
    "links": [
      "/types/ile/",
      "/types/lii/",
      "/types/lie/",
      "/categories/tipy/"
    ]
  },
  {
    "slug": "2026-12-21-audiokonspekty",
    "date": "2026-12-21",
    "links": [
      "/audio/",
      "/audio/близкие-ифо/",
      "/audio/вертность-функций/",
      "/audio/перемножение-арпов-и-сплетенность-ито/",
      "/books/churiumov/"
    ]
  },
  {
    "slug": "2026-12-24-tosus",
    "date": "2026-12-24",
    "links": [
      "/books/churiumov/",
      "/books/tosus-1/",
      "/books/tosus-2/"
    ]
  }
];

test('dated releases appear newest first, with actual change dates and working material links', async () => {
  const archive = await page('/updates/');
  const feed = [...archive.matchAll(/<section[^>]*aria-label="Новое"[\s\S]*?<\/section>/g)].map((m) => m[0]).sort((a,b) => b.length-a.length)[0];
  assert.ok(feed);
  const items = [...feed.matchAll(/<time datetime="([^"]+)"[^>]*>[^<]*<\/time>\s*<a href="([^"]+)"/g)];
  assert.ok(items.length >= datedReleases.length);
  const dates = items.map((m) => m[1]);
  assert.deepEqual(dates, [...dates].sort().reverse());
  for (const item of datedReleases) {
    const release = '/updates/' + item.slug + '/';
    assert.ok(items.some((m) => m[1] === item.date && m[2] === release), release);
    const html = await page(release);
    for (const path of item.links) {
      assert.ok(html.includes(path) || html.includes(encodeURI(path)), 'release link: ' + path);
      await page(path);
    }
  }
  for (const path of ['/', '/books/churiumov/']) {
    const html = await page(path);
    const localFeed = html.match(/<section[^>]*aria-label="Новое"[\s\S]*?<\/section>/)?.[0];
    assert.ok(localFeed);
    assert.equal(localFeed.match(/<a\s+href="([^"]+)"/)?.[1], '/updates/2026-12-24-tosus/');
    assert.ok(localFeed.includes('/updates/2026-12-21-audiokonspekty/'));
    assert.ok(localFeed.includes('/updates/2026-12-21-novyj-domen/'));
  }
});
