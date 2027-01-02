import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {FARM_PHOTOS,isNewYearSeason} from '../gallery.js';
import {filterDeliveries} from '../domain.js';

test('2027 greeting starts and retires on Kenya dates regardless of visitor offset',()=>{
  for(const input of ['2026-12-23T20:59:59Z','2027-01-31T21:00:00Z','2027-12-31T12:00:00Z','2028-01-01T12:00:00Z'])assert.equal(isNewYearSeason(new Date(input)),false,input);
  for(const input of ['2026-12-23T21:00:00Z','2026-12-31T23:00:00+03:00','2027-01-01T00:00:00+03:00','2027-01-31T20:59:59Z','2027-02-01T01:00:00+05:00'])assert.equal(isNewYearSeason(new Date(input)),true,input);
});

test('invalid dates fail closed to the usual welcome',()=>{
  for(const input of [new Date('invalid'),null,'2027-01-01',0]){
    assert.equal(isNewYearSeason(input),false);
  }
});

test('every documentary photo has a small local alternative, source credit and an offline copy',()=>{
  const root=new URL('../',import.meta.url),scope='https://example.test/Maziwa-Bila-Hasara/';
  const context=vm.createContext({URL,self:{registration:{scope},addEventListener(){}}});
  vm.runInContext(fs.readFileSync(new URL('sw.js',root),'utf8'),context);
  const cached=vm.runInContext('ASSETS',context);
  assert.equal(new Set(FARM_PHOTOS.map(photo=>photo.src)).size,FARM_PHOTOS.length);
  assert.ok(FARM_PHOTOS.length>=3);
  for(const photo of FARM_PHOTOS){
    assert.equal(new URL(photo.url).origin,'https://commons.wikimedia.org');
    assert.ok(photo.author&&photo.alt&&photo.caption);
    for(const path of [photo.src,photo.smallSrc]){
      assert.match(path,/^assets\/kenya-[a-z0-9-]+\.webp$/);
      const bytes=fs.readFileSync(new URL(path,root));
      assert.equal(bytes.subarray(0,4).toString(),'RIFF');
      assert.equal(bytes.subarray(8,12).toString(),'WEBP');
      assert.ok(bytes.length<260_000,`${path} exceeds the image budget`);
      assert.ok(cached.includes(new URL(path,scope).href),`${path} missing offline`);
    }
    assert.ok(fs.statSync(new URL(photo.smallSrc,root)).size<fs.statSync(new URL(photo.src,root)).size);
  }
  assert.ok(!cached.some(url=>url.includes('youth-')),'Archived AI illustrations must not be cached');
});

test('homepage renders translated wishes, full-photo alternatives and credits without altering records',()=>{
  const source=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
  const copy=source.slice(source.indexOf('const copy ='),source.indexOf('const date ='));
  const gallery=source.slice(source.indexOf('function festiveTree()'),source.indexOf('function collectionOverview()'));
  const home=source.slice(source.indexOf('function home()'),source.indexOf('function animals()'));
  for(const language of ['en','sw'])for(const seasonal of [true,false]){
    const state={animals:[],treatments:[],deliveries:[]};const before=JSON.stringify(state);
    let html='',mounted=0;
    const context=vm.createContext({language,farmImages:FARM_PHOTOS,state,farmSlide:0,carouselPaused:false,
      Intl,Date,filterDeliveries,isNewYearSeason:()=>seasonal,animalStatus(){throw new Error('No animals');},
      totalLitres:()=>0,todayLocal:()=>'2026-12-31',icon:()=>'',profileOverview:()=>'',
      unfinishedEntries:()=>'',installCard:()=>'',collectionOverview:()=>'',deliveryRows:()=>'',
      $:()=>({}),mountCarousel:()=>{mounted++;return()=>{};},layout:content=>{html=content;}
    });
    vm.runInContext(`${copy}\n${gallery}\n${home}\nhome();`,context);
    assert.equal(mounted,1);assert.equal(JSON.stringify(state),before);
    assert.ok(!html.includes('undefined'));assert.ok(!html.includes('youth-'));
    assert.equal((html.match(/data-carousel-slide /g)||[]).length,3);
    assert.equal((html.match(/srcset=/g)||[]).length,3);
    assert.equal((html.match(/CC BY-SA 4.0<\/a>/g)||[]).length,3);
    for(const photo of FARM_PHOTOS){assert.ok(html.includes(photo.author));assert.ok(html.includes(photo.url));}
    assert.equal(html.includes('class="festive-tree"'),seasonal);
    assert.equal(html.includes(language==='en'?'Happy and blessed 2027.':'Heri ya 2027 yenye baraka.'),seasonal);
    assert.ok(!/alt=""/.test(html));
  }
});
