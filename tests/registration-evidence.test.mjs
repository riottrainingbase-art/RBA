import test from "node:test";
import assert from "node:assert/strict";
import {verifyRegistrationReceipt,registrationProgress} from "../lib/registration-evidence.ts";
function fixture(){
 const e={account:"acct_1UGdxZRXDnnSs6XN",event:"synthetic",reference:"application-fixture",plan:"fixture",email:"example@example.invalid",amount:8900,sessionId:"cs_fixture",ledgerVersion:"v2"};
 const metadata={event:e.event,registration_ref:e.reference,plan:e.plan,ledger_version:e.ledgerVersion};
 const s={id:e.sessionId,livemode:true,mode:"payment",currency:"jpy",status:"complete",payment_status:"paid",amount_total:e.amount,client_reference_id:e.reference,customer_details:{email:e.email},metadata:{...metadata},payment_intent:"pi_fixture",payment_link:null};
 const i={id:"pi_fixture",livemode:true,status:"succeeded",currency:"jpy",amount:e.amount,amount_received:e.amount,metadata:{...metadata},latest_charge:"ch_fixture"};
 const c={id:"ch_fixture",livemode:true,status:"succeeded",currency:"jpy",amount:e.amount,amount_captured:e.amount,amount_refunded:0,paid:true,captured:true,refunded:false,disputed:false,payment_intent:i.id};
 return {e,s,i,c};
}
const verify=({e,s,i,c})=>verifyRegistrationReceipt(e,s,i,c);
test("only complete exact live receipt yields unique identifiers",()=>{const f=fixture();assert.deepEqual(verify(f),{ok:true,sessionId:f.s.id,paymentIntentId:f.i.id,chargeId:f.c.id,amount:8900});});
for(const [name,mutate] of Object.entries({
 "other account":f=>f.e.account="wrong","open session":f=>f.s.status="open","unpaid":f=>f.s.payment_status="unpaid",
 "different sibling":f=>f.s.client_reference_id="different","different email":f=>f.s.customer_details.email="other@example.invalid",
 "amount":f=>f.s.amount_total++,"currency":f=>f.i.currency="usd","wrong plan":f=>f.i.metadata.plan="other",
 "wrong intent":f=>f.s.payment_intent="other","wrong latest charge":f=>f.i.latest_charge="other",
 "unexpected legacy link":f=>f.s.payment_link="plink_other","underpayment":f=>f.i.amount_received--,
 "incomplete intent":f=>f.i.status="processing","unpaid charge":f=>f.c.paid=false,
 "uncaptured":f=>f.c.captured=false,"partial refund":f=>f.c.amount_refunded=1,
 "refund":f=>f.c.refunded=true,"dispute":f=>f.c.disputed=true,"unknown dispute":f=>delete f.c.disputed,
 "test mode":f=>f.s.livemode=false,"no charge":f=>f.c=null
})){test("reject "+name,()=>{const f=fixture();mutate(f);assert.equal(verify(f).ok,false);});}
test("explicit payment link must match",()=>{const f=fixture();f.e.paymentLink="plink_expected";f.s.payment_link="plink_expected";assert.equal(verify(f).ok,true);f.s.payment_link="other";assert.equal(verify(f).ok,false);});
const progress={sourceComplete:true,applicationVerified:true,existingReceipt:"none",consentVerified:true,eligibilityVerified:true,capacityVerified:true,termsVerified:true,priceAndRouteVerified:true,approvalRequired:false,approvalVerified:false,notice:"none",stage:"full",totalReceivedVerified:false,cancelled:false,expiredDeadlineVerified:false};
test("operational status preserves unknown, notice and eligibility boundaries",()=>{
 const status=x=>registrationProgress({...progress,...x});
 assert.equal(status({}),"notice_eligible");assert.equal(status({sourceComplete:false}),"unknown");
 assert.equal(status({existingReceipt:"unknown"}),"unknown");assert.equal(status({notice:"sent"}),"notice_sent_payment_pending");
 assert.equal(status({notice:"draft"}),"notice_approval_pending");assert.equal(status({capacityVerified:false}),"conditions_pending");
 assert.equal(status({existingReceipt:"exception"}),"payment_exception");
 assert.equal(status({existingReceipt:"matched",stage:"deposit",totalReceivedVerified:true}),"receipt_matched_confirmation_pending");
 assert.equal(status({existingReceipt:"matched",totalReceivedVerified:true,approvalRequired:true}),"receipt_matched_confirmation_pending");
 assert.equal(status({existingReceipt:"matched",totalReceivedVerified:true}),"confirmation_eligible");
 assert.equal(status({existingReceipt:"matched",expiredDeadlineVerified:true}),"receipt_matched_confirmation_pending");
 assert.equal(status({cancelled:true}),"cancelled_review");
});

