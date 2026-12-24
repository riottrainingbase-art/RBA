import type {Metadata} from "next";
import {sagaAdmin} from "@/lib/saga-winter-server";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"佐賀WINTER CLINIC｜お支払い状況",robots:{index:false,follow:false},referrer:"no-referrer"};
export default async function Page({searchParams}:{searchParams:Promise<{session_id?:string;status?:string}>}){
 const params=await searchParams;
 const session=typeof params.session_id==="string"?params.session_id:"";
 const cancelled=params.status==="cancelled";
 let verified=false;
 let review=false;
 if(!cancelled&&/^cs_live_[A-Za-z0-9_]{10,180}$/.test(session)){
  const admin=sagaAdmin();
  try{if(admin){const {data,error}=await admin.from("saga_winter_applications").select("status,payment_review_required,refunded_amount").eq("stripe_session_id",session).maybeSingle();review=!error&&!!data&&(data.payment_review_required===true||Number(data.refunded_amount)>0);verified=!error&&data?.status==="paid"&&!review;}}catch{}
 }
 return <main className="mx-auto max-w-2xl px-5 py-14" lang="ja"><h1 className="text-3xl font-black">お申し込み・お支払い状況</h1>
 <section className="mt-6 rounded-lg border border-slate-300 p-6"><h2 className="text-xl font-bold">{review?"お支払いの個別確認が必要です":verified?"お支払いの照合を確認しました":cancelled?"決済画面を閉じました":"お支払い状況を確認中です"}</h2><p className="mt-3 leading-7">{verified?"ありがとうございます。参加条件と受付状況の確認後、登録メールアドレスへ正式参加のご案内をお送りします。":"この画面だけで支払済み・未払いは判定できません。既にお支払いの場合や状況が不明な場合は、再決済しないでください。"}</p><p className="mt-4">Stripeから届く決済完了メールを保管してください。</p><a className="mt-5 inline-block font-bold underline" href="mailto:riot.training.base@gmail.com?subject=佐賀WINTER%20CLINIC%20申込確認">申込・決済の問い合わせ</a></section>
 <a className="mt-6 inline-block underline" href="/ja/saga#venue">開催日程・会場の案内へ</a></main>;
}
