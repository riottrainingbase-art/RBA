import test from "node:test";
import assert from "node:assert/strict";
import {subscriptionId,classifySubscription,customerId} from "../app/ja/rtb/billing-policy.ts";
const prices=[{id:"base",priceId:"price_base",amount:3300},{id:"performance",priceId:"price_performance",amount:8800}];
const item={quantity:1,price:{id:"price_base",metadata:{business_unit:"RTB",rtb_plan:"base"},currency:"jpy",unit_amount:3300,type:"recurring",recurring:{interval:"month",interval_count:1}}};
test("subscription events identify only actual subscription objects",()=>{assert.equal(subscriptionId("checkout.session.completed",{mode:"payment",subscription:"sub_fake"}),null);assert.equal(subscriptionId("checkout.session.completed",{mode:"subscription",subscription:{id:"sub_good"}}),"sub_good");assert.equal(subscriptionId("invoice.paid",{parent:{subscription_details:{subscription:"sub_good"}}}),"sub_good");assert.equal(subscriptionId("customer.subscription.deleted",{id:"sub_good"}),"sub_good");assert.equal(customerId({id:"cus_ok"}),"cus_ok");assert.equal(customerId("not_a_customer"),null)});
test("subscription must have exact single recurring price and currency",()=>{assert.equal(classifySubscription({items:{data:[item],has_more:false}},prices),"base");assert.equal(classifySubscription({items:{data:[item],has_more:true}},prices),"unrecognized");assert.equal(classifySubscription({items:{data:[{...item,quantity:2}],has_more:false}},prices),"unrecognized");assert.equal(classifySubscription({items:{data:[{...item,price:{...item.price,unit_amount:1}}],has_more:false}},prices),"unrecognized");assert.equal(classifySubscription({items:{data:[item,item],has_more:false}},prices),"unrecognized")});

test("ignore unrelated RBA prices even if amount matches",()=>{assert.equal(classifySubscription({items:{data:[{...item,price:{...item.price,metadata:{business_unit:"RBA"}}}],has_more:false}},prices),"unrecognized")});

test("recognizes exactly five RTB monthly plans and rejects other identifiers",()=>{
 for(const [id,amount] of [["base",3300],["performance",8800],["athlete-2",7700],["athlete-4",13200],["athlete-8",24200]]){
 const p={id,priceId:"price_"+id,amount};
 const row={...item,price:{...item.price,id:p.priceId,unit_amount:amount,metadata:{business_unit:"RTB",rtb_plan:id}}};
 assert.equal(classifySubscription({items:{data:[row],has_more:false}},[p]),id);
 assert.equal(classifySubscription({items:{data:[row],has_more:false}},[p,p]),"unrecognized");
 }
 const unknown={id:"other",priceId:"price_other",amount:3300};assert.equal(classifySubscription({items:{data:[{...item,price:{...item.price,id:unknown.priceId,metadata:{business_unit:"RTB",rtb_plan:"other"}}}],has_more:false}},[unknown]),"unrecognized");
});
