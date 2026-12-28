import { rbaBrand } from "@/lib/rba-brand-copy";
import { OkinawaCampPartner } from "./okinawa-camp-partner";
import {ArrowRight,ArrowUpRight,CheckCircle2,Globe2,HeartPulse,ShieldCheck,Users2} from "lucide-react";
import type {Locale} from "./site-frame";
import sponsorOfferStyles from "./sponsor-recruitment-offers.module.css";
import { SponsorProgrammeClarity } from "./sponsor-programme-clarity";
import { MvpPublicPartner } from "./mvp-public-partner";
import {localePath} from "./site-frame";

const c={
 ja:{
  kicker:"CORPORATE PARTNERSHIP / BASKETBALL",
  title:rbaBrand.partner,
  lead:"RBAは、全国のバスケットボールクリニック、キャンプ、指導者教育、国際交流と、MY HOME COURTをつなぐ育成プラットフォームです。企業のご支援を、ロゴ掲出だけでなく、実際の育成機会へ変えていきます。",
  metrics:[["3,000+","延べ参加者"],["25","国内活動地域"],["4","対応言語"]],
  section:"WHY RBA",sectionTitle:"広告枠ではなく、バスケットボールの育成環境を支える。",
  values:[["PLAY","プレーする機会","地域や所属だけで挑戦の機会が決まらないよう、外のコートへつなぎます。"],["LEARN","学ぶ機会","選手だけでなく、指導者・保護者にも現代バスケットボールの学びを届けます。"],["PREPARE","身体づくりとコンディショニング","S&C、回復、栄養、怪我予防まで含め、長く競技を続ける土台をつくります。"],["CONNECT","次のコートへ","日本各地とアジアをつなぎ、異なるプレースタイルや価値観に触れる機会をつくります。"]],
  platform:"MY HOME COURT",platformTitle:"イベントで終わらせず、日常の成長へ。",
  platformBody:"練習・試合・大会の予定、カウントダウン、大会準備、参加履歴、Basketball Passport、次の育成機会を一つのHOMEへ。スポンサー企業は個人データにアクセスするのではなく、この育成環境を支えるパートナーとして関わります。",
  categories:[["SPORTS / APPAREL","ボール・ウェア・用具・大会準備"],["HEALTH / MEDICAL","けが予防・安全・コンディショニング"],["FOOD / NUTRITION","補食・栄養教育・キャンプ"],["TRAVEL / MOBILITY","遠征・移動安全・国内外交流"],["IT / DIGITAL","MY HOME COURT・運営基盤"],["LOCAL BUSINESS","地域クリニック・参加機会"]],
  pilot:"SUPPORTING PARTNER",pilotTitle:"応援パートナーは年110,000円（税込）から。",pilotBody:"公式サイトのパートナーページへの社名掲載、対象イベントのプログラムへの社名掲載、月次活動レポートの送付を含みます。分割は月10,000円＋税でもご利用いただけます。プレミアム枠や個別の企画協賛は、目的に合わせて別途ご相談ください。",
  included:["公式サイトのパートナー掲載","対象企画での社名・ロゴ掲出または連携","SNS・JOURNAL等での活動紹介","実施後の簡易インパクトレポート"],
  safety:"RBAが守ること",safetyItems:["未成年者への直接営業は行いません","健康・体調などの個人データをスポンサーへ提供しません","広告と育成コンテンツを明確に分けます","肖像・コメントの利用は同意を前提とします"],
  cta:"次の育成機会を、一緒につくる。",ctaBody:"企業が大切にしている価値と、RBAの育成活動が重なる場所を先に決めます。まず一つの企画からご相談ください。",primary:"協賛について相談する",secondary:"MY HOME COURTを見る"
 },
 en:{
  kicker:"CORPORATE PARTNERSHIP / BASKETBALL",title:"Build the next opportunity for young players—together.",lead:"RBA connects youth basketball clinics, camps, coach education, international exchange and MY HOME COURT. Corporate support becomes real development opportunities, not just logo placement.",
  metrics:[["3,000+","participant visits"],["25","locations in Japan"],["4","languages"]],
  section:"WHY RBA",sectionTitle:"Support a basketball development environment—not an ad slot.",
  values:[["PLAY","Opportunities to play","Create access to new courts, opponents and experiences."],["LEARN","Opportunities to learn","Support players, coaches and parents with better learning."],["PREPARE","Prepare the body","Connect S&C, recovery, nutrition and injury prevention."],["CONNECT","Reach the next court","Link local Japanese basketball with wider Asian opportunities."]],
  platform:"MY HOME COURT",platformTitle:"Turn events into daily development.",platformBody:"Schedules, countdowns, preparation, participation history, Basketball Passport and next opportunities live in one HOME. Partners support the environment without receiving private player data.",
  categories:[["SPORTS / APPAREL","Equipment, apparel and event preparation"],["HEALTH / MEDICAL","Safety, injury prevention and conditioning"],["FOOD / NUTRITION","Nutrition education and camps"],["TRAVEL / MOBILITY","Travel and exchange"],["IT / DIGITAL","MY HOME COURT and operations"],["LOCAL BUSINESS","Local clinics and access"]],
  pilot:"SUPPORTING PARTNER",pilotTitle:"Supporting Partner: JPY 110,000 per year (tax included).",pilotBody:"The confirmed entry tier: your company name on the official partner page, listing in supported event programmes and a monthly activity report. A monthly split of JPY 10,000 plus tax is also available. Premium and project-specific partnerships are designed individually.",
  included:["Partner listing on the official site","Brand presence or activation in one agreed programme","RBA story/content introduction","Short impact report after delivery"],
  safety:"What RBA protects",safetyItems:["No direct marketing to minors","No sponsor access to private health or condition data","Clear separation between sponsorship and development content","Consent-first use of youth images and comments"],
  cta:"We are looking for our next partner.",ctaBody:"Start with the value your organisation wants to support. We will shape one realistic basketball project around it.",primary:"Discuss partnership",secondary:"View MY HOME COURT"
 },
 "zh-tw":{
  kicker:"CORPORATE PARTNERSHIP / BASKETBALL",title:"一起為孩子創造下一次挑戰。",lead:"RBA連結日本各地的籃球訓練營、教練教育、國際交流與MY HOME COURT，讓企業支持轉化為真正的培育機會。",
  metrics:[["3,000+","累計參與人次"],["25","日本活動地區"],["4","語言"]],
  section:"WHY RBA",sectionTitle:"支持籃球培育環境，而不只是廣告版位。",
  values:[["PLAY","比賽與挑戰","讓孩子接觸不同球場與對手。"],["LEARN","學習","支持球員、教練與家長的學習。"],["PREPARE","身體準備","連結體能、恢復、營養與傷害預防。"],["CONNECT","下一個球場","連結日本各地與亞洲交流。"]],
  platform:"MY HOME COURT",platformTitle:"讓活動回到日常成長。",platformBody:"行程、倒數、準備、參與紀錄、Basketball Passport與下一個機會集中在一個HOME。企業支持環境，不會取得個人健康資料。",
  categories:[["SPORTS / APPAREL","器材、服裝、比賽準備"],["HEALTH / MEDICAL","安全與傷害預防"],["FOOD / NUTRITION","營養教育與訓練營"],["TRAVEL / MOBILITY","遠征與交流"],["IT / DIGITAL","MY HOME COURT"],["LOCAL BUSINESS","地方訓練與參與機會"]],
  pilot:"SUPPORTING PARTNER",pilotTitle:"應援夥伴：每年110,000日圓（含稅）起。",pilotBody:"已確認的入門方案：官網合作夥伴頁面刊登公司名稱、対象活動節目冊刊登、每月活動報告。也可選擇每月10,000日圓＋稅的分期方式。進階方案與個別企劃贊助另行洽談。",
  included:["官網合作夥伴頁面","指定活動的品牌露出或合作","RBA內容介紹","活動後簡易成果報告"],
  safety:"RBA的原則",safetyItems:["不直接向未成年者行銷","不向贊助商提供個人健康資料","明確區分贊助與培育內容","兒少影像與留言以同意為前提"],
  cta:"我們正在尋找下一位合作夥伴。",ctaBody:"先從貴公司重視的價值開始，再共同設計一個可實行的籃球企劃。",primary:"洽談合作",secondary:"查看MY HOME COURT"
 },
 "zh-cn":{
  kicker:"CORPORATE PARTNERSHIP / BASKETBALL",title:"一起为孩子创造下一次挑战。",lead:"RBA链接日本各地的篮球训练营、教练教育、国际交流与MY HOME COURT，让企业支持转化为真正的培育机会。",
  metrics:[["3,000+","累计参与人次"],["25","日本活动地区"],["4","语言"]],
  section:"WHY RBA",sectionTitle:"支持篮球培育环境，而不只是广告版位。",
  values:[["PLAY","比赛与挑战","让孩子接触不同球场与对手。"],["LEARN","学习","支持球员、教练与家长的学习。"],["PREPARE","身体准备","链接体能、恢复、营养与伤害预防。"],["CONNECT","下一个球场","链接日本各地与亚洲交流。"]],
  platform:"MY HOME COURT",platformTitle:"让活动回到日常成长。",platformBody:"行程、倒数、准备、参与纪录、Basketball Passport与下一个机会集中在一个HOME。企业支持环境，不会取得个人健康数据。",
  categories:[["SPORTS / APPAREL","器材、服装、比赛准备"],["HEALTH / MEDICAL","安全与伤害预防"],["FOOD / NUTRITION","营养教育与训练营"],["TRAVEL / MOBILITY","远征与交流"],["IT / DIGITAL","MY HOME COURT"],["LOCAL BUSINESS","地方训练与参与机会"]],
  pilot:"SUPPORTING PARTNER",pilotTitle:"应援伙伴：每年110,000日圆（含税）起。",pilotBody:"已确认的入门方案：官网合作伙伴页面刊登公司名称、对象活动节目册刊登、每月活动报告。也可选择每月10,000日圆＋税的分期方式。高级方案与个别企划赞助另行洽谈。",
  included:["官网合作伙伴页面","指定活动的品牌露出或合作","RBA内容介绍","活动后简易成果报告"],
  safety:"RBA的原则",safetyItems:["不直接向未成年者行销","不向赞助商提供个人健康数据","明确区分赞助与培育内容","儿少图像与留言以同意为前提"],
  cta:"我们正在寻找下一位合作伙伴。",ctaBody:"先从贵公司重视的价值开始，再共同设计一个可实行的篮球企划。",primary:"洽谈合作",secondary:"查看MY HOME COURT"
 },
 ko:{
  kicker:"CORPORATE PARTNERSHIP / BASKETBALL",title:"아이들의 다음 도전을 기업과 함께 만듭니다.",lead:"RBA는 전국 농구 클리닉, 캠프, 코치 교육, 국제 교류와 MY HOME COURT를 연결합니다. 기업 지원을 로고 노출이 아니라 실제 육성 기회로 바꿉니다.",
  metrics:[["3,000+","누적 참가"],["25","일본 활동 지역"],["4","언어"]],
  section:"WHY RBA",sectionTitle:"광고 공간이 아니라 농구 육성 환경을 지원합니다.",
  values:[["PLAY","플레이 기회","다른 코트와 상대를 경험할 기회를 만듭니다."],["LEARN","배움","선수·코치·보호자의 학습을 지원합니다."],["PREPARE","몸 준비","S&C, 회복, 영양, 부상 예방을 연결합니다."],["CONNECT","다음 코트","일본 지역과 아시아 교류를 연결합니다."]],
  platform:"MY HOME COURT",platformTitle:"이벤트를 일상의 성장으로.",platformBody:"일정, 카운트다운, 준비, 참가 기록, Basketball Passport와 다음 기회를 하나의 HOME으로 연결합니다. 파트너는 개인 건강 데이터 없이 육성 환경을 지원합니다.",
  categories:[["SPORTS / APPAREL","장비·의류·대회 준비"],["HEALTH / MEDICAL","안전·부상 예방"],["FOOD / NUTRITION","영양 교육·캠프"],["TRAVEL / MOBILITY","원정·교류"],["IT / DIGITAL","MY HOME COURT"],["LOCAL BUSINESS","지역 클리닉·참가 기회"]],
  pilot:"SUPPORTING PARTNER",pilotTitle:"응원 파트너는 연 110,000엔(세금 포함)부터.",pilotBody:"확정된 입문 플랜입니다. 공식 사이트 파트너 페이지에 회사명 게재, 대상 이벤트 프로그램 게재, 월간 활동 리포트를 포함합니다. 월 10,000엔+세금 분할도 가능합니다. 프리미엄 및 개별 프로젝트 협찬은 별도 상담해 주세요.",
  included:["공식 사이트 파트너 표기","대상 프로그램의 브랜드 표기 또는 연계","SNS·JOURNAL 소개","실행 후 간단한 임팩트 리포트"],
  safety:"RBA가 지키는 것",safetyItems:["미성년자 대상 직접 영업 없음","개인 건강·컨디션 데이터 제공 없음","스폰서십과 육성 콘텐츠 명확히 구분","아동 이미지·코멘트는 동의 우선"],
  cta:"다음 파트너를 찾고 있습니다.",ctaBody:"기업이 중요하게 생각하는 가치부터 시작해 하나의 현실적인 농구 프로젝트로 설계합니다.",primary:"파트너십 상담",secondary:"MY HOME COURT 보기"
 }
} as const;

