import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { sagaWinterOffers, sagaWinterEarlybird, isSagaWinterEarlybirdOpen, sagaWinterDay2, sagaWinterExtendedOffers, sagaAllOffers, isSagaExpandedEntryOpen, sagaCapacity, isSagaDirectCheckoutOpen, sagaEntryMode } from "../lib/saga-winter-2026.ts";

test("Day 2 venue reservation does not open unapproved checkout", () => {
  assert.equal(sagaWinterDay2.date, "2026-12-29");
  assert.equal(sagaWinterDay2.venue, "北陵高等学校 体育館");
  assert.equal(sagaWinterDay2.accessWindow, "8:00〜17:00");
  assert.equal(isSagaExpandedEntryOpen({}), false);
  assert.ok(Object.values(sagaWinterOffers).every(p => p.starts.startsWith("2026-12-28")));
  for (const path of ["../app/ja/saga/page.tsx", "../app/ja/fukuoka/page.tsx", "../components/japanese-calendar-data.ts"]) {
    assert.ok(readFileSync(new URL(path, import.meta.url), "utf8").includes("sagaWinterDay2.venue"));
  }
});

test("Saga earlybird uses JST cutoff and approved 1,000 JPY once-only campaign", () => {
  assert.equal(sagaWinterEarlybird.code, "SAGA1000");
  assert.equal(sagaWinterEarlybird.amountOff, 1000);
  assert.equal(isSagaWinterEarlybirdOpen(Date.parse("2026-12-20T23:59:59+09:00")), true);
  assert.equal(isSagaWinterEarlybirdOpen(Date.parse("2026-12-21T00:00:00+09:00")), false);
  assert.deepEqual(Object.values(sagaWinterOffers).map(p => p.amount - sagaWinterEarlybird.amountOff), [4500,4500,3400,8900,11100]);
});

test("Saga display and checkout share the cutoff; only the existing approved promotion is applied", () => {
  const page = readFileSync(new URL("../app/ja/saga/page.tsx", import.meta.url), "utf8");
  const route = readFileSync(new URL("../app/api/clinics/saga-winter-20261228/checkout/route.ts", import.meta.url), "utf8");
  assert.ok(page.includes('export const dynamic = "force-dynamic"'));
  assert.ok(page.includes("isSagaWinterEarlybirdOpen()"));
  assert.ok(page.includes("早割適用価格"));
  assert.ok(page.includes("29日単日・2日間も申込受付中"));
  assert.ok(page.includes("https://form.jotform.com/263273659493066"));
  assert.ok(page.includes("申込確認番号付きの決済案内"));
  assert.ok(!page.includes('action="/api/clinics/saga-winter-20261228/checkout"'));
  assert.ok(route.includes("stripe.checkout.sessions.create"));
  assert.ok(route.includes("if(!expanded)return fail"));assert.ok(route.includes('admin.rpc("reserve_saga_winter_direct"'));
});

test("ten offers, overlapping session allocation and bundle savings under both prices",()=>{
  assert.equal(Object.keys(sagaAllOffers).length,10);
  assert.deepEqual(Object.values(sagaWinterExtendedOffers).map(p=>p.amount),[5500,5500,9900,18700,20900]);
  assert.deepEqual(sagaWinterExtendedOffers.bothfull.slots,["28am","28pm","28eve","29am","29pm"]);
  assert.ok(sagaWinterExtendedOffers.bothfull.amount-1000 < sagaWinterOffers.full.amount+sagaWinterExtendedOffers.day2full.amount-2000);
  assert.ok(sagaWinterExtendedOffers.bothdaytime.amount-1000 < sagaWinterOffers.daytime.amount+sagaWinterExtendedOffers.day2full.amount-2000);
  const sql=readFileSync(new URL("../supabase/migrations/20261130152000_saga_winter_checkout.sql",import.meta.url),"utf8");
  for(const [plan,offer] of Object.entries(sagaAllOffers))assert.ok(sql.includes(`when '${plan}' then expected:=array[${offer.slots.map(s=>`'${s}'`).join(',')}]; regular:=${offer.amount};`));
  assert.ok(sql.includes("pg_advisory_xact_lock"));assert.ok(sql.includes("slots && expected"));
});
test("expanded payment requires all five confirmed capacities and operational gates",()=>{
  const e={SAGA_TWO_DAY_ENABLED:"true",SAGA_MANUAL_LINKS_RETIRED:"true",SAGA_LEGACY_RECONCILED:"true",SAGA_WEBHOOK_SECRET:"configured",SUPABASE_SERVICE_ROLE_KEY:"configured",NEXT_PUBLIC_SUPABASE_URL:"configured",STRIPE_SECRET_KEY:"configured",SAGA_CAPACITY_28AM:"30",SAGA_CAPACITY_28PM:"30",SAGA_CAPACITY_28EVE:"30",SAGA_CAPACITY_29AM:"30",SAGA_CAPACITY_29PM:"30"};
  assert.equal(isSagaExpandedEntryOpen(e),true);
  for(const k of Object.keys(e))assert.equal(isSagaExpandedEntryOpen({...e,[k]:""}),false,k);
  assert.equal(sagaCapacity({...e,SAGA_CAPACITY_29PM:"0"}),null);
  const webhook=readFileSync(new URL("../app/api/clinics/saga-winter-20261228/webhook/route.ts",import.meta.url),"utf8");
  assert.ok(webhook.includes("constructEvent"));assert.ok(webhook.includes('session.payment_status==="paid"'));assert.ok(webhook.includes("checkout.session.async_payment_succeeded"));assert.ok(webhook.includes("row.amount!==session.amount_total"));
});


