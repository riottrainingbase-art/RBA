import type { Metadata } from "next";
import Image from "next/image";
import { SiteFrame } from "@/components/site-frame";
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
    <main lang="ja" className="section-pad" style={{maxWidth:1120,margin:"0 auto"}}>
      <header style={{padding:"24px 0",display:"flex",alignItems:"center",gap:16}}>
        <Image src="/rba-logo-original.jpg" alt="RBA公式ロゴ" width={84} height={84} style={{objectFit:"contain"}}/>
        <div><p className="section-index">PLAY. LEARN. CONNECT.</p><h1>RIZEHOPE JAPAN 2027</h1><p>International U12 Basketball Festival</p></div>
      </header>
      <p><strong>2027年2月27日（土）・28日（日）｜宮城県柴田町総合体育館</strong></p>
      <p>国内・海外の育成年代の選手が、ゲームを通じて学び、交流する2日間。チーム参加と個人参加は別の受付です。</p>
      {!open && <p>オンラインでの新規受付は終了しました。詳細はRBAへお問い合わせください。</p>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,290px),1fr))",gap:18,margin:"24px 0"}}>
        <article className="homecourt-plan-card"><p className="section-index">01 / DOMESTIC TEAMS</p><h2>国内U12チーム</h2><p><strong>1チーム 66,000円（税込）</strong></p><p>前金33,000円、残金33,000円。国内・海外・UNITEDを含む最大10チームの計画です。</p><p>成人代表者がフォーム送信後に前金を決済。出場資格・参加枠・運営条件の審査後に正式承認と残金案内を行います。</p>{open && <div style={{display:"grid",gap:10}}><a className="button button-dark" href={domesticForm}>1. チーム申込</a><a className="button button-light" href={domesticDeposit}>2. 申込後の前金決済</a></div>}<p>前金だけでは出場確定しません。不承認・満枠・主催都合中止等は申込時の返金条件に従います。申込時と同じメールを使用し、再決済しないでください。</p></article>
        <article className="homecourt-plan-card"><p className="section-index">02 / RBA UNITED</p><h2>東北・小学6年生の個人参加</h2><p><strong>{early?"早割22,000円（税込）":"通常24,800円（税込）"}</strong>／選手1名</p><p>{early?"前金11,000円・残金11,000円。早割は12月6日23:59（日本時間）まで。":"前金12,400円・残金12,400円。"}</p><p>通常24,800円。定員12名。保護者は希望登録後、連絡を待たずに仮受付の前金を決済できます。</p>{open && unitedDeposit && <div style={{display:"grid",gap:10}}><a className="button button-light" href={unitedForm} target="_blank" rel="noopener noreferrer">1. 個人参加の希望登録</a><a className="button button-dark" href={unitedDeposit}>2. 登録後すぐ前金{early?"11,000":"12,400"}円を決済</a></div>}<p>希望登録は無料。前金のみでは出場確定しません。資格不適合・満枠・編成不可・主催中止・安全体制不成立・最終規約不同意・正式承認前の辞退は前金全額返金。登録と同じ保護者メール・氏名を使用し、再決済しないでください。残金は承認後に個別案内。宿泊・移動費は別途。</p></article>
        <article className="homecourt-plan-card"><p className="section-index">03 / INTERNATIONAL TEAMS</p><h2>海外U12チーム</h2><p>成人代表者から参加条件と希望人数をご連絡ください。競技参加費・期限・条件は書面で確定後に個別の決済をご案内します。</p>{open && <a className="button button-dark" href={overseasForm}>海外チームの参加相談</a>}<p><a href="/international/rizehope-japan-2027">English / 中文の案内</a></p><p>国内チームの決済リンクを海外チームには使用しません。旅行費は別契約です。</p></article>
      </div>
      <p>参加・返金条件は各フォームと<a href="/ja/policies">RBA参加規約</a>をご確認ください。お問い合わせ：<a href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></p>
    </main>
  </SiteFrame>;
}
