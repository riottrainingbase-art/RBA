import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
const read=(path)=>fs.readFileSync(new URL("../"+path,import.meta.url),"utf8");
const source=read("components/development-pathway.tsx");
const services=read("app/ja/services/page.tsx");
const advanced=read("app/ja/services/advanced/page.tsx");
const home=read("components/simple-japanese-home.tsx");
test("all six audiences and official routes are represented",()=>{
 const ids=[...source.matchAll(/id: "([a-z]+)", label:/g)].map(m=>m[1]);
 assert.deepEqual(ids,["player","coach","team","region","global","partner"]);
 for(const url of ["/ja/development","/ja/my-homecourt","/ja/d-hub","/ja/team-development","/ja/clinic-request","/ja/development-projects","/ja/international/japan-court-exchange","/ja/international","/ja/support","/ja/partners"])assert.ok(source.includes('"'+url+'"'),url);
});
test("selector uses accessible radio controls, no payments or data persistence",()=>{
 assert.match(source,/type="radio"/);assert.match(source,/aria-live="polite"/);
 for(const forbidden of ["localStorage","sessionStorage","fetch(","buy.stripe.com","api/checkout","<form"])assert.ok(!source.includes(forbidden),forbidden);
 assert.ok(source.includes("契約・課金・参加枠の確保は発生しません"));
});
test("homepage to service navigation and proposal anchors are connected",()=>{
 assert.ok(services.includes("<DevelopmentPathway />"));
 assert.ok(home.includes('href="/ja/services#development-pathway"'));
 assert.ok(source.includes('id="development-pathway"'));
 assert.ok(advanced.includes('id={item.id}'));
 assert.ok(advanced.includes('id="pilot"'));
});
test("pilot is a conditional service model, with no outcomes or collection guaranteed",()=>{
 for(const marker of ["個別見積モデル","契約で合意してから提供","選抜・進学の結果は保証しません","閲覧権限","解約条件"])assert.ok(advanced.includes(marker),marker);
 assert.ok(advanced.includes("新プランの自動課金・決済リンクは公開していません。"));
});
