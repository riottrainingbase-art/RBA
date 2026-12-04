import {test} from "node:test";import assert from "node:assert/strict";import {readFileSync} from "node:fs";
const root=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("official payment directory and restored canonical registration page preserve all language entries",()=>{
 const p=root("components/localized-payments.tsx"),d=root("components/programme-payment-directory.tsx"),c=root("components/public-programme-catalogue.ts");
 assert.match(p,/href="\/ja\/registration"/);assert.ok(root("app/ja/registration/page.tsx"));assert.match(p,/<ProgrammePaymentDirectory locale=\{locale\}/);
 assert.match(c,/for\(const item of jp\)if\(!source.some/);
 for(const id of ["okinawa-unify-dec21","fukuoka-dec27-2026","jan16-17-clinic-hold","korea-iyibs-2027"])assert.ok(c.includes('localized("'+id+'"'));
 assert.match(c,/isSagaWinterEarlybirdOpen\(now.getTime\(\)\)/);assert.match(c,/aichiFee\("half",now.getTime\(\)\)/);
 assert.doesNotMatch(d,/buy\.stripe\.com|book\.stripe\.com|square\.link/);
 assert.match(d,/language==="ja"&&locale!=="ja"/);
});
test("same quick contact links are available in each of the four languages",()=>{
 const q=root("components/quick-actions.tsx");
 for(const label of ["お問い合わせフォーム","Enquiry form","聯絡表單","문의 양식"])assert.ok(q.includes(label));
 for(const p of ["components/site-frame.tsx","components/definitive-static-page.tsx","app/ja/links/page.tsx","app/ja/instagram/page.tsx"])assert.match(root(p),/<QuickActions locale=/);
});
test("RIZEHOPE overview does not promise instant deposits",()=>{
 const j=root("components/japanese-calendar-data.ts"),m=root("components/united-miyagi.tsx");
 assert.doesNotMatch(j,/申込と前金決済を一画面/);assert.doesNotMatch(m,/前金は申込時にお支払いいただけます/);
 assert.match(m,/個別の前金決済案内/);
});

test("expired events cannot crash translated catalogue and Nago details exist in all four languages",()=>{const c=root("components/public-programme-catalogue.ts");assert.doesNotMatch(c,/jp\.find[^\n]*!\.price/);for(const prefix of ["","ja/","zh-tw/","ko/"])assert.ok(root("app/"+prefix+"events/okinawa-unify-clinic-2026-12-21/page.tsx"));const detail=root("components/localized-nago-clinic.tsx");assert.match(detail,/isNagoRegistrationOpen/);assert.match(root("lib/nago-clinic-2026.ts"),/2026-12-21T18:00:00\+09:00/);assert.match(detail,/jp\+"#entry"/);assert.doesNotMatch(detail,/buy\.stripe\.com|book\.stripe\.com/);});
