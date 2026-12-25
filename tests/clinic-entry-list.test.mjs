import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { test } from "node:test";
const root=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("both social entrances use the same clinic catalogue and no direct payment links",()=>{
 const source=root("components/clinic-entry-list.tsx");
 assert.match(source,/japaneseCalendar\(now\)/);assert.match(source,/programmeKind\(p\)==="clinic"/);
 assert.match(source,/!p\.ongoing&&!p\.registrationClosed/);
 assert.doesNotMatch(source,/buy\.stripe\.com|book\.stripe\.com|square\.link/);
 for(const [page,id] of [["app/ja/links/page.tsx","bio"],["app/ja/instagram/page.tsx","instagram"]])assert.ok(root(page).includes('source="'+id+'"'));
 for(const m of source.matchAll(/(?:detail|entry):"(\/ja\/[^"#]+)(?:#([^"]+))?"/g)){
  const path="app"+m[1]+"/page.tsx";assert.ok(existsSync(new URL("../"+path,import.meta.url)),path);
  if(m[2]){
   // The anchor may live in a component the page renders (e.g. the Kanzaki cup
   // section inside <ChibaCamp2027/> after the 2026-12-25 page merge) — check
   // the page source plus its direct @/components imports.
   const pageSource=root(path);
   const rendered=[pageSource,...[...pageSource.matchAll(/from "@\/components\/([^"]+)"/g)].map(c=>{try{return root("components/"+c[1]+".tsx");}catch{return "";}})].join("\n");
   assert.ok(rendered.includes('id="'+m[2]+'"'),path+"#"+m[2]);
  }
 }
 assert.match(source,/!closed&&!maintenance&&!p\.infoOnly&&!p\.interestOnly/);
});
test("Saga uses authoritative server cutover and never bypasses its safety gates",()=>{
 const page=root("app/ja/saga/page.tsx"),route=root("app/api/clinics/saga-winter-20261228/checkout/route.ts");
 assert.match(page,/sagaEntryMode\(process\.env,databaseReady\)/);
 assert.match(page,/isSagaDirectCheckoutOpen\(\)/);
 assert.match(page,/direct=\{direct\}/);
 assert.match(route,/reserve_saga_winter_direct/);
 assert.match(route,/stripe\.checkout\.sessions\.create/);
 assert.match(page,/href="#entry"/);
});
test("the two paid clinic pages have guarded mobile CTAs",()=>{
 for(const path of ["app/ja/events/aichi-clinic-2027/page.tsx","app/ja/events/okinawa-unify-clinic-2026-12-21/page.tsx"]){const page=root(path);assert.match(page,/<MobileCtaBar[^\n]+href="#entry"/);assert.match(page,/id="entry"/);}
});

test("unknown clinic routes cannot become raw checkout links from bio",()=>{const s=root("components/clinic-entry-list.tsx");assert.ok(s.includes('candidate.startsWith("/")&&!candidate.startsWith("//")'));assert.ok(s.includes('path.startsWith("//")'));});
