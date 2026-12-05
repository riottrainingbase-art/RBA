import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { mkdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
const { chromium } = await import(pathToFileURL(resolve(process.env.RBA_BROWSER_MODULE)).href);
const base = new URL("http://127.0.0.1:3100");
const locales = ["", "/ja", "/zh-tw", "/ko"];
const leagueRoutes=locales.map(l=>l+"/events/chiba-development-league-2027-01-24");
const uxRoutes=["/ja/fukuoka","/ja/sendai-school","/ja/u12-school","/ja/registration","/ja/services","/services","/zh-tw/services","/ko/services","/zh-tw/d-hub","/ko/d-hub","/ja/d-hub/players","/ja/events/okinawa-international-camp-2026","/ja/events/okinawa-international-camp-2026/apply"];
const routes = [
  ...uxRoutes,
  ...leagueRoutes,
  ...locales.flatMap(l=>[l||"/",l+"/international",l+"/international/japan-experience",l+"/international/partner-with-us",l+"/international/japan-court-exchange",l+"/schedule",l+"/opportunities",l+"/my-homecourt"]),
  "/ja/rtb","/ja/rtb/sendai","/ja/rtb/pricing","/ja/rtb/reserve","/ja/rtb/membership","/ja/rtb/payment","/ja/rtb/account","/ja/rtb/staff-console","/ja/rtb/privacy",
  "/backbone","/backbone/chiba","/ja/clinic-request","/ja/d-hub","/ja/d-hub/coaches","/d-hub","/ja/united","/ja/store","/ja/payments",
  "/ja/my-homecourt/fukuoka-u13-2027","/ja/events/aichi-clinic-2027",
  "/ja/events/kagoshima-clinic-2026-11-29","/international/rizehope-japan-2027","/ja/saga","/ja/international/rizehope-japan-2027"
];
const focusedRoutes=["/backbone","/backbone/chiba","/ja/rtb","/ja/rtb/sendai","/ja/rtb/pricing","/ja/rtb/reserve","/ja/rtb/membership","/ja/rtb/payment","/ja/rtb/account","/ja/rtb/staff-console","/ja","/ja/international","/ja/international/japan-experience","/ja/schedule","/ja/opportunities","/ja/d-hub","/ja/d-hub/coaches","/d-hub","/ja/saga","/ja/international/rizehope-japan-2027"];
focusedRoutes.push(...leagueRoutes,...uxRoutes.filter(p=>p.startsWith("/ja/")));
const screenshotDir=process.env.RBA_VISUAL_PREVIEW_DIR;
if(screenshotDir)await mkdir(screenshotDir,{recursive:true});
const browser = await chromium.launch({headless:true});
const results=[];
try{
  for(const [device,viewport,activeRoutes] of [["desktop",{width:1440,height:900},routes],["mobile",{width:390,height:844},routes],["compact",{width:320,height:720},focusedRoutes],["tablet",{width:768,height:1024},focusedRoutes]]){
    const context=await browser.newContext({viewport,serviceWorkers:"block"});
    // This is a local anonymous rendering check. Do not contact external
    // services, initiate checkout, submit forms or execute API mutations.
    await context.route("**/*", route=>{
      const request=route.request(),u=new URL(request.url());
      if(u.origin!==base.origin || !["GET","HEAD"].includes(request.method()) || u.pathname.startsWith("/api/") || /\/(?:checkout|signout|callback)(?:\/|$)/.test(u.pathname))return route.abort();
      return route.continue();
    });
    for(const path of activeRoutes){
      const page=await context.newPage();
      const errors=[];
      page.on("pageerror", error=>errors.push(error.message.slice(0,300)));
      try{
        const response=await page.goto(new URL(path,base).href,{waitUntil:"domcontentloaded",timeout:45000});
        await page.evaluate(()=>document.fonts.ready);
        let pickerPassed=true;
        if(path==="/ja/saga"){
          const picker=page.locator('[data-event-picker="saga"]');
          await picker.getByRole("button",{name:"12/29（火）",exact:true}).click();
          await picker.locator('input[value="day2full"]').check();
          if(!(await picker.locator('[data-selected-summary]').innerText()).includes("終日"))pickerPassed=false;
          if(await picker.locator('a[href^="https://buy.stripe.com/"]').count())pickerPassed=false;
          if((await picker.locator('[data-selected-application]').getAttribute("href"))!=="https://form.jotform.com/263273659493066")pickerPassed=false;
          await picker.getByRole("button",{name:"2日間",exact:true}).click();
          if(await picker.locator('[data-selected-application]').count())pickerPassed=false;
          await picker.locator('input[value="bothfull"]').check();
          if((await picker.locator('[data-selected-application]').getAttribute("href"))!=="https://form.jotform.com/263273659493066")pickerPassed=false;
          if(await picker.locator('a[href^="https://buy.stripe.com/"]').count())pickerPassed=false;
          await picker.getByRole("button",{name:"12/28（月）",exact:true}).click();
          await picker.locator('[data-all-plans] summary').click();
        }
        const summary=await page.evaluate(()=>{
          const width=document.documentElement.clientWidth;
          const entry=document.querySelector('nav[data-home-entry="primary"]');
          const pathways=document.querySelector('[aria-labelledby="international-intents"]');
          const visit=document.querySelector('[aria-labelledby="japan-experience-hub"]');
          const calendar=document.querySelector('[aria-label="開催日順のイベント一覧"]');
          const publicCalendar=location.pathname==="/ja/schedule"?{monthLinks:document.querySelectorAll('nav[aria-label="月別開催日程"] a').length,fukuoka:!!document.querySelector('#event-fukuoka-dec27-2026'),janHold:!!document.querySelector('#event-jan16-17-clinic-hold'),korea:!!document.querySelector('#event-korea-iyibs-2027'),koreaLinks:document.querySelectorAll('#event-korea-iyibs-2027 a').length,overseasOutlook:document.querySelectorAll('[aria-label="海外チーム受入の調整状況"] article').length,janHoldLinks:document.querySelectorAll('#event-jan16-17-clinic-hold a').length,fukuokaLinks:document.querySelectorAll('#event-fukuoka-dec27-2026 a').length,jan16:!!document.querySelector('a[aria-label^="2027-01-16 "][href="#event-jan16-17-clinic-hold"]'),jan17:!!document.querySelector('a[aria-label^="2027-01-17 "][href="#event-jan16-17-clinic-hold"]')}:null;
          const eventRoot=document.querySelector(location.pathname==="/ja/saga"?"#next":location.pathname==="/ja/international/rizehope-japan-2027"?"#choose":".event-registration-none");
          const eventPayments=[...document.querySelectorAll('a[href^="https://buy.stripe.com/"]')].filter(a=>a.getClientRects().length>0);
          const eventEntry=document.querySelector("#entry");
          const eventHistory=document.querySelector("#regional-information");
          const eventChoice=[...document.querySelectorAll('#choose a[href^="#"]')];
          const festivalPaths=location.pathname==="/ja/international/rizehope-japan-2027"?{sponsor:!!document.querySelector('#partners a[href="https://form.jotform.com/263222129730046"]'),vendor:!!document.querySelector('#vendors a[href="https://form.jotform.com/263334944010046"]'),dance:!!document.querySelector('#performance a[href="https://form.jotform.com/263334797237063"]'),goods:!!document.querySelector('#goods a[href="https://form.jotform.com/263334807284057"]'),spectators:!!document.querySelector('#spectators'),inquiryPayments:document.querySelectorAll('#partners a[href^="https://buy.stripe.com/"],#performance a[href^="https://buy.stripe.com/"],#goods a[href^="https://buy.stripe.com/"],#spectators a[href^="https://buy.stripe.com/"]').length,domestic:!!document.querySelector('#domestic a[href="https://buy.stripe.com/28E3cx0PRbHK3Ux8cn7EQ1S?locale=ja"]'),individual:[...document.querySelectorAll('#individual a[href]')].some(a=>["https://buy.stripe.com/4gMfZj9mnfY01Mp9gr7EQ2w?locale=ja","https://buy.stripe.com/4gMfZj9mnfY01Mp9gr7EQ2w?locale=ja&prefilled_promo_code=RIZEUNITED1400"].includes(a.getAttribute("href"))),conditional:document.querySelector("#choose")?.innerText.includes("前金は仮受付")&&document.querySelector("#individual")?.textContent.includes("前金全額返金")&&document.querySelector("#domestic")?.textContent.includes("前金全額返金")}:null;
          const linkSizes=el=>el?[...el.querySelectorAll("a")].map(a=>Math.round(a.getBoundingClientRect().height)):[];
          const statusCards=[...(calendar?.querySelectorAll("article")??[]),...document.querySelectorAll(".opportunity-page article")];
          const tentativeCtas=statusCards.filter(a=>/開催調整中|無料参加希望|無料意向|条件付き受付/.test(a.innerText)).filter(a=>a.querySelector("a")?.innerText.includes("詳細・申込へ")).length;
          return {title:document.title,h1:document.querySelectorAll("h1").length,bodyChars:document.body.innerText.trim().length,scrollWidth:document.documentElement.scrollWidth,width,
            canonical:document.querySelector('link[rel="canonical"]')?.getAttribute("href")??null,
            brokenImages:[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.currentSrc.startsWith(location.origin)).length,
            links:document.querySelectorAll("a[href]").length,
            entryCount:entry?.querySelectorAll("a").length??null, entryColumns:entry?getComputedStyle(entry).gridTemplateColumns.split(" ").length:null, entrySizes:linkSizes(entry),
            pathwayCount:pathways?.querySelectorAll("a").length??null, pathwaysBeforeVisit:pathways&&visit?Boolean(pathways.compareDocumentPosition(visit)&Node.DOCUMENT_POSITION_FOLLOWING):null, pathwaySizes:linkSizes(pathways), tentativeCtas,publicCalendar,festivalPaths,eventRoot:!!eventRoot,eventPayments:eventPayments.length,eventPaymentSizes:eventPayments.map(a=>Math.round(a.getBoundingClientRect().height)),eventEntryBeforeHistory:!!eventEntry&&!!eventHistory&&Boolean(eventEntry.compareDocumentPosition(eventHistory)&Node.DOCUMENT_POSITION_FOLLOWING),eventHistoryClosed:!!eventHistory&&!eventHistory.open,eventChoiceCount:eventChoice.length,eventChoiceSizes:eventChoice.map(a=>Math.round(a.getBoundingClientRect().height))};
        });
        // Test rendered shared controls, not only their CSS declarations. Inline article links are intentionally excluded.
        const ux=await page.evaluate(()=>{
          const selector='nav[data-home-entry="primary"] a, a[data-growth-id^="quick-"], .mobile-site-menu>summary, .mobile-cta-button, .platform-quick-finder select, .platform-quick-finder button, a[data-growth-id^="payment-directory-"], a[data-growth-id^="growth-services-"]';
          const rgb=value=>{const m=value.match(/^rgba?\\(([^)]+)\\)$/);if(!m)return null;const c=m[1].split(/[,\\s]+/).filter(Boolean).map(Number);return c.length>=3&&c.slice(0,3).every(Number.isFinite)?{c:c.slice(0,3),alpha:c[3]??1}:null;};
          const lum=c=>c.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
          const controls=[...document.querySelectorAll(selector)].filter(el=>{const r=el.getBoundingClientRect(),c=getComputedStyle(el);return r.width>0&&r.height>0&&c.visibility==="visible"&&c.display!=="none";}).map(el=>{
            const r=el.getBoundingClientRect(),c=getComputedStyle(el);let bg=null,cur=el;
            while(cur){const cs=getComputedStyle(cur);if(cs.backgroundImage!=="none")break;const x=rgb(cs.backgroundColor);if(x&&x.alpha>=.999){bg=x.c;break;}if(x&&x.alpha>0)break;cur=cur.parentElement;}
            const fg=rgb(c.color);let contrast=null;if(bg&&fg&&fg.alpha>=.999){const a=lum(bg),b=lum(fg.c);contrast=Math.round(((Math.max(a,b)+.05)/(Math.min(a,b)+.05))*100)/100;}
            return {label:(el.innerText||el.getAttribute("aria-label")||el.tagName).trim().slice(0,100),height:Math.round(r.height*10)/10,width:Math.round(r.width*10)/10,contrast};
          });return {checked:controls.length,unmeasuredContrast:controls.filter(x=>x.contrast===null).length,small:controls.filter(x=>x.height<43.5||x.width<24),lowContrast:controls.filter(x=>x.contrast!==null&&x.contrast<4.5)};
        });
        const issues=[];
        if(ux.small.length)issues.push("shared control target below 44px height or 24px width");
        if(ux.lowContrast.length)issues.push("shared control text contrast below 4.5:1");
        if(path==="/ja"&&["mobile","compact"].includes(device)){
          const menu=page.locator(".mobile-site-menu>summary");
          if(await menu.count()!==1)issues.push("mobile menu unavailable");else{
            await menu.click();
            if(await page.locator(".mobile-site-menu[open]").count()!==1)issues.push("mobile menu failed to open");
            const primary=page.locator(".mobile-menu-primary");
            if(await primary.count()!==1||!(await primary.isVisible()))issues.push("mobile primary action missing");
            await menu.click();
            if(await page.locator(".mobile-site-menu[open]").count())issues.push("mobile menu failed to close");
          }
          const calendarLink=page.locator('nav[data-home-entry="primary"] a[href="#home-programmes"]');
          await calendarLink.click({trial:true});
          await page.evaluate(()=>window.scrollTo(0,0));
        }
        if(!response||response.status()!==200)issues.push("HTTP "+response?.status());
        if(!summary.title||!summary.h1||summary.bodyChars<100)issues.push("missing visible content");
        if(summary.scrollWidth>summary.width+4)issues.push("horizontal overflow");
        if(summary.brokenImages)issues.push("broken local images");
        if(errors.length)issues.push("client runtime error");
        if(path.startsWith("/ja/rtb")&&summary.eventPayments!==0)issues.push("RTB checkout exposed in anonymous offline audit");
        if(path==="/ja"&&(summary.entryCount!==7||summary.entryColumns!==(viewport.width<=340?1:viewport.width<=700?2:3)||summary.entrySizes.some(h=>h<48)))issues.push("homepage choice grid or touch target regression");
        if(/^(?:\/(?:ja|zh-tw|ko))?\/international$/.test(path)&&(summary.pathwayCount!==5||!summary.pathwaysBeforeVisit||summary.pathwaySizes.some(h=>h<48)))issues.push("international pathway order or touch target regression");
        if(path==="/ja/saga"&&(summary.h1!==1||!summary.eventRoot||!pickerPassed||summary.eventPayments!==0||summary.eventPaymentSizes.some(h=>h<44)||!summary.eventEntryBeforeHistory||!summary.eventHistoryClosed))issues.push("Saga event-first registration layout or touch target regression");
        if(path==="/ja/international/rizehope-japan-2027"&&(summary.h1!==1||!summary.eventRoot||summary.eventPayments!==2||summary.eventPaymentSizes.some(h=>h<44)||summary.eventChoiceCount!==3||summary.eventChoiceSizes.some(h=>h<44)))issues.push("RIZEHOPE audience navigation or payment touch target regression");
        if(path==="/ja/schedule"&&(!summary.publicCalendar||summary.publicCalendar.monthLinks<5||!summary.publicCalendar.fukuoka||!summary.publicCalendar.janHold||summary.publicCalendar.janHoldLinks||summary.publicCalendar.fukuokaLinks||!summary.publicCalendar.jan16||!summary.publicCalendar.jan17||!summary.publicCalendar.korea||summary.publicCalendar.koreaLinks||summary.publicCalendar.overseasOutlook!==2))issues.push("Public calendar dates, month navigation or tentative payment safety regression");
        if(path==="/ja/international/rizehope-japan-2027"&&(!summary.festivalPaths||!summary.festivalPaths.sponsor||!summary.festivalPaths.vendor||!summary.festivalPaths.dance||!summary.festivalPaths.goods||!summary.festivalPaths.spectators||summary.festivalPaths.inquiryPayments!==0||!summary.festivalPaths.domestic||!summary.festivalPaths.individual||!summary.festivalPaths.conditional))issues.push("Festival inquiry/payment pathway regression");
        if(path==="/backbone/chiba"){
          const text=await page.locator("main").innerText();
          if(summary.h1!==1||!text.includes("2027年2月21日")||!text.includes("神崎町立神崎中学校体育館")||!text.includes("6,600")||!text.includes("正式申込・決済は準備中"))issues.push("Chiba event identity or disabled-payment state");
          if(await page.locator('form, a[href^="https://buy.stripe.com/"], a[href^="https://checkout.stripe.com/"]').count())issues.push("Chiba checkout exposed without release approval");
          if(await page.locator('.chiba-sticky a[href="#entry"]').count()!==1)issues.push("Chiba sticky entry link");
          const motion=page.getByRole("button",{name:"モーションを停止",exact:true});
          if(await motion.count()===1){await motion.click();if(await page.getByRole("button",{name:"モーションを再生",exact:true}).count()!==1)issues.push("Chiba motion pause failed");}
          if(await page.getByRole("button",{name:"▶ BEATを再生",exact:true}).count()!==1)issues.push("Chiba sound control absent");
        }
        if(path==="/backbone"){
          const text=await page.locator("body").innerText();
          if(!text.includes("2027年2月21日")||text.includes("2026.10.25"))issues.push("BACKBONE stale featured event");
        }
        if(leagueRoutes.includes(path)){
          const form=page.locator('#entry a[href="https://form.jotform.com/263378275104055"]');
          const open=Date.now()<Date.parse("2027-01-24T09:00:00+09:00");
          const formCount=await form.count();
          if(summary.h1!==1||await page.locator("#entry").count()!==1||formCount!==(open?1:0))issues.push("Chiba league registration state or heading regression");
          if(await page.locator('#entry a[href^="https://buy.stripe.com/"],#entry a[href^="https://book.stripe.com/"],#entry a[href^="/api/commerce/checkout"]').count())issues.push("Chiba league unapproved direct payment link");
          if(open&&formCount===1&&(await form.boundingBox())?.height<44)issues.push("Chiba league form touch target");
        }
        if(summary.tentativeCtas)issues.push("tentative event incorrectly labelled as application");
        if(screenshotDir&&["desktop","mobile"].includes(device)&&focusedRoutes.includes(path)&&response?.status()===200){
          const name=path.slice(1).replaceAll("/","-")||"home";
          await page.screenshot({path:resolve(screenshotDir,device+"-"+name+".png"),fullPage:true,animations:"disabled"});
        }
        results.push({device,path,status:response?.status(),...summary,ux,errors,issues});
      }catch(error){results.push({device,path,issues:[String(error).slice(0,400)]})}
      finally{await page.close();}
    }
    await context.close();
  }
}finally{await browser.close();}
const failures=results.filter(r=>r.issues.length);
console.log(JSON.stringify({checked:results.length,failed:failures.length,failures,metadataWarnings:results.filter(r=>!r.canonical).map(r=>({device:r.device,path:r.path})),results},null,2));
if(failures.length)process.exitCode=1;
// Separately visit every discovered public sitemap URL and safe internal link.
// Browser rendering remains a distinct, targeted responsive audit. No checkout,
// external navigation, auth callback, form submission or production mutation.
const crawl=spawnSync(process.execPath,["audit/public-links/check.mjs","--base",base.origin,"--offline-fixture"],{encoding:"utf8",timeout:240000,maxBuffer:16*1024*1024});
console.log("FULL PUBLIC URL AUDIT");
if(crawl.stderr)console.error(crawl.stderr);
if(crawl.stdout)console.log(crawl.stdout);
if(crawl.error||crawl.status!==0){console.error(crawl.error?.message||"Public URL crawl failed");process.exitCode=1;}
