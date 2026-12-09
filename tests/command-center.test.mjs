import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {reconcile,canonicalEvent,metadataEvent} from "../lib/command-center.ts";
import {countFormRows,costCoverage,budgetProfit,formSources,sourceStates} from "../lib/command-center-operations.ts";
const payment=(overrides={})=>({session:"cs_1",intent:"pi_1",charge:"ch_1",event:"okinawa_camp_2026",intentEvent:null,currency:"jpy",amount:1000,received:1000,captured:1000,refunded:0,paid:true,valid:true,disputed:false,...overrides});
test("legacy aliases collapse but currencies do not",()=>{
 const r=reconcile([payment(),payment({session:"cs_2",intent:"pi_2",charge:"ch_2",event:"okinawa_20261222",currency:"usd",amount:36000,received:36000,captured:36000})],[],new Set());
 assert.equal(r.groups.length,2);assert.equal(r.groups[0].gross,1000);assert.equal(r.groups[1].gross,36000);
});
test("duplicate intent quarantined, not counted twice",()=>{const r=reconcile([payment(),payment({session:"cs_2"})],[],new Set());assert.equal(r.groups.length,0);assert.equal(r.anomalies.duplicate_intent,1);});
test("refund separate and disputes separate",()=>{const g=reconcile([payment({refunded:100,disputed:true})],[],new Set()).groups[0];assert.equal(g.net,900);assert.equal(g.refund,100);assert.equal(g.disputed,1);});
test("matching both IDs and paid state required",()=>{const ref={source:"db",event:"okinawa-camp-2026",session:"cs_1",intent:"pi_1",paid:true};assert.equal(reconcile([payment()],[ref],new Set(["okinawa-camp-2026"])).groups[0].dbIdMatched,1);assert.equal(reconcile([payment()],[{...ref,intent:null}],new Set(["okinawa-camp-2026"])).groups[0].unmatched,1);});
test("unavailable DB does not become unmatched zero",()=>assert.equal(reconcile([payment()],[],new Set()).groups[0].dbUnknown,1));
test("invalid capture and event conflict excluded",()=>{assert.equal(reconcile([payment({captured:999})],[],new Set()).groups.length,0);assert.equal(reconcile([payment({intentEvent:"shizugawa_camp_2027"})],[],new Set()).groups.length,0);});
test("complete unpaid and unidentified event excluded",()=>{assert.equal(reconcile([payment({paid:false})],[],new Set()).groups.length,0);assert.equal(reconcile([payment({event:null})],[],new Set()).groups.length,0);});

test("current backbone and league keys resolve, ambiguous events do not",()=>{assert.equal(canonicalEvent("backbone_chiba_2027_round1"),"backbone-chiba-2027");assert.equal(canonicalEvent(metadataEvent({programme_id:"chiba-development-league-2027-01-24"})),"chiba-league-2027");assert.equal(canonicalEvent(metadataEvent({event:"rba_miyagi_united_2027",programme:"shizugawa"})),"shizugawa-2027");assert.equal(canonicalEvent(metadataEvent({event:"rba_miyagi_united_2027",programme:"rizehope"})),null);});
test("different verified aliases of same event are not conflicts",()=>assert.equal(reconcile([payment({intentEvent:"okinawa_20261222"})],[],new Set()).groups[0].count,1));
test("form counts isolate non-active rows, reject duplicates and wrong forms",()=>{const a={id:"100",form_id:"1",status:"ACTIVE"};assert.deepEqual(countFormRows("1",[a,{id:"101",form_id:"1",status:"DELETED"}]),{active:1,other:1});assert.throws(()=>countFormRows("1",[a,a]));assert.throws(()=>countFormRows("2",[a]));assert.throws(()=>countFormRows("1",[{...a,status:null}]));});
test("form catalog unique IDs and separate interest/condition",()=>{assert.equal(new Set(formSources.map(f=>f.id)).size,formSources.length);assert.equal(formSources.find(f=>f.id==="263243952545057").kind,"interest");assert.equal(formSources.find(f=>f.id==="263343705170048").kind,"planning");});
test("unknown costs are never zero profit",()=>{assert.equal(costCoverage(null),"未確認");assert.equal(costCoverage(0),"明細未登録");assert.equal(budgetProfit(1000,null),null);assert.equal(budgetProfit(1000,200),800);assert.equal(budgetProfit(-1,200),null);});
test("status counts not assumed to be verified payment",()=>assert.deepEqual(sourceStates([{status:"paid"},{status:"reviewing"},{status:"paid"},{}],"status"),{paid:2,reviewing:1,unknown:1}));

test("command center is disabled by default before external data loads",()=>{const page=fs.readFileSync(new URL("../app/ja/my-homecourt/app/command-center/page.tsx",import.meta.url),"utf8");const server=fs.readFileSync(new URL("../lib/command-center-server.ts",import.meta.url),"utf8");assert.ok(page.indexOf('if(process.env.RBA_COMMAND_CENTER_ENABLED!=="true")notFound()')<page.indexOf("await createClient()"));assert.ok(page.includes('if(roleError||profile?.role!=="admin")notFound()'));assert.ok(page.indexOf("if(user.id!==owner)notFound()")<page.indexOf("await loadCommandCenter()"));assert.ok(server.includes('if(process.env.RBA_COMMAND_CENTER_ENABLED!=="true")throw Error("command_center_disabled")'));});
