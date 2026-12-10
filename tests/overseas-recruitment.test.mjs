import test from "node:test";
import assert from "node:assert/strict";
import {archiveClosedIyibsPost,isIyibsArchiveHref,iyibsArchiveSlug} from "../lib/overseas-archive.ts";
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

test("regional intake options, closed archive and SQL allowlist are aligned",()=>{
 const component=read("components/overseas-recruitment.tsx");
 const sql=read("docs/overseas-intake-schema-review.sql");
 const open=Object.keys(overseasProgrammeState).filter(isOverseasEnquiryOpen);
 assert.equal(open.length,15);
 for(const id of open){assert.ok(component.includes(id),id);assert.ok(sql.includes("'"+id+"'"),id);assert.ok(prepareOverseasEnquiry({...valid,programme:id}),id);}
 for(const id of ["korea-iyibs-2027","malaysia-winter-2026"]){assert.equal(prepareOverseasEnquiry({...valid,programme:id}),null);assert.ok(!sql.includes("'"+id+"'"),id);}
 for(const route of ["/ja/events/taipei-development-clinic-2026","/ja/events/okinawa-international-camp-2026","/ja/events/kobe-boys-u14-exchange-2027","/ja/international/rizehope-japan-2027","/ja/events/chiba-development-camp-2027"]){assert.ok(component.includes(route));assert.ok(read("app"+route+"/page.tsx"));}
});

test("programme links preselect only a valid option and never bypass consent",()=>{
 const c=read("components/overseas-recruitment.tsx"),f=read("components/overseas-enquiry-form.tsx");
 assert.ok(c.includes('"?programme="+encodeURIComponent(p.id)+"#overseas-enquiry"'));
 assert.ok(f.includes("options.some(o=>o.id===initialProgramme)"));
 assert.ok(f.includes("<fieldset disabled={locked}"));
 assert.ok(f.includes('setDraft(null);setError(false);setNativeStatus("sending")'));
});

test("priority outbound candidates are distinct from regional generic enquiries",()=>{
 const c=read("components/overseas-recruitment.tsx");
 for(const id of ["china-haikou-2027","usa-development-2027"]){
  assert.equal(c.split('id:"'+id+'"').length-1,1,id);
  assert.ok(isOverseasEnquiryOpen(id));
 }
 assert.ok(c.includes("2027年5月13〜16日（大会日程）"));
 assert.ok(c.includes("2027年8月2〜8日（候補）"));
 assert.ok(c.includes("総費用、宿泊、取消条件は確認中"));
 assert.ok(c.includes("安全管理、総額は未確定"));
});

test("closed IYIBS public article and summaries cannot advertise stale fees or registrations",()=>{
 const original={slug:iyibsArchiveSlug,locale:"ja",title:"無料参加意向受付中",standfirst:"238,000円",sections:[{heading:"申込",paragraphs:["248,000円 https://form.jotform.com/263207310187047"]}],source_references:[{url:"https://form.jotform.com/263207310187047"}],hero_image_url:"/old-recruitment-poster.png",cta_title:"申し込む"};
 for(const locale of ["ja","en","zh-tw","ko"]){
  const archived=archiveClosedIyibsPost({...original,locale});
  assert.notEqual(archived.title,original.title);
  assert.equal(archived.hero_image_url,null);
  assert.deepEqual(archived.source_references,[]);
  assert.doesNotMatch(JSON.stringify(archived),/238,000|248,000|263207310187047|無料参加意向受付中|old-recruitment-poster/);
 }
 assert.equal(original.title,"無料参加意向受付中");
 const other={...original,slug:"other-article"};
 assert.equal(archiveClosedIyibsPost(other),other);
 for(const prefix of ["","/ja","/ko","/zh-tw"])assert.ok(isIyibsArchiveHref(prefix+"/journal/"+iyibsArchiveSlug));
 assert.equal(isIyibsArchiveHref("/ja/journal/other"),false);
 assert.match(read("lib/public-content.ts"),/archiveClosedIyibsPost\(post\)/);
 assert.match(read("lib/public-content.ts"),/isIyibsArchiveHref\(update.href\)/);
});

test("UNITED value proposition is shared, localized and does not alter intake or payment",()=>{
 const s=read("components/united-strengths.tsx");
 for(const headline of ["才能に、国境はいらない。","Talent Has No Borders.","天賦，不受國界限制。","재능에는 국경이 없습니다."])assert.ok(s.includes(headline),headline);
 for(const n of ["01","02","03","04","05"])assert.equal(s.split('["'+n+'"').length-1,4,n);
 assert.ok(s.includes("MY HOME COURT"));
 assert.ok(s.includes("無料相談は予約・参加確定・決済ではありません"));
 assert.doesNotMatch(s,/stripe\.com|\/api\/checkout|jotform\.com/);
 assert.ok(read("components/platform-business-pages.tsx").includes('{kind==="united"?<UnitedStrengths locale={locale}/>:null}'));
 assert.ok(read("components/overseas-recruitment.tsx").includes('<UnitedStrengths locale={locale} showLink={false}/>'));
});
