import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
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
