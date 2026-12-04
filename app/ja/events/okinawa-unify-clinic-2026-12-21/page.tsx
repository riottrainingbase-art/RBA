import { isNagoRegistrationOpen } from "@/lib/nago-clinic-2026";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

// One Stripe Checkout is one player registration; review paid sessions before final participant guidance.
const event = {
  date: "2026年12月21日（月）",
  time: "18:00〜20:30",
  venue: "久志体育館",
  age: "小学4年生〜中学3年生・男女",
  capacity: 30,
  price: 3850,
  registrationUrl: "https://book.stripe.com/28E28t7ef4fiaiVboz7EQ2H?locale=ja",
} as const;

export const metadata: Metadata = {
  title: "沖縄バスケットボールクリニック｜12月21日｜RBA × UNIFY OKINAWA",
  description: "WABCの公開コーチ教育教材を参考にしたRBA独自の現代バスケットボールのファンダメンタル。150分の実践プログラム、久志体育館、参加費3,850円。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/events/okinawa-unify-clinic-2026-12-21", languages: {ja:"https://riotbasketballacademy.com/ja/events/okinawa-unify-clinic-2026-12-21",en:"https://riotbasketballacademy.com/events/okinawa-unify-clinic-2026-12-21","zh-Hant-TW":"https://riotbasketballacademy.com/zh-tw/events/okinawa-unify-clinic-2026-12-21",ko:"https://riotbasketballacademy.com/ko/events/okinawa-unify-clinic-2026-12-21"} },
};

const schedule = [["18:00〜18:15","15分","Movement fundamentals｜身体操作","安全確認、動的ウォームアップ、加速・減速・停止・ピボット・着地。相手や合図を見て段階的に動く。","安定して止まり、次のプレーへ移れるか。"],["18:15〜18:35","20分","Shooting & finishing｜得点技術","近距離シュート、キャッチ時の足運び、左右のフィニッシュ。守備者の位置からシュートとドライブを選ぶ。","バランスを保ち、状況に合う得点方法を選べるか。"],["18:35〜18:55","20分","Dribble drive & 1 on 1｜個人の攻防","クローズアウトを読み、緩急と最初の一歩で攻める。守備は適切な間合い、侵入を防ぐ動きとリカバリー。","相手が与えるスペースを活用し、攻守を経験する。"],["18:55〜19:05","10分","Recovery｜休憩","給水、体調確認、前半の振り返り。","疲労に応じて負荷を調整。"],["19:05〜19:25","20分","Ball movement & spacing｜パスとオフボール","キャッチ前の認知、パス後のカット、幅と奥行き、空いた場所を埋める。","味方がプレーできる空間とパスコースをつくる。"],["19:25〜19:45","20分","Advantage basketball｜数的優位・2対2","2対1から2対2へ。ヘルプを読み、パス・ドライブ・シュートを選択。守備は侵入を防ぎ、助けて戻る。","守備の選択に応じて適切に判断できるか。"],["19:45〜19:50","5分","Recovery｜休憩","給水、体調確認、ゲーム課題の共有。","必要に応じて休息を延長。"],["19:50〜20:20","30分","Small-sided games & game application｜3対3・実践","短いラウンドで攻守を交代し、スペーシング、カット、数的優位、マンツーマン、切り替えを実践。最後は制約を緩めて自由なゲームへ。","得点だけでなく判断、協力、オフボールと守備への参加を観察。"],["20:20〜20:30","10分","Reflection｜振り返り","整理運動、学びの共有、次の練習で試す課題の言語化。","選手自身が成功・改善点を説明できるか。"]] as const;

