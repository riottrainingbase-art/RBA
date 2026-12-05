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

test("every language switch has a real page or an explicitly labelled localized alternative",()=>{
 const frame=root("components/site-frame.tsx");
 const type=frame.match(/export type LanguagePage = ([^;]+);/)[1];
 const routes=[...type.matchAll(/"([^"]+)"/g)].map(x=>x[1]);
 for(const l of ["en","ja","zh-tw","ko"])for(const route of routes){
  const destination=route==="minibasket-support"&&l!=="ja"?"families":route==="work-with-rba"&&(l==="zh-tw"||l==="ko")?"organizer":route;
  const file="app/"+(l==="en"?"":l+"/")+destination+"/page.tsx";
  assert.ok(existsSync(new URL("../"+file,import.meta.url)),l+" "+route+" -> "+file);
 }
 assert.match(frame,/localizedEquivalent\(lang,languagePage\)!==languagePage/);
 assert.match(frame,/aria-label=\{languageSwitchLabel\(lang,languagePage\)\}/);
});

test("shared UX uses accessible action colours and preserves programme identity",()=>{
 const layout=root("app/layout.tsx"),css=root("app/rba-ux-consistency.css"),legacy=root("public/rba-definitive/assets/platform-mobile-v8.css");
 assert.match(layout,/import "\.\/rba-ux-consistency\.css"/);
 assert.match(css,/--rba-target-size:48px/);assert.match(css,/html:lang\(ja\)/);assert.match(css,/font-size:16px;min-height:48px/);assert.match(css,/safe-area-inset-bottom/);assert.match(css,/:focus-visible/);assert.match(css,/prefers-reduced-motion/);
 assert.match(legacy,/\.definitive-static \.btn\.fill[^\{]*\{background:#A64A12;color:#fff/);
 const lum=hex=>hex.match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
 for(const [fg,bg] of [["FFFFFF","A64A12"],["FFFFFF","843B0E"],["121110","F5F2EA"],["343330","F5F2EA"],["50514D","FFFFFF"]]){const a=lum(fg),b=lum(bg);assert.ok((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5,fg+"/"+bg);}
 const calendar=root("components/japanese-event-calendar.tsx");assert.doesNotMatch(calendar,/#2454D8|#1944B9/);assert.match(calendar,/bg-emerald-100/);assert.match(calendar,/bg-amber-100/);assert.match(calendar,/参加希望を無料で登録する/);
 assert.match(root("components/programme-brand-chooser.module.css"),/\[data-brand=backbone\][^\{]*\{[^}]*#d9ff32/i);
 assert.match(root("audit/browser-release/check.mjs"),/shared control text contrast below 4.5:1/);
});
