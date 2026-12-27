import { rbaBrand } from "@/lib/rba-brand-copy";
import { AcademyPartnershipLink } from "./academy-partnership";
import { ArrowRight, Globe2, MessageCircle, Plane, ShieldCheck, Users } from "lucide-react";
import { Locale, localePath, SiteFrame } from "./site-frame";
import { tr, worldPoints } from "./network-data";
import styles from "./international-pathways.module.css";
import { ProgrammeBrandChooser } from "./programme-brand-chooser";
import { AsiaHosting } from "./asia-hosting";
import { HostingManualEn, HostingManualKo, HostingManualZhTw } from "./hosting-manual";
import { NewsletterLetterEn, NewsletterLetterZhTw } from "./newsletter-letter";

const copy={
 ja:{title:rbaBrand.global,lead:"海外のチームや指導者と日本のバスケットボールをつなぎます。交流試合やキャンプ、指導者研修など、年代や目的に合わせた企画をご相談いただけます。",status:"現在の国際ネットワーク",statusBody:"連携が決まっている地域と、現在調整を進めている地域をご紹介します。",partner:"連携先",discussion:"協議中",ways:"一緒につくれること",cards:[["FRIENDLY GAME","年代や競技レベル、育成の目的に合わせた交流試合。"],["DEVELOPMENT CAMP","選手育成と指導者の学びを組み合わせたキャンプ。"],["COACH EXCHANGE","練習見学、オンライン講習、現場での対話。"],["TOURNAMENT","大会参加や交流企画について、参加条件と運営体制を確認します。"]],process:"相談から実施まで",steps:[["01","目的を共有","団体名、年代、人数、希望時期、学びたいことをお知らせください。"],["02","実現方法を整理","対戦相手、会場、指導者、通訳、安全管理、移動など、実施に必要な条件を確認します。"],["03","役割と費用を確認","実施範囲、役割分担、費用、申込条件を書面で確認します。"],["04","実施と振り返り","活動後に得られたことを振り返り、次の交流につなげます。"]],contact:"海外連携を相談する",contactBody:"英語・日本語・繁體中文・韓国語でご相談いただけます。",mail:"お問い合わせへ",whatsapp:"WhatsAppで相談"},
 en:{title:"Potential knows no borders.",lead:"Riot Basketball Academy connects international teams, academies, schools and coaches with meaningful basketball development in Japan and abroad. Each exchange starts with a clear learning purpose, realistic delivery conditions and respect for young athletes.",status:"Current international network",statusBody:"Confirmed relationships and discussions are shown separately.",partner:"Partner",discussion:"In discussion",ways:"What we can build together",cards:[["FRIENDLY GAME","Match age, level and learning purpose."],["DEVELOPMENT CAMP","Combine player development and coach learning."],["COACH EXCHANGE","Observation, online learning and court dialogue."],["TOURNAMENT","Events with clear eligibility and operating roles."]],process:"From enquiry to delivery",steps:[["01","Share the purpose","Tell us the organisation, ages, group size, timing and learning goal."],["02","Shape a realistic plan","Clarify opponents, court, coaches, language, safety and travel conditions."],["03","Confirm roles and cost","Document responsibilities, scope, fees and entry terms."],["04","Deliver and review","Review the experience and agree the next step."]],contact:"Discuss an international programme",contactBody:"Enquiries are welcome in English, Japanese, Traditional Chinese and Korean.",mail:"Open enquiry",whatsapp:"WhatsApp"},
 "zh-tw":{title:"潛能，不受國界限制。",lead:"RBA為海外球隊、學校、籃球學院與教練規劃有明確學習目的的赴日交流。依球員年齡、程度與需求，先確認可行條件，再共同設計訓練、比賽及教練研習。",status:"目前國際網絡",statusBody:"已確認合作與洽談中關係分開標示。",partner:"合作夥伴",discussion:"洽談中",ways:"可共同規劃",cards:[["FRIENDLY GAME","配合年齡、程度與學習目的的交流賽。"],["DEVELOPMENT CAMP","結合球員培育與教練學習。"],["COACH EXCHANGE","觀摩、線上課程與場上交流。"],["TOURNAMENT","確認資格與運營角色的賽事企劃。"]],process:"從洽詢到執行",steps:[["01","分享目的","提供單位、年齡、人數、時間與學習目標。"],["02","整理可行方案","確認對手、場地、教練、語言、安全及移動條件。"],["03","確認分工與費用","以書面確認責任、範圍、費用及參加條件。"],["04","執行與回顧","活動後整理成果與下一步。"]],contact:"洽詢國際合作",contactBody:"可使用英語、日語、繁體中文與韓語聯絡。",mail:"前往洽詢",whatsapp:"WhatsApp洽詢"},
 ko:{title:"육성으로 일본과 아시아를 연결합니다.",lead:"해외 팀, 아카데미와 코치가 목적에 맞는 경기, 캠프와 코치 교류를 만들 수 있도록 일본 측 창구가 됩니다.",status:"현재 국제 네트워크",statusBody:"확인된 협력과 협의 중 관계를 구분해 표시합니다.",partner:"파트너",discussion:"협의 중",ways:"함께 만들 수 있는 것",cards:[["FRIENDLY GAME","연령, 수준과 학습 목적을 맞춘 교류 경기."],["DEVELOPMENT CAMP","선수 성장과 코치 학습을 결합한 캠프."],["COACH EXCHANGE","훈련 관찰, 온라인 학습과 코트 대화."],["TOURNAMENT","참가 조건과 운영 역할이 명확한 대회." ]],process:"문의부터 실행까지",steps:[["01","목적 공유","단체, 연령, 인원, 시기와 학습 목표를 알려 주세요."],["02","실행안 정리","상대, 코트, 코치, 언어, 안전과 이동 조건을 확인합니다."],["03","역할과 비용 확인","책임, 범위, 비용과 참가 조건을 문서로 확인합니다."],["04","실행 및 리뷰","활동 후 성과와 다음 단계를 정리합니다."]],contact:"국제 교류 상담",contactBody:"영어, 일본어, 번체 중국어와 한국어로 문의할 수 있습니다.",mail:"문의하기",whatsapp:"WhatsApp"}
} as const;

