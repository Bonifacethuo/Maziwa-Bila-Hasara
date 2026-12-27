import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {scanRepository,inspectText,sensitiveFilename} from '../scripts/security-check.mjs';
import {escapeHtml,fieldMarkup} from '../accessibility.js';

const root=new URL('../',import.meta.url);
function temporary(run){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'maziwa-audit-'));try{return run(dir);}finally{fs.rmSync(dir,{recursive:true,force:true});}}

test('exposure scan reports credential types and locations without returning matched values',()=>{
  const token='ghp_'+'a'.repeat(36),findings=inspectText('app.js','first line\nconst token="'+token+'";');
  assert.equal(findings[0].line,2);assert.equal(findings[0].type,'GitHub token');assert.ok(!JSON.stringify(findings).includes(token));
});
test('common credential patterns are caught without decoding or testing credentials',()=>{
  const cases=[['-----BEGIN '+'OPENSSH PRIVATE KEY-----','Private key'],['AKIA'+'Z'.repeat(16),'Cloud access key ID'],['AIza'+'b'.repeat(35),'Google API key'],['sk-proj-'+'c'.repeat(40),'API secret token'],['client_secret = "'+'d'.repeat(20)+'"','Inline credential'],[['postgresql:','//user:password@host/db'].join(''),'Database URL with credentials']];
  for(const [text,type] of cases)assert.ok(inspectText('config.txt',text).some(finding=>finding.type===type));
});
test('private export/key/environment names are rejected while public templates remain possible',()=>{
  for(const name of ['.env','.env.production','cert.pem','signing.P12','store.keystore','maziwa-backup-2026-12-27.json','maziwa-animals-2026-12-27.csv'])assert.ok(sensitiveFilename(name));
  for(const name of ['.env.example','.env.sample','tests/backup.test.mjs','README.md'])assert.equal(sensitiveFilename(name),null);
});
test('owner-approved contact details and safe example values are not credentials',()=>{
  assert.deepEqual(inspectText('README.md','Contact: +254705719068 bonithuo@gmail.com\napi_key = "YOUR_KEY_HERE"'),[]);
});
test('repository scan ignores generated folders but inspects source and prohibited filenames',()=>temporary(dir=>{
  fs.mkdirSync(path.join(dir,'node_modules'));fs.writeFileSync(path.join(dir,'node_modules','fixture.js'),'ghp_'+'a'.repeat(36));
  fs.writeFileSync(path.join(dir,'app.js'),'export const ready=true;');fs.writeFileSync(path.join(dir,'.env'),'not printed');
  const result=scanRepository(dir);assert.equal(result.files,2);assert.equal(result.findings.length,1);assert.equal(result.findings[0].type,'Environment file');
}));
test('symbolic links are not followed into files outside the project',()=>temporary(dir=>{
  fs.symlinkSync(path.join(dir,'does-not-exist'),path.join(dir,'external'));
  assert.equal(scanRepository(dir).findings[0].type,'Symbolic link requires manual review');
}));
test('CLI fails on an exposure and does not echo its value',()=>temporary(dir=>{
  const token='ghp_'+'z'.repeat(36);fs.writeFileSync(path.join(dir,'oops.js'),'const value="'+token+'"');
  const result=spawnSync(process.execPath,[new URL('../scripts/security-check.mjs',import.meta.url).pathname,dir],{encoding:'utf8'});
  assert.equal(result.status,1);assert.ok(result.stderr.includes('GitHub token'));assert.ok(!result.stderr.includes(token));assert.ok(!result.stdout.includes(token));
}));
test('one shared HTML encoder protects record text and quoted attributes without losing Kiswahili text',()=>{
  const value='<img src=x onerror="alert(1)"> & Wanjiku’s \'ng’ombe\'';
  const encoded=escapeHtml(value);assert.ok(!/[<>"']/.test(encoded));assert.ok(encoded.includes('&lt;img'));assert.ok(encoded.includes('ng’ombe'));assert.ok(encoded.includes('&amp;'));
  assert.equal(escapeHtml(null),'');assert.equal(escapeHtml(undefined),'');assert.equal(escapeHtml(12),'12');
  const markup=fieldMarkup(value,'<input name="cow">');assert.ok(!markup.includes('<img'));assert.ok(markup.includes(encoded));
});
test('workflow actions are SHA pinned, read only and do not persist checkout credentials',()=>{
  const workflow=fs.readFileSync(new URL('.github/workflows/checks.yml',root),'utf8');
  const actions=[...workflow.matchAll(/uses:\s*([^\s#]+)/g)].map(match=>match[1]);assert.equal(actions.length,2);
  for(const action of actions)assert.match(action,/@[a-f0-9]{40}$/);
  assert.match(workflow,/contents: read/);assert.match(workflow,/persist-credentials: false/);assert.match(workflow,/timeout-minutes: 10/);assert.match(workflow,/node scripts\/security-check\.mjs/);
  assert.ok(!workflow.includes('pull_request_target'));assert.ok(!workflow.includes('secrets.'));
});
test('Pages excludes development/private file patterns while every cached runtime file remains publishable',()=>{
  const config=fs.readFileSync(new URL('_config.yml',root),'utf8');
  for(const name of ['tests','scripts','docs','README.md','SECURITY.md','maziwa-backup-*.json','.env'])assert.ok(config.includes('  - '+name+'\n')||config.includes('  - "'+name+'"\n'));
  for(const filename of ['index.html','app.js','install.js','domain.js','backup.js','accessibility.js','drafts.js','carousel.js','sw.js','privacy.html','styles.css','manifest.webmanifest','assets'])assert.ok(!config.includes('  - '+filename+'\n'));
  assert.ok(fs.readFileSync(new URL('.github/CODEOWNERS',root),'utf8').includes('* @Bonifacethuo'));
});
