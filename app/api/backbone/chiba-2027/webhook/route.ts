import Stripe from "stripe";
import { NextResponse } from "next/server";
import {CHIBA_EVENT,CHIBA_PRICE,CHIBA_TABLE,chibaAdmin,chibaStripe,chibaAccountVerified} from "@/lib/backbone-chiba-2027";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const reply=(data:object,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"no-store"}});
export async function POST(req:Request){
 const admin=chibaAdmin(),stripe=chibaStripe(),secret=process.env.BACKBONE_CHIBA_2027_STRIPE_WEBHOOK_SECRET;
 if(!admin||!stripe||!secret)return reply({error:"not_configured"},503);
 const signature=req.headers.get("stripe-signature");if(!signature)return reply({error:"signature_missing"},400);
 let event:Stripe.Event;try{event=stripe.webhooks.constructEvent(await req.text(),signature,secret);}catch{return reply({error:"signature_invalid"},400);}
 if(!event.livemode||!await chibaAccountVerified())return reply({error:"account_unverified"},503);
 if(event.type==="checkout.session.completed"||event.type==="checkout.session.async_payment_succeeded"||event.type==="checkout.session.expired"){
  const s=event.data.object as Stripe.Checkout.Session;if(s.metadata?.event!==CHIBA_EVENT)return reply({received:true});
  const id=s.client_reference_id;
  if(!id||!s.livemode||s.mode!=="payment"||s.currency!=="jpy"||s.amount_total!==CHIBA_PRICE||s.metadata.registration_id!==id||s.metadata.payment_stage!=="full_prepay")return reply({error:"unexpected_session"},422);
  const {data:r,error}=await admin.from(CHIBA_TABLE).select("id,status,amount_jpy,terms_version,guardian_email,checkout_session_id").eq("id",id).eq("checkout_session_id",s.id).maybeSingle();
  if(error||!r)return reply({error:"unmatched"},503);
  if(r.amount_jpy!==s.amount_total||r.terms_version!==s.metadata.terms_version||(s.customer_details?.email||s.customer_email||"").toLowerCase()!==r.guardian_email)return reply({error:"conflict"},503);
  if(["paid","refunded","payment_review","expired"].includes(r.status))return reply({received:true});
  if(r.status!=="checkout_open")return reply({error:"state_conflict"},503);
  if(event.type==="checkout.session.expired"){
   if(s.payment_status==="paid")return reply({error:"paid_expiry_conflict"},503);
   const {error:e}=await admin.from(CHIBA_TABLE).update({status:"expired"}).eq("id",id).eq("status","checkout_open");return e?reply({error:"update_failed"},503):reply({received:true});
  }
  if(s.payment_status!=="paid"||typeof s.payment_intent!=="string")return reply({error:"not_paid"},422);
  const {error:e}=await admin.from(CHIBA_TABLE).update({status:"paid",paid_at:new Date().toISOString(),payment_intent_id:s.payment_intent}).eq("id",id).eq("status","checkout_open");
  return e?reply({error:"update_failed"},503):reply({received:true});
 }
 if(event.type==="charge.refunded"){
  const c=event.data.object as Stripe.Charge; if(c.metadata?.event!==CHIBA_EVENT)return reply({received:true});
  if(typeof c.payment_intent!=="string")return reply({error:"missing_intent"},422);
  const {error}=await admin.from(CHIBA_TABLE).update({status:c.refunded?"refunded":"payment_review"}).eq("id",c.metadata.registration_id).eq("payment_intent_id",c.payment_intent).in("status",["paid","payment_review"]);
  return error?reply({error:"update_failed"},503):reply({received:true});
 }
 return reply({received:true});
}
