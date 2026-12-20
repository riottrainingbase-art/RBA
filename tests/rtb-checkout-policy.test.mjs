import test from "node:test";
import assert from "node:assert/strict";
import {isApprovedRtbMerchant,verifiedRtbMonthlyUrl} from "../app/ja/rtb/checkout-policy.ts";
const expected={id:"base",amount:3300,priceId:"price_testcase"};
const link={active:true,livemode:true,url:"https://buy.stripe.com/example",metadata:{business_unit:"RTB",rtb_plan:"base"},consent_collection:{terms_of_service:"required"},automatic_tax:{enabled:false},allow_promotion_codes:false};
const item={quantity:1,price:{id:"price_testcase",metadata:{business_unit:"RTB",rtb_plan:"base"},active:true,livemode:true,currency:"jpy",tax_behavior:"inclusive",unit_amount:3300,type:"recurring",billing_scheme:"per_unit",recurring:{interval:"month",interval_count:1,usage_type:"licensed"}}};
test("reject other business accounts",()=>{for(const id of ["","acct_RTBtest","acct_1UEJFpRlGOim4m7q","acct_1UEGlZDYCqayZSjA"])assert.equal(isApprovedRtbMerchant(id),false);assert.equal(isApprovedRtbMerchant("acct_1UGdxZRXDnnSs6XN"),true)});
test("only matching live monthly price and hosted URL",()=>{assert.equal(verifiedRtbMonthlyUrl(link,[item],false,expected),link.url);for(const invalid of [{...link,active:false},{...link,livemode:false},{...link,url:"https://example.com"},{...link,consent_collection:{terms_of_service:"none"}},{...link,allow_promotion_codes:true},{...link,automatic_tax:{enabled:true}},{...link,metadata:{rtb_plan:"performance"}},{...link,subscription_data:{trial_period_days:7}}])assert.equal(verifiedRtbMonthlyUrl(invalid,[item],false,expected),null);assert.equal(verifiedRtbMonthlyUrl(link,[{...item,quantity:2}],false,expected),null);assert.equal(verifiedRtbMonthlyUrl(link,[{...item,price:{...item.price,unit_amount:4400}}],false,expected),null);assert.equal(verifiedRtbMonthlyUrl(link,[{...item,price:{...item.price,recurring:{...item.price.recurring,interval:"year"}}}],false,expected),null);assert.equal(verifiedRtbMonthlyUrl(link,[item,item],false,expected),null);assert.equal(verifiedRtbMonthlyUrl(link,[item],true,expected),null)});

test("shared merchant catalog boundary",()=>{assert.equal(verifiedRtbMonthlyUrl({...link,metadata:{rtb_plan:"base"}},[item],false,expected),null);assert.equal(verifiedRtbMonthlyUrl(link,[{...item,price:{...item.price,metadata:{business_unit:"RBA",rtb_plan:"base"}}}],false,expected),null)});

test("stripe factory-default trial_settings passes; any real trial configuration fails closed",()=>{
 // Real subscription payment links always carry Stripe's materialised default
 // trial_settings (verified against the live API 2026-12-20); it cannot be
 // removed via the update API, so only the exact default may pass.
 const withDefault={...link,subscription_data:{trial_period_days:null,trial_settings:{end_behavior:{missing_payment_method:"create_invoice"}}}};
 assert.equal(verifiedRtbMonthlyUrl(withDefault,[item],false,expected),link.url);
 for(const bad of [
  {...link,subscription_data:{trial_settings:{end_behavior:{missing_payment_method:"cancel"}}}},
  {...link,subscription_data:{trial_settings:{end_behavior:{missing_payment_method:"create_invoice",billing_cycle_anchor:"now"}}}},
  {...link,subscription_data:{trial_settings:{end_behavior:{missing_payment_method:"create_invoice"},extra:true}}},
  {...link,subscription_data:{trial_settings:{}}},
  {...link,subscription_data:{trial_period_days:14,trial_settings:{end_behavior:{missing_payment_method:"create_invoice"}}}},
 ])assert.equal(verifiedRtbMonthlyUrl(bad,[item],false,expected),null);
});

test("all five monthly prices are isolated and tax remains included",()=>{
 for(const [id,amount] of [["base",3300],["performance",8800],["athlete-2",7700],["athlete-4",13200],["athlete-8",24200]]){
 const p={id,priceId:"price_"+id,amount};const l={...link,metadata:{business_unit:"RTB",rtb_plan:id}};
 const i={...item,price:{...item.price,id:p.priceId,unit_amount:amount,metadata:{business_unit:"RTB",rtb_plan:id}}};
 assert.equal(verifiedRtbMonthlyUrl(l,[i],false,p),l.url);
 assert.equal(verifiedRtbMonthlyUrl(l,[{...i,price:{...i.price,tax_behavior:"exclusive"}}],false,p),null);
 assert.equal(verifiedRtbMonthlyUrl({...l,automatic_tax:{enabled:true}},[i],false,p),null);
 }
});
