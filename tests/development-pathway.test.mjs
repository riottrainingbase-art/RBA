import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {forecastDevelopment,cohortRate} from "../lib/continuous-development-model.ts";
const read=(path)=>fs.readFileSync(new URL("../"+path,import.meta.url),"utf8");
const source=read("components/development-pathway.tsx");
const services=read("app/ja/services/page.tsx");
const advanced=read("app/ja/services/advanced/page.tsx");
const home=read("components/simple-japanese-home.tsx");
test("all six audiences and official routes are represented",()=>{
 const ids=[...source.matchAll(/id: "([a-z]+)", label:/g)].map(m=>m[1]);
 assert.deepEqual(ids,["player","coach","team","region","global","partner"]);
 for(const url of ["/ja/development","/ja/my-homecourt","/ja/d-hub","/ja/team-development","/ja/clinic-request","/ja/development-projects","/ja/international/japan-court-exchange","/ja/international","/ja/support","/ja/partners"])assert.ok(source.includes('"'+url+'"'),url);
});
test("selector uses accessible radio controls, no payments or data persistence",()=>{
 assert.match(source,/type="radio"/);assert.match(source,/aria-live="polite"/);
 for(const forbidden of ["localStorage","sessionStorage","fetch(","buy.stripe.com","api/checkout","<form"])assert.ok(!source.includes(forbidden),forbidden);
 assert.ok(source.includes("契約・課金・参加枠の確保は発生しません"));
});
test("homepage to service navigation and proposal anchors are connected",()=>{
 assert.ok(services.includes("<DevelopmentPathway />"));
 assert.ok(home.includes('href="/ja/services#development-pathway"'));
 assert.ok(source.includes('id="development-pathway"'));
 assert.ok(advanced.includes('id={item.id}'));
 assert.ok(advanced.includes('id="pilot"'));
});
test("pilot is a conditional service model, with no outcomes or collection guaranteed",()=>{
 for(const marker of ["個別見積モデル","契約で合意してから提供","選抜・進学の結果は保証しません","閲覧権限","解約条件"])assert.ok(advanced.includes(marker),marker);
 assert.ok(advanced.includes("新プランの自動課金・決済リンクは公開していません。"));
});

test("existing team model and 90-day option are mutually discoverable",()=>{
 const domestic=read("components/domestic-growth.tsx");
 assert.ok(domestic.includes('href="/ja/services/advanced#pilot"'));
 assert.ok(domestic.includes("3回の訪問が必須ではなく"));
 assert.ok(advanced.includes('href="/ja/team-development"'));
 assert.ok(advanced.includes('href="/ja/family-basketball"'));
});
test("pathway does not duplicate mutable prices or suggest duplicate subscription",()=>{
 for(const price of ["3,300円","33,000円","11,000円"])assert.ok(!source.includes(price),price);
 assert.ok(advanced.includes("既存契約の再決済は不要です"));
 assert.ok(!advanced.includes("Stripe会員とは別サービスです"));
 assert.ok(source.includes("固定CTA識別子"));
});
test("growth addendum preserves current operational and release gates",()=>{
 const doc=read("docs/master-protocol-growth-addendum-2026-12-09.md");
 for(const phrase of ["原本を置換しない","二重計上しない","強制マージを禁止","毎時決済受付照合との担当分離","代表の公開承認","本番公開 | HOLD"])assert.ok(doc.includes(phrase),phrase);
});

test("BACKBONE connects learning themes to existing growth tools without new intake",()=>{
 const b=read("app/backbone/backbone-experience.tsx");
 const start=b.indexOf('id="development-cycle"');
 const end=b.indexOf('id="next-chiba"',start);
 assert.ok(start>=0&&end>start);
 const section=b.slice(start,end);
 for(const marker of ["PERCEPTION","DECISION","ADVANTAGE","EXECUTION","COMPETITION","REFLECTION","/ja/development-projects","/ja/homecourt-plus","年間参加契約","公開ランキング"])assert.ok(section.includes(marker),marker);
 for(const blocked of ["stripe.com","<form","localStorage","sessionStorage"])assert.ok(!section.includes(blocked),blocked);
 const plus=read("components/homecourt-plus-page.tsx");
 assert.ok(plus.includes("得点や順位で子どもを比較するためではなく"));
});

