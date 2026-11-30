import { sagaWinterOffers, sagaWinterExtendedOffers, sagaAllOffers, sagaWinterGrades, sagaWinterEarlybird, isSagaWinterEarlybirdOpen, sagaWinterDay2, isSagaExpandedEntryOpen } from "@/lib/saga-winter-2026";
import { KyushuContact } from "@/components/kyushu-contact";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BellRing,
  BookOpen,
  CalendarDays,
  CheckCircle2,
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

export const metadata: Metadata = {
  title: { absolute: "佐賀のバスケットボールクリニック・キャンプ｜U8・U10・U12・U15｜RBA佐賀" },
  description:
    "Riot Basketball Academy（RBA）の佐賀での活動をまとめた公式ページです。2025年から続く育成年代のバスケットボールクリニック・2DAYS CAMPの歩み、育成内容、2026年12月28日・29日に予定している年末クリニック、今後の展開を紹介します。",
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
      "現在確認できる申込記録では、佐賀での開催は2025年9月が最初です。小学生を中心に中学生までを対象とし、22名分の申込みを確認しています。",
  },
  {
    index: "02",
    date: "2026 / JAN",
    title: "佐賀・2DAYS CAMP",
    body:
      "1月24日・25日に開催。単発の技術練習で終わらせず、2日間を通して学びを積み上げる形式で実施しました。申込記録では28名分の申込記録があります。",
  },
  {
    index: "03",
    date: "2026 / JUL",
    title: "SUMMER DEVELOPMENT",
    body:
      "7月4日・5日に開催。1日参加や午前のみの参加枠も設け、家庭の予定や所属チームでの活動と両立しやすい形に広げました。申込記録では42名分の申込記録があります。",
  },
  {
    index: "04",
    date: "2026 / OCT",
    title: "SAGA × FUKUOKA 2DAYS",
    body:
      "U8・U10・U12・U15を対象に、基礎から1on1、2on2・3on3、スペーシング、5on5へつなぐDevelopment Campを実施しました。申込記録では17名分の申込記録があります。",
  },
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
    "年末クリニックの準備",
    `12月28日は開催決定。29日は${sagaWinterDay2.venue}を確保しました。両日の料金・受付状況は開催案内をご確認ください。`,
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

const winterSessions = [
  ["01", "12/28（月）9:00–12:00", "FOUNDATIONS", "ファンダメンタル", "フットワーク、パス、フィニッシュ。見る・止まる・選ぶを基礎からゲームへつなげます。", "技術練習で何を見守るか"],
  ["02", "12/28（月）13:00–16:00", "READ & REACT", "認知・判断", "1対1、2対1、2対2から相手・味方・空間を読み、自分で選択する力を育てます。", "失敗と挑戦を成長につなげる声かけ"],
  ["03", "12/28（月）17:00–19:00", "SHOOT & APPLY", "シュート・実戦応用", "ワンハンドシュートを中心に、守備に応じてシュート・パス・ドライブを選びます。", "結果よりも判断を観察するポイント"],
  ["04", "12/29（火）9:00–12:00", "CREATE ADVANTAGE", "スペーシング・オフボール", "1対1から味方を活かす動き、パス後の移動、空間の使い方を学びます。", "ボールを持っていない時間の価値"],
  ["05", "12/29（火）13:00–16:00", "GAME TRANSFER", "ゲーム理解・実戦", "少人数ゲームを中心に学んだ原則を試し、全員が実践する機会をつくります。", "日常の練習に学びを持ち帰る方法"],
] as const;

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
    "見学は各会場のルールに従います。各部の休憩時間に保護者向けのミニ解説を実施する方針です。参加は任意で、選手の休息や見守りを優先します。",
  ],
  [
    "保護者向けの説明会は何を学べますか？",
    "練習の意図、選手の成長を観察する視点、家庭での声かけを各部の休憩中に短くお伝えします。任意参加です。会場の案内に従ってください。",
  ],
  [
    "指導者懇親会に参加できますか？",
    "12月29日のクリニック終了後に、指導者同士で育成年代の課題や地域交流を話し合う場を計画しています。会場・時間・参加条件は確定後に公式LINE等でご案内します。",
  ],
  [
    "12月28日・29日の申込はもうできますか？",
    "参加プランごとの受付状況をこのページの開催案内・申込欄でご確認ください。宿泊・交通費は参加費に含みません。",
  ],
];

