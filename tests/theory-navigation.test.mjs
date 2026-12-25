import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildTheoryNavigation } from '../src/lib/theory-navigation.mjs';

const nav=buildTheoryNavigation();
const formal=nav.formal.flatMap(g=>g.entries);
test('formal hub has a single primary group for each article',()=>{
 assert.equal(new Set(formal.map(e=>e.slug)).size,formal.length);
 assert.ok(nav.formal.find(g=>g.index==='signs').entries.length>=20);
 for(const slug of ['relations/суперэго','relations/зеркальные-отношения','relations/миражные-отношения','functions/blok-id-semantika','functions/bolevaya-zametki','functions/doklad-bolevaya','theory/meta/vvedenie-na-sajt']){
   assert.ok(!formal.some(e=>e.slug===slug),slug);
 }
 assert.ok(nav.fnSemantic.some(e=>e.slug==='functions/blok-id-semantika'));
 assert.ok(nav.relSemantic.some(e=>e.slug==='relations/суперэго'));
 assert.ok(nav.extraApplied.some(e=>e.slug==='functions/doklad-bolevaya'));
});
test('all previous index routes resolve to their canonical pages',()=>{
 const red=JSON.parse(fs.readFileSync(new URL('../migration-redirects.json',import.meta.url),'utf8'));
 const pairs={'/categories/metasocionika':'/theory/meta/','/categories/formalnaya-socionika':'/theory/formal/','/categories/semanticheskaya-socionika':'/theory/semantic/','/categories/prikladnaya-socionika':'/applied/','/types':'/categories/tipy/'};
 for(const [from,to] of Object.entries(pairs))assert.equal(red[from],to);
});
const preview=process.env.WIKI_PREVIEW_URL?.replace(/\/$/,'');
test('rendered theory hub and semantic hub link all conceptual branches',{skip:!preview},async()=>{
 const get=async (p)=>{const r=await fetch(preview+p);assert.equal(r.status,200,p);return r.text()};
 const theory=await get('/theory/');
 for(const route of ['/theory/meta/','/theory/formal/','/theory/semantic/'])assert.ok(theory.includes(`href="${route}"`),route);
 const semantic=await get('/theory/semantic/');
 for(const route of ['/information-elements/','/functions/','/relations/','/categories/tipy/'])assert.ok(semantic.includes(`href="${route}"`),route);
 const type=await get('/categories/tipy/');
 const urls=[...type.matchAll(/href="([^"]+)"[^>]*>Описание Чурюмова<\/a>/g)].map(m=>m[1]);
 assert.equal(urls.length,16);
 assert.equal(new Set(urls).size,16);
 for(const u of urls)await get(u);
});
