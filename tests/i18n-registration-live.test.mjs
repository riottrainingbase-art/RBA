import {test} from "node:test";import assert from "node:assert/strict";import {existsSync,readFileSync} from "node:fs";import {registrationEntries,visibleRegistrationEntries,paymentQuickEntries} from "../lib/rba-registration-directory.ts";import {registrationTranslations,malayRegistrationTranslations} from "../lib/registration-translations.ts";const root=p=>new URL("../"+p,import.meta.url);test("five languages share all canonical programme IDs and cutoffs",()=>{const ids=registrationEntries.map(x=>x.id).sort();assert.deepEqual(Object.keys(registrationTranslations).sort(),ids);assert.deepEqual(Object.keys(malayRegistrationTranslations).sort(),ids);for(const x of registrationEntries){assert.ok(x.href.startsWith("/ja/"));assert.equal(registrationTranslations[x.id].length,3);if(x.until){assert.ok(visibleRegistrationEntries(Date.parse(x.until)-1).some(y=>y.id===x.id));assert.ok(!visibleRegistrationEntries(Date.parse(x.until)).some(y=>y.id===x.id));}}for(const p of ["","ja/","zh-tw/","ko/","ms/"])assert.ok(existsSync(root("app/"+p+"registration/page.tsx")));const c=readFileSync(root("components/localized-registration.tsx"),"utf8");assert.match(c,/href=\{item.href\}/);assert.doesNotMatch(c,/buy\.stripe\.com|square\.link|book\.stripe\.com/);});
test("payment first shortcuts keep existing route authority, exclude expired and do not offer generic payment",()=>{
 const now=Date.parse("2026-12-15T12:00:00+09:00"),rows=paymentQuickEntries(now);
 assert.deepEqual(rows.map(r=>r.id),["kobe-newyear-20270105","nago","miyako-jan23","shinshun-sc-2027","shizugawa","saga","okinawa","aichi","chiba","rizehope","backbone"]);
 assert.deepEqual(rows.filter(r=>r.kind==="integrated").map(r=>r.id),["kobe-newyear-20270105","nago","miyako-jan23","shinshun-sc-2027","shizugawa"]);
 const kobe=rows.find(r=>r.id==="kobe-newyear-20270105");
 assert.equal(kobe.href,"/ja/events/kobe-20270105#entry");
 assert.equal(kobe.until,"2027-01-05T17:00:00+09:00");
 assert.ok(paymentQuickEntries(Date.parse(kobe.until)-1).some(r=>r.id===kobe.id));
 assert.ok(!paymentQuickEntries(Date.parse(kobe.until)).some(r=>r.id===kobe.id));
 assert.equal(rows.find(r=>r.id==="shizugawa").href,"/ja/events/shizugawa-united-2027/payment?programme=shizugawa");
 assert.deepEqual(rows.filter(r=>r.id==="chiba").map(r=>[r.kind,r.href]),[["plan","/ja/events/chiba-development-camp-2027#registration"]]);
 assert.equal(rows.find(r=>r.id==="rizehope").href,"/ja/international/rizehope-japan-2027#choose");
 assert.ok(rows.every(r=>r.href.startsWith("/ja/")));
 for(const r of rows)assert.ok(!paymentQuickEntries(Date.parse(r.until)).some(x=>x.id===r.id));
 const guide=readFileSync(root("components/payment-quick-start.tsx"),"utf8");
 assert.doesNotMatch(guide,/buy\.stripe\.com|book\.stripe\.com|square\.link|onSubmit=|<form\b/);
 for(const p of ["app/ja/registration/page.tsx","components/localized-registration.tsx"]){
 const s=readFileSync(root(p),"utf8");assert.ok(s.indexOf("<PaymentQuickStart")<s.indexOf("<RegistrationProcessGuide"));assert.match(s,/!quickIds\.has\(e\.id\)/);
 }
});