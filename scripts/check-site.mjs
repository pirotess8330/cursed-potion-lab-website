import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const base = process.env.BASE_PATH || "/";
const origin = process.env.SITE_URL || "https://potionlab.velvetandpixel.com";
const released=JSON.parse(fs.readFileSync('src/data/product-release.json')).release.status==='released';
const production = process.env.SITE_MODE === "production";
const walk = (p) =>
  fs
    .readdirSync(p, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(p, e.name)) : [path.join(p, e.name)],
    );
const files = walk("dist");
for(const file of files) assert(!/review-creature|bestiary-owner-review/.test(file), "Owner-only character reference in website output");
for(const file of files){
 assert(!/notes-latin/.test(file),'Rejected handwritten font asset in output');
 if(file.endsWith('.css'))assert(!/HandNotes|Caveat|notes-latin/i.test(fs.readFileSync(file,'utf8')),'Rejected font in compiled stylesheet');
}
const pages = files.filter((f) => f.endsWith(".html"));
const titles = new Set(),
  descriptions = new Set();
let checked = 0;
for (const file of pages) {
  const s = fs.readFileSync(file, "utf8");
  assert.equal((s.match(/<h1[ >]/g) || []).length, 1, file);
  for (const [regex, set] of [
    [/<title>(.*?)<\/title>/, titles],
    [/name="description" content="([^"]+)"/, descriptions],
  ]) {
    const text = s.match(regex)?.[1];
    assert(text && !set.has(text), file + " unique metadata");
    set.add(text);
  }
  const route = file.slice(5).replace(/index\.html$/, "");
  assert(
    s.includes('rel="canonical" href="' + origin + base + route + '"'),
    file + " canonical",
  );
  assert(
    !/drive\.google\.com|docs\.google\.com|AIza|-----BEGIN .*PRIVATE KEY/.test(
      s,
    ),
    file + " private references",
  );
  if (!production) assert(s.includes("noindex, nofollow"));
  if(production) assert(!s.includes("data-lettering-choice"),file+" private typography review controls");
  if (production)
    assert(!s.includes("review-media/"), file + " private review media");
  if(!released)assert(
    !s.includes('href="https://play.google.com/store'),
    file + " premature download",
  );
  assert(!s.includes("<iframe"), file + " premature YouTube player");
  for (const m of s.matchAll(/(?:href|src|poster)="([^"#]+)(?:#[^"]*)?"/g)) {
    const ref = m[1].replaceAll("&amp;", "&");
    if (!ref.startsWith("/")) continue;
    assert(ref.startsWith(base), file + " escapes base");
    let target = path.join(
      "dist",
      decodeURIComponent(ref.slice(base.length).split("?")[0]),
    );
    if (ref.endsWith("/")) target = path.join(target, "index.html");
    assert(fs.existsSync(target), file + " missing " + ref);
    checked++;
  }
}
const policyCount=["parents-and-guardians","terms"].filter(p=>fs.existsSync("dist/"+p+"/index.html")).length;
assert.equal(pages.length,17+policyCount);
assert(!fs.readFileSync("dist/sitemap.xml", "utf8").includes("media-status/"));
assert.equal(
  (fs.readFileSync("dist/sitemap.xml", "utf8").match(/<loc>/g) || []).length,
  16 + policyCount,
);
if (production) assert(!fs.existsSync("dist/review-media"));
console.log(
  `PASS: ${pages.length} HTML pages; ${checked} local references; unique SEO, canonical/base paths, release and private-media guards.`,
);

for(const file of pages)assert(!/questionable judgment|questionable amount/i.test(fs.readFileSync(file,'utf8')),'Family copy regression');
const learning=fs.readFileSync('dist/learning-through-magic/index.html','utf8');
assert(learning.includes('sRGB')&&learning.toLowerCase().includes('website-only')&&learning.includes('The Magic of Color'),'Learning page contract');

// Unverified shop identities and unapproved roadmap content never enter a build.
const showcases = await import('../src/data/showcases.ts');
assert.equal(showcases.visibleShopFamiliars([{id:'fixture',name:'Private fixture',asset:'absent',description:'',ownerApproved:false,shopVisibleVerified:true}]).length,0);
assert.equal(showcases.visibleShopFamiliars([{id:'fixture',name:'Unverified fixture',asset:'absent',description:'',ownerApproved:true,shopVisibleVerified:false}]).length,0);
assert.equal(showcases.visibleUpcomingContent([{id:'fixture',title:'Not approved',description:'',asset:'absent',category:'Collection',status:'In development',ownerApproved:false}]).length,0);
if (!showcases.shopFamiliars.length) assert(!fs.readFileSync('dist/companions/index.html','utf8').includes('id="familiar-emporium"'));
if (!showcases.upcomingContent.length) assert(!fs.readFileSync('dist/index.html','utf8').includes('id="whats-brewing"'));
for (const item of [...showcases.curiosities,...showcases.collectorGlass]) {
  const record=JSON.parse(fs.readFileSync('src/data/media-manifest.json')).find(a=>a.id===item.asset);
  assert(record?.type==='image' && fs.existsSync('public/'+record.path),'Selected artwork must be available');
  assert(['Optional decoration','Earned collectible','Optional collector flask'].includes(item.classification));
}
console.log('PASS: collection classifications, individual-art references, unverified-familiar and unapproved-roadmap exclusion gates.');
for (const page of ['dist/index.html','dist/companions/index.html']) assert.equal((fs.readFileSync(page,'utf8').match(/data-creature /g)||[]).length,7,'Keep all seven anonymous discovery companions');
const approvedShopNames=new Set(['Hush','Pip','Nova','Orbit','Valentine','Thimble','Nimbus','Rumble','Bonbon','Truffle']);
assert.equal(showcases.shopFamiliars.length,10);
for(const familiar of showcases.shopFamiliars){
 assert(approvedShopNames.has(familiar.name)&&familiar.ownerApproved&&familiar.shopVisibleVerified,'Only individually authorized shop identities');
 assert(familiar.acquisition==='Core discovery companion'||familiar.acquisition==='Optional chapter discovery reward');
 for(const id of [familiar.asset,familiar.greetingAsset,familiar.celebrationAsset]) assert(JSON.parse(fs.readFileSync('src/data/media-manifest.json')).some(m=>m.id===id&&m.approval==='public-approved'),'Each pose individually registered');
}
assert.equal(showcases.shopFamiliars.filter(x=>x.acquisition==='Core discovery companion').length,2);
for(const item of showcases.collectorGlass)assert(item.filledAsset,'Empty and filled collector renders required');
assert.equal(showcases.materialTakes.length,4);
for(const file of files)assert(!/upcoming-.*owner-review|showcase151.*source|catalog\.json/.test(file),'Unapproved upcoming or full source delivery in public output');
console.log('PASS: explicit10-identity allowlist,core/chapter acquisition,30pose references,3filledglass and4actualmaterial takes;upcoming/source masters excluded.');
