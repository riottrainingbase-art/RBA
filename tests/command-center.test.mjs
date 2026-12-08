import test from "node:test";
import assert from "node:assert/strict";
import {reconcile} from "../lib/command-center.ts";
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
