import { QuickActions } from "./quick-actions";
import { malayPathFor } from "@/lib/malay-public-pages";
import { DevelopmentJourneyLink } from "./development-journey-link";
import { DocumentLanguage } from "./document-language";
import { ui } from "./ui-copy";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronDown, House, MessageCircle } from "lucide-react";
import { PublicUpdateBanner } from "./public-update-banner";
import brandStyles from "./site-brand.module.css";
import navigationStyles from "./site-navigation.module.css";


export type Locale = "en" | "ja" | "zh-tw" | "zh-cn" | "ko";
export type LanguagePage = "d-hub/coaches" | "d-hub/players" | "registration" | "international/academy-partnership" | "events/chiba-development-league-2027-01-24" | "services" | "events/okinawa-unify-clinic-2026-12-21" | "international/japan-experience" | "international/partner-with-us" | "international/japan-court-exchange" | "regional-program" | "about" | "about/governance" | "approach" | "schedule" | "opportunities" | "international" | "taiwan" | "payments" | "payment-complete" | "clinic-request" | "asia" | "partners" | "social" | "contact" | "policies" | "events/torsten-loibl-online-clinic" | "players" | "families" | "coaches" | "home-court" | "my-homecourt" | "community" | "impact" | "d-hub" | "united" | "connect" | "organizer" | "platform" | "journal" | "camp" | "camp/saga-fukuoka-2026" | "work-with-rba" | "minibasket-support";


const labels = {
  en: { about:"About", approach:"Approach", schedule:"Calendar", payments:"Registration & payment", clinic:"Torsten Clinic", asia:"Japan Access", partners:"Partners", contact:"Contact", whatsapp:"Talk to RBA", explore:"EXPLORE", follow:"FOLLOW / CONTACT", statement:<>Participation. Development. Education.<br/>A national basketball platform.</>, safeguard:"Child safeguarding, media consent and context guide every public field story.", message:"Hello RBA, I would like to ask about a clinic, event, Japan–Asia exchange or partnership." },
  ja: { about:"RBAについて", approach:"育成方針", schedule:"開催日程", payments:"申込・決済", clinic:"指導者講習", asia:"海外連携", partners:"協賛・連携", contact:"お問い合わせ", whatsapp:"WhatsAppで相談", explore:"サイト案内", follow:"公式チャンネル", statement:<>育成の選択肢を、全国へ。<br/>日本とアジアをつなぐバスケットボール・プラットフォーム。</>, safeguard:"子どもの安全、写真・映像の利用、参加時のルールは安全方針にまとめています。", message:"RBAについて相談があります。クリニック、イベント、海外交流、協賛について詳しく教えてください。" },
  "zh-tw": { about:"關於RBA", approach:"培育理念", schedule:"活動日程", payments:"報名・付款", clinic:"教練講座", asia:"日本交流", partners:"合作夥伴", contact:"聯絡我們", whatsapp:"WhatsApp洽詢", explore:"網站導覽", follow:"官方平台", statement:<>把世界標準帶給日本的孩子。<br/>成為連結日本與亞洲的培育橋樑。</>, safeguard:"所有公開內容均重視兒少安全、影像使用同意與完整脈絡。", message:"您好RBA，我想詢問訓練營、日本交流、教練講座或合作方案。" },
  "zh-cn": { about:"关于RBA", approach:"培育理念", schedule:"活动日程", payments:"报名·付款", clinic:"教练讲座", asia:"日本交流", partners:"合作伙伴", contact:"联系我们", whatsapp:"WhatsApp咨询", explore:"网站导航", follow:"官方平台", statement:<>把世界标准带给日本的孩子。<br/>成为连接日本与亚洲的培育桥梁。</>, safeguard:"所有公开内容均重视儿童安全、影像使用同意与完整语境。", message:"您好RBA，我想咨询训练营、日本交流、教练讲座或合作方案。" },
  ko: { about:"RBA 소개", approach:"육성 철학", schedule:"프로그램 일정", payments:"신청・결제", clinic:"코치 클리닉", asia:"일본 교류", partners:"파트너십", contact:"문의하기", whatsapp:"WhatsApp 상담", explore:"사이트 안내", follow:"공식 채널", statement:<>세계적 기준을 일본의 아이들에게.<br/>일본과 아시아를 잇는 육성의 다리.</>, safeguard:"모든 공개 콘텐츠는 아동 보호, 촬영·게시 동의와 정확한 맥락을 우선합니다.", message:"안녕하세요 RBA. 클리닉, 일본 교류, 코치 교육 또는 파트너십에 대해 문의하고 싶습니다." },
} as const;