const intentPaths = {
 en: [["VISIT JAPAN","Bring your club or school team to Japan.","/international/japan-experience"],["HOST RBA IN YOUR COUNTRY","Discuss hosting a clinic, camp or coach workshop.","/organizer"],["PLAY WITH RBA","Find individual player opportunities and camps.","/opportunities"],["COACH DEVELOPMENT","Explore D-HUB coach education.","/d-hub"],["PARTNER WITH RBA","Discuss business partnerships and sponsorship.","/international/partner-with-us"]],
 ja: [["VISIT JAPAN","海外チーム・学校の日本遠征相談。","/ja/international/japan-experience"],["HOST RBA IN YOUR COUNTRY","海外でのクリニック・キャンプ開催相談。","/ja/organizer"],["PLAY WITH RBA","個人参加のキャンプ・大会・育成活動。","/ja/opportunities"],["COACH DEVELOPMENT","D-HUBによる指導者教育。","/ja/d-hub"],["PARTNER WITH RBA","企業・学校・地域・協賛の連携。","/ja/international/partner-with-us"]],
 "zh-tw": [["VISIT JAPAN","海外球隊及學校赴日交流。","/zh-tw/international/japan-experience"],["HOST RBA IN YOUR COUNTRY","討論在當地舉辦訓練營或教練研習。","/zh-tw/organizer"],["PLAY WITH RBA","探索個人球員活動。","/zh-tw/opportunities"],["COACH DEVELOPMENT","D-HUB 教練教育。","/zh-tw/d-hub"],["PARTNER WITH RBA","企業、學校與贊助合作。","/zh-tw/international/partner-with-us"]],
 ko: [["VISIT JAPAN","일본 팀 방문 상담.","/ko/international/japan-experience"],["HOST RBA IN YOUR COUNTRY","현지 클리닉과 캠프 개최 문의.","/ko/organizer"],["PLAY WITH RBA","개인 선수 참가 기회.","/ko/opportunities"],["COACH DEVELOPMENT","D-HUB 코치 교육.","/ko/d-hub"],["PARTNER WITH RBA","기업 및 후원 협력.","/ko/international/partner-with-us"]]
} as const;

const intentLabels = {
 en:["Bring your team to Japan","Host RBA locally","Join as a player","Learn as a coach","Partner with RBA"],
 ja:["チームで日本へ遠征","地域・海外でRBAを開催","選手として参加","指導者として学ぶ","事業・企業連携"],
 "zh-tw":["球隊赴日交流","邀請RBA到當地","球員個人參加","教練培育與研習","企業與區域合作"],
 ko:["팀 일본 방문","현지 RBA 프로그램 개최","선수 개인 참가","코치 교육","기업 및 지역 협력"]
} as const;
const intentLead={
 en:"Choose the option that matches your role and goal. Enquiries do not create a booking or payment.",
 ja:"目的に合ったプログラムをお選びください。お問い合わせの時点では、予約・契約・お支払いは発生しません。",
 "zh-tw":"依您的角色及目標選擇。洽詢不代表預約、契約或付款。",
 ko:"역할과 목적에 맞는 항목을 선택하세요. 문의만으로 예약이나 결제가 진행되지 않습니다."
} as const;

