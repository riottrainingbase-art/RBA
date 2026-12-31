import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { GrowthClickTracking } from "@/components/growth-click-tracking";
import styles from "./performance.module.css";
import { rtbStaff } from "./staff";
import {rtbGroups,rtbOffers,rtbOfferPrice} from "./offers";
import {rtbMonthlyPlans,rtbFormatYen} from "./catalog";
import { FirstVisitGuide } from "./first-visit";
import { sendaiDay } from "./sendai/campaign";

export const metadata: Metadata = {
  title: { absolute: "仙台のバスケ・ジュニア向けトレーニング｜RTB・パーソナルトレーニング" },
  description: "仙台市若林区のRTB。小学3年生〜中学3年生のバスケ選手向け体験3,300円、無料相談・施設見学15分。筋力、スピード、ジャンプ、着地を成長に合わせて指導。競技者の個別評価・チーム指導も相談できます。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/rtb" },
  openGraph: { title: "RTB｜BUILT FOR THE GAME.", description: "身体能力の成長を、偶然にしない。", url: "https://riotbasketballacademy.com/ja/rtb", type: "website" }
};

const individual = "https://form.jotform.com/262724288973067";
const team = "https://form.jotform.com/262771319888069";
const corporate = "https://form.jotform.com/262771366417059";
const moveCheck = "https://form.jotform.com/262707928656067";
const services = [
  { no:"01", id:"athlete", name:"ATHLETE DEVELOPMENT", title:"育成年代の身体能力開発", text:"中学生・高校生を中心に、年齢、成長、経験、設備、チームの練習量に応じたS&Cを設計します。小学生は基礎的な動作と運動能力から。", items:["仙台での指導・全国オンラインの相談","筋力・加速・減速・ジャンプ","女子選手の着地・神経筋トレーニング"], href:"/ja/rtb/reserve#athlete", cta:"選手・保護者の申込" },
  { no:"02", id:"team", name:"TEAM PERFORMANCE", title:"チームの外部S&C部門", text:"専属のS&Cコーチを置くことが難しい学校・クラブへ。既存のバスケットボール練習を尊重し、身体能力開発を計画します。", items:["競技日程に合わせた計画","指導者への実施方法の共有","測定・トレーニング負荷の見直し"], href:"/ja/rtb/reserve#team", cta:"チーム指導の相談" },
  { no:"03", id:"testing", name:"PERFORMANCE TESTING", title:"測って、成長を確かめる", text:"初回の状態を把握し、同じ条件で再評価する。測定は選手の序列化ではなく、本人の成長と次の計画のために行います。", items:["測定項目・設備は事前に確認","記録と評価のフィードバック","成長・経験に合わせた目標設定"], href:individual, cta:"身体能力測定の相談" },
  { no:"04", id:"personal", name:"PERSONAL TRAINING", title:"選手のための個別強化", text:"バスケットボール選手の個別指導です。チームの練習だけでは届かない課題に、測定とプログラムで向き合います。他競技の選手も、同じパフォーマンス向上の目的で相談できます。既存会員の契約・予約条件はこのページの公開によって変更されません。", items:["仙台でのマンツーマン指導","測定に基づく個別プログラム","競技日程に合わせた負荷調整"], href:individual, cta:"見学・個別相談" },
] as const;

