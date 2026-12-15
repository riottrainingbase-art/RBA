import {NextResponse} from "next/server";
import type Stripe from "stripe";
import {aichiEvent,aichiTermsVersion} from "@/lib/aichi-clinic-payments";
import {aichiAccount,aichiAdmin,aichiStripe} from "@/lib/aichi-clinic-server";

import {verifyRegistrationReceipt} from "@/lib/registration-evidence";

export const dynamic="force-dynamic";
export async function POST(request:Request){
 const stripe=aichiStripe(),admin=aichiAdmin(),secret=process.env.AICHI_CLINIC_WEBHOOK_SECRET,signature=request.headers.get("stripe-signature");
 if(!stripe||!admin||!secret)return NextResponse.json({error:"not_configured"},{status:503});
 if(!signature)return NextResponse.json({error:"signature_required"},{status:400});
 let event:Stripe.Event;try{event=stripe.webhooks.constructEvent(await request.text(),signature,secret);}catch{return NextResponse.json({error:"invalid_signature"},{status:400});}
 if(!["checkout.session.completed","checkout.session.async_payment_succeeded","checkout.session.async_payment_failed","checkout.session.expired"].includes(event.type))return NextResponse.json({received:true});
 const snapshot=event.data.object as Stripe.Checkout.Session;
 if(snapshot.metadata?.event!==aichiEvent)return NextResponse.json({received:true});
 if(!event.livemode||(event.account&&event.account!==aichiAccount))return NextResponse.json({error:"unexpected_account"},{status:422});
 try{
  const accountResponse=await fetch("https://api.stripe.com/v1/account",{headers:{Authorization:`Bearer ${process.env.STRIPE_SECRET_KEY}`},cache:"no-store",signal:AbortSignal.timeout(5000)});
  if(!accountResponse.ok)return NextResponse.json({error:"account_unverified"},{status:503});
  const verifiedAccount=await accountResponse.json() as {id?:string};
  if(verifiedAccount.id!==aichiAccount)return NextResponse.json({error:"account_unverified"},{status:503});
  const session=await stripe.checkout.sessions.retrieve(snapshot.id);
  if(!session.livemode||session.metadata?.event!==aichiEvent||!session.client_reference_id||session.metadata.terms_version!==aichiTermsVersion)return NextResponse.json({error:"unexpected_session"},{status:422});
  const {data:row,error}=await admin.from("aichi_clinic_applications").select("id,plan,email,amount,status,terms_version,stripe_session_id,stripe_payment_intent_id").eq("id",session.client_reference_id).eq("stripe_session_id",session.id).maybeSingle();
  if(error||!row)return NextResponse.json({error:"unmatched"},{status:503});
  // An expired or failed Checkout alone never releases a reserved place.
  if(session.status!=="complete"||session.payment_status!=="paid")return NextResponse.json({received:true,review:"not_paid"});
  const intentId=typeof session.payment_intent==="string"?session.payment_intent:session.payment_intent?.id;
  if(!intentId)return NextResponse.json({error:"missing_intent"},{status:422});
  const intent=await stripe.paymentIntents.retrieve(intentId,{expand:["latest_charge"]});
  const charge=intent.latest_charge;
  const evidence=verifyRegistrationReceipt({account:aichiAccount,event:aichiEvent,reference:row.id,plan:row.plan,email:row.email,amount:row.amount,sessionId:row.stripe_session_id,ledgerVersion:row.terms_version,metadataScheme:"aichi-native"},session,intent,charge&&typeof charge!=="string"?charge:null);
  if(!evidence.ok)return NextResponse.json({error:"payment_review",reason:evidence.reason},{status:422});
  if(row.status==="paid")return row.stripe_payment_intent_id===evidence.paymentIntentId?NextResponse.json({received:true}):NextResponse.json({error:"intent_conflict"},{status:422});
  if(row.status!=="open")return NextResponse.json({error:"state_conflict"},{status:503});
  if(!charge||typeof charge==="string")return NextResponse.json({error:"charge_unverified"},{status:503});
  const {data:updated,error:saveError}=await admin.from("aichi_clinic_applications").update({status:"paid",paid_at:new Date(charge.created*1000).toISOString(),stripe_payment_intent_id:evidence.paymentIntentId}).eq("id",row.id).eq("status","open").eq("stripe_session_id",session.id).select("id").maybeSingle();
  return saveError||!updated?NextResponse.json({error:"save_failed"},{status:503}):NextResponse.json({received:true});
 }catch{return NextResponse.json({error:"payment_lookup_failed"},{status:503});}
}
