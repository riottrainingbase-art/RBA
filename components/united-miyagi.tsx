import styles from "./united-miyagi.module.css";

export const miyagiPath = "/ja/events/shizugawa-united-2027";
const shizugawaApply = miyagiPath+"/payment?programme=shizugawa";
const rizehopeApply = "/ja/international/rizehope-japan-2027";

export function MiyagiUnitedEntry({now=new Date()}:{now?:Date}={}) {
  if (now >= new Date("2027-02-27T00:00:00+09:00")) return null;
  return <aside className={styles.entry}>
    <div><p className={styles.kicker}>RBA UNITED / MIYAGI 2027</p>
      <h2>志津川育成合宿・RIZEHOPE JAPAN</h2>
      <p>2月6〜7日 志津川（施設了承済み） · 2月27〜28日 柴田町（開催計画）</p>
      <a className={styles.button} href={miyagiPath}>対象学年・費用・受付状況を見る →</a>
    </div>
  </aside>;
}

/** Early-bird terms stated on this page end 2026-12-06 23:59 JST (matches getShizugawaHostedCheckout). */
const earlyBirdOpen = (now: Date) => now.getTime() < Date.parse("2026-12-07T00:00:00+09:00");

export function MiyagiUnitedProgramme({shizugawaPayable=false,now=new Date()}:{shizugawaPayable?:boolean;now?:Date}={}) {
  const early = earlyBirdOpen(now);
  return <div className={styles.page}>
    <header className={styles.hero}>
      <p className={styles.kicker}>RBA UNITED｜2027年2月・宮城</p>
      <h1>仲間と学び、<br/>国際試合へ。</h1>
      <p>今の所属チームを続けながら、一人から参加できる育成・交流プログラム。</p>
      <a className={styles.button} href="#join">参加企画を選ぶ ↓</a>
      <p className={styles.status}>志津川・{shizugawaPayable?"申込・決済受付中":"受付終了"}｜RIZEHOPE個人希望登録（無料）</p>
    </header>
    <section className={styles.section} aria-labelledby="pathway-title">
      <h2 id="pathway-title">2月の挑戦</h2>
      <article id="shizugawa" className={styles.step}>
        <div className={styles.shizu} role="img" aria-label="過去の志津川合宿の体育館写真"/>
        <div className={styles.content}><p className={styles.kicker}>2/6（土）〜7（日）｜施設了承済み・会場詳細は個別案内</p><h3>志津川育成合宿</h3>
          <p>小4〜中3の男女・1泊2日。仲間を知り、状況判断やチームでの動きを学び、次の試合への個人課題を決めます。</p>
          <p><strong>{early?"募集定員30名｜早割29,800円・通常33,000円（税込）":"募集定員30名｜参加費33,000円（税込）"}</strong></p>
          <p>{early?"早割は12月6日（日）23:59までのお支払いが対象です。":"早割は終了しました。期限前に成立した既存の合意・お支払いには当初条件を適用し、再決済を求めません。"}宿泊・4食・指導・施設利用・運営費を含む計画です。交通費・日曜夕食は別途です。</p>
          <p className={styles.notice}>施設側の了承を得ています（主催者確認）。具体的な実技会場・集合解散・宿泊の詳細は参加者へ個別にご案内します。{shizugawaPayable?"保護者・選手情報の入力と事前決済をStripeでまとめて行えます。":"新規受付は終了しました。"} 主催者都合の中止・受入不可・最終確定前の辞退・最終条件に同意できない場合は、既存条件に従い全額返金します。</p>
          <p><a href="/brochures/shizugawa-2027.pdf" style={{color:"#464442",textDecoration:"underline",fontWeight:700}}>参考パンフレット（旧会場案を含む）｜最新条件は本ページを優先</a></p>
          <details><summary>海外からのアクセス・旅費の目安</summary><p>台北・高雄・ソウル・香港から仙台へ。空港から鉄道で仙台駅、高速バスで志津川へ移動し、会場までは現地車両を利用します。団体送迎は別途見積です。</p><p>2月5日来日・8日帰国の場合、選手1人127,000〜242,000円の試算です。参加費（通常料金33,000円）、往復航空券、荷物、両国の陸路、追加2泊、食事、保険・通信・予備費を含みます。航空運賃・空席は未確定で、引率者旅費は別です。会場・移動条件の最終案内前に返金不可の航空券を購入しないでください。人数・学年・引率者数をご相談ください。</p></details>
          <a className={styles.button} href={shizugawaApply}>志津川｜{shizugawaPayable?"申込・決済":"受付状況"} →</a>
        </div>
      </article>
      <div className={styles.bridge}><strong>合宿で決めた課題 → 日常練習 → 国際試合</strong><p>MY HOME COURTで練習を振り返り、参加条件とチーム編成を確認して次の企画へ。</p><a href="/ja/my-homecourt">MY HOME COURTを見る →</a></div>
      <article id="rizehope" className={styles.step}>
        <div className={styles.shibata} role="img" aria-label="柴田町・船岡城址公園からの風景（春の地域写真）"/>
        <div className={styles.content}><p className={styles.kicker}>2/27（土）〜28（日）｜開催予定</p><h3>RIZEHOPE JAPAN 2027</h3>
          <p>宮城県柴田町のU12国際交流。東北の小学6年生向けにUNITED個人参加を計画しています。海外の選手との試合で学んだことを実践する機会です。</p>
          <p><strong>{early?"個人参加定員12名｜早割22,000円・通常24,800円（税込）":"個人参加定員12名｜参加費24,800円（税込）"}</strong></p>
          <p>{early?"早割価格は12月6日（日）23:59まで。":"早割は終了しました。期限前に成立した既存の合意・お支払いには当初条件を適用します。"}志津川への参加は出場条件ではありません。</p>
          <p className={styles.notice}>無料希望登録後、出場資格・チーム編成・規約を確認し、書面で条件を提示します。保護者の同意後に前金12,400円を個別案内し、正式承認後に残金12,400円をご案内します。</p>
          <a className={styles.button} href={rizehopeApply}>RIZEHOPE｜参加条件・申込案内 →</a>
          <p className={styles.credit}>地域写真：<a href="https://commons.wikimedia.org/wiki/File:Funaoka_view.jpg">Kumamushi / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>（春の風景・トリミング表示）</p>
        </div>
      </article>
      <aside className={styles.bridge}><h3>中学生・高校生にも、次の国際交流を。</h3><p>U15・U18向けの別企画を検討しています。日程・会場・対象カテゴリーは決定後にご案内します。</p></aside>
    </section>
    <section id="join" className={styles.section}><h2>保護者の方へ｜参加の流れ</h2>
      <ol className={styles.flow}><li>参加したい企画を選ぶ（両方でも、単独でも可）</li><li>志津川はStripeで選手・保護者情報を入力。RIZEHOPEは公式募集ページから無料希望登録</li><li>志津川はそのまま事前決済。RIZEHOPEは、出場資格・チーム編成・規約を確認し、保護者の同意後に前金を個別にご案内します。</li><li>RIZEHOPEは、入金を照合し、正式承認後に残金をご案内します。</li></ol>
      <p>RBAの会員登録・ログインは不要です。お支払い済みの方は、そのままお越しください。</p>
      <div className={styles.actions}><a className={styles.button} href={shizugawaApply}>志津川（小4〜中3）</a><a className={styles.button} href={rizehopeApply}>RIZEHOPE（小学6年生）</a></div>
      <p>ご質問は <a href="mailto:riot.training.base@gmail.com">RBAへメール</a>でご相談ください。</p>
    </section>
  </div>;
}
