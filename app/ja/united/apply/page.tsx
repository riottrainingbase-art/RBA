import type {Metadata} from "next";
import {SiteFrame} from "@/components/site-frame";
import {UnitedQuickEntry} from "@/components/united-quick-entry";
import {unitedEvents} from "@/lib/united-2027";
import {entryPath,entryRoute,getEntryEvent} from "@/lib/united-entry";

export const dynamic="force-dynamic";
export const metadata:Metadata={title:"RBA UNITED｜大会申込・個別見積・お支払い",description:"大会を選び、既存の公式申込・決済または個別見積案内へ。",robots:{index:false,follow:true}};
const yen=(n:number)=>n.toLocaleString("ja-JP")+"円";
export default async function Page({searchParams}:{searchParams:Promise<{event?:string|string[]}>}){
 const {event:id}=await searchParams;
 const event=getEntryEvent(unitedEvents,id);
 const route=event?entryRoute(event):null;
 return <SiteFrame locale="ja"><main className="min-h-screen bg-[#F6F5F1] px-5 py-10 text-[#111211] sm:px-8 sm:py-16">
  <div className="mx-auto max-w-4xl">
   <a href="/ja/united#united-2027" className="text-sm font-bold text-[#2454D8] underline">← 大会・年間計画に戻る</a>
   <h1 className="mt-4 text-3xl font-black sm:text-5xl">大会参加・お申し込み</h1>
   <p className="mt-3 leading-7">初めてでも、1大会から。保護者の方が活動を選び、参加費を確認し、申込・お支払いまたは個別前金案内へ進めます。会員登録や有料加入は参加の必須条件ではありません。</p><p className="mt-2 text-sm leading-7">活動や成長の記録をご希望の方は<a href="/ja/my-homecourt" className="font-bold text-[#2454D8] underline">MY HOME COURT（無料RBA ID登録・ログイン）</a>をご利用ください。既存会員は再登録不要です。</p>
   {id&&!event&&<p role="alert" className="mt-4 rounded border border-black/20 bg-white p-4">大会を確認できませんでした。下の一覧から選び直してください。</p>}
   {!event&&<UnitedQuickEntry id="united-apply-quick-entry" heading="今、受付している活動"/>}
   {event&&route?<article className="mt-6 rounded-xl border border-black/15 bg-white p-5 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-bold text-[#2454D8]">{event.date}｜{event.place}</p><span className="rounded bg-[#F6F5F1] px-3 py-1 text-xs font-bold">{route.kind==="full"?"既存全額決済":route.kind==="interest"?"条件確認・前金案内":route.kind==="consult"?"参考見積・調整中":"新規受付なし"}</span></div>
    <h2 className="mt-3 text-2xl font-black">{event.title}</h2><p className="mt-2">{event.category}</p>
    <div className="mt-5 rounded bg-[#F6F5F1] p-4"><h3 className="font-bold">参加費・支払条件</h3><p className="mt-2 text-sm leading-7">{event.fee}</p>
    {event.estimate&&<dl className="mt-3 grid grid-cols-3 gap-2 border-t border-black/15 pt-3"><div className="col-span-3 text-xs font-bold">{event.estimate.label}</div>{([["総額",event.estimate.total],["前金",event.estimate.advance],["残金",event.estimate.balance]] as const).map(([label,n])=><div key={label}><dt className="text-xs">{label}</dt><dd className="font-black tabular-nums">{yen(n)}</dd></div>)}</dl>}</div>
    <p className="mt-3 text-sm leading-7">{route.kind==="interest"?"希望登録は無料・支払い不要。正式条件は個別案内します。":route.kind==="full"?"既存の公式受付ページで内容を確認してお支払いください。":route.explanation}</p>
    {route.href&&<a href={route.href} className="mt-4 flex min-h-[48px] items-center justify-center rounded-lg bg-[#2454D8] px-5 py-4 text-center font-bold text-white">{route.label} →</a>}
    <p className="mt-2 text-xs leading-6">登録済み・支払済みの方は再登録・再決済をしないでください。</p>
    <details className="mt-4 rounded border border-black/15 p-4"><summary className="cursor-pointer font-bold">活動・試合予定（仮）</summary><ul className="mt-2 list-disc pl-5 text-sm leading-7">{event.plan.map(x=><li key={x}>{x}</li>)}</ul></details>
    <p className="mt-5 text-sm leading-7">{route.explanation}</p>
    {event.id==="rizehope"&&<p className="mt-2 text-sm leading-7">小学5年生は現時点では情報提供・相談のみ（正式参加・決済は資格確認後）。資格不適合・満枠・編成不可・主催中止・安全体制不成立・最終規約不同意・正式承認前の辞退は前金全額返金。<a href="/ja/international/rizehope-japan-2027#individual" className="font-bold underline">公式個人参加規約・料金詳細</a></p>}
    {event.id==="kansai-guam"&&<p className="mt-2 text-sm leading-7">日本側男子U14個人12名を目安に編成します（残枠・正式参加の確約ではありません）。一般参加の参考額：1日8,800円（前金4,400円・残金4,400円）／2日15,400円（前金7,700円・残金7,700円）。3日22,000円は実施条件確定後の参考案で、現段階では請求しません。選抜とは重複しません。正式な提供条件・取消規定・開催の確認前に支払いは不要です。</p>}
    {event.id==="shizugawa"&&<p className="mt-2 text-sm leading-7">早期割引は終了しました。既に成立した条件は維持します。主催者都合の中止・受入不可・最終確定前の辞退・最終条件への不同意は既存の受付条件に基づく全額返金の対象です。</p>}
    <p className="mt-3 border-l-4 border-[#2454D8] pl-3 text-sm leading-7">既に当該大会へ登録済み・支払済み・専用案内を受領済みの方は、再登録・再決済せず、以前の案内を使用してください。前金や決済完了画面のみで正式出場は確定しません。</p>

    {event.id==="kansai-guam"&&route.kind==="interest"&&<a href="/ja/events/kobe-boys-u14-exchange-2027/united" className="mt-3 block font-bold text-[#2454D8] underline">男子U14選抜プログラムの条件を見る（専用のお支払い案内は保護者宛て）</a>}
    <p className="mt-5 text-xs leading-7"><a href="/ja/policies" className="underline">規約・取消条件</a>　<a href="/ja/legal" className="underline">特商法表記</a>　<a href="/ja/privacy" className="underline">個人情報保護方針</a>　<a href="/ja/contact" className="underline">RBA公式窓口</a></p>
   </article>:null}
   <details className="mt-8 rounded-xl border border-black/15 bg-white p-4"><summary className="cursor-pointer text-xl font-black">{event?"他の大会を選ぶ":"年間計画・調整中の大会を見る"}</summary><div className="mt-4 grid gap-3 sm:grid-cols-2">
    {unitedEvents.map(e=>{const m=entryRoute(e);return <a key={e.id} href={entryPath(e.id)} aria-current={e.id===event?.id?"page":undefined} className="rounded-lg border border-black/15 bg-white p-4 hover:border-[#2454D8]"><p className="text-xs font-bold text-[#2454D8]">{e.date} · {m.label}</p><h3 className="mt-2 font-black">{e.title}</h3><p className="mt-1 text-xs">{e.category}</p></a>})}
   </div></details>
   <section className="mt-8 rounded-xl bg-white p-5"><h2 className="font-black">個別の見積・決済案内を受け取った方</h2><p className="mt-2 text-sm leading-7">案内済みの専用URL・申込番号をご利用ください。この一覧から新規申込を作り直す必要はありません。案内が見つからない場合は、選手名・大会名を添えて公式窓口へご相談ください。</p><a href="/ja/contact" className="mt-3 inline-block font-bold text-[#2454D8] underline">公式窓口</a></section>
  </div>
 </main></SiteFrame>;
}
