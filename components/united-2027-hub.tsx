import { unitedEvents } from "@/lib/united-2027";
import { entryPath, entryRoute } from "@/lib/united-entry";
import type { Locale } from "./site-frame";
const links={en:"2027 schedule, player registration and deposits (Japanese)",ja:"2027年 大会・選手登録・前金案内","zh-tw":"2027 賽事、球員登記與預付款（日本語）",ko:"2027 대회·선수 등록·선입금 안내 (일본어)"};
const yen=(n:number)=>n.toLocaleString("ja-JP")+"円";
export function United2027Hub({locale}:{locale:Locale}){
 if(locale!=="ja")return <section className="section-pad"><h2>RBA UNITED 2027</h2><a className="button button-dark" href="/ja/united#united-2027" hrefLang="ja">{links[locale]} →</a></section>;
 const events=unitedEvents;
 return <section id="united-2027" aria-labelledby="united-2027-title" className="bg-[#F6F5F1] px-5 py-10 text-[#111211] sm:px-8 sm:py-16">
  <div className="mx-auto max-w-6xl">
   <p className="text-sm font-bold text-[#2454D8]">RBA UNITED / 2027</p>
   <h2 id="united-2027-title" className="mt-2 text-3xl font-black sm:text-5xl">今のチームのまま、次の挑戦へ。</h2>
   <p className="mt-4 max-w-3xl leading-8">大会ごとに個人で参加できる育成・国際交流チーム。全員の学びと出場機会を大切にし、保護者と一緒に次の大会を選びます。</p>
   <nav aria-label="UNITED 2027の案内" className="mt-6 flex flex-wrap gap-3"><a href="/ja/united/apply" className="rounded bg-[#2454D8] px-4 py-3 font-bold text-white">参加したい大会を選ぶ</a><a href="#united-tournaments" className="rounded border border-[#2454D8] px-4 py-3 font-bold">大会・日程</a><a href="#united-players" className="rounded border border-[#2454D8] px-4 py-3 font-bold">選手紹介・登録</a><a href="#united-fees" className="rounded border border-[#2454D8] px-4 py-3 font-bold">見積・前金・残金</a></nav>
   <p className="mt-5 border-l-4 border-[#2454D8] bg-white p-4 text-sm leading-7"><strong>2026年12月15日現在の計画。</strong> 時刻・組合せは仮案であり、開催・選出・参加枠の確約ではありません。現地時刻で表示。最新の正式案内を優先します。無料希望登録には支払いは不要です。</p>
   <section id="united-tournaments" className="mt-10 scroll-mt-24">
    <h3 className="text-2xl font-black">2027年 大会・交流スケジュール</h3>
    <div className="mt-4 grid gap-4 md:grid-cols-2">
     {events.map(e=>{const route=entryRoute(e);return <article id={"united-"+e.id} key={e.id} className="flex flex-col rounded-xl border border-black/15 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xl font-black text-[#2454D8]">{e.date}</span><span className="rounded bg-[#F6F5F1] px-3 py-1 text-xs font-bold">{e.stage} · {e.kind}</span></div>
      <h4 className="mt-3 text-xl font-black">{e.title}</h4><p className="mt-2 text-sm">{e.place}｜{e.category}</p>
      <details className="mt-4 rounded border border-black/15 p-3"><summary className="cursor-pointer font-bold">試合・活動の仮日程</summary><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-7">{e.plan.map(s=><li key={s}>{s}</li>)}</ul></details>
      {e.estimate&&<dl className="mt-4 grid grid-cols-3 gap-2 rounded bg-[#F6F5F1] p-3"><div className="col-span-3 text-xs font-bold">{e.estimate.label}</div>{[["総額",e.estimate.total],["前金",e.estimate.advance],["残金",e.estimate.balance]].map(([label,n])=><div key={label}><dt className="text-xs">{label}</dt><dd className="font-bold tabular-nums">{yen(Number(n))}</dd></div>)}</dl>}
      <p className="mt-4 flex-1 text-sm leading-7">{e.fee}</p>
      {route.kind!=="closed"?<a href={route.kind==="full"||route.kind==="interest"?route.href!:entryPath(e.id)} className="mt-4 flex min-h-[48px] items-center justify-center rounded bg-[#2454D8] px-4 py-3 text-center font-bold text-white">{route.kind==="interest"?"無料で参加希望を登録する":route.label} →</a>:<p className="mt-4 font-bold">受付・決済なし</p>}
     </article>})}
    </div>
   </section>
   <section id="united-players" className="mt-10 scroll-mt-24 rounded-xl bg-white p-5 sm:p-8">
     <h3 className="text-2xl font-black">選手紹介・選手登録</h3><p className="mt-3 leading-7">正式に選出され、本人・保護者の公開同意が確認できた選手のみ紹介します。現段階では公開可能な選手名簿を確認していません。参加意向を出した選手を、確定ロスターとして扱いません。</p>
     <div className="mt-5 grid gap-4 sm:grid-cols-2"><article className="rounded border border-black/15 p-4"><h4 className="font-bold">選手・保護者の登録</h4><p className="mt-2 text-sm leading-7">まず上の希望大会を選び、公式の申込・決済へ。既に登録済みの方は再登録不要。正式選考時に必要情報を非公開で確認します。</p><a href="https://form.jotform.com/263263903074052" className="mt-3 inline-block font-bold text-[#2454D8] underline">全国・国際交流メンバーの無料登録 ↗</a><br/><a href="#united-tournaments" className="mt-3 inline-block font-bold text-[#2454D8] underline">希望大会を選ぶ</a></article><article className="rounded border border-black/15 p-4"><h4 className="font-bold">MY HOME COURT</h4><p className="mt-2 text-sm leading-7">RBA IDで自分の育成記録を管理できます。IDと大会の正式申込は別です。登録・ログインだけで参加枠は確保されません。</p><a href="/ja/my-homecourt" className="mt-3 inline-block font-bold text-[#2454D8] underline">既存のRBA ID登録・ログイン</a></article></div>
   </section>
   <section id="united-fees" className="mt-10 scroll-mt-24 rounded-xl bg-[#111211] p-5 text-white sm:p-8">
    <h3 className="text-2xl font-black">正式参加までの流れ</h3><ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{[
      ["大会を選ぶ","日程・年齢・参加条件を確認する"],["参加希望・正式申込","無料希望登録、または受付中の公式申込へ"],["参加条件の確認","選考が必要な場合は総額・内訳・取消条件・期限を書面案内"],["同意・前金","条件承認後に本人専用の支払案内。既払は再決済不要"],["残金・完済照合","残金・入金を確認し、正式参加条件を満たす"],["参加確定・選手紹介","参加確定通知、集合案内。公開同意者のみ紹介"]].map(([title,body],i)=><li key={title} className="rounded border border-white/30 p-4"><span className="text-sm font-bold">{i+1}. {title}</span><p className="mt-2 text-sm leading-7">{body}</p></li>)}</ol>
    <p className="mt-5 text-sm leading-7">前金は参加費総額へ充当します。前金のみで出場確定にはなりません。料金・返金条件は各大会ごとに異なります。志津川など既存の全額事前決済は変更しません。海外渡航費・宿泊などの契約は別途確認し、確定前に返金不可の予約をしないでください。</p>
    <a href="/ja/policies" className="mt-4 inline-block font-bold text-white underline">安全・参加・取消方針</a>
   </section>
  </div>
 </section>;
}
