import Link from "next/link";
import { findRtbOffer, rtbOfferPrice } from "./offers";
import { sendaiDay } from "./sendai/campaign";
import styles from "./first-visit.module.css";

const assessment = findRtbOffer("athlete-assessment")!;
const intro = findRtbOffer("intro")!;
const move = findRtbOffer("move-check")!;
const team = findRtbOffer("team-check")!;

export function FirstVisitGuide({ compact = false }: { compact?: boolean }) {
  return (
    <section className={styles.guide} id="first-visit" aria-labelledby="first-visit-heading">
      <div className={styles.heading}>
        <h2 id="first-visit-heading">初めての方は、ここから。</h2>
        <p>あなたに近い目的を選ぶと、最初に受けるサービス・料金・申込先が分かります。</p>
      </div>
      <div className={styles.cards}>
        <article className={styles.featured}>
          <p className={styles.audience}>小3〜中3の選手・保護者</p>
          <h3>バスケ選手のトレーニング体験</h3>
          <p className={styles.price}>{sendaiDay.amount.toLocaleString("ja-JP")}円 <small>税込・約{sendaiDay.durationMinutes}分</small></p>
          <p>走る・止まる・跳ぶ・着地。今のチームに所属したまま、体の使い方や筋力づくりを学びたい方へ。</p>
          <Link href="/ja/rtb/sendai?src=rba" className={styles.primary}>体験の詳細・参加希望登録 ↗</Link>
          <p className={styles.foot}>開催日時は調整中。希望登録は無料です。</p>
        </article>
        <article>
          <p className={styles.audience}>高校生・競技者</p>
          <h3>競技者の動作・身体評価</h3>
          <p className={styles.price}>{rtbOfferPrice(assessment)} <small>・{assessment.duration}</small></p>
          <p>競技歴や動作を確認し、今の自分に必要なトレーニングの方針を知りたい方へ。他競技も相談できます。</p>
          <Link href="/ja/rtb/reserve?plan=athlete-assessment" className={styles.primary}>競技者の初回評価を申し込む ↗</Link>
        </article>
        <article>
          <p className={styles.audience}>初めての方・一般の方</p>
          <h3>無料相談・施設見学</h3>
          <p className={styles.price}>{rtbOfferPrice(intro)} <small>・約{intro.duration}</small></p>
          <p>何から始めればよいか分からない、指導内容や施設を知りたい方へ。運動や身体評価は含みません。</p>
          <Link href="/ja/rtb/reserve#intro" className={styles.primary}>無料相談・見学を申し込む ↗</Link>
          <p className={styles.foot}>身体評価と個別指導も希望する方は <Link href="/ja/rtb/reserve?plan=move-check">初回評価 {rtbOfferPrice(move)}・{move.duration}</Link> へ。</p>
        </article>
        <article>
          <p className={styles.audience}>学校・クラブ・指導者</p>
          <h3>チームの動作チェック</h3>
          <p className={styles.price}>{rtbOfferPrice(team)} <small>・{team.duration}</small></p>
          <p>チーム練習を続けながら、ウォームアップや身体づくりの方針を見直したい指導者へ。訪問の交通・宿泊費は別途見積。</p>
          <Link href="/ja/rtb/reserve?plan=team-check" className={styles.primary}>チーム指導について相談する ↗</Link>
        </article>
      </div>
      <div className={styles.flow}>
        <h3>参加までの流れ</h3>
        <ol><li><strong>希望を送る</strong><span>目的と希望日時を登録</span></li><li><strong>RTBからご案内</strong><span>日時・担当・総額を確認</span></li><li><strong>予約確定・参加</strong><span>有料の場合は案内後にお支払い</span></li></ol>
        <p>通常の希望登録だけでは予約・契約・課金は成立しません。未成年の方は保護者がご確認ください。</p>
      </div>
      {!compact && <div className={styles.links}><Link href="/ja/rtb/pricing">すべての料金を見る</Link><Link href="/ja/rtb/reserve">その他の予約・申込</Link><a href="https://lin.ee/X0iVIlU" target="_blank" rel="noopener noreferrer">公式LINEで相談</a><Link href="/ja/rtb/journal/youth-resistance-training">保護者向け：子どもの筋力トレーニングを知る</Link></div>}
    </section>
  );
}
