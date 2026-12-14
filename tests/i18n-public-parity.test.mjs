import {test} from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {registrationEntries,visibleRegistrationEntries} from "../lib/rba-registration-directory.ts";
import {registrationTranslations,malayRegistrationTranslations} from "../lib/registration-translations.ts";
import {cancellationCopy} from "../lib/cancellation-locales.ts";
const root=p=>new URL("../"+p,import.meta.url);
const read=p=>readFileSync(root(p),"utf8");
test("all canonical registration IDs have four translated titles and details",()=>{
 const ids=registrationEntries.map(e=>e.id).sort();
 assert.deepEqual(Object.keys(registrationTranslations).sort(),ids);
 assert.deepEqual(Object.keys(malayRegistrationTranslations).sort(),ids);
 for(const id of ids){assert.equal(registrationTranslations[id].length,3);for(const pair of [...registrationTranslations[id],malayRegistrationTranslations[id]]){assert.equal(pair.length,2);assert.ok(pair.every(v=>typeof v==="string"&&v.trim()));}}
 for(const e of registrationEntries){assert.ok(e.href.startsWith("/ja/"));if(e.until){assert.ok(visibleRegistrationEntries(Date.parse(e.until)-1).some(x=>x.id===e.id));assert.ok(!visibleRegistrationEntries(Date.parse(e.until)).some(x=>x.id===e.id));}}
});
test("full cancellation policy retains all 12 clauses and contact instructions",()=>{
 const jp=read("app/ja/cancellation/page.tsx");
 const raw=jp.split("const sections=[")[1].split("];")[0];
 assert.equal([...raw.matchAll(/^\['/gm)].length,12);
 for(const [locale,c] of Object.entries(cancellationCopy)){assert.equal(c.sections.length,12,locale);assert.ok(c.contactBody&&c.legal);for(const [h,b] of c.sections){assert.ok(h.length>0&&b.length>40);}for(const v of ["20","30","14","10","536","545"]){assert.ok(JSON.stringify(c).includes(v),locale+" missing "+v);}}
});
test("localized pages use canonical entry paths without independent payment links",()=>{
 for(const prefix of ["","ja/","zh-tw/","ko/","ms/"])assert.ok(existsSync(root("app/"+prefix+"registration/page.tsx")));
 for(const prefix of ["","ja/","zh-tw/","ko/"])assert.ok(existsSync(root("app/"+prefix+"cancellation/page.tsx")));
 assert.match(read("lib/malay-public-pages.ts"),/malayPages\["cancellation"\]/);
 const c=read("components/localized-registration.tsx");
 assert.match(c,/visibleRegistrationEntries\(\)/);assert.match(c,/href=\{item.href\}/);assert.match(c,/hrefLang="ja"/);assert.doesNotMatch(c,/buy\.stripe\.com|book\.stripe\.com|square\.link/);
 const frame=read("components/site-frame.tsx");assert.match(frame,/export type LanguagePage = .*"registration".*"cancellation"/);
});
