import {test} from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";
const root=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("official payment directory and restored canonical registration page preserve all language entries",()=>{
 const p=root("components/localized-payments.tsx"),d=root("components/programme-payment-directory.tsx"),c=root("components/public-programme-catalogue.ts");
 assert.match(p,/href="\/ja\/registration"/);assert.ok(root("app/ja/registration/page.tsx"));assert.match(p,/<ProgrammePaymentDirectory locale=\{locale\}/);
 // International catalogue uses a deliberate whitelist; domestic programmes remain on the Japanese calendar.
 assert.match(c,/const internationalBaseIds=new Set\(\["okinawa-december-camp","torsten"\]\)/);
 assert.match(c,/jp\.filter\(item=>internationalBaseIds\.has\(item\.id\)\)/);
 assert.doesNotMatch(c,/for\(const item of jp\)if\(!source.some/);
 assert.deepEqual([...c.matchAll(/localized\("([^"]+)"/g)].map(m=>m[1]).sort(),["taipei-dec2026","chiba-camp-2027","rizehope-2027","kobe-guam-u14-2027","fukuoka-global-youth-cup-2027"].sort());
 for(const id of ["okinawa-unify-dec21","fukuoka-dec27-2026","jan16-17-clinic-hold"]){assert.ok(!c.includes('localized("'+id+'"'));assert.ok(root("components/japanese-calendar-data.ts").includes('event("'+id+'"'));}
 assert.ok(!c.includes('localized("korea-iyibs-2027"'));assert.ok(!root("components/japanese-calendar-data.ts").includes('event("korea-iyibs-2027"'));assert.match(root("lib/english-entry-policy.ts"),/"korea-iyibs-2027":\{state:"closed"/);
 const jaCalendar=root("components/japanese-calendar-data.ts");assert.match(jaCalendar,/isSagaWinterEarlybirdOpen\(now.getTime\(\)\)/);assert.match(jaCalendar,/aichiFee\("half",now.getTime\(\)\)/);
 assert.doesNotMatch(d,/buy\.stripe\.com|book\.stripe\.com|square\.link/);
 assert.match(d,/language==="ja"&&locale!=="ja"/);
});
test("same quick contact links are available in each of the four languages",()=>{
 const q=root("components/quick-actions.tsx");
 for(const label of ["お問い合わせフォーム","Enquiry form","聯絡表單","문의 양식"])assert.ok(q.includes(label));
 for(const p of ["components/site-frame.tsx","components/definitive-static-page.tsx","app/ja/links/page.tsx","app/ja/instagram/page.tsx"])assert.match(root(p),/<QuickActions locale=/);
});
test("RIZEHOPE conditional deposit remains provisional and official approval follows review",()=>{
 const j=root("components/japanese-calendar-data.ts"),m=root("components/united-miyagi.tsx");
 assert.match(j,/正式参加は審査後/);assert.match(m,/正式承認後に残金/);
 const p=root("app/ja/international/rizehope-japan-2027/page.tsx");
 assert.match(p,/前金は仮受付/);assert.match(p,/前金だけでは出場確定しません/);
 assert.match(p,/参加確定前の辞退は前金全額返金/);
 assert.match(p,/重複決済は不要/);
});

test("expired events cannot crash translated catalogue and Nago details exist in all four languages",()=>{const c=root("components/public-programme-catalogue.ts");assert.doesNotMatch(c,/jp\.find[^\n]*!\.price/);for(const prefix of ["","ja/","zh-tw/","ko/"])assert.ok(root("app/"+prefix+"events/okinawa-unify-clinic-2026-12-21/page.tsx"));const detail=root("components/localized-nago-clinic.tsx");assert.match(detail,/isNagoRegistrationOpen/);assert.match(root("lib/nago-clinic-2026.ts"),/2026-12-21T18:00:00\+09:00/);assert.match(detail,/jp\+"#entry"/);assert.doesNotMatch(detail,/buy\.stripe\.com|book\.stripe\.com/);});
