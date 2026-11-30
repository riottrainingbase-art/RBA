import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import styles from "@/components/event-registration.module.css";
import { rizehopeUnitedHostedCheckoutUrl } from "@/lib/event-hosted-checkout";

export const metadata: Metadata = {
  title: "RIZEHOPE JAPAN 2027｜国内チーム・個人・海外チームの参加申込 | RBA",
  description: "2027年2月27日・28日、宮城県柴田町。国内U12チーム前金33,000円、東北小学6年生の個人参加案内、海外チーム相談。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027" },
};
export const dynamic = "force-dynamic";
const domesticForm = "https://form.jotform.com/263223566035050";
const domesticDeposit = "https://buy.stripe.com/28E3cx0PRbHK3Ux8cn7EQ1S";
const unitedForm = "https://form.jotform.com/263243952545057";
const overseasForm = "https://form.jotform.com/263325036938057";
function registrationStatus(now = Date.now()) {
  return {early: now < Date.parse("2026-12-07T00:00:00+09:00"), open: now < Date.parse("2027-02-27T00:00:00+09:00")};
}
export default function RizehopeJapan2027() {
  const { early, open } = registrationStatus();
  const unitedDeposit = rizehopeUnitedHostedCheckoutUrl();
  return <SiteFrame locale="ja">
    <div className={styles.event} lang="ja">
      <header className={styles.hero}>
        <p className={styles.kicker}>RBA INTERNATIONAL / U12 BASKETBALL</p>
        <h1>RIZEHOPE JAPAN 2027</h1>
        <p className={styles.date}>2月27日（土）・28日（日）</p>
        <p className={styles.meta}>宮城県・柴田町総合体育館</p>
        <p className={styles.meta}>国内・海外の育成年代がゲームを通じて学び、交流する2日間。</p>
        {open&&<a className={styles.primary} href="#choose">参加方法を選ぶ</a>}
      </header>
      {!open&&<p className={styles.note}>オンラインでの新規受付は終了しました。詳細はRBAへお問い合わせください。</p>}
      <section id="choose" className={styles.section}>
        <h2>参加方法を選ぶ</h2>
        <div className={styles.grid}>
          <article className={styles.panel}><h3>国内チーム</h3><p>U12・チーム代表者</p><div className={styles.price}><strong>33,000円</strong><span className={styles.small}>申込時の前金／1チーム</span></div><a className={styles.primary} href="#domestic">国内チームの申込</a></article>
          <article className={styles.panel}><h3>個人参加</h3><p>東北・小学6年生／保護者</p><div className={styles.price}><strong>{early?"11,000":"12,400"}円</strong><span className={styles.small}>{early?"早割前金":"前金"}／選手1名</span></div><a className={styles.primary} href="#individual">個人参加の申込</a></article>
          <article className={styles.panel}><h3>海外チーム</h3><p>海外U12チームの代表者</p><strong>個別見積・参加相談</strong><a className={styles.secondary} href="#international">海外チームの相談</a></article>
        </div>
      </section>
      <section id="domestic" className={styles.section}>
        <h2>01 国内U12チーム</h2>
        <div className={styles.panel}>
          <h3>チームで2日間参加</h3>
          <p>1チームの参加費総額 <strong>66,000円（税込）</strong></p>
          <div className={styles.fees}><div><span>今回のお支払い（前金）</span><strong>33,000円</strong></div><div><span>正式承認後の残金</span><strong>33,000円</strong></div></div>
          <p>国内・海外・UNITEDを含む最大10チームの計画です。</p>
          {open&&<><span className={styles.step}>STEP 1｜成人代表者が申込</span><a className={styles.primary} href={domesticForm} target="_blank" rel="noopener noreferrer">国内チーム申込フォーム</a><span className={styles.step}>STEP 2｜申込後すぐ前金決済</span><a className={styles.primary} href={domesticDeposit}>前金33,000円を支払う</a></>}
          <p>申込と同じメールを使用してください。前金だけでは出場確定しません。資格・参加枠・運営条件を審査後、正式承認と残金をご案内します。重複決済は不要です。</p>
          <details><summary>返金・参加条件</summary><p>不承認・満枠・主催都合中止等は申込時の返金条件に従います。詳しくは申込フォームと<a href="/ja/policies">RBA参加規約</a>をご確認ください。</p></details>
        </div>
      </section>
      <section id="individual" className={styles.section}>
        <h2>02 RBA UNITED 個人参加</h2>
        <div className={styles.panel}>
          <h3>東北の小学6年生／定員12名</h3>
          <p>参加費総額 <strong>{early?"早割22,000円":"24,800円"}（税込）</strong>{early?"／通常24,800円":""}</p>
          <div className={styles.fees}><div><span>今回のお支払い（前金）</span><strong>{early?"11,000":"12,400"}円</strong></div><div><span>正式承認後の残金</span><strong>{early?"11,000":"12,400"}円</strong></div></div>
          {early&&<p className={styles.note}>早割：12月6日23:59（日本時間）まで。割引コード RIZEUNITED1400 は自動入力されます。決済画面で金額をご確認ください。</p>}
          {open&&unitedDeposit&&<><span className={styles.step}>STEP 1｜保護者が希望登録（無料）</span><a className={styles.primary} href={unitedForm} target="_blank" rel="noopener noreferrer">個人参加の希望登録フォーム</a><span className={styles.step}>STEP 2｜登録後すぐ仮受付の前金決済（任意）</span><a className={styles.primary} href={unitedDeposit}>前金{early?"11,000":"12,400"}円を支払う</a></>}
          <p>登録と同じ保護者メール・氏名を使用してください。希望登録は無料、前金のみでは出場確定しません。残金は承認後に個別案内。宿泊・移動費は別途。</p>
          <details><summary>全額返金となる場合</summary><p>資格不適合・満枠・編成不可・主催中止・安全体制不成立・最終規約不同意・正式承認前の辞退は前金全額返金。再決済は不要です。</p></details>
        </div>
      </section>
      <section id="international" className={styles.section}>
        <h2>03 海外U12チーム</h2>
        <div className={styles.panel}><p>成人代表者から参加条件と希望人数をご連絡ください。競技参加費・期限・条件を書面で確定後、個別の決済をご案内します。旅行費は別契約です。</p>{open&&<a className={styles.primary} href={overseasForm}>海外チームの参加相談</a>}<a className={styles.secondary} href="/international/rizehope-japan-2027">English / 中文の案内</a><p>国内チームの決済リンクを海外チームには使用しません。</p></div>
      </section>
      <section className={styles.section}><h2>お申し込み後の流れ</h2><p>申込・前金の照合 → 参加資格・枠の審査 → 正式承認 → 残金案内</p><p className={styles.small}>参加・返金条件は各フォームと<a href="/ja/policies">RBA参加規約</a>をご確認ください。</p><a className={styles.secondary} href="mailto:riot.training.base@gmail.com">申込・決済について問い合わせる</a></section>
    </div>
  </SiteFrame>;
}
