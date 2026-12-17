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
import {priceGate,validOpen,EVENT,PLAN,FORM,TOTAL,DEPOSIT,BALANCE} from "../lib/rizehope-individual-policy.ts";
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

test("RIZEHOPE webhook accepts only SDK-verified signatures and fails closed on reconciliation errors",async()=>{
 const {default:Stripe}=await import("stripe");
 const {stripTypeScriptTypes}=await import("node:module");
 const stripe=new Stripe("sk_test_fixture_no_network");
 const secret="whsec_synthetic_ci_only";
 const original=process.env.RIZEHOPE_INDIVIDUAL_WEBHOOK_SECRET;
 const calls=[];let fail=false;
 // Execute the exact route source, replacing only its framework / IO dependencies.
 // Stripe's real SDK constructs and verifies signatures. No account or network access.
 const source=readFileSync(new URL("../app/api/commerce/rizehope-united-webhook/route.ts",import.meta.url),"utf8")
 .replace('import {NextResponse} from "next/server";','const NextResponse={json:(body,opts={})=>Response.json(body,opts)};')
 .replace('import {authenticatedStripe,reconcileSignedDeposit} from "@/lib/rizehope-individual-ops";','const {authenticatedStripe,reconcileSignedDeposit}=globalThis.__rizehopeCiHooks;');
 globalThis.__rizehopeCiHooks={authenticatedStripe:async()=>stripe,reconcileSignedDeposit:async(event,client)=>{assert.equal(client,stripe);calls.push(event.id);if(fail)throw Error("ci-reconciliation-failed");}};
 try{
  const {POST}=await import("data:text/javascript;base64,"+Buffer.from(stripTypeScriptTypes(source,{mode:"strip"})).toString("base64"));
  const payload=(type,id)=>JSON.stringify({id,object:"event",type,livemode:false,data:{object:{id:"cs_synthetic",object:"checkout.session"}}});
  const req=(body,sig)=>new Request("https://example.invalid/api/commerce/rizehope-united-webhook",{method:"POST",body,headers:sig?{"stripe-signature":sig}:{}});
  const sign=body=>stripe.webhooks.generateTestHeaderString({payload:body,secret});
  const body=payload("checkout.session.completed","evt_ci_one");
  delete process.env.RIZEHOPE_INDIVIDUAL_WEBHOOK_SECRET;
  assert.equal((await POST(req(body,sign(body)))).status,503);
  process.env.RIZEHOPE_INDIVIDUAL_WEBHOOK_SECRET=secret;
  assert.equal((await POST(req(body))).status,400);
  assert.equal((await POST(req(body,sign(body+" ")))).status,400);
  assert.equal(calls.length,0);
  const ignored=payload("customer.created","evt_ci_ignored");
  assert.equal((await POST(req(ignored,sign(ignored)))).status,200);
  assert.equal(calls.length,0);
  assert.equal((await POST(req(body,sign(body)))).status,200);
  assert.deepEqual(calls,["evt_ci_one"]);
  fail=true;
  const asyncBody=payload("checkout.session.async_payment_succeeded","evt_ci_two");
  assert.equal((await POST(req(asyncBody,sign(asyncBody)))).status,503);
  assert.deepEqual(calls,["evt_ci_one","evt_ci_two"]);
 }finally{
  delete globalThis.__rizehopeCiHooks;
  if(original===undefined)delete process.env.RIZEHOPE_INDIVIDUAL_WEBHOOK_SECRET;else process.env.RIZEHOPE_INDIVIDUAL_WEBHOOK_SECRET=original;
 }
});
