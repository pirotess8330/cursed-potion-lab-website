import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=route=>fs.readFileSync(`dist/${route}/index.html`,'utf8');
const routes=['privacy','support','account-help','account-deletion'];
const released=JSON.parse(fs.readFileSync('src/data/product-release.json')).release.status==='released';
for(const route of routes){
 const html=read(route);
 assert(html.includes('potionlab@outreach.velvetandpixel.com'),route+' canonical app contact');
 assert(!html.includes('velvetandpixel@gmail.com'),route+' superseded app contact');
 assert(/privately invited adult/.test(html),route+' adult-only reviewer scope');
 assert(html.includes('Children are not eligible'),route+' child eligibility');
 assert(/passwords/.test(html)&&/sign-in tokens/.test(html)&&/payment-card details/.test(html),route+' safe support instructions');
 assert(!/<form\b|type="password"|firebaseapp\.com\//.test(html),route+' no login/form requirement');
 for(const target of routes)assert(html.includes(`href="/${target}/"`),route+' shared footer route '+target);
 if(!released)assert(!/href="https:\/\/play.google.com\/store/.test(html),route+' no released CTA');
 const linked=[...html.matchAll(/href="mailto:([^"?]+)/g)].map(m=>m[1]);
 assert(linked.every(a=>a==='potionlab@outreach.velvetandpixel.com'),route+' contact links');
 const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
 assert.equal(schema.name,'Enchanted Potion Lab');assert(schema.alternateName.includes('Enchanted Potion Lab: Alchemy'));
}
const privacy=read('privacy'),help=read('account-help'),deletion=read('account-deletion');
for(const html of [privacy,help]){
 assert(html.includes('not saved or transmitted')&&html.includes('self-declar'), 'local self-declaration');
 if(!released)assert(html.includes('not yet been included in a newly delivered APK or Android App Bundle'),'source/delivered distinction');
}
assert(privacy.includes('Google Play Billing processes service diagnostics'),'Billing diagnostic disclosure');
assert(deletion.includes('Firebase Authentication account')&&deletion.includes('Firestore complimentary-access grant'),'both records removed');
assert(deletion.includes('not necessarily revoked instantly'),'cached access limit');
assert(deletion.includes('does not erase device-local gameplay files or Google Play purchase records'),'separate data scope');
assert(deletion.includes('point-in-time recovery are not configured'),'settled backup state');
assert(!/within (?:30|thirty) days|guaranteed.{0,15}(?:24|48|30)/i.test(privacy+help+deletion),'no invented deadline');
console.log('PASS: four policy/support routes, canonical contacts/title, adult-only/source-delivery boundary, diagnostics/deletion/backup limits, no credentials/forms/store activation.');
