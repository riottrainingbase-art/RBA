import assert from "node:assert/strict";
import {test} from "node:test";
import {inspect,configuration} from "../scripts/saga-cutover-preflight.mjs";

const env={
 SAGA_STRIPE_SECRET_KEY:"rk_live_SYNTHETIC_TEST_ONLY",
 SAGA_SUPABASE_SECRET_KEY:"sb_secret_SYNTHETIC_TEST_ONLY",
 SAGA_SUPABASE_URL:"https://ctngdzzorhzpdxswahzl.supabase.co",
 SAGA_JOTFORM_APPLICATION_IDS:"9000000000000000001,9000000000000000002",
 SAGA_WEBHOOK_SECRET:"whsec_SYNTHETIC_TEST_ONLY",
 ...Object.fromEntries(["28AM","28PM","28EVE","29AM","29PM"].map(s=>["SAGA_CAPACITY_"+s,"30"])),
 ...Object.fromEntries(["SAGA_DIRECT_RELEASE_APPROVED","SAGA_TWO_DAY_ENABLED","SAGA_MANUAL_LINKS_RETIRED","SAGA_LEGACY_RECONCILED","SAGA_DIRECT_CHECKOUT_READY","SAGA_CONFIRMATION_READY"].map(s=>[s,"true"]))
};
const plans=["am","pm","evening","daytime","full","day2am","day2pm","day2full","bothdaytime","bothfull"];
const event="rba_saga_fukuoka_winter_2026";
const events=["checkout.session.completed","checkout.session.async_payment_succeeded","checkout.session.async_payment_failed","checkout.session.expired","charge.refunded","charge.dispute.created","charge.dispute.updated","charge.dispute.closed"];
const reply=data=>({ok:true,json:async()=>data});
function fixture({active=false,open=false,wrongAccount=false,badPage=false,missingWebhook=false,missingMarker=false,oversell=false,missingSource=false}={}){
 const calls=[];
 const fetcher=async(url,options)=>{
  const u=new URL(url);calls.push(u.pathname);assert.equal(options.method,"GET");assert.equal(options.redirect,"error");
  if(u.pathname==="/v1/account")return reply({id:wrongAccount?"acct_wrong":"acct_1UGdxZRXDnnSs6XN"});
  if(u.pathname==="/v1/payment_links"){
   const links=plans.map((plan,i)=>({id:"plink_fixture_"+i,active:active&&i===0,livemode:true,metadata:{event,plan}}));
   if(badPage)return reply({data:[],has_more:true});
   if(!u.searchParams.has("starting_after"))return reply({data:links.slice(0,5),has_more:true});
   assert.equal(u.searchParams.get("starting_after"),"plink_fixture_4");
   return reply({data:links.slice(5),has_more:false});
  }
  if(u.pathname==="/v1/checkout/sessions")return reply({data:open?[{id:"cs_fixture",payment_link:"plink_fixture_0"}]:[],has_more:false});
  if(u.pathname==="/v1/webhook_endpoints")return reply({data:missingWebhook?[]:[{url:"https://riotbasketballacademy.com/api/clinics/saga-winter-20261228/webhook",livemode:true,status:"enabled",enabled_events:events}],has_more:false});
  if(u.pathname.endsWith("/saga_winter_cutover"))return reply(missingMarker?[]:[{id:true,ready:true,reconciliation_ref:"synthetic-only",verified_at:"2026-12-09T00:00:00Z"}]);
  if(u.pathname.endsWith("/saga_winter_legacy_holds"))return reply(Array.from({length:oversell?31:4},(_,index)=>({source_ref:index===0?"jotform:9000000000000000001":index===1&&!missingSource?"jotform:9000000000000000002":`fixture:${index}`,slots:["28am"],release_approved_at:null})));
  if(u.pathname.endsWith("/saga_winter_applications"))return reply([]);
  throw Error("unexpected path");
 };
 return {fetcher,calls};
}
test("missing credentials fail closed without network or disclosure",async()=>{
 const result=await inspect({},async()=>{throw Error("must not fetch");});
 assert.equal(result.technicalChecksPassed,false);assert.equal(result.launchAuthorized,false);
 assert.equal(result.unsetReleaseFlags.length,6);
 assert.equal(configuration({...env,SAGA_STRIPE_SECRET_KEY:"sk_test_fixture"}).stripe,false);
 assert.equal(configuration({...env,SAGA_SUPABASE_URL:"https://attacker.invalid"}).database,false);
 assert.equal(configuration({...env,SAGA_SUPABASE_URL:"http://ctngdzzorhzpdxswahzl.supabase.co"}).database,false);
});
test("verified read-only report paginates links, preserves manual gate, and never prints secrets",async()=>{
 const {fetcher,calls}=fixture();const result=await inspect(env,fetcher);
 assert.equal(result.technicalChecksPassed,true);assert.equal(result.launchAuthorized,false);
 assert.equal(result.counts.legacyLinks,10);assert.equal(result.counts.slots["28am"],4);
 assert.equal(calls.filter(p=>p==="/v1/payment_links").length,2);
 assert.equal(result.counts.jotformWithoutHold,0);
 assert.doesNotMatch(JSON.stringify(result),/SYNTHETIC_TEST_ONLY|synthetic-only|9000000000000000001/);
});
test("all actual cutover blockers remain failures",async()=>{
 for(const [option,code] of Object.entries({active:"legacy_links_retired",open:"no_open_saga_sessions",badPage:"stripe_source_read_complete",missingWebhook:"webhook_endpoint_event_coverage",missingMarker:"independent_reconciliation_marker",oversell:"hold_slot_integrity",missingSource:"jotform_source_hold_coverage"})){
  const result=await inspect(env,fixture({[option]:true}).fetcher);
  assert.equal(result.technicalChecksPassed,false,option);assert.equal(result.checks.find(x=>x.code===code)?.ok,false,code);
 }
});
test("wrong Stripe account never queries its links or sessions",async()=>{
 const {fetcher,calls}=fixture({wrongAccount:true});const result=await inspect(env,fetcher);
 assert.equal(result.technicalChecksPassed,false);
 assert.equal(calls.includes("/v1/payment_links"),false);
});

test("repeated source IDs cannot satisfy the reconciliation check",async()=>{
 const {fetcher}=fixture();
 const result=await inspect({...env,SAGA_JOTFORM_APPLICATION_IDS:"9000000000000000001,9000000000000000001"},fetcher);
 assert.equal(result.checks.find(x=>x.code==="jotform_source_manifest_valid")?.ok,false);
 assert.equal(result.technicalChecksPassed,false);
});

test("all five direct capacity settings must be 30",()=>{
 assert.equal(configuration(env).capacities,true);
 for(const slot of ["28AM","28PM","28EVE","29AM","29PM"])assert.equal(configuration({...env,["SAGA_CAPACITY_"+slot]:"25"}).capacities,false);
});
