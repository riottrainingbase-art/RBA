import type { Metadata } from "next";
import { RizehopeFestivalExperience } from "@/components/rizehope-festival-experience";
import { SiteFrame } from "@/components/site-frame";
import styles from "@/components/event-registration.module.css";

export const metadata: Metadata = {
  title: "RIZEHOPE JAPAN 2027｜国際ユースバスケットボールフェスティバル・参加申込 | RBA",
  description: "2027年2月27日・28日、宮城県柴田町。国内U12チーム・個人参加の申込と前金決済、海外チームの参加相談、企業協賛・出店・チアダンス出演・記念Tシャツの相談窓口。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027" },
};
export const dynamic = "force-dynamic";
const domesticCheckout = "https://buy.stripe.com/28E3cx0PRbHK3Ux8cn7EQ1S?locale=ja";
const unitedCheckout = "https://buy.stripe.com/4gMfZj9mnfY01Mp9gr7EQ2w?locale=ja";
const overseasForm = "https://form.jotform.com/263325036938057";
const sponsorForm = "https://form.jotform.com/263222129730046";
const vendorForm = "https://form.jotform.com/263334944010046";
const danceForm = "https://form.jotform.com/263334797237063";
const shirtForm = "https://form.jotform.com/263334807284057";
function registrationStatus(now = Date.now()) {
  return {early: now < Date.parse("2026-12-07T00:00:00+09:00"), open: now < Date.parse("2027-02-27T00:00:00+09:00")};
}
export default function RizehopeJapan2027() {
  const { early, open } = registrationStatus();
  return <SiteFrame locale="ja">
    <div className={styles.event} lang="ja">
      <header className={styles.hero}>
        <p className={styles.kicker}>INTERNATIONAL YOUTH BASKETBALL FESTIVAL</p>
        <h1>RIZEHOPE JAPAN 2027</h1>
        <p className={styles.date}>2月27日（土）・28日（日）</p>
        <p className={styles.meta}>宮城県・柴田町総合体育館</p>
        <p className={styles.meta}>子どもたちが、世界と出会う舞台を。</p><p className={styles.meta}>バスケットボール・育成・国際交流・地域文化をつなぐ2日間。国内外U12、最大10チームを計画。</p>
        {open&&<a className={styles.primary} href="#choose">参加方法を選ぶ</a>}
      </header>
      <nav className={styles.nav} aria-label="大会ページ案内"><a href="#choose">参加・決済</a><a href="#experience">大会の楽しみ方</a><a href="#partners">協賛・出店</a><a href="#performance">出演相談</a><a href="#goods">記念Tシャツ</a><a href="#spectators">観戦</a><a href="#festival-experience">大会体験・ロスター</a></nav>
      {!open&&<p className={styles.note}>オンラインでの新規受付は終了しました。詳細はRBAへお問い合わせください。</p>}
      <section id="choose" className={styles.section}>
        <h2>参加方法を選ぶ</h2>
        {open&&<p className={styles.note}><strong>参加方法を選び、そのまま前金決済へ</strong><br/>国内チーム・UNITED個人はStripeで必要事項を入力し、前金をお支払いいただけます。事前メールや別フォームは不要です。前金は仮受付であり、正式出場は審査後にご案内します。すでに支払済みの方は再決済不要です。</p>}<p className={styles.small}>該当する参加方法を1つ選んでください。旅行費は参加費に含まれません。</p>
        <nav className={styles.audience} aria-label="参加方法">
          <a href="#domestic"><div><strong>国内チーム</strong><span>U12・チーム代表者</span></div><b>前金33,000円 ›</b></a>
          <a href="#individual"><div><strong>個人参加</strong><span>東北・小学6年生の保護者</span></div><b>前金{early?"11,000":"12,400"}円 ›</b></a>
          <a href="#international"><div><strong>海外チーム</strong><span>海外U12チームの代表者</span></div><b>参加相談 ›</b></a>
        </nav>
      </section>
      <section id="domestic" className={styles.section}>
        <h2>01 国内U12チーム</h2>
        <div className={styles.panel}>
          <h3>チームで2日間参加</h3>
          <div className={styles.total}><span>2日間の参加費総額（税込）</span><strong>66,000円</strong></div>
          <div className={styles.fees}><div><span>申込時のお支払い（前金）</span><strong>33,000円</strong></div><div><span>正式承認後の残金</span><strong>33,000円</strong></div></div>
          <p>国内・海外・UNITEDを含む最大10チームの計画です。</p>
          {open&&<><span className={styles.step}>申込と前金決済</span><p>成人のチーム代表者が、チーム名・氏名・連絡先・規約同意を入力し、そのまま前金をお支払いください。既存の申込番号がある方は同じメール・番号を使用してください。</p><a className={styles.primary} href={domesticCheckout} target="_blank" rel="noopener noreferrer">33,000円でチーム申込・前金決済へ</a><p className={styles.small}>既にお支払い済みのチームは再決済不要。選手人数・カテゴリー等の詳細はRBAから確認します。</p></>}
          <p>申込と同じメールを使用してください。前金だけでは出場確定しません。資格・参加枠・運営条件を審査後、正式承認と残金をご案内します。重複決済は不要です。</p>
          <details><summary>返金・参加条件</summary><p>資格不適合・満枠・主催者都合中止・安全体制不成立・最終規約に同意できない場合・参加確定前の辞退は前金全額返金です。詳しくは申込フォームと<a href="/ja/policies">RBA参加規約</a>をご確認ください。</p></details>
        </div>
      </section>
      <section id="individual" className={styles.section}>
        <h2>02 RBA UNITED 個人参加</h2>
        <div className={styles.panel}>
          <h3>東北の小学6年生／定員12名</h3>
          <div className={styles.total}><span>参加費総額（税込）{early?"・早割":""}</span><strong>{early?"22,000":"24,800"}円</strong></div>{early&&<p className={styles.small}>通常24,800円</p>}
          <div className={styles.fees}><div><span>申込時のお支払い（前金）</span><strong>{early?"11,000":"12,400"}円</strong></div><div><span>正式承認後の残金</span><strong>{early?"11,000":"12,400"}円</strong></div></div>
          {early&&<p className={styles.note}>早割：12月6日23:59（日本時間）まで。Stripe決済画面でコード RIZEUNITED1400 が適用され、11,000円と表示されていることをご確認ください。希望登録だけでは早割を保証しません。</p>}
          {open&&<><span className={styles.step}>申込と前金決済</span><p>東北在住の小学6年生の保護者が、保護者・選手情報と対象条件、返金条件を確認してお申し込みください。</p><a className={styles.primary} href={unitedCheckout+(early?"&prefilled_promo_code=RIZEUNITED1400":"")} target="_blank" rel="noopener noreferrer">{early?"11,000円":"12,400円"}で個人申込・前金決済へ</a><p className={styles.small}>前金は仮受付です。所属チーム・居住地域・編成条件は入金照合後に確認します。</p></>}
          <p>既に希望登録した方は同じ保護者メール・氏名を使用してください。前金のみでは出場確定しません。残金は承認後に個別案内。宿泊・移動費は別途。</p>
          <details><summary>全額返金となる場合</summary><p>資格不適合・満枠・編成不可・主催中止・安全体制不成立・最終規約不同意・正式承認前の辞退は前金全額返金。再決済は不要です。</p></details>
        </div>
      </section>
      <section id="international" className={styles.section}>
        <h2>03 海外U12チーム</h2>
        <div className={styles.panel}><p>成人代表者から参加条件と希望人数をご連絡ください。競技参加費・期限・条件を書面で確定後、個別の決済をご案内します。旅行費は別契約です。</p>{open&&<a className={styles.primary} href={overseasForm}>海外チームの参加相談</a>}<a className={styles.secondary} href="/international/rizehope-japan-2027">English / 中文の案内</a><p>国内チームの決済リンクを海外チームには使用しません。</p></div>
      </section>
      <section id="experience" className={styles.section}>
        <h2>競技の外にも、子どもが主役になる時間を。</h2>
        <p>競技を中心に、勝敗だけに偏らない育成交流フェスティバルを計画しています。演出は子どもの休息・安全を優先し、実施条件の確認後に決定します。</p>
        <div className={styles.grid}>
          <article className={styles.panel}><p className={styles.kicker}>DAY 1｜2/27</p><h3>出会い、学ぶ</h3><p>全チーム紹介・入場セレモニー、育成交流ゲーム、地域パフォーマンス、振り返りを予定。</p></article>
          <article className={styles.panel}><p className={styles.kicker}>DAY 2｜2/28</p><h3>挑戦、つながる</h3><p>育成交流ゲーム、応援体験、全チームの挑戦を称える閉会セレモニーを予定。</p></article>
          <article className={styles.panel}><h3>FESTIVAL MARKET</h3><p>RBA直営の記念グッズ・売店と、既存の地域出店者による飲食・物販を区別して計画しています。出店者・商品・販売許可は条件確定後にご案内します。</p></article>
        </div>
        <p className={styles.small}>全員の出場機会、適切な休息、保護者同意、撮影・音楽の権利、安全な観客動線を大切にします。参加チーム・プログラム・出演内容は調整中です。</p>
      </section>
      <RizehopeFestivalExperience locale="ja" open={open}/>
      <section id="partners" className={styles.section}>
        <h2>企業・地域の皆さまとつくる大会</h2>
        <div className={styles.panel}><h3>企業協賛</h3><p>子どもたちの参加機会と安全な運営を支えるパートナーを募集しています。</p>
          <div className={styles.group}>
            <div className={styles.plan}><div><strong>メインパートナー</strong><span className={styles.time}>審判・救護・通訳など運営基盤</span></div><div className={styles.price}><strong>300,000円</strong></div><span className={styles.small}>提案額</span></div>
            <div className={styles.plan}><div><strong>公式パートナー</strong><span className={styles.time}>会場運営・安全備品など</span></div><div className={styles.price}><strong>150,000円</strong></div><span className={styles.small}>提案額</span></div>
            <div className={styles.plan}><div><strong>地域パートナー</strong><span className={styles.time}>地域の参加機会・安全な交流</span></div><div className={styles.price}><strong>100,000円</strong></div><span className={styles.small}>提案額</span></div>
          </div>
          <p>契約・施設許可の範囲で企業紹介と実績報告を行います。露出数、販売成果、海外チーム参加は保証しません。税区分・契約内容・取消条件を合意した後、個別に請求・決済をご案内します。</p>
          {open&&<a className={styles.primary} href={sponsorForm}>企業協賛・地域連携を相談する（無料）</a>}
        </div>
        <div className={styles.panel} id="vendors"><h3>出店・販売パートナー</h3><p>スポーツ用品・地域産品等の出店相談を受付。次のどちらかを選択する提案です。</p>
          <div className={styles.fees}><div><span>固定出店料（提案）</span><strong>5,000円</strong><p>1日／2日間10,000円</p></div><div><span>実売上連動（提案）</span><strong>10%</strong><p>税・送料・返品取消を除く</p></div></div>
          <p>固定料と売上連動の併徴はありません。区画・電源・搬入・税区分・精算・安全条件を書面で確認してから個別決済を案内します。飲食出店の追加は要相談です。販売・決済・返品は出店者が担当します。</p>
          {open&&<a className={styles.primary} href={vendorForm}>出店・販売を相談する（無料）</a>}
        </div>
      </section>
      <section id="performance" className={styles.section}><h2>チア・ダンス出演</h2><div className={styles.panel}><h3>地域の子どもたちにも、発表の舞台を。</h3><p>1団体5〜10分を基本に、開会式や試合間の休憩に出演を計画しています。出演登録料・出演者観覧料は無料の提案です。</p><p>出演日、人数、音響、引率、楽曲の使用権、撮影、出演料・交通費は個別協議後に確定します。応募だけで出演は確定しません。</p>{open&&<a className={styles.primary} href={danceForm}>出演を相談する（無料）</a>}</div></section>
      <section id="goods" className={styles.section}><h2>大会記念Tシャツ</h2><div className={styles.panel}><h3>RBAオリジナル記念Tシャツ（制作予定）</h3><div className={styles.total}><span>予定価格／1枚</span><strong>3,500円</strong></div><p>デザイン・素材・サイズ表・税込の正式価格・納期・受取方法・送料・取消条件の確定後、購入をご案内します。購入希望登録は無料で、購入義務・在庫確保・決済はありません。</p>{open&&<a className={styles.primary} href={shirtForm}>記念Tシャツの先行案内を希望する（無料）</a>}</div></section>
      <section id="spectators" className={styles.section}><h2>観戦・来場について</h2><div className={styles.panel}><p>観覧条件・入場可能人数・開場時間・観戦案内は施設・安全体制の確認後にお知らせします。観覧券の販売はまだ行っていません。</p><a className={styles.secondary} href="https://lin.ee/5l1YG8N">RBA公式LINEで最新情報を受け取る</a></div></section>
      <section className={styles.section}><h2>お申し込み後の流れ</h2><p>国内チーム・個人参加：Stripeで申込情報の入力・前金決済 → 入金照合と資格・定員・編成等の確認 → 正式承認と残金のご案内 → 残金決済・参加確定。海外チーム：書面で条件を承認した後に個別案内。協賛・出店：無料相談 → 書面合意 → 個別の請求・決済。出演・記念Tシャツ：無料希望登録 → 条件確定 → 個別案内。</p><p className={styles.small}>参加・返金条件は各フォームと<a href="/ja/policies">RBA参加規約</a>をご確認ください。</p><a className={styles.secondary} href="mailto:riot.training.base@gmail.com">申込・決済について問い合わせる</a></section>
    </div>
  </SiteFrame>;
}
