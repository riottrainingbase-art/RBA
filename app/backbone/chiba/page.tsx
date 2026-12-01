import type { Metadata } from "next";
import Link from "next/link";
import "../backbone.css";

export const metadata: Metadata = {
  title: "BACKBONE CHIBA 2027 ROUND 1 | 2月21日（日）",
  description: "2027年2月21日（日）神崎町立神崎中学校体育館。午前育成クリニック、午後3×3。小1〜中3、個人参加。参加希望受付。",
  alternates: { canonical: "https://riotbasketballacademy.com/backbone/chiba" },
};

export default function ChibaChapter() {
  return <main className="bb" lang="ja">
    <header className="bb-header"><Link href="/backbone" className="bb-logo">BACKBONE <span>3×3</span></Link><nav><Link href="/backbone">BACKBONEへ戻る</Link><Link href="/ja/opportunities">RBAのイベント一覧</Link></nav></header>
    <section className="bb-hero" style={{minHeight:520,height:"auto"}}>
      <div className="bb-hero-inner"><small>BACKBONE 3×3 / CHIBA CHAPTER / 2027 ROUND 1</small><h1 style={{fontSize:"clamp(100px,17vw,230px)"}}>CHIBA.</h1><h2>2月21日、千葉でプレーしよう。</h2><p>2027年2月21日（日）9:00〜16:00。午前は育成クリニック、午後は3×3ゲーム。個人参加で、年代・経験を考慮して当日チームを編成します。全員に出場機会を設けます。</p><a className="bb-btn" href="https://form.jotform.com/263337712679063" target="_blank" rel="noopener noreferrer">無料で参加希望を登録 ↗</a></div>
    </section>
    <section><h2>ROUND 1 / 02.21</h2><div className="bb-grid"><article><b>01</b><h3>日時・会場</h3><p>2027年2月21日（日）9:00〜16:00。会場：神崎町立神崎中学校体育館（千葉県神崎町）。受付開始時刻は確定案内をご確認ください。</p></article><article><b>02</b><h3>内容・参加方法</h3><p>午前：育成クリニック／午後：3×3ゲーム。対象：小学1年生〜中学3年生・男女。前回定員60名を基準に調整中です。</p></article><article><b>03</b><h3>参加費</h3><p>前回参加費：6,600円（税込）／1名。今回の正式料金・定員・キャンセル条件は確定後にご案内します。希望登録は無料です。</p></article></div>
    <div className="bb-notice"><strong>参加の流れ</strong><p>1. 保護者が選手ごとに参加希望を登録。2. RBAが受付・参加枠・既存入金を照合し、料金と条件を個別案内。3. 未払いの対象者のみ正式決済。支払済み・一部支払済み・不明の方は追加決済不要です。登録のみでは参加確定・課金は発生しません。</p><p>保護者見学・持ち物・安全管理・キャンセル条件は正式案内をご確認ください。<a href="mailto:riot.training.base@gmail.com?subject=BACKBONE%20CHIBA%202027">お問い合わせ</a></p></div><div className="bb-notice"><strong>当日のプログラム</strong><p>予定：午前 育成クリニック／昼食・休憩／午後 チーム編成・3×3ゲーム／16:00 終了。詳細時間は確定後にご案内します。</p><p>主催：HBC Wolves　｜　指導・監修：Riot Basketball Academy</p><a className="bb-btn" href="https://form.jotform.com/263337712679063" target="_blank" rel="noopener noreferrer">2027 ROUND 1 参加希望登録 ↗</a><Link className="bb-btn secondary" href="/ja/opportunities">RBAの今後のイベントを見る ↗</Link></div></section>
    <section aria-labelledby="next-chiba-camp" style={{background:"#ff6b00",color:"#111",padding:"36px 22px",borderTop:"4px solid #111"}}>
      <h2 id="next-chiba-camp" style={{fontSize:"clamp(1.6rem,5vw,3rem)",fontWeight:900}}>2027年3月27〜28日｜千葉・神崎 育成キャンプ</h2>
      <p style={{fontSize:"1rem",fontWeight:700,marginTop:12}}>RBA × HBC Wolves。U12・U15の男女、海外選手も歓迎。2日間24,200円／1日14,300円（税込）。先に保護者申込を行い、該当プランをStripeで決済してください。</p>
      <Link className="bb-btn" href="/ja/events/chiba-development-camp-2027">2027千葉キャンプ｜詳細・正式申込・決済 ↗</Link>
    </section>
    <footer className="bb-footer">BACKBONE 3×3 / RIOT BASKETBALL ACADEMY <Link href="/backbone">BACKBONE公式ページへ ↗</Link></footer>
  </main>;
}
