import { QuickActions } from "@/components/quick-actions";
import { ClinicEntryList } from "@/components/clinic-entry-list";
import type { Metadata } from "next";
import Image from "next/image";
import { GrowthClickTracking } from "@/components/growth-click-tracking";
import styles from "./links.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "RBA公式リンク集｜保護者・指導者・参加できる活動",
  description: "Riot Basketball Academy公式。参加できる活動、育成記事、指導者教育、チーム指導、国際交流、企業連携への公式入口です。",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://riotbasketballacademy.com/ja/links" },
  openGraph: {
    title: "RBA｜保護者・指導者・育成の機会",
    description: "参加する、学ぶ、チームに呼ぶ。目的別に公式案内へ進めます。",
    url: "https://riotbasketballacademy.com/ja/links",
    type: "website",
    images: [{url:"https://riotbasketballacademy.com/rba-logo-original.jpg"}],
  },
};

const featured = [
  {id:"events",label:"01 / JOIN RBA",title:"クリニック・キャンプ・大会",description:"開催地、対象年代、参加条件、最新の募集状況を公式ページで確認。",href:"/ja/opportunities",action:"参加できる活動を探す",style:"primary"},
  {id:"families",label:"02 / PLAYER & FAMILY",title:"選手・保護者の方",description:"育成環境、出場機会、チーム選びについて学び、次の機会を探す。",href:"/ja/families",action:"保護者向けの入口へ",style:"standard"},
  {id:"coaches",label:"03 / COACH EDUCATION",title:"指導者の学び・D-HUB",description:"練習設計、指導者教育、会員プログラムの内容と正式条件。",href:"/ja/d-hub/coaches",action:"指導者教育を見る",style:"standard"},
  {id:"teams",label:"04 / TEAM DEVELOPMENT",title:"チーム指導・地域での開催",description:"クラブや学校への訪問指導、地域クリニック、継続育成の相談。",href:"/ja/team-training",action:"チーム向けの案内を見る",style:"standard"},
  {id:"international",label:"05 / GLOBAL NETWORK",title:"国際交流・日本への遠征",description:"海外チームとの交流、来日プログラム、国際大会への挑戦。",href:"/ja/international",action:"国際交流を見る",style:"standard"},
] as const;

const more = [
  {title:"企画別の公式申込・決済",href:"/ja/registration",id:"registration"},
  {title:"RBA JOURNAL｜育成の記事を読む",href:"/ja/journal",id:"journal"},
  {title:"Torsten Loibl｜講習・録画の公式案内",href:"/ja/events/torsten-loibl-online-clinic",id:"torsten"},
  {title:"MY HOME COURT｜RBA ID・継続育成",href:"/ja/my-homecourt",id:"homecourt"},
  {title:"D-HUB PLAYERS｜選手の学び",href:"/ja/d-hub/players",id:"dhub-players"},
  {title:"D-HUB｜学びのプログラム一覧",href:"/ja/d-hub",id:"dhub"},
  {title:"仙台U12・U15スクール｜会場許可後の体験相談",href:"/ja/sendai-school",id:"school"},
  {title:"GREAM仙台｜地域クラブの案内",href:"/ja/gream-sendai",id:"gream-sendai"},
  {title:"地域でクリニックを開催する",href:"/ja/clinic-request",id:"clinic-host"},
  {title:"RBA千葉 育成リーグ｜チーム参加条件・相談",href:"/ja/events/chiba-development-league-2027-01-24",id:"chiba-league"},
  {title:"GREAM仙台｜体験・参加相談",href:"/ja/gream-sendai/monthly-trial",id:"gream-trial"},
  {title:"GREAM｜地域のU15クラブ",href:"/ja/gream",id:"gream"},
  {title:"企業広告・協賛・共同企画",href:"/ja/partners",id:"partners"},
  {title:"公式サービス・料金一覧",href:"/ja/services",id:"services"},
  {title:"RBA COLLECTION｜公式ウェア",href:"/ja/store",id:"store"},
  {title:"RBA応援メンバー",href:"/ja/supporters",id:"supporter"},
  {title:"お問い合わせ",href:"/ja/contact",id:"contact"},
  {title:"RBA公式サイト",href:"/ja",id:"home"},
] as const;

export default function RbaLinkInBioPage() {
  return <main id="main-content" lang="ja" className={styles.page}>
    <GrowthClickTracking />
    <div className={styles.container}>
      <header className={styles.hero}>
        <a href="/ja" aria-label="Riot Basketball Academy公式サイトに戻る" data-growth-id="bio-logo-home">
          <Image src="/rba-logo-original.jpg" alt="RBA公式ロゴ" width={66} height={92} priority className={styles.logo} />
        </a>
        <p className={styles.brand}>RIOT BASKETBALL ACADEMY</p>
        <h1>バスケットボールの<br/>次の一歩を。</h1>
        <p className={styles.lead}>参加する。学ぶ。チームに呼ぶ。<br/>目的に合う公式案内をお選びください。</p>
        <span className={styles.region}>仙台から、全国・アジアへ。</span>
      </header>
      <QuickActions locale="ja"/>
      <ClinicEntryList source="bio" />
      <nav aria-label="RBAの公式案内リンク" className={styles.links}>
        {featured.map(item=><a key={item.id} className={item.style==="primary"?styles.featured:styles.card} href={item.href} data-growth-id={`bio-${item.id}`}>
          <span className={styles.eyebrow}>{item.label}</span>
          <strong>{item.title}</strong>
          <span className={styles.description}>{item.description}</span>
          <span className={styles.action}>{item.action} <span aria-hidden="true">→</span></span>
        </a>)}
      </nav>
      <nav className={styles.more} aria-label="その他の公式窓口">
        {more.map(item=><a href={item.href} key={item.id} data-growth-id={`bio-${item.id}`}>{item.title}<span aria-hidden="true">↗</span></a>)}
      </nav>
      <nav className={styles.languages} aria-label="Language"><a href="/links" lang="en" data-growth-id="bio-language-en">English</a><a href="/zh-tw/opportunities" lang="zh-Hant" data-growth-id="bio-language-zh-tw">繁體中文活動</a><a href="/ko/opportunities" lang="ko" data-growth-id="bio-language-ko">한국어 활동</a></nav>
      <p className={styles.notice}>相談・意向登録・決済・参加確定は、それぞれ異なる手続きです。開催日・参加費・会場・安全上の条件は、各公式ページでご確認ください。未成年者の参加相談は保護者の方からお願いいたします。</p>
      <footer>© 2026 Riot Basketball Academy <a href="/ja/policies">プライバシー・安全方針</a></footer>
    </div>
  </main>;
}
