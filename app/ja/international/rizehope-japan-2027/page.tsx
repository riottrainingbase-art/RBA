import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";

export const metadata: Metadata = { title: "RIZEHOPE JAPAN 2027｜宮城・国際U12交流｜RBA", alternates: { canonical: "https://riotbasketballacademy.com/ja/international/rizehope-japan-2027" } };

export default function RizehopeJapanPage() {
  return <SiteFrame locale="ja"><main id="main-content" className="mx-auto max-w-5xl px-5 py-12">
    <p className="text-xs font-black tracking-widest">RBA INTERNATIONAL / MIYAGI</p>
    <h1 className="mt-3 text-4xl font-black">RIZEHOPE JAPAN 2027</h1>
    <p className="mt-4 text-xl font-bold">2027年2月27日（土）〜28日（日）・宮城県柴田町（開催計画）</p>
    <p className="mt-5 leading-8">日本と海外のU12選手が交流し、試合を通じて学び合う育成企画です。参加枠、競技条件、会場利用、費用は正式案内をご確認ください。</p>
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      <section className="border border-neutral-300 p-6"><h2 className="text-xl font-bold">国内個人参加｜RBA UNITED</h2><p className="mt-3 leading-7">東北の小学6年生向けの個人参加計画。正式な募集条件・料金・支払状況はUNITEDの公式案内をご確認ください。</p><a className="mt-5 inline-block bg-neutral-900 px-5 py-3 font-bold text-white" href="/ja/events/shizugawa-united-2027">国内個人参加の公式案内 →</a></section>
      <section className="border border-neutral-300 p-6"><h2 className="text-xl font-bold">海外チーム参加｜国際交流</h2><p className="mt-3 leading-7">海外クラブの参加意向を無料で受け付けています。大会参加費、宿泊、移動、チーム受入は別途確認・見積となり、登録だけで予約・契約は成立しません。</p><a className="mt-5 inline-block bg-neutral-900 px-5 py-3 font-bold text-white" href="/international/rizehope-japan-2027" hrefLang="en">海外チーム向け公式案内（英語） →</a></section>
    </div>
    <p className="mt-8"><a className="underline" href="/ja/united">RBA UNITED</a>　<a className="underline" href="/ja/contact">お問い合わせ</a></p>
  </main></SiteFrame>;
}
