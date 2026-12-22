import type { Metadata } from "next";
import Image from "next/image";
const form = "https://form.jotform.com/263548526378066";
const path = "/ja/events/yokota-u15-exchange-2027";
export const metadata: Metadata = {
  title: "RBA UNITED U15 男女 国際交流・2月6日｜参加希望受付",
  description: "2027年2月6日（土）に横田 Youth SportsとのU15男女交流を調整中。個人参加で男女各1チームを編成予定。参加希望登録は無料、正式開催・会場・費用・年齢基準は未確定。",
  alternates: { canonical: path },
  openGraph: { title: "RBA UNITED U15 男女 国際交流｜参加希望受付", description: "2月6日（土）開催希望・無料事前登録。開催条件は調整中。", url: path, images: ["/rba-logo-original.jpg"] },
};

const schedule = [
  ["09:30", "集合・受付", "本人確認、チーム集合、説明、ウォームアップ"],
  ["10:30", "女子交流試合 1", "全員に試合経験をつくるローテーション"],
  ["11:30", "男子交流試合 1", "全員に試合経験をつくるローテーション"],
  ["12:30", "昼食・休息", "食事は各自準備予定、コンディションに応じて休息"],
  ["13:30", "女子交流試合 2", "チームワークと判断を試す機会"],
  ["14:30", "男子交流試合 2", "チームワークと判断を試す機会"],
  ["15:30", "交流・振り返り", "相互交流、学びの共有、解散予定"],
];
const faqs = [
  ["開催は決まっていますか？", "横田 Youth Sportsから男女15Uチームとの交流候補として2月6日（土）の提案があり、RBAも同日を希望する旨を伝えています。現在は双方の会場・時間・運営条件の調整中で、開催・対戦・基地内への立ち入りは確約されていません。"],
  ["所属チームを変える必要がありますか？", "ありません。RBA UNITEDは交流企画ごとに個人参加の選手が集まるチームです。今の所属で活動を続けながら参加できます。"],
  ["学年・年齢の条件は？", "U15男女を対象として候補登録を受け付けています。正確な年齢基準と参加資格は対戦相手と合意後、正式案内で明示します。"],
  ["登録したら参加費が発生しますか？", "いいえ。参加希望登録は無料です。正式な開催条件・費用・返金条件を提示し、保護者の同意を確認してから個別に支払いのご案内をします。"],
  ["保護者は見学できますか？", "見学の可否・人数・条件は会場管理者と調整中です。決まり次第、参加者へ案内します。"],
  ["試合出場は保証されますか？", "全員が 十分な試合経験を得られるようローテーションを計画します。具体的な試合数、時間・出場方法は正式な試合形式と人数の確定後に案内します。"],
  ["ユニフォーム、交通費、宿泊は？", "ウェア・ビブスの扱い、持ち物は正式案内時に確定します。交通・昼食・宿泊・個人用ウェアは予定参加費に含まれません。条件確定前に取消不可の予約はお控えください。"],
  ["中止になった場合は？", "正式支払い前は請求ありません。主催者都合で開催中止となった場合は受領済み参加費の全額返金を予定し、具体的な条件は正式募集時に明示します。"],
];
function ApplyButton({label = "参加希望を無料登録する"}:{label?:string}) {
  return <a href={form} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center bg-[#ff6709] px-6 py-4 text-base font-black text-black hover:bg-[#ff914b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{label} ↗</a>;
}
export default function YokotaU15ExchangePage(){
  return <main className="min-h-screen bg-[#f6f2e9] text-[#131313]">
    <div className="border-b border-black/20 bg-white"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
      <a href="/ja" className="flex items-center gap-3"><Image src="/rba-logo-original.jpg" alt="RBA公式ロゴ" width={46} height={56} className="h-14 w-12 object-contain"/><span className="text-xs font-black leading-5">RIOT BASKETBALL<br/>ACADEMY</span></a>
      <nav className="flex gap-4 text-sm font-bold"><a className="underline underline-offset-4" href="/ja/united">RBA UNITED</a><a className="underline underline-offset-4" href="/ja/schedule">活動予定</a></nav>
    </div></div>
    <header className="bg-[#131313] px-5 py-12 text-white sm:px-8 sm:py-20"><div className="mx-auto grid max-w-6xl gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div><p className="text-sm font-bold text-[#ff9c5f]">2027年2月6日（土）｜開催調整中</p><h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">RBA UNITED<br/>U15 男女 国際交流</h1>
      <p className="mt-5 text-lg font-bold leading-relaxed">所属の垣根を越え、異なる文化の選手と同じコートへ。</p><p className="mt-4 max-w-xl leading-8 text-neutral-200">横田 Youth Sportsとの男女15U交流試合を計画しています。RBA UNITEDとして男子・女子それぞれのチームを編成し、試合を中心に選手一人ひとりの経験を大切にします。</p>
      <div className="mt-6"><ApplyButton/></div><p className="mt-3 text-sm leading-6 text-neutral-300">登録無料。開催、参加枠、会場、時間、参加費は未確定です。</p></div>
      <div className="border border-white/20 bg-white/5 p-6 sm:p-8"><p className="text-lg font-black text-[#ff9c5f]">募集対象</p><div className="mt-4 grid grid-cols-2 gap-3">
      {["U15 男子","U15 女子"].map(team=><div key={team} className="border border-white/25 p-4"><h2 className="text-lg font-black">{team}</h2><p className="mt-2 text-2xl font-black">10〜12名</p><p className="mt-1 text-xs text-neutral-300">編成目安・調整中</p></div>)}</div>
      <dl className="mt-6 space-y-4 text-sm"><div><dt className="text-neutral-400">開催エリア</dt><dd className="mt-1 font-bold">東京都周辺（会場調整中）</dd></div><div><dt className="text-neutral-400">形式</dt><dd className="mt-1 font-bold">日帰り・5対5交流試合（予定）</dd></div><div><dt className="text-neutral-400">参加希望登録</dt><dd className="mt-1 font-bold">無料／個人参加</dd></div></dl></div>
    </div></header>
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8"><h2 className="text-3xl font-black">試合を通して、経験を増やす。</h2><p className="mt-4 max-w-3xl leading-8">普段と違う仲間、異なるプレースタイル、初めての相手。勝敗だけにとらわれず、自分で判断し、仲間とコミュニケーションを取り、今の所属チームにも学びを持ち帰る機会を目指します。</p>
    <div className="mt-7 grid gap-4 md:grid-cols-3">
    {[["男女それぞれのチーム","所属チームを変えずに個人単位で参加。男女各1チームの編成を目指します。"],["全員の試合経験","全員がプレーできるローテーションを設計。男女各2試合を目標に調整します。"],["継続する国際交流","競技だけでなく、お互いを知る時間を設け、次の交流へつなげます。"]].map(([t,d])=><article key={t} className="border border-black/15 bg-white p-5"><h3 className="text-xl font-black">{t}</h3><p className="mt-3 leading-7">{d}</p></article>)}</div></section>
    <section className="bg-white px-5 py-12 sm:px-8"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-black">当日のスケジュール案</h2><p className="mt-3 leading-7">以下はRBA側の検討案です。先方の試合時間、会場・入場条件に応じて変更します。</p><div className="mt-6 divide-y divide-black/15 border-y border-black/15">{schedule.map(([time,title,detail])=><div key={time} className="grid grid-cols-[5rem_1fr] gap-3 py-4 sm:grid-cols-[7rem_1fr]"><p className="text-lg font-black tabular-nums text-[#a54104]">{time}</p><div><p className="font-black">{title}</p><p className="mt-1 text-sm leading-6 text-neutral-700">{detail}</p></div></div>)}</div></div></section>
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8"><h2 className="text-3xl font-black">参加費・申込方法</h2><div className="mt-6 grid gap-4 md:grid-cols-2"><article className="border-2 border-black bg-white p-6"><p className="font-bold">予定参加費・男女共通</p><p className="mt-2 text-4xl font-black">8,800円<span className="text-sm">（税込・1名）</span></p><p className="mt-4 text-sm leading-7">試合運営・指導・引率運営・保険等を想定した予算上の価格です。正式料金と含まれる内容は会場・試合条件の確定後にお知らせします。移動、昼食、宿泊、個人用ウェア等は別途負担予定です。</p><p className="mt-4 font-black">今はお支払い不要です。</p></article><article className="border border-black/15 bg-white p-6"><h3 className="text-xl font-black">正式参加までの流れ</h3><ol className="mt-4 list-decimal space-y-3 pl-5 leading-7"><li>保護者が無料で参加希望を登録</li><li>年齢資格・会場・費用・試合条件をRBAから個別案内</li><li>保護者同意・参加枠確認後、支払いの案内</li><li>詳細案内を受け取り、当日参加</li></ol><div className="mt-5"><ApplyButton/></div></article></div></section>
    <section className="bg-white px-5 py-12 sm:px-8"><div className="mx-auto max-w-5xl"><h2 className="text-3xl font-black">よくある質問</h2><div className="mt-6 divide-y divide-black/15 border-y border-black/15">{faqs.map(([q,a])=><details key={q} className="py-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 leading-7 text-neutral-700">{a}</p></details>)}</div></div></section>
    <footer className="bg-[#131313] px-5 py-12 text-white sm:px-8"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-black">次のコートで、新しい経験を。</h2><p className="mt-4 leading-7 text-neutral-200">2月6日の参加希望を無料で受け付けています。正式な開催条件は決まり次第、保護者へ案内します。</p><div className="mt-5"><ApplyButton/></div><p className="mt-6 text-sm">企画：Riot Basketball Academy / RBA UNITED</p><a className="mt-2 inline-block underline" href="mailto:riot.training.base@gmail.com">お問い合わせ</a><p className="mt-4 text-xs leading-6 text-neutral-300">本企画はRBAの調整中の交流企画であり、先方団体による正式な開催告知ではありません。</p></div></footer>
  </main>;
}