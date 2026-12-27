import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";
import { GrowthClickTracking } from "@/components/growth-click-tracking";

const canonical = "https://riotbasketballacademy.com/ja/clinic-guide";
const hostEnquiry = "https://form.jotform.com/262648437888073";

export const metadata: Metadata = {
  title: "バスケットボール育成クリニック｜選手・保護者・指導者向けガイド",
  description: "RBAのバスケットボールクリニックで大切にする技術・認知・判断・身体づくり。練習を試合につなげる育成の考え方と、チーム・地域主催者向けの開催相談をご紹介します。",
  alternates: { canonical },
  openGraph: {
    title: "練習を、試合で使える力に。｜RBA育成クリニック",
    description: "技術、認知、判断、身体づくりをつなげる。選手の長期的な成長を支えるRBAの育成。",
    url: canonical, type: "website", locale: "ja_JP", siteName: "Riot Basketball Academy",
    images: [{ url: "/rba-court-hero.png" }],
  },
  twitter: { card: "summary_large_image", title: "練習を、試合で使える力に。｜RBA", images: ["/rba-court-hero.png"] },
};

const themes = [
  { title: "技術を状況の中で使う", body: "ドリブル、パス、シュートを、相手や味方の位置に応じて選択する。反復だけではなく、使う場面と意図を考えます。", question: "いつ、なぜ、そのプレーを選んだのか。" },
  { title: "見て、考え、判断する", body: "ボールだけでなく、味方・相手・スペースに目を向ける。少人数のゲームなどを通して、選び直す経験を大切にします。", question: "自分に見えていた選択肢は何か。" },
  { title: "身体の土台をつくる", body: "発育や経験に応じて、姿勢、着地、減速、方向転換といった動きの質を学びます。負荷を一律に求めず、段階的な練習を重視します。", question: "自分の動きをどのように調整できるか。" },
];
const preparation = [
  ["参加する前", "対象年代・当日のテーマ・会場・持ち物・参加費・取消条件を正式案内で確認。保護者と選手で学びたいことを一つ話し合います。"],
  ["クリニック当日", "うまくできたかだけではなく、どんな状況で何を選んだかを振り返ります。痛みや体調不良は無理せずスタッフに伝えます。"],
  ["次のチーム練習", "学んだことを一つ選んで練習に取り入れ、試合でどのように使えたかを考えます。"],
];
const faq = [
  { question: "すべてのクリニックで同じ内容を実施しますか？", answer: "いいえ。年代・経験・企画テーマ・会場や当日の条件に合わせて内容を調整します。個別企画の正式案内をご確認ください。" },
  { question: "所属チームを移籍する必要はありますか？", answer: "クリニックは育成機会です。所属チームを変更することを前提としません。個別の参加資格がある場合は正式案内で確認してください。" },
  { question: "地域で開催を相談できますか？", answer: "チームの成人担当者や地域の主催者から相談できます。希望時期、地域、年代、人数、会場の候補を分かる範囲でお知らせください。相談は予約や参加の確約ではありません。" },
  { question: "参加費や申込について教えてください。", answer: "参加費・申込方法は企画ごとの正式案内でお知らせします。通常の有料クリニックは事前決済です。正式案内のない企画への参加希望登録や支払いをこのページでは受け付けていません。すでにお支払い済みの場合は再決済不要です。" },
];