const languageLabels:Record<Locale,string>={en:"EN",ja:"日本語","zh-tw":"繁中","zh-cn":"简中",ko:"한국어"};
const governanceLabels:Record<Locale,string>={en:"Organisation & governance",ja:"団体概要・会則","zh-tw":"團體概要・規章","zh-cn":"团体概要·规章",ko:"단체 개요・규약"};
const safetyLabels:Record<Locale,string>={en:"Terms & safeguarding",ja:"参加規約・安全・キャンセル","zh-tw":"參加規範・安全・取消","zh-cn":"参加规范·安全·取消",ko:"참가 규정・안전・취소"};
const paymentsHelpLabels:Record<Locale,string>={en:"Payment and receipt help",ja:"決済・領収書のご案内","zh-tw":"付款及收據指南","zh-cn":"付款及收据指南",ko:"결제 및 영수증 안내"};

// Grouped site index: a short list of top-level groups, each with its pages
// nested underneath. The mobile menu collapses each group; the footer shows
// the same groups with their pages indented. No page is added or removed —
// the flat 20+ item list is only reorganised.
type NavLeaf = readonly [string, string];
type NavGroup = {
  label: string;
  href?: string;
  items: readonly NavLeaf[];
  tail?: { label: string; items: readonly NavLeaf[] };
};

const purposeLabels:Record<Locale,string>={
  en:"RBA operates for youth development, not the distribution of profits. Participation fees support safe, sustainable activities. The current Japanese bylaws prohibit distributing surpluses to members.",
  ja:"RBAは育成年代の健全育成・交流を目的として運営します。参加費は活動と安全管理の財源とし、剰余金を構成員に分配しないことを会則で定めています。",
  "zh-tw":"RBA以青少年培育與交流為宗旨。參加費用於支持活動與安全管理；現行日文規章規定盈餘不得分配給成員。",
  "zh-cn":"RBA以青少年培育与交流为宗旨。参加费用用于支持活动与安全管理；现行日文规章规定盈余不得分配给成员。",
  ko:"RBA는 유소년 육성과 교류를 목적으로 운영됩니다. 참가비는 활동 및 안전 관리를 위한 재원이며, 현행 일본어 규약에 따라 잉여금을 구성원에게 분배하지 않습니다."
};


// A translated equivalent is used only where a dedicated route is not yet published.
function localizedEquivalent(locale:Locale, page?:LanguagePage):LanguagePage|undefined{
  if(page==="minibasket-support"&&locale!=="ja")return "families";
  if(page==="work-with-rba"&&(locale==="zh-tw"||locale==="ko"))return "organizer";
  return page;
}
export function localePath(locale:Locale, page?:LanguagePage){
  const prefix=locale==="en"?"":`/${locale}`;
  const destination=localizedEquivalent(locale,page);
  return destination?`${prefix}/${destination}`:prefix||"/";
}
function languageSwitchLabel(lang:Locale,page?:LanguagePage){
  if(localizedEquivalent(lang,page)===page)return languageLabels[lang];
  const label={en:"Related information",ja:"関連案内","zh-tw":"相關資訊","zh-cn":"相关信息",ko:"관련 안내"}[lang];
  return languageLabels[lang]+" · "+label;
}