test("PLUS positions existing learning tools around customer needs and optional court practice",()=>{
 const plus=read("components/homecourt-plus-page.tsx");
 const start=plus.indexOf('id="development-needs"');
 const end=plus.indexOf('<section className="hc-plus-method section-pad">',start);
 assert.ok(start>=0&&end>start);
 const section=plus.slice(start,end);
 for(const phrase of ["PLAYERS / 選手","FAMILIES / 保護者","COACHES / 指導者","別契約のD-HUB","/ja/opportunities","月額会費に含まれない別プログラム","加入は一般参加の条件ではありません","個別動画添削・個別面談","保証はありません"])assert.ok(section.includes(phrase),phrase);
 for(const forbidden of ["stripe.com","/api/checkout","<form","localStorage","sessionStorage"])assert.ok(!section.includes(forbidden),forbidden);
 for(const phrase of ["¥3,300","税込・月額","解約後も利用期間までは使えます","/ja/my-homecourt/app/plus"])assert.ok(plus.includes(phrase),phrase);
 assert.ok(read("app/ja/opportunities/page.tsx"));
});
test("continuous-development protocol is additive, bounded and preserves release holds",()=>{
 const doc=read("docs/master-protocol-growth-addendum-2026-12-09.md");
 for(const phrase of ["凍結を解除しない","非会員の締め出し","無制限対応を約束しない","月額2,000円（税別）は検討用仮説","有効有料会員100/300/500/1,000名","未取得の数値をゼロにしない","CD-06","公開HOLD"])assert.ok(doc.includes(phrase),phrase);
});

test("existing clinic and PLUS routes connect both ways without forced membership",()=>{
 const plus=read("components/homecourt-plus-page.tsx"),domestic=read("components/domestic-growth.tsx");
 const next=plus.slice(plus.indexOf('id="next-action"'),plus.indexOf('<section className="hc-plus-terms'));
 for(const phrase of ["/ja/my-homecourt/guide","/ja/my-homecourt","/ja/clinic-interest","再購入せず","各企画の正式案内","結果は保証しません"])assert.ok(next.includes(phrase),phrase);
 const loop=domestic.slice(domestic.indexOf('id="clinic-learning-loop"'),domestic.indexOf('<section className="dg-section"><h2>開催希望について'));
 for(const phrase of ["/ja/my-homecourt/guide","/ja/homecourt-plus","一般参加に加入は不要","無料RBA IDは任意","別契約"])assert.ok(loop.includes(phrase),phrase);
 for(const fragment of [next,loop])for(const forbidden of ["stripe.com","/api/checkout","<form","localStorage","sessionStorage"])assert.ok(!fragment.includes(forbidden),forbidden);
 assert.ok(read("app/ja/my-homecourt/guide/page.tsx"));
 assert.ok(read("app/ja/clinic-interest/page.tsx"));
 assert.ok(read("app/ja/homecourt-plus/page.tsx"));
});
const plan={openingMembers:100,monthlyNew:10,churnBps:500,monthlyFeeJpy:3300,paymentFeeBps:360,monthlyFixedJpy:50000,variableCostPerMemberJpy:100,supportUseBps:2000,requestsPerUser:1,minutesPerRequest:10,monthlyPreparationMinutes:60,monthlyAvailableMinutes:240};
test("forecast separates scenario cash, contribution and capacity; it never authorizes sales",()=>{
 const r=forecastDevelopment(plan);assert.equal(r.calculable,true);
 assert.deepEqual(r.months[0],{month:1,members:105,lost:5,grossJpy:346500,processingJpy:12474,costJpy:60500,contributionBeforeTaxAllocationJpy:273526,supportMinutes:270,capacityOk:false});
 assert.equal(r.months.length,12);
 assert.equal(r.annualGrossJpy,r.months.reduce((sum,m)=>sum+m.grossJpy,0));
 assert.equal(r.capacityOk,false);
 assert.equal(r.commercialAuthorization,false);
});
test("missing, invalid, zero cohort denominator and impossible counts fail closed",()=>{
 for(const patch of [{monthlyFixedJpy:null},{monthlyAvailableMinutes:null},{churnBps:10001},{monthlyFeeJpy:0},{monthlyNew:1.5},{requestsPerUser:-1}]){
  assert.equal(forecastDevelopment({...plan,...patch}).calculable,false);
 }
 assert.equal(cohortRate(null,100),null);
 assert.equal(cohortRate(0,0),null);
 assert.equal(cohortRate(101,100),null);
 assert.equal(cohortRate(0,100),0);
 assert.equal(cohortRate(19,100),1900);
 const zero=forecastDevelopment({...plan,openingMembers:0,monthlyNew:0,supportUseBps:0,monthlyPreparationMinutes:0});
 assert.equal(zero.calculable,true);
 assert.equal(zero.annualGrossJpy,0);
});

