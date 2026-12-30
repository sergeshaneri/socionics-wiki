import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { englishDescriptions, isEnglishDescription, normalizeDescriptionId } from './lib/english-descriptions.mjs';

export const onRequest = defineRouteMiddleware(({locals,site}, next) => {
  const route = locals.starlightRoute;
  const id = normalizeDescriptionId(route.entry.id);
  const english = isEnglishDescription(id);
  if (english) {
    route.lang = 'en';
    route.entryMeta.lang = 'en';
    for (const item of route.head) {
      if (item.tag === 'title') item.content = route.entry.data.title + ' | Fractal Socionics';
      if (item.tag === 'meta' && item.attrs.property === 'og:locale') item.attrs.content = 'en';
      if (item.tag === 'meta' && item.attrs.property === 'og:site_name') item.attrs.content = 'Fractal Socionics';
    }
  }
  const pair = englishDescriptions.find(x=> x.alternate && (x.en===id || x.ru===id));
  if (pair && site) {
    const base = site.toString().replace(/\/?$/, '/');
    for (const [lang,slug] of [['ru',pair.ru],['en',pair.en]]) {
      route.head.push({tag:'link',attrs:{rel:'alternate',hreflang:lang,href:new URL(slug+'/',base).toString()}});
    }
  }
  return next();
});