test("hosted links expose ten Saga plans with bounded launch inventory and checkout after form",()=>{
  const hosted=readFileSync(new URL("../lib/event-hosted-checkout.ts",import.meta.url),"utf8");
  const saga=readFileSync(new URL("../app/ja/saga/page.tsx",import.meta.url),"utf8");
  const united=readFileSync(new URL("../app/ja/international/rizehope-japan-2027/page.tsx",import.meta.url),"utf8");
  const links=[...hosted.matchAll(/https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+/g)].map(m=>m[0]);
  assert.equal(links.length,11);assert.equal(new Set(links).size,11);
  for(const key of Object.keys(sagaAllOffers))assert.ok(hosted.includes(key+': "https://buy.stripe.com/'));
  for(const slot of ["28am","28pm","28eve","29am","29pm"])assert.ok(Object.values(sagaAllOffers).filter(p=>p.slots.includes(slot)).length*5<=25);
  assert.ok(hosted.includes("prefilled_promo_code"));assert.ok(hosted.includes("2026-12-21T00:00:00+09:00"));assert.ok(hosted.includes("2026-12-07T00:00:00+09:00"));
  assert.ok(saga.includes("SagaRegistrationPicker"));assert.ok(!saga.includes("sagaHostedCheckoutUrl"));
  assert.ok(!united.includes("rizehopeUnitedHostedCheckoutUrl"));assert.ok(!united.includes("https://buy.stripe.com/"));assert.ok(united.includes("前金全額返金"));
});


test("event registration appears before regional history, with one clear grouped payment list",()=>{
 const saga=readFileSync(new URL("../app/ja/saga/page.tsx",import.meta.url),"utf8");
 const united=readFileSync(new URL("../app/ja/international/rizehope-japan-2027/page.tsx",import.meta.url),"utf8");
 assert.ok(saga.indexOf('id="entry"')<saga.indexOf('id="history"'));
 assert.ok(saga.indexOf('id="venue"')<saga.indexOf('id="regional-information"'));
 for(const name of ["12月28日（月）のみ","12月29日（火）のみ","12月28日・29日（2日間）"])assert.ok(saga.includes(name));
 assert.ok(!saga.includes("sagaHostedCheckoutUrl"));
 assert.ok(saga.includes('id="faq"'));assert.ok(saga.includes('id="regional-information"'));
 assert.ok(united.indexOf('id="choose"')<united.indexOf('id="domestic"'));
 assert.ok(united.includes("個別案内後のお支払い（前金）"));assert.ok(united.includes("正式承認後の残金"));
 for(const target of ["#domestic","#individual","#international"])assert.ok(united.includes(target));
});


test("guided selection preserves a full-price-list fallback and requires an explicit unpaid confirmation",()=>{
 const picker=readFileSync(new URL("../components/saga-registration-picker.tsx",import.meta.url),"utf8");
 assert.ok(picker.includes("setChosen(\"\")"));assert.ok(!picker.includes("setSubmitted"));
 assert.ok(picker.includes("data-selected-application"));assert.ok(!picker.includes("plan.url"));assert.ok(picker.includes("data-all-plans"));assert.ok(picker.includes("申込確認番号が届くまで"));
});


