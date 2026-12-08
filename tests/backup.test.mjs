import test from 'node:test';
import assert from 'node:assert/strict';
import {recordCounts,prepareRestore} from '../backup.js';
import {STORAGE_KEY,MAX_BACKUP_BYTES,emptyState,saveState,readState,commitState} from '../domain.js';

const animal={id:'a',name:'Test cow',note:'',createdAt:'2026-12-08T08:00:00.000Z'};
const farm=()=>({...emptyState(),animals:[{...animal}]});
const device=(raw=null)=>({raw,writes:0,getItem(key){assert.equal(key,STORAGE_KEY);return this.raw;},setItem(key,value){assert.equal(key,STORAGE_KEY);this.raw=value;this.writes++;}});

test('device overview counts only actual records and supplied profile details',()=>{
  assert.deepEqual(recordCounts(emptyState()),{animals:0,treatments:0,checks:0,deliveries:0,profile:0,total:0});
  const state=farm();state.profile.county='Kiambu';
  assert.deepEqual(recordCounts(state),{animals:1,treatments:0,checks:0,deliveries:0,profile:1,total:1});
});
test('backup preparation validates and summarizes without touching current storage',()=>{
  const current=farm(),raw=JSON.stringify(current),storage=device(raw),incoming=emptyState();incoming.profile.farmName='Imported farm';
  const preview=prepareRestore(storage,JSON.stringify(incoming),raw);
  assert.equal(preview.expectedRaw,raw);assert.equal(preview.counts.profile,1);assert.equal(preview.counts.total,0);
  assert.equal(storage.raw,raw);assert.equal(storage.writes,0);
});
test('malformed and oversized backup previews cannot overwrite records',()=>{
  const storage=device(JSON.stringify(farm())),before=storage.raw;
  for(const raw of ['{bad',' '.repeat(MAX_BACKUP_BYTES+1),JSON.stringify({...emptyState(),animals:[{...animal,id:'a'},{...animal,id:'a'}]})])assert.throws(()=>prepareRestore(storage,raw,before));
  assert.equal(storage.raw,before);assert.equal(storage.writes,0);
});
test('a stale tab cannot delete records or replace them with a staged backup',()=>{
  const before=JSON.stringify(farm()),storage=device(before),preview=prepareRestore(storage,JSON.stringify(emptyState()),before);
  const latest=farm();latest.animals.push({...animal,id:'b',name:'New record'});storage.raw=JSON.stringify(latest);
  const latestRaw=storage.raw;
  assert.throws(()=>saveState(storage,emptyState(),before),{name:'StorageConflictError'});
  assert.throws(()=>commitState(storage,farm(),next=>Object.assign(next,preview.state),preview.expectedRaw),{name:'StorageConflictError'});
  assert.equal(storage.raw,latestRaw);assert.equal(storage.writes,0);
});
test('a backup read started from an old snapshot is rejected before preview',()=>{
  const old=JSON.stringify(emptyState()),storage=device(JSON.stringify(farm()));
  assert.throws(()=>prepareRestore(storage,JSON.stringify(farm()),old),{name:'StorageConflictError'});
  assert.equal(storage.writes,0);
});
test('matching snapshot restores preserve validated records and profile without merging',()=>{
  const current=farm(),raw=JSON.stringify(current),storage=device(raw),incoming=emptyState();incoming.profile.county='Nyeri';
  const preview=prepareRestore(storage,JSON.stringify(incoming),raw);
  const saved=commitState(storage,current,next=>Object.assign(next,preview.state),preview.expectedRaw);
  assert.deepEqual(saved,incoming);assert.deepEqual(readState(storage),incoming);assert.equal(current.animals.length,1);
});
test('damaged-record recovery can reset only the exact damaged snapshot that was reviewed',()=>{
  const storage=device('{damaged');
  assert.deepEqual(saveState(storage,emptyState(),'{damaged'),emptyState());
  storage.raw=JSON.stringify(farm());
  assert.throws(()=>saveState(storage,emptyState(),'{damaged'),{name:'StorageConflictError'});
  assert.equal(storage.writes,1);
});
test('failed guarded writes preserve the current record and staged source',()=>{
  const current=farm(),raw=JSON.stringify(current),storage=device(raw);storage.setItem=()=>{throw Error('Quota exceeded');};
  assert.throws(()=>saveState(storage,emptyState(),raw));assert.equal(storage.raw,raw);assert.deepEqual(current,farm());
});
test('a null snapshot protects an initially empty browser from a newer register',()=>{
  const storage=device();assert.deepEqual(saveState(storage,farm(),null),farm());
  assert.throws(()=>saveState(storage,emptyState(),null),{name:'StorageConflictError'});assert.equal(storage.writes,1);
});
