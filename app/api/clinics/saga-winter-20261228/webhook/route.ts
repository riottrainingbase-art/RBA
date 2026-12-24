import Stripe from "stripe";
import {NextResponse} from "next/server";
import {sagaAllOffers,sagaWinterEarlybird} from "@/lib/saga-winter-2026";
import {verifyRegistrationReceipt} from "@/lib/registration-evidence";
import {sagaAdmin} from "@/lib/saga-winter-server";

export const dynamic="force-dynamic";
export async function POST(request:Request){
  const key=process.env.SAGA_STRIPE_SECRET_KEY||process.env.STRIPE_SECRET_KEY,secret=process.env.SAGA_WEBHOOK_SECRET,signature=request.headers.get("stripe-signature"),admin=sagaAdmin();
  if(!key||!/^(rk|sk)_live_/.test(key)||!secret||!admin)return NextResponse.json({error:"not_configured"},{status:503});
  if(!signature)return NextResponse.json({error:"signature_required"},{status:400});
  const stripe=new Stripe(key);let event:Stripe.Event;
  try{event=stripe.webhooks.constructEvent(await request.text(),signature,secret);}catch{return NextResponse.json({error:"invalid_signature"},{status:400});}
  if(!event.livemode||(event.account&&event.account!=="acct_1UGdxZRXDnnSs6XN"))return NextResponse.json({error:"wrong_account_or_mode"},{status:422});
  // Direct-account events can omit event.account; verify the configured server credential itself.
  try {
    const response=await fetch("https://api.stripe.com/v1/account",{headers:{Authorization:"Bearer "+key},cache:"no-store"});
    const account=response.ok?await response.json():null;
    if(typeof account!=="object"||account===null||!("id" in account)||account.id!=="acct_1UGdxZRXDnnSs6XN")return NextResponse.json({error:"wrong_stripe_account"},{status:503});
  } catch { return NextResponse.json({error:"account_verification_unavailable"},{status:503}); }
  // Subsequent refunds/disputes are review events, never an automatic seat release or a new invoice.
  if(["charge.refunded","charge.dispute.created","charge.dispute.updated","charge.dispute.closed"].includes(event.type)){
    try{
      const obj=event.data.object as Stripe.Charge|Stripe.Dispute;
      const chargeId=event.type==="charge.refunded"?(obj as Stripe.Charge).id:typeof (obj as Stripe.Dispute).charge==="string"?(obj as Stripe.Dispute).charge as string:((obj as Stripe.Dispute).charge as Stripe.Charge).id;
      // Refund events may arrive out of order: always read the current Charge.
      const charge=await stripe.charges.retrieve(chargeId);
      const piId=typeof charge.payment_intent==="string"?charge.payment_intent:charge.payment_intent?.id;
      if(!piId)return NextResponse.json({received:true});
      const intent=await stripe.paymentIntents.retrieve(piId);
      if(intent.metadata.event!==sagaWinterEarlybird.event||intent.metadata.ledger_version!=="saga-v2")return NextResponse.json({received:true});
      const ref=intent.metadata.registration_ref;
      if(!ref||!charge.livemode||charge.currency!=="jpy")return NextResponse.json({error:"invalid_review_event"},{status:422});
      const {data:row,error}=await admin.from("saga_winter_applications").select("id,stripe_payment_intent_id").eq("id",ref).maybeSingle();
      if(error||!row||row.stripe_payment_intent_id!==piId)return NextResponse.json({error:"review_event_unmatched"},{status:503});
      const {error:saveError}=await admin.from("saga_winter_applications").update({payment_review_required:true,refunded_amount:charge.amount_refunded,stripe_charge_id:charge.id}).eq("id",ref).eq("stripe_payment_intent_id",piId);
      return saveError?NextResponse.json({error:"review_save_failed"},{status:503}):NextResponse.json({received:true});
    }catch{return NextResponse.json({error:"review_unavailable"},{status:503});}
  }
  if(!["checkout.session.completed","checkout.session.async_payment_succeeded","checkout.session.async_payment_failed","checkout.session.expired"].includes(event.type))return NextResponse.json({received:true});
  const notifiedSession=event.data.object as Stripe.Checkout.Session;
  if(notifiedSession.metadata?.event!==sagaWinterEarlybird.event||notifiedSession.metadata?.ledger_version!=="saga-v2")return NextResponse.json({received:true});
  // The event payload is a snapshot; verify current payment state before changing the ledger.
  let session:Stripe.Checkout.Session;
  try{session=await stripe.checkout.sessions.retrieve(notifiedSession.id);}catch{return NextResponse.json({error:"session_verification_unavailable"},{status:503});}
  if(session.metadata?.event!==sagaWinterEarlybird.event||session.metadata?.ledger_version!=="saga-v2"||session.metadata.registration_ref!==session.client_reference_id)return NextResponse.json({error:"session_metadata_mismatch"},{status:422});
  const plan=session.metadata.plan;
  if(!session.livemode||session.mode!=="payment"||session.currency!=="jpy"||!session.client_reference_id||!Object.hasOwn(sagaAllOffers,plan))return NextResponse.json({error:"invalid_session"},{status:422});
  const {data:row,error}=await admin.from("saga_winter_applications").select("id,plan,amount,status,email").eq("id",session.client_reference_id).eq("stripe_session_id",session.id).maybeSingle();
  if(error||!row)return NextResponse.json({error:"unmatched"},{status:503});
  if(row.plan!==plan||row.amount!==session.amount_total)return NextResponse.json({error:"amount_or_plan_mismatch"},{status:422});
  if(row.status==="paid")return NextResponse.json({received:true});
  const paid=session.status==="complete"&&session.payment_status==="paid";
  const terminal=session.payment_status!=="paid"&&session.status==="expired"?"expired":session.payment_status!=="paid"&&event.type==="checkout.session.async_payment_failed"?"failed":null;
  if(!paid&&!terminal)return NextResponse.json({received:true});
  let verifiedChargeId:string|null=null;
  let latePaymentReview=false;
  let chargeCreated:number|null=null;
  if(paid){
    const piId=typeof session.payment_intent==="string"?session.payment_intent:null;
    if(!piId||session.customer_details?.email?.toLowerCase()!==row.email.toLowerCase())return NextResponse.json({error:"payment_identity_mismatch"},{status:422});
    try{
      const intent=await stripe.paymentIntents.retrieve(piId,{expand:["latest_charge"]});
      const charge=intent.latest_charge;
      if(!intent.livemode||intent.status!=="succeeded"||intent.currency!=="jpy"||intent.amount_received!==row.amount||intent.metadata.event!==sagaWinterEarlybird.event||intent.metadata.ledger_version!=="saga-v2"||intent.metadata.registration_ref!==row.id||intent.metadata.plan!==row.plan||!charge||typeof charge==="string"||!charge.livemode||!charge.paid||!charge.captured||charge.status!=="succeeded"||charge.amount!==row.amount||charge.amount_captured!==row.amount||charge.payment_intent!==intent.id||charge.currency!=="jpy"||charge.refunded||charge.amount_refunded!==0||charge.disputed)return NextResponse.json({error:"payment_verification_failed"},{status:422});
      const evidence=verifyRegistrationReceipt({
        account:"acct_1UGdxZRXDnnSs6XN",event:sagaWinterEarlybird.event,reference:row.id,
        plan:row.plan,email:row.email,amount:row.amount,sessionId:session.id,ledgerVersion:"saga-v2"
      },session,intent,charge);
      if(!evidence.ok)return NextResponse.json({error:"payment_verification_failed"},{status:422});
      verifiedChargeId=evidence.chargeId;
      chargeCreated=charge.created;
      const offer=sagaAllOffers[plan as keyof typeof sagaAllOffers];
      // Do not silently accept an expired discount or late payment; preserve the money and the place for manual review.
      latePaymentReview=(row.amount===offer.amount-sagaWinterEarlybird.amountOff&&charge.created*1000>=Date.parse(sagaWinterEarlybird.endsAt))||charge.created*1000>=Date.parse(offer.starts)-3600000;
    }catch{return NextResponse.json({error:"payment_verification_unavailable"},{status:503});}
  }
  if(paid&&!["open","expired","failed"].includes(row.status))return NextResponse.json({error:"state_conflict"},{status:503});
  if(!paid&&row.status!=="open")return NextResponse.json({received:true});
  // A verified late success must not be lost behind a previously recorded expired/failed event.
  const update=paid?{status:"paid",paid_at:new Date((chargeCreated??event.created)*1000).toISOString(),stripe_charge_id:verifiedChargeId,stripe_payment_intent_id:typeof session.payment_intent==="string"?session.payment_intent:null,...(latePaymentReview||row.status!=="open"?{payment_review_required:true}:{})}:{status:terminal};
  const {data:saved,error:saveError}=await admin.from("saga_winter_applications").update(update).eq("id",row.id).eq("status",row.status).select("id").maybeSingle();
  return saveError||!saved?NextResponse.json({error:"save_failed_or_concurrent_update"},{status:503}):NextResponse.json({received:true});
}