test("parent-first copy preserves the existing application and information routes",()=>{
 const landing=read("components/simple-japanese-home.tsx");
 const hero=landing.slice(landing.indexOf("<header"),landing.indexOf("</header>"));
 assert.ok(hero.includes("rbaBrand.philosophy[0]")&&hero.includes("rbaBrand.philosophy[1]"));
 assert.ok(hero.includes("rbaBrand.family.introduction")&&hero.includes("rbaBrand.family.value"));
 assert.ok(read("lib/rba-brand-copy.ts").includes("家庭の負担にも配慮"));
 for(const link of ["#home-programmes","/ja/sendai-school","/ja/coaches","/ja/team-training","/ja/international","/ja/my-homecourt","/ja/partners"])assert.ok(hero.includes('href="'+link+'"'),link);
 const explorer=read("components/opportunity-explorer.tsx");
 assert.ok(explorer.includes("title:rbaBrand.field,lead:rbaBrand.opportunitiesLead"));
 assert.ok(read("lib/rba-brand-copy.ts").includes("参加費、募集状況をご確認ください"));
 assert.ok(explorer.includes('href="#opportunity-list"'));
 assert.ok(explorer.includes("publicProgrammeCatalogue(locale)"));
 assert.ok(explorer.includes("japaneseCalendar()"));
 const doc=read("docs/master-protocol-growth-addendum-2026-12-09.md");
 assert.ok(doc.includes("## I. 保護者向けメッセージと参加導線"));
 assert.ok(doc.includes("個別承認前に現行価格・Stripe・Jotform"));
 assert.ok(doc.includes("公開HOLD"));
});

test("brand identity protocol preserves the legacy signature, palette and commercial gates",()=>{
 const doc=read("docs/master-protocol-growth-addendum-2026-12-09.md");
 const section=doc.slice(doc.indexOf("## J. RBAブランドアイデンティティ"));
 assert.ok(section.startsWith("## J. RBAブランドアイデンティティ"));
 for(const marker of ["育成に、品格を。可能性に、自由を。","THE ART OF DEVELOPMENT.","MORE THAN BASKETBALL.","その可能性に、世界という選択肢を。","子どもの可能性を、今いる環境だけで決めない。","上質な育成を、もっと身近に。","可能性に、国境はない。","学びに、境界線はない。","#121110","#F5F2EA","#E76D30","#B39A62","承認済み原本","4.5:1","44px","現行料金表への自動反映はしない","返金準備金","BR-07","代表の公開承認","公開HOLD"])assert.ok(section.includes(marker),marker);
 assert.ok(read("components/simple-japanese-home.tsx").includes("rbaBrand.signature"));
 assert.ok(read("lib/rba-brand-copy.ts").includes("MORE THAN BASKETBALL."));
 assert.ok(section.includes("全接点へのコード反映・翻訳・商標確認・実画面監査・本番公開を完了したとは扱わない"));
});

