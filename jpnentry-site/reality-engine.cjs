// Scope-first JPNentry intelligence launch. No billing, analytics, or external send.
module.exports = function realityEngine({out,write}) {
 const fs = require("node:fs"), path = require("node:path");
 const read = p => fs.readFileSync(path.join(out,p),"utf8");
 const slug="/post/japan-reality-engine";
 const url="https://www.jpnentry.com"+slug;
 const enquiry="https://form.jotform.com/263644907056059";
 const title="Japan Reality Engine | Evidence, Data and Japan Intelligence | JPNentry";
 const description="Evidence-first Japan business fact checks. Five new intelligence lanes, one free scope enquiry.";
 const exactly=(s,from,to,label)=>{
   const a=s.split(from); if(a.length!==2)throw Error("Reality Engine: expected one "+label);
   return a[0]+to+a[1];
 };
 const body=`<main id="main-content">
 <section class="subhero"><div class="wrap"><p class="eyebrow">JPNENTRY / JAPAN REALITY ENGINE</p><h1>Don't guess Japan.<br><em>Verify it.</em></h1><p class="sublead">Source-backed answers for global businesses. Know what is supported, conflicting or still unconfirmed before you decide.</p><div class="subhero-actions"><a class="btn btn-primary" href="${enquiry}" target="_blank" rel="noopener">REQUEST A FREE SCOPE CHECK ↗</a><a class="btn btn-outline" href="#deliverable">SEE WHAT YOU RECEIVE ↓</a></div></div></section>
 <section class="section"><div class="wrap"><div class="section-head"><div><p class="eyebrow">AVAILABLE FOR SCOPED BUSINESS ENQUIRIES</p><h2>Japan Reality Engine</h2></div><p>One-time desk research. Scope, total price, timing and cancellation/refund terms confirmed in writing before any payment.</p></div><div class="service-grid three">
 <div class="service-card static"><p class="eyebrow">QUICK CHECK / PILOT</p><h3>US$29</h3><p>One defined business question; up to five specific public factual claims. No paid commitment from the enquiry form.</p></div>
 <div class="service-card static"><p class="eyebrow">PRO CHECK / PROPOSED</p><h3>US$99</h3><p>Indicative price for up to twenty claims, subject to feasibility and written agreement.</p></div>
 <div class="service-card static"><p class="eyebrow">BUSINESS / CUSTOM</p><h3>Request scope</h3><p>Recurring research or larger datasets are interest-only until capacity, licensing and terms are confirmed. No subscription charge.</p></div></div></div></section>
 <section class="section method" id="deliverable"><div class="wrap narrow"><h2>What you receive</h2><ul><li>Agreed question and each claim</li><li>Finding and dated public primary-source links where available</li><li>Status: supported, conflicting or unconfirmed</li><li>Evidence gaps, limitations and recommended next verification</li></ul><div class="fine-notice"><strong>Illustrative example</strong><p>Question: Are many businesses in Japan closed during New Year? JNTO provides general business-hours and holiday guidance. Individual operating hours are not confirmed by this example.</p><p><a href="https://faq.japan-travel.jnto.go.jp/en/plan/business-hours-and-holidays/" target="_blank" rel="noopener">Official JNTO guidance ↗</a></p></div></div></section>
 <section class="section"><div class="wrap"><h2>Four additional intelligence lanes</h2><p>Register interest only; these are not yet payable products.</p><div class="service-grid">
 <div class="service-card static"><h3>JAPAN DROP RADAR</h3><p>Public product release and availability signals. Planned US$19–99/mo; no subscription or allocation guarantee.</p></div>
 <div class="service-card static"><h3>JAPAN DATA MARKET</h3><p>Curated public or licensed Japan market data. Indicative US$49–499; rights, coverage and update date agreed first.</p></div>
 <div class="service-card static"><h3>JAPAN NOW</h3><p>Dated general public information briefs. Indicative US$9–49; no individual travel advice, booking, or emergency service.</p></div>
 <div class="service-card static"><h3>JAPAN TEST MARKET</h3><p>Desk research on positioning and public competitors. Indicative US$299–999; no guaranteed respondents, campaigns or sales.</p></div></div></div></section>
 <section class="section method"><div class="wrap narrow"><h2>How it works</h2><ol><li>Free enquiry and acknowledgement.</li><li>Scope and feasibility review.</li><li>Written agreement; separate secure payment instruction if accepted.</li><li>After successful payment is reconciled, source-backed digital delivery on the agreed timeline.</li></ol><p>Not an onsite inspection, stock guarantee, legal, tax, medical or investment opinion, travel arrangement or personal itinerary advice. No private credentials, third-party confidential material, or personal records. Sources may change; findings may be inconclusive.</p><p>See <a href="/legal">privacy and service terms</a> and contact <a href="mailto:jpnentry.sales@gmail.com">jpnentry.sales@gmail.com</a>.</p><a class="btn btn-primary" href="${enquiry}" target="_blank" rel="noopener">SUBMIT A FREE ENQUIRY ↗</a></div></section>
 <section class="section"><div class="wrap narrow"><h2>日本語・中文・한국어</h2><p lang="ja">日本の公開情報に基づく法人向け事実確認。相談無料、範囲・料金・納期を合意した後に決済。他4事業は関心登録のみ。</p><p lang="zh-Hans">日本公开信息核验及市场研究。免费提交需求，确认范围、费用及交付时间后再付款。其他四项服务仅接受意向登记。</p><p lang="zh-Hant">日本公開資訊查證及市場研究。免費提交需求，確認範圍、費用及交付時間後再付款。其餘四項服務僅接受意向登記。</p><p lang="ko">일본 공개 정보 검증 및 시장 조사. 무료 문의 후 범위, 비용 및 납기를 합의한 뒤 결제합니다. 나머지 네 가지 서비스는 관심 등록만 받습니다.</p><p><a href="${enquiry}" class="btn btn-primary" target="_blank" rel="noopener">Free enquiry / 無料相談 / 免费咨询 / 免費諮詢 / 무료 문의 ↗</a></p></div></section></main>`;
 let html=read("about/index.html");
 if(!/<main id="main-content">[\s\S]*?<\/main>/.test(html))throw Error("Reality Engine: current template missing main");
 html=html.replace(/<main id="main-content">[\s\S]*?<\/main>/,body)
  .replace(/<title>[^<]*<\/title>/,"<title>"+title+"</title>")
  .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+description+'">')
  .replace(/<link rel="canonical" href="[^"]*">/,'<link rel="canonical" href="'+url+'">')
  .replace(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="'+title+'">')
  .replace(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="'+description+'">')
  .replace(/<meta property="og:url" content="[^"]*">/,'<meta property="og:url" content="'+url+'">')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,"");
 if(!html.includes('href="'+url+'"')||!html.includes(enquiry))throw Error("Reality Engine: canonical or enquiry missing");
 write("post/japan-reality-engine/index.html",html);
 const teaser='<section class="section"><div class="wrap"><p class="eyebrow">NEW / JAPAN REALITY ENGINE</p><h2>Evidence-first intelligence for global businesses.</h2><p>Quick Check pilot US$29. Four additional research lanes are accepting free interest registrations.</p><a class="btn btn-primary" href="'+slug+'">EXPLORE JAPAN REALITY ENGINE ↗</a></div></section>';
 for(const file of ["blog/index.html","index.html"]){
   const current=read(file);
   if(current.includes(slug))throw Error("Reality Engine: duplicate link in "+file);
   write(file,exactly(current,"</main>",teaser+"</main>",file+" main"));
 }
 const sitemap=read("sitemap.xml");
 if(sitemap.includes(url))throw Error("Reality Engine: duplicate sitemap");
 write("sitemap.xml",exactly(sitemap,"</urlset>","<url><loc>"+url+"</loc></url></urlset>","sitemap"));
 console.log("JPNentry: Reality Engine public enquiry route, no public payment links.");
};
