import assert from "node:assert/strict";
import {test} from "node:test";
import {readFileSync,existsSync} from "node:fs";
import {registrationEntries, visibleRegistrationEntries, isRegistrationEntryVisible, paymentQuickEntries} from "../lib/rba-registration-directory.ts";
import {getShizugawaHostedCheckout,getMiyagiPayment} from "../lib/miyagi-united-payments.ts";
const read=p=>readFileSync(new URL(p,import.meta.url),"utf8");
test("directory contains unique canonical internal entry points, not payment URLs",()=>{
 assert.equal(new Set(registrationEntries.map(e=>e.id)).size,registrationEntries.length);
 for(const e of registrationEntries)assert.match(e.href,/^\/ja\//);
 assert.equal(registrationEntries.find(e=>e.id==="rizehope").mode,"review");
 assert.equal(registrationEntries.find(e=>e.id==="shizugawa").mode,"review");
 assert.ok(!visibleRegistrationEntries(Date.parse("2026-12-30T00:00:00+09:00")).some(e=>e.id==="saga"));
});
test("old individual checkout is blocked and the approved camp hosted link preserves price, cutoff and duplicate-payment protection",()=>{
 const api=read("../app/api/commerce/miyagi-united-checkout/route.ts");
 assert.match(api,/if\(programme==="rizehope"\)return fail/);
 const page=read("../app/ja/events/shizugawa-united-2027/payment/page.tsx");
 assert.match(page,/getShizugawaHostedCheckout\(\)/);assert.match(page,/再決済不要/);
 assert.doesNotMatch(page,/miyagi-united-checkout/);
 const early=getShizugawaHostedCheckout(new Date("2026-12-06T23:59:59+09:00"));
 const normal=getShizugawaHostedCheckout(new Date("2026-12-07T00:00:00+09:00"));
 assert.equal(early.open,true);assert.equal(early.amount,29800);assert.equal(normal.amount,33000);
 assert.equal(new URL(early.url).pathname,new URL(normal.url).pathname);
 assert.equal(new URL(early.url).searchParams.get("prefilled_promo_code"),"SHIZUGAWA3200");
 assert.equal(getShizugawaHostedCheckout(new Date("2027-02-06T00:00:00+09:00")).open,false);
 const rize=read("../app/ja/international/rizehope-japan-2027/page.tsx");assert.match(rize,/24,800/);assert.match(rize,/12,400/);assert.match(rize,/263243952545057/);assert.doesNotMatch(rize,/4gMfZj9mnfY01Mp9gr7EQ2w|RIZEUNITED1400/);assert.match(rize,/保護者の同意後に個別/);assert.match(rize,/前金だけでは出場確定しません/);
});
test("public entrances point at directory and Saga listing does not offer legacy payment",()=>{
 for(const path of ["../app/ja/links/page.tsx","../app/ja/schedule/page.tsx","../components/localized-payments.tsx"])assert.match(read(path),/\/ja\/registration/);
 const ids=read("../components/localized-payments.tsx").match(/const ids=\[(.*?)\] as const/)[1];
 assert.doesNotMatch(ids,/"saga-fukuoka"/);
 assert.doesNotMatch(read("../components/japanese-calendar-data.ts"),/申込後すぐStripe決済/);
});

test("all canonical entries resolve to source routes including the active BACKBONE page",()=>{
 assert.equal(registrationEntries.length,29);
 for(const entry of registrationEntries){const route=entry.href.split("#")[0];assert.ok(existsSync(new URL("../app"+route+"/page.tsx",import.meta.url)),entry.id);}
 const page=read("../app/ja/events/backbone-chiba-2027-round1/page.tsx");
 const canonical=read("../app/backbone/chiba/page.tsx"),entry=read("../app/backbone/chiba/chiba-street.tsx");
 assert.match(page,/redirect\("\/backbone\/chiba#entry"\)/);
 assert.match(canonical,/chibaPaymentsEnabled\(\)/);assert.match(canonical,/interestOpen=\{chibaInterestOpen\(\)\}/);
 assert.match(entry,/263337712679063/);assert.match(entry,/参加確約ではありません/);assert.doesNotMatch(entry,/buy\.stripe\.com/);
 assert.doesNotMatch(read("../app/backbone/chiba/page.tsx"),/docs\.google\.com\/forms/);
});
test("Saga return does not assume a payment or expose guardian details",()=>{
 const route=read("../app/api/clinics/saga-winter-20261228/checkout/route.ts");
 const page=read("../app/ja/saga/complete/page.tsx");
 assert.match(route,/session_id=\{CHECKOUT_SESSION_ID\}/);
 assert.match(page,/\.select\("status,payment_review_required,refunded_amount"\)\.eq\("stripe_session_id",session\)/);
 assert.match(page,/data\?\.status==="paid"/);
 assert.match(page,/再決済しないでください/);
 assert.doesNotMatch(page,/SiteFrame|GrowthClickTracking/);
});

test("BACKBONE directory and event page share the same JST visibility cutoff",()=>{
 assert.equal(isRegistrationEntryVisible("backbone",Date.parse("2027-02-21T08:59:59+09:00")),true);
 assert.equal(isRegistrationEntryVisible("backbone",Date.parse("2027-02-21T09:00:00+09:00")),false);
 assert.match(read("../app/ja/events/backbone-chiba-2027-round1/page.tsx"),/redirect\("\/backbone\/chiba#entry"\)/);
 assert.match(read("../app/backbone/chiba/page.tsx"),/interestOpen=\{chibaInterestOpen\(\)\}/);
 assert.match(read("../lib/backbone-chiba-2027.ts"),/2027-02-21T09:00:00\+09:00/);
 assert.equal(isRegistrationEntryVisible("unknown"),false);
});

test("legacy and expired reservations cannot silently release inventory",()=>{
 const sql=read("../docs/saga-direct-checkout-db-review.sql");
 const route=read("../app/api/clinics/saga-winter-20261228/checkout/route.ts");
 assert.match(sql,/saga_winter_legacy_holds/);
 assert.match(sql,/release_approved_at is null/);
 assert.match(sql,/if not exists\(select 1 from public.saga_winter_cutover where id and ready\)/);
 assert.match(sql,/\)\)>=25/);
 assert.match(route,/cutoverError\|\|!cutover\?\.ready/);
 assert.doesNotMatch(route,/guardian_phone:/);
});
test("refund and dispute events require individual review without seat release",()=>{
 const hook=read("../app/api/clinics/saga-winter-20261228/webhook/route.ts");
 const page=read("../app/ja/saga/complete/page.tsx");
 assert.match(hook,/charge\.refunded/);assert.match(hook,/charge\.dispute\.created/);
 assert.match(hook,/payment_review_required:true/);assert.match(hook,/stripe_charge_id:verifiedChargeId/);
 assert.doesNotMatch(hook,/release_approved_at:/);
 assert.match(page,/data\?\.status==="paid"&&!review/);
});