const icons=[Users2,HeartPulse,ShieldCheck,Globe2];

export function SponsorPartnerPage({locale}:{locale:Locale}){
 const x=c[locale]; const prefix=locale==="en"?"":"/"+locale;
 const subject=encodeURIComponent("RBA Corporate Partnership");
 const body=encodeURIComponent(locale==="ja"?"RBAの協賛・パートナーシップについて相談したいです。":"I would like to discuss an RBA partnership.");
 const mail="mailto:riot.training.base@gmail.com?subject="+subject+"&body="+body;
 const sponsorEnquiry = locale === "ja" ? "https://form.jotform.com/263089038431054" : mail;
 const externalEnquiry = locale === "ja" ? {target:"_blank" as const,rel:"noopener noreferrer"} : {};
 return <main className="sponsor-page">
  <section className="sponsor-hero section-pad"><div><p className="section-index">{x.kicker}</p><h1>{x.title}</h1><p>{x.lead}</p><div className="sponsor-hero-actions"><a className="button button-orange" href={sponsorEnquiry} {...externalEnquiry}>{x.primary}<ArrowRight size={17}/></a><a className="button button-dark" href={locale==="ja"?"/ja/work-with-rba":prefix+"/my-homecourt"} data-growth-id={locale==="ja"?"partner-network-business":"partner-homecourt"}>{locale==="ja"?"地域・アジアの共同事業":x.secondary}<ArrowUpRight size={17}/></a></div></div><div className="sponsor-ball" aria-hidden="true"><span/><i/><b/></div></section>
  {locale === "ja" && <section className={sponsorOfferStyles.section} id="sponsor-options" aria-labelledby="sponsor-options-title">
    <div className={sponsorOfferStyles.inner}>
      <div className={sponsorOfferStyles.heading}>
        <p className={sponsorOfferStyles.eyebrow}>RBA / CORPORATE SPONSORS WANTED</p>
        <h2 id="sponsor-options-title">企業スポンサー・協賛パートナーを募集しています。</h2>
        <p>毎月の広告掲載から、地域クリニック・キャンプ、指導者教育、全国・海外での育成交流まで。企業のご希望に沿う支援方法を一緒に考えます。契約・掲載条件や活動実績の報告は、方法ごとに整理してご案内します。</p>
      </div>
      <div className={sponsorOfferStyles.grid}>
        <article className={sponsorOfferStyles.card + " " + sponsorOfferStyles.cardPrimary}>
          <span className={sponsorOfferStyles.plan}>01 / MONTHLY ADVERTISING</span>
          <h3>企業広告パートナー</h3>
          <p className={sponsorOfferStyles.price}>月額10,000円＋税</p>
          <p>1社1口、税込11,000円／月。公式サイト内の応援ページでの企業紹介・許諾済みロゴ・リンク、活動レポートへの掲載を基本とする定型プランです。トップページ掲出は個別契約の对象です。掲載開始・更新・解約条件は専用ページをご確認ください。</p>
          <a className={sponsorOfferStyles.link} href="/ja/support#apply" data-growth-id="sponsor-monthly-plan">企業広告の詳細・申込を見る →</a>
        </article>
        <article className={sponsorOfferStyles.card}>
          <span className={sponsorOfferStyles.plan}>02 / PROJECT PARTNERSHIP</span>
          <h3>クリニック・キャンプ協賛</h3>
          <p className={sponsorOfferStyles.price}>企画ごとにご相談</p>
          <p>会場、備品、指導者、移動、参加費補助など、具体的な活動への協力です。応援パートナー（年110,000円・税込）を含め、金額・期間・企業名掲出・成果報告の条件は個別に協議します。</p>
          <a className={sponsorOfferStyles.link + " " + sponsorOfferStyles.linkAlt} href="https://form.jotform.com/263089038431054" target="_blank" rel="noopener noreferrer" data-growth-id="sponsor-project-enquiry">無料で協賛相談をする ↗</a>
        </article>
        <article className={sponsorOfferStyles.card}>
          <span className={sponsorOfferStyles.plan}>03 / DEVELOPMENT PARTNERSHIP</span>
          <h3>全国育成・海外交流連携</h3>
          <p className={sponsorOfferStyles.price}>年間・共同企画</p>
          <p>全国育成ツアー、指導者教育、アジアの育成年代との交流、物品・専門的な知識の提供など。目的・使途・実施報告・費用は個別に設計します。</p>
          <a className={sponsorOfferStyles.link + " " + sponsorOfferStyles.linkAlt} href="/ja/national-tour" data-growth-id="sponsor-national-tour">全国育成ツアーの協賛企画 →</a>
        </article>
      </div>
      <p className={sponsorOfferStyles.disclosure}>無料の相談フォーム送信だけでは契約・掲載・請求は確定しません。企業名・ロゴは許諾や掲載条件の確認後に公開します。未成年者の名簿や健康情報はスポンサーへ提供しません。広告効果や税務上の取扱いを保証するものではありません。<a href="/ja/support#accounting">掲載内容・経理資料・利用条件</a>をご確認ください。</p>
    </div>
  </section>}
  {locale === "ja" && <SponsorProgrammeClarity />}
  <section className="khm-partner" aria-labelledby="khm-partner-title"><style>{`.khm-partner{background:#f3f0e8;color:#222;padding:64px clamp(24px,6vw,88px)}.khm-partner-inner{max-width:1180px;margin:auto}.khm-partner-kicker{font-size:11px;letter-spacing:.15em;color:#715e36}.khm-partner h2{font-size:clamp(24px,3vw,38px);line-height:1.5;margin:12px 0 30px}.khm-partner-card{display:grid;grid-template-columns:190px 1fr;gap:40px;align-items:center;border-top:1px solid #c9bfab;border-bottom:1px solid #c9bfab;padding:30px 0}.khm-partner-mark{display:flex;align-items:center;justify-content:center;background:#e9e2d4;min-height:210px}.khm-partner-crop{display:block;width:130px;height:156px;overflow:hidden;position:relative;mix-blend-mode:multiply}.khm-partner-crop img{position:absolute;width:499.2px!important;height:665.6px!important;max-width:none!important;left:-58.5px;top:-210.17px;mix-blend-mode:multiply}.khm-partner h3{font-size:26px;line-height:1.5;margin:0 0 12px}.khm-partner-copy{font-size:14px;line-height:1.9;max-width:750px}.khm-partner-location{font-size:12px;color:#625e54;margin:15px 0}.khm-partner-link{display:inline-flex;align-items:center;justify-content:space-between;gap:35px;padding:13px 0;border-bottom:1px solid #85734b;color:#222;min-height:48px;font-size:14px}.khm-partner-link:focus-visible{outline:3px solid #85734b;outline-offset:5px}.khm-partner-link:hover{color:#755b22}@media(max-width:640px){.khm-partner{padding:42px 24px}.khm-partner-card{grid-template-columns:1fr;gap:24px}.khm-partner-mark{min-height:190px}.khm-partner h3{font-size:24px}.khm-partner-link{width:100%}}`}</style><div className="khm-partner-inner"><p className="khm-partner-kicker">RBA SPONSORS &amp; PARTNERS</p><h2 id="khm-partner-title">{locale==="ja"?"スポンサー・パートナーのご紹介":"Meet our sponsors & partners"}</h2><article className="khm-partner-card"><div className="khm-partner-mark"><span className="khm-partner-crop"><img src="https://khm-ecrin.com/assets/khm-brand-source.jpeg" alt="écrin：宝石箱を抱えるゴリラのロゴ" loading="lazy" width="1152" height="1536"/></span></div><div><h3>合同会社KHM</h3><p className="khm-partner-copy">{locale==="ja"?"「想いをつなぎ、未来を運ぶ。」合同会社KHMは、就労継続支援B型事業所écrin、お食事処écrin、軽貨物運送事業を運営しています。":"KHM operates écrin, a Type B continuous employment support service, écrin restaurant, and a light freight delivery business in Japan."}</p><p className="khm-partner-location">{locale==="ja"?"所在地：兵庫県神戸市垂水区舞子坂4-8-12-4":"Kobe, Hyogo, Japan"}</p><a className="khm-partner-link" href="https://khm-ecrin.com/" target="_blank" rel="noopener noreferrer">{locale==="ja"?"KHMの公式ホームページを見る":"Visit the KHM website (Japanese)"}<span aria-hidden="true">↗</span></a></div></article></div></section>
  {locale === "ja" && (
    <section className={sponsorOfferStyles.section} id="flatbell" aria-labelledby="flatbell-title">
      <div className={sponsorOfferStyles.inner}>
        <article className={sponsorOfferStyles.card}>
          <span className={sponsorOfferStyles.plan}>車両利用に関する連携</span>
          <h2 id="flatbell-title">株式会社FlatBell</h2>
          <img src="https://flatbell.jp/images/logo.jpg" alt="FlatBell公式ロゴ" width={240} loading="lazy" style={{ maxWidth: "100%", height: "auto", display: "block", margin: "0.75rem 0" }} />
          <p>仙台を拠点に軽貨物配送や軽バンリースを手がける株式会社FlatBellに、RBAのスクールやクリニックで使用する用具の運搬に車両が必要な際、日程に応じて相談させていただきます。</p>
          <a className={sponsorOfferStyles.link} href="https://flatbell.jp/" target="_blank" rel="noopener noreferrer">株式会社FlatBell 公式サイト ↗</a>
        </article>
      </div>
    </section>
  )}
  <MvpPublicPartner locale={locale}/>
  <OkinawaCampPartner locale={locale}/>
  <section className="sponsor-metrics section-pad">{x.metrics.map(([v,l])=><article key={l}><strong>{v}</strong><span>{l}</span></article>)}</section>
  <section className="sponsor-why section-pad"><p className="section-index">{x.section}</p><h2>{x.sectionTitle}</h2><div className="sponsor-value-grid">{x.values.map(([tag,title,desc],i)=>{const Icon=icons[i];return <article key={tag}><Icon/><span>{tag}</span><h3>{title}</h3><p>{desc}</p></article>})}</div></section>
  <section className="sponsor-platform section-pad"><div><p className="section-index inverse">{x.platform}</p><h2>{x.platformTitle}</h2><p>{x.platformBody}</p><a href={prefix+"/my-homecourt"}>{x.secondary}<ArrowRight size={16}/></a></div><div className="sponsor-platform-flow"><span>GAME</span><b>→</b><span>PREP</span><b>→</b><span>PLAY</span><b>→</b><span>REFLECT</span><b>→</b><span>NEXT</span></div></section>
  <section className="sponsor-categories section-pad"><p className="section-index">PARTNERSHIP FIT</p><h2>BASKETBALL × BUSINESS</h2><div>{x.categories.map(([tag,desc])=><article key={tag}><span>{tag}</span><p>{desc}</p></article>)}</div></section>
  <section className="sponsor-pilot section-pad"><div className="sponsor-pilot-main"><p className="section-index inverse">{x.pilot}</p><h2>{x.pilotTitle}</h2><p>{x.pilotBody}</p><a className="button button-orange" href={sponsorEnquiry} {...externalEnquiry}>{x.primary}<ArrowRight size={17}/></a></div><div className="sponsor-pilot-list">{x.included.map(item=><p key={item}><CheckCircle2/>{item}</p>)}</div></section>
  <section className="sponsor-safety section-pad"><ShieldCheck/><div><p className="section-index">{x.safety}</p>{x.safetyItems.map(item=><p key={item}>{item}</p>)}</div></section>
  <section className="sponsor-final section-pad"><p className="section-index">PARTNER WITH RBA</p>{locale==="ja"&&<p><a href="/ja/sponsors">公式スポンサー・パートナー一覧と支援区分 →</a></p>}<h2>{x.cta}</h2><p>{x.ctaBody}</p><div><a className="button button-orange" href={sponsorEnquiry} {...externalEnquiry}>{x.primary}<ArrowRight size={17}/></a>{locale==="ja"&&<a className="button button-dark" href="/ja/family-basketball">企業・団体の親子企画を見る<ArrowRight size={17}/></a>}<a className="button button-dark" href={localePath(locale,"contact")}>CONTACT RBA<ArrowUpRight size={17}/></a></div></section>
 </main>;
}
