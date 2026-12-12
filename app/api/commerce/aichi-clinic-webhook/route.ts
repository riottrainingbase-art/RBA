import {NextResponse} from "next/server";
import type Stripe from "stripe";
import {recordAichiDirectPayment} from "@/lib/aichi-direct-link-reconciliation";
import {aichiEvent,aichiTermsVersion} from "@/lib/aichi-clinic-payments";
import {aichiAccount,aichiAdmin,aichiStripe} from "@/lib/aichi-clinic-server";

export const dynamic="force-dynamic";
export async function POST(request:Request){
 const stripe=aichiStripe(),admin=aichiAdmin(),secret=process.env.AICHI_CLINIC_WEBHOOK_SECRET,signature=request.headers.get("stripe-signature");
 if(!stripe||!admin||!secret)return NextResponse.json({error:"not_configured"},{status:503});
 if(!signature)return NextResponse.json({error:"signature_required"},{status:400});
 let event:Stripe.Event;try{event=stripe.webhooks.constructEvent(await request.text(),signature,secret);}catch{return NextResponse.json({error:"invalid_signature"},{status:400});}
 if(!["checkout.session.completed","checkout.session.async_payment_succeeded","checkout.session.async_payment_failed","checkout.session.expired"].includes(event.type))return NextResponse.json({received:true});
 const session=event.data.object as Stripe.Checkout.Session;
 const direct=await recordAichiDirectPayment(event,session,stripe,admin);
 if(direct)return NextResponse.json({result:direct.code},{status:direct.status});
 if(session.metadata?.event!==aichiEvent)return NextResponse.json({received:true});
 if((event.account&&event.account!==aichiAccount)||!event.livemode||!session.livemode||session.mode!=="payment"||session.currency!=="jpy"||!session.client_reference_id||session.metadata.terms_version!==aichiTermsVersion)return NextResponse.json({error:"unexpected_session"},{status:422});
 const {data:row,error}=await admin.from("aichi_clinic_applications").select("id,plan,amount,status,terms_version,stripe_payment_intent_id").eq("id",session.client_reference_id).eq("stripe_session_id",session.id).maybeSingle();
 if(error||!row)return NextResponse.json({error:"unmatched"},{status:503});
 if(row.amount!==session.amount_total||row.plan!==session.metadata.plan||row.terms_version!==session.metadata.terms_version)return NextResponse.json({error:"mismatch"},{status:422});
 const paid=session.status==="complete"&&session.payment_status==="paid"&&(event.type==="checkout.session.completed"||event.type==="checkout.session.async_payment_succeeded");
 const terminal=event.type==="checkout.session.expired"?"expired":event.type==="checkout.session.async_payment_failed"?"failed":null;
 if(!paid&&!terminal)return NextResponse.json({received:true});
 const intentId=typeof session.payment_intent==="string"?session.payment_intent:session.payment_intent?.id;
 if(row.status==="paid")return paid&&row.stripe_payment_intent_id!==intentId?NextResponse.json({error:"intent_conflict"},{status:422}):NextResponse.json({received:true});
 if(paid){
  if(!intentId)return NextResponse.json({error:"missing_intent"},{status:422});
  try{
   const intent=await stripe.paymentIntents.retrieve(intentId,{expand:["latest_charge"]});
   const charge=intent.latest_charge;
   if(!intent.livemode||intent.status!=="succeeded"||intent.currency!=="jpy"||intent.amount_received!==row.amount||!charge||typeof charge==="string"||!charge.paid||charge.refunded||charge.amount_refunded!==0||charge.disputed)return NextResponse.json({error:"payment_review"},{status:422});
  }catch{return NextResponse.json({error:"payment_lookup_failed"},{status:503});}
 }
 if(paid&&row.status!=="open")return NextResponse.json({error:"state_conflict"},{status:503});
 if(!paid&&row.status!=="open")return NextResponse.json({received:true});
 const update=paid?{status:"paid",paid_at:new Date().toISOString(),stripe_payment_intent_id:intentId}:{status:terminal};
 const {data:updated,error:saveError}=await admin.from("aichi_clinic_applications").update(update).eq("id",row.id).eq("status","open").select("id").maybeSingle();
 return saveError||!updated?NextResponse.json({error:"save_failed"},{status:503}):NextResponse.json({received:true});
}
