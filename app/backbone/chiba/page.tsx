import type { Metadata } from "next";
import Link from "next/link";
import { ChibaStreet } from "./chiba-street";
import { chibaPaymentsEnabled, CHIBA_TERMS } from "@/lib/backbone-chiba-2027";
export const dynamic = "force-dynamic";
import "../backbone.css";
import "./chiba-street.css";

export const metadata: Metadata = {
  title: "BACKBONE CHIBA 2027 ROUND 1 | 2月21日（日）",
  description: "勝負の中で、育つ。2027年2月21日（日）、神崎町立神崎中学校体育館。小1〜中3、個人参加、育成クリニックと3×3。",
  alternates: { canonical: "https://riotbasketballacademy.com/backbone/chiba" },
  openGraph: { title:"BACKBONE CHIBA / ROUND 1",description:"THE GAME IS THE CLASSROOM. 2027.02.21 / 千葉・神崎",images:["/rba-logo-original.jpg"] }
};

export default function ChibaChapter() {
  const enabled = chibaPaymentsEnabled();
  const media = process.env.BACKBONE_CHIBA_2027_APPROVED_VIDEO_PATH;
  const video = media && /^\/backbone-media\/[a-zA-Z0-9_-]+\.mp4$/.test(media) ? media : undefined;
  return <>
    <ChibaStreet paymentsEnabled={enabled} termsVersion={enabled ? CHIBA_TERMS() : undefined} video={video} interestOpen={Date.now()<Date.parse("2027-02-21T09:00:00+09:00")}/>
    <div className="bb" lang="ja">
      <section><h2>ROUND 3 / 10.25（開催終了）</h2><div className="bb-grid"><article><b>01</b><h3>日時・会場</h3><p>2026年10月25日（日）8:40受付、9:00〜16:00。会場：神崎中学校体育館（千葉県神崎町）。</p></article><article><b>02</b><h3>内容・参加方法</h3><p>9:00〜11:30 育成クリニック／13:30〜15:50 3x3ゲーム。チームは当日編成します。対象：小学1年生〜中学3年生、定員60名。</p></article><article><b>03</b><h3>参加費</h3><p>6,600円（税込）／1名。兄弟姉妹など複数名の場合は、人数分のお申し込みをお願いします。</p></article></div>
      <div className="bb-notice"><strong>当日のプログラム</strong><p>8:40〜 受付／9:00〜11:30 育成クリニック／11:30〜13:00 昼食・休憩／13:00〜13:30 チーム発表・準備運動／13:30〜15:50 3x3ゲーム／16:00 終了</p><p>主催：HBC Wolves　｜　指導・監修：Riot Basketball Academy　｜　協賛：GLEAM® by Nobumitsu Tabata</p><p>2026 ROUND 3の新規受付は終了しました。</p><Link className="bb-btn secondary" href="/ja/opportunities">RBAの今後のイベントを見る ↗</Link></div></section>
      <section aria-labelledby="next-chiba-camp" style={{background:"#ff6b00",color:"#111",padding:"36px 22px",borderTop:"4px solid #111"}}>
        <h2 id="next-chiba-camp" style={{fontSize:"clamp(1.6rem,5vw,3rem)",fontWeight:900}}>2027年3月27〜28日｜千葉・神崎 育成キャンプ</h2>
        <p style={{fontSize:"1rem",fontWeight:700,marginTop:12}}>RBA × HBC Wolves。U12・U15の男女、海外選手も歓迎。2日間24,200円／1日14,300円（税込）。先に保護者申込を行い、該当プランをStripeで決済してください。</p>
        <Link className="bb-btn" href="/ja/events/chiba-development-camp-2027">2027千葉キャンプ｜詳細・正式申込・決済 ↗</Link>
      </section>
      <footer className="bb-footer">BACKBONE 3×3 / RIOT BASKETBALL ACADEMY <Link href="/backbone">BACKBONE公式ページへ ↗</Link></footer>
    </div>
  </>;
}
