import Stripe from "stripe";
import {verifyRegistrationReceipt} from "@/lib/registration-evidence";
import { NextResponse } from "next/server";
import {CHIBA_ACCOUNT,CHIBA_EVENT,CHIBA_PRICE,CHIBA_TABLE,chibaAdmin,chibaStripe,chibaAccountVerified} from "@/lib/backbone-chiba-2027";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const reply=(data:object,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"no-store"}});
export async function POST(req:Request){
 const admin=chibaAdmin(),stripe=chibaStripe(),secret=process.env.BACKBONE_CHIBA_2027_STRIPE_WEBHOOK_SECRET;
 if(!admin||!stripe||!secret)return reply({error:"not_configured"},503);
 const signature=req.headers.get("stripe-signature");if(!signature)return reply({error:"signature_missing"},400);
 let event:Stripe.Event;try{event=stripe.webhooks.constructEvent(await req.text(),signature,secret);}catch{return reply({error:"signature_invalid"},400);}
 if(!event.livemode||(event.account&&event.account!==CHIBA_ACCOUNT)||!await chibaAccountVerified())return reply({error:"account_unverified"},503);
 if(event.type==="checkout.session.completed"||event.type==="checkout.session.async_payment_succeeded"||event.type==="checkout.session.expired"){
  const notified=event.data.object as Stripe.Checkout.Session;if(notified.metadata?.event!==CHIBA_EVENT)return reply({received:true});
  let s:Stripe.Checkout.Session;try{s=await stripe.checkout.sessions.retrieve(notified.id);}catch{return reply({error:"session_lookup_failed"},503);}
  if(s.metadata?.event!==CHIBA_EVENT)return reply({error:"session_event_mismatch"},422);
  const id=s.client_reference_id;
  if(!id||!s.livemode||s.mode!=="payment"||s.currency!=="jpy"||s.amount_total!==CHIBA_PRICE||s.metadata.registration_id!==id||s.metadata.payment_stage!=="full_prepay")return reply({error:"unexpected_session"},422);
  const {data:r,error}=await admin.from(CHIBA_TABLE).select("id,status,amount_jpy,terms_version,guardian_email,checkout_session_id").eq("id",id).eq("checkout_session_id",s.id).maybeSingle();
  if(error||!r)return reply({error:"unmatched"},503);
  if(r.amount_jpy!==s.amount_total||r.terms_version!==s.metadata.terms_version||(s.customer_details?.email||s.customer_email||"").toLowerCase()!==r.guardian_email)return reply({error:"conflict"},503);
  if(["paid","refunded","payment_review"].includes(r.status))return reply({received:true});
  if(r.status==="expired")return s.payment_status==="paid"?reply({error:"paid_after_expiry_review_required"},503):reply({received:true});
  if(r.status!=="checkout_open")return reply({error:"state_conflict"},503);
  // Session expiry alone is not authorization to release a participant or reissue a charge.
  if(event.type==="checkout.session.expired"&&s.payment_status!=="paid")return reply({received:true});
  if(s.status!=="complete")return reply({error:"session_not_complete"},422);
  if(s.payment_status!=="paid"||typeof s.payment_intent!=="string")return reply({error:"not_paid"},422);
  // Re-read the authoritative payment and charge rather than trusting an older event
  // to release a confirmation. A refund/dispute may arrive before the session event.
  let pi:Stripe.PaymentIntent;
  try{pi=await stripe.paymentIntents.retrieve(s.payment_intent,{expand:["latest_charge"]});}
  catch{return reply({error:"payment_lookup_failed"},503);}
  if(!pi.livemode||pi.status!=="succeeded"||pi.currency!=="jpy"||pi.amount_received!==CHIBA_PRICE||pi.metadata.event!==CHIBA_EVENT||pi.metadata.registration_id!==id||pi.metadata.terms_version!==r.terms_version||pi.metadata.payment_stage!=="full_prepay")return reply({error:"payment_mismatch"},422);
  const charge=pi.latest_charge;
  if(!charge||typeof charge==="string"||!charge.paid||charge.status!=="succeeded"||charge.currency!=="jpy"||charge.amount!==CHIBA_PRICE)return reply({error:"charge_unverified"},503);
  const evidence=verifyRegistrationReceipt({account:CHIBA_ACCOUNT,event:CHIBA_EVENT,reference:id,
    plan:"full_prepay",email:r.guardian_email,amount:r.amount_jpy,sessionId:r.checkout_session_id,
    ledgerVersion:r.terms_version,metadataScheme:"backbone-full"},s,pi,charge);
  if(!evidence.ok&&evidence.reason!=="refund_or_dispute")return reply({error:"payment_evidence_mismatch"},422);
  const held=!evidence.ok;
  const next=held?(charge.refunded?"refunded":"payment_review"):"paid";
  const {error:e,data:saved}=await admin.from(CHIBA_TABLE).update({status:next,paid_at:new Date(charge.created*1000).toISOString(),payment_intent_id:s.payment_intent}).eq("id",id).eq("status","checkout_open").select("id").maybeSingle();
  return e||!saved?reply({error:"update_failed_or_concurrent"},503):reply({received:true});
 }
 if(event.type==="charge.refunded"){
  const notified=event.data.object as Stripe.Charge;
  let c:Stripe.Charge;try{c=await stripe.charges.retrieve(notified.id);}catch{return reply({error:"charge_lookup_failed"},503);}
  if(c.metadata?.event!==CHIBA_EVENT)return reply({received:true});
  if(!c.livemode||c.currency!=="jpy"||typeof c.payment_intent!=="string"||!c.metadata.registration_id)return reply({error:"missing_intent"},422);
  const {error}=await admin.from(CHIBA_TABLE).update({status:c.refunded?"refunded":"payment_review"}).eq("id",c.metadata.registration_id).eq("payment_intent_id",c.payment_intent).in("status",["paid","payment_review"]);
  return error?reply({error:"update_failed"},503):reply({received:true});
 }
 if(event.type==="charge.dispute.created"||event.type==="charge.dispute.updated"||event.type==="charge.dispute.closed"){
  const d=event.data.object as Stripe.Dispute;
  const chargeId=typeof d.charge==="string"?d.charge:d.charge.id;
  let charge:Stripe.Charge;try{charge=await stripe.charges.retrieve(chargeId);}catch{return reply({error:"charge_lookup_failed"},503);}
  if(charge.metadata?.event!==CHIBA_EVENT)return reply({received:true});
  if(!charge.livemode||charge.currency!=="jpy"||typeof charge.payment_intent!=="string"||!charge.metadata.registration_id)return reply({error:"missing_intent"},422);
  // Never re-enable attendance automatically on dispute closure; manual review.
  const {error}=await admin.from(CHIBA_TABLE).update({status:"payment_review"}).eq("id",charge.metadata.registration_id).eq("payment_intent_id",charge.payment_intent).in("status",["paid","payment_review"]);
  return error?reply({error:"update_failed"},503):reply({received:true});
 }
 return reply({received:true});
}