test("approved email checkout is explained without public checkout or premature confirmation",()=>{
 const picker=readFileSync(new URL("../components/saga-registration-picker.tsx",import.meta.url),"utf8");
 const page=readFileSync(new URL("../app/ja/saga/page.tsx",import.meta.url),"utf8");
 assert.match(picker,/メールのボタン1つ/);assert.match(picker,/事前入力/);assert.match(picker,/支払済みの方は再決済不要/);
 assert.match(page,/メールのボタンを1回押す/);assert.match(page,/申込確認番号欄にも/);
 assert.doesNotMatch(picker,/buy\.stripe\.com/);assert.doesNotMatch(page,/buy\.stripe\.com/);
});


test("direct checkout requires every cutover gate and exact approved seat counts",()=>{
 const e={SAGA_TWO_DAY_ENABLED:"true",SAGA_MANUAL_LINKS_RETIRED:"true",SAGA_LEGACY_RECONCILED:"true",SAGA_DIRECT_CHECKOUT_READY:"true",SAGA_CONFIRMATION_READY:"true",SAGA_WEBHOOK_SECRET:"configured",SUPABASE_SERVICE_ROLE_KEY:"configured",NEXT_PUBLIC_SUPABASE_URL:"configured",STRIPE_SECRET_KEY:"configured",SAGA_CAPACITY_28AM:"25",SAGA_CAPACITY_28PM:"25",SAGA_CAPACITY_28EVE:"25",SAGA_CAPACITY_29AM:"25",SAGA_CAPACITY_29PM:"25"};
 assert.equal(isSagaDirectCheckoutOpen(e),true);
 for(const k of Object.keys(e))assert.equal(isSagaDirectCheckoutOpen({...e,[k]:""}),false,k);
 assert.equal(isSagaDirectCheckoutOpen({...e,SAGA_CAPACITY_28AM:"26"}),false);
 const route=readFileSync(new URL("../app/api/clinics/saga-winter-20261228/checkout/route.ts",import.meta.url),"utf8");
 const picker=readFileSync(new URL("../components/saga-registration-picker.tsx",import.meta.url),"utf8");
 const sql=readFileSync(new URL("../docs/saga-direct-checkout-db-review.sql",import.meta.url),"utf8");
 assert.ok(route.includes("acct_1UGdxZRXDnnSs6XN"));
 assert.ok(route.includes("session.amount_total!==plan.amount"));
 assert.ok(picker.includes('action="/api/clinics/saga-winter-20261228/checkout"'));
 assert.ok(sql.includes("pg_advisory_xact_lock"));assert.ok(sql.includes(">=5"));
});


test("Saga never reopens legacy intake after retirement and never takes live payment in preview",()=>{
 const e={SAGA_TWO_DAY_ENABLED:"true",SAGA_MANUAL_LINKS_RETIRED:"true",SAGA_LEGACY_RECONCILED:"true",SAGA_DIRECT_CHECKOUT_READY:"true",SAGA_CONFIRMATION_READY:"true",SAGA_WEBHOOK_SECRET:"configured",SUPABASE_SERVICE_ROLE_KEY:"configured",NEXT_PUBLIC_SUPABASE_URL:"configured",STRIPE_SECRET_KEY:"configured",SAGA_CAPACITY_28AM:"25",SAGA_CAPACITY_28PM:"25",SAGA_CAPACITY_28EVE:"25",SAGA_CAPACITY_29AM:"25",SAGA_CAPACITY_29PM:"25",VERCEL_ENV:"production"};
 assert.equal(sagaEntryMode({},false),"manual");
 assert.equal(sagaEntryMode(e,false),"maintenance");
 assert.equal(sagaEntryMode(e,true),"direct");
 assert.equal(sagaEntryMode({...e,VERCEL_ENV:"preview"},true),"maintenance");
 assert.equal(isSagaDirectCheckoutOpen({...e,VERCEL_ENV:"preview"}),false);
 assert.equal(sagaEntryMode({...e,SAGA_WEBHOOK_SECRET:""},true),"maintenance");
 assert.equal(sagaEntryMode({...e,SAGA_MANUAL_LINKS_RETIRED:"false"},true),"maintenance");
 const page=readFileSync(new URL("../app/ja/saga/page.tsx",import.meta.url),"utf8");
 assert.match(page,/sagaEntryMode\(process\.env,databaseReady\)/);
 assert.match(page,/accepting&&maintenance\?/);
});