const methods = [
  ["ASSESS","把握する","いまの運動経験や練習量、目標、使える設備を聞きます。"],
  ["DEVELOP","積み上げる","動作を身につけ、自分に合う負荷から少しずつ強度を上げていきます。"],
  ["TRANSFER","競技を考える","加速・減速・着地など、バスケットボールで必要な力の出し方を練習します。"],
  ["REVIEW","見直す","実施状況と測定結果を見て、次の計画を組み直します。"],
];
const evidence = [
  {title:"育成年代のレジスタンストレーニング",text:"年齢だけでなく成長・運動経験・技術習熟度を考慮し、適切な監督の下で負荷を段階的に調整します。",reference:"NSCA · Youth Resistance Training / Long-Term Athletic Development",href:"https://www.nsca.com/about-us/position-statements/"},
  {title:"長期的なアスリート育成",text:"早期の専門化や短期的な成果だけを優先せず、健康、運動技能、回復、発育を含めた長期的な計画を重視します。",reference:"IOC consensus statement on youth athletic development (2015)",href:"https://doi.org/10.1136/bjsports-2015-094962"},
  {title:"ジャンプ・加速・方向転換",text:"筋力トレーニングと適切なプライオメトリクスを組み合わせ、競技で求められる身体能力を育てます。事前に決めた方向転換テストと判断を伴う競技中のアジリティは区別します。",reference:"Zhou et al. (2024) · systematic review and meta-analysis",href:"https://pubmed.ncbi.nlm.nih.gov/39376898/"},
  {title:"傷害リスクを低減する取り組み",text:"筋力、バランス、着地、減速を含む多要素の神経筋トレーニングを検討します。研究の質・対象・実施条件には差があり、特定の傷害が起きないことを保証するものではありません。",reference:"Neuromuscular warmups in basketball · systematic review (2021)",href:"https://pubmed.ncbi.nlm.nih.gov/34529179/"}
] as const;
const faq = [
  ["トレーニングが初めてでも大丈夫ですか？","はい。運動経験や目標を確認し、できる動きから段階的に進めます。迷った場合は無料相談・施設見学（約15分）からご相談ください。"],
  ["無料相談と体験は何が違いますか？","無料相談は目的の相談と施設見学のみです。小3〜中3向けの体験は約60分3,300円（税込）で、基本動作や身体能力のトレーニングを体験します。希望登録だけで料金はかかりません。"],
  ["今のチームを辞める必要はありますか？","ありません。所属チームの活動を続けながら身体能力開発を相談できます。RBAの会員登録や大会参加も必須ではありません。"],
  ["自宅でもできますか？","利用できる設備や経験を確認し、安全に実施できる内容と提供方法を相談します。高負荷の運動には適切な設備と監督が必要です。"],
  ["女子選手も対象ですか？","男女とも対象です。筋力、着地、減速などを含む神経筋トレーニングを個別の状況に応じて検討します。傷害を完全に防ぐことや治療効果は保証しません。"],
  ["料金・開始時期は？","INTRO 15は無料、MOVE CHECK 90は90分11,000円（税込）です。継続指導は内容、料金、契約期間、予約枠、キャンセル条件をご案内し、同意を得てから有料契約に進みます。"],
  ["支払いはいつですか？","MOVE CHECK 90を含め、予約確定・契約条件への同意後に個別の支払方法と時期をご案内します。フォーム送信だけで課金されません。"],
  ["バスケットボール以外の競技でも相談できますか？","RTBはバスケットボールのためのS&Cが専門です。他競技の選手も、加速・減速・ジャンプなど同じ身体能力を伸ばす目的であれば相談できます。"],
  ["予約変更・休会はできますか？","契約・予約の条件に沿って個別にご案内します。変更の希望はRTB受付へお知らせください。"],
  ["未成年でも利用できますか？","保護者の同意を確認し、年齢・運動経験・安全な実施環境に合わせて指導します。"],
  ["すぐにジャンプ力が上がりますか？","特定の数値や期間での成果を保証することはできません。成長、練習量、運動経験、測定誤差を考慮して長期的に評価します。"],
  ["オンラインでは動画教材だけが届くのですか？","オンラインはまだ相談の受付だけです。動画だけでは代われない部分は、契約前にきちんとお伝えします。"],
  ["けがや痛みがある場合は？","医療行為や診断は行いません。痛みや負傷、運動制限がある場合は医療機関に相談し、必要に応じて運動の可否を確認してください。"],
];