export const dynamic = "force-dynamic";
export default function SagaPage() {
  const earlybirdOpen = isSagaWinterEarlybirdOpen();
  const expanded=isSagaExpandedEntryOpen();
  const canCheckout=expanded||process.env.SAGA_TWO_DAY_ENABLED!=="true";
  const availableOffers=expanded?sagaAllOffers:sagaWinterOffers;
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
    dateModified: "2026-11-30",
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

        <section aria-labelledby="winter-hero-title" style={{background:"#ff6500",color:"#111",padding:"clamp(24px,5vw,64px)",borderBottom:"6px solid #111"}}>
          <div style={{maxWidth:1120,margin:"0 auto"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap",borderBottom:"4px solid #111",paddingBottom:14}}>
              <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy 公式ロゴ" width={90} height={90} style={{objectFit:"contain",background:"#fff",border:"2px solid #111"}} />
              <p style={{fontWeight:900,margin:0,letterSpacing:1}}>RBA SAGA × FUKUOKA / WINTER 2026</p>
            </div>
            <h1 id="winter-hero-title" style={{fontSize:"clamp(36px,7vw,90px)",lineHeight:1.12,fontWeight:900,letterSpacing:"-0.055em",margin:"24px 0 12px",color:"#111"}}>一人から参加できる。<br/>年末、佐賀で学ぶ。</h1>
            <p style={{fontSize:"clamp(24px,4vw,46px)",fontWeight:900,margin:"0 0 18px",color:"#111"}}>2026.12.28–29</p>
            <div style={{background:"#fff",borderTop:"4px solid #111",borderBottom:"4px solid #111",padding:"16px 18px",fontWeight:800}}>
              <p style={{fontSize:"clamp(18px,3vw,28px)",margin:"0 0 8px",color:"#111"}}>小学生・中学生 男女｜1部・1日・2日間</p>
              <p style={{margin:0,color:"#111"}}>{expanded?"全10プラン受付中":canCheckout?"12/28 受付中｜12/29・2日間プランは受付準備中":"申込受付設定を確認中"}{earlybirdOpen?"｜早割 12/20 23:59まで":""}</p>
            </div>
            <p style={{fontWeight:800,margin:"18px 0",color:"#111"}}>各部の休憩中に保護者向けミニ解説。指導者懇親会も計画しています。</p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              <Link href="#next" style={{background:"#111",color:"#fff",fontWeight:800,padding:"14px 20px",textDecoration:"none"}}>日程・料金・申込へ →</Link>
              <Link href="#winter-program" style={{background:"#fff",color:"#111",border:"2px solid #111",fontWeight:800,padding:"12px 18px",textDecoration:"none"}}>カリキュラムを見る →</Link>
            </div>
          </div>
        </section>

        <section className="journal-cms-hero section-pad">
          <p className="section-index">RBA SAGA / REGIONAL DEVELOPMENT</p>
          <h2>
            RBA佐賀。<br />
            一度きりで終わらない、育成の機会を。
          </h2>
          <p>
            現在確認できる申込記録では、Riot Basketball Academyは2025年9月から佐賀で育成年代のクリニック・キャンプを継続しています。
            目指しているのは、強い選手だけを集めることでも、所属チームを変えてもらうことでもありません。
            今いる環境を大切にしながら、普段とは違う環境でも学び、試し、その経験を日々のバスケットボールへ持ち帰れる場所を佐賀で育てていきます。
          </p>
          <div className="saga-status-row" aria-label="ページ更新情報">
            <span>UPDATED 2026.11.30</span>
            <strong>12/28 {canCheckout?"申込受付中":"受付設定確認中"}／12/29 {sagaWinterDay2.venue}確保済み</strong>
          </div>
          <div className="homecourt-launch-actions">
            <Link className="button button-dark" href="#next">
              両日の料金・申込案内 <ArrowRight size={17} />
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
          <a href="#winter-program">全5部・保護者・指導者</a>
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

        <section className="homecourt-plan-separation section-pad" id="next">
          <div className="homecourt-plan-intro">
            <p className="section-index">RBA SAGA × FUKUOKA / WINTER CLINIC 2026</p>
            <h2>12月28日（月）開催。<br />29日（火）も会場確保。</h2>
            <p>対象：小学生・中学生（男女）。佐賀市内で開催。両日の会場は確保済みです。アクセス・集合場所・駐車等の詳細は申込者へ個別にご案内します。福岡からの参加も歓迎します。</p>
          </div>
          <div className="homecourt-plan-grid">
            <article className="homecourt-plan-card"><CalendarDays /><span>DAY 1 / 12.28 MON</span><h3>開催決定・佐賀市内</h3><p>第1部 9:00〜12:00／基礎技術<br/>第2部 13:00〜16:00／認知・判断・ゲームスキル<br/>第3部 17:00〜19:00／シュート・実戦応用</p><p>内容は選手の年代・経験・疲労に応じて調整します。</p></article>
            <article className="homecourt-plan-card"><CalendarDays /><span>DAY 2 / 12.29 TUE</span><h3>{sagaWinterDay2.venue}・{sagaWinterDay2.venueStatus}</h3><p>{sagaWinterDay2.address}</p><p>午前 9:00〜12:00／基礎・1対1<br/>午後 13:00〜16:00／判断・ゲーム実践<br/>施設利用枠：{sagaWinterDay2.accessWindow}（受付・撤収含む）。</p><p>{expanded?"29日単日・2日間プラン受付中。":"開催時間は予定。29日単日・2日間プランは受付準備中です。"}</p><a className="button button-light" href={sagaWinterDay2.map} target="_blank" rel="noreferrer">会場地図を開く</a></article>
          </div>
          <section id="winter-program" style={{marginTop:36,scrollMarginTop:100}}>
            <div style={{background:"#ff6500",color:"#111",padding:"clamp(16px,3vw,30px)",borderTop:"4px solid #111",borderBottom:"4px solid #111"}}>
              <p style={{fontWeight:900,margin:"0 0 6px",color:"#111"}}>05 SESSIONS / PLAYER DEVELOPMENT</p>
              <h3 style={{fontSize:"clamp(24px,4vw,44px)",fontWeight:900,lineHeight:1.25,margin:"0 0 12px",color:"#111"}}>技術を、試合で使える力へ。</h3>
              <p style={{margin:0,color:"#111"}}>各部で基礎から実戦まで。1部から参加しても学びが完結します。年代と経験、体調に応じて内容と運動量を調整します。29日の時間は受付条件確定後に正式案内します。</p>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,290px),1fr))",gap:14,marginTop:16}}>
              {winterSessions.map(([n,date,label,title,body,parent])=><article key={n} style={{border:"2px solid #111",background:"#fff",color:"#111",padding:18}}>
                <p style={{fontWeight:900,margin:"0 0 8px",color:"#111"}}>{n} / {date}</p>
                <p style={{fontSize:12,fontWeight:900,margin:"0 0 6px",color:"#111"}}>{label}</p>
                <h4 style={{fontSize:22,fontWeight:900,margin:"0 0 8px",color:"#111"}}>{title}</h4>
                <p style={{color:"#111"}}>{body}</p>
                <p style={{background:"#ff6500",padding:10,fontWeight:800,color:"#111",marginBottom:0}}>休憩中の保護者ミニ解説：{parent}</p>
              </article>)}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,290px),1fr))",gap:14,marginTop:16}}>
              <article style={{background:"#111",color:"#fff",padding:22}}>
                <p style={{fontWeight:900,color:"#fff",margin:"0 0 8px"}}>FOR PARENTS</p>
                <h3 style={{fontSize:26,fontWeight:900,color:"#fff",margin:"0 0 10px"}}>保護者も、学べる。</h3>
                <p style={{color:"#fff"}}>各部の休憩時間に、5〜8分程度、練習の意図、成長を見守る視点、家庭での声かけをお伝えします。任意参加で、選手の休息・給水・見守りを優先します。</p>
              </article>
              <article style={{background:"#fff",color:"#111",border:"3px solid #111",padding:22}}>
                <p style={{fontWeight:900,color:"#111",margin:"0 0 8px"}}>FOR COACHES</p>
                <h3 style={{fontSize:26,fontWeight:900,color:"#111",margin:"0 0 10px"}}>指導者同士で、つながる。</h3>
                <p style={{color:"#111"}}>29日終了後、育成年代の指導、練習設計、地域間交流について語り合う懇親会を計画しています。会場・時刻・参加条件は確定後に案内します。</p>
                <a href="https://lin.ee/5l1YG8N" style={{fontWeight:800,color:"#111",textDecoration:"underline"}}>参加希望・詳細を公式LINEで相談 →</a>
              </article>
            </div>
          </section>
          <h3 style={{marginTop:32}}>29日・2日間 参加プラン（税込・選手1名）</h3>
          <div className="homecourt-plan-grid">
            {Object.entries(sagaWinterExtendedOffers).map(([key,offer])=><article className="homecourt-plan-card" key={key}><h3>{offer.label}</h3><strong>¥{(offer.amount-(earlybirdOpen?earlybirdAmount:0)).toLocaleString("ja-JP")}</strong>{earlybirdOpen&&<p>通常 ¥{offer.amount.toLocaleString("ja-JP")} ／ 早割適用価格</p>}{!expanded&&<p>受付準備中</p>}</article>)}
          </div>
          {!expanded&&<p><a href="https://lin.ee/5l1YG8N">29日・2日間の参加希望はこちら（公式LINE）</a></p>}
          <p>遠方からお越しの方：宿泊・交通・食事は各ご家庭で直接ご予約・お支払いください。RBA参加費には含みません。宿泊予約や交通機関の手配・代金徴収は行いません。</p>
          <h3 style={{marginTop:32}}>28日 参加プラン（税込・選手1名）</h3>
          {earlybirdOpen && <p><strong>早割：12月20日（日）23:59まで、全プラン1,000円引き。</strong> 申込時に自動適用されます。コード入力は不要です。</p>}
          <div className="homecourt-plan-grid">
            {Object.entries(sagaWinterOffers).map(([key,offer])=><article className="homecourt-plan-card" key={key}><h3>{offer.label}</h3><strong>¥{(offer.amount - (earlybirdOpen ? earlybirdAmount : 0)).toLocaleString("ja-JP")}</strong>{earlybirdOpen && <p>通常 ¥{offer.amount.toLocaleString("ja-JP")} ／ 早割適用価格</p>}</article>)}
          </div>
          <p>単部参加歓迎。全3部参加は必須ではありません。休憩・水分補給を確保し、体調に応じて参加量を調整します。食事・交通・宿泊は参加費に含みません。</p>
          <div className="homecourt-private-note"><ShieldCheck/><div><strong>持ち物・安全・送迎</strong><p>室内シューズ、ボール、飲料、タオル、着替え、昼食（必要な方）。保護者による送迎・休憩中の管理をお願いします。体調不良や怪我がある場合は無理をせず、事前に主催者へ相談してください。見学・駐車の詳細は個別案内します。</p></div></div>
          <div id="entry" className="homecourt-plan-card" style={{marginTop:24}}>
            <h3>{expanded?"12月28日・29日":"12月28日"} 申込・事前決済</h3>
            {earlybirdOpen && <p><strong>早割は申込時（日本時間）に自動適用。</strong> Stripeで割引後の金額をご確認ください。期限後は通常料金になります。</p>}
            <p>保護者が選手1名ずつ申込情報を入力し、Stripeで全額お支払いください。決済後、主催者が入金・受付を確認し、登録メールアドレスへ会場と当日の詳細をご案内します。画面に戻っただけでは入金確認済みにはなりません。満員等で受け付けられない場合は全額返金します。重複申込はせず、案内が届かない場合はお問い合わせください。</p>
            <p><strong>すでに申込済みの方：</strong>追加・変更をご希望の場合は、再決済せず公式LINEまたはメールでご相談ください。入金済み内容と残枠を確認してご案内します。</p>
            <p><strong>キャンセル：</strong>12月20日まで100%、21〜24日50%、25日以降原則返金なし。返金不能な手数料・外部実費の取扱いは<a href="/ja/policies">RBA参加規約・返金方針</a>に従います。主催者都合の中止は全額返金または希望に応じ振替。法令が優先されます。</p>
            {canCheckout?<form action="/api/clinics/saga-winter-20261228/checkout" method="post" style={{display:"grid",gap:14,maxWidth:640}}>
              <input type="hidden" name="early" value={earlybirdOpen?"yes":"no"}/>
              <label>参加プラン（必須）<select name="plan" required defaultValue="" style={{display:"block",width:"100%",padding:10,border:"1px solid #888"}}><option value="" disabled>選択してください</option>{Object.entries(availableOffers).map(([key,p])=><option value={key} key={key}>{p.date==="2026-12-28"?"12/28 ":""}{p.label}｜{(p.amount - (earlybirdOpen ? earlybirdAmount : 0)).toLocaleString("ja-JP")}円</option>)}</select></label>
              {([["guardian","保護者氏名","text"],["email","保護者メールアドレス","email"],["phone","緊急連絡先（保護者電話番号）","tel"],["player","参加選手氏名","text"]] as const).map(([name,label,type])=><label key={name}>{label}（必須）<input name={name} type={type} required maxLength={name==="email"?200:name==="phone"?30:100} style={{display:"block",width:"100%",padding:10,border:"1px solid #888"}}/></label>)}
              <label>学年（必須）<select name="grade" required defaultValue="" style={{display:"block",width:"100%",padding:10,border:"1px solid #888"}}><option value="" disabled>選択してください</option>{sagaWinterGrades.map(g=><option key={g}>{g}</option>)}</select></label>
              <label><input type="checkbox" name="consent" value="yes" required/> 保護者として参加・緊急連絡に同意します。</label>
              <label><input type="checkbox" name="terms" value="yes" required/> 料金・日程・キャンセル条件・<a href="/ja/policies" target="_blank" rel="noreferrer">参加規約</a>を確認し、同意します。</label>
              <p>入力した情報は決済・参加受付・安全管理・開催案内のために使用します。</p>
              <button className="button button-dark" type="submit">申込内容を確認してStripe決済へ <ArrowRight size={17}/></button>
            </form>:<p>現在、受付設定を確認しています。再決済せず公式LINEへお問い合わせください。</p>}
            <p style={{marginTop:16}}>お問い合わせ：<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a> ／ <a href="https://lin.ee/5l1YG8N">公式LINE</a></p>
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

        <section className="journal-cms-index section-pad" id="faq">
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
      </div>
    </SiteFrame>
  );
}