export function InternationalPlatform({locale}:{locale:Locale}){
 const c=copy[locale];const message=encodeURIComponent(locale==="ja"?"RBAの海外連携について相談したいです。団体名、対象年代、希望時期、交流目的をお送りします。":"Hello RBA, I would like to discuss a Japan–Asia basketball programme.");
 return <SiteFrame locale={locale} languagePage="international"><div className="international-platform">
  <section className="international-hero section-pad"><a className="back-link" href={localePath(locale)}>← RBA</a><Globe2/><p className="section-index inverse">RBA INTERNATIONAL / JAPAN × ASIA</p><h1>{c.title}</h1><p>{c.lead}</p><div><a className="button button-light" href="#international-intents">{({en:"Find your pathway",ja:"目的から探す","zh-tw":"依目的選擇",ko:"목적에 맞게 선택"})[locale]}<ArrowRight/></a></div></section>
  <section className={`section-pad ${styles.intentSection}`} aria-labelledby="international-intents"><div className="section-head"><div><p className="section-index">RBA GLOBAL</p><h2 id="international-intents">{({en:"Choose your pathway",ja:"目的から探す","zh-tw":"依目的選擇",ko:"목적에 맞게 선택"})[locale]}</h2></div></div><p className={styles.intentLead}>{intentLead[locale]}</p>
    <div className={styles.pathGrid}>{intentPaths[locale].map(([tag,body,href],index)=><a className={styles.pathCard} key={tag} href={href}><span className={styles.pathTag}>{tag}</span><h3>{intentLabels[locale][index]}</h3><p>{body}</p><span className={styles.pathAction}>{({en:"View details",ja:"詳しく見る","zh-tw":"了解更多",ko:"자세히 보기"})[locale]}<ArrowRight size={18} aria-hidden="true"/></span></a>)}</div>
  </section>
  <AsiaHosting locale={locale}/>
  {locale==="en"&&<HostingManualEn/>}
  {locale==="zh-tw"&&<HostingManualZhTw/>}
  {locale==="ko"&&<HostingManualKo/>}
  {locale==="en"&&<NewsletterLetterEn/>}
  {locale==="zh-tw"&&<NewsletterLetterZhTw/>}
  <AcademyPartnershipLink locale={locale}/>
  <div className="section-pad"><ProgrammeBrandChooser locale={locale} compact/></div>
  <section className={`section-pad ${styles.visitBand}`} aria-labelledby="japan-experience-hub">
    <div className={styles.visitInner}>
      <p className="section-index inverse">RBA JAPAN EXPERIENCE</p>
      <h2 id="japan-experience-hub">{({ja:"日本遠征の企画を相談する",en:"Plan a team visit to Japan","zh-tw":"規劃球隊赴日交流",ko:"일본 팀 방문 계획"})[locale]}</h2>
      <p>{({ja:"育成キャンプ、交流試合、指導者研修など、年代・人数・日程に合わせてご提案します。旅行に関する手配は、必要な資格を有する事業者と別途確認します。",en:"Explore camps, friendly games and coach learning based on your group’s age, size and dates. Travel services are arranged separately with qualified providers.","zh-tw":"依年齡、人數、日期規劃籃球營、交流賽與教練研習。旅遊服務由合資格業者另行安排。",ko:"연령, 인원, 일정에 맞춰 캠프, 교류 경기, 코치 교육을 제안합니다. 여행 관련 서비스는 적격 사업자와 별도로 협의합니다."})[locale]}</p>
      <div className={styles.visitActions}>
        <a className="button button-light" href="https://form.jotform.com/263084520901047" target="_blank" rel="noopener noreferrer">{({ja:"チーム遠征の無料相談",en:"Request a team proposal","zh-tw":"球隊免費洽詢",ko:"팀 무료 상담"})[locale]} <ArrowRight size={18}/></a>
        <a className="button button-dark" style={{border:"1px solid #aeb6ba"}} href={locale==="en"?"/international/japan-court-exchange":"/"+locale+"/international/japan-court-exchange"}>JAPAN COURT EXCHANGE <ArrowRight size={16}/></a>
      </div><p className={styles.visitNote}>{intentLead[locale]}</p>
    </div>
  </section>
  {locale==="ja"&&<section className="section-pad"><p className="section-index">2027 GLOBAL PLAN</p><h2>海外・国際交流の年間計画</h2><p>対象地域と開催・調整状況を確認できます。候補は参加確約ではありません。</p><a className="button button-dark" href="/ja/schedule#annual-global-2027">年間国際交流計画を見る <ArrowRight size={16}/></a></section>}
  {locale==="en"&&<section className="section-pad" aria-labelledby="english-global-plan"><p className="section-index">2027 GLOBAL PLAN</p><h2 id="english-global-plan">A year of international development</h2><p>Explore our proposed exchanges, regional programmes and partnership opportunities. The annual roadmap distinguishes confirmed registration information from plans under discussion.</p><p><a className="button button-dark" href="/schedule#annual-global-2027">View the 2027 international plan <ArrowRight size={16}/></a></p><h3>What we agree before you commit</h3><ul><li>Age groups, learning objectives, dates, venue and the responsible coaches.</li><li>Safeguarding, supervision, emergency arrangements, insurance and language support appropriate to the agreed programme.</li><li>An itemised written quotation, what is included and excluded, responsibilities, payment milestones and cancellation terms.</li><li>Travel and accommodation arranged separately with the appropriate providers where applicable. No guarantee of selection, admission or scholarship.</li></ul><p>Initial enquiries do not require payment or reserve a place. We confirm availability and written terms before a booking or payment is requested.</p></section>}
  {locale==="zh-tw"&&<section className="section-pad"><p className="section-index">2027 GLOBAL PLAN</p><h2>國際交流年度計畫</h2><p>在正式承諾前，我們會確認教練與場地、兒少安全及監督安排、緊急應變、語言協助、保險、費用明細、付款與取消條件。首次諮詢免費，並不保留名額。</p><p><a className="button button-dark" href="/zh-tw/schedule#zh-hant-global">繁體中文國際計畫 <ArrowRight size={16}/></a></p><p><a href="/zh-tw/schedule#simplified-chinese-plan" lang="zh-Hans">简体中文年度计划 →</a></p><p><a href="/zh-cn/international" lang="zh-Hans">简体中文｜赴日接待条件与费用参考 →</a></p></section>}
  <section className="international-network section-pad"><div className="section-head"><div><p className="section-index">JAPAN × ASIA</p><h2>{c.status}</h2></div><p>{c.statusBody}</p></div><div className="international-network-grid">{worldPoints.map(point=><article key={point.id}><span>{point.status==="partner"?c.partner:tr(point.statusLabel||[c.discussion,c.discussion,c.discussion,c.discussion],locale)}</span><h3>{tr(point.name,locale)}</h3><p>{tr(point.detail,locale)}</p></article>)}</div><p style={{marginTop:28}}><a className="button button-dark" href={locale==="en"?"/taiwan":`/${locale}/taiwan`}>{({ja:"台湾専用ページ｜日台育成交流",en:"Taiwan / Japan–Taiwan development","zh-tw":"台灣專頁｜台日青少年培育",ko:"대만 전용 페이지｜일본·대만 육성 교류"})[locale]} →</a></p></section>
  {(locale==="ja"||locale==="en")&&<section className="section-pad"><p className="section-index">TRACK RECORD</p><h2>{locale==="ja"?"積み重ねてきた、国際交流の記録。":"A record of exchange, already delivered."}</h2><p>{locale==="ja"?"沖縄国際ユースキャンプ（日本・台湾・韓国）、台北育成クリニック、マレーシアでのクリニック、ドイツ・ケムニッツとの交流など、実施済みの記録だけをまとめています。":"Delivered programmes only: the Okinawa International Youth Camp (Japan, Taiwan, Korea), the Taipei Development Clinic, clinics in Malaysia and the Chemnitz exchange."}</p><p style={{marginTop:18}}><a className="button button-dark" href={locale==="ja"?"/ja/results":"/results"}>{locale==="ja"?"RBAの実績を見る":"See RBA's track record"} <ArrowRight size={16}/></a></p></section>}
  <section className="international-programmes section-pad"><p className="section-index inverse">PROGRAMME DESIGN</p><h2>{c.ways}</h2><div>{c.cards.map(([title,body])=><article key={title}><Plane/><h3>{title}</h3><p>{body}</p></article>)}</div></section>
  <section className="international-process section-pad"><div><p className="section-index">SAFE / CLEAR / PURPOSEFUL</p><h2>{c.process}</h2><ShieldCheck/></div><ol>{c.steps.map(([no,title,body])=><li key={no}><span>{no}</span><div><strong>{title}</strong><p>{body}</p></div></li>)}</ol></section>
  <section className="international-contact section-pad" id="international-contact"><div><p className="section-index inverse">CONTACT RBA</p><h2>{c.contact}</h2><p>{c.contactBody}</p></div><div><a className="button button-light" href={localePath(locale,"contact")}><Users/>{c.mail}<ArrowRight/></a><a className="button button-light" href={`https://wa.me/818032483703?text=${message}`} target="_blank" rel="noreferrer"><MessageCircle/>{c.whatsapp}</a></div></section>
 </div></SiteFrame>;
}