export default function ClinicGuidePage() {
  return <SiteFrame locale="ja">
    <GrowthClickTracking />
    <div className="bg-[#f6f5f2] text-[#151719]">
      <section className="relative overflow-hidden bg-[#111214] text-white">
        <Image src="/rba-court-hero.png" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111214] via-[#111214]/70 to-transparent"/>
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-9 sm:py-24">
          <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={58} height={70} className="mb-6 h-[70px] w-[58px] bg-white object-contain"/>
          <p className="text-xs font-bold tracking-[.16em] text-[#f3a567]">RBA CLINIC · DEVELOPMENT</p>
          <h1 className="mt-3 max-w-3xl text-[clamp(36px,6vw,72px)] font-black leading-[1.15] tracking-[-.055em]">練習を、<br/>試合で使える力に。</h1>
          <p className="mt-6 max-w-xl text-base font-medium leading-8 text-white/90">上手になることだけでなく、自分で状況を見て考え、プレーを選ぶこと。RBAは選手の年代や経験に応じた学びを、次の練習と試合につなげます。</p>
          <a href="#learning" className="mt-8 inline-flex min-h-14 items-center gap-5 border border-white/70 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4">クリニックで大切にすること <ArrowRight size={18} aria-hidden="true"/></a>
        </div>
      </section>
      <section id="learning" className="mx-auto max-w-6xl px-5 py-14 sm:px-9 sm:py-20" aria-labelledby="learning-title">
        <h2 id="learning-title" className="text-3xl font-black tracking-tight sm:text-4xl">育成の3つの視点</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {themes.map(theme => <article key={theme.title} className="flex flex-col border border-[#dedbd5] bg-white p-6">
            <h3 className="text-xl font-black">{theme.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-neutral-700">{theme.body}</p>
            <p className="mt-5 border-t border-neutral-200 pt-4 text-sm font-bold text-[#94501d]">{theme.question}</p>
          </article>)}
        </div>
        <p className="mt-5 text-sm leading-6 text-neutral-600">内容は企画・年代・会場に応じて異なります。特定の成果や競技力向上を保証するものではありません。</p>
      </section>
      <section className="bg-white" aria-labelledby="parents-title">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-9 sm:py-20">
          <h2 id="parents-title" className="text-3xl font-black tracking-tight sm:text-4xl">選手・保護者の方へ</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-700">一度のクリニックを、次の成長につなげるために。参加する前から、終わった後までの考え方です。</p>
          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {preparation.map(([title, body]) => <article key={title} className="border-t-2 border-[#151719] bg-[#f6f5f2] p-5">
              <h3 className="flex items-center gap-2 text-lg font-black"><CheckCircle2 size={19} aria-hidden="true" />{title}</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-700">{body}</p>
            </article>)}
          </div>
          <p className="mt-6 text-sm leading-7 text-neutral-700">このガイドは募集ページではありません。開催日・対象・料金・会場・申込の可否は各企画の正式案内でご確認ください。</p>
        </div>
      </section>
      <section id="host" className="bg-[#151719] text-white" aria-labelledby="host-title">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-9 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 id="host-title" className="text-3xl font-black tracking-tight sm:text-4xl">地域の指導者・主催者の皆さまへ</h2>
            <p className="mt-4 text-sm leading-8 text-white/85">チーム訪問、地域合同クリニック、継続指導の開催をご相談いただけます。対象年代、チームの課題、会場、日程、ご予算に合わせて設計します。まずは成人の主催担当者からご相談ください。</p>
            <a href={hostEnquiry} target="_blank" rel="noopener noreferrer" data-growth-id="clinic-guide-host-enquiry" className="mt-7 inline-flex min-h-14 items-center gap-4 bg-[#ff791f] px-5 py-4 font-black text-[#151719] hover:bg-[#ff974d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">主催者向け開催相談（無料） <ArrowUpRight size={20} aria-hidden="true" /></a>
            <p className="mt-3 text-xs leading-6 text-white/75">相談・初回見積は無料。参加者の募集、会場予約、料金の支払いを確約するものではありません。子どもの氏名・写真・医療情報の入力は不要です。</p>
          </div>
          <div className="border border-white/25 p-6">
            <h3 className="text-lg font-black">開催相談の準備</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-white/85">
              <li>・開催希望地域、希望時期（未定可）</li>
              <li>・対象年代と想定人数、チームの課題</li>
              <li>・会場候補、主催者・当日の責任者</li>
              <li>・日程・大会競合、施設の利用用途と料金</li>
              <li>・費用、保険・安全管理、変更・取消条件の事前確認</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-9 sm:py-20" aria-labelledby="faq-title">
        <h2 id="faq-title" className="text-3xl font-black tracking-tight">よくある質問</h2>
        <div className="mt-6 divide-y divide-neutral-300 border-y border-neutral-300">
          {faq.map(item => <details key={item.question} className="group py-4"><summary className="cursor-pointer font-bold leading-7">{item.question}</summary><p className="mt-3 text-sm leading-7 text-neutral-700">{item.answer}</p></details>)}
        </div>
      </section>
    </div>
  </SiteFrame>;
}
