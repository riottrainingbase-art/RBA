import type {Metadata} from "next";
import Link from "next/link";
import {sagaAdmin} from "@/lib/saga-winter-server";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Saga Winter Clinic | Payment status",robots:{index:false,follow:false},referrer:"no-referrer"};
export default async function Page({searchParams}:{searchParams:Promise<{session_id?:string;status?:string}>}){
 const p=await searchParams,session=typeof p.session_id==="string"?p.session_id:"",cancelled=p.status==="cancelled";let verified=false,review=false;
 if(!cancelled&&/^cs_live_[A-Za-z0-9_]{10,180}$/.test(session)){try{const admin=sagaAdmin();if(admin){const {data,error}=await admin.from("saga_winter_applications").select("status,payment_review_required,refunded_amount").eq("stripe_session_id",session).maybeSingle();review=!error&&!!data&&(data.payment_review_required===true||Number(data.refunded_amount)>0);verified=!error&&data?.status==="paid"&&!review;}}catch{/* No browser-return assumption. */}}
 return <main lang="en" className="mx-auto max-w-2xl px-5 py-14"><h1 className="text-3xl font-black">Registration &amp; payment status</h1><section className="mt-6 rounded-lg border border-slate-300 p-6"><h2 className="text-xl font-bold">{review?"Payment needs individual review":verified?"Payment verified":cancelled?"Checkout closed":"Checking payment status"}</h2><p className="mt-3 leading-7">{verified?"Thank you. RBA will email the participation confirmation after checking the entry conditions.":"This page alone cannot establish whether payment was completed. If already paid or unsure, do not pay again."}</p><p className="mt-4">Keep your Stripe receipt. Contact RBA for assistance.</p><a className="mt-5 inline-block font-bold underline" href="mailto:riot.training.base@gmail.com?subject=Saga%20Winter%20Clinic%20payment%20enquiry">Contact RBA</a></section><Link className="mt-6 inline-block underline" href="/saga">Return to event information</Link></main>;
}
