import {test} from "node:test";import assert from "node:assert/strict";import {readFileSync,existsSync} from "node:fs";
const root=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("all four official service pages exist and home uses one role-based directory",()=>{
 for(const prefix of ["","ja/","zh-tw/","ko/"])assert.ok(existsSync(new URL("../app/"+prefix+"services/page.tsx",import.meta.url)));
 for(const p of ["components/simple-japanese-home.tsx","components/localized-home.tsx"])assert.match(root(p),/<HomeServiceEntry locale=/);
 const service=root("components/localized-services.tsx");for(const rate of ["3,300","11,000","33,000","55,000","88,000"])assert.ok(service.includes(rate));assert.doesNotMatch(service,/buy\.stripe\.com|book\.stripe\.com|square\.link/);
});
test("newer shared design tokens are not shadowed by obsolete local palette declarations",()=>{
 const css=root("components/site-brand.module.css");assert.match(css,/--rba-accent:var\(--orange/);assert.match(css,/--rba-action:#A64A12/);assert.doesNotMatch(css,/--orange\s*:#(?:10233f|242824)/i);assert.doesNotMatch(css,/--rba-blue\s*:#2454D8/i);
});
test("commercial sitemap routes exist and noindex bio hub is omitted",()=>{
 const s=root("app/sitemap.ts");
 for(const p of ["/services","/ja/services","/zh-tw/services","/ko/services","/ja/d-hub/coaches","/ja/d-hub/players","/ja/national-clinic-tour","/ja/events/shizugawa-united-2027","/ja/events/nikaho-clinic-2027","/ja/events/kobe-boys-u14-exchange-2027"]){assert.ok(s.includes('"'+p+'"'),p);assert.ok(existsSync(new URL("../app"+p+"/page.tsx",import.meta.url)),p);}
 assert.doesNotMatch(s,/"\/links"/);
});
