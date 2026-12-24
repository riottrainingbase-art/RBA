import { registrationRequestTime } from "@/lib/rba-registration-directory";
import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import styles from "./page.module.css";

const canonical = "https://riotbasketballacademy.com/ja/events/shinshun-sc-clinic-2027";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "仙台・新春S&Cクリニック｜RTB（仙台）｜2027年1月2日（土）・3日（日）",
  description: "2027年1月2日（土）・3日（日）、RTB（仙台）で開く新春S&Cクリニック。テーマは「止まれる選手は、速くなれる」。中心はフリーウエイト。着地と減速、筋力の型、スピードの姿勢、測定まで、科学的根拠に基づく基礎を150分で。U12 10:00〜12:30／U15 14:00〜16:30、各部15名、1部3,850円（税込）。ボールを触るクリニックではありません。",
  alternates: { canonical },
  openGraph: {
    title: "仙台・新春S&Cクリニック｜1/2（土）・1/3（日）RTB（仙台）",
    description: "止まれる選手は、速くなれる。中心はフリーウエイト。U12／U15・各部15名・1部3,850円（税込）。",
    url: canonical,
    locale: "ja_JP",
    type: "website",
    siteName: "Riot Basketball Academy",
    images: [{ url: "https://riotbasketballacademy.com/rba-logo-original.jpg", alt: "Riot Basketball Academy" }],
  },
};

const slots = [
  {
    label: "第1部 U12",
    time: "10:00〜12:30（150分）",
    grades: "小学4〜6年生（男女）",
    focus: "着地と減速の基礎、軽いフリーウエイトでの型づくり。フォームの基準を満たすまで負荷は上げません。",
    price: "3,850",
    href: "https://buy.stripe.com/3cI3cx1TVaDGcr38cn7EQ40",
    close: "2027-01-03T10:00:00+09:00",
  },
  {
    label: "第2部 U15",
    time: "14:00〜16:30（150分）",
    grades: "中学1〜3年生（男女）",
    focus: "フリーウエイトの型とフォームゲートの進行。1/3は、ゲートを通過した選手から負荷と片脚の課題へ進みます。",
    price: "3,850",
    href: "https://buy.stripe.com/3cI5kFeGHfY0cr33W77EQ41",
    close: "2027-01-03T14:00:00+09:00",
  },
] as const;

const pillars = [
  ["着地と減速を身につける", "止まる技術が、速さの土台になる"],
  ["フリーウエイトで型を覚える", "重さで競わない。フォームが基準を満たしたら、次へ"],
  ["スピードの姿勢をつくる", "加速の型を、止まる技術とつなげる"],
  ["測って、記録に残す", "自分の身体の現在地を知り、次の一歩を決める"],
] as const;

const blocks = [
  ["測定と動きの準備", "15分", "スクワットの動作観察・片脚バランス・両脚着地のチェックと、動的ウォームアップ。測定は記録シートに残し、最後に本人へ手渡します。"],
  ["着地と減速の基本", "25分", "ジャンプして、着地で止まる。膝とつま先の向き、静かに着地する技術。1/3は片脚着地と横方向への減速へ進みます（U12は両脚・低強度のみ）。"],
  ["筋力の基本 ― フリーウエイト主体", "55分", "スクワット（ゴブレット）、ヒンジ（ダンベル・ルーマニアンデッドリフト）、押す、引く、片脚、運ぶ。型の基準を満たした選手だけが次の負荷へ。最大挙上や限界までの追い込みは行いません。"],
  ["スピードとアジリティの基礎", "20分", "加速の姿勢（壁ドリルから短距離の加速へ）と、止まる技術につながる方向転換の型。"],
  ["ジャンプ入門", "15分", "低強度のジャンプ入門。接地の回数は少なく、質を優先します。"],
  ["まとめ＋測定記録の手渡し", "20分", "測定記録シートの読み方、フォームゲートの通過状況と「次に上げるべき段階」、自宅でできる基礎の提示。"],
] as const;

