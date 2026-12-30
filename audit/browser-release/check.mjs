import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { mkdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
const { chromium } = await import(pathToFileURL(resolve(process.env.RBA_BROWSER_MODULE)).href);
const base = new URL("http://127.0.0.1:3100");
const locales = ["", "/ja", "/zh-tw", "/ko"];
const leagueRoutes=locales.map(l=>l+"/events/chiba-development-league-2027-01-24");
const malayRoutes=["/ms","/ms/about","/ms/opportunities","/ms/schedule","/ms/services","/ms/payments","/ms/international","/ms/international/japan-experience","/ms/international/rizehope-japan-2027","/ms/partners","/ms/policies","/ms/contact"];
const newLanguageRoutes=["/registration","/ja/registration","/zh-tw/registration","/ko/registration","/ms/registration","/d-hub/coaches","/d-hub/players","/zh-tw/d-hub/coaches","/zh-tw/d-hub/players","/ko/d-hub/coaches","/ko/d-hub/players","/ms/d-hub","/ms/d-hub/coaches","/ms/d-hub/players"];
const routes = [
  ...newLanguageRoutes,
  ...leagueRoutes,
  ...malayRoutes,
  "/payments","/services","/saga",
  ...locales.flatMap(l=>[l||"/",l+"/international",l+"/international/japan-experience",l+"/international/partner-with-us",l+"/international/academy-partnership",l+"/international/japan-court-exchange",l+"/schedule",l+"/opportunities",l+"/my-homecourt"]),
  "/ja/rtb","/ja/rtb/sendai","/ja/rtb/pricing","/ja/rtb/reserve","/ja/rtb/membership","/ja/rtb/payment","/ja/rtb/account","/ja/rtb/staff-console","/ja/rtb/privacy",
  "/backbone","/backbone/chiba","/ja/clinic-request","/ja/d-hub","/ja/d-hub/coaches","/d-hub","/ja/united","/ja/store","/ja/payments",
  "/ja/my-homecourt/fukuoka-u13-2027","/ja/events/aichi-clinic-2027",
  "/ja/events/kagoshima-clinic-2026-11-29","/international/rizehope-japan-2027","/ja/saga","/ja/international/rizehope-japan-2027",
  "/ja/events/sendai-clinic-2027-01-04"
];
const focusedRoutes=["/backbone","/backbone/chiba","/ja/rtb","/ja/rtb/sendai","/ja/rtb/pricing","/ja/rtb/reserve","/ja/rtb/membership","/ja/rtb/payment","/ja/rtb/account","/ja/rtb/staff-console","/ja","/ja/international","/ja/international/japan-experience","/ja/schedule","/ja/opportunities","/ja/d-hub","/ja/d-hub/coaches","/d-hub","/ja/saga","/ja/international/rizehope-japan-2027"];
focusedRoutes.push(...newLanguageRoutes,...leagueRoutes,...malayRoutes,"/","/schedule","/payments","/services","/saga","/ja/events/sendai-clinic-2027-01-04");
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
        const navigationStartedAt=Date.now();
        const response=await page.goto(new URL(path,base).href,{waitUntil:"domcontentloaded",timeout:45000});
        await page.evaluate(()=>document.fonts.ready);
        let pickerPassed=true;
        if(path==="/ja/saga"){
          const picker=page.locator('[data-event-picker="saga"]');
          // Last offer starts 2026-12-29 at 13:00 JST; registration closes one hour before.
          // After closure, audit absence of purchase paths rather than clicking expired offers.
          const sagaClosed=Date.now()>=Date.parse("2026-12-29T12:00:00+09:00");
          if(sagaClosed){
            const event=page.locator('#next');
            const entry=event.locator('#entry');
            const forbidden=event.locator('a[href*="263273659493066"],a[href*="stripe.com"],form[action*="/api/clinics/saga-winter-20261228/checkout"],[data-selected-application]');
            pickerPassed=await event.count()===1
              && await entry.count()===1
              && await picker.count()===0
              && (await entry.innerText()).includes("新規受付は終了しました")
              && await forbidden.count()===0
              && await entry.locator('a[href^="https://lin.ee/"]').count()>0;
          }else{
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
        }
        const summary=await page.evaluate(()=>{
          const width=document.documentElement.clientWidth;
          const entry=document.querySelector('nav[data-home-entry="primary"]');
          const pathways=document.querySelector('[aria-labelledby="international-intents"]');
          const visit=document.querySelector('[aria-labelledby="japan-experience-hub"]');
          const calendar=document.querySelector('[aria-label="開催日順のイベント一覧"]');
          const publicCalendar=location.pathname==="/ja/schedule"?{monthLinks:document.querySelectorAll('nav[aria-label="月別開催日程"] a').length,monthTargets:[...document.querySelectorAll('nav[aria-label="月別開催日程"] a')].map(a=>a.getAttribute("href")),monthSections:[...document.querySelectorAll('section[id^="month-"]')].map(s=>"#"+s.id),fukuoka:!!document.querySelector('#event-fukuoka-dec27-2026'),janHold:!!document.querySelector('#event-jan16-17-clinic-hold'),korea:!!document.querySelector('#event-korea-iyibs-2027'),koreaLinks:document.querySelectorAll('#event-korea-iyibs-2027 a').length,annualBoards:document.querySelectorAll('#annual-domestic-2027,#annual-global-2027').length,annualDiagrams:document.querySelectorAll('#annual-plan-2027 svg[role="img"][aria-label]').length,annualCancelled:document.querySelector('#annual-global-2027')?.textContent.includes("韓国・仁川 IYIBS 2027：RBAは不参加")??false,annualLegends:document.querySelectorAll('#annual-plan-2027 [aria-label="開催状況の凡例"]').length,annualUnsafeLinks:document.querySelectorAll('#annual-plan-2027 a[href*="stripe.com"],#annual-plan-2027 a[href*="jotform.com"],#annual-plan-2027 form').length,annualBrokenAnchors:[...document.querySelectorAll('#annual-plan-2027 a[href^="#"]')].filter(a=>!document.getElementById(a.getAttribute("href").slice(1))).length,annualShortTargets:[...document.querySelectorAll('#annual-plan-2027 a')].filter(a=>a.getBoundingClientRect().height<44).length,overseasOutlook:document.querySelectorAll('[aria-label="海外チーム受入の調整状況"] article').length,janHoldLinks:document.querySelectorAll('#event-jan16-17-clinic-hold a').length,fukuokaLinks:document.querySelectorAll('#event-fukuoka-dec27-2026 a').length,jan16:!!document.querySelector('a[aria-label^="2027-01-16 "][href="#event-jan16-17-clinic-hold"]'),jan17:!!document.querySelector('a[aria-label^="2027-01-17 "][href="#event-jan16-17-clinic-hold"]')}:null;
          const englishAnnual=location.pathname==="/schedule"?{boards:document.querySelectorAll('#annual-domestic-2027,#annual-global-2027').length,diagrams:document.querySelectorAll('#annual-plan-2027 svg[role="img"][aria-label]').length,legends:document.querySelectorAll('#annual-plan-2027 [aria-label="Programme status legend"]').length,cancelled:document.querySelector('[data-cancelled-programme="korea-iyibs-2027"]')?.textContent.includes("RBA will not participate")??false,activeKorea:!!document.querySelector('#official-programmes #korea-iyibs-2027'),unsafe:document.querySelectorAll('#annual-plan-2027 a[href*="stripe.com"],#annual-plan-2027 a[href*="jotform.com"],#annual-plan-2027 form').length,brokenAnchors:[...document.querySelectorAll('#annual-plan-2027 a[href^="#"]')].filter(a=>!document.getElementById(a.getAttribute("href").slice(1))).length,shortTargets:[...document.querySelectorAll('#annual-plan-2027 a')].filter(a=>a.getBoundingClientRect().height<44).length,languageLeaks:/[\u3040-\u30ff\u3400-\u9fff]/u.test(document.querySelector('#annual-plan-2027')?.textContent??"")}:null;
          const chineseAnnual=location.pathname==="/zh-tw/schedule"?{boards:document.querySelectorAll('#zh-hant-domestic,#zh-hant-global,#zh-hans-domestic,#zh-hans-global').length,diagrams:document.querySelectorAll('#annual-plan-2027 svg[role="img"][aria-label]').length,traditional:!!document.querySelector('#annual-plan-2027 [lang="zh-Hant"]'),simplified:!!document.querySelector('#annual-plan-2027 [lang="zh-Hans"]'),cancelled:document.querySelector('#zh-hant-global')?.textContent.includes("RBA確定不參賽")&&document.querySelector('#zh-hans-global')?.textContent.includes("RBA确定不参赛"),unsafe:document.querySelectorAll('#annual-plan-2027 a[href*="stripe.com"],#annual-plan-2027 a[href*="jotform.com"],#annual-plan-2027 form').length,brokenAnchors:[...document.querySelectorAll('#annual-plan-2027 a[href^="#"]')].filter(a=>!document.getElementById(a.getAttribute("href").slice(1))).length,shortTargets:[...document.querySelectorAll('#annual-plan-2027 a')].filter(a=>a.getClientRects().length&&a.getBoundingClientRect().height<44).length}:null;
          const eventRoot=document.querySelector(location.pathname==="/ja/saga"?"#next":location.pathname==="/ja/international/rizehope-japan-2027"?"#choose":".event-registration-none");
          const eventPayments=[...document.querySelectorAll('a[href^="https://buy.stripe.com/"]')].filter(a=>a.getClientRects().length>0);
          const eventEntry=document.querySelector("#entry");
          const eventHistory=document.querySelector("#regional-information");
          const eventChoice=[...document.querySelectorAll('#choose a[href^="#"]')];
          const festivalPaths=location.pathname==="/ja/international/rizehope-japan-2027"?{sponsor:!!document.querySelector('#partners a[href="https://form.jotform.com/263222129730046"]'),vendor:!!document.querySelector('#vendors a[href="https://form.jotform.com/263334944010046"]'),dance:!!document.querySelector('#performance a[href="https://form.jotform.com/263334797237063"]'),goods:!!document.querySelector('#goods a[href="https://form.jotform.com/263334807284057"]'),spectators:!!document.querySelector('#spectators'),inquiryPayments:document.querySelectorAll('#partners a[href^="https://buy.stripe.com/"],#performance a[href^="https://buy.stripe.com/"],#goods a[href^="https://buy.stripe.com/"],#spectators a[href^="https://buy.stripe.com/"]').length,domestic:[...document.querySelectorAll('#domestic a[href="https://form.jotform.com/263223566035050"]')].some(a=>a.getBoundingClientRect().height>=44)&&!document.querySelector('#domestic a[href*="stripe.com"]')&&document.querySelector("#domestic")?.textContent.includes("申込確認番号付きの個別前金案内")&&document.querySelector("#domestic")?.textContent.includes("前金33,000円は必須"),individual:[...document.querySelectorAll('#individual a[href="https://form.jotform.com/263243952545057"]')].some(a=>a.getBoundingClientRect().height>=44)&&!document.querySelector('#individual a[href*="stripe.com"]')&&document.querySelector("#individual")?.textContent.includes("希望登録時に支払いは不要"),conditional:document.querySelector("#choose")?.innerText.includes("前金は仮受付")&&document.querySelector("#individual")?.textContent.includes("前金全額返金")&&document.querySelector("#domestic")?.textContent.includes("前金全額返金")}:null;
          const linkSizes=el=>el?[...el.querySelectorAll("a")].map(a=>Math.round(a.getBoundingClientRect().height)):[];
          const statusCards=[...(calendar?.querySelectorAll("article")??[]),...document.querySelectorAll(".opportunity-page article")];
          const tentativeCtas=statusCards.filter(a=>/開催調整中|無料参加希望|無料意向|条件付き受付/.test(a.innerText)).filter(a=>a.querySelector("a")?.innerText.includes("詳細・申込へ")).length;
          return {title:document.title,h1:document.querySelectorAll("h1").length,bodyChars:document.body.innerText.trim().length,scrollWidth:document.documentElement.scrollWidth,width,
            canonical:document.querySelector('link[rel="canonical"]')?.getAttribute("href")??null,
            brokenImages:[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.currentSrc.startsWith(location.origin)).length,
            links:document.querySelectorAll("a[href]").length,
            entryCount:entry?.querySelectorAll("a").length??null, entryColumns:entry?getComputedStyle(entry).gridTemplateColumns.split(" ").length:null, entrySizes:linkSizes(entry),
            pathwayCount:pathways?.querySelectorAll("a").length??null, pathwaysBeforeVisit:pathways&&visit?Boolean(pathways.compareDocumentPosition(visit)&Node.DOCUMENT_POSITION_FOLLOWING):null, pathwaySizes:linkSizes(pathways), tentativeCtas,publicCalendar,englishAnnual,chineseAnnual,festivalPaths,eventRoot:!!eventRoot,eventPayments:eventPayments.length,eventPaymentSizes:eventPayments.map(a=>Math.round(a.getBoundingClientRect().height)),eventEntryBeforeHistory:!!eventEntry&&!!eventHistory&&Boolean(eventEntry.compareDocumentPosition(eventHistory)&Node.DOCUMENT_POSITION_FOLLOWING),eventHistoryClosed:!!eventHistory&&!eventHistory.open,eventChoiceCount:eventChoice.length,eventChoiceSizes:eventChoice.map(a=>Math.round(a.getBoundingClientRect().height))};
        });
        const issues=[];
        if(!response||response.status()!==200)issues.push("HTTP "+response?.status());
        if(!summary.title||!summary.h1||summary.bodyChars<100)issues.push("missing visible content");
        if(summary.scrollWidth>summary.width+4)issues.push("horizontal overflow");
        if(summary.brokenImages)issues.push("broken local images");
        if(path==="/saga"&&(summary.h1!==1||summary.eventPayments!==0||await page.locator('form[action="/api/clinics/saga-winter-20261228/checkout"]').count()))issues.push("English Saga offline gate regression");
        if(["/","/schedule","/payments"].includes(path)){
          if(summary.h1!==1||summary.eventPayments!==0||await page.locator('main a[href^="https://book.stripe.com/"],main a[href^="/api/commerce/checkout"]').count())issues.push("English discovery exposes direct payment or heading regression");
          if(path==="/"&&(summary.entryCount!==7||summary.entrySizes.some(h=>h<48)))issues.push("English primary navigation regression");
          if(await page.locator('[data-entry-state="information"] a,[data-entry-state="closed"] a').count())issues.push("English informational event exposes an application action");
        }
        if(newLanguageRoutes.includes(path)){
          if(summary.h1!==1||await page.locator('a[href^="https://buy.stripe.com/"],a[href^="https://book.stripe.com/"],a[href^="https://square.link/"]').count())issues.push("Localized public heading or direct payment regression");
          if(path.startsWith("/ms/")&&(await page.locator("html").getAttribute("lang")!=="ms"||response?.headers()["content-language"]!=="ms"))issues.push("Localized Malay language regression");
          if(path.startsWith("/zh-tw/")&&(await page.locator("html").getAttribute("lang"))!=="zh-Hant-TW")issues.push("Traditional Chinese language regression");
        }
        if(malayRoutes.includes(path)){
          if(summary.h1!==1||await page.locator("html").getAttribute("lang")!=="ms"||response?.headers()["content-language"]!=="ms")issues.push("Malay language or document heading regression");
          if(summary.eventPayments!==0||await page.locator('form, a[href^="https://book.stripe.com/"], a[href^="https://checkout.stripe.com/"]').count())issues.push("Malay summary exposed an unreviewed direct payment");
          if(await page.locator('nav[aria-label="Pilihan bahasa"] a').count()!==5)issues.push("Malay five-language selector");
          if(await page.locator('nav[aria-label="Pilihan bahasa"] a[href="/ms"][aria-current="true"]').count()!==1)issues.push("Malay language selection");
        }
        if(errors.length)issues.push("client runtime error");
        if(path.startsWith("/ja/rtb")&&summary.eventPayments!==0)issues.push("RTB checkout exposed in anonymous offline audit");
        if(path==="/ja"&&await page.locator('nav[data-home-entry="primary"] a').first().getAttribute("href")!=="/ja/registration#pay-entry")issues.push("homepage checkout shortcut missing");
        if(path==="/ja/events/sendai-clinic-2027-01-04"){
          // Local render only. Do not visit Stripe or create Checkout Sessions.
          const prefix="https://buy.stripe.com/";
          const offers=[
            ["10:00","bJeaEZ7ef4fi0Il1NZ7ER0o","6oUeVfcyzh248aN0JV7ER0s"],
            ["10:00","28EcN7dCD7ru4YBdwH7ER0l","aFa8wRdCDdPS76Jboz7ER0p"],
            ["12:30","4gM00lgOP4fi1Mp3W77ER0m","3cI8wR0PRcLO8aN2S37ER0q"],
            ["15:00","14A3cxaqrh242Qt2S37ER0n","5kQdRbcyz3be1Mpakv7ER0r"]
          ];
          const expected=t=>offers.flatMap(([time,normal,early])=>
            t<Date.parse(`2027-01-04T${time}:00+09:00`)?
              (t<Date.parse("2027-01-01T00:00:00+09:00")?[prefix+normal,prefix+early]:[prefix+normal]):[]).sort();
          const entry=page.locator("#entry");
          const actual=(await entry.locator('a[href*="stripe.com"]').evaluateAll(es=>es.map(e=>e.getAttribute("href")))).sort();
          // Accept either complete boundary state if navigation crosses the deadline.
          const observedAt=Date.now();
          const equal=arr=>JSON.stringify(arr)===JSON.stringify(actual);
          if(await entry.count()!==1||(!equal(expected(navigationStartedAt))&&!equal(expected(observedAt)))){
            issues.push("Sendai checkout URL set or JST cutoff regression");
          }
          if(await entry.locator("form").count())issues.push("Sendai unexpected separate checkout form");
          if(!(await entry.innerText()).includes("各部15名"))issues.push("Sendai shared capacity disclosure missing");
        }
        if(/^\/(?:ja\/|zh-tw\/|ko\/|ms\/)?registration$/.test(path)){
          const quick=page.locator("#pay-entry");
          if(await quick.count()!==1)issues.push("payment-first directory missing");
          const cards=await quick.locator("article[data-programme-id]").evaluateAll(es=>es.map(e=>({id:e.getAttribute("data-programme-id"),kind:e.getAttribute("data-payment-kind"),href:e.querySelector("a")?.getAttribute("href"),height:e.querySelector("a")?.getBoundingClientRect().height??0})));
          if(new Set(cards.map(c=>c.id)).size!==cards.length||cards.some(c=>!c.href?.startsWith("/ja/")||c.height<48))issues.push("payment-first route or touch-target regression");
          if(cards.some(c=>c.kind==="integrated"&&!["nago","shizugawa","miyako-jan23","shinshun-sc-2027","sendai-jan4-2027"].includes(c.id)))issues.push("unapproved integrated payment route");
          if(cards.some(c=>c.id==="shinshun-sc-2027"&&(c.kind!=="integrated"||c.href!=="/ja/events/shinshun-sc-clinic-2027#entry")))issues.push("incorrect Shinshun S&C registration handoff");
          if(cards.some(c=>c.id==="sendai-jan4-2027"&&(c.kind!=="integrated"||c.href!=="/ja/events/sendai-clinic-2027-01-04#entry")))issues.push("incorrect Sendai January 4 registration handoff");
          if(path==="/ja/registration"){
            const end=Date.parse("2027-01-04T15:00:00+09:00");
            const count=cards.filter(c=>c.id==="sendai-jan4-2027").length;
            if(count!==Number(navigationStartedAt<end)&&count!==Number(Date.now()<end))issues.push("Sendai January 4 directory visibility regression");
          }
          if(cards.some(c=>c.id==="miyako-jan23"&&(c.kind!=="integrated"||c.href!=="/ja/events/miyako-clinic-2027#entry")))issues.push("incorrect Miyako registration handoff");
          if(cards.some(c=>c.id==="shizugawa"&&c.href!=="/ja/events/shizugawa-united-2027/payment?programme=shizugawa"))issues.push("incorrect Shizugawa payment handoff");
          if(await page.locator('#pay-entry a[href*="stripe.com"],#pay-entry form').count())issues.push("payment directory bypasses guarded official destinations");
        }
        if(path==="/ja"&&(summary.entryCount!==7||summary.entryColumns!==(viewport.width<=340?1:viewport.width<=700?2:3)||summary.entrySizes.some(h=>h<48)))issues.push("homepage choice grid or touch target regression");
        if(/^(?:\/(?:ja|zh-tw|ko))?\/international$/.test(path)&&(summary.pathwayCount!==5||!summary.pathwaysBeforeVisit||summary.pathwaySizes.some(h=>h<48)))issues.push("international pathway order or touch target regression");
        if(path==="/ja/saga"&&(summary.h1!==1||!summary.eventRoot||!pickerPassed||summary.eventPayments!==0||summary.eventPaymentSizes.some(h=>h<44)||!summary.eventEntryBeforeHistory||!summary.eventHistoryClosed))issues.push("Saga event-first registration layout or touch target regression");
        if(path==="/ja/international/rizehope-japan-2027"&&(summary.h1!==1||!summary.eventRoot||summary.eventPayments!==0||summary.eventPaymentSizes.some(h=>h<44)||summary.eventChoiceCount!==3||summary.eventChoiceSizes.some(h=>h<44)))issues.push("RIZEHOPE audience navigation or payment touch target regression");
        if(path==="/ja/schedule"){
          const calendar=summary.publicCalendar;
          const pastFukuoka=t=>t>=Date.parse("2026-12-28T00:00:00+09:00");
          const fukuokaVisible=calendar&&(calendar.fukuoka===!pastFukuoka(navigationStartedAt)||calendar.fukuoka===!pastFukuoka(Date.now()));
          const validMonths=calendar&&calendar.monthLinks===calendar.monthSections.length&&new Set(calendar.monthTargets).size===calendar.monthTargets.length&&calendar.monthTargets.every(h=>calendar.monthSections.includes(h));
          const janHoldPast=Date.now()>=Date.parse("2027-01-18T00:00:00+09:00");
          const januaryWindow=Date.now()<Date.parse("2027-02-01T00:00:00+09:00");
          const februaryWindow=Date.now()<Date.parse("2027-03-01T00:00:00+09:00");
          const aprilWindow=Date.now()<Date.parse("2027-05-01T00:00:00+09:00");
          const requiredMonths=[...(januaryWindow?["#month-2027-01"]:[]),...(februaryWindow?["#month-2027-02"]:[]),...(Date.now()<Date.parse("2027-04-01T00:00:00+09:00")?["#month-2027-03"]:[]),...(aprilWindow?["#month-2027-04"]:[])];
          if(!calendar||!validMonths||!requiredMonths.every(m=>calendar.monthTargets.includes(m))||!fukuokaVisible||(!janHoldPast&&(!calendar.janHold||!calendar.jan16||!calendar.jan17))||calendar.janHoldLinks||calendar.fukuokaLinks||calendar.korea||calendar.koreaLinks||(januaryWindow&&calendar.overseasOutlook!==2))issues.push("Public calendar dates, month navigation or tentative payment safety regression");
        }
        if(path==="/ja/schedule"&&(!summary.publicCalendar||summary.publicCalendar.annualBoards!==2||summary.publicCalendar.annualDiagrams!==2||!summary.publicCalendar.annualCancelled||summary.publicCalendar.annualLegends!==2||summary.publicCalendar.annualUnsafeLinks||summary.publicCalendar.annualBrokenAnchors||summary.publicCalendar.annualShortTargets))issues.push("Annual roadmap cancellation, diagram, legend, anchor or touch-target regression");
        if(path==="/schedule"&&(!summary.englishAnnual||summary.englishAnnual.boards!==2||summary.englishAnnual.diagrams!==2||summary.englishAnnual.legends!==2||!summary.englishAnnual.cancelled||summary.englishAnnual.activeKorea||summary.englishAnnual.unsafe||summary.englishAnnual.brokenAnchors||summary.englishAnnual.shortTargets||summary.englishAnnual.languageLeaks))issues.push("English annual roadmap language, cancellation, diagram, anchor or payment-safety regression");
        if(path==="/zh-tw/schedule"&&(!summary.chineseAnnual||summary.chineseAnnual.boards!==4||summary.chineseAnnual.diagrams!==4||!summary.chineseAnnual.traditional||!summary.chineseAnnual.simplified||!summary.chineseAnnual.cancelled||summary.chineseAnnual.unsafe||summary.chineseAnnual.brokenAnchors||summary.chineseAnnual.shortTargets))issues.push("Chinese annual roadmap script, cancellation, diagram, anchor or payment-safety regression");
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
        results.push({device,path,status:response?.status(),...summary,errors,issues});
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
