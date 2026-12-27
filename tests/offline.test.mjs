import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function worker(failedAsset='') {
  const scope='https://example.test/Maziwa-Bila-Hasara/',handlers={},stores=new Map(),requests=[],removed=[];
  const cache=name=>{if(!stores.has(name))stores.set(name,new Map());return {put:async(key,value)=>stores.get(name).set(key,value),match:async key=>stores.get(name).get(key)};};
  let claimed=false;
  const context=vm.createContext({URL,Request:class{constructor(url,options){this.url=url;this.cache=options.cache;}},self:{registration:{scope},addEventListener:(name,handler)=>handlers[name]=handler,clients:{claim:async()=>{claimed=true;}}},caches:{open:async name=>cache(name),keys:async()=>[...stores.keys()],delete:async name=>{removed.push(name);return stores.delete(name);}},fetch:async request=>{requests.push(request);return {ok:!request.url.includes(failedAsset||'never-match'),asset:new URL(request.url).pathname};}});
  vm.runInContext(fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8'),context);
  return {scope,handlers,stores,requests,removed,get claimed(){return claimed;},cacheName:vm.runInContext('CACHE',context),prefix:vm.runInContext('PREFIX',context)};
}
async function lifecycle(handler){let pending;handler({waitUntil:value=>pending=value});await pending;}

test('offline install caches public assets by canonical URL using fresh network requests',async()=>{
  const w=worker();await lifecycle(w.handlers.install);
  const entries=w.stores.get(w.cacheName);assert.equal(entries.size,w.requests.length);
  for(const request of w.requests){assert.equal(request.cache,'reload');assert.ok(new URL(request.url).searchParams.has('release'));}
  for(const key of entries.keys()){assert.ok(key.startsWith(w.scope));assert.equal(new URL(key).search,'');}
  assert.ok(entries.has(w.scope+'install.js'));assert.ok(entries.has(w.scope+'privacy.html'));
});
test('cached shortcut launch and privacy page resolve offline without another network call',async()=>{
  const w=worker();await lifecycle(w.handlers.install);const before=w.requests.length;
  for(const path of ['?view=install','?view=check','privacy.html']){
    let result;w.handlers.fetch({request:{method:'GET',url:w.scope+path},respondWith:value=>result=value});
    const response=await result;assert.ok(response);assert.equal(response.asset,path==='privacy.html'?'/Maziwa-Bila-Hasara/privacy.html':'/Maziwa-Bila-Hasara/');
  }
  assert.equal(w.requests.length,before);
});
test('unknown URLs, other origins and non-GET requests are not intercepted or cached',()=>{
  const w=worker();let intercepted=0;
  for(const request of [{method:'POST',url:w.scope},{method:'GET',url:w.scope+'private-backup.json'},{method:'GET',url:'https://other.test/install.js'}])w.handlers.fetch({request,respondWith(){intercepted++;}});
  assert.equal(intercepted,0);assert.equal(w.stores.size,0);assert.equal(w.requests.length,0);
});
test('failed shell download rejects installation rather than reporting a complete offline shell',async()=>{
  const w=worker('install.js');await assert.rejects(lifecycle(w.handlers.install),/could not be cached/);
});
test('activation removes only project-owned old caches and keeps unrelated applications',async()=>{
  const w=worker();w.stores.set(w.prefix+'old',new Map());w.stores.set('another-app:v1',new Map());w.stores.set(w.cacheName,new Map());
  await lifecycle(w.handlers.activate);assert.deepEqual(w.removed,[w.prefix+'old']);assert.ok(w.stores.has('another-app:v1'));assert.ok(w.stores.has(w.cacheName));assert.equal(w.claimed,true);
});
