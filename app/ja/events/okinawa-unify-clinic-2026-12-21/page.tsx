import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

// One Stripe Checkout is one player registration; review paid sessions before final participant guidance.
const event = {
  date: "2026年12月21日（月）",
  time: "17:30〜20:30",
  venue: "久志体育館",
  age: "小学4年生〜中学3年生・男女",
  capacity: 30,
  price: 4400,
  registrationUrl: "https://book.stripe.com/cNi5kF0PRcLO1Mp2S37EQ2G?locale=ja",
} as const;

export const metadata: Metadata = {
  title: "沖縄バスケットボールクリニック｜12月21日｜RBA × UNIFY OKINAWA",
  description: "WABCの公開コーチ教育教材を参考にしたRBA独自の現代バスケットボールのファンダメンタル。180分の実践プログラム、久志体育館、参加費4,400円。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/events/okinawa-unify-clinic-2026-12-21" },
};

const schedule = [["17:30〜17:40","10分","導入・動作チェック","学習目標・安全確認。低強度のボール遊びで、周囲を見て動く・止まる・方向を変える力を観察。","今日のテーマを自分の言葉で理解する。"],["17:40〜18:00","20分","Movement fundamentals｜身体操作","動的ウォームアップから加速・減速・停止・ピボット・着地へ。合図や相手の動きに反応し、速度を段階的に上げる。","安定して止まり、次のプレーへ移れるか。"],["18:00〜18:20","20分","Shooting & finishing｜得点技術","近距離のシュート、キャッチからの足運び、左右のフィニッシュ。守備者との距離・位置に応じてシュートとドライブを選ぶ。","無理な距離から打たず、バランスを保って得点を狙えるか。"],["18:20〜18:40","20分","Dribble drive & 1 on 1｜個人の攻防","クローズアウトの速度・方向を読み、緩急と最初の一歩で攻める。守備は間合いを保ち、侵入を防いでリカバリー。","相手が与えるスペースを使い、攻守の両方を経験する。"],["18:40〜18:50","10分","Recovery｜休憩","給水・体調確認。前半の成功と課題を短く共有。","必要に応じて運動量や組分けを調整。"],["18:50〜19:15","25分","Ball movement & pace｜パスとオフボール","パスの種類とタイミング、キャッチ前の確認、パス後のカット、幅と奥行き、空いた場所を埋める動き。ボールを速く動かすことと急ぐことの違いを学ぶ。","味方がプレーできる空間とパスコースを作れているか。"],["19:15〜19:35","20分","Advantage basketball｜数的優位","2対1から2対2へ発展。ヘルプが来たらパス、来なければゴールへ。守備は侵入を防ぎ、味方を助けて戻る。","守備者の選択に合わせてパス・シュート・ドライブを変えられるか。"],["19:35〜19:45","10分","Recovery｜休憩","給水・体調確認。後半のゲームで試す課題を決める。","疲労に応じた負荷調整。"],["19:45〜20:10","25分","Small-sided games｜3対3","短いラウンドで攻守を交代。スペーシング、カット、優位性の活用、マンツーマンの守備、攻守の切り替えを実践。","ボールを持たない場面でも攻守に関われるか。"],["20:10〜20:25","15分","Transfer game｜ゲームへの転移","人数や会場条件に応じた3対3または4対4。制約を減らし、自分で判断してプレーする。","得点だけでなく判断・協力・攻守の切り替えを観察。"],["20:25〜20:30","5分","Reflection｜振り返り","整理運動と学びの共有。次のチーム練習で試したい具体的な課題を一つ決める。","選手自身が成功・改善点を説明できるか。"]] as const;

export default function Page() {
  return (
    <SiteFrame locale="ja">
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
            <p>MODERN BASKETBALL FUNDAMENTALS｜WABCの公開コーチ教育教材を参考に、身体操作・個人技術・判断・チームプレーをゲームにつなげる180分。RBA独自の育成クリニックです。</p>
            <a className={styles.button} href="#entry">参加申込・決済へ</a>
          </div>
          <aside className={styles.panel}>
            <p className={styles.kicker}>申込・決済受付中</p>
            <p className={styles.price}>{event.price.toLocaleString("ja-JP")}<small>円（税込）</small></p>
            <p>{event.venue}<br />定員{event.capacity}名</p>
            <p>保護者・選手情報を入力し、そのまま4,400円の事前決済へ進めます。</p>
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
              <p>地域の選手たちの成長を支えるUNIFY OKINAWAの皆さまに敬意と感謝を込めて。今回は双方の育成への想いをつなぎ、所属チームや性別を問わず、子どもたちが学び、挑戦できる3時間を共につくります。</p>
              <p className={styles.note}>クリニックの対象は小学4年生〜中学3年生の男女です。UNIFY OKINAWAのクラブ入会条件とは異なります。</p>
              <div className={styles.partnerLinks}><a href="https://unify-okinawa.netlify.app/" target="_blank" rel="noopener noreferrer">UNIFY OKINAWA 公式サイト ↗</a><a href="https://www.instagram.com/unify_okinawa/" target="_blank" rel="noopener noreferrer">公式Instagram ↗</a></div>
            </div>
          </div>
        </section>
        <section className={styles.section}>
          <h2>開催概要</h2>
          <dl className={styles.facts}>
            {[["開催日", event.date], ["指導時間", event.time+"（3時間）"], ["会場", event.venue], ["所在地", "沖縄県名護市久志200（共催者回答）"], ["駐車場", "約20台・乗り合わせにご協力ください"], ["対象", event.age], ["募集人数", String(event.capacity)+"名"], ["参加費", event.price.toLocaleString("ja-JP")+"円（税込）"], ["保護者", "見学可（施設の規定に従います）"], ["指導", "RBA代表 西尾優人"]].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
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
          <p className={styles.kicker}>180-MINUTE PROGRAMME</p>
          <h2>当日の詳細スケジュール</h2>
          <p>受付・準備17:00〜17:25（目安）／指導17:30〜20:30／撤収21:00まで。休憩・給水・振り返りを含む180分です。</p>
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
          <h2>参加申込受付中</h2>
          <p>選手1名につき1回、保護者の方がStripeの安全な画面で氏名・メール・電話番号・選手氏名・学年・参加規約等への同意を入力し、4,400円（税込）をお支払いください。別の申込フォームや事前メール、申込番号は不要です。決済と登録情報を確認後、当日の詳細・参加案内を登録メールへお送りします。</p>
          <p>既にお支払い済みの方は再決済不要です。旧フォームのみ送信済みで支払い状況が不明な方は、重複を避けるためRBAへお問い合わせください。</p>
          <a className={styles.button} href={event.registrationUrl}>4,400円で申込・決済へ</a>
          <p className={styles.note}>写真・動画の公開同意は別途任意で確認します。参加条件を満たせない場合は全額返金します。すでにお支払い済みの場合は再決済不要です。主催者都合・不可抗力による開催前の中止は全額返金、開始後の一部中止は未提供分返金。参加者都合の取消は下記規定に従い、事前に個別取消料を提示しない場合は取消料をいただきません。</p>
          <p><a href="/ja/policies">参加規約</a> ・ <a href="/ja/cancellation">共通キャンセル規定</a> ・ <a href="/ja/privacy">プライバシーポリシー</a> ・ <a href="/ja/legal">特定商取引法に基づく表記</a></p>
        </section>
      </article>
    </SiteFrame>
  );
}
