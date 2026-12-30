"use client";
import { useState, type FormEvent } from "react";
import { EventPaymentHelp } from "@/components/payment-help";
import Link from "next/link";
import Image from "next/image";
import { useBackboneMusic } from "../backbone-music";

const grades = ["小学1年生","小学2年生","小学3年生","小学4年生","小学5年生","小学6年生","中学1年生","中学2年生","中学3年生"];
const stages = [["01 / SEE","見る。","相手・味方・スペースを読む。"],["02 / DECIDE","選ぶ。","自分で考えて、次のプレーを選ぶ。"],["03 / PLAY","挑戦する。","3×3の実戦で試して、次につなげる。"]];
export function ChibaStreet({paymentsEnabled,termsVersion,video,interestOpen}:{paymentsEnabled:boolean;termsVersion?:string;video?:string;interestOpen:boolean}){
  const {playing,volume,error:audioError,toggle,changeVolume,bpm}=useBackboneMusic();
  const [motion,setMotion]=useState(true);
  const [payment,setPayment]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); if(busy)return;
    setBusy(true);setMessage("");
    const form = new FormData(e.currentTarget);
    try {
      const body=Object.fromEntries(form);
      const r=await fetch("/api/backbone/chiba-2027/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...body,termsVersion:termsVersion||""})});
      const payload:unknown=await r.json();
      const data=typeof payload==="object"&&payload!==null?payload as {url?:unknown;message?:unknown}:{};
      if(r.ok && typeof data.url==="string"){const u=new URL(data.url);if(u.protocol==="https:"&&u.hostname==="checkout.stripe.com"){window.location.assign(u.toString());return;}}
      setMessage(typeof data.message==="string"?data.message:"受付できませんでした。再決済せずRBAへご確認ください。");
    } catch {setMessage("通信を確認できませんでした。再度送信する前にRBAへお問い合わせください。");} finally {setBusy(false);}
  }
  return <main className="bb chiba-street" lang="ja">
    <a href="#entry" className="bb-skip">参加受付へ</a>
    <header className="chiba-nav"><Link href="/backbone" className="chiba-wordmark">BACKBONE<span>3×3</span></Link><span className="chiba-nav-date">CHIBA / 2027.02.21</span><button type="button" onClick={toggle} aria-pressed={playing}>{playing?"Ⅱ BEAT OFF":"▶ BEAT ON"}</button><a href="#entry" className="chiba-nav-entry">ENTRY ↗</a></header>
    <section className="chiba-hero" aria-labelledby="chiba-title">
      <div className="chiba-court" aria-hidden="true"></div>
      <div className="chiba-hero-copy"><div className="chiba-eyebrow"><Image src="/rba-logo-original.jpg" width={45} height={54} alt="Riot Basketball Academy"/> RIOT BASKETBALL ACADEMY × HBC WOLVES</div><p className="chiba-season"><span className="chiba-season-chip">ROUND 01</span> 2027 SEASON / KOZAKI, CHIBA</p><h1 id="chiba-title">BACK<br/>BONE<span>.</span></h1><p className="chiba-chapter">CHIBA CHAPTER</p><h2>勝負の中で、育つ。</h2><p>練習で学び、3×3で試す。所属チームを越えて、全員がコートに立つ一日。</p><div className="chiba-hero-meta"><strong>02.21<span> SUN</span></strong><div>2027年2月21日（日）<br/>9:00〜16:00 / 千葉・神崎</div></div><a className="chiba-cta" href="#entry">{paymentsEnabled?"参加申込・決済へ":"参加受付の詳細"} <span aria-hidden="true">↗</span></a><p className="chiba-micro">小1〜中3・男女 / 個人参加 / 当日チーム編成</p><div className="chiba-hero-tags"><span>NO BENCH ONLY</span><span>3×3 / ALL PLAY</span><span>ONE DAY EXPERIENCE</span></div></div>
      <aside className="chiba-hero-art" aria-hidden="true"><div className="chiba-art-coordinate">35 / CHIBA<br/>ROUND 01<br/>2027</div><div className="chiba-art-no">01</div><div className="chiba-art-ball"></div><div className="chiba-art-stamp">ALL<br/>PLAY.</div><div className="chiba-art-label">THE GAME<br/>IS THE<br/>CLASSROOM.</div></aside>
    </section>
    <figure style={{margin:"26px auto",maxWidth:449,padding:"0 18px"}}>
      <Image src="/media/support/backbone-chiba.jpg" alt="BACKBONE CHIBAの会場で集合する参加者たち" width={1170} height={1560} style={{width:"100%",maxWidth:449,height:"auto",display:"block"}}/>
      <figcaption style={{fontSize:12,marginTop:8}}>BACKBONE CHIBA（過去ラウンド）の様子</figcaption>
    </figure>
    <div className="chiba-tape"><span>PLAY HARD. / THINK FAST. / GROW TOGETHER. / THE GAME IS THE CLASSROOM.</span></div><div className="chiba-facts" aria-label="イベントの特徴"><div><b>01</b><span>個人で参加</span><small>所属チームを問わない</small></div><div><b>03<span>×</span>03</b><span>実戦で学ぶ</span><small>午前の学びを午後へ</small></div><div><b>ALL</b><span>全員に出場機会</span><small>プレーすることが育成</small></div></div>
    <section className="chiba-sound"><div><small>BACKBONE ORIGINAL SOUND</small><strong>THE BEAT / {bpm} BPM</strong><div className={"chiba-eq"+(playing?" is-active":"")} aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{animationDelay:(i%5)*-.13+"s",height:(8+(i*7)%22)+"px"}}/>)}</div><p>オリジナル・ヒップホップ。音はタップして再生。</p></div><button type="button" onClick={toggle} aria-pressed={playing}>{playing?"Ⅱ 停止":"▶ BEATを再生"}</button><label>音量 <input type="range" min="0" max="100" value={volume} onChange={e=>changeVolume(Number(e.target.value))}/><span>{volume}%</span></label>{audioError&&<p role="alert">{audioError}</p>}</section>
    <section className="chiba-media" aria-label="BACKBONEプロモーション">
      <div className="chiba-kicker">01 / THE CULTURE</div><h2>FEEL THE GAME<span>.</span></h2>
      {video?<video src={video} controls muted playsInline preload="metadata" poster="/rba-definitive/assets/field-gym.jpeg" aria-label="BACKBONEプロモーション動画"/>:<><div className={"chiba-motion"+(motion?" is-playing":"")} aria-label="オリジナルモーショングラフィック"><div className="chiba-motion-court"/><div className="chiba-motion-ball" aria-hidden="true"/><div className="chiba-motion-score" aria-hidden="true">3×3<br/>01 / 2027</div><strong className="chiba-motion-one">SEE.</strong><strong className="chiba-motion-two">DECIDE.</strong><strong className="chiba-motion-three">PLAY.</strong><span>BACKBONE / CHIBA / 02.21</span></div><div className="chiba-media-controls"><button type="button" onClick={()=>setMotion(v=>!v)} aria-pressed={motion}>{motion?"モーションを停止":"モーションを再生"}</button><a href="https://www.instagram.com/backbone3x3/" target="_blank" rel="noopener noreferrer">公式Instagramの映像を見る ↗</a></div><p>オリジナルの文字・コート図形による演出です。実際の試合映像ではありません。</p></>}
    </section>
    <section className="chiba-section" id="program"><div className="chiba-kicker">02 / DEVELOPMENT</div><h2>NOT JUST A<br/>TOURNAMENT<span>.</span></h2><p>勝敗は大切。でも、勝つことだけが育成ではない。午前に学んだ原理原則を、午後の3×3で実践します。初めて出会う仲間とプレーすることも、大切な学びです。</p><div className="chiba-three">{stages.map(([id,title,body])=><article key={id}><small>{id}</small><h3>{title}</h3><p>{body}</p></article>)}</div><div className="chiba-program"><article><b>AM</b><h3>育成クリニック</h3><p>年代・経験に応じた基本技術とゲーム理解。</p></article><article><b>PM</b><h3>3×3 GAME</h3><p>個人参加で当日チーム編成。全員の出場機会を設計。</p></article></div><div className="chiba-schedule"><div><small>09:00 — START</small><strong>午前 / CLINIC</strong><p>見る・判断する・技術を使う。</p></div><div><small>BREAK</small><strong>昼食・休憩</strong><p>体調管理と午後の準備。</p></div><div><small>PM — 16:00</small><strong>午後 / 3×3</strong><p>チーム編成、ゲーム、振り返り。</p></div></div><p className="chiba-micro">※詳細時間・受付開始時刻は正式案内をご確認ください。</p></section>
    <section className="chiba-section" id="entry"><div className="chiba-kicker">03 / ENTRY</div><h2>GET IN THE<br/>GAME<span>.</span></h2><div className="chiba-event"><div><small>DATE / PLACE</small><h3>2027.02.21 SUN</h3><p>9:00〜16:00<br/>神崎町立神崎中学校体育館<br/>小学1年生〜中学3年生・男女</p></div><div><small>{"参加費（税込・1名）"}</small><strong>¥6,600</strong><p>{paymentsEnabled?"定員60名（入金済み・決済中の枠を含む）":"定員60名。参加希望登録後、空き枠を確認してRBAから個別に決済をご案内します。"}</p></div></div>
    <EventPaymentHelp programme="backbone" />
    {paymentsEnabled?<form className="chiba-form" onSubmit={submit}><div className="chiba-entry-steps"><span>01 / ENTRY</span><span>02 / PAY</span><span>03 / CONFIRM</span></div><h3>保護者申込 → Stripeで全額決済</h3><p>選手1名につき1回。支払済み・一部支払済み・不明の方は追加決済をせずお問い合わせください。</p><div className="chiba-fields"><label>保護者氏名<input name="guardian" required maxLength={100} autoComplete="name"/></label><label>メールアドレス<input name="email" type="email" required maxLength={254} autoComplete="email"/></label><label>連絡先電話番号<input name="phone" type="tel" required maxLength={30} autoComplete="tel"/></label><label>選手氏名<input name="player" required maxLength={100}/></label><label>選手氏名（ふりがな）<input name="kana" required maxLength={100}/></label><label>学年<select name="grade" required defaultValue=""><option value="" disabled>選択してください</option>{grades.map(g=><option key={g}>{g}</option>)}</select></label><label>生年月日<input name="dob" type="date" required/></label><label>支払い状況<select name="paymentStatus" required value={payment} onChange={e=>setPayment(e.target.value)}><option value="" disabled>選択してください</option><option value="unpaid">今回未払い</option><option value="paid">支払済み・一部支払済み</option><option value="unknown">家族・チーム払いの可能性／不明</option></select></label></div><p>キャンセル・返金条件：2月13日まで全額返金／2月14日〜17日は50%返金／2月18日以降は原則として返金しません。主催者都合で中止する場合は全額返金します。</p><label className="chiba-check"><input type="checkbox" name="guardianConsent" value="yes" required/>保護者または18歳以上の本人として参加と情報取扱いに同意します。</label><label className="chiba-check"><input type="checkbox" name="termsConsent" value="yes" required/><span><Link href="/ja/cancellation" target="_blank">キャンセル・返金規定</Link>と<Link href="/ja/privacy" target="_blank">個人情報の取扱い</Link>を確認しました。税込6,600円の支払いに同意します。</span></label><button className="chiba-cta" type="submit" disabled={busy||payment!=="unpaid"}>{busy?"受付を照合中…":"入力内容を送信して決済へ ↗"}</button>{payment!==""&&payment!=="unpaid"&&<p>再決済せず、RBAへご連絡ください。</p>}<p role="status">{message}</p><p>決済後はRBAの入金確認を経て参加確定となります。</p></form>:<div className="chiba-form"><h3>参加希望登録 → 個別決済案内 → 入金確認</h3><p>参加希望登録は無料です。RBAが申込内容・空き枠・既存のお支払いを確認後、登録メール宛てに参加費6,600円（税込・1名）の決済方法を個別にご案内します。決済画面にも案内メールの申込確認番号と選手氏名を入力し、保護者の同意内容をご確認ください。キャンセル・返金条件：2月13日まで全額返金／2月14日〜17日は50%返金／2月18日以降は原則として返金しません。主催者都合で中止する場合は全額返金します。入金と登録内容・同意・空き枠の照合後、参加確定をご案内します。このサイト内での正式申込・決済は準備中です。参加希望登録は参加確約ではありません。登録時に課金は発生しません。既に登録・お支払い済みの場合は再登録・再決済をせずお問い合わせください。</p>{interestOpen&&<a className="chiba-cta" href="https://form.jotform.com/263337712679063">無料の参加希望登録へ ↗</a>}<a className="chiba-cta" href="mailto:riot.training.base@gmail.com?subject=BACKBONE%20CHIBA%202027%20ROUND%201">参加について相談 ↗</a></div>}
    <div className="chiba-faq"><details><summary>所属チームがなくても参加できますか？</summary><p>個人参加です。年齢・経験に応じたグループで当日チームを編成します。</p></details><details><summary>すでに払った場合は？</summary><p>追加の決済をせず、保護者のメールアドレスと選手氏名を添えてRBAにお問い合わせください。</p></details><details><summary>保護者見学・持ち物は？</summary><p>会場の運用条件と正式案内をご確認ください。</p></details></div></section>
    <section className="chiba-section chiba-related"><div className="chiba-kicker">NEXT / KOZAKI DEVELOPMENT CAMP</div><h2>03.27–28</h2><p>別企画：千葉・神崎育成キャンプ</p><Link href="/ja/events/chiba-development-camp-2027" className="bb-btn secondary">3月のキャンプを見る ↗</Link></section>
    <footer className="bb-footer"><span>BACKBONE 3×3 / RIOT BASKETBALL ACADEMY<br/>現地運営：HBC Wolves</span><Link href="/backbone">BACKBONE公式</Link><a href="mailto:riot.training.base@gmail.com">CONTACT</a></footer>
    <div className="chiba-sticky"><span>02.21 / CHIBA</span><a href="#entry">{paymentsEnabled?"ENTRY & PAY ↗":"開催詳細 ↗"}</a></div>
  </main>
}
