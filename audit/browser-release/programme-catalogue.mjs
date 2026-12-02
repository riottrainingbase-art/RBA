import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { mkdir } from "node:fs/promises";
const {chromium}=await import(pathToFileURL(resolve(process.env.RBA_BROWSER_MODULE)).href);
const base=new URL("http://127.0.0.1:3100");
const browser=await chromium.launch({headless:true});
const report=[];
const preview=process.env.RBA_VISUAL_PREVIEW_DIR;
if(preview)await mkdir(preview,{recursive:true});
try{
 for(const [width,height,locale] of [[320,720,"ja"],[390,844,"ja"],[768,1024,"ja"],[1440,900,"ja"],[390,844,"en"],[390,844,"zh-tw"],[390,844,"ko"]]){
  const context=await browser.newContext({viewport:{width,height},serviceWorkers:"block"});
  await context.route("**/*",route=>{const r=route.request(),u=new URL(r.url());if(u.origin!==base.origin||!["GET","HEAD"].includes(r.method())||u.pathname.startsWith("/api/"))return route.abort();return route.continue();});
  const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
  const prefix=locale==="en"?"":"/"+locale;
  const url=prefix+"/opportunities?program=camp";
  try{
   const response=await page.goto(new URL(url,base).href,{waitUntil:"domcontentloaded",timeout:45000});assert.equal(response?.status(),200);
   const group=page.locator('[class*="programFilter"]');
   const camp=group.locator("button").nth(2);
   await camp.waitFor();await page.waitForFunction(()=>document.querySelectorAll('[class*="programFilter"] button')[2]?.getAttribute("aria-pressed")==="true");
   const camps=await page.locator("#opportunity-list [data-programme-kind]").evaluateAll(els=>els.map(el=>el.getAttribute("data-programme-kind")));
   assert(camps.every(k=>k==="camp"),"non-camp in filtered list");
   const today=new Date().toISOString().slice(0,10);if(today<="2026-12-24")assert(camps.length>0,"expected upcoming camp");
   await group.locator("button").nth(1).click();
   await page.waitForFunction(()=>document.querySelectorAll('[class*="programFilter"] button')[1]?.getAttribute("aria-pressed")==="true");
   const clinics=await page.locator("#opportunity-list [data-programme-kind]").evaluateAll(els=>els.map(el=>el.getAttribute("data-programme-kind")));
   assert(clinics.every(k=>k==="clinic"),"non-clinic in filtered list");
   if(today<="2026-12-13")assert(clinics.length>0,"expected Taipei clinic");
   assert.equal(await page.locator('#opportunity-list a[href^="https://buy.stripe.com/"],#opportunity-list a[href^="https://checkout.stripe.com/"]').count(),0,"unexpected direct checkout in product catalogue");
   const widthCheck=await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+4);assert(widthCheck,"horizontal overflow");
   assert.equal(errors.length,0,errors.join(";"));
   if(preview&&locale==="ja"&&[390,1440].includes(width)){await page.screenshot({path:resolve(preview,"programme-clinic-"+width+".png"),fullPage:true,animations:"disabled"});await camp.click();await page.screenshot({path:resolve(preview,"programme-camp-"+width+".png"),fullPage:true,animations:"disabled"});}
   report.push({locale,width,camps:camps.length,clinics:clinics.length,status:"PASS"});
  }finally{await context.close();}
 }
}finally{await browser.close();}
console.log(JSON.stringify(report,null,2));
