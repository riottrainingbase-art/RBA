import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {englishEntryPolicy,resolveEnglishEntry} from "../lib/english-entry-policy.ts";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("English public entry uses one programme action and never exposes direct checkout from a discovery page",()=>{
 for(const [id,policy] of Object.entries(englishEntryPolicy)){
  if(policy.href){assert.match(policy.href,/^\/(?!\/|api\/)/);assert.ok(existsSync(new URL("../app"+policy.href.split("#")[0]+"/page.tsx",import.meta.url)),id);}
  assert.equal(resolveEnglishEntry(id,true).href,undefined);
  assert.equal(resolveEnglishEntry(id,false,true).href,undefined);
 }
 assert.equal(resolveEnglishEntry("unknown").state,"information");
 assert.equal(resolveEnglishEntry("rizehope-2027").state,"enquiry");
 assert.equal(resolveEnglishEntry("backbone-chiba-2027").state,"enquiry");
 assert.equal(resolveEnglishEntry("chiba-camp-2027").state,"registration");
 const source=read("components/simple-english-entry.tsx");
 assert.doesNotMatch(source,/buy\.stripe\.com|book\.stripe\.com|\/api\/commerce\/checkout/);
 assert.match(source,/publicProgrammeCatalogue\("en"\)/);
 for(const [path,component] of [["app/page.tsx","SimpleEnglishHome"],["app/schedule/page.tsx","SimpleEnglishSchedule"],["app/payments/page.tsx","SimpleEnglishPayments"],["app/services/page.tsx","SimpleEnglishServices"]])assert.ok(read(path).includes(component));
 assert.match(read("components/public-programme-catalogue.ts"),/free interest registration first; payment invitation only after eligibility/);
});

test("Chiba overseas first-time registration precedes payment; no alternate USD or travel product",()=>{const camp=read("components/chiba-camp-2027.tsx");assert.match(camp,/Already applied and not yet paid\?/);assert.match(camp,/Register first/);assert.match(camp,/If unsure or already paid, do not pay again/);assert.match(camp,/263253268053052/);});

test("English Saga shares ten approved offers and the same native cutover gate, without parallel payment",()=>{const p=read("app/saga/page.tsx"),api=read("app/api/clinics/saga-winter-20261228/checkout/route.ts");assert.match(p,/sagaEntryMode\(process.env,ready\)/);assert.match(p,/Object.entries\(sagaAllOffers\)/);assert.match(p,/mode==="manual"/);assert.match(p,/name="locale" value="en"/);assert.doesNotMatch(p,/buy\.stripe\.com/);assert.match(api,/locale:english\?"en":"ja"/);assert.match(api,/\/saga\/complete\?session_id=/);assert.equal(resolveEnglishEntry("saga-winter-2026").href,"/saga#entry");});