test("Saga accepts dedicated production credentials without altering shared RTB or RBA keys",()=>{
 const checkout=read("../app/api/clinics/saga-winter-20261228/checkout/route.ts");
 const hook=read("../app/api/clinics/saga-winter-20261228/webhook/route.ts");
 const server=read("../lib/saga-winter-server.ts");
 const gate=read("../lib/saga-winter-2026.ts");
 for(const source of [checkout,hook]){assert.match(source,/process\.env\.SAGA_STRIPE_SECRET_KEY\|\|process\.env\.STRIPE_SECRET_KEY/);assert.ok(source.includes("/^(rk|sk)_live_/"));}
 assert.match(server,/SAGA_SUPABASE_SECRET_KEY\|\|process\.env\.SUPABASE_SERVICE_ROLE_KEY/);
 assert.match(gate,/env\.SAGA_SUPABASE_SECRET_KEY\|\|env\.SUPABASE_SERVICE_ROLE_KEY/);
});


test("Saga checkout handoff prevents repeated submit and distinguishes existing applications",()=>{
 const picker=read("../components/saga-registration-picker.tsx");
 assert.match(picker,/submitLock\.current=true/);
 assert.match(picker,/event\.preventDefault\(\)/);
 assert.match(picker,/disabled=\{submitting\}/);
 assert.match(picker,/aria-busy=\{submitting\}/);
 assert.match(picker,/既存の申込・決済を確認する/);
 assert.match(picker,/addEventListener\("pageshow",reset\)/);
});


test("Saga webhook reconciles current state and routes late verified payments to manual review",()=>{
 const hook=read("../app/api/clinics/saga-winter-20261228/webhook/route.ts");
 assert.match(hook,/stripe\.checkout\.sessions\.retrieve\(notifiedSession\.id\)/);
 assert.match(hook,/stripe\.charges\.retrieve\(chargeId\)/);
 assert.match(hook,/session\.status==="complete"&&session\.payment_status==="paid"/);
 assert.match(hook,/latePaymentReview\|\|row\.status!=="open"/);
 assert.match(hook,/Date\.parse\(sagaWinterEarlybird\.endsAt\)/);
 assert.match(hook,/save_failed_or_concurrent_update/);
 assert.doesNotMatch(hook,/release_approved_at:/);
});

test("Nago has one canonical directory entry and closes at its published JST cutoff",()=>{const entry=registrationEntries.find(e=>e.id==="nago");assert.equal(entry.href,"/ja/events/okinawa-unify-clinic-2026-12-21#entry");assert.equal(entry.until,"2026-12-21T18:00:00+09:00");assert.ok(isRegistrationEntryVisible("nago",Date.parse("2026-12-21T17:59:59+09:00")));assert.equal(isRegistrationEntryVisible("nago",Date.parse(entry.until)),false);});


