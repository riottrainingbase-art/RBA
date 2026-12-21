import { ClinicRegistrationFaq } from "@/components/clinic-registration-faq";
import type { Metadata } from "next";
import {aichiRegistrationReady} from "@/lib/aichi-clinic-server";
import { AichiApplicationForm } from "@/components/aichi-application-form";
import { AichiClinicFees } from "@/components/aichi-clinic-fees";
import { SiteFrame } from "@/components/site-frame";
import { aichiClinic as event, aichiEarlyCheckouts, isAichiEarlyCheckoutOpen } from "@/lib/aichi-clinic-2027";
import {aichiPlans,aichiTermsVersion,getAichiPayment} from "@/lib/aichi-clinic-payments";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"愛知クリニック｜参加申込・事前決済",robots:{index:false,follow:true}};
export default async function Page({searchParams}:{searchParams:Promise<{status?:string}>}){
 const query=await searchParams;
 const plans=aichiPlans.map(plan=>getAichiPayment(plan)).filter(p=>p!==null);
 const payable=plans.length===aichiPlans.length&&plans.every(p=>p.payable)&&await aichiRegistrationReady();
 return <SiteFrame locale="ja"><main className="mx-auto max-w-3xl px-5 py-12"><a href={event.path}>← 開催詳細</a><h1 className="mt-5 text-3xl font-black">参加申込・Stripe事前決済</h1><p className="mt-3 font-bold">{event.dateLabel} {event.time}</p><p className="mt-2">{event.place}。{event.audience}／定員{event.capacity}名。早割あり・事前決済制。会員登録不要。</p><AichiClinicFees/>
 {query.status==="cancelled"&&<p className="mt-4 bg-neutral-100 p-3">決済画面を閉じました。支払済みの方は再決済せず、RBAへお問い合わせください。</p>}
 {isAichiEarlyCheckoutOpen() ? (
   <section className="mt-6" aria-label="早割の参加区分を選ぶ">
     <p>選手1名分の参加区分を選んでください。保護者・選手の情報は次のStripe画面で入力します。</p>
     <p className="my-3"><a className="underline" href="/ja/cancellation">キャンセル・返金条件</a>　<a className="underline" href="/ja/policies">参加規約</a></p>
     <div className="grid gap-3">
       {aichiEarlyCheckouts.map(({ label, fee, url }) => (
         <a key={url} href={url} className="rounded-lg bg-[#10233f] px-5 py-4 font-bold text-white">
           {label}を申し込む（{fee.toLocaleString("ja-JP")}円）
         </a>
       ))}
     </div>
   </section>
 ) : payable?<AichiApplicationForm plans={plans} termsVersion={aichiTermsVersion}/>:<p className="mt-6 border-l-4 border-orange-600 bg-neutral-100 p-5">受付準備中です。決済設定・取消条件の最終確認後に受付を開始します。現在は申込送信・参加枠の予約はできません。</p>}
 <section className="mt-8 border-t border-neutral-300 pt-6" aria-labelledby="aichi-registration-faq">
   <h2 id="aichi-registration-faq" className="text-2xl font-black">申込・代理決済に関するよくあるご質問</h2>
   <div className="mt-4 grid gap-3"><ClinicRegistrationFaq /></div>
 </section>
 <p className="mt-8"><a className="underline" href="/ja/contact">お問い合わせ</a></p></main></SiteFrame>;
}
