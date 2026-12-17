import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { payableKobeStage } from "../lib/kobe-united-stage.ts";

const now=Date.parse("2026-12-17T00:00:00Z");
const row={program_code:"rba_kobe_boys_u14_2027",total_jpy:100000,deposit_jpy:50000,balance_jpy:50000,status:"approved",eligibility_verified_at:"2026-12-01T00:00:00Z",terms_version:"fixture-v1",invite_expires_at:"2027-01-01T00:00:00Z",deposit_paid_at:null,balance_paid_at:null,refund_completed_at:null};
const flags={deposit:true,balance:true};
const stage=(patch={}, switches=flags, terms="fixture-v1")=>payableKobeStage({...row,...patch},terms,switches,now);

test("deposit and balance require the appropriate approved stage",()=>{
 assert.equal(stage(),"deposit");
 assert.equal(stage({status:"deposit_checkout_open"}),"deposit");
 assert.equal(stage({status:"balance_approved",deposit_paid_at:"2026-12-15T00:00:00Z"}),"balance");
 assert.equal(stage({status:"balance_checkout_open",deposit_paid_at:"2026-12-15T00:00:00Z"}),"balance");
 assert.equal(stage({status:"balance_approved"}),null);
 assert.equal(stage({deposit_paid_at:"2026-12-15T00:00:00Z"}),null);
 assert.equal(stage({status:"deposit_creating"}),null);
 assert.equal(stage({status:"balance_creating"}),null);
});
test("invalid, refunded, expired or already-paid records fail closed",()=>{
 for(const patch of [{program_code:"other"},{total_jpy:99999},{deposit_jpy:49000},{balance_jpy:51000},{eligibility_verified_at:null},{terms_version:"old"},{invite_expires_at:null},{invite_expires_at:"invalid"},{invite_expires_at:"2026-12-17T00:00:00Z"},{refund_completed_at:"2026-12-15T00:00:00Z"},{balance_paid_at:"2026-12-15T00:00:00Z"},{status:"cancelled"}]) assert.equal(stage(patch),null,JSON.stringify(patch));
 assert.equal(payableKobeStage(null,"fixture-v1",flags,now),null);
 assert.equal(stage({},flags,""),null);
 assert.equal(stage({},{deposit:false,balance:true}),null);
 assert.equal(stage({status:"balance_approved",deposit_paid_at:"2026-12-15T00:00:00Z"},{deposit:true,balance:false}),null);
});
test("page and payment POST retain the shared stage and idempotency gates",()=>{
 const page=readFileSync(new URL("../app/ja/events/kobe-boys-u14-exchange-2027/united/page.tsx",import.meta.url),"utf8");
 const route=readFileSync(new URL("../app/api/commerce/kobe-u14-united-payment/route.ts",import.meta.url),"utf8");
 for(const source of [page,route]){
  assert.match(source,/payableKobeStage\(/);
  assert.match(source,/invite_token_sha256/);
  assert.match(source,/KOBE_U14_DEPOSIT_ENABLED/);
  assert.match(source,/KOBE_U14_BALANCE_ENABLED/);
 }
 for(const literal of ['form.get("stage")','activeRbaStripe(secret)','last.livemode','price.livemode','idempotencyKey','refund_completed_at','balance_paid_at','terms_version']) assert.ok(route.includes(literal),literal);
});
