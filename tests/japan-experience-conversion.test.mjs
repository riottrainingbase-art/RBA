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
 for(const s of ["4 DAYS / 3 NIGHTS","6 DAYS / 5 NIGHTS","8 DAYS / 7 NIGHTS","USD 219 / player","/international/rizehope-japan-2027","team-enquiry","registered travel-provider","familyLink","faq"])assert.ok(c.includes(s),s);
 assert.match(c,/mode==="visit"&&<section/);
});
test("existing home and international hub point to a canonical entry",()=>{
 const home=read("components/localized-home.tsx"),hub=read("components/international-platform.tsx");
 assert.match(home,/\["VISIT JAPAN"/);
 assert.match(home,/\/zh-tw\/international\/japan-experience/);
 assert.match(hub,/https:\/\/form\.jotform\.com\/263084520901047/);
 assert.doesNotMatch(hub,/id="japan-visit-start"/);
 assert.match(hub,/partner-with-us/);
});
test("mobile and keyboard guards",()=>{
 const c=read("components/japan-experience.module.css");
 for(const s of [".eventGrid{grid-template-columns:1fr}",":focus-visible","prefers-reduced-motion","min-height:48px"])assert.ok(c.includes(s),s);
});
