import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";

export const metadata: Metadata = {
  title: "HBC WOLVES｜千葉・神崎町のバスケットボールクラブ｜RBA地域協力チーム",
  description: "2018年発足、千葉県神崎町のHBC WOLVES。小・中学生の活動、体験・見学、RBAとの共同育成企画をご紹介します。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/network/hbc-wolves" },
  openGraph: { title: "HBC WOLVES | KOZAKI · CHIBA · EST. 2018", description: "神崎町から、次の挑戦へ。HBC WOLVESとRBAの地域育成活動。", url: "https://riotbasketballacademy.com/ja/network/hbc-wolves", type: "website", locale: "ja_JP" },
};
const instagram = "https://www.instagram.com/hbcwolves/";
const events = [
  { date: "2027.01.24", title: "RBA千葉 育成リーグ", desc: "U10・U12のチーム参加型育成リーグ。出場機会と実戦経験を大切にするプレ開催。", href: "/ja/events/chiba-development-league-2027-01-24" },
  { date: "2027.02.21", title: "BACKBONE CHIBA 3×3", desc: "個人参加の3×3育成企画。受付状況は開催ページで確認。", href: "/backbone/chiba" },
  { date: "2027.03.27–28", title: "千葉・神崎 育成キャンプ", desc: "U12・U15の男女を対象に、判断と実戦をつなぐ2日間。", href: "/ja/events/chiba-development-camp-2027" },
] as const;
export default function HbcWolvesPage() {
  return <SiteFrame locale="ja" compact>
    <main lang="ja" className="bg-[#f5f5f4] text-[#171717]">
      <div className="mx-auto max-w-[1120px] px-5 py-10 sm:px-8 sm:py-16">
        <nav aria-label="現在のページ" className="mb-6 flex flex-wrap gap-2 text-sm"><Link href="/ja" className="underline">RBA</Link><span aria-hidden="true">/</span><Link href="/ja#regional-club-network" className="underline">地域協力チーム</Link><span aria-hidden="true">/</span><span aria-current="page">HBC WOLVES</span></nav>
        <section className="rounded-2xl bg-[#171717] p-7 text-white sm:p-12" aria-labelledby="hbc-title">
          <p className="text-xs font-bold tracking-[.2em] text-[#d4d4d4]">KOZAKI · CHIBA · EST. 2018</p>
          <h1 id="hbc-title" className="mt-5 text-[clamp(40px,8vw,86px)] font-black leading-none tracking-tight">HBC WOLVES</h1>
          <h2 className="mt-6 text-2xl font-bold sm:text-3xl">神崎町から、次の挑戦へ。</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#e5e5e5]">千葉県神崎町を拠点に活動するバスケットボールクラブ。2018年4月に発足し、地域の小学生・中学生を中心に活動しています。</p>
          <a href={instagram} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center rounded-lg bg-white px-6 py-3 font-bold text-black">体験・見学を公式Instagramで相談 ↗</a>
        </section>
        <section className="grid gap-5 py-12 md:grid-cols-2" aria-label="チームについて">
          <article className="rounded-xl border border-neutral-200 bg-white p-6"><p className="text-xs font-bold tracking-widest">OUR STORY / LOCAL ROOTS</p><h2 className="mt-3 text-2xl font-black">地域に根ざしたクラブ</h2><p className="mt-4 leading-8 text-neutral-700">旧・神崎HBCとしてスタートしたHBC WOLVES。バスケットボールを通じて仲間と出会い、学び、挑戦する場所です。代表は周浦智美氏。最新の練習日・対象学年・会費・見学条件はクラブへ直接ご確認ください。</p></article>
          <article className="rounded-xl border border-neutral-200 bg-white p-6"><p className="text-xs font-bold tracking-widest text-[#2454D8]">RBA × HBC WOLVES</p><h2 className="mt-3 text-2xl font-black">地域から広がる育成機会</h2><p className="mt-4 leading-8 text-neutral-700">Riot Basketball Academyと共同で、育成リーグ、3×3、キャンプなどを企画しています。所属チームを越えて、選手が見て、考え、挑戦する機会をつくります。</p><Link href="/ja" className="mt-4 inline-flex min-h-11 items-center font-bold text-[#2454D8] underline">RBA公式サイトを見る →</Link></article>
        </section>
        <section className="border-t border-neutral-300 py-10" aria-labelledby="hbc-classes"><p className="text-xs font-bold tracking-widest">CLASSES / PRACTICE</p><h2 id="hbc-classes" className="mt-2 text-3xl font-black">練習・体験のご案内</h2><p className="mt-3 text-sm leading-7 text-neutral-700">既存のクラブ案内に掲載されている練習枠と月謝の目安です。最新の実施日、会場、費用は体験前にクラブへご確認ください。</p><div className="mt-6 grid gap-4 md:grid-cols-2">{[{age:"U12 / 小学生",desc:"小学3年生以上の男女。小学1・2年生は事前相談。",days:"土曜・日曜 8:30〜10:30",venue:"神崎小学校体育館",fee:"月額4,000円"},{age:"U15 / 中学生",desc:"中学生の男女。技術と判断力を育てるクラス。",days:"水曜・土曜 19:00〜21:00／日曜 14:00〜16:30",venue:"神崎中学校体育館",fee:"月額6,000円"}].map(item=><article key={item.age} className="rounded-xl border border-neutral-200 bg-white p-6"><h3 className="text-xl font-black">{item.age}</h3><p className="mt-3 text-sm leading-7">{item.desc}</p><p className="mt-3 font-bold">{item.days}</p><p className="text-sm leading-7">{item.venue}</p><p className="mt-4 text-xl font-black">{item.fee}</p></article>)}</div><p className="mt-4 text-sm leading-7 text-neutral-700">既存案内では入会金なし、月謝は現金払い。体験の希望日・学年をInstagram DMでお伝えください。室内シューズ、運動できる服装、飲み物、タオルなどをご準備ください。</p><a href={instagram} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center font-bold text-[#2454D8] underline">練習・体験について問い合わせる ↗</a></section>
        <section className="border-t border-neutral-300 py-10" aria-labelledby="hbc-values"><p className="text-xs font-bold tracking-widest">DEVELOPMENT / FIVE ELEMENTS</p><h2 id="hbc-values" className="mt-2 text-3xl font-black">技術だけでなく、自分で考える力も。</h2><p className="mt-4 max-w-3xl leading-8 text-neutral-700">1on1・2on2・3on3を通して、相手や仲間の動きを見て判断する力を育てることを大切にしています。心・技・体・睡眠・栄養の5つの視点から、練習以外の生活も含めた成長を支えます。</p><div className="mt-5 flex flex-wrap gap-2">{["心","技","体","睡眠","栄養"].map(value=><span key={value} className="rounded-lg border border-neutral-300 bg-white px-5 py-3 font-bold">{value}</span>)}</div></section>
        <section className="border-t border-neutral-300 py-10" aria-labelledby="hbc-events"><p className="text-xs font-bold tracking-widest">UPCOMING / RBA COLLABORATION</p><h2 id="hbc-events" className="mt-2 text-3xl font-black">共同企画・開催案内</h2><div className="mt-6 grid gap-4 md:grid-cols-3">{events.map(event=><article key={event.href} className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-5"><p className="text-sm font-bold text-[#2454D8]">{event.date}</p><h3 className="text-lg font-black">{event.title}</h3><p className="grow text-sm leading-7 text-neutral-700">{event.desc}</p><Link href={event.href} className="inline-flex min-h-12 items-center font-bold underline underline-offset-4">公式開催情報を見る →</Link></article>)}</div><p className="mt-4 text-xs leading-6 text-neutral-600">開催・受付・決済の最新状況は各公式開催ページを優先します。ここでは決済や個人情報を受け付けません。</p></section>
        <section className="rounded-xl bg-white p-6 sm:p-8"><h2 className="text-2xl font-black">よくあるご質問・お問い合わせ</h2><div className="mt-5 space-y-3">{[["体験や見学はできますか？","公式InstagramのDMから、希望日・学年などをご相談ください。"],["練習日・会費はどこで確認できますか？","変更があるため、クラブの公式Instagramで最新情報を確認してください。"],["RBAの直営クラブですか？","HBC WOLVESは独立運営のクラブです。RBAとは共同育成企画で協力しています。"]].map(([q,a])=><details key={q} className="rounded-lg border border-neutral-200 p-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-sm leading-7 text-neutral-700">{a}</p></details>)}</div><a href={instagram} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-[#171717] px-5 py-3 font-bold text-white" style={{color:"#fff"}}>HBC WOLVES公式Instagram ↗</a></section>
        <p className="mt-6 text-xs leading-6 text-neutral-600">本ページはRBAによる地域協力チームの紹介です。HBC WOLVESの入会・会費・日常の運営はクラブが管理します。</p>
      </div>
    </main>
  </SiteFrame>;
}
