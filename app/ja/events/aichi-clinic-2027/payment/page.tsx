import type { Metadata } from "next";
import { AichiClinicFees } from "@/components/aichi-clinic-fees";
import { aichiRegistrationReady } from "@/lib/aichi-clinic-server";
import { SiteFrame } from "@/components/site-frame";
import { aichiClinic as event, isAichiEarlyCheckoutOpen } from "@/lib/aichi-clinic-2027";
import { StandardCancellationTerms } from "@/components/standard-cancellation-terms";
export const metadata:Metadata={title:"愛知クリニック｜Stripe決済のご案内",robots:{index:false,follow:true}};
export const dynamic="force-dynamic";
export default async function Page(){
 const payable=isAichiEarlyCheckoutOpen()||await aichiRegistrationReady();
 return <SiteFrame locale="ja"><main className="mx-auto max-w-3xl px-5 py-12"><a href={event.path}>← 開催詳細</a><h1 className="mt-5 text-3xl font-black">お支払い</h1><p className="mt-3 font-bold">{event.dateLabel} {event.time}</p><p className="mt-6 border-l-4 border-orange-600 bg-neutral-100 p-5">{payable?"参加申込フォームから日本円でStripe事前決済をご利用ください。":"現在、受付準備中です。開始日はこのページと公式LINEでお知らせします。現在は支払い不要です。"}{isAichiEarlyCheckoutOpen()?" 早割は1月31日23:59までです。":" 早割は終了しました。期限前に成立した既存の合意・お支払いには当初条件を適用し、再決済を求めません。"}</p><AichiClinicFees/><div className="mt-6"><StandardCancellationTerms/></div><p className="mt-6">参加者1名ごとに申込・支払を照合します。公式申込ページに表示された受付方法をご利用ください。お支払い済みの方は、そのままお越しください。</p><a className="mt-6 inline-block border border-neutral-500 px-5 py-3 font-bold" href={event.path+"/apply"}>申込の受付状況 →</a><p className="mt-6 text-sm"><a className="underline" href="/ja/policies">参加規約・返金方針</a>　<a className="underline" href="/ja/legal">特商法表記</a></p></main></SiteFrame>;
}
