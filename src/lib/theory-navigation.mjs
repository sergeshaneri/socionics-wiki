import fs from 'node:fs';
import path from 'node:path';
import { normalizeSlug } from './wiki-links.mjs';

const docsDir = path.resolve(process.cwd(), 'src/content/docs');

function readEntries(dir = docsDir, parts = []) {
  const entries = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const loc = path.join(dir, item.name);
    if (item.name.startsWith('.')) continue;
    if (item.isDirectory()) { entries.push(...readEntries(loc, [...parts, normalizeSlug(item.name)])); continue; }
    if (!/\.mdx?$/i.test(item.name)) continue;
    const stem = item.name.replace(/\.mdx?$/i, '');
    if (stem === 'index') continue;
    const fm = fs.readFileSync(loc, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fm) continue;
    const title = fm[1].match(/^title:\s*(.+)$/m)?.[1].trim().replace(/^["']|["']$/g, '') || stem;
    const description = fm[1].match(/^description:\s*(.+)$/m)?.[1].trim().replace(/^["']|["']$/g, '') || '';
    const tags = fm[1].match(/^categories:\s*\[([^\]]*)\]/m)?.[1].split(',').map(s=>s.trim()) || [];
    entries.push({ slug: [...parts, normalizeSlug(stem)].join('/'), label: title, description, tags });
  }
  return entries.sort((a,b)=>a.label.localeCompare(b.label,'ru') || a.slug.localeCompare(b.slug));
}
const group = (label, entries, index) => ({label, entries, ...(index ? {index} : {})});
const is = (e,t) => e.tags.includes(t);
const folder = (e,p) => e.slug.startsWith(p+'/');
const contains = (e, pattern) => pattern.test(e.slug);

export function buildTheoryNavigation() {
  const all=readEntries();
  const formal=all.filter(e=>is(e,'formal'));
  const published=formal.filter(e=>!is(e,'draft'));
  const remaining=new Set(published);
  const take=(predicate)=>{const result=[...remaining].filter(predicate);result.forEach(e=>remaining.delete(e));return result;};
  const formalGroups=[
    group('Основы и математический аппарат',take(e=>folder(e,'theory/formal')&&contains(e,/\/(?:polnaya-formalizaciya|matematika-gde|istoriya-matematiki|logika-ehkvivalencii|fraktalnaya-socionika|fraktalnaya-logika|poryadok-churyumova|sootvetstvie-churyumova|doklad-dvojstvennost)/))),
    group('Признаки и правильные разбиения',take(e=>folder(e,'signs')),'signs'),
    group('Уровни ИМ и теория поколений',take(e=>folder(e,'theory/formal')&&contains(e,/\/(?:metabon|vertnost-v|spisok-pokoleniya|teoriya-pokolenij|teoriya-ritma)/))),
    group('Модель А, симметрии и интертипные отношения',take(e=>folder(e,'functions')||folder(e,'relations')||contains(e,/\/(?:cikly-perestanovok|simmetrii-i|sistemy-imprimitivnosti|ehkstensivnye|markdown-tablicy|svyaz-yumpov)/))),
    group('Теория сплетения и гиперкомплексные структуры',take(e=>contains(e,/\/(?:teoriya-spleteniya|doklad-teoriya-spleteniya|zagadka-spletennosti|giperkompleksnaya)/))),
    group('Исследовательский корпус и доклады',take(()=>true)),
    group('3D-модели',take(e=>folder(e,'theory/formal/3d')),'theory/formal/3d'),
    group('Черновики',formal.filter(e=>is(e,'draft')))
  ];
  const meta=all.filter(e=>is(e,'meta')&&folder(e,'theory')&&!is(e,'formal')&&!is(e,'applied'));
  const metaGroups=[group('Фундаментальные принципы и методология',meta.filter(e=>!is(e,'draft'))),group('Черновики',meta.filter(e=>is(e,'draft')))];
  const fn=all.filter(e=>folder(e,'functions'));
  const rel=all.filter(e=>folder(e,'relations'));
  const fnSemantic=fn.filter(e=>is(e,'semantic')&&!is(e,'formal')&&!is(e,'applied'));
  const relSemantic=rel.filter(e=>is(e,'semantic')&&!is(e,'formal'));
  const functionGroups=[group('Семантика функций и блоков',fnSemantic),group('Формальные работы по Модели А',fn.filter(e=>is(e,'formal'))),group('Практическое применение',fn.filter(e=>is(e,'applied'))),group('Другие материалы',fn.filter(e=>!is(e,'semantic')&&!is(e,'applied')&&!is(e,'formal')))];
  const relationGroups=[group('Описания и функциональная семантика',relSemantic.filter(e=>!is(e,'applied'))),group('Разборы и прикладные материалы',rel.filter(e=>is(e,'applied'))),group('Формальные исследования',rel.filter(e=>is(e,'formal')))];
  const signs=all.filter(e=>folder(e,'signs'));
  const signGroups=[group('Дихотомии, тетрахотомии и другие разбиения',signs.filter(e=>is(e,'formal'))),group('Связанные материалы',signs.filter(e=>!is(e,'formal')))];
  const extraApplied=all.filter(e=>is(e,'applied')&&!folder(e,'applied')&&!folder(e,'types')&&!folder(e,'english')&&!folder(e,'beginners'));
  const semanticOther=all.filter(e=>is(e,'semantic')&&!is(e,'applied')&&!folder(e,'functions')&&!folder(e,'relations')&&!folder(e,'information-elements')&&!folder(e,'types')&&!folder(e,'english'));
  const appliedCore=all.filter(e=>folder(e,'applied'));
  return {appliedCore,formal:formalGroups,meta:metaGroups,functions:functionGroups,relations:relationGroups,signs:signGroups,extraApplied,semanticOther,fnSemantic,relSemantic};
}

export const asSidebarLinks = entries => entries.map(e => ({label:e.label,slug:e.slug}));
export const asSidebarGroups = groups => groups.filter(g=>g.entries.length||g.index).map(g=>({
  label:g.label,collapsed:true,items:[...(g.index?[{label:'Обзор раздела',slug:g.index}]:[]),...asSidebarLinks(g.entries)]
}));
