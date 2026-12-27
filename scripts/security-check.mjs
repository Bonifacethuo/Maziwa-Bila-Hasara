import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// Best-effort exposure guard. Reports locations/types, never matched secret values.
const ignoredDirectories=new Set(['.git','node_modules','dist','coverage','_site','.venv','venv','__pycache__']);
const binaryExtensions=new Set(['.png','.webp','.jpg','.jpeg','.gif','.ico','.woff','.woff2','.pdf']);
const patterns=[
  ['Private key', /-----BEGIN (?:RSA |EC |OPENSSH |DSA |ENCRYPTED )?PRIVATE KEY-----/g],
  ['GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{60,255})\b/g],
  ['Cloud access key ID', /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/g],
  ['Google API key', /\bAIza[0-9A-Za-z_-]{35}\b/g],
  ['API secret token', /\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{32,}\b/g],
  ['Inline credential', /\b(?:api[_-]?key|access[_-]?token|client[_-]?secret|password)\s*[:=]\s*["'][A-Za-z0-9_+./=-]{16,}["']/gi],
  ['Database URL with credentials', /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?):\/\/[^:\s/@]+:[^@\s/]+@/gi]
];

export function sensitiveFilename(filename) {
  const name=path.basename(filename).toLowerCase();
  if((name==='.env'||name.startsWith('.env.'))&&!['.env.example','.env.sample'].includes(name))return 'Environment file';
  if(/\.(?:pem|key|p8|p12|pfx|jks|keystore)$/.test(name))return 'Credential/key file';
  if(/^maziwa-backup-.*\.json$/.test(name)||/^maziwa-(?:profile|animals|treatments|checks|deliveries)-\d{4}-\d{2}-\d{2}\.csv$/.test(name))return 'Private farm export';
  return null;
}

export function inspectText(filename,content) {
  const findings=[];
  for(const [type,pattern] of patterns){
    pattern.lastIndex=0;
    const match=pattern.exec(content);
    if(match)findings.push({path:filename,line:content.slice(0,match.index).split('\n').length,type});
  }
  return findings;
}

export function scanRepository(root) {
  const findings=[];let files=0;
  function visit(directory) {
    for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
      const absolute=path.join(directory,entry.name),relative=path.relative(root,absolute).split(path.sep).join('/');
      if(entry.isSymbolicLink()){findings.push({path:relative,line:1,type:'Symbolic link requires manual review'});continue;}
      if(entry.isDirectory()){if(!ignoredDirectories.has(entry.name))visit(absolute);continue;}
      if(!entry.isFile())continue;
      files++;
      const prohibited=sensitiveFilename(relative);
      if(prohibited){findings.push({path:relative,line:1,type:prohibited});continue;}
      if(binaryExtensions.has(path.extname(entry.name).toLowerCase()))continue;
      if(fs.statSync(absolute).size>2_000_000){findings.push({path:relative,line:1,type:'Oversized text requires manual review'});continue;}
      const bytes=fs.readFileSync(absolute);
      if(bytes.includes(0)){findings.push({path:relative,line:1,type:'Unexpected binary file requires manual review'});continue;}
      findings.push(...inspectText(relative,bytes.toString('utf8')));
    }
  }
  visit(path.resolve(root));
  return {files,findings};
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try {
    const {files,findings}=scanRepository(process.argv[2]||process.cwd());
    for(const finding of findings)console.error(`${finding.path}:${finding.line}: ${finding.type}`);
    if(findings.length){console.error(`Exposure check failed: ${findings.length} finding(s). Values are redacted. Do not commit real credentials or farm exports.`);process.exitCode=1;}
    else console.log(`Exposure check passed for ${files} files. No configured credential/export pattern found. This is not a complete security audit.`);
  } catch {console.error('Exposure check could not inspect all files; nothing was printed from file contents.');process.exitCode=1;}
}
