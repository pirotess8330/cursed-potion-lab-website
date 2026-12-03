import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const skip=new Set(['.git','node_modules','dist','.astro']);
const walk=(p='.')=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>skip.has(e.name)?[]:e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);
const paths=walk().filter(p=>!['publication-inventory.json','launch-approval.json'].includes(p)).sort();
const files=paths.map(p=>({path:p,bytes:fs.statSync(p).size,sha256:crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex')}));
fs.writeFileSync('publication-inventory.json',JSON.stringify({mutableApprovalRecord:'launch-approval.json',selectedMedia:paths.filter(p=>p.startsWith('public/assets/media/')).map(p=>p.slice(7)),files},null,2)+'\n');
console.log('Inventory refreshed; review changes before recording owner approval.');
