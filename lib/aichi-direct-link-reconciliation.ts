import "server-only";
import type Stripe from "stripe";
import {aichiAdmin,aichiStripe} from "./aichi-clinic-server";

const approvedLinks={
 "plink_1UgiyTRXDnnSs6XNHu6R5ry4":{plan:"am",amount:6600},
 "plink_1UgiyURXDnnSs6XNe8IoVSOJ":{plan:"pm",amount:6600},
 "plink_1UgiyVRXDnnSs6XNx5LmR0Uz":{plan:"full",amount:11000},
} as const;

export function directLinkId(session:Stripe.Checkout.Session){
 return typeof session.payment_link==="string"?session.payment_link:session.payment_link?.id;
}

/** Receives only authenticated Stripe events from the dedicated route.
 * Capture an immutable payment reference for internal review, NOT a confirmed
 * participant or proof of consent. No personal information is copied here.
 */
export async function recordAichiDirectPayment(
 event:Stripe.Event, session:Stripe.Checkout.Session,
 stripe:NonNullable<ReturnType<typeof aichiStripe>>,
 admin:NonNullable<ReturnType<typeof aichiAdmin>>,
):Promise<{status:number;code:string}|null>{
 const link=directLinkId(session);
 if(!link||!Object.hasOwn(approvedLinks,link))return null;
 const expected=approvedLinks[link as keyof typeof approvedLinks];
 if(!event.livemode||!session.livemode||session.mode!=="payment"||session.currency!=="jpy"||
    session.metadata?.event!=="rba_aichi_clinic_2027"||session.metadata?.plan!==expected.plan||
    session.metadata?.terms_version!=="aichi-2027-v1"||session.metadata?.tier!=="early"||
    session.amount_total!==expected.amount)return {status:422,code:"direct_mismatch"};
 if(!["checkout.session.completed","checkout.session.async_payment_succeeded"].includes(event.type)||
    session.status!=="complete"||session.payment_status!=="paid")return {status:200,code:"direct_not_paid"};
 const intentId=typeof session.payment_intent==="string"?session.payment_intent:session.payment_intent?.id;
 if(!intentId)return {status:422,code:"direct_missing_intent"};
 try{
  const intent=await stripe.paymentIntents.retrieve(intentId,{expand:["latest_charge"]});
  const charge=intent.latest_charge;
  if(!intent.livemode||intent.status!=="succeeded"||intent.currency!=="jpy"||
    intent.amount_received!==expected.amount||!charge||typeof charge==="string"||
    !charge.paid||charge.refunded||charge.amount_refunded!==0||charge.disputed)
    return {status:422,code:"direct_payment_review"};
  // A late payment needs individual review: never reject or silently refund it.
  const cutoff=Date.parse("2027-02-01T00:00:00+09:00")/1000;
  const {error}=await admin.from("aichi_direct_payment_review").upsert({
   stripe_session_id:session.id,stripe_payment_intent_id:intentId,stripe_event_id:event.id,
   payment_link_id:link,plan:expected.plan,amount:expected.amount,currency:"jpy",
   observed_event_at:new Date(event.created*1000).toISOString(),
   late_event:event.created>=cutoff
  },{onConflict:"stripe_session_id",ignoreDuplicates:true});
  if(error)return {status:503,code:"direct_review_save_failed"};
  // Read back the persisted identity; conflict must not be silently accepted.
  const {data,error:readError}=await admin.from("aichi_direct_payment_review")
   .select("stripe_payment_intent_id,payment_link_id,amount,plan")
   .eq("stripe_session_id",session.id).maybeSingle();
  if(readError||!data)return {status:503,code:"direct_review_read_failed"};
  if(data.stripe_payment_intent_id!==intentId||data.payment_link_id!==link||
     data.amount!==expected.amount||data.plan!==expected.plan)
   return {status:422,code:"direct_review_conflict"};
  return {status:200,code:"direct_review_recorded"};
 }catch{return {status:503,code:"direct_lookup_failed"};}
}
