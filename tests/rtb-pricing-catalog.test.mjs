import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
// Source invariants; TypeScript compile and browser audit cover actual rendered pages.
const text=readFileSync(new URL("../app/ja/rtb/offers.ts",import.meta.url),"utf8");
test("full 2027 catalog contains each unique offer and formal prices",()=>{const ids=[...text.matchAll(/\{id:"([^"]+)",group:/g)].map(m=>m[1]);assert.equal(ids.length,18);assert.equal(new Set(ids).size,18);for(const [id,amount] of [["athlete-4",13200],["athlete-assessment",6600],["team-check",16500],["move-check",11000]])assert.match(text,new RegExp('id:"'+id+'"[^\\n]*amount:'+amount+'(?:,|\\b)'));assert.equal((text.match(/status:"existing"\}/g)||[]).length,7);});
test("unapproved draft prices withdrawn to individual quotes (2026-12-25 P-C)",()=>{for(const id of ["personal-visit","personal-2","personal-4","personal-8","remote-performance","remote-elite","team-session","team-remote","team-hybrid","team-partnership"])assert.match(text,new RegExp('id:"'+id+'"[^\\n]*amount:null[^\\n]*status:"quote"'));assert.doesNotMatch(text,/amount:(18700|35200|66000|19800|33000|44000|88000|132000)(?:,|\b)/);});
test("quote catalog not connected directly to public Stripe",()=>{assert.doesNotMatch(text,/buy\.stripe\.com/);const page=readFileSync(new URL("../app/ja/rtb/pricing/page.tsx",import.meta.url),"utf8");assert.match(page,/個別見積・相談受付/);assert.match(page,/reserve\?plan=/);assert.doesNotMatch(page,/verifiedRtbCheckout/);});
