// Buyer-facing copy and independently verifiable business information.
// Does not change forms, payment logic, commercial terms, domains, or historical content.
module.exports = function commercialTrust({out,write,rfq,mail}) {
  const fs=require("node:fs"), path=require("node:path");
  const read=f=>fs.readFileSync(path.join(out,f),"utf8");
  function replace(html,old,next,tag) {
    if(!html.includes(old)) throw Error("Commercial trust anchor missing: "+tag);
    return html.replace(old,next);
  }
  function edit(file,fn) { const prev=read(file),next=fn(prev); if(next===prev)throw Error("Commercial trust unchanged: "+file); write(file,next); }
  function seo(html,title,description){
    return html.replace(/<title>[^<]*<\/title>/,"<title>"+title+" | JPNentry</title>")
      .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+description+'">')
      .replace(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="'+title+' | JPNentry">')
      .replace(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="'+description+'">');
  }
  const row=(label,value)=>'<div class="trust-row"><strong>'+label+'</strong><span>'+value+'</span></div>';
  const official='<a href="https://www.jpnentry.com/">www.jpnentry.com</a>';
  const email='<a href="mailto:'+mail+'">'+mail+'</a>';
  const formLink=(ja=false)=>'<a href="'+rfq+'" target="_blank" rel="noopener">'+(ja?"無料・非拘束の見積相談":"Free, non-binding RFQ")+'</a>';
  const profile=(ja=false)=>'<section class="section commercial-profile"><div class="wrap commercial-profile-grid"><div><h2>'+(ja?"事業者概要":"Business profile")+'</h2><p>'+(ja?"日本国内の供給経路を確認し、海外の卸・整備・購買事業者の具体的な調達依頼に対応する独立した窓口です。":"An independent Japan-side desk for wholesalers, repair businesses and purchasing teams with specific sourcing requirements.")+'</p><a class="text-link" href="'+(ja?"/ja/trust":"/about")+'">'+(ja?"事業者情報・取引方針":"BUSINESS PROFILE & VERIFICATION")+' ↗</a></div><div class="commercial-profile-data">'+[
    row(ja?"屋号":"Trading name","JPNentry"),row(ja?"事業主":"Proprietor","Masato Nishio / 西尾 優人"),row(ja?"事業形態":"Legal status",ja?"日本の個人事業（法人ではありません）":"Independent sole proprietor based in Japan; not an incorporated company"),row(ja?"公式サイト":"Official website",official),row(ja?"公式メール":"Official email",email),row(ja?"見積相談":"Buyer enquiries",formLink(ja)),row(ja?"取引連携":"Supplier partnerships",'<a href="/partners">'+(ja?"業務提携・調達協力":"Supplier and sourcing partnerships")+'</a>')].join("")+'</div></div></section>';
  const intro=(ja=false)=>'<section class="section commercial-focus"><div class="wrap"><div class="section-head"><div><h2>'+(ja?"入手困難な純正部品こそ、ご相談ください。":"When the usual parts channels come up short.")+'</h2></div><p>'+(ja?"在庫販売ではなく、お客様が必要とする品番を起点にした日本国内の調達確認です。":"Start with the part number you actually need, not a generic inventory catalogue.")+'</p></div><div class="commercial-cards">'+(ja?[
   ["欠品・廃番・代替品番","純正品番、旧品番、後継品番、適合条件を照会します。互換性は根拠を確認し、未確認の代替品は提案しません。"],
   ["複数品番・業販数量","整備工場や部品卸の明細単位のRFQを受付。品番ごとに数量・状態・供給可否・条件を整理します。"],
   ["試験発注から継続調達へ","まずは少量で条件を確認。集約配送や継続供給は供給者の条件と取引採算を確認できた場合にご提案します。"]
  ]:[
   ["Backorders & discontinued references","Tell us the exact OEM number, supersession or availability problem. We check possible Japan-side routes without assuming compatibility."],
   ["Multi-line & wholesale RFQs","Send a list of exact part numbers and quantities. We assess sourceability, condition and terms line by line."],
   ["Trial orders & repeat purchasing","Start with a small buyer-approved order. Consolidation and recurring supply are considered only where supplier and shipping conditions are viable."]
  ]).map(([a,b])=>'<article><h3>'+a+'</h3><p>'+b+'</p></article>').join("")+'</div><div class="execution-actions"><a class="btn btn-primary" href="'+rfq+'" target="_blank" rel="noopener">'+(ja?"純正品番で見積依頼":"REQUEST A PARTS QUOTE")+' ↗</a><a class="text-link" href="/intelligence">'+(ja?"複数品番のRFQを準備（英語）":"BUILD A BUYING BRIEF / CSV TEMPLATE")+' ↗</a></div></div></section>';
  const payment=(ja=false)=>'<div class="fine-notice commercial-payment"><h2>'+(ja?"お支払い前の確認":"Before you pay")+'</h2><p>'+(ja?"最初の見積相談は無料で、発注ではありません。":"An initial enquiry is free and does not commit you to an order.")+'</p><ul>'+(ja?[
   "公式メールと正式見積番号・発行者を照合する。",
   "品番、数量、状態、価格・通貨、手数料、輸送費の扱い、対象外費用を確認する。",
   "納期の根拠、見積有効期限、支払・キャンセル条件を書面で確認する。",
   "支払方法に不審な変更がある場合は公式連絡先から確認する。カード情報はメール送信しない。"
  ]:[
   "Check the quotation reference and sender against our official contact.",
   "Review part numbers, quantities, condition, quoted currency, fees, freight status and exclusions.",
   "Confirm the lead-time basis, quote validity, payment and cancellation conditions in writing.",
   "Verify unexpected changes to payment instructions through our official contact. Never send card information by email."
  ]).map(x=>'<li>'+x+'</li>').join("")+'</ul><p>'+(ja?"メーカー公認・在庫確保・輸出許可・納期を確認前に保証することはありません。":"Manufacturer authorization, stock, export eligibility and delivery are not guaranteed before verification.")+'</p></div>';
  edit("index.html",html=>{
    html=replace(html,"Beyond AI search.<br><em>Real procurement execution.</em>","Hard-to-find Japanese parts.<br><em>Sourced to your specification.</em>","en hero");
    html=replace(html,"Search tools can identify Japanese suppliers. JPNentry helps international buyers act on real purchasing requirements — direct seller contact, commercial negotiation and coordination with suitable inspection and export partners, subject to verification and written approval.","Genuine automotive spare parts, backorders and exact OEM references for overseas parts distributors and workshops. Send your part number and quantity: we check potential Japan-side suppliers and provide a documented quotation or a clear no-go. Industrial components and buyer-backed vehicles remain available for case-by-case enquiries.","en copy");
    html=replace(html,"SEND ONE REQUIREMENT <span>↗</span>","REQUEST A PARTS QUOTE <span>↗</span>","en CTA");
    // Preserve the Malaysia campaign, but show the primary offer first.
    const banner=html.match(/<aside class="car-home-banner">[\s\S]*?<\/aside>/);
    if(banner){html=html.replace(banner[0],"");html=replace(html,'<section class="section execution-section"',banner[0]+'<section class="section execution-section"',"vehicle banner");}
    html=replace(html,'<section class="section execution-section"',intro()+ '<section class="section execution-section"',"en focus");
    html=replace(html,"</main>",profile()+ "</main>","en profile");
    return seo(html,"Japan Genuine OEM Parts Sourcing | Hard-to-Find & Wholesale RFQs","Japan-based independent sourcing for genuine Japanese auto parts, hard-to-find OEM references and wholesale enquiries. Exact part numbers, written quote and non-binding RFQ.");
  });
  edit("ja/index.html",html=>{
    html=replace(html,"日本で探して、<br><em>取引まで動く。</em>","入手困難な日本車の純正部品。<br><em>品番から調達を確認。</em>","ja hero");
    html=replace(html,"AIで仕入先を探せる時代だからこそ、日本側で実際に動くことが価値になります。日本車純正部品・産業機器・車両について、仕入先への確認、商談条件の調整、必要な輸出実務の連携を、合意した範囲で進めます。","海外の部品卸・整備工場・購買担当者へ。欠品、廃番、入手困難な純正部品を品番・数量から照会し、確認できた供給条件と見積、または対応不可の判断をお伝えします。産業部品・車両も個別にご相談いただけます。","ja copy");
    html=replace(html,'<section class="section execution-section"',intro(true)+'<section class="section execution-section"',"ja focus");
    html=replace(html,"</main>",profile(true)+"</main>","ja profile");
    return seo(html,"日本車純正部品・入手困難品の海外向け調達支援","日本国内の純正部品・欠品・廃番・業販数量を品番から調査。初回見積相談は無料。運営者および公式連絡先を明示。");
  });
  edit("automotive/index.html",html=>replace(html,'<section class="cta-section">',intro()+ '<section class="cta-section">',"en automotive"));
  edit("ja/automotive/index.html",html=>replace(html,'<section class="cta-section">',intro(true)+ '<section class="cta-section">',"ja automotive"));
  edit("about/index.html",html=>{
    html=replace(html,"<h1>A practical bridge<br><em>to Japanese supply.</em></h1>","<h1>JPNentry.<br><em>Your independent Japan sourcing desk.</em></h1>","about heading");
    html=replace(html,'<div class="trust-row"><strong>Operator</strong>',row("Trading name","JPNentry")+row("Official website",official)+'<div class="trust-row"><strong>Operator</strong>',"about profile");
    html=replace(html,'<div class="trust-row"><strong>Buyer commitment</strong>',row("Buyer enquiries",formLink())+row("Supplier partnerships",'<a href="/partners">Supplier and sourcing partnerships</a>')+'<div class="trust-row"><strong>Buyer commitment</strong>',"about contacts");
    return replace(html,'</div></section><section class="cta-section">',payment()+'</div></section><section class="cta-section">',"about payment");
  });
  edit("trust/index.html",html=>replace(html,'<div class="fine-notice"><strong>VERIFY CONTACT DETAILS',payment()+'<div class="fine-notice"><strong>VERIFY CONTACT DETAILS',"trust"));
  edit("ja/trust/index.html",html=>{
    html=replace(html,'<div class="trust-row"><strong>公式連絡先</strong>',row("屋号","JPNentry")+row("事業主","西尾 優人 / Masato Nishio")+row("公式サイト",official)+row("見積相談",formLink(true))+'<div class="trust-row"><strong>公式連絡先</strong>',"ja trust");
    return replace(html,"</div></section></main>",payment(true)+"</div></section></main>","ja payment");
  });
  edit("contact/index.html",html=>replace(html,"</main>",profile()+ '<section class="section"><div class="wrap narrow">'+payment()+'</div></section></main>',"contact"));
  edit("ja/contact/index.html",html=>replace(html,"</main>",profile(true)+'<section class="section"><div class="wrap narrow">'+payment(true)+'</div></section></main>',"ja contact"));
  // Japanese menus should link to existing Japanese-language business/contact information.
  function adjustJa(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())adjustJa(p);else if(e.name==="index.html"){const s=fs.readFileSync(p,"utf8");const n=s.replace('<a href="/about">会社概要</a>','<a href="/ja/trust">事業者概要</a>').replace('<a href="/contact">問い合わせ</a>','<a href="/ja/contact">問い合わせ</a>');if(n!==s)fs.writeFileSync(p,n);}}}
  adjustJa(path.join(out,"ja"));
  // Existing terms body is deliberately untouched. Only remove obsolete migration-preview label.
  edit("legal/index.html",html=>replace(html,"The policy and service terms published by the original JPNentry site, preserved for the migration preview.","Published privacy policy and service terms. For a product sourcing enquiry, review the quotation and written transaction conditions before approval.","legal introduction"));
  write("theme.css",read("theme.css")+'\n/* Commercial trust and OEM buyer focus */\n.commercial-focus{background:#f0f3ef}.commercial-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.commercial-cards article{border:1px solid #cfd8d1;background:#fff;padding:28px;min-width:0}.commercial-cards h3{font-size:21px;line-height:1.35;margin:0 0 12px}.commercial-cards p,.commercial-profile p{font-size:15px;line-height:1.8;color:#526862}.commercial-profile{background:#f7f8f4}.commercial-profile-grid{display:grid;grid-template-columns:1fr 1.3fr;gap:48px;align-items:start}.commercial-profile-data{background:#fff;border:1px solid #dbe0db;padding:16px 24px;min-width:0}.commercial-profile-data .trust-row{overflow-wrap:anywhere}.commercial-payment{margin-top:32px}.commercial-payment h2{font-size:clamp(21px,3vw,30px);margin:0 0 14px}.commercial-payment ul{padding-left:1.4em;line-height:1.8;margin:12px 0}.commercial-payment li{margin-bottom:7px}@media(max-width:820px){.commercial-cards,.commercial-profile-grid{grid-template-columns:1fr}.commercial-profile-grid{gap:22px}.commercial-cards article{padding:22px}.commercial-profile-data{padding:12px 18px}}\n');
  console.log("Commercial trust: verified business profile, hard-to-find OEM parts, contact and pre-payment guidance (EN/JA).");
};
