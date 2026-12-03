import {classifyInternalLink} from "./link-classification.mjs";
import {pathToFileURL} from "node:url";
import {resolve} from "node:path";
import {writeFile,mkdir} from "node:fs/promises";
import {inventory} from "./inventory.mjs";

// Anonymous local GET/HEAD only. Do not navigate to checkout, auth, external forms,
// partner sites or production. No real payment, mail, form submission or account data.
const base=new URL("http://127.0.0.1:3100");
const all=inventory();
const publicPages=all.filter(p=>p.kind==="public-static");
const guarded=new Set(all.filter(p=>p.kind==="guarded").map(p=>p.route));
const dynamic=all.filter(p=>p.kind==="dynamic");
const protectedPattern=/(?:^|\/)(?:auth|admin|staff|staff-console|ops|app|login|signin|signout|callback|finish|checkout|payment|payment-complete|complete|success|manage|account|member|access-request|organizer-payment|billing|register|apply)(?:\/|$)/;
const {chromium}=await import(pathToFileURL(resolve(process.env.RBA_BROWSER_MODULE)).href);
const browser=await chromium.launch({headless:true});
const dest=process.env.RBA_AUDIT_RENDER_DIR||"prepublication-render";
await mkdir(dest,{recursive:true});
const results=[];
const devices=[["desktop",{width:1440,height:900}],["mobile",{width:390,height:844}]];
const critical=new Set(["/","/ja","/zh-tw","/ko",...["","/ja","/zh-tw","/ko"].flatMap(p=>[p+"/opportunities",p+"/payments",p+"/contact",p+"/services",p+"/international/japan-experience",p+"/events/okinawa-unify-clinic-2026-12-21"]),"/ja/instagram","/ja/links","/ja/saga","/ja/events/aichi-clinic-2027","/ja/international/rizehope-japan-2027","/ja/d-hub/coaches","/ja/rtb"]);
try{
 for(const [device,viewport] of devices){
  const ctx=await browser.newContext({viewport,serviceWorkers:"block",acceptDownloads:false});
  await ctx.route("**/*",route=>{
   const req=route.request(),u=new URL(req.url());
   const isFrameworkAsset=u.pathname.startsWith("/_next/static/");
   if(u.origin!==base.origin||!["GET","HEAD"].includes(req.method())||u.pathname.startsWith("/api/")||(!isFrameworkAsset&&protectedPattern.test(u.pathname)))return route.abort();
   return route.continue();
  });
  let i=0;await Promise.all(Array.from({length:4},async()=>{
   while(i<publicPages.length){
    const p=publicPages[i++],page=await ctx.newPage(),errors=[];
    page.on("pageerror",error=>errors.push(error.message.slice(0,200)));
    try{
     const response=await page.goto(new URL(p.route,base).href,{waitUntil:"domcontentloaded",timeout:25000});
     const facts=await page.evaluate(()=>{
      const doc=document.documentElement,visible=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=="hidden";
      const ctas=[...document.querySelectorAll(".mobile-cta-button,.button-rba-primary,.button-orange,.button-dark,[role=button],button[type=submit]")].filter(visible);
      const smallCtas=ctas.filter(e=>{const r=e.getBoundingClientRect();return r.height<44||r.width<44}).length;
      const links=[...document.querySelectorAll("a[href]")].filter(visible).map(e=>e.getAttribute("href"));
      return {title:document.title,lang:doc.lang,headings:[...document.querySelectorAll("h1")].filter(visible).length,main:[...document.querySelectorAll("main")].filter(visible).length,overflow:Math.max(doc.scrollWidth,document.body.scrollWidth)-doc.clientWidth,smallCtas,anchors:[...document.querySelectorAll("[id]")].map(e=>e.id),links};
     });
     const final=new URL(page.url()),status=response?.status()??0;
     const issues=[];if(status!==200)issues.push("HTTP "+status);if(final.origin!==base.origin||protectedPattern.test(final.pathname))issues.push("unsafe redirect");
     if(!facts.title)issues.push("missing title");if(facts.overflow>2)issues.push("horizontal overflow");if(errors.length)issues.push("client runtime error");
     if(critical.has(p.route)&&facts.headings!==1)issues.push("critical page H1 count "+facts.headings);
     if(critical.has(p.route)&&facts.smallCtas)issues.push("small critical CTA");
     const finalLocale=final.pathname.match(/^\/(ja|zh-tw|ko)(?:\/|$)/)?.[1]??"en";
     const expected=finalLocale==="zh-tw"?"zh":finalLocale;if(!facts.lang.toLowerCase().startsWith(expected))issues.push("document language mismatch");
     if(critical.has(p.route))await page.screenshot({path:dest+"/"+device+"-"+(p.route==="/"?"root":p.route.replace(/[^a-z0-9]+/gi,"-"))+".png",fullPage:false});
     results.push({route:p.route,device,status,finalPath:final.pathname,...facts,errors,issues});
    }catch(error){results.push({route:p.route,device,issues:[String(error).slice(0,300)]})}finally{await page.close();}
   }
  }));await ctx.close();
 }
}finally{await browser.close();}
const byRoute=new Map(results.filter(r=>r.device==="desktop"&&r.status===200).map(r=>[r.route,r]));
const unresolved=[],skippedLinks=[];
const publicRoutes=new Set(byRoute.keys());
for(const r of results.filter(r=>r.device==="desktop"&&r.links)){
 for(const href of r.links){
  if(!href||/^(mailto:|tel:|javascript:|data:)/i.test(href))continue;
  let u;try{u=new URL(href,new URL(r.finalPath||r.route,base))}catch{continue;}
  if(u.origin!==base.origin&&u.origin!=="https://riotbasketballacademy.com")continue;
  const target=u.pathname.replace(/\/+$/,"")||"/";
  const reason=classifyInternalLink(target,{guarded,dynamic:dynamic.map(p=>p.route),publicRoutes,query:Boolean(u.search),protectedRoute:protectedPattern.test(target)});
  if(reason!=="public-static"){skippedLinks.push({source:r.route,target,reason});continue;}
  if(u.hash&&!u.hash.startsWith("#:~:")){let id;try{id=decodeURIComponent(u.hash.slice(1))}catch{id=u.hash.slice(1)};if(!byRoute.get(target).anchors.includes(id))unresolved.push({source:r.route,target:target+u.hash});}
 }
}
const expected=publicPages.length*devices.length;
const failures=results.filter(r=>r.issues.length).map(({route,device,issues})=>({route,device,issues}));
// Report every excluded route explicitly: dynamic records, auth and payment flows
// require their existing dedicated tests and a separately approved non-charging review.
const skippedByReason=Object.fromEntries([...new Set(skippedLinks.map(x=>x.reason))].map(reason=>[reason,{references:skippedLinks.filter(x=>x.reason===reason).length,uniqueTargets:new Set(skippedLinks.filter(x=>x.reason===reason).map(x=>x.target)).size}]));
const report={expected,checked:results.length,failures,unresolvedAnchors:unresolved,unverifiedLinks:skippedLinks,skippedByReason,guarded:[...guarded],dynamic:dynamic.map(p=>p.route),results:results.map(r=>Object.fromEntries(Object.entries(r).filter(([key])=>key!=="links"&&key!=="anchors")))};
await writeFile(dest+"/report.json",JSON.stringify(report,null,2)+"\n");
console.log(JSON.stringify({expected,checked:results.length,failures:failures.length,unresolvedAnchors:unresolved.length,unverifiedLinks:skippedLinks.length,skippedByReason,guarded:guarded.size,dynamic:dynamic.length},null,2));
if(results.length!==expected||failures.length||unresolved.length)process.exitCode=1;
