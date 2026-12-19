import test from "node:test";
import assert from "node:assert/strict";
import {unitedEvents} from "../lib/united-2027.ts";
import {entryRoute,entryPath,getEntryEvent} from "../lib/united-entry.ts";
import {payableKobeStage} from "../lib/kobe-united-stage.ts";
const now=new Date("2026-12-15T12:00:00+09:00");
const entry=id=>entryRoute(getEntryEvent(unitedEvents,id),now);
test("one existing full payment route, no unapproved raw payment links",()=>{assert.deepEqual(unitedEvents.filter(e=>entryRoute(e,now).kind==="full").map(e=>e.id),["shizugawa"]);assert.equal(entry("shizugawa").href,"/ja/events/shizugawa-united-2027/payment?programme=shizugawa");for(const e of unitedEvents)assert.doesNotMatch(entryRoute(e,now).href??"",/stripe.com/)});
test("individual event routes use existing forms, not team or legacy forms",()=>{assert.equal(entry("kansai-guam").href,"https://form.jotform.com/263188088558069");assert.equal(entry("rizehope").href,"https://form.jotform.com/263243952545057");assert.equal(entry("shenzhen").href,"https://form.jotform.com/263237260217048");assert.equal(entry("fukuoka").kind,"interest")});
test("cancelled, expired and unconfirmed never offer payment",()=>{for(const id of ["incheon","volterra"]){assert.equal(entry(id).kind,"closed",id);assert.equal(entry(id).href,null,id)};assert.equal(entryRoute(getEntryEvent(unitedEvents,"shizugawa"),new Date("2027-02-06T00:00:00+09:00")).kind,"closed");for(const id of ["haikou","italy-world","ohio","europe-watch"])assert.equal(entry(id).kind,"consult",id)});
test("unknown/array event key rejected; stable encoded paths",()=>{assert.equal(getEntryEvent(unitedEvents,["shizugawa"]),undefined);assert.equal(getEntryEvent(unitedEvents,"__proto__"),undefined);assert.equal(entryPath("a&b"),"/ja/united/apply?event=a%26b")});
const row={program_code:"rba_kobe_boys_u14_2027",total_jpy:100000,deposit_jpy:50000,balance_jpy:50000,status:"approved",eligibility_verified_at:"2026-12-14T00:00:00Z",terms_version:"v1",invite_expires_at:"2026-12-18T00:00:00Z",deposit_paid_at:null,balance_paid_at:null,refund_completed_at:null};
const flags={deposit:true,balance:true};
const stage=(patch={},f=flags,version="v1")=>payableKobeStage({...row,...patch},version,f,now.getTime());
test("private stage eligible deposit or balance only",()=>{assert.equal(stage(),"deposit");assert.equal(stage({status:"deposit_checkout_open"}),"deposit");assert.equal(stage({status:"balance_approved",deposit_paid_at:"2026-12-15T00:00:00Z"}),"balance");assert.equal(stage({status:"balance_checkout_open",deposit_paid_at:"2026-12-15T00:00:00Z"}),"balance")});
test("balance requires previous reconciled deposit and independent flag",()=>{assert.equal(stage({status:"balance_approved"}),null);assert.equal(stage({status:"balance_approved",deposit_paid_at:"2026-12-15T00:00:00Z"},{deposit:true,balance:false}),null);assert.equal(stage({status:"balance_approved",deposit_paid_at:"2026-12-15T00:00:00Z"},{deposit:false,balance:true}),"balance");assert.equal(stage({},{deposit:false,balance:true}),null)});
test("bad version, expiry, eligibility, price, duplicate or refund blocks",()=>{for(const patch of [{total_jpy:99999},{balance_jpy:1},{deposit_jpy:1},{eligibility_verified_at:null},{program_code:"other"},{terms_version:"old"},{invite_expires_at:"invalid"},{invite_expires_at:"2026-12-14"},{status:"deposit_creating"},{status:"paid"},{balance_paid_at:"today"},{deposit_paid_at:"today"},{refund_completed_at:"today"}])assert.equal(stage(patch),null);assert.equal(payableKobeStage(null,"v1",flags,now.getTime()),null)});

test("quick entry only offers existing open intake and exposes paid event first", async()=>{
 const {quickEntries}=await import("../lib/united-entry.ts");
 const quick=quickEntries(unitedEvents,now);
 assert.deepEqual(quick.map(x=>x.event.id),["shizugawa","kansai-guam","shenzhen","rizehope","fukuoka"]);
 assert.ok(quick.every(x=>x.route.href&&["full","interest"].includes(x.route.kind)));
 assert.ok(!quick.some(x=>x.event.stage==="中止"));
 assert.deepEqual(quickEntries(unitedEvents,new Date("2028-01-01T00:00:00+09:00")),[]);
});

test("conversion UI prioritizes real payment, then quoted deposit, then unpriced plans",async()=>{
 const {paymentPriority}=await import("../lib/united-entry.ts");
 const tier=id=>paymentPriority(getEntryEvent(unitedEvents,id),entry(id));
 assert.equal(tier("shizugawa"),"pay-now");
 assert.equal(tier("rizehope"),"quote-deposit");
 assert.equal(tier("kansai-guam"),"quote-deposit");
 assert.equal(tier("fukuoka"),"pending");
 assert.equal(tier("shenzhen"),"pending");
 assert.equal(tier("incheon"),"pending");
 assert.equal(entry("rizehope").kind,"interest");
 assert.match(entry("rizehope").label,/12,400/);
});

 test("Shenzhen personal and team interest forms remain intentionally separate",async()=>{const {unitedCalendar}=await import("../lib/united-calendar-2027.ts");const r=entry("shenzhen");const team=unitedCalendar.find(e=>e.id==="shenzhen");assert.equal(r.kind,"interest");assert.equal(r.href,"https://form.jotform.com/263237260217048");assert.match(r.label,/保護者.*個人.*無料/);assert.match(r.explanation,/決済は不要/);assert.equal(team.href,"https://form.jotform.com/263217708013047");assert.match(team.audience,/チーム代表者/);assert.notEqual(team.href,r.href);assert.match(getEntryEvent(unitedEvents,"shenzhen").cta,/保護者.*個人.*無料/)});