export default function RTBPage() {
  return <div className={styles.page} lang="ja">
    <GrowthClickTracking />
    <a className={styles.skip} href="#rtb-content">本文へ移動</a>
    <header className={styles.header}>
      <a className={styles.wordmark} href="/ja/rtb" aria-label="RIOT TRAINING BASE ホーム"><Image src="/rtb-journal/official-logo-dark.svg" alt="RIOT TRAINING BASE" width={119} height={50} unoptimized /></a>
      <nav aria-label="RTB ナビゲーション"><a href="#first-visit">初めての方</a><a href="#concept">コンセプト</a><a href="#services">トレーニング</a><a href="#evidence">指導根拠</a><Link href="/ja/rtb/journal">コラム集</Link><a href="#trainer">トレーナー</a><Link href="/ja/rtb/pricing">料金</Link><Link href="/ja/rtb/reserve">予約・申込</Link><a href="#faq">Q&A</a><Link href="/ja">RBA ↗</Link></nav>
      <Link className={styles.headerCta} href="/ja/rtb/reserve" data-growth-id="rtb-header-enquiry">予約・申込 ↗</Link>
    </header>
    <main id="rtb-content" className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>仙台市若林区 / RIOT TRAINING BASE</p>
          <h1 className={styles.jpHeroTitle}>バスケのための、<br/>身体づくりを仙台で。</h1>
          <p className={styles.heroTagline}>BUILT FOR THE GAME.</p>
          <p>速く走る、止まる、高く跳ぶ、安定して着地する。RTBは、バスケットボールの動きを支える筋力・身体能力を鍛える専門トレーニング施設です。</p>
          <p>小学生・中学生から競技者まで。今のチームに所属したまま利用できます。トレーニングが初めての方にも、目的に合う入口をご案内します。</p>
          <div className={styles.entryFacts}><span><strong>{sendaiDay.amount.toLocaleString("ja-JP")}円</strong> 小3〜中3・体験約{sendaiDay.durationMinutes}分（税込）</span><span><strong>無料</strong> 相談・見学 約15分（運動なし）</span></div>
          <div className={styles.actions}><Link className={styles.light} href="/ja/rtb/sendai?src=rba" data-growth-id="rtb-sendai-hero">小3〜中3の体験を見る ↗</Link><Link className={styles.outline} href="/ja/rtb/reserve#intro">無料相談・見学 ↗</Link><Link className={styles.outline} href="#first-visit">自分に合うサービスを選ぶ</Link></div>
          <p className={styles.heroNote}>体験日時は調整中。参加希望登録は無料で、登録時のお支払いはありません。</p>
        </div>
        <div className={styles.heroPanel} aria-hidden="true"><span>RTB / PERFORMANCE</span><div className={styles.court}><i/><b/><em/></div><strong>STRENGTH<br/>SPEED<br/>POWER</strong><span>DEVELOPMENT IS A PROCESS.</span></div>
      </section>
      <FirstVisitGuide />
      <section className={styles.manifesto} id="concept">
        <p className={styles.eyebrow}>OUR PURPOSE</p>
        <h2>身体能力の成長を、<br/>偶然にしない。</h2>
        <p>S&C（ストレングス＆コンディショニング）とは、筋力やスピードを高め、競技に必要な身体能力を整えるためのトレーニングです。シュートやドリブルなどの技術練習とは異なり、それを支える身体に向き合います。競技に必要な能力を理解し、選手の現在地から計画を立てる。運動の量や疲労感ではなく、目的に合う刺激と回復を重視します。研究知見、指導者の判断、本人の目標と環境を照らし合わせ、長期的な成長を支えます。</p>
      </section>
      <section className={styles.section} id="services">
        <div className={styles.sectionHead}><p className={styles.eyebrow}>01 / SERVICES</p><h2>目的から選ぶ。</h2><p>仙台での指導から全国の選手・チームまで。まずは希望する指導をお聞かせください。</p></div>
        <div className={styles.serviceGrid}>{services.map(s=><article key={s.id} id={s.id} className={styles.service}><div className={styles.serviceTop}><span>{s.no}</span><span>{s.name}</span></div><h3>{s.title}</h3><p>{s.text}</p><ul>{s.items.map(item=><li key={item}>{item}</li>)}</ul><a className={styles.dark} href={s.href} data-growth-id={"rtb-service-"+s.id}>{s.cta} ↗</a></article>)}</div>
        <p className={styles.note}>オンライン・少人数制の新規プログラムは相談受付段階です。費用・開始日・定員・提供形式は個別に確定します。法人向けのご相談は <a href={corporate} data-growth-id="rtb-corporate">こちら</a>。</p>
      </section>
      <section className={styles.section} id="programmes">
        <div className={styles.sectionHead}><p className={styles.eyebrow}>PROGRAMMES</p><h2>入口から、継続へ。</h2><p>RTBのプログラムは3段でつながっています。測って現在地を知り、少人数で積み上げ、月ごとに確かめる。所属チームはそのまま、身体づくりだけをRTBで。</p></div>
        <div className={styles.serviceGrid}>
          <article className={styles.service}><div className={styles.serviceTop}><span>STEP 1</span><span>ENTRY</span></div><h3>測る・体験する</h3><p>無料相談（INTRO 15）、初回評価のMOVE CHECK 90（11,000円・90分）、仙台の選手向けS&amp;C体験（3,300円）。いまの身体と課題を、数字と動きで確かめます。</p><Link className={styles.dark} href="/ja/rtb/reserve">入口を選ぶ ↗</Link></article>
          <article className={styles.service}><div className={styles.serviceTop}><span>STEP 2</span><span>CORE</span></div><h3>少人数S&amp;Cで積み上げる</h3><p>最大4名の少人数制。フリーウエイトを中心に、筋力・加速・減速・着地をフォーム基準で段階的に。月2回 7,700円／月4回 13,200円／月8回 24,200円。</p><Link className={styles.dark} href="/ja/rtb/membership">月額プランを見る ↗</Link></article>
          <article className={styles.service}><div className={styles.serviceTop}><span>STEP 3</span><span>PREMIUM</span></div><h3>測り直して、伸ばす</h3><p>RTB PERFORMANCE（8,800円／月）は月1回のPerformance Checkとプログラム更新。BASE（3,300円／月）は月次チェックインと相談で、自分のペースを保ちます。</p><Link className={styles.dark} href="/ja/rtb/membership">月額プランを見る ↗</Link></article>
          <article className={styles.service}><div className={styles.serviceTop}><span>TEAM</span><span>FOR TEAMS &amp; PARTNERS</span></div><h3>チームと、支える企業へ</h3><p>学校・クラブチームの外部S&amp;C部門として、測定と計画を支援します。RTBを支えるパートナー企業は年110,000円のスポンサー枠で受け付けています。</p><a className={styles.dark} href={team}>チーム・企業の相談 ↗</a></article>
        </div>
      </section>
      <section className={styles.method} id="method">
        <div className={styles.sectionHead}><p className={styles.eyebrow}>02 / METHODOLOGY</p><h2>鍛えるだけで、終わらない。</h2><p>評価、実施、再評価を通じて、選手の長期的な成長を支えます。</p></div>
        <div className={styles.methodGrid}>{methods.map(([en,ja,desc],i)=><article key={en}><span>0{i+1}</span><h3>{en}</h3><strong>{ja}</strong><p>{desc}</p></article>)}</div>
        <p className={styles.note}>漸進性過負荷、個別性、回復を考慮し、競技練習と両立させます。成果には個人差があります。</p>
      </section>
      <section className={styles.science} id="evidence">
        <div className={styles.sectionHead}><p className={styles.eyebrow}>THE SCIENCE OF TRAINING</p><h2>根拠を、指導に。</h2><p>研究で得られた知見を、選手の年齢・経験・競技環境に合わせて実践へ落とし込みます。研究結果をそのまま個人の成果として約束することはありません。</p></div>
        <div className={styles.scienceRows}>{evidence.map((item,i)=><article key={item.href}><span className={styles.index}>0{i+1}</span><div><h3>{item.title}</h3><p>{item.text}</p><a href={item.href} target="_blank" rel="noopener noreferrer">{item.reference} ↗</a></div></article>)}</div>
        <div className={styles.standard}><h3>評価と記録の原則</h3><p>目的に合う測定項目を選び、測定条件と機材を記録。小さな変化は測定誤差や発育の影響と区別し、結果は選手本人への説明と次の計画に使用します。機材や実施可能項目は事前に確認します。</p><p>医療診断、傷害の完全予防、競技成績の保証は行いません。痛みや負傷のある場合は医療機関への相談を優先します。</p></div>
      </section>
      <section className={styles.section} id="journal" aria-labelledby="rtb-journal-heading">
        <div className={styles.sectionHead}><p className={styles.eyebrow}>RTB PERFORMANCE JOURNAL</p><h2 id="rtb-journal-heading">トレーニングを、感覚だけで終わらせない。</h2><p>選手・保護者・指導者・一般の方に向け、研究の対象・方法・結果・限界と現場への応用を分けて解説。全12本のコラムから、今の課題に合う記事を探せます。</p></div>
        <div className={styles.serviceGrid}>{[["training-not-fatigue","疲れたことと、強くなったことは違う。","トレーニングの目的、刺激、回復と記録。"],["youth-resistance-training","育成年代の筋力トレーニング","成長と経験を尊重し、安全に段階を進める。"],["jump-training","ジャンプ能力を育てる","競技に必要な力と動作の関係を考える。"],["sleep-and-recovery","睡眠と回復","練習と生活の両立を考える。"]].map(([slug,title,desc])=><article className={styles.service} key={slug}><h3><Link href={"/ja/rtb/journal/"+slug}>{title}</Link></h3><p>{desc}</p><Link className={styles.textLink} href={"/ja/rtb/journal/"+slug}>記事を読む ↗</Link></article>)}</div>
        <p><Link className={styles.dark} href="/ja/rtb/journal" data-growth-id="rtb-journal-index">すべてのコラムを見る（12本） ↗</Link></p>
      </section>
      <section className={styles.section}>
        <div className={styles.sectionHead}><p className={styles.eyebrow}>RIOT / ONE PHILOSOPHY, DIFFERENT EXPERTISE</p><h2>コートと、トレーニングをつなぐ。</h2><p>育成を共通の理念としながら、RBAとRTBは異なる専門サービスを提供します。</p></div>
        <div className={styles.serviceGrid}>
          <article className={styles.service}><p className={styles.eyebrow}>RBA / BASKETBALL DEVELOPMENT</p><h3>技術・判断・競技機会</h3><p>クリニック、キャンプ、指導者教育、3x3、国際交流など、選手が学び成長できる機会を提供します。</p><Link className={styles.dark} href="/ja">RBA公式サイト ↗</Link></article>
          <article className={styles.service}><p className={styles.eyebrow}>RTB / BASKETBALL PERFORMANCE</p><h3>筋力・スピード・パワー</h3><p>バスケットボールのための身体能力開発を担う専門トレーニング事業。RBAへの参加とは独立して利用できます。</p><a className={styles.dark} href={individual}>RTB無料相談 ↗</a></article>
        </div>
        <p className={styles.note}>決済名義はRBAです。RTBのサービス契約・料金はRBAの参加費・会員費と区別してご案内します。本人の同意なく会員情報や身体測定データを他サービスへ移すことはありません。MY HOME COURT・D-HUBの既存会員特典は変更しません。</p>
      </section>
      <section className={styles.section} id="trainer">
        <div className={styles.sectionHead}><p className={styles.eyebrow}>03 / THE PEOPLE BEHIND RTB</p><h2>人を育てる、指導者であること。</h2></div>
        <div className={styles.roster}>{rtbStaff.filter(person=>person.published).map(person=><article className={styles.profile} key={person.id}>
          {person.photo && <div className={styles.profileImage}><Image src={person.photo} alt={person.photoAlt || "トレーナー紹介"} width={900} height={700} sizes="(max-width: 700px) 100vw, 45vw" /></div>}
          <div className={styles.profileText}><p className={styles.eyebrow}>{person.role}</p><h3>{person.name}</h3><p className={styles.roman}>{person.roman}</p><p className={styles.credential}>{person.credentials.join(" / ")}</p><p>{person.biography}</p>{person.id==="masato-nishio"&&<Link className={styles.textLink} href="/ja/about">経歴・RBAの活動を読む ↗</Link>}</div>
        </article>)}</div>
        <div className={styles.staff}><div><p className={styles.eyebrow}>COACHING &amp; MEMBER SUPPORT</p><h3>指導と、日々のサポート。</h3><p>担当トレーナー、指導形式、予約条件は事前にご案内します。</p></div><div><h4>予約・会員サポート</h4><p>RTB受付窓口<br/><a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p></div></div>
      </section>
      <section className={styles.pricing} id="pricing">
        <div className={styles.sectionHead}><p className={styles.eyebrow}>04 / PRICING &amp; RESERVATIONS</p><h2>まずは、今の自分を知る。</h2><p>初めての方は、無料相談または身体の状態を確認するMOVE CHECK 90から。入会を前提にした相談ではありません。</p></div>
        <div className={styles.priceGrid}>
          <article><p className={styles.eyebrow}>INTRO 15</p><h3>無料相談・施設見学</h3><p className={styles.amount}>無料<span> / 15分</span></p><p>目的、運動経験、希望する通い方を確認します。</p><a className={styles.dark} href={individual} data-growth-id="rtb-price-intro">無料相談を予約 ↗</a></article>
          <article><p className={styles.eyebrow}>MOVE CHECK 90</p><h3>初回評価・個別トレーニング</h3><p className={styles.amount}>11,000円<span> / 90分・税込</span></p><p>今の状態を把握し、今後のトレーニング方針を整理します。医療診断ではありません。</p><a className={styles.dark} href={moveCheck} data-growth-id="rtb-price-movecheck">希望日時を送る ↗</a></article>
          <article><p className={styles.eyebrow}>PERSONAL / TEAM</p><h3>継続指導・チームS&amp;C</h3><p className={styles.amount}>個別見積</p><p>頻度・指導時間・人数・提供形式に合わせて、総額と契約条件をご案内します。</p><a className={styles.dark} href={team} data-growth-id="rtb-price-team">チーム指導を相談 ↗</a><a className={styles.textLink} href={individual}>個人の継続指導を相談 ↗</a></article>
        </div>
        <div className={styles.offerOverview}><p className={styles.eyebrow}>TRAINING &amp; MEMBERSHIP</p><h3>継続指導の料金・内容</h3><p>育成年代、マンツーマン、遠隔指導、チーム支援。正式価格と個別見積を分けて表示し、ご契約前に内容・受入枠を確認します。</p><div className={styles.offerLinks}>{rtbGroups.filter(g=>g.id!=="assessment").map(g=>{const p=rtbOffers.find(o=>o.group===g.id&&o.focus);return p?<Link key={g.id} href={"/ja/rtb/pricing#"+g.id}><span><small>{g.english}</small><strong>{g.title}</strong></span><span>{rtbOfferPrice(p)}<small>詳しい料金 ↗</small></span></Link>:null;})}</div></div><div className={styles.offerOverview}><p className={styles.eyebrow}>MEMBERSHIP / MONTHLY PLANS</p><h3>月額プランの料金</h3><p>継続指導の月額プランは、正式料金をそのまま表示します。お申し込みは、契約条件を確認する会員ページからご案内します。</p><div className={styles.offerLinks}>{rtbMonthlyPlans.map(plan=><Link key={plan.id} href="/ja/rtb/membership"><span><small>{plan.id.startsWith("athlete-")?"SMALL-GROUP S&C":"MEMBERSHIP"}</small><strong>{plan.name}</strong></span><span>{rtbFormatYen(plan.amount)}<small>／月・税込・申込・条件確認へ ↗</small></span></Link>)}</div></div><div className={styles.bookingLinks}><Link className={styles.dark} href="/ja/rtb/pricing">料金プランを比較 ↗</Link><Link className={styles.dark} href="/ja/rtb/reserve">すべての予約・申込 ↗</Link><Link className={styles.textLink} href="/ja/rtb/membership">月額メンバーシップ ↗</Link><Link className={styles.textLink} href="/ja/rtb/payment">お支払いについて ↗</Link><Link className={styles.textLink} href="/ja/rtb/booking-guide">ご予約の取り方 ↗</Link></div><div className={styles.payment}><p className={styles.eyebrow}>BOOKING &amp; PAYMENT</p><h3>ご予約からお支払いまで。</h3><ol><li><strong>希望日時・内容を送信</strong><p>無料で希望をお知らせください。</p></li><li><strong>内容・料金を確認</strong><p>担当者・予約枠・キャンセル条件・総額を確認します。</p></li><li><strong>予約確定・お支払い</strong><p>予約日時・担当者・契約条件の確認後、ご案内する方法でお支払いください。</p></li><li><strong>トレーニング開始</strong><p>実施内容と次の目標を共有します。</p></li></ol><p className={styles.note}>月額プランのお申し込みは、料金と契約条件を確認する会員ページからご案内します。申込フォーム送信だけで課金されることはありません。</p></div>
      </section>
      <section className={styles.section} id="access"><div className={styles.sectionHead}><p className={styles.eyebrow}>05 / VISIT RTB</p><h2>仙台で、あなたに合うトレーニングを。</h2></div><div className={styles.access}><div><h3>Riot Training Base</h3><p>〒984-0042<br/>宮城県仙台市若林区大和町4丁目23-33<br/>栄福興産ビル103</p><p>完全予約制。スタッフ対応候補：水曜・金曜の夜、日曜10:00以降。その他の時間は代表・担当者の空き状況に応じて個別調整します。</p><p><Link href="/ja/rtb/reserve#staff-schedule">受付曜日・予約方法を確認 ↗</Link></p><a className={styles.textLink} href="https://maps.app.goo.gl/aqPrAWbhJqxiqHtt7" target="_blank" rel="noopener noreferrer">地図で見る ↗</a></div><div><h3>お問い合わせ</h3><p><a href="tel:08032483703">080-3248-3703</a><br/><a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p><a className={styles.dark} href={individual} data-growth-id="rtb-access-enquiry">見学・相談を申し込む ↗</a><p><a className={styles.dark} href="https://lin.ee/X0iVIlU" target="_blank" rel="noopener noreferrer" data-growth-id="rtb-line-contact">公式LINEで問い合わせる ↗</a></p><p>希望サービス・曜日・時間帯のご相談に。カード番号や詳細な医療情報はLINEに送らないでください。</p></div></div></section>
      <section className={styles.section} id="faq"><div className={styles.sectionHead}><p className={styles.eyebrow}>06 / Q&A</p><h2>よくあるご質問。</h2></div><div className={styles.faq}>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <section className={styles.end}><p className={styles.eyebrow}>YOUR NEXT STEP</p><h2>まず、今の課題から。</h2><p>選手・保護者、指導者、チームの方。目的や現在の環境をお聞かせください。</p><div className={styles.actions}><a className={styles.light} href={individual} data-growth-id="rtb-bottom-individual">個人・保護者の無料相談 ↗</a><a className={styles.outline} href={team} data-growth-id="rtb-bottom-team">チームの無料相談 ↗</a><a className={styles.outline} href="https://lin.ee/X0iVIlU" target="_blank" rel="noopener noreferrer" data-growth-id="rtb-line-bottom">公式LINEで相談 ↗</a></div></section>
    </main>
    <footer className={styles.footer}><div><strong>RIOT TRAINING BASE</strong><p>仙台 / JAPAN</p></div><div><a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a><Link href="/ja">RBA公式サイト</Link><Link href="/ja/rtb/journal">RTB コラム集</Link><Link href="/ja/rtb/pricing">料金プラン</Link><Link href="/ja/rtb/payment">お支払い・契約について</Link><Link href="/ja/rtb/privacy">RTBの個人情報の取扱い</Link></div></footer>
  </div>;
}