export function SiteFrame({ children, locale="en", languagePage }: { children:React.ReactNode; locale?:Locale; languagePage?:LanguagePage; compact?:boolean }) {
  const c=labels[locale];
  const whatsappHref=`https://wa.me/818032483703?text=${encodeURIComponent(c.message)}`;
  const governanceHref=localePath(locale,"about/governance");
  const authReady=process.env.RBA_AUTH_EMAIL_READY==="true";
  // Always enter through the member app when auth is live. Existing sessions open immediately; signed-out users are redirected to login and returned to the app afterwards.
  const memberHref=authReady?`${locale==="en"?"":`/${locale}`}/my-homecourt/app`:localePath(locale,"my-homecourt");
  const navGroups: readonly NavGroup[] = locale==="ja" ? [
    { label:"スクール・体験", href:"/ja/sendai-school", items:[
      ["U12","/ja/u12"],["U15","/ja/u15"],["GREAM","/ja/gream"],["クリニック","/ja/opportunities"],["RTB・身体能力開発","/ja/rtb"],["開催日程","/ja/schedule"],
    ]},
    { label:"育つ現場（メディア）", href:"/ja/media", items:[] },
    { label:"指導者の学び・D-HUB", href:"/ja/d-hub", items:[
      ["指導者の学び","/ja/journal"],["D-HUBパートナー","/ja/d-hub/partners"],
    ]},
    { label:"海外交流", href:"/ja/international", items:[] },
    { label:"料金・申込", items:[
      ["サービス・料金","/ja/services"],["申込・決済","/ja/registration"],["継続プラン・会員","/ja/membership"],["決済・領収書のご案内","/ja/payments"],
    ]},
    { label:"RBAについて", href:"/ja/about", items:[
      ["実績","/ja/results"],["最新情報・運営状況","/ja/updates"],["パートナー","/ja/partners"],["RBAを応援する","/ja/support"],["MY HOME COURT",memberHref],[governanceLabels[locale],governanceHref],[safetyLabels[locale],localePath(locale,"policies")],
    ], tail:{ label:"地域", items:[["RBA福岡","/ja/fukuoka"],["RBA佐賀","/ja/saga"],["RBA沖縄・会員相談","/ja/okinawa"]] } },
    { label:"お問い合わせ", href:"/ja/contact", items:[] },
  ] : locale==="zh-cn" ? [
    { label:"篮球学校／体验", href:"/zh-cn/sendai-school", items:[
      ["U12","/zh-cn/u12"],["U15","/zh-cn/u15"],["GREAM","/zh-cn/gream"],["RTB体能训练","/zh-cn/rtb"],["活动日程","/zh-cn/schedule"],
    ]},
    { label:"教练教育", href:"/zh-cn/d-hub/coaches", items:[
      ["RBA JOURNAL","/zh-cn/journal"],
    ]},
    { label:"赴日篮球交流", href:"/zh-cn/international", items:[] },
    { label:"服务与费用", href:"/zh-cn/services", items:[
      [c.payments,localePath(locale,"registration")],[paymentsHelpLabels[locale],localePath(locale,"payments")],
    ]},
    { label:"关于RBA", href:"/zh-cn/about", items:[
      ["合作伙伴","/zh-cn/partners"],["MY HOME COURT",memberHref],[governanceLabels[locale],governanceHref],[safetyLabels[locale],localePath(locale,"policies")],
    ]},
    { label:"联系我们", href:"/zh-cn/contact", items:[] },
  ] : locale==="zh-tw" ? [
    { label:"籃球學校／體驗", href:"/zh-tw/sendai-school", items:[
      ["U12","/zh-tw/u12"],["U15","/zh-tw/u15"],["GREAM","/zh-tw/gream"],["RTB體能訓練","/zh-tw/rtb"],["活動日程","/zh-tw/schedule"],
    ]},
    { label:"教練教育", href:"/zh-tw/d-hub/coaches", items:[
      ["RBA JOURNAL","/zh-tw/journal"],
    ]},
    { label:"赴日籃球交流", href:"/zh-tw/international", items:[] },
    { label:"服務與費用", href:"/zh-tw/services", items:[
      [c.payments,localePath(locale,"registration")],[paymentsHelpLabels[locale],localePath(locale,"payments")],
    ]},
    { label:"關於RBA", href:"/zh-tw/about", items:[
      ["合作夥伴","/zh-tw/partners"],["MY HOME COURT",memberHref],[governanceLabels[locale],governanceHref],[safetyLabels[locale],localePath(locale,"policies")],
    ]},
    { label:"聯絡我們", href:"/zh-tw/contact", items:[] },
  ] : [
    { label:({en:"Activities","zh-tw":"尋找活動","zh-cn":"寻找活动",ko:"활동 찾기",ja:"活動を探す"})[locale], href:localePath(locale,"opportunities"), items:[
      [c.schedule,localePath(locale,"schedule")],
    ]},
    { label:({en:"Learning","zh-tw":"培育學習","zh-cn":"培育学习",ko:"육성 배우기",ja:"育成を学ぶ"})[locale], href:localePath(locale,"journal"), items:[] },
    { label:({en:"International","zh-tw":"國際交流","zh-cn":"国际交流",ko:"국제 교류",ja:"海外交流"})[locale], href:localePath(locale,"international"), items:[
      [({en:"Host / partner","zh-tw":"主辦・合作","zh-cn":"主办·合作",ko:"개최·협력",ja:"開催・連携"})[locale],localePath(locale,"organizer")],
    ]},
    { label:({en:"Services & fees","zh-tw":"服務與費用","zh-cn":"服务与费用",ko:"서비스·요금",ja:"サービス・料金"})[locale], href:localePath(locale,"services"), items:[
      [paymentsHelpLabels[locale],localePath(locale,"payments")],
    ]},
    { label:c.about, href:localePath(locale,"about"), items:[
      ["MY HOME COURT",memberHref],[governanceLabels[locale],governanceHref],[safetyLabels[locale],localePath(locale,"policies")],
    ]},
    { label:c.contact, href:localePath(locale,"contact"), items:[] },
  ];
  // Display only four first-level routes in the desktop header. The full grouped index remains in the menu and footer.
  const primaryNav: readonly (readonly [string,string])[] = locale==="ja"
    ? [["申込・決済","/ja/registration"],["スクール・体験","/ja/sendai-school"],["指導者の学び","/ja/coaches"],["海外交流","/ja/international"]]
    : locale==="zh-cn"?[["报名与付款","/zh-cn/registration"],["活动日程","/zh-cn/schedule"],["服务与费用","/zh-cn/services"],["赴日篮球交流","/zh-cn/international"]]: locale==="zh-tw"?[["報名與付款","/zh-tw/registration"],["活動日程","/zh-tw/schedule"],["服務與費用","/zh-tw/services"],["赴日籃球交流","/zh-tw/international"]]: locale==="en"?[["Events","/schedule"],["Register & pay","/registration"],["Services & fees","/services"],["International","/international"]]:[[c.payments,localePath(locale,"registration")],["활동 찾기",localePath(locale,"opportunities")],["육성 배우기",localePath(locale,"journal")],["개최·협력",localePath(locale,"organizer")]];
  return <div className={`site-shell locale-${locale} ${brandStyles.theme}`} lang={locale==="zh-tw"?"zh-Hant-TW":locale==="zh-cn"?"zh-Hans-CN":locale}><DocumentLanguage language={locale==="zh-tw"?"zh-Hant-TW":locale==="zh-cn"?"zh-Hans-CN":locale}/>
    <a className="skip-link" href="#main-content">{({en:"Skip to content",ja:"本文へ移動","zh-tw":"跳至內容","zh-cn":"跳至内容",ko:"본문으로 이동"})[locale]}</a>
    <header className={`site-header ${navigationStyles.header}`}>
      <a href={localePath(locale)} className="brand-lockup" aria-label={ui(locale,"home")}><Image className="brand-logo" src="/rba-logo-original.jpg" alt="Riot Basketball Academy RBA logo" width={203} height={312} priority/><span>RIOT BASKETBALL<br/>ACADEMY</span></a>
      <nav aria-label={ui(locale,"nav")}>{primaryNav.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
      <details className="mobile-site-menu"><summary>{({en:"MENU",ja:"メニュー","zh-tw":"選單","zh-cn":"菜单",ko:"메뉴"})[locale]}</summary><div><a className="mobile-menu-primary" href={localePath(locale,"registration")}>{c.payments}<ArrowRight size={16}/></a><a className="mobile-menu-member" href={memberHref}><House size={16} aria-hidden="true"/>{({en:"MY HOMECOURT / RBA ID",ja:"MY HOMECOURT・RBA ID","zh-tw":"MY HOMECOURT / RBA ID","zh-cn":"MY HOMECOURT / RBA ID",ko:"MY HOMECOURT / RBA ID"})[locale]}<ArrowRight size={16} aria-hidden="true"/></a>{navGroups.map(group=>group.items.length===0?<a key={group.href} href={group.href}>{group.label}</a>:<details className="mobile-menu-group" key={group.label}><summary>{group.href?<a href={group.href}>{group.label}</a>:<span>{group.label}</span>}<ChevronDown size={17} aria-hidden="true"/></summary><div className="mobile-menu-sub">{group.items.map(([label,href])=><a key={href+label} href={href}>{label}</a>)}{group.tail&&<><p className="mobile-menu-subhead">{group.tail.label}</p>{group.tail.items.map(([label,href])=><a key={href+label} href={href}>{label}</a>)}</>}</div></details>)}{locale==="zh-cn"&&<a href="/zh-cn/contact#wechat">微信中文咨询</a>}<div className="mobile-menu-languages" role="group" aria-label="Language / 言語">{(Object.keys(languageLabels) as Locale[]).map(lang=><a key={lang} href={localePath(lang,languagePage)} aria-current={lang===locale?"true":undefined} hrefLang={lang==="zh-tw"?"zh-Hant-TW":lang==="zh-cn"?"zh-Hans":lang} title={languageSwitchLabel(lang,languagePage)} aria-label={languageSwitchLabel(lang,languagePage)}>{languageLabels[lang]}{localizedEquivalent(lang,languagePage)!==languagePage&&<span aria-hidden="true"> ↗</span>}</a>)}<a href={malayPathFor(languagePage)} hrefLang="ms" lang="ms" aria-label="Bahasa Melayu · Panduan berkaitan">BM ↗</a></div></div></details>
      <div className="header-actions">
        <a href={memberHref} className="header-member"><House size={17}/><span>{({en:"RBA ID",ja:"RBA ID","zh-tw":"RBA ID","zh-cn":"RBA ID","ko":"RBA ID"})[locale]}</span><ArrowRight size={14}/></a>
        <a href={locale==="zh-cn"?"/zh-cn/contact#wechat":whatsappHref} className="header-whatsapp" target={locale==="zh-cn"?undefined:"_blank"} rel={locale==="zh-cn"?undefined:"noreferrer"}><MessageCircle size={16}/><span>{locale==="zh-cn"?"微信咨询":"WhatsApp"}</span></a>
        <a href={localePath(locale,"contact")} className="header-contact">{c.contact}<ArrowUpRight size={15}/></a>
        <div className="language-links" role="group" aria-label="Language / 言語 / 語言 / 언어">{(Object.keys(languageLabels) as Locale[]).map(lang=><a key={lang} href={localePath(lang,languagePage)} aria-current={lang===locale?"true":undefined} hrefLang={lang==="zh-tw"?"zh-Hant-TW":lang==="zh-cn"?"zh-Hans":lang} title={languageSwitchLabel(lang,languagePage)} aria-label={languageSwitchLabel(lang,languagePage)}>{languageLabels[lang]}{localizedEquivalent(lang,languagePage)!==languagePage&&<span aria-hidden="true"> ↗</span>}</a>)}<a href={malayPathFor(languagePage)} hrefLang="ms" lang="ms" aria-label="Bahasa Melayu · Panduan berkaitan">BM ↗</a></div>
      </div>
    </header>
    <PublicUpdateBanner locale={locale}/>
    <QuickActions locale={locale}/>
    <main id="main-content">{children}<DevelopmentJourneyLink/></main>
    <footer className="site-footer">
      <div className="footer-brand"><Image className="footer-logo" src="/rba-logo-original.jpg" alt="Riot Basketball Academy RBA logo" width={203} height={312}/><p>{c.statement}</p></div>
      <div><p className="footer-label">{c.explore}</p>{navGroups.map(group=>group.items.length===0?<a key={group.href} href={group.href}>{group.label}</a>:<div className="footer-nav-group" key={group.label}>{group.href?<a className="footer-group-head" href={group.href}>{group.label}</a>:<p className="footer-group-head">{group.label}</p>}{group.items.map(([label,href])=><a key={href+label} href={href}>{label}</a>)}{group.tail&&<><p className="footer-group-subhead">{group.tail.label}</p>{group.tail.items.map(([label,href])=><a key={href+label} href={href}>{label}</a>)}</>}</div>)}{locale==="en" && <a href="/results">Track record</a>}</div>
      <div><p className="footer-label">{c.follow}</p><a href={localePath(locale,"social")}>{({en:"All channels",ja:"公式SNS・発信","zh-tw":"所有官方平台","zh-cn":"所有官方平台",ko:"공식 채널 모음"})[locale]}</a>{locale==="ja"&&<a href="/ja/links">SNS用公式リンク集</a>}<a href={locale==="zh-cn"?"/zh-cn/contact#wechat":whatsappHref} target={locale==="zh-cn"?undefined:"_blank"} rel={locale==="zh-cn"?undefined:"noreferrer"}>{locale==="zh-cn"?"微信 JPNentry":"WhatsApp"}</a>{locale==="ja"?<a href="https://note.com/rba_official" target="_blank" rel="noopener noreferrer">RBA公式note ↗</a>:null}</div>
      <div className="footer-legal"><p>{ui(locale,"city")}</p><p>{ui(locale,"representative")}</p><p>© 2026 Riot Basketball Academy</p><p className="footer-purpose">{purposeLabels[locale]}</p><p>{c.safeguard}</p><a href={governanceHref}>{governanceLabels[locale]}</a><a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a><a href={localePath(locale,"policies")}>{({en:"Privacy · Terms · Safety · Cancellation",ja:"プライバシー・参加規約・安全・キャンセル","zh-tw":"隱私・條款・安全・取消政策","zh-cn":"隐私·条款·安全·取消政策",ko:"개인정보・약관・안전・취소 정책"})[locale]}</a></div>
    </footer>
  </div>;
}

