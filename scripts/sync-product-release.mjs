import fs from 'node:fs';
const source=process.env.VP_PRODUCT_CONFIG_SOURCE;
const publicUrl='https://velvetandpixel.com/product-config/cursed-potion-lab.json';
let record;
if(source && !source.startsWith('https://'))record=JSON.parse(fs.readFileSync(source));
else if(source || process.env.CI){const r=await fetch(source||publicUrl);if(!r.ok)throw Error('Canonical Potion Lab configuration unavailable: '+r.status);record=await r.json();}
else record=JSON.parse(fs.readFileSync('src/data/product-release.json'));
if(record.product!=='cursed-potion-lab'||record.googlePlayUrl!=='https://play.google.com/store/apps/details?id=com.velvetandpixel.cursedpotionlab')throw Error('Wrong canonical product identity');
if(record.release.status==='released'&&!record.release.verifiedAt)throw Error('Public release verification required');
fs.writeFileSync('src/data/product-release.json',JSON.stringify(record,null,2)+'\n');
console.log('Using canonical VP product release projection:',record.release.status);
