import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read=(path)=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
const component=read("components/dhub-member-momentum.tsx");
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
 assert.match(component,/activity === null/);
 assert.match(component,/Number\.isFinite\(value\)/);
 assert.match(component,/value <= now/);
 assert.match(component,/timestamps\.filter/);
});
test("retention surface is supportive, not a billing or cancellation gate",()=>{
 assert.ok(component.includes("相談は解約の条件ではありません"));
 assert.ok(component.includes("連続記録の罰則や順位付けはありません"));
 assert.ok(component.includes("休む日も大切にします"));
 assert.ok(component.includes("No catch-up requirement"));
 assert.ok(component.includes('"/ja/contact"'));
 assert.doesNotMatch(component,/service_role|stripe\.|\.insert\(|\.update\(|localStorage|sendEmail|fetch\(/i);
});
