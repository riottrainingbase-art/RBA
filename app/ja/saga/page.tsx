import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { sagaAllOffers, sagaWinterEarlybird, isSagaWinterEarlybirdOpen, sagaWinterDay2, sagaEntryMode, isSagaDirectCheckoutOpen } from "@/lib/saga-winter-2026";
import { sagaAdmin } from "@/lib/saga-winter-server";
import { KyushuContact } from "@/components/kyushu-contact";
import eventStyles from "@/components/event-registration.module.css";
import { SagaRegistrationPicker } from "@/components/saga-registration-picker";
import { EventPaymentHelp } from "@/components/payment-help";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  BookOpen,
  Compass,
  HeartHandshake,
  MapPin,
  Repeat2,
  ShieldCheck,
  Target,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";
import { SiteFrame } from "@/components/site-frame";
import { SagaWinterReport, SagaNextSteps } from "@/components/saga-winter-report";

export const metadata: Metadata = {
  title: { absolute: "佐賀のバスケットボールクリニック・キャンプ｜U8・U10・U12・U15｜RBA佐賀" },
  description:
    "Riot Basketball Academy（RBA）の佐賀での活動をまとめた公式ページです。2025年から続く育成年代のバスケットボールクリニック・2DAYS CAMPの歩み、育成内容、2026年12月28日・29日の年末クリニック、今後の展開を紹介します。",
  keywords: [
    "佐賀 バスケ",
    "佐賀 バスケットボール",
    "佐賀 バスケ クリニック",
    "佐賀 ミニバス",
    "佐賀 U12 バスケ",
    "佐賀 U15 バスケ",
    "バスケットボール キャンプ 佐賀",
    "Riot Basketball Academy",
    "RBA 佐賀",
  ],
  alternates: { canonical: "https://riotbasketballacademy.com/ja/saga" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "RBA佐賀｜一度きりで終わらない育成機会を",
    description:
      "佐賀で継続してきた育成年代のバスケットボールクリニック・キャンプと、2026年末・その先の育成機会を紹介します。",
    url: "https://riotbasketballacademy.com/ja/saga",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "website",
    images: ["https://riotbasketballacademy.com/rba-court-hero.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "RBA佐賀｜育成年代バスケットボール",
    description: "2025年から続く佐賀での活動と、2026年末・その先の育成機会を紹介します。",
    images: ["https://riotbasketballacademy.com/rba-court-hero.png"],
  },
};

const history = [
  {
    index: "01",
    date: "2025 / SEP",
    title: "佐賀・育成クリニック",
    body:
      "佐賀での活動は2025年9月に始まりました。小学生を中心に中学生までを対象とし、これまでに22名分の申込みがありました。",
  },
  {
    index: "02",
    date: "2026 / JAN",
    title: "佐賀・2DAYS CAMP",
    body:
      "1月24日・25日に開催。単発の技術練習で終わらせず、2日間を通して学びを積み上げる形式で実施しました。28名分のお申し込みを確認しています。",
  },
  {
    index: "03",
    date: "2026 / JUL",
    title: "SUMMER DEVELOPMENT",
    body:
      "7月4日・5日に開催。1日参加や午前のみの参加枠も設け、家庭の予定や所属チームでの活動と両立しやすい形に広げました。42名分のお申し込みを確認しています。",
  },
  {
    index: "04",
    date: "2026 / OCT",
    title: "SAGA × FUKUOKA 2DAYS",
    body:
      "U8・U10・U12・U15を対象に、基礎から1on1、2on2・3on3、スペーシング、5on5へつなぐDevelopment Campを実施しました。17名分のお申し込みを確認しています。",
  },
  {index:"05",date:"2026 / DEC",title:"SAGA WINTER CLINIC",body:"12月28日・29日に年末クリニックを開催。選手・保護者・関係者の皆さまと、協賛いただいた361°様に心より感謝申し上げます。"},
];

const principles = [
  [
    "01",
    "今の所属のまま参加できる",
    "RBA佐賀は、クラブ移籍やチーム勧誘を目的とした活動ではありません。今いるチームを大切にしながら、普段とは異なる環境で得た学びを日々の活動へ持ち帰れる場をつくります。",
  ],
  [
    "02",
    "現在のレベルだけで参加を決めない",
    "現在の技術レベルだけで参加の可否を決めません。年代、経験、理解度に合わせて、挑戦できる課題やゲームの条件を調整します。",
  ],
  [
    "03",
    "技術と判断を切り離さない",
    "ドリブルやシュートを覚えるだけでなく、相手・味方・スペースを見て、いつ何を使うのかまでゲームの中で学びます。",
  ],
  [
    "04",
    "一度で終わらせない",
    "佐賀で継続して開催し、前回の学びから次の課題へ進めることを大切にします。参加履歴や次の機会も、MY HOME COURTにつなげられる形を整えていきます。",
  ],
];

const programme = [
  [
    "01",
    "FOUNDATION",
    "フットワーク、ボールハンドリング、パス、フィニッシュ、シュート。動作を覚えることだけでなく、ゲームで使うための土台をつくります。",
  ],
  [
    "02",
    "1ON1 → SMALL SIDED GAME",
    "1on1から2on2・3on3へ。相手、味方、スペースを見ながら、自分で判断する回数を増やします。",
  ],
  [
    "03",
    "SPACING & DECISION MAKING",
    "どこへ動くか、いつ攻めるか、いつパスするか。決められた形の再現だけではなく、状況から判断することを重視します。",
  ],
  [
    "04",
    "GAME TRANSFER",
    "3x3、アドバンテージゲーム、5on5へ。練習で身につけたことを、相手の守備や味方との関係がある実戦の中で使える力へつなげます。",
  ],
];

const audiences = [
  [
    "PLAYER / FAMILY",
    "選手・保護者",
    "今の所属を続けながら、普段とは違う環境でも学びたい。試合で使える技術や判断を増やしたい。",
    "/ja/opportunities",
    "募集中の活動を見る",
  ],
  [
    "COACH",
    "指導者",
    "練習設計や育成年代への関わり方を学びたい。選手と一緒に、現場から学びたい。",
    "/ja/coaches",
    "指導者向け情報を見る",
  ],
  [
    "LOCAL HOST",
    "地域開催を支える方",
    "体育館や地域のネットワークを生かして、佐賀で継続的な育成機会を一緒につくりたい。",
    "/ja/regional-host",
    "地域開催について見る",
  ],
  [
    "PARTNER",
    "企業・団体",
    "地域の子どもたちの参加機会を広げ、会場確保や安全な運営、県外・海外交流を支えたい。",
    "/ja/partners",
    "協賛・連携を見る",
  ],
];

const roadmap = [
  [
    "NOW",
    "年末クリニック開催終了",
    "12月28日・29日に開催しました。ご参加いただいた皆さま、そして361°様、ご協賛ありがとうございました。",
  ],
  [
    "NEXT",
    "年に数回、また参加できる機会へ",
    "春・夏・秋・冬など、学校行事や大会日程、会場の状況を見ながら継続開催を検討します。毎回ゼロから始めるのではなく、前回からの成長を次の学びへつなげます。",
  ],
  [
    "DEVELOP",
    "実戦の機会と、指導者が学べる場を増やす",
    "クリニックだけでなく、3x3や小局面ゲーム、交流ゲーム、指導者向けの学習機会など、地域に必要な形を段階的に検討します。",
  ],
  [
    "CONNECT",
    "佐賀から県外・アジアへ",
    "希望する選手・指導者が、準備状況に応じてRBAの全国キャンプや県外交流、Japan × Asiaの国際交流に挑戦できるよう、次の選択肢を用意します。",
  ],
];

const faq = [
  [
    "今のチームに所属したまま参加できますか？",
    "はい。RBA佐賀は所属変更を前提とした活動ではありません。普段のミニバス、クラブ、部活動を続けながら参加できます。",
  ],
  [
    "初心者や経験の浅い選手でも参加できますか？",
    "原則として、開催ごとの対象カテゴリーに該当し、定員に空きがあれば参加できます。経験年数や現在の技術レベルだけで線引きせず、年代や経験に応じて課題を調整します。詳細は各回の募集要項をご確認ください。",
  ],
  [
    "U8・U10・U12・U15は同じ内容ですか？",
    "すべてのカテゴリーに同じ内容をそのまま当てはめることはしません。身体の発達や理解度、競技経験を見ながら、扱う課題やゲームの条件を調整します。",
  ],
  [
    "シュートやドリブルなど個人スキルも練習しますか？",
    "行います。ただし、技術を形だけ覚えて終わるのではなく、相手・味方・スペースがある状況で『いつ使うか』までつなげることを重視します。",
  ],
  [
    "保護者や指導者は見学できますか？",
    "年末クリニックは保護者の見学が可能です。見学場所・撮影等のルールは当日案内に従ってください。",
  ],
  [
    "12月28日・29日の申込はもうできますか？",
    "参加プランごとの受付状況をこのページの開催案内・申込欄でご確認ください。宿泊・交通費は参加費に含みません。",
  ],
];

export const dynamic = "force-dynamic";
function isPlanOpen(starts: string, now = Date.now()) { return now < Date.parse(starts) - 3600000; }
export default async function SagaPage() {
  const earlybirdOpen = isSagaWinterEarlybirdOpen();
  let databaseReady = false;
  if (isSagaDirectCheckoutOpen()) {
    try {
      const admin = sagaAdmin();
      if (admin) {
        const {data,error} = await admin.from("saga_winter_cutover").select("ready").eq("id",true).maybeSingle();
        databaseReady = !error && data?.ready === true;
      }
    } catch { /* A missing backend must never reopen old registration. */ }
  }
  const mode = sagaEntryMode(process.env,databaseReady);
  const direct = mode === "direct";
  const maintenance = mode === "maintenance";
  const accepting = Object.values(sagaAllOffers).some(p=>isPlanOpen(p.starts));
  const earlybirdAmount = sagaWinterEarlybird.amountOff;
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };

  const pageJson = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "RBA佐賀",
    url: "https://riotbasketballacademy.com/ja/saga",
    inLanguage: "ja",
    description:
      "Riot Basketball Academyが佐賀で継続して行う、育成年代向けバスケットボールクリニック・キャンプの情報。",
    dateModified: "2026-12-30",
    isPartOf: {
      "@type": "WebSite",
      name: "Riot Basketball Academy",
      url: "https://riotbasketballacademy.com/",
    },
    about: [
      "佐賀 バスケットボール",
      "ミニバス",
      "U8",
      "U10",
      "U12",
      "U15",
      "育成クリニック",
      "バスケットボールキャンプ",
    ],
    mainEntity: {
      "@type": "ItemList",
      name: "RBA佐賀の開催記録",
      itemListElement: history.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${item.date} ${item.title}`,
      })),
    },
  };

  const serviceJson = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "RBA佐賀｜育成年代バスケットボールクリニック・キャンプ",
    serviceType: "Youth basketball development clinics and camps",
    areaServed: { "@type": "AdministrativeArea", name: "佐賀県" },
    audience: [
      { "@type": "Audience", audienceType: "U8" },
      { "@type": "Audience", audienceType: "U10" },
      { "@type": "Audience", audienceType: "U12" },
      { "@type": "Audience", audienceType: "U15" },
      { "@type": "Audience", audienceType: "Parents and coaches" },
    ],
    provider: {
      "@type": "SportsOrganization",
      name: "Riot Basketball Academy",
      url: "https://riotbasketballacademy.com/",
    },
    url: "https://riotbasketballacademy.com/ja/saga",
  };

  const breadcrumbJson = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "RBA", item: "https://riotbasketballacademy.com/ja" },
      { "@type": "ListItem", position: 2, name: "RBA佐賀", item: "https://riotbasketballacademy.com/ja/saga" },
    ],
  };

  return (
    <SiteFrame locale="ja" languagePage="camp">
      <div className="journal-hub journal-cms saga-hub">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJson) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJson) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }} />

        <SagaWinterReport locale="ja"/>
        {!accepting&&<SagaNextSteps locale="ja"/>}
        <section id="next" className={eventStyles.event} aria-label="佐賀年末クリニック">
          <header className={eventStyles.hero}>
            <p className={eventStyles.kicker}>RBA SAGA × FUKUOKA / WINTER CLINIC 2026</p>
            <h1>佐賀・福岡<br/>年末バスケットボールクリニック</h1>
            <p className={eventStyles.date}>12月28日（月）・29日（火）</p>
            <p className={eventStyles.meta}>小学生・中学生（男女）／各部30名／1部から参加OK／保護者見学可能</p>
            <p className={eventStyles.meta}>{accepting?(maintenance?"受付方法を切り替えています。":"29日単日・2日間も申込受付中。"):"新規受付は終了しました。"}{earlybirdOpen?"12月20日23:59まで全プラン1,000円引き。":""}</p>
            {accepting?<a className={eventStyles.primary} href="#entry">{maintenance?"日程・料金・受付状況を見る":"日程・料金を見て申し込む"} <ArrowRight size={18}/></a>:<Link className={eventStyles.primary} href="/ja/journal/saga-winter-clinic-2026-report">開催報告・写真を見る <ArrowRight size={18}/></Link>}
          </header>
          <nav className={eventStyles.nav} aria-label="クリニック案内">
            <a href="#entry">{accepting?"料金・申込":"開催記録・既存申込"}</a><a href="#venue">日程・会場</a><a href="#preparation">持ち物・規約</a><a href="#faq">よくある質問</a>
          </nav>

          <section id="entry" className={eventStyles.section}>
            <h2>{accepting?"参加日・料金・申込":"開催終了・既存申込のお問い合わせ"}</h2>
            {accepting&&<EventPaymentHelp programme="saga" />}
            <p>練習でできることを、試合で使える力に。相手を見て判断する1対1や少人数ゲームを通して、自分で考えてプレーする経験を積みます。初参加・所属チーム不問。</p>
            {accepting&&!maintenance&&<p className={eventStyles.note}><strong>申込から参加確定まで3ステップ</strong><br/>{direct?"① プランを選び申込情報を入力 → ② その場でStripe決済 → ③ 照合後、参加確定のメールを確認。":"① 参加フォームを1回送信 → ② RBAから届くメールの決済ボタンを押す → ③ 支払い照合後、参加確定のメールを確認。"}</p>}
            {accepting&&!maintenance&&earlybirdOpen && <p className={eventStyles.note}><strong>早割適用価格：12月20日（日）23:59まで</strong><br/>{direct?"全プラン1,000円引き。対象期間中は決済画面に早割を適用します。金額をご確認ください。":"全プラン1,000円引き。早割対象の個別メールではコード SAGA1000 を事前入力した決済URLをご案内します。決済画面で割引後の金額を確認してください。"}</p>}
            {accepting&&mode==="manual"&&<p className={eventStyles.note}><strong>まず参加申込（送信だけでは請求されません）</strong><br/>参加枠・同意・既存決済の確認後、申込確認番号付きの決済案内を登録メールへお送りします。メールのボタンを1回押すと該当プランの日本語決済画面が開きます。申込確認番号欄にもメール記載の番号を入力してください。メールが届かない場合は迷惑メールフォルダをご確認のうえ、公式LINEまたはメールでご相談ください。</p>}
            {accepting&&maintenance?<div role="status" className={eventStyles.panel}><h3>現在、受付方法を切り替えています</h3><p>新規申込・決済は一時的に停止しています。すでにお申込みの方は、そのまま下の窓口へお問い合わせください。</p><a className={eventStyles.secondary} href="mailto:riot.training.base@gmail.com?subject=佐賀WINTER%20CLINIC%20申込・決済確認">申込・決済を確認する</a><p>料金・早割期限は変更していません。</p></div>:accepting?<SagaRegistrationPicker direct={direct} early={earlybirdOpen} formUrl="https://form.jotform.com/263273659493066" groups={([
                {title:"12月28日（月）のみ",short:"12/28（月）",keys:["am","pm","evening","daytime","full"]},
                {title:"12月29日（火）のみ",short:"12/29（火）",keys:["day2am","day2pm","day2full"]},
                {title:"12月28日・29日（2日間）",short:"2日間",keys:["bothdaytime","bothfull"]}
              ] as const).map(group=>({title:group.title,short:group.short,plans:group.keys.map(key=>{
                const p=sagaAllOffers[key];
                const labels:Record<keyof typeof sagaAllOffers,[string,string]>={am:["午前のみ","9:00〜12:00"],pm:["午後のみ","13:00〜16:00"],evening:["夜のみ","17:00〜19:00"],daytime:["午前＋午後","9:00〜16:00・休憩あり"],full:["全3部","9:00〜19:00・休憩あり"],day2am:["午前のみ","9:00〜12:00"],day2pm:["午後のみ","13:00〜16:00"],day2full:["終日","9:00〜16:00・休憩あり"],bothdaytime:["昼4部","両日9:00〜16:00"],bothfull:["全5部","28日の夜も含む"]};
                return {key,name:labels[key][0],time:labels[key][1],price:p.amount-(earlybirdOpen?earlybirdAmount:0),regular:p.amount,open:isPlanOpen(p.starts)};
              })}))}/>:<p>新規受付は終了しました。既存の申込については公式LINEへご相談ください。</p>}
            {accepting?<><p className={eventStyles.small}>各部30名。{maintenance?"受付再開後に空き枠をご確認ください。":direct?"決済に進む前に空き枠を確認します。":"空き状況は申込後に確認します。"}ご希望の枠が受付できない場合は<a href="https://lin.ee/5l1YG8N">公式LINE</a>へご相談ください。</p>
            <p className={eventStyles.note}><strong>お支払い後の参加確定</strong><br/>入金と申込内容を照合後、登録メールへ詳細をご案内します。受付できない場合は全額返金。すでにお支払い済みの方は再決済しないでください。</p></>:<p className={eventStyles.note}>このクリニックの新規申込は終了しました。既存の申込・決済に関するお問い合わせは<a href="https://lin.ee/5l1YG8N">公式LINE</a>へ。次回の開催希望は<a href="#saga-next">無料の希望登録</a>からお知らせください。</p>}
          </section>

          <section id="venue" className={eventStyles.section}>
            <h2>日程・会場</h2>
            <div className={eventStyles.grid}>
              <article className={eventStyles.panel}><span className={eventStyles.step}>12月28日（月）</span><h3>佐賀市内（会場詳細は申込者へ案内）</h3><ul><li>9:00〜12:00　基礎技術</li><li>13:00〜16:00　認知・判断・ゲームスキル</li><li>17:00〜19:00　シュート・実戦応用</li></ul></article>
              <article className={eventStyles.panel}><span className={eventStyles.step}>12月29日（火）</span><h3>{sagaWinterDay2.venue}</h3><p>{sagaWinterDay2.address}</p><ul><li>9:00〜12:00　基礎・1対1</li><li>13:00〜16:00　判断・ゲーム実践</li></ul><a className={eventStyles.secondary} href={sagaWinterDay2.map} target="_blank" rel="noreferrer">会場地図を開く</a></article>
            </div>
            <p className={eventStyles.small}>内容は年代・経験・疲労に応じて調整。保護者の見学は可能です。集合・駐車・見学の詳細は申込者へご案内します。食事・交通・宿泊は参加費に含みません。</p>
          </section>
          <section id="preparation" className={eventStyles.section}>
            <h2>持ち物・参加条件</h2>
            <details open><summary>持ち物・送迎・安全</summary><p>室内シューズ、ボール、飲料、タオル、着替え、昼食（必要な方）。保護者による送迎・休憩中の管理をお願いします。怪我・体調不良がある場合は無理せず事前にご相談ください。</p></details>
            <details><summary>キャンセル・返金条件</summary><p>12月20日まで100％、21〜24日50％、25日以降原則返金なし。返金不能な手数料・外部実費の取扱いは<a href="/ja/policies">RBA参加規約・返金方針</a>に従います。主催者都合の中止は全額返金または希望に応じ振替。法令が優先されます。</p></details>
            <details><summary>遠方からの参加・宿泊</summary><p>福岡・県外からの参加も歓迎します。宿泊・交通・食事は各家庭で直接ご予約・お支払いください。RBAでは手配・代金徴収を行いません。</p></details>
            <a className={eventStyles.secondary} href="https://lin.ee/5l1YG8N">申込・決済のお問い合わせ（公式LINE）</a>
          </section>
          <section id="faq" className={eventStyles.section}>
            <h2>よくある質問</h2>
            {accepting&&<details><summary>1部だけでも参加できますか？</summary><p>はい。午前、午後、夜（28日のみ）から選べます。全日程への参加は必須ではありません。</p></details>}
            <details><summary>今のチームに所属したまま参加できますか？</summary><p>はい。移籍・所属変更は不要です。小学生・中学生の男女が対象で、経験に応じて課題を調整します。</p></details>
            {accepting&&<><details><summary>申込後、いつ支払えばよいですか？</summary><p>{maintenance?"受付方法を切り替えています。既存のお申し込みについては公式窓口へご相談ください。":direct?"初めてのお申込みは、情報入力後すぐにStripeでお支払いください。":"RBAから申込確認番号付きの個別決済案内が届いたらすぐお支払いできます。"}お支払い済みの方は再決済せず、照合後に届く参加確定のメールをご確認ください。</p></details>
            <details><summary>決済後は何をすればよいですか？</summary><p>入金と申込を照合し、参加確定・集合等の詳細を登録メールへお知らせします。受付できない場合は全額返金します。</p></details></>}
            <a className={eventStyles.primary} href={accepting?"#entry":"#saga-next"}>{accepting?"料金・申込に戻る":"次の開催・地域連携へ"} <ArrowRight size={17}/></a>
          </section>
        </section>

        <details className={eventStyles.region} id="regional-information">
          <summary>RBA佐賀について・過去の開催実績・育成方針を見る</summary>
        <section className="journal-cms-hero section-pad">
          <p className="section-index">RBA SAGA / REGIONAL DEVELOPMENT</p>
          <h2>
            RBA佐賀の活動。<br />
            一度きりで終わらない、育成の機会を。
          </h2>
          <p>
            Riot Basketball Academyは2025年9月から佐賀で育成年代のクリニック・キャンプを継続しています。
            目指しているのは、強い選手だけを集めることでも、所属チームを変えてもらうことでもありません。
            今いる環境を大切にしながら、普段とは違う環境でも学び、試し、その経験を日々のバスケットボールへ持ち帰れる場所を佐賀で育てていきます。
          </p>
          <div className="saga-status-row" aria-label="ページ更新情報">
            <span>UPDATED 2026.12.30</span>
            <strong>12/28・29 開催終了／ご参加ありがとうございました</strong>
          </div>
          <div className="homecourt-launch-actions">
            <Link className="button button-dark" href="#next">
              年末クリニックの開催情報に戻る <ArrowRight size={17} />
            </Link>
            <Link className="button button-light" href="#history">
              これまでの開催を見る <ArrowRight size={17} />
            </Link>
            <a
              className="button button-light"
              href="https://lin.ee/5l1YG8N"
              target="_blank"
              rel="noreferrer"
            >
              公式LINE <BellRing size={17} />
            </a>
          </div>
        </section>

        <KyushuContact region="佐賀" />
        <nav className="saga-section-nav" aria-label="RBA佐賀 ページ内メニュー">
          <a href="#concept">RBA佐賀とは</a>
          <a href="#history">これまで</a>
          <a href="#development">育成内容</a>
          <a href="#next">12/28・29</a>
          <a href="#roadmap">今後</a>
          <a href="#faq">FAQ</a>
        </nav>

        <section className="homecourt-product-preview section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">SAGA IN NUMBERS</p>
              <h2>佐賀で、学びを積み重ねる。</h2>
            </div>
            <p>
              過去4回の申込フォームを開催ごとに整理すると、合計で延べ100名を超える申込記録があります。
              複数回の開催に申込みのある選手もおり、一度きりではない継続開催として積み上がっています。
            </p>
          </div>
          <div className="homecourt-preview-grid">
            <article>
              <Repeat2 />
              <span>CONTINUITY</span>
              <h3>2025 → 2026</h3>
              <p>季節をまたいで開催を重ね、学びを積み上げています。</p>
            </article>
            <article>
              <UsersRound />
              <span>PLAYER ENTRIES</span>
              <h3>100+</h3>
              <p>過去4回の申込記録で延べ100名超。実参加人数ではなく、申込フォームを基にした数字です。</p>
            </article>
            <article>
              <UserRoundCheck />
              <span>AGE RANGE</span>
              <h3>U8 → U15</h3>
              <p>低学年から中学生まで。年齢だけでなく、発達段階や競技経験も踏まえて設計します。</p>
            </article>
            <article>
              <MapPin />
              <span>AREA</span>
              <h3>SAGA / KYUSHU</h3>
              <p>佐賀県内外からの申込みがあり、市町村や所属の枠を越えて、九州の選手が学べる機会になっています。</p>
            </article>
          </div>
        </section>

        <section className="journal-evidence-standard section-pad" id="concept">
          <div className="section-head">
            <div>
              <p className="section-index">WHAT RBA SAGA IS</p>
              <h2>
                選抜でも、移籍先でもない。<br />
                普段の活動に、もう一つの学びを。
              </h2>
            </div>
            <p>
              RBA佐賀は、所属チームと競合する場ではありません。普段の活動だけでは得にくい刺激や学びを補い、次の成長につなげる「地域の学びの入口」として育てていきます。
            </p>
          </div>
          <div className="journal-evidence-grid">
            {principles.map(([n, title, body]) => (
              <article key={n}>
                <span>{n} / PRINCIPLE</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <div className="homecourt-private-note">
            <ShieldCheck />
            <div>
              <strong>RBA佐賀は、固定のチームや常設スクールではありません</strong>
              <p>
                RBA佐賀は現在、佐賀エリアで継続して行うクリニック、キャンプ、学習機会をまとめた地域ページです。
                選手登録や移籍を前提とせず、対象、会場、参加費、申込方法・条件は開催ごとの正式募集でご案内します。
              </p>
            </div>
          </div>
        </section>

        <section className="journal-cms-index section-pad" id="history">
          <div className="section-head">
            <div>
              <p className="section-index">HISTORY / 2025–2026</p>
              <h2>これまでの佐賀開催。</h2>
            </div>
            <p>
              開催ごとに同じメニューを繰り返すのではなく、参加する年代や地域の大会日程、選手の課題に合わせて、内容や形式を調整してきました。
            </p>
          </div>
          <div className="journal-cms-grid saga-grid-four">
            {history.map((item) => (
              <article key={item.index}>
                <span>{item.index}</span>
                <p className="note-tag">{item.date}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="homecourt-private-note">
            <ShieldCheck />
            <div>
              <strong>数字の扱いについて</strong>
              <p>
                上記の人数は、各開催の申込フォームに記録された選手名から、同一開催内の明らかな重複申込みを除いて集計した、申込記録上の人数です。
                当日の参加人数や決済人数とは異なる場合があります。キャンセル等を含む可能性があるため、実参加人数としては表示していません。
              </p>
            </div>
          </div>
          <div className="homecourt-launch-actions">
            <Link className="button button-light" href="/ja/approach">
              RBAの育成方針を見る <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section className="journal-evidence-standard section-pad" id="development">
          <div className="section-head">
            <div>
              <p className="section-index">DEVELOPMENT DESIGN</p>
              <h2>
                「できた」で終わらず、<br />
                「試合で使える」まで。
              </h2>
            </div>
            <p>
              直近の佐賀・九州での開催では、技術を単独で反復するだけで終わらせず、基礎から小局面へ、さらにゲームへとつなげることを軸にしています。
            </p>
          </div>
          <div className="journal-evidence-grid">
            {programme.map(([n, title, body]) => (
              <article key={n}>
                <span>
                  {n} / {title}
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <div className="homecourt-launch-actions">
            <Link className="button button-light" href="/ja/approach">
              RBAの育成方針を見る <BookOpen size={16} />
            </Link>
            <Link className="button button-light" href="/ja/development">
              育成ガイド <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section className="homecourt-product-preview section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">WHO THIS IS FOR</p>
              <h2>選手だけでなく、地域の皆さんとつくる。</h2>
            </div>
            <p>
              佐賀でこうした育成機会を続けていくには、選手だけでなく、保護者、指導者、会場を提供してくださる方や運営を支える方、地域の協力者、企業・団体が、それぞれ無理のない形で関われることが大切です。
            </p>
          </div>
          <div className="homecourt-preview-grid">
            {audiences.map(([label, title, body, href, cta]) => (
              <article key={label}>
                <HeartHandshake />
                <span>{label}</span>
                <h3>{title}</h3>
                <p>{body}</p>
                <Link className="text-link" href={href}>
                  {cta} <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="journal-cms-index section-pad" id="roadmap">
          <div className="section-head">
            <div>
              <p className="section-index">ROADMAP / DIRECTION, NOT A PROMISE</p>
              <h2>佐賀で、これからつくりたいこと。</h2>
            </div>
            <p>
              下記は確定した開催予定ではなく、地域のニーズ、会場の確保状況、協力体制、参加状況を見ながら進めていく方向性です。
              無理に広げるのではなく、実際に継続できる形を優先します。
            </p>
          </div>
          <div className="journal-cms-grid saga-grid-four">
            {roadmap.map(([phase, title, body], index) => (
              <article key={phase}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p className="note-tag">{phase}</p>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="journal-evidence-standard section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">RBA SAGA STANDARD</p>
              <h2>増やしたいのは、試合数ではなく学びの機会。</h2>
            </div>
            <p>
              試合をたくさんこなすことや、早い段階で勝つことだけを目的にはしません。
              一部の選手に経験が偏らないようにしながら、年代に必要な学びを練習とゲームの両方から設計します。
            </p>
          </div>
          <div className="journal-evidence-grid">
            <article>
              <Target />
              <span>01 / MODERN GAME</span>
              <h3>現代のゲームから逆算する</h3>
              <p>慣習だけでメニューを決めず、スペーシング、シュート、1on1、判断、トランジションなど、現代バスケットボールで求められる要素から課題を整理します。</p>
            </article>
            <article>
              <Compass />
              <span>02 / DECISION</span>
              <h3>答えを与えすぎない</h3>
              <p>選手が見て、考えて、選べる余白を残します。失敗もフィードバックの材料です。</p>
            </article>
            <article>
              <UsersRound />
              <span>03 / EXPERIENCE</span>
              <h3>経験を一部の選手に偏らせない</h3>
              <p>育成年代では、プレーすること自体が学びになります。練習でもゲームでも、実際にプレーする時間を大切にします。</p>
            </article>
            <article>
              <ShieldCheck />
              <span>04 / LONG TERM</span>
              <h3>長く競技を続けられる身体へ</h3>
              <p>年齢や成長段階、疲労、回復を踏まえ、必要に応じてS&amp;Cの考え方も取り入れます。</p>
            </article>
          </div>
        </section>

        <section className="journal-cms-index section-pad" id="regional-faq">
          <div className="section-head">
            <div>
              <p className="section-index">FAQ</p>
              <h2>RBA佐賀について、よくある質問。</h2>
            </div>
            <p>会場や参加条件など、開催ごとに変わる情報は正式募集時の最新情報をご確認ください。</p>
          </div>
          <div className="journal-cms-grid saga-faq-grid">
            {faq.map(([q, a], index) => (
              <article key={q}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{q}</h3>
                <p>{a}</p>
              </article>
            ))}
          </div>
          <div className="homecourt-private-note">
            <ShieldCheck />
            <div>
              <strong>開催情報は、各回の正式募集ページをご確認ください</strong>
              <p>
                このページは佐賀での活動全体をまとめた地域ページです。日時、会場、参加費、対象、定員、キャンセル条件などについて、
                各開催の正式募集ページと記載が異なる場合は、正式募集ページの最新情報を優先してください。
              </p>
            </div>
          </div>
          <div className="homecourt-launch-actions">
            <Link className="button button-light" href="/ja/policies">
              参加規約・安全方針を見る <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section className="network-release section-pad">
          <UsersRound />
          <div>
            <p className="section-index">OPEN REGIONAL PLATFORM</p>
            <h2>
              所属を変えなくても、<br />
              育成の選択肢は増やせる。
            </h2>
            <p>
              RBA佐賀が目指すのは、RBAだけで選手を育てようとすることではありません。佐賀を中心とした九州の子どもたちが、必要なときに普段とは違う学びの場にも参加できることを大切にします。
              選手、保護者、指導者、そして地域で開催を支えてくださる方々と一緒に、無理なく続けられる形をつくっていきます。
            </p>
          </div>
          <div>
            <Link className="button button-member" href="/ja/contact">
              RBA佐賀について相談する <ArrowRight size={16} />
            </Link>
            <Link className="text-link light-link" href="/ja/regions">
              全国の活動拠点を見る <ArrowRight size={16} />
            </Link>
            <Link className="text-link light-link" href="/ja/regional-host">
              地域開催への協力について見る <ArrowRight size={16} />
            </Link>
          </div>
        </section>
        </details>
      </div>
    <MobileCtaBar note={accepting?"佐賀 WINTER CLINIC｜12月28・29日":"RBA佐賀｜次の開催へ"} label={accepting?"受付・申込へ":"開催希望・相談"} href={accepting?"#entry":"#saga-next"} />
    </SiteFrame>
  );
}
