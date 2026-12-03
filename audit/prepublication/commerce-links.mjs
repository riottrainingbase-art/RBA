import {execFileSync} from "node:child_process";
import {readFileSync,writeFileSync} from "node:fs";
import {resolve} from "node:path";
// Read repository sources only. Never open a checkout, submit a form, read customer
// records, or include query strings / credentials in the audit artifact.
// The listed historical forms are review candidates, not asserted inactive merely
// because their titles or current routing differ.
const historicalForms=new Set(["263300738200041","263300662856054","263309066398062","263327839946069"]);
const central=new Set(["app/ja/registration/page.tsx","lib/rba-registration-directory.ts","components/quick-actions.tsx","components/clinic-entry-list.tsx","components/programme-payment-directory.tsx","app/ja/links/page.tsx","app/links/page.tsx","app/ja/instagram/page.tsx"]);
const tracked=execFileSync("git",["ls-files","-z"],{encoding:"utf8",maxBuffer:16*1024*1024}).split("\0").filter(Boolean);
const candidates=tracked.filter(p=>/^(app|components|lib|definitive-content|public)\//.test(p)&&/\.(?:tsx?|jsx?|mjs|cjs|html|mdx)$/.test(p));
const links=new Map(),legacy=[],violations=[];
for(const path of candidates){
 const source=readFileSync(path,"utf8");
 for(const match of source.matchAll(/https?:\/\/(?:[a-z0-9-]+\.)*(?:stripe\.com|jotform\.com|square\.link|lin\.ee|wa\.me)(?:\/[^\s"'<>\x60)\\]*)?/gi)){
  let u;try{u=new URL(match[0])}catch{continue}
  const host=u.hostname.toLowerCase();
  if(!["buy.stripe.com","book.stripe.com","form.jotform.com","www.jotform.com","jotform.com","square.link","lin.ee","wa.me"].includes(host))continue;
  const formId=/jotform\.com$/.test(host)?u.pathname.match(/(?:^|\/)(\d{15})(?:\/|$)/)?.[1]:undefined;
  const isPayment=["buy.stripe.com","book.stripe.com","square.link"].includes(host);
  const key=host+u.pathname.replace(/\/$/,"");
  const entry=links.get(key)??{host,kind:isPayment?"hosted-payment":formId?"form":"contact",sources:new Set()};
  entry.sources.add(path);links.set(key,entry);
  if(formId&&historicalForms.has(formId))legacy.push({formId,source:path,central:central.has(path)});
  if(central.has(path)&&(isPayment||formId&&historicalForms.has(formId)))violations.push({source:path,kind:isPayment?"raw-payment-in-directory":"historical-form-in-directory"});
 }
}
const hostSummary={};
for(const v of links.values()){const h=hostSummary[v.host]??{unique:0,sourceReferences:0};h.unique++;h.sourceReferences+=v.sources.size;hostSummary[v.host]=h;}
const report={mode:"source-inventory-only",sourceFiles:candidates.length,uniqueExternalDestinations:links.size,hostSummary,historicalFormReferences:legacy,centralEntryViolations:violations,destinations:[...links.values()].map(v=>({host:v.host,kind:v.kind,sources:[...v.sources].sort()}))};
const dest=resolve(process.argv[2]||"prepublication-commerce-links.json");
writeFileSync(dest,JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify({mode:report.mode,sourceFiles:report.sourceFiles,uniqueExternalDestinations:report.uniqueExternalDestinations,hostSummary,historicalFormReferences:legacy,centralEntryViolations:violations},null,2));
if(violations.length)process.exitCode=1;
