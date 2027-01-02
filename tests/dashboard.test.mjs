import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {emptyState,parseBackup,filterDeliveries,totalLitres,formatDate} from '../domain.js';
import {escapeHtml} from '../accessibility.js';

const source=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
const copy=source.slice(source.indexOf('const copy ='),source.indexOf('const date ='));
const rows=source.slice(source.indexOf('function deliveryRows('),source.indexOf('function festiveTree()'));
const home=source.slice(source.indexOf('function home()'),source.indexOf('function animals()'));

function renderHome(state,language){
  let html='';
  const context=vm.createContext({state,language,Intl,Date,totalLitres,filterDeliveries,
    clean:escapeHtml,date:value=>formatDate(value,language==='sw'?'sw-KE':'en-KE'),
    empty:message=>`<p>${escapeHtml(message)}</p>`,icon:()=>'',isNewYearSeason:()=>false,
    todayLocal:()=>'2027-01-02',profileOverview:()=>'',unfinishedEntries:()=>'',installCard:()=>'',
    farmGallery:()=>'',collectionOverview:()=>'',farmSlide:0,carouselPaused:false,
    $:()=>null,mountCarousel:()=>()=>{},layout:content=>{html=content;}
  });
  vm.runInContext(`${copy}\n${rows}\n${home}\nhome();`,context);
  return html;
}

const delivery=(id,date,createdAt,collector)=>({id,date,createdAt,collector,litres:12.5,status:'accepted',reason:''});
function restoredFarm(){
  const state=emptyState();
  state.deliveries=[
    delivery('a','2027-01-02','2027-01-02T10:00:00Z','LATEST-COLLECTOR'),
    delivery('b','2027-01-01','2027-01-01T09:00:00Z','YESTERDAY-COLLECTOR'),
    delivery('c','2027-01-02','2027-01-02T12:00:00+03:00','MORNING-COLLECTOR'),
    delivery('d','2026-12-31','2026-12-31T08:00:00Z','YEAR-END-COLLECTOR'),
    delivery('e','2026-12-30','2027-01-02T11:00:00Z','BACKFILLED-COLLECTOR'),
    delivery('f','2026-12-29','2027-01-02T13:00:00Z','OLDEST-COLLECTOR')
  ];
  return parseBackup(JSON.stringify(state));
}

for(const language of ['en','sw']){
  test(`dashboard shows the four latest collection dates after restoring backfilled receipts (${language})`,()=>{
    const state=restoredFarm(),before=JSON.stringify(state);
    for(const row of state.deliveries)Object.freeze(row);
    Object.freeze(state.deliveries);Object.freeze(state);
    const html=renderHome(state,language);
    const expected=['LATEST-COLLECTOR','MORNING-COLLECTOR','YESTERDAY-COLLECTOR','YEAR-END-COLLECTOR'];
    let previous=-1;
    for(const collector of expected){
      const position=html.indexOf(collector);
      assert.ok(position>previous,`${collector} is missing or out of collection-date order`);
      previous=position;
    }
    assert.ok(!html.includes('BACKFILLED-COLLECTOR'));assert.ok(!html.includes('OLDEST-COLLECTOR'));
    assert.equal(JSON.stringify(state),before);
    assert.ok(!html.includes('undefined'));
    assert.ok(html.includes(language==='en'?'Up to four results, newest collection dates first.':'Hadi matokeo manne, kuanzia tarehe za karibuni za kupeleka maziwa.'));
  });
  test(`dashboard keeps an honest empty state (${language})`,()=>{
    const state=emptyState(),before=JSON.stringify(state),html=renderHome(state,language);
    assert.ok(html.includes(language==='en'?'No deliveries recorded yet.':'Hakuna matokeo bado.'));
    assert.equal(JSON.stringify(state),before);assert.ok(!html.includes('undefined'));
  });
}
