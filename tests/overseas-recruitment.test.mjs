import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isOverseasEnquiryOpen, prepareOverseasEnquiry, overseasProgrammeState } from "../lib/overseas-enquiry.ts";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const valid={programme:"penang-camp-planning",role:"guardian",age:"U12",count:"2",month:"2027-07",notes:"Development",adultConfirmed:true,alreadyEnquired:false,locale:"ja"};
test("shared canonical overseas route in all four locales",()=>{
 for(const p of ["app/international/overseas/page.tsx","app/ja/international/overseas/page.tsx","app/zh-tw/international/overseas/page.tsx","app/ko/international/overseas/page.tsx"]){
  assert.match(read(p),/languagePage="international\/overseas"/);
  assert.match(read(p),/canonical:/);
 }
 assert.match(read("app/sitemap.ts"),/"\/international\/overseas"/);
 for(const p of ["components/international-platform.tsx","components/opportunity-explorer.tsx"])assert.equal((read(p).match(/<OverseasRecruitment locale=\{locale\} compact\/>/g)||[]).length,1);
});
test("IYIBS closure cannot generate an enquiry and does not leak into open opportunities",()=>{
 assert.equal(overseasProgrammeState["korea-iyibs-2027"],"closed");
 assert.equal(isOverseasEnquiryOpen("korea-iyibs-2027"),false);
 assert.equal(prepareOverseasEnquiry({...valid,programme:"korea-iyibs-2027"}),null);
 assert.match(read("components/japanese-calendar-data.ts"),/korea-iyibs-2027[^\n]*registrationClosed:true/);
 assert.match(read("components/opportunity-explorer.tsx"),/p.id!=="korea-iyibs-2027"/);
 assert.equal(isOverseasEnquiryOpen("korea-future-exchange"),true);
});
test("free enquiry generates only an email draft with expected content",()=>{
 const draft=prepareOverseasEnquiry(valid);
 assert.ok(draft);
 assert.equal(draft.subject,"RBA overseas enquiry | penang-camp-planning");
 assert.ok(draft.href.startsWith("mailto:riot.training.base@gmail.com?subject="));
 assert.ok(draft.body.includes("\nRole: guardian\n"));
 assert.ok(draft.body.includes("not a booking or registration"));
 assert.doesNotMatch(draft.href,/stripe\.com|https?:/);
});
test("reject invalid, duplicate, unconfirmed and closed enquiry requests",()=>{
 for(const patch of [{alreadyEnquired:true},{adultConfirmed:false},{programme:"unknown"},{programme:"__proto__"},{role:"minor"},{age:"unknown"},{count:"0"},{count:"101"},{count:"1.5"},{month:"2027-13"},{notes:"x".repeat(241)},{locale:"xx"}]){
  assert.equal(prepareOverseasEnquiry({...valid,...patch}),null,JSON.stringify(patch));
 }
});
test("four-language disclosure and no automatic submission or payment",()=>{
 const component=read("components/overseas-recruitment.tsx");
 assert.ok(component.includes("必要な資格を有する事業者"));
 assert.ok(component.includes("保護者同意後"));
 assert.ok(component.includes("予約・参加確定・契約・決済は発生しません"));
 assert.doesNotMatch(component,/https?:\/\/(?:buy|book)\.stripe\.com|\/api\/checkout/);
 const form=read("components/overseas-enquiry-form.tsx");
 assert.match(form,/既に登録・問い合わせ/);
 assert.match(form,/まだ送信されていません/);
 assert.doesNotMatch(form,/localStorage|sessionStorage/);
 assert.match(form,/if\(!nativeEnabled\|\|existing/);
 assert.match(form,/fetch\("\/api\/overseas\/interest"/);
});