test("shared brand copy is connected without replacing eligibility, checkout, or programme data",()=>{
 const b=read("lib/rba-brand-copy.ts");
 for(const marker of ["育成に、品格を。","可能性に、自由を。","その可能性に、世界という選択肢を。","上質な育成を、もっと身近に。","学びに、境界線はない。","可能性に、国境はない。","MORE THAN BASKETBALL."])assert.ok(b.includes(marker),marker);
 for(const forbidden of ["stripe.com","jotform.com","/api/","localStorage","3,300円"])assert.ok(!b.includes(forbidden),forbidden);
 const plus=read("components/homecourt-plus-page.tsx"),domestic=read("components/domestic-growth.tsx"),metadata=read("app/ja/page.tsx");
 assert.ok(plus.includes("rbaBrand.online")&&plus.includes("¥3,300")&&plus.includes("/ja/my-homecourt/app/plus"));
 assert.ok(domestic.includes("kicker:rbaBrand.field")&&domestic.includes("参加申込や予約が成立することはなく、お支払いも不要です。")&&domestic.includes("参加する義務もありません。"));
 assert.equal((metadata.match(/title: rbaBrand.socialTitle/g)||[]).length,2);
 assert.ok(metadata.includes('canonical: "https://riotbasketballacademy.com/ja/"'));
 const doc=read("docs/master-protocol-growth-addendum-2026-12-09.md");
 for(const marker of ["BR-08","BR-09","BR-10","320/390/768/1280px"])assert.ok(doc.includes(marker),marker);
});

test("brand refinement keeps the existing international and partner conditions and mobile CTA",()=>{
 const b=read("lib/rba-brand-copy.ts");
 assert.ok(b.includes("バスケットボール育成｜全国巡回・オンライン・国際交流"));
 const home=read("components/simple-japanese-home.tsx");
 assert.ok(home.includes("rbaBrand.category"));
 const css=read("components/simple-japanese-home.module.css").split("/* Brand protocol J9")[1];
 assert.ok(css);
 for(const marker of ["var(--ink,#121110)","var(--paper,#F5F2EA)","var(--orange,#E76D30)","var(--gold,#B39A62)","min-height:52px","focus-visible","max-width:340px","grid-template-columns:minmax(0,1fr)"])assert.ok(css.includes(marker),marker);
 const intl=read("components/international-platform.tsx"),partner=read("components/sponsor-partner-page.tsx");
 assert.ok(intl.includes("title:rbaBrand.global")&&intl.includes("協議中")&&intl.includes("役割と費用を確認"));
 assert.ok(partner.includes("title:rbaBrand.partner")&&partner.includes("税込11,000円／月")&&partner.includes("263089038431054")&&partner.includes("トップページ掲出は個別契約"));
 const d=read("docs/master-protocol-growth-addendum-2026-12-09.md");
 for(const marker of ["BR-11","BR-12","BR-13","BR-14","翻訳レビュー待ち・公開未承認","Bahasa Melayu","今回の原稿は内部レビュー用","公開HOLD"])assert.ok(d.includes(marker),marker);
});

