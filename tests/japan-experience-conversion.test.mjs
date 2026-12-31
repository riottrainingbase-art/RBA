import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("canonical group and business enquiries remain distinct",()=>{
 const c=read("components/japan-experience-landing.tsx");
 assert.match(c,/const visitForm="https:\/\/form\.jotform\.com\/263084520901047"/);
 assert.match(c,/const businessForm="https:\/\/form\.jotform\.com\/263084202642046"/);
 assert.match(c,/mode==="visit"\?visitForm:businessForm/);
 assert.doesNotMatch(c,/(?:buy|book)\.stripe\.com/);
});
test("visit has events, illustrative schedules, separate costs and FAQ",()=>{
 const c=read("components/japan-experience-landing.tsx");
 for(const s of ["4 DAYS / 3 NIGHTS","6 DAYS / 5 NIGHTS","8 DAYS / 7 NIGHTS","familyMail","/schedule","team-enquiry","registered travel-provider","familyLink","faq"])assert.ok(c.includes(s),s);
 assert.match(c,/mode==="visit"&&<section/);
});
test("existing home and international hub point to a canonical entry",()=>{
 const home=read("components/localized-home.tsx"),hub=read("components/international-platform.tsx");
 assert.match(home,/\["VISIT JAPAN"/);
 assert.match(home,/localePath\(locale,page as LanguagePage\)/);
 assert.match(hub,/https:\/\/form\.jotform\.com\/263084520901047/);
 assert.doesNotMatch(hub,/id="japan-visit-start"/);
 assert.match(hub,/partner-with-us/);
});
test("mobile and keyboard guards",()=>{
 const c=read("components/japan-experience.module.css");
 for(const s of [".eventGrid{grid-template-columns:1fr}",":focus-visible","prefers-reduced-motion","min-height:48px"])assert.ok(c.includes(s),s);
});

test("all four locales retain reciprocal canonical visit and business entry routes",()=>{
 for(const mode of ["japan-experience","partner-with-us"]){
  for(const prefix of ["","/ja","/zh-tw","/ko"]){
   const p=read("app"+prefix+"/international/"+mode+"/page.tsx");
   for(const lang of ["en","ja","zh-Hant-TW","ko","x-default"])assert.ok(p.includes('"'+lang+'"'),lang);
   assert.ok(p.includes("https://riotbasketballacademy.com"+prefix+"/international/"+mode));
  }
 }
 assert.match(read("components/japan-experience-landing.tsx"),/languagePage=\{mode==="visit"\?/);
 assert.match(read("app/sitemap.ts"),/const japanExperiencePages=locales/);
});

test("academy partnership uses five reciprocal official routes and consultation only",()=>{
 const c=read("components/academy-partnership.tsx");
 for(const [locale,prefix] of [["en",""],["ja","/ja"],["zh-tw","/zh-tw"],["zh-cn","/zh-cn"],["ko","/ko"]]){
  const p=read("app"+prefix+"/international/academy-partnership/page.tsx");
  assert.ok(p.includes('academyMetadata("'+locale+'")'));
  assert.ok(p.includes('locale="'+locale+'"'));
 }
 for(const age of ["U10","U12","U15"])assert.equal(c.split('["'+age+'"').length-1,5);
 for(const token of ['en:origin+academyPartnershipPath("en")','ja:origin+academyPartnershipPath("ja")','"zh-Hant-TW":origin+academyPartnershipPath("zh-tw")','"zh-Hans-CN":origin+academyPartnershipPath("zh-cn")','ko:origin+academyPartnershipPath("ko")','"x-default":origin+academyPartnershipPath("en")'])assert.ok(c.includes(token),token);
 assert.ok(c.includes("mailto:riot.training.base@gmail.com"));
 for(const blocked of ["buy.stripe.com","book.stripe.com","checkout.stripe.com","payment_intent","<form"])assert.ok(!c.includes(blocked),blocked);
 assert.ok(read("components/international-platform.tsx").includes("<AcademyPartnershipLink locale={locale}/>"));
 assert.ok(read("components/japan-experience-landing.tsx").includes('mode==="business"&&<AcademyPartnershipLink'));
 assert.ok(read("app/sitemap.ts").includes("international/academy-partnership"));
 assert.ok(read("audit/browser-release/check.mjs").includes("international/academy-partnership"));
});
