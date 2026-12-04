import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const base = process.env.BASE_PATH || "/cursed-potion-lab-website/";
const origin = process.env.SITE_URL || "https://pirotess8330.github.io";
const production = true;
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
  assert(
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
assert.equal(pages.length, 17);
assert(!fs.readFileSync("dist/sitemap.xml", "utf8").includes("media-status/"));
assert.equal(
  (fs.readFileSync("dist/sitemap.xml", "utf8").match(/<loc>/g) || []).length,
  16,
);
if (production) assert(!fs.existsSync("dist/review-media"));
console.log(
  `PASS: ${pages.length} HTML pages; ${checked} local references; unique SEO, canonical/base paths, release and private-media guards.`,
);

for(const file of pages)assert(!/questionable judgment|questionable amount/i.test(fs.readFileSync(file,'utf8')),'Family copy regression');
const learning=fs.readFileSync('dist/learning-through-magic/index.html','utf8');
assert(learning.includes('sRGB')&&learning.toLowerCase().includes('website-only')&&learning.includes('The Magic of Color'),'Learning page contract');