test("BACKBONE calendar and registration directory route to the same gated event",()=>{
 const entry=registrationEntries.find(e=>e.id==="backbone");
 assert.equal(entry.mode,"event");assert.equal(entry.href,"/ja/events/backbone-chiba-2027-round1");
 const calendar=read("../components/japanese-calendar-data.ts").split("\n").find(line=>line.includes('event("backbone-chiba-2027"'));
 assert.ok(calendar);assert.match(calendar,/6,600円（税込）/);assert.match(calendar,/定員60名/);assert.match(calendar,/infoOnly:!backboneOpen,registrationClosed:!backboneOpen/);assert.ok(calendar.includes(entry.href));assert.doesNotMatch(calendar,/決済受付中|正式料金確認中/);
 assert.match(read("../components/japanese-calendar-data.ts"),/isRegistrationEntryVisible\("backbone",now.getTime\(\)\)/);
});


test("BACKBONE canonical page keeps free interest available only before the cutoff when payment is closed",()=>{
 const page=read("../app/backbone/chiba/page.tsx");
 const street=read("../app/backbone/chiba/chiba-street.tsx");
 const gate=read("../lib/backbone-chiba-2027.ts");
 assert.match(page,/interestOpen=\{chibaInterestOpen\(\)\}/);
 assert.match(street,/interestOpen&&<a[^>]*href="https:\/\/form\.jotform\.com\/263337712679063"/);
 assert.match(street,/送信して決済へ/);
 assert.match(street,/参加確約ではありません/);
 assert.match(gate,/chibaInterestOpen\(now=Date\.now\(\)\)/);
 assert.match(gate,/2027-02-21T09:00:00\+09:00/);
});

test("Miyagi payment bridge never presents RIZEHOPE individual registration as immediate payment",()=>{
 const page=read("../app/ja/events/shizugawa-united-2027/payment/page.tsx");
 assert.match(page,/個人の希望登録は無料/);
 assert.match(page,/条件確認前の支払いは不要/);
 assert.match(page,/保護者の書面同意後に個別の前金案内/);
 assert.match(page,/海外チームは料金・条件の書面合意前に支払いは不要/);
 assert.doesNotMatch(page,/国内チーム・個人参加は申込時に前金を決済できます/);
 assert.match(page,/getShizugawaHostedCheckout\(\)/);
});


test("February Shizugawa venue withdrawal blocks new payments, even with fully configured legacy credentials",()=>{
 const before=new Date("2026-12-25T06:49:59+09:00"), cutoff=new Date("2026-12-25T06:50:00+09:00"), after=new Date("2027-01-15T12:00:00+09:00");
 const env={MIYAGI_UNITED_SHIZUGAWA_PAYMENT_ENABLED:"true",MIYAGI_UNITED_SHIZUGAWA_EARLY_UNTIL:"2026-12-07T00:00:00+09:00",MIYAGI_UNITED_SHIZUGAWA_CAPACITY:"30",MIYAGI_UNITED_TERMS_VERSION:"miyagi-2027-v1",MIYAGI_UNITED_WEBHOOK_SECRET:"fixture",STRIPE_SECRET_KEY:"fixture",SUPABASE_SERVICE_ROLE_KEY:"fixture",MIYAGI_UNITED_RIZEHOPE_PAYMENT_ENABLED:"true",MIYAGI_UNITED_RIZEHOPE_EARLY_UNTIL:"2026-12-07T00:00:00+09:00",MIYAGI_UNITED_RIZEHOPE_CAPACITY:"12"};
 assert.equal(getShizugawaHostedCheckout(before).open,true);
 assert.equal(isRegistrationEntryVisible("shizugawa",before.getTime()),true);
 assert.ok(paymentQuickEntries(before.getTime()).some(e=>e.id==="shizugawa"));
 assert.equal(getMiyagiPayment("shizugawa",before,env).payable,true);
 for(const now of [cutoff,after]){
  assert.equal(getShizugawaHostedCheckout(now).open,false);
  assert.equal(isRegistrationEntryVisible("shizugawa",now.getTime()),false);
  assert.ok(!paymentQuickEntries(now.getTime()).some(e=>e.id==="shizugawa"));
  assert.ok(paymentQuickEntries(now.getTime()).some(e=>e.id==="rizehope"));
  assert.equal(getMiyagiPayment("shizugawa",now,env).payable,false);
  assert.equal(getMiyagiPayment("shizugawa",now,env).amount,null);
  assert.equal(getMiyagiPayment("rizehope",now,env).amount,24800);
 }
 const api=read("../app/api/commerce/miyagi-united-checkout/route.ts");assert.match(api,/if\(programme==="shizugawa"\)return fail\("2月の志津川育成合宿は新規受付停止中/);
 const page=read("../app/ja/events/shizugawa-united-2027/payment/page.tsx");assert.match(page,/hosted.open\?/);assert.match(page,/再決済不要/);
 const home=read("../components/united-miyagi.tsx");assert.match(home,/代替日程・会場は未確定/);assert.doesNotMatch(home,/そのままお越しください/);
});