export default function ShinshunScClinicPage() {
  const now = registrationRequestTime();
  const open = slots.some((s) => now < Date.parse(s.close));
  return (
    <SiteFrame locale="ja" languagePage="schedule">
      <main className={styles.wrap}>
        {/* ===== ポスター（キービジュアル） ===== */}
        <header className={styles.poster}>
          <div className={styles.posterHead}>
            <div className={styles.plate}>
              <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={92} height={141} priority />
            </div>
            <div className={styles.posterTitle}>
              <p className={styles.posterKicker}><a href="/ja/schedule">← 開催日程</a></p>
              <h1>仙台・新春S&amp;Cクリニック</h1>
              <p className={styles.posterSub1}>RBA × RTB（仙台）</p>
              <p className={styles.posterSub2}>1/2（土）・1/3（日）開催決定</p>
            </div>
          </div>
          <div className={styles.theme}>
            <p className={styles.themeMain}>止まれる選手は、速くなれる</p>
            <p className={styles.themeSub}>新春。身体の基礎を、科学的根拠に基づいて入れ直す</p>
            <p className={styles.themeNote}>※ボールを触るクリニックではありません。身体づくりのクリニックです</p>
          </div>
          <div className={styles.bands}>
            {pillars.map(([big, sub]) => (
              <div className={styles.band} key={big}>
                <p className={styles.bandBig}>{big}</p>
                <p className={styles.bandSub}>{sub}</p>
              </div>
            ))}
          </div>
          <div className={styles.posterFacts}>
            <p>2027年1月2日（土）・3日（日）</p>
            <p>U12 10:00〜12:30｜U15 14:00〜16:30</p>
            <p>RTB（仙台市）｜小4〜中3・各部15名</p>
            <p>1部 3,850円／両日 7,700円（税込）</p>
          </div>
          <p className={styles.ctaBand}>{open ? "参加申込受付中！" : "新規受付は終了しました"}</p>
        </header>

        {/* ===== 申込・決済 ===== */}
        <section id="entry" className={styles.entry} aria-labelledby="entry-title">
          <h2 id="entry-title">部の申込・決済</h2>
          <p>
            <b>2027年1月2日（土）・3日（日）｜RTB（Riot Training Base・仙台市）</b><br />
            両日とも同じ部の構成です。<b>1/2は基礎、1/3はその先への接続</b>（フォームゲートを通過した選手は負荷と片脚の課題へ進行し、再測定します）。単日参加でも完結します。
          </p>
          <p>
            <b>1部 3,850円（税込・全額前払い）</b>。同じ部の両日参加は、決済画面で数量を「2」にしてください（2日分 7,700円）。別の申込フォームはありません。保護者の方が、学年に合う部のボタンからStripeで申込・決済してください。
          </p>
          <p className={styles.note}>選手1人につき1つの部をお選びください。すでにお支払い済みの方は、追加で決済しないでください。受付は各部の開始30分前から。保護者の見学は可能です。</p>
          <div className={styles.grid}>
            {slots.map((s) => (
              <section className={styles.card} key={s.label}>
                <span>{s.label}　{s.time}</span>
                <h3>{s.grades}</h3>
                <p>{s.focus}</p>
                <p><b>{s.price}円（税込）</b>　定員15名</p>
                {now < Date.parse(s.close) ? (
                  <a href={s.href} aria-label={`${s.label} ${s.grades} ${s.price}円で申込・決済へ`}>{s.label}　申込・決済へ →</a>
                ) : (
                  <strong>受付終了</strong>
                )}
              </section>
            ))}
          </div>
          <p>表示の定員は残席数ではありません。受付状況は決済画面でご確認ください。決済と登録内容をRBAが確認した後、当日のご案内をメールでお送りします。</p>
        </section>

        {/* ===== 150分の中身 ===== */}
        <section className={styles.blocks} aria-labelledby="blocks-title">
          <h2 id="blocks-title">150分の中身</h2>
          <p>派手な練習ではなく、基本の徹底です。全てのブロックに、育成年代の国際的な指針（NSCA／UKSCAのポジションスタンド等）の根拠を紐づけています。負荷と進行は学年ではなく、当日のフォームと観察で決めます。痛みがある選手は、該当ブロックを観察・代替種目に切り替えます。</p>
          <div className={styles.blockList}>
            {blocks.map(([title, mins, body], i) => (
              <article className={styles.block} key={title}>
                <p className={styles.blockMeta}>{String(i + 1).padStart(2, "0")} ／ {mins}</p>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <p className={styles.note}>中心はフリーウエイトです。いきなり重くはしません。重さで競う場所ではなく、型を身につける場所です。</p>
        </section>

        {/* ===== 続ける場所・返金条件 ===== */}
        <section className={styles.info}>
          <h2>続ける場所も、RTBにあります</h2>
          <p>今回の基礎は、RTBの少人数S&amp;Cでそのまま積み上げていけます（月2回 7,700円／月4回 13,200円／月8回 24,200円・税込）。コートの練習は、2月本開講の仙台スクールで。</p>
          <p><a href="https://buy.stripe.com/aFa00lbuveTWbmZ64f7EQ2U">RTB 少人数S&amp;C（月2回〜）の申込・詳細へ →</a></p>
          <h2>キャンセル・返金条件</h2>
          <ul className={styles.terms}>
            <li>1/2（土）参加分：<b>12/25まで全額返金</b>／12/26〜12/29は50%返金／12/30以降は原則返金なし</li>
            <li>1/3（日）参加分：<b>12/26まで全額返金</b>／12/27〜12/30は50%返金／12/31以降は原則返金なし</li>
            <li>主催者都合で中止する場合は、全額返金します</li>
          </ul>
          <nav aria-label="お申し込み前に"><a href="/ja/policies">参加規約・安全</a>　<a href="/ja/cancellation">キャンセル・返金</a>　<a href="/ja/privacy">個人情報の取扱い</a>　<a href="/ja/legal">特定商取引法に基づく表記</a></nav>
          <p>お問い合わせ　<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
          <h2>よくあるご質問</h2>
          <div className={styles.faq}>
            <details><summary>ボールは使いますか？</summary><p>使いません。RTBにはコートがないため、コートの練習はしません。その代わり、RTBでしかできない身体づくり（フリーウエイト、着地と減速、スピードの姿勢、測定）に集中します。</p></details>
            <details><summary>両日参加したい場合は？</summary><p>同じ部の決済画面で数量を「2」にしてください（2日分 7,700円・税込）。1/2が基礎、1/3がその先への接続で、両日参加に意味がある構成です。単日参加でも完結します。</p></details>
            <details><summary>兄弟で参加する場合は？</summary><p>選手1人ずつ、学年に合う部でお申し込みください。U12とU15は時間が分かれているため、兄弟で別の部に参加できます。</p></details>
            <details><summary>保護者は見学できますか？</summary><p>はい、見学可能です。終了時には測定記録シートを本人へ手渡し、読み方と次の段階を説明します。</p></details>
          </div>
          <p className={styles.sign}><strong>育成に、品格を。可能性に、自由を。</strong><br />MORE THAN BASKETBALL.</p>
        </section>

        <MobileCtaBar note="新春S&Cクリニック｜RTB（仙台）" label="部の申込・決済へ" href="#entry" />
      </main>
    </SiteFrame>
  );
}