test("Backbone uses its own existing metadata schema with exact terms and participant reference",()=>{
 const f=fixture();f.e.metadataScheme="backbone-full";f.e.plan="full_prepay";f.e.ledgerVersion="terms-fixture";
 const metadata={event:f.e.event,registration_id:f.e.reference,payment_stage:f.e.plan,terms_version:f.e.ledgerVersion};
 f.s.metadata={...metadata};f.i.metadata={...metadata};assert.equal(verify(f).ok,true);
 f.i.metadata.terms_version="old";assert.equal(verify(f).ok,false);
 f.i.metadata={...metadata};f.c.amount_refunded=100;assert.deepEqual(verify(f),{ok:false,reason:"refund_or_dispute"});
 f.c.amount_refunded=0;delete f.c.disputed;assert.deepEqual(verify(f),{ok:false,reason:"charge_mismatch"});
});

import {readFileSync} from "node:fs";
test("Backbone signed flow uses current evidence and retains ambiguous reservations",()=>{const w=readFileSync(new URL("../app/api/backbone/chiba-2027/webhook/route.ts",import.meta.url),"utf8"),c=readFileSync(new URL("../app/api/backbone/chiba-2027/checkout/route.ts",import.meta.url),"utf8");assert.match(w,/constructEvent/);assert.match(w,/stripe\.checkout\.sessions\.retrieve/);assert.match(w,/verifyRegistrationReceipt/);assert.doesNotMatch(w,/update\(\{status:"expired"\}\)/);assert.match(c,/chibaPaymentsEnabled\(\)/);assert.match(c,/session\.amount_total!==CHIBA_PRICE/);assert.doesNotMatch(c,/status:"cancelled"|await release\(/);});

for(const [scheme,key] of [["aichi-native","plan"],["miyagi-legacy","programme"]]){
 test(scheme+" exact current registration evidence",()=>{
  const f=fixture();f.e.metadataScheme=scheme;
  const metadata={event:f.e.event,registration_ref:f.e.reference,[key]:f.e.plan,terms_version:f.e.ledgerVersion};
  f.s.metadata={...metadata};f.i.metadata={...metadata};assert.equal(verify(f).ok,true);
  delete f.i.metadata.registration_ref;assert.equal(verify(f).ok,false);
  f.i.metadata={...metadata};f.i.metadata[key]="other";assert.equal(verify(f).ok,false);
  f.i.metadata={...metadata};f.c.amount_refunded=10;assert.equal(verify(f).ok,false);
 });
}
test("Aichi and Miyagi never trust stale webhook snapshots or release on expiration",()=>{
 for(const slug of ["aichi-clinic","miyagi-united"]){
  const w=readFileSync(new URL("../app/api/commerce/"+slug+"-webhook/route.ts",import.meta.url),"utf8");
  assert.match(w,/constructEvent/);assert.match(w,/stripe\.checkout\.sessions\.retrieve/);assert.match(w,/verifyRegistrationReceipt/);
  assert.match(w,/api\.stripe\.com\/v1\/account/);assert.match(w,/eq\("stripe_session_id",session\.id\)/);
  assert.doesNotMatch(w,/status:terminal|status:"expired"/);
 }
 const c=readFileSync(new URL("../app/api/commerce/aichi-clinic-checkout/route.ts",import.meta.url),"utf8");
 assert.match(c,/registration_ref:id/);assert.match(c,/aichiLegacyCutoverReady/);assert.doesNotMatch(c,/sessions\.expire/);
 const old=readFileSync(new URL("../app/api/commerce/miyagi-united-checkout/route.ts",import.meta.url),"utf8");
 assert.match(old,/if\(programme==="rizehope"\)return fail/);assert.match(old,/if\(programme==="shizugawa"\)return fail/);
});
