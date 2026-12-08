import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Globe2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { SiteFrame } from "@/components/site-frame";

const APPLY_URL = "https://form.jotform.com/262765305419057";

export const metadata: Metadata = {
  title: { absolute: "GREAM OKINAWA｜育成年代バスケットボール コーチ募集" },
  description:
    "GREAM OKINAWAは、沖縄で育成年代の選手に継続して学べる環境をつくるため、現地で指導に関わっていただけるコーチを募集しています。まずは月2〜4回程度から相談できます。",
  keywords: [
    "沖縄 バスケットボール コーチ 募集",
    "沖縄 バスケ 指導者",
    "沖縄 ミニバス コーチ",
    "沖縄 U12 バスケ",
    "沖縄 U15 バスケ",
    "バスケットボール 指導 沖縄",
    "Riot Basketball Academy",
    "GREAM OKINAWA",
    "GREAM沖縄 コーチ募集",
    "RBA 沖縄",
  ],
  alternates: { canonical: "https://riotbasketballacademy.com/ja/okinawa-coach" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "GREAM OKINAWA｜コーチ募集",
    description:
      "沖縄で、子どもたちの育成に一緒に関わってくれるコーチを募集しています。まずは月2〜4回程度から。",
    url: "https://riotbasketballacademy.com/ja/okinawa-coach",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "website",
    images: ["https://riotbasketballacademy.com/rba-court-hero.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "GREAM OKINAWA｜コーチ募集",
    description:
      "沖縄で、子どもたちの育成に一緒に関わってくれるコーチを募集しています。",
    images: ["https://riotbasketballacademy.com/rba-court-hero.png"],
  },
};

const roleCards = [
  {
    icon: GraduationCap,
    tag: "COACHING",
    title: "育成年代のトレーニング",
    body:
      "U12・U15年代を中心に、技術だけでなく、見る・考える・選ぶ・実行する力を育てます。RBAの考え方を共有しながら、沖縄の現場に合う内容を一緒につくります。",
  },
  {
    icon: UsersRound,
    tag: "COMMUNICATION",
    title: "選手との対話",
    body:
      "一方的に答えを与えるのではなく、選手の反応を見ながら問いかけ、試し、振り返る時間をつくります。保護者との現場でのコミュニケーションも大切にします。",
  },
  {
    icon: MapPin,
    tag: "LOCAL",
    title: "沖縄で続く活動をつくる",
    body:
      "単発のクリニックだけではなく、地域に合った頻度や会場を考えながら、子どもたちが継続して学べる機会を育てていきます。",
  },
];

const involvementCards = [
  {
    tag: "REGULAR COACH",
    title: "定期セッションを担当する",
    body:
      "月2〜4回程度の育成セッションを中心に、継続して選手を見る関わり方です。毎回すべてを一人で担う前提ではなく、活動規模に合わせて体制をつくります。",
  },
  {
    tag: "ASSIST / CLINIC",
    title: "アシスタント・単発から関わる",
    body:
      "まずは特別クリニックやイベントのサポートから関わることも可能です。現在の仕事やチーム活動がある方も、無理のない頻度から相談できます。",
  },
  {
    tag: "S&C / SUPPORT",
    title: "身体づくりの専門性を生かす",
    body:
      "S&C、トレーナー、理学療法などの経験がある方は、身体づくりやコンディショニングの面から関わる形も相談できます。",
  },
];

const supportCards = [
  {
    icon: HeartHandshake,
    tag: "OPERATIONS",
    title: "運営はRBA本部が支える",
    body:
      "募集、申込、決済、会員管理、料金設定などの運営面は本部が担当します。現地コーチが、できるだけ指導と選手に向き合う時間へ集中できる形にします。",
  },
  {
    icon: GraduationCap,
    tag: "COACH DEVELOPMENT",
    title: "コーチ自身も学び続ける",
    body:
      "RBAの指導方針や教材を共有し、必要に応じてD-HUB、指導者講習、コーチネットワークなどの学習機会にもつなげます。",
  },
  {
    icon: Globe2,
    tag: "JAPAN × ASIA",
    title: "県外・海外ともつながる",
    body:
      "RBAが全国やアジアで行うクリニック、キャンプ、交流企画と、内容や条件が合う場合に連携する機会をつくります。沖縄の選手とコーチが地域の外にも学びを広げられる形を目指します。",
  },
];

const values = [
  "目の前の勝敗だけで、子どもの可能性を決めつけない",
  "教え込むだけではなく、選手が考える時間をつくる",
  "できた・できないだけでなく、挑戦の過程を見る",
  "自分の指導を振り返り、学び続ける",
  "選手・保護者・ほかの指導者に誠実である",
];

const welcome = [
  "育成年代のバスケットボール指導経験",
  "JBA公認コーチライセンス",
  "学校・クラブ・スクール・地域活動などでの指導経験",
  "S&C、トレーナー、理学療法など身体づくりに関する経験",
  "英語など、国際交流に生かせる経験",
];

const flow = [
  ["01", "フォームから連絡", "正式応募だけでなく「まず話を聞きたい」でも大丈夫です。2〜3分程度のフォームから送ってください。"],
  ["02", "オンラインで話す", "経験と活動可能な日時に加え、練習の目標をどう決めるか、選手の反応に合わせて何を変えるかを、具体例をもとに話します。"],
  ["03", "必要に応じて現場で確認", "現場での観察や指導をお願いする場合は、本人の同意と安全管理、必要な報酬・条件を確認したうえで実施します。練習の狙い、選手への声かけ、安全への配慮、指導後の振り返りを確認します。"],
  ["04", "条件を確認してスタート", "役割、頻度、報酬、交通費、契約条件などを確認し、双方が納得したうえで始めます。"],
];

const faq = [
  [
    "フルタイムの募集ですか？",
    "いいえ。まずは月2〜4回程度を目安に、現在のお仕事やチームでの活動と両立できる形から相談できます。",
  ],
  [
    "報酬はありますか？",
    "実際に指導・補助の業務をお願いする場合は、有償を前提に、担当内容、報酬、支払日、交通費、追加業務の条件を開始前に示して合意します。応募・相談フォームの送信だけで契約は成立しません。",
  ],
  [
    "指導ライセンスは必要ですか？",
    "必要な資格は担当する活動・役割で異なります。大会登録や単独指導で求められる資格・経験は個別に確認します。未経験の方は指導補助からの相談も可能です。",
  ],
  [
    "今、自分のチームを指導していても応募できますか？",
    "可能です。現在の活動を尊重しながら、無理なく両立できる形を相談します。",
  ],
  [
    "競技歴が長くないと難しいですか？",
    "競技歴だけで判断しません。子どもをよく見て学び続けられること、RBAの考え方を理解しようとする姿勢を大切にします。",
  ],
  [
    "仙台から毎回来るのですか？",
    "日常の活動は沖縄の現地コーチを中心に進め、RBA本部や県外コーチは特別クリニック、研修、交流企画などで関わる形を想定しています。",
  ],
  [
    "まだ応募するか決めていません。",
    "問題ありません。「少し興味がある」「話だけ聞いてみたい」という段階でもフォームから相談できます。",
  ],
];

export default function OkinawaCoachPage() {
  const faqJson = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };



  return (
    <SiteFrame locale="ja">
      <div className="saga-hub">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "RBA", item: "https://riotbasketballacademy.com/ja" },
                { "@type": "ListItem", position: 2, name: "コーチ・指導者", item: "https://riotbasketballacademy.com/ja/coaches" },
                { "@type": "ListItem", position: 3, name: "GREAM OKINAWA コーチ募集", item: "https://riotbasketballacademy.com/ja/okinawa-coach" },
              ],
            }),
          }}
        />

        <section className="inner-hero section-pad">
          <a className="back-link" href="/ja">← RBA</a>
          <p className="section-index">GREAM OKINAWA / COACH RECRUITMENT</p>
          <h1>
            沖縄で、
            <br />
            子どもたちの育成に関わる。
          </h1>
          <p>
            GREAM OKINAWAは、Riot Basketball Academy（RBA）の沖縄における育成プロジェクトです。継続的な育成活動をつくっていくため、
            現地で指導に関わっていただけるコーチを探しています。
            月2〜4回程度からの関わりを想定しています。曜日・会場・契約条件は調整中です。
          </p>
          <div className="closing-actions">
            <a className="button button-orange" href={APPLY_URL} target="_blank" rel="noreferrer">
              応募・相談フォーム（約3分） <ArrowRight size={17} />
            </a>
            <a className="button button-dark" href="#details">
              募集内容を見る <ArrowRight size={17} />
            </a>
          </div>
          <p>正式応募でなくても、「まず話を聞きたい」という段階で大丈夫です。</p>
        </section>

        <section className="access-promise section-pad">
          <p className="section-index">CURRENT STATUS / BEFORE APPLYING</p>
          <div>
            <h2>まずは相談から。採用や活動開始は、条件が整ってから。</h2>
            <p>
              現在、沖縄の継続的な育成環境づくりに関心のある指導者・S&amp;C・運営補助の方との相談を受け付けています。
              新しい定期活動の曜日・会場、担当体制、報酬額、開始日はまだ確定していません。
              相談フォームの送信で雇用・業務委託契約や採用が成立することはありません。
            </p>
            <p>
              ヘッドコーチ、指導補助、S&amp;Cでは求める役割と資格・経験が異なります。
              未成年者の安全管理を未経験者だけに任せることはありません。
              業務を依頼する前に、報酬、支払日、交通費、保険、責任範囲などの条件を双方で確認します。
            </p>
            <a className="text-link" href="/ja/okinawa">参加中の活動・会員・保護者向け案内はこちら <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="access-promise section-pad">
          <p className="section-index">WHY OKINAWA</p>
          <div>
            <h2>県外から誰かが来た日だけではなく、沖縄に「日常の育成環境」を。</h2>
            <p>
              RBAがつくりたいのは、一度きりの特別イベントだけではありません。
              沖縄の子どもたちが、普段の生活の中で継続して学び、試し、成長できる場所です。
              日常は現地コーチが中心となり、RBA本部や県外・海外のコーチは、
              特別クリニックや研修、交流企画などで関わります。
              地域に根づく日常と、地域の外につながる機会の両方を沖縄でつくりたいと考えています。
            </p>
          </div>
        </section>

        <section className="homecourt-product-preview section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">WHAT YOU WILL DO</p>
              <h2>お願いしたいのは、子どもたちと向き合うこと。</h2>
            </div>
            <p>
              決められたメニューをただ回す役割ではありません。
              RBAの育成方針を共有し、沖縄の選手を見ながら、現場に合う学び方を一緒につくります。
            </p>
          </div>
          <div className="homecourt-preview-grid">
            {roleCards.map(({ icon: Icon, tag, title, body }) => (
              <article key={tag}>
                <Icon size={28} />
                <span>{tag}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="homecourt-product-preview section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">WHAT RBA BRINGS</p>
              <h2>コーチ一人に、全部を背負わせない。</h2>
            </div>
            <p>
              RBA本部は運営を支えるだけでなく、指導者が学び、全国や海外の仲間と交流する機会もつくります。
              「沖縄の現場」と「RBAのネットワーク」をつなぐ形です。
            </p>
          </div>
          <div className="homecourt-preview-grid">
            {supportCards.map(({ icon: Icon, tag, title, body }) => (
              <article key={tag}>
                <Icon size={28} />
                <span>{tag}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="homecourt-product-preview section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">WAYS TO JOIN</p>
              <h2>関わり方は、一つに決めなくて大丈夫です。</h2>
            </div>
            <p>
              定期的に担当する形だけでなく、アシスタントや単発クリニック、身体づくりのサポートなど、
              経験や現在の生活に合う関わり方から始められます。
            </p>
          </div>
          <div className="homecourt-preview-grid">
            {involvementCards.map(({ tag, title, body }) => (
              <article key={tag}>
                <span>{tag}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="access-promise section-pad">
          <p className="section-index">RESPECT LOCAL TEAMS & INDIVIDUAL PATHS</p>
          <div>
            <h2>今あるチームや地域の活動を尊重する。</h2>
            <p>
              GREAM OKINAWAの育成活動には、チームとしての活動と、所属を問わず参加できるクリニックや育成の機会があります。
              参加・登録条件は活動ごとに異なります。既存の学校・クラブでの活動を尊重し、必要な登録・移籍・大会資格は事前に確認します。
            </p>
          </div>
        </section>

        <section id="details" className="access-promise section-pad">
          <p className="section-index">WORKING STYLE</p>
          <div>
            <h2>小さく始めて、続けられる形をつくる。</h2>
            <p>
              最初から大きなスクール運営を任せる想定ではありません。
              まずは月2〜4回程度を目安に、会場、参加人数、現在のお仕事との両立を見ながら始めます。
              活動を続ける中で、必要に応じて頻度や役割を調整していきます。
            </p>
          </div>
        </section>

        <section className="access-grid section-pad">
          <article>
            <CalendarDays size={28} />
            <span>FREQUENCY</span>
            <h2>活動頻度</h2>
            <p>月2〜4回・1回90〜120分程度を想定。曜日と会場は調整中で、仕事・学業との両立も含め相談します。</p>
          </article>
          <article>
            <MapPin size={28} />
            <span>LOCATION</span>
            <h2>活動場所</h2>
            <p>沖縄県内。会場やエリアは、参加者の状況や活動内容を見ながら決めていきます。</p>
          </article>
          <article>
            <HeartHandshake size={28} />
            <span>COMPENSATION</span>
            <h2>報酬</h2>
            <p>有償での業務を前提に、報酬・支払日・交通費・担当範囲を開始前に個別に確認し合意します。</p>
          </article>
          <article>
            <BadgeCheck size={28} />
            <span>LICENSE</span>
            <h2>資格</h2>
            <p>担当内容・大会参加の有無で必要資格は異なります。JBA資格や指導経験を確認し、経験の浅い方は補助から相談できます。</p>
          </article>
          <article>
            <UsersRound size={28} />
            <span>AGE GROUP</span>
            <h2>対象年代</h2>
            <p>U12・U15年代を中心に想定。実際の対象やカテゴリーは、会場や参加状況を見ながら決めます。</p>
          </article>
          <article>
            <CalendarDays size={28} />
            <span>START</span>
            <h2>開始時期</h2>
            <p>採用ありきで急いで始めず、コーチ・会場・参加者の準備が整った段階でスタートします。</p>
          </article>
        </section>

        <section className="statement section-pad">
          <p className="section-index">RBA COACHING VALUES</p>
          <div>
            <h2>
              「何を知っているか」だけでなく、
              <br />
              「どう子どもを見るか」。
            </h2>
            <p>
              RBAでは、指導者の肩書きや過去の競技実績だけで判断しません。
              育成年代のコーチとして大切にしたい考え方があります。
            </p>
            {values.map((item) => (
              <p key={item}>
                <Sparkles size={15} aria-hidden="true" /> {item}
              </p>
            ))}
          </div>
        </section>

        <section className="access-promise section-pad">
          <p className="section-index">CHILD SAFEGUARDING</p>
          <div>
            <h2>子どもの安全と尊重を、指導より先に。</h2>
            <p>
              RBAでは、選手との適切な距離、保護者への透明な連絡、写真・動画や個人情報の扱い、
              ケガや事故が起きたときの共有を大切にします。
              威圧や恐怖で選手を動かすのではなく、安全に挑戦できる環境をつくることを共通の前提にします。
            </p>
          </div>
        </section>

        <section className="homecourt-product-preview section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">EXPERIENCE</p>
              <h2>こんな経験があれば、生かせます。</h2>
            </div>
            <p>
              すべてを満たす必要はありません。指導経験が浅い方でも、学ぶ姿勢があり、育成年代に丁寧に向き合える方は相談してください。
            </p>
          </div>
          <div className="access-grid">
            <article>
              <GraduationCap size={28} />
              <span>WELCOME</span>
              <h2>歓迎する経験</h2>
              {welcome.map((item) => (
                <p key={item}>・{item}</p>
              ))}
            </article>
            <article>
              <MessageCircle size={28} />
              <span>FIRST CONTACT</span>
              <h2>まだ迷っていても大丈夫です</h2>
              <p>
                「正式に応募するかは決めていない」「どんな活動になるのか聞きたい」という段階でも構いません。
                フォームで「まず話を聞きたい」を選んでください。
              </p>
              <a className="text-link" href={APPLY_URL} target="_blank" rel="noreferrer">
                応募・相談フォームを開く <ArrowRight size={16} />
              </a>
            </article>
          </div>
        </section>

        <section className="homecourt-product-preview section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">HOW IT STARTS</p>
              <h2>話し合ってから、少しずつ始めます。</h2>
            </div>
            <p>
              これまでの経験や現在の活動、RBAが大切にしている育成の考え方を確認し、
              お互いに無理のない役割から始めます。
            </p>
          </div>
          <div className="homecourt-preview-grid">
            {flow.map(([index, title, body]) => (
              <article key={index}>
                <span>{index}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="homecourt-product-preview section-pad" aria-labelledby="coaching-expectations">
          <div className="section-head">
            <div>
              <h2 id="coaching-expectations">GREAM OKINAWAでお願いする指導</h2>
            </div>
            <p>練習で育てたい力を明確にし、選手が試合で自分で見て、判断し、実行できるように支えます。</p>
          </div>
          <div className="homecourt-preview-grid">
            <article>
              <h3>練習前に目標を共有する</h3>
              <p>選手の年齢と経験に合わせ、その日に身につけたいことと安全面の注意点を決めます。活動開始前に、本部と育成方針や日々の共有方法もすり合わせます。</p>
            </article>
            <article>
              <h3>練習や試合で学ぶ機会をつくる</h3>
              <p>選手が判断できる場面をつくり、反応を見ながら課題や声かけを調整します。試合を担当する場合は、起用・交代の考え方を共有します。</p>
            </article>
            <article>
              <h3>振り返りを次の練習に生かす</h3>
              <p>実施内容、選手に見えた変化、次回に試すことを短く共有します。RBA本部と記録を振り返る頻度は、担当と活動頻度に合わせて開始前に決めます。</p>
            </article>
          </div>
        </section>

        <section className="access-promise section-pad">
          <p className="section-index">OPERATIONS</p>
          <div>
            <h2>現場と運営の役割は、始める前に確認します。</h2>
            <p>
              募集・申込・決済・会員管理などの運営はRBA本部が担当します。
              現地コーチには、合意した範囲で指導と現場対応をお願いします。会場の確認、当日の安全管理、けがや緊急時の連絡、保護者への案内は、担当者と連絡経路を活動前に明確にします。
              報酬、交通費、活動頻度、担当範囲、連絡方法などは、実際の役割に合わせて開始前に確認します。
            </p>
          </div>
        </section>

        <section className="homecourt-product-preview section-pad">
          <div className="section-head">
            <div>
              <p className="section-index">FAQ</p>
              <h2>応募前によくある質問。</h2>
            </div>
          </div>
          <div className="access-grid">
            {faq.map(([question, answer]) => (
              <article key={question}>
                <span>Q</span>
                <h2>{question}</h2>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="closing-cta section-pad">
          <p className="eyebrow">GREAM OKINAWA</p>
          <h2>
            沖縄に、
            <br />
            新しい育成の選択肢を。
          </h2>
          <p>
            いきなり大きく始める必要はありません。
            まずは一度話して、お互いに合う形を探しましょう。
          </p>
          <div className="closing-actions">
            <a className="button button-orange" href={APPLY_URL} target="_blank" rel="noreferrer">
              応募・相談フォーム <ArrowRight size={17} />
            </a>
            <a className="button button-dark" href="/ja/coaches">
              RBAの指導者向け活動を見る <ArrowRight size={17} />
            </a>
          </div>
        </section>
      </div>
    </SiteFrame>
  );
}
