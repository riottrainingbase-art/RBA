import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { u12Rates, u12NewEnrollmentLabel, U12_PRICE_CHANGE_AT } from "../lib/sendai-u12-pricing.ts";
import { addCoachPricingNotice, estimateCoachRevenue, DHUB_COACH_OFFER_NOTE } from "../lib/dhub-coach-pricing.ts";

const read=p=>readFileSync(new URL(`../${p}`,import.meta.url),"utf8");
test("coach offer clearly distinguishes initial month and renewal; existing membership remains unchanged",()=>{
  for(const page of ["d-hub", "d-hub-coaches"]) {
    const raw=read(`definitive-content/ja/${page}.html`);
    const displayed=addCoachPricingNotice(raw,page,"ja");
    assert.ok(displayed.includes(DHUB_COACH_OFFER_NOTE));
    assert.match(displayed,/準備中/);
    assert.deepEqual(displayed.match(/href="[^"]+"/g),raw.match(/href="[^"]+"/g));
  }
  const players=read("definitive-content/ja/d-hub-players.html");
  assert.equal(addCoachPricingNotice(players,"d-hub-players","ja"),players);
  assert.equal(estimateCoachRevenue(250,0),825000);
  assert.equal(estimateCoachRevenue(250,250),745000);
  assert.equal(estimateCoachRevenue(250,38),812840);
  assert.throws(()=>estimateCoachRevenue(1,2),RangeError);
});
test("U12 new enrollment price changes at midnight JST on December 1",()=>{
  const cut=Date.parse(U12_PRICE_CHANGE_AT);
  assert.deepEqual(u12Rates(cut-1),{enrollment:10000,monthly:7700});
  assert.deepEqual(u12Rates(cut),{enrollment:11500,monthly:8900});
  assert.match(u12NewEnrollmentLabel(cut-1),/11月30日まで/);
  assert.match(u12NewEnrollmentLabel(cut-1),/11,500円・月額8,900円/);
  assert.doesNotMatch(u12NewEnrollmentLabel(cut),/10,000円|7,700円/);
});
test("school pages use the dated rate and no stale unlabeled U12 prices remain",()=>{
  for(const page of ["app/ja/u12-school/page.tsx","app/ja/sendai-school/page.tsx","app/ja/sendai/page.tsx","components/opportunity-explorer.tsx","components/simple-japanese-home.tsx"]) assert.match(read(page),/u12NewEnrollmentLabel/);
  for(const page of ["components/audience-page.tsx","components/audience-journeys.tsx"]) {assert.doesNotMatch(read(page),/Enrollment JPY 10,000|入会金10,000円・月額7,700円|入會費10,000|입회비 10,000/);assert.match(read(page),/11,500/);assert.match(read(page),/8,900/);}
});
test("new information pages, aliases and next step routes do not establish paid acceptance",()=>{
  for(const path of ["app/ja/rtb/page.tsx","app/ja/international/rizehope-japan-2027/page.tsx","app/ja/events/rizehope-japan-2027/page.tsx"])assert.ok(existsSync(new URL(`../${path}`,import.meta.url)));
  assert.match(read("app/ja/international/rizehope-japan-2027/page.tsx"),/国内個人参加/);
  assert.match(read("app/ja/international/rizehope-japan-2027/page.tsx"),/海外チーム参加/);
  assert.doesNotMatch(read("app/ja/rtb/page.tsx"),/buy\.stripe\.com|book\.stripe\.com/);
  for(const path of ["app/ja/events/aichi-clinic-2027/apply/complete/page.tsx","app/ja/events/kobe-boys-u14-exchange-2027/complete/page.tsx","app/ja/events/okinawa-international-camp-2026/day-pass/complete/page.tsx","app/ja/events/shizugawa-united-2027/payment/complete/page.tsx"])assert.match(read(path),/NextGrowthStep/);
  assert.match(read("components/next-growth-step.tsx"),/参加確定・支払いの条件ではありません/);
  assert.doesNotMatch(read("components/payment-complete.tsx"),/Your payment is complete/);
  assert.doesNotMatch(read("components/torsten-international.tsx"),/cancellations after payment are generally non-refundable/);
});