export const dynamic = "force-dynamic";
export default function Page() {
  const accepting = isNagoRegistrationOpen(new Date().getTime());
  return (
    <SiteFrame locale="ja" languagePage="events/okinawa-unify-clinic-2026-12-21">
      <article className={styles.page}>
        <section className={styles.hero}>
          <div>
            <p className={styles.kicker}>CO-HOSTED CLINIC / 共催</p>
            <div className={styles.cohostLockup} aria-label="Riot Basketball Academy と UNIFY OKINAWA の共催">
              <div className={styles.cohostLogo}><Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy ロゴ" width={76} height={106} /><span>RIOT BASKETBALL<br />ACADEMY</span></div>
              <span className={styles.cohostCross} aria-hidden="true">×</span>
              <div className={styles.cohostLogo}><Image src="/unify-okinawa-profile-logo.svg" alt="UNIFY OKINAWA BASKETBALL CLUB ロゴ" width={111} height={112} unoptimized /><span>UNIFY OKINAWA<br />BASKETBALL CLUB U15</span></div>
            </div>
            <h1>現代バスケットボールの<br />ファンダメンタル。</h1>
            <p className={styles.lead}>沖縄バスケットボールクリニック<br />{event.date}　{event.time}</p>
            <p>MODERN BASKETBALL FUNDAMENTALS｜WABCの公開コーチ教育教材を参考に、身体操作・個人技術・判断・チームプレーをゲームにつなげる150分。RBA独自の育成クリニックです。</p>
            <a className={styles.button} href="#entry">{accepting?"参加申込・決済へ":"開催情報・お問い合わせ"}</a>
          </div>
          <aside className={styles.panel}>
            <p className={styles.kicker}>{accepting?"申込・決済受付中":"新規受付終了"}</p>
            <p className={styles.price}>{event.price.toLocaleString("ja-JP")}<small>円（税込）</small></p>
            <p>{event.venue}<br />定員{event.capacity}名</p>
            <p>{accepting?"保護者・選手情報を入力し、そのまま3,850円の事前決済へ進めます。":"新規のお申し込み・決済は終了しました。"}</p>
          </aside>
        </section>
        <section className={styles.section} aria-labelledby="cohost-title">
          <p className={styles.kicker}>OUR CO-HOST / 共催パートナー</p>
          <div className={styles.partnerFeature}>
            <div className={styles.partnerEmblem}><Image src="/unify-okinawa-profile-logo.svg" alt="UNIFY OKINAWA クラブエンブレム" width={111} height={112} unoptimized /></div>
            <div>
              <h2 id="cohost-title">UNIFY OKINAWA BASKETBALL CLUB U15</h2>
              <p className={styles.partnerMotto}>PLAY HARD. STAY HUMAN.</p>
              <p>沖縄県名護市を拠点に活動する男子U15バスケットボールクラブ。自ら考え、判断し、行動する力を育むことを大切にし、学業・睡眠・競技の両立にも取り組んでいます。</p>
              <p>地域の選手たちの成長を支えるUNIFY OKINAWAの皆さまに敬意と感謝を込めて。今回は双方の育成への想いをつなぎ、所属チームや性別を問わず、子どもたちが学び、挑戦できる2時間30分を共につくります。</p>
              <p className={styles.note}>クリニックの対象は小学4年生〜中学3年生の男女です。UNIFY OKINAWAのクラブ入会条件とは異なります。</p>
              <div className={styles.partnerLinks}><a href="https://unify-okinawa.netlify.app/" target="_blank" rel="noopener noreferrer">UNIFY OKINAWA 公式サイト ↗</a><a href="https://www.instagram.com/unify_okinawa/" target="_blank" rel="noopener noreferrer">公式Instagram ↗</a></div>
            </div>
          </div>
        </section>
        <section className={styles.section}>
          <h2>開催概要</h2>
          <dl className={styles.facts}>
            {[["開催日", event.date], ["指導時間", event.time+"（2時間30分）"], ["会場", event.venue], ["所在地", "沖縄県名護市久志200（共催者回答）"], ["駐車場", "約20台・乗り合わせにご協力ください"], ["対象", event.age], ["募集人数", String(event.capacity)+"名"], ["参加費", event.price.toLocaleString("ja-JP")+"円（税込）"], ["保護者", "見学可（施設の規定に従います）"], ["指導", "RBA代表 西尾優人"]].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>
        <section className={styles.section}>
          <p className={styles.kicker}>MODERN BASKETBALL FUNDAMENTALS</p>
          <h2>技術を、ゲームで使える力へ。</h2>
          <p>身体を操作する力、ボールを扱う力、相手と味方を見て判断する力を切り離さずに育てます。短い技術練習と守備のいる課題、少人数ゲームを行き来しながら、選手自身がプレーの意味を理解することを目指します。</p>
          <div className={styles.grid}>
            <article><h3>01 / Movement</h3><p>加速・減速、停止、方向転換、バランス、ピボットと着地。</p></article>
            <article><h3>02 / Individual skills</h3><p>キャッチ、シュート、フィニッシュ、目的のあるドリブル、1対1の攻守。</p></article>
            <article><h3>03 / Decision & team play</h3><p>パス、カット、スペーシング、数的優位、少人数ゲームでの判断。</p></article>
          </div>
          <p className={styles.note}>参考：FIBA / WABC Mini-Basketball Coaches Manual（習熟度に応じた指導、ゲームを通じた学習、少人数ゲーム）、WABC Level 1。2025年のWABC Coaching Development Project「Preparing Today’s Players for the Future Game」のシュート育成、ボールムーブメントとペース、ドリブルドライブ、フィニッシュ、ペネトレーションへの守備を、育成年代に適した課題へ落とし込みます。<a href="https://about.fiba.basketball/en/wabc-documents" target="_blank" rel="noopener noreferrer">公式教材を見る ↗</a> ・ <a href="https://about.fiba.basketball/en/wabc-coaching-development-project" target="_blank" rel="noopener noreferrer">2025年の指導者教育プロジェクト ↗</a> 本イベントはWABC公式認定講習ではありません。</p>
        </section>
        <section className={styles.section} id="schedule">
          <p className={styles.kicker}>150-MINUTE PROGRAMME</p>
          <h2>当日の詳細スケジュール</h2>
          <p>受付17:30〜17:55（目安）／指導18:00〜20:30／撤収21:00まで。休憩・給水・振り返りを含む150分です。</p>
          <ol className={styles.timeline}>{schedule.map(([time,duration,title,description,goal])=><li key={time}><div className={styles.slot}><strong>{time}</strong><span>{duration}</span></div><div><h3>{title}</h3><p>{description}</p><p className={styles.note}><strong>学習目標：</strong>{goal}</p></div></li>)}</ol>
          <p className={styles.note}>安全・体調・参加者の習熟度・使用できるゴールやスタッフ体制に応じて課題や運動量を調整します。給水は指定休憩以外も可能です。</p>
        </section>
        <section className={styles.section}>
          <h2>小学生・中学生それぞれに合った課題</h2>
          <div className={styles.grid}>
            <article><h3>小学生</h3><p>扱いやすい距離・速度から始め、成功経験と幅広い役割を重視。ボール・ゴールの条件は発達段階と会場設備に合わせます。</p></article>
            <article><h3>中学生</h3><p>守備の圧力、時間・空間の制約、連続した攻守の判断へ発展。体格・経験に応じて対戦相手を調整します。</p></article>
            <article><h3>全員が学ぶ</h3><p>固定ポジションを作らず、攻撃・守備を交代。少人数ゲームと短い説明で参加機会を確保します。</p></article>
          </div>
          <h3>練習の進め方と評価</h3><p>ゲームで課題を体験し、問いかけで気づきを促し、必要な技術を練習して再びゲームで試します。得点数や勝敗だけでなく、適切な判断、ボールを持たない動き、守備への関わり、次のプレーへの切り替えを観察します。特定のポジションに固定せず、習熟度と安全に配慮して役割を交代します。</p><p>小学生は近距離・低速・簡潔なルールから、中学生は守備の圧力や時間・空間の制約へ段階的に発展させます。長距離シュートや強い接触を無理に求めません。</p><h3>持ち物</h3><p>体育館シューズ、運動着、飲み物、タオル、普段使用するボール（持参可能な場合）。体調やけがについては事前にご相談ください。痛み、めまい、強い疲労がある場合は運動を中止してスタッフにお知らせください。保護者の方は指定された見学場所をご利用ください。</p>
        </section>
        <section className={styles.section} id="entry">
          <h2>{accepting?"参加申込・お支払い":"開催情報・お問い合わせ"}</h2>
          <p>選手1名につき1回、保護者の方がStripeの安全な画面で氏名・メール・電話番号・選手氏名・学年・参加規約等への同意を入力し、3,850円（税込）をお支払いください。別の申込フォームや事前メール、申込番号は不要です。決済と登録情報を確認後、当日の詳細・参加案内を登録メールへお送りします。</p>
          <p>既にお支払い済みの方は再決済不要です。旧フォームのみ送信済みで支払い状況が不明な方は、重複を避けるためRBAへお問い合わせください。</p>
          {accepting?<a className={styles.button} href={event.registrationUrl}>3,850円で申込・決済へ</a>:<a className={styles.button} href="/ja/contact">RBAへお問い合わせ</a>}
          <p className={styles.note}>写真・動画の公開同意は別途任意で確認します。参加条件を満たせない場合は全額返金します。すでにお支払い済みの場合は再決済不要です。主催者都合・不可抗力による開催前の中止は全額返金、開始後の一部中止は未提供分返金。参加者都合の取消は下記規定に従い、事前に個別取消料を提示しない場合は取消料をいただきません。</p>
          <p><a href="/ja/policies">参加規約</a> ・ <a href="/ja/cancellation">共通キャンセル規定</a> ・ <a href="/ja/privacy">プライバシーポリシー</a> ・ <a href="/ja/legal">特定商取引法に基づく表記</a></p>
        </section>
      </article>
      <MobileCtaBar note="沖縄・名護｜3,850円（税込）" label={accepting?"参加申込・決済へ":"開催情報を見る"} href="#entry" />
    </SiteFrame>
  );
}
