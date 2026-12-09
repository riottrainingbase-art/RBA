import Link from "next/link";
import { SiteFrame } from "./site-frame";
import type { Metadata } from "next";

const profiles = {
  "hbc-wolves": {
    region: "CHIBA / KOZAKI",
    name: "HBC WOLVES",
    title: "千葉・神崎の地域育成連携",
    description: "RBA千葉の育成リーグとBACKBONE千葉で地域の育成機会をつくる協力チーム。開催・参加条件は各公式案内で確認できます。",
    programmes: [
      { label: "RBA千葉 育成リーグ｜2027年1月24日", href: "/ja/events/chiba-development-league-2027-01-24" },
      { label: "BACKBONE CHIBA｜2027年2月21日", href: "/backbone/chiba" },
      { label: "千葉・神崎育成キャンプ｜2027年3月27・28日", href: "/ja/events/chiba-development-camp-2027" },
    ],
    official: { label: "RBAから活動について問い合わせる", href: "/ja/contact" },
  },
  biildact: {
    region: "IWATE / MIYAKO",
    name: "BiiLDact Basketball Academy",
    title: "岩手・宮古の地域育成連携",
    description: "身体の使い方とバスケットボールのスキルをつなぐ宮古のアカデミー。RBAとの2026年10月31日付の共同クリニック案内があります。",
    programmes: [{ label: "宮古1DAY CLINIC｜2026年10月31日の開催案内（受付終了）", href: "/events/miyako-20261031" }],
    official: { label: "アカデミーのクラス・体験案内を確認する", href: "https://biildact.hp.peraichi.com/basketball.academy/" },
  },
} as const;

type Club = keyof typeof profiles;

export function regionalClubMetadata(club: Club): Metadata {
  const p = profiles[club];
  return { title: p.name + "｜地域育成連携｜RBA", description: p.description,
    alternates: { canonical: "https://riotbasketballacademy.com/ja/network/" + club },
    robots: { index: true, follow: true } };
}

export function RegionalClubNetwork() {
  return <section id="regional-club-network" className="section-pad" aria-labelledby="regional-club-network-heading">
    <p className="section-index">RBA / LOCAL DEVELOPMENT NETWORK</p>
    <h2 id="regional-club-network-heading">地域で育成を支える協力チーム</h2>
    <p>地域の指導者と連携する取り組みをご紹介します。加盟校・直営校としての案内ではありません。</p>
    <div className="grid gap-4 sm:grid-cols-2">
      {(Object.keys(profiles) as Club[]).map(key => {
        const p = profiles[key];
        return <article key={key} className="rounded-lg border border-neutral-300 bg-white p-5 text-neutral-900">
          <p className="text-xs font-bold tracking-wider">{p.region}</p>
          <h3 className="mt-2 text-xl font-bold">{p.name}</h3><p className="mt-3 leading-relaxed">{p.description}</p>
          <Link className="mt-4 inline-flex min-h-11 items-center font-bold underline underline-offset-4" href={"/ja/network/" + key}>活動と公式案内を見る →</Link>
        </article>;
      })}
    </div>
  </section>;
}

export function RegionalClubProfile({ club }: { club: Club }) {
  const p = profiles[club];
  return <SiteFrame locale="ja"><main>
    <section className="inner-hero section-pad">
      <Link className="back-link" href="/ja/partners#regional-club-network">← 地域協力チーム</Link>
      <p className="section-index">{p.region} / RBA LOCAL NETWORK</p>
      <h1>{p.name}</h1><h2>{p.title}</h2><p>{p.description}</p>
      <p>各団体は独立して活動しています。現在の入会・体験・料金・受入状況は各団体または正式な開催案内でご確認ください。</p>
    </section>
    <section className="section-pad"><h2>関連する公式開催案内</h2>
      <ul className="grid gap-3">{p.programmes.map(e => <li key={e.href}><Link className="inline-flex min-h-11 items-center underline underline-offset-4" href={e.href}>{e.label} →</Link></li>)}</ul>
      <p>この紹介ページで申込・予約・決済は受け付けません。参加資格、日程、料金等は各開催ページを優先します。</p>
    </section>
    <section className="section-pad"><h2>活動・体験について</h2>
      <a className="button button-dark" href={p.official.href}>{p.official.label} →</a>
      <p>公式ロゴ・選手写真は掲載していません。問い合わせ時に未成年者の個人情報を一般公開しないでください。</p>
    </section>
  </main></SiteFrame>;
}
