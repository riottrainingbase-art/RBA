import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ages,durations,themes,levels,wabcSources,buildDhubPlan } from "../lib/dhub-practice-plan.ts";
import { summarizeDhubActivity } from "../lib/dhub-activity-summary.ts";
const read=(path)=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
const component=read("components/dhub-member-momentum.tsx");
const summary=read("lib/dhub-activity-summary.ts");
const pages=[
 ["app/ja/d-hub/coaches/member/page.tsx","has_dhub_coach_access","coach_lab"],
 ["app/ja/d-hub/players/member/page.tsx","has_dhub_player_access","players"],
 ["app/d-hub/players/member/page.tsx","has_dhub_player_access","players"]
];
test("momentum is mounted once, after the existing authentication and access gate",()=>{
 for(const [path,rpc,program] of pages){
  const source=read(path);
  assert.equal((source.match(/<DhubMemberMomentum\s/g)||[]).length,1,path);
  assert.ok(source.indexOf("auth.getUser()")<source.indexOf(rpc),path);
  assert.ok(source.indexOf(rpc)<source.indexOf("<DhubMemberMomentum "),path);
  assert.ok(source.includes('program="'+program+'"'),path);
  assert.ok(source.includes("progressError"),path);
  assert.ok(source.includes("updated_at"),path);
 }
});
test("records remain user-scoped and data errors do not become fake zero activity",()=>{
 for(const [path] of pages){
  const source=read(path);
  assert.match(source,/\.eq\("user_id",\s*user\.id\)/);
  assert.match(source,/activity=\{progressError \|\| !/);
 }
 assert.match(summary,/activity\s*===\s*null/);
 assert.match(summary,/Number\.isFinite\(value\)/);
 assert.match(summary,/value\s*<=\s*now/);
 assert.match(summary,/timestamps\.filter/);
});
test("retention surface is supportive, not a billing or cancellation gate",()=>{
 assert.ok(component.includes("相談は解約の条件ではありません"));
 assert.ok(component.includes("連続記録の罰則や順位付けはありません"));
 assert.ok(component.includes("休む日も大切にします"));
 assert.ok(component.includes("No catch-up requirement"));
 assert.ok(component.includes('"/ja/contact"'));
 assert.doesNotMatch(component,/service_role|stripe\.|\.insert\(|\.update\(|localStorage|sendEmail|fetch\(/i);
});

test("all 10080 combinations have exact duration, fair non-overlapping slots and complete roster coverage",()=>{
 let checked=0;
 for(const age of ages)for(let players=4;players<=24;players++)for(const minutes of durations)for(const courts of [1,2])for(const theme of Object.keys(themes))for(const level of levels){
  const plan=buildDhubPlan({age,players,minutes,courts,theme,level});
  assert.equal(plan.blocks.reduce((s,b)=>s+b.minutes,0),minutes);
  assert.ok(plan.blocks.every((b,i)=>b.minutes>0&&b.start===plan.blocks.slice(0,i).reduce((s,p)=>s+p.minutes,0)));
  assert.ok(plan.minSlots>=1);
  assert.ok(plan.maxSlots-plan.minSlots<=1);
  assert.ok(plan.usedCourts<=courts);
  const counts=Array(players).fill(0);
  for(const round of plan.rotation){
   const active=round.groups.flatMap(g=>[...g.a,...g.b]);
   const all=[...active,...round.rest];
   assert.equal(new Set(all).size,players);
   assert.equal(all.length,players);
   assert.ok(all.every(id=>id>=1&&id<=players));
   for(const id of active)counts[id-1]++;
   for(const group of round.groups){assert.equal(group.a.length,plan.sideSize);assert.equal(group.b.length,plan.sideSize);}
  }
  assert.deepEqual(counts,plan.appearances);
  assert.equal(plan.rotation.length*3,plan.blocks[4].minutes);
  checked++;
 }
 assert.equal(checked,10080);
});
test("bad inputs are rejected",()=>{
 const valid={age:"U12",players:12,minutes:60,courts:1,theme:"decision"};
 for(const patch of [{players:3},{players:25},{players:4.5},{courts:3},{minutes:61},{age:"bad"},{theme:"constructor"},{level:"invalid"}])assert.throws(()=>buildDhubPlan({...valid,...patch}));
});
test("activity buckets distinguish no records, stale records, errors, malformed and future data",()=>{
 const now=Date.parse("2026-12-11T00:00:00Z");
 const row=(days,status="started")=>({updated_at:new Date(now-days*86400000).toISOString(),status});
 assert.equal(summarizeDhubActivity(null,now).state,"unknown");
 assert.equal(summarizeDhubActivity([],now).state,"first");
 assert.equal(summarizeDhubActivity([row(8)],now).state,"return");
 assert.equal(summarizeDhubActivity([row(1)],now).state,"recent");
 const x=summarizeDhubActivity([row(1,"completed"),row(7),row(30),row(31),row(60),row(61)],now);
 assert.deepEqual([x.recent,x.month,x.previous,x.completed],[2,3,2,1]);
 for(const item of [{updated_at:"bad"},row(-1),{}])assert.equal(summarizeDhubActivity([row(1),item],now).incompleteData,true);
});
test("practice builder stays inside the existing coach-only toolkit",()=>{
 const page=read("app/ja/d-hub/coaches/member/toolkit/page.tsx");
 assert.ok(page.indexOf('if(!access)return')<page.indexOf("<DhubPracticeBuilder/>"));
 assert.match(component,/\/member\/toolkit#practice-builder/);
 const builder=read("components/dhub-practice-builder.tsx");
 assert.doesNotMatch(builder,/localStorage|sessionStorage|\.from\(|fetch\(/);
 assert.match(builder,/readOnly/);
});

test("WABC-referenced practice distinguishes game-based learning, age, ability and RBA prescriptions",()=>{
 const input={age:"U8",players:12,minutes:60,courts:1,theme:"shooting",level:"intro"};
 const p=buildDhubPlan(input);
 assert.match(p.blocks[1].title,/GAME 1/);
 assert.match(p.blocks[2].title,/QUESTION & ADAPT/);
 assert.match(p.blocks[4].title,/GAME 2/);
 assert.match(p.blocks[5].detail,/心理/);
 assert.match(p.adjustment,/5〜7歳/);
 assert.match(p.blocks[2].detail,/近い安全な目標/);
 assert.match(p.rules,/各ハーフ/);
 assert.match(p.rules,/U16未満/);
 assert.notEqual(buildDhubPlan({...input,level:"challenge"}).levelAdjustment,p.levelAdjustment);
 assert.notEqual(buildDhubPlan({...input,age:"U12"}).blocks[2].detail,p.blocks[2].detail);
 assert.equal(wabcSources.length,4);
 const builder=read("components/dhub-practice-builder.tsx");
 assert.match(builder,/WABC公認・監修教材ではありません/);
 assert.match(builder,/RBA独自の設計/);
});
