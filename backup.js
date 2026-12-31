import {assertSnapshot,parseBackup,hasProfile} from './domain.js?v=13';

export function recordCounts(state) {
  const counts=Object.fromEntries(['animals','treatments','checks','deliveries'].map(key=>[key,state[key].length]));
  return {...counts,profile:hasProfile(state.profile)?1:0,total:Object.values(counts).reduce((sum,count)=>sum+count,0)};
}

// Preparing a restore never writes to storage. Keep the source snapshot with it.
export function prepareRestore(storage,raw,expectedRaw) {
  const state=parseBackup(raw);
  assertSnapshot(storage,expectedRaw);
  return {state,expectedRaw,counts:recordCounts(state)};
}