test("annual outlook separates 12 month editorial plans from authoritative event registration",()=>{
 const annual=read("components/annual-development-outlook.tsx");
 const months=[...annual.matchAll(/\{month:(\d+), area:/g)].map(m=>Number(m[1]));
 assert.deepEqual(months,Array.from({length:12},(_,i)=>i+1));
 for(const marker of ["企画構想・日程未確定","開催確約ではありません","選手の学びのテーマ案","指導者の学びのテーマ案","年間計画への参加義務や一括契約はありません","一般参加に有料会員登録は不要","/ja/clinic-interest","/ja/homecourt-plus",'href="#official-event-calendar"'])assert.ok(annual.includes(marker),marker);
 for(const blocked of ["buy.stripe.com","jotform.com","/api/","<form","720万円","960万円","300万円"])assert.ok(!annual.includes(blocked),blocked);
 const schedule=read("app/ja/schedule/page.tsx");
 assert.ok(schedule.includes("<AnnualDevelopmentOutlook/>")&&schedule.includes('<JapaneseEventCalendar showOngoing showMonthGrid/>')&&schedule.includes('id="official-event-calendar"'));
 for(const p of ["components/simple-japanese-home.tsx","components/opportunity-explorer.tsx"])assert.ok(read(p).includes("/ja/schedule#annual-plan-2027"));
 assert.ok(read("components/annual-development-outlook.module.css").includes("max-width:530px"));
 const doc=read("docs/master-protocol-growth-addendum-2026-12-09.md");
 for(const marker of ["K-01","K-02","K-03","K-04","公開HOLD"])assert.ok(doc.includes(marker));
});

test("annual boards retain official calendar links and cancellation separation",()=>{
 const annual=read("components/annual-development-outlook.tsx");
 for(const marker of ["annual-domestic-2027","annual-global-2027","annual-learning-2027","RegionDiagram","概念図","韓国・仁川 IYIBS 2027：RBAは不参加","ND所属選手向け","開催や参加の確約ではありません","japaneseCalendar()","event.registrationClosed","千葉・神崎 育成キャンプ","同じ企画","見積中"])assert.ok(annual.includes(marker),marker);
 assert.ok(!read("components/japanese-calendar-data.ts").includes('event("korea-iyibs-2027"'));
 assert.ok(read("components/international-platform.tsx").includes("/ja/schedule#annual-global-2027"));
 const css=read("components/annual-development-outlook.module.css");
 for(const marker of [".boardLayout",".planStatus[data-tone=", "max-width:530px","focus-visible"])assert.ok(css.includes(marker),marker);
});

test("English annual plan is tied to canonical catalogue and non-payment entry",()=>{
 const annual=read("components/annual-development-outlook.tsx"),entry=read("components/simple-english-entry.tsx"),intl=read("components/international-platform.tsx"),policy=read("lib/english-entry-policy.ts");
 for(const marker of ["EnglishAnnualDevelopmentOutlook","englishPlanText","publicProgrammeCatalogue(\"en\")","englishCanonicalDate(event)","resolveEnglishEntry(event.id","Programme status legend","RBA will not participate","Planning guide — not a booking confirmation","Twelve months of learning"])assert.ok(annual.includes(marker),marker);
 assert.ok(entry.includes("<EnglishAnnualDevelopmentOutlook/>"));
 for(const link of ["/schedule#annual-domestic-2027","/schedule#annual-global-2027"])assert.ok(entry.includes(link),link);
 assert.ok(intl.includes('href="/schedule#annual-global-2027"'));
 assert.ok(read("components/opportunity-explorer.tsx").includes('href="/schedule#annual-plan-2027"'));
 assert.ok(policy.includes('"korea-iyibs-2027":{state:"closed"'));
 assert.ok(!read("components/public-programme-catalogue.ts").includes('localized("korea-iyibs-2027"'));
 assert.ok(read("audit/browser-release/check.mjs").includes("English annual roadmap language"));
});

test("Chinese annual plan uses the shared inventory, explicit scripts and no new payment routes",()=>{
 const annual=read("components/annual-development-outlook.tsx");
 for(const marker of ["ChineseAnnualDevelopmentOutlook",'publicProgrammeCatalogue("zh-tw")','"zh-Hans":"zh-Hant"',"simplified-chinese-plan","韓國仁川 IYIBS 2027：RBA確定不參賽。","韩国仁川 IYIBS 2027：RBA确定不参赛。","僅限 NEW DIRECTIONS","仅限 NEW DIRECTIONS"])assert.ok(annual.includes(marker),marker);
 const section=annual.slice(annual.indexOf("const chineseTitles:"));
 for(const blocked of ["buy.stripe.com","jotform.com","/api/","<form"])assert.ok(!section.includes(blocked),blocked);
 assert.ok(read("components/localized-schedule.tsx").includes("<ChineseAnnualDevelopmentOutlook/>"));
 for(const p of ["components/localized-home.tsx","components/international-platform.tsx"])assert.ok(read(p).includes("/zh-tw/schedule#simplified-chinese-plan"));
 assert.ok(read("docs/master-protocol-growth-addendum-2026-12-09.md").includes("## Q. 中国語"));
});
