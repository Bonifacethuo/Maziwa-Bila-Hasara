import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root=new URL('../',import.meta.url);
const read=path=>fs.readFileSync(new URL(path,root));
const manifest=JSON.parse(read('manifest.webmanifest'));

test('installed app identity and shortcuts remain inside the GitHub Pages project',()=>{
  const base='https://example.test/Maziwa-Bila-Hasara/';
  assert.equal(manifest.id,'./');assert.equal(manifest.scope,'./');assert.equal(manifest.start_url,'./');assert.equal(manifest.display,'standalone');
  for(const shortcut of manifest.shortcuts){const url=new URL(shortcut.url,base);assert.equal(url.origin,'https://example.test');assert.equal(url.pathname,'/Maziwa-Bila-Hasara/');}
});
test('manifest contains real PNG fallbacks and a separately padded Android maskable icon',()=>{
  for(const n of [192,512])assert.ok(manifest.icons.some(icon=>icon.sizes===`${n}x${n}`&&icon.type==='image/png'&&icon.purpose==='any'));
  assert.ok(manifest.icons.some(icon=>icon.purpose==='maskable'&&icon.sizes==='512x512'));
  for(const icon of manifest.icons){
    const bytes=read(icon.src),[width,height]=icon.sizes.split('x').map(Number);
    assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(bytes.readUInt32BE(16),width);assert.equal(bytes.readUInt32BE(20),height);
    assert.ok(bytes.length<100_000);
  }
});
test('iPhone icon, zoom and viewport metadata are present',()=>{
  const html=read('index.html').toString();assert.match(html,/viewport-fit=cover/);assert.ok(!/user-scalable=no|maximum-scale=1/.test(html));
  const icon=read('assets/icons/apple-touch-icon.png');assert.equal(icon.readUInt32BE(16),180);assert.equal(icon.readUInt32BE(20),180);
  assert.match(html,/rel="apple-touch-icon"/);assert.match(html,/apple-mobile-web-app-capable/);
});
test('offline shell includes the install controller, privacy page and every mobile icon',()=>{
  const context=vm.createContext({URL,self:{registration:{scope:'https://example.test/Maziwa-Bila-Hasara/'},addEventListener(){}}});
  vm.runInContext(read('sw.js').toString(),context);
  const assets=vm.runInContext('ASSETS',context);
  for(const path of ['install.js','privacy.html','assets/icons/apple-touch-icon.png',...manifest.icons.map(icon=>icon.src)])assert.ok(assets.includes(new URL(path,'https://example.test/Maziwa-Bila-Hasara/').href));
  for(const asset of assets){const path=new URL(asset).pathname.replace('/Maziwa-Bila-Hasara/','');if(path)assert.ok(fs.existsSync(new URL(path,root)),`Missing cached asset ${path}`);}
});
test('entry point, imports and install fetches use one release version',()=>{
  const html=read('index.html').toString(),version=html.match(/app\.js\?v=(\d+)/)[1];
  assert.ok(html.includes(`styles.css?v=${version}`));
  for(const file of ['app.js','backup.js'])for(const match of read(file).toString().matchAll(/from '\.\/[^']+\?v=(\d+)'/g))assert.equal(match[1],version);
  assert.ok(read('sw.js').toString().includes(`'release','${version}'`));
});
