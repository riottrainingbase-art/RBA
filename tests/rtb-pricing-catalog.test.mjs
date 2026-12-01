import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
// Source invariants; TypeScript compile and browser audit cover actual rendered pages.
const text=readFileSync(new URL("../app/ja/rtb/offers.ts",import.meta.url),"utf8");
test("full 2027 catalog contains each unique offer and planned prices",()=>{const ids=[...text.matchAll(/\{id:"([^"]+)",group:/g)].map(m=>m[1]);assert.equal(ids.length,18);assert.equal(new Set(ids).size,18);for(const [id,amount] of [["athlete-4",13200],["personal-4",35200],["remote-performance",19800],["team-remote",44000],["team-check",16500],["move-check",11000]])assert.match(text,new RegExp('id:"'+id+'"[^\\n]*amount:'+amount+'(?:,|\\b)'));assert.equal((text.match(/status:"existing"\}/g)||[]).length,3);});
test("planned catalog not connected directly to public Stripe",()=>{assert.doesNotMatch(text,/buy\.stripe\.com/);const page=readFileSync(new URL("../app/ja/rtb/pricing/page.tsx",import.meta.url),"utf8");assert.match(page,/先行相談受付/);assert.match(page,/reserve\?plan=/);assert.doesNotMatch(page,/verifiedRtbCheckout/);});
