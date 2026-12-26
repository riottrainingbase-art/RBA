import test from "node:test";
import assert from "node:assert/strict";
import {workflows,workflowMode,quickKindAllowed,reviewedWorkflows} from "../lib/registration-workflows.ts";
import {registrationEntries,paymentQuickEntries} from "../lib/rba-registration-directory.ts";
test("every public programme has an explicit route; no generic payment fallback",()=>{
 assert.deepEqual(Object.keys(workflows).sort(),registrationEntries.map(x=>x.id).sort());
 assert.equal(workflowMode("unknown"),null);assert.equal(workflowMode("shinjo-nd"),null);
 assert.equal(quickKindAllowed("unknown","integrated"),false);
 for(const row of paymentQuickEntries(Date.parse("2026-12-16T00:00:00+09:00")))assert.ok(quickKindAllowed(row.id,row.kind));
 for(const id of ["host","partner","school","gream","united","rizehope","saga","backbone","shinjo-nd"])assert.equal(quickKindAllowed(id,"integrated"),false,id);
});
test("review and restricted routes cannot expose shared payment links",()=>{
 for(const item of Object.values(reviewedWorkflows)){assert.equal(item.review,true);assert.equal(item.publicSharedLink,false);}
 assert.equal(reviewedWorkflows["rizehope-balance"].stage,"balance");
 assert.equal(reviewedWorkflows["shinjo-nd"].stage,"full");
});

import {readFileSync} from "node:fs";
import {selectRizehopeLiveKey,priceGate,validOpen,EVENT,PLAN,FORM,TOTAL,DEPOSIT,BALANCE} from "../lib/rizehope-individual-policy.ts";
const individual={id:"player-entry",team_entry_id:"team-entry",guardian_email:"guardian@example.invalid",guardian_name:"Example",region:"宮城県",source_form_id:FORM,source_submission_id:"123456789012345",source_submitted_at:"2026-12-16T00:00:00Z",status:"approved_pending_deposit",terms_version:"RZ-terms-v1",terms_evidence_reference:"example-evidence-id",terms_accepted_at:"2026-12-16T00:00:00Z",total_jpy:TOTAL,deposit_jpy:DEPOSIT,balance_jpy:BALANCE,stripe_deposit_checkout_session_id:null,stripe_deposit_payment_intent_id:null,deposit_paid_at:null};
test("RIZEHOPE price policy denies unknown consent, capacity state, legacy price and repeat payment",()=>{
 assert.equal(priceGate(individual),true);
 for(const patch of [{status:"interest"},{status:"selected"},{team_entry_id:null},{terms_accepted_at:null},{terms_evidence_reference:null},{terms_version:null},{source_form_id:"263221266794057"},{total_jpy:22000},{deposit_jpy:11000},{balance_jpy:11000},{deposit_paid_at:"2026-12-16"},{stripe_deposit_payment_intent_id:"pi_example"}])assert.equal(priceGate({...individual,...patch}),false,JSON.stringify(patch));
});
test("RIZEHOPE only exposes the exact single open unpaid live individual session",()=>{
 const good={id:"cs_example",livemode:true,mode:"payment",status:"open",payment_status:"unpaid",currency:"jpy",amount_total:DEPOSIT,client_reference_id:individual.id,customer_email:individual.guardian_email,metadata:{event:EVENT,plan:PLAN,stage:"deposit",registration_ref:individual.id,ledger_version:individual.terms_version},payment_link:null,url:"https://checkout.stripe.com/c/pay/cs_example"};
 assert.equal(validOpen(good,individual),true);
 for(const patch of [{status:"expired"},{payment_status:"paid"},{livemode:false},{currency:"usd"},{amount_total:33000},{client_reference_id:"other"},{customer_email:"other@example.invalid"},{metadata:{...good.metadata,stage:"balance"}},{metadata:{...good.metadata,ledger_version:"wrong"}},{payment_link:"plink_public"},{url:"https://checkout.stripe.com.evil.invalid/c/pay"}])assert.equal(validOpen({...good,...patch},individual),false,JSON.stringify(patch));
});
test("RIZEHOPE write and receipt pathways retain explicit locks, owner authorization and signed account checks",()=>{
 const ops=readFileSync(new URL("../lib/rizehope-individual-ops.ts",import.meta.url),"utf8");
 const actions=readFileSync(new URL("../app/ja/my-homecourt/app/command-center/rizehope/actions.ts",import.meta.url),"utf8");
 const hook=readFileSync(new URL("../app/api/commerce/rizehope-united-webhook/route.ts",import.meta.url),"utf8");
 for(const literal of ['requireCommandCenterOwner','profile?.role!=="admin"','RIZEHOPE_INDIVIDUAL_CHECKOUT_ENABLED','RIZEHOPE_INDIVIDUAL_WEBHOOK_ENDPOINT_ID','hook.status!=="enabled"','guardHistoricalDuplicates','rizehope_2027_united_claim_checkout','idempotencyKey','verifyRegistrationReceipt','rizehope_2027_united_record_verified_payment'])assert.ok(ops.includes(literal),literal);
 for(const literal of ["rizehope_2027_united_import_interest","rizehope_2027_accept_team","rizehope_2027_united_select_player","rizehope_2027_united_record_guardian_terms","internal_RBA_owner_approval"])assert.ok(actions.includes(literal),literal);
 assert.ok(hook.includes("constructEvent"));assert.ok(hook.includes("stripe-signature"));
 assert.ok(!actions.includes("service_role"));assert.ok(!ops.includes("paymentLinks.create"));
});

// Synthetic strings only; never store real credentials in tests.
test("RIZEHOPE scoped credential wins, invalid dedicated config fails closed, legacy remains compatible",()=>{
 assert.equal(selectRizehopeLiveKey("rk_live_synthetic","sk_live_legacy"),"rk_live_synthetic");
 assert.equal(selectRizehopeLiveKey(undefined,"sk_live_legacy"),"sk_live_legacy");
 for(const bad of ["","rk_test_synthetic","sk_live_bad key","pk_live_synthetic"]) assert.equal(selectRizehopeLiveKey(bad,"sk_live_legacy"),null);
 assert.equal(selectRizehopeLiveKey(undefined,undefined),null);
});
