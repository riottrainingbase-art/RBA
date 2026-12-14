import assert from "node:assert/strict";
import {test} from "node:test";
import {readFileSync,existsSync} from "node:fs";
import {malayPages,malayPaths,malayPathFor} from "../lib/malay-public-pages.ts";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("Malay phase-one routes have explicit language labels and valid internal destinations",()=>{
 assert.equal(malayPaths.length,12);
 assert.ok(existsSync(new URL("../app/ms/registration/page.tsx",import.meta.url)));
 for(const [key,page] of Object.entries(malayPages)){
  assert.ok(page.title&&page.intro&&page.sections.length>0,key);
  for(const link of [page.primary,...page.sections.flatMap(s=>s.links??[])]){
   if(link.href.startsWith("/ms"))assert.ok(Object.hasOwn(malayPages,link.href.slice(3).replace(/^\//,""))||["/ms/registration","/ms/d-hub","/ms/d-hub/coaches","/ms/d-hub/players"].includes(link.href),link.href);
   else if(link.href.startsWith("/")){assert.ok(link.language,link.href);assert.ok(existsSync(new URL("../app"+(link.href==="/"?"":link.href)+"/page.tsx",import.meta.url)),link.href);}
  }
 }
 assert.equal(malayPathFor("payments"),"/ms/payments");
 assert.equal(malayPathFor("unknown"),"/ms");
});
test("Malay metadata, navigation and sitemap only publish implemented routes; no unreviewed payment link",()=>{
 const data=read("lib/malay-public-pages.ts");
 assert.doesNotMatch(data,/buy\.stripe\.com|checkout\.stripe\.com|sk_live|rk_live/);
 assert.match(read("proxy.ts"),/startsWith\("\/ms\/"\)/);
 assert.match(read("app/layout.tsx"),/requestLanguage==="ms"/);
 assert.match(read("app/sitemap.ts"),/malayPaths\.map/);
 assert.equal((read("components/site-frame.tsx").match(/hrefLang="ms"/g)||[]).length,2);
 for(const path of ["app/page.tsx","app/ja/page.tsx","app/zh-tw/page.tsx","app/ko/page.tsx"])assert.match(read(path),/"ms": "https:\/\/riotbasketballacademy\.com\/ms"/);
 assert.match(read("app/ms/[[...slug]]/page.tsx"),/dynamicParams=false/);
});
