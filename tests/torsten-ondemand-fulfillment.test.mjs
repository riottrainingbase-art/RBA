import test from "node:test";
import assert from "node:assert/strict";
import {classifyTorstenPayment,fulfillTorstenPurchase} from "../lib/torsten-ondemand-fulfillment.mjs";
const rule={id:"plink_fixture",currency:"usd",amount:2900,language:"en"};
const session={id:"cs_live_fixture",livemode:true,mode:"payment",status:"complete",payment_status:"paid",payment_link:rule.id,currency:"usd",amount_total:2900,metadata:{event:"torsten_loibl_online_clinic_vol2",plan:"ondemand_30days"},customer_details:{email:"fixture@example.invalid"},payment_intent:"pi_fixture"};
test("only verified paid on-demand orders qualify",()=>{
 assert.equal(classifyTorstenPayment(session,[rule]).accessDays,30);
 for(const patch of [{payment_status:"unpaid"},{amount_total:1},{currency:"jpy"},{livemode:false},{payment_link:"other"},{metadata:{...session.metadata,plan:"live"}},{customer_details:{}},{payment_intent:null}]) assert.equal(classifyTorstenPayment({...session,...patch},[rule]),null);
});
test("blocked approval and duplicate delivery",async()=>{
 let claimed=false, sends=0;
 const order=classifyTorstenPayment(session,[rule]);
 const ports={deliveryApproved:async()=>true,claim:async()=>{if(claimed)return null;claimed=true;return "claim"},paymentStillEligible:async()=>true,issueIndividualAccess:async()=>({url:"https://example.invalid/test",expiresAt:"2027-01-01T00:00:00Z"}),sendReceiptAndAccess:async()=>{sends++;return {messageId:"fixture"}},markSent:async()=>{},block:async()=>{},markNeedsReconciliation:async()=>{}};
 assert.equal(await fulfillTorstenPurchase(order,{...ports,deliveryApproved:async()=>false}),"blocked");
 assert.equal(await fulfillTorstenPurchase(order,ports),"sent");
 assert.equal(await fulfillTorstenPurchase(order,ports),"already_claimed");
 assert.equal(sends,1);
});
test("uncertain delivery is held for reconciliation",async()=>{
 let held=false;
 const result=await fulfillTorstenPurchase(classifyTorstenPayment(session,[rule]),{deliveryApproved:async()=>true,claim:async()=>1,paymentStillEligible:async()=>true,issueIndividualAccess:async()=>({url:"https://example.invalid/test",expiresAt:"2027-01-01T00:00:00Z"}),sendReceiptAndAccess:async()=>{throw Error("timeout")},markNeedsReconciliation:async()=>{held=true}});
 assert.equal(result,"reconcile");assert.equal(held,true);
});
