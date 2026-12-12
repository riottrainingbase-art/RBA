import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {publicRegister, registrationOpen, REGISTER_MAX_AGE_MS} from "../lib/rizehope-public-register.ts";
const now = Date.parse("2026-12-10T01:05:00+09:00");
const team = {key:"public-team-1",name:"Example fixture club",country:"Japan",region:"Miyagi",accepted:true,publicationApproved:true,withdrawn:false};
const snapshot = {checkedAt:new Date(now).toISOString(),maxTeams:10,reviewing:2,accepted:1,teams:[team]};
test("accepted + permission only; private fields never projected",()=>{
 const r=publicRegister({...snapshot,teams:[{...team,guardianEmail:"fixture@example.invalid"}]},now);
 assert.deepEqual(r.teams,[{name:team.name,country:team.country,region:team.region}]);
 for(const change of [{accepted:false},{publicationApproved:false},{withdrawn:true},{key:""}])
   assert.equal(publicRegister({...snapshot,teams:[{...team,...change}]},now).teams.length,0);
});
test("stale, future, invalid and contradictory counts are withheld",()=>{
 for(const n of [now-1,now+REGISTER_MAX_AGE_MS+1,NaN]) {
   const r=publicRegister(snapshot,n); assert.equal(r.counts,null); assert.equal(r.teams.length,0);
 }
 for(const s of [{...snapshot,accepted:-1},{...snapshot,maxTeams:11},{...snapshot,reviewing:10}])
   assert.equal(publicRegister(s,now).counts,null);
 assert.equal(publicRegister({...snapshot,accepted:0},now).teams.length,0);
});
test("duplicate keys and contradictory rows fail closed",()=>{
 assert.equal(publicRegister({...snapshot,teams:[team,{...team,withdrawn:true}]},now).teams.length,0);
});
test("existing JST intake deadline is exclusive",()=>{
 const cutoff=Date.parse("2027-02-27T00:00:00+09:00");
 assert.equal(registrationOpen(cutoff-1),true);assert.equal(registrationOpen(cutoff),false);
 assert.equal(registrationOpen(NaN),false);
});

test("both English parent-page application links honor the existing cutoff",()=>{
 const source=readFileSync(new URL("../app/international/rizehope-japan-2027/page.tsx",import.meta.url),"utf8");
 const links=source.split("\n").filter(line=>line.includes('<a href="https://form.jotform.com/263325036938057"'));
 assert.equal(links.length,2);
 assert.ok(links.every(line=>line.trimStart().startsWith("{open&&<a")));
});

test("Akita conversion uses only the existing free UNITED form and keeps unconfirmed camp separate",()=>{
 const source=readFileSync(new URL("../components/akita-rizehope-pathway.tsx",import.meta.url),"utf8");
 assert.ok(source.includes("263243952545057"));
 assert.ok(source.includes("24,800円") && source.includes("12,400円") && source.includes("小学6年生"));
 assert.ok(source.includes("現在はキャンプの正式募集・決済を行っていません"));
 assert.ok(source.includes("キャンプ参加は大会の出場条件ではなく"));
 assert.ok(source.includes("if (!open) return null"));
 assert.ok(source.includes("保証しません"));
 assert.ok(!source.includes("buy.stripe.com"));
});
