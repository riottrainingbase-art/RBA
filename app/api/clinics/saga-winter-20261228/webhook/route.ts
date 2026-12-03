import Stripe from "stripe";
import {NextResponse} from "next/server";
import {sagaAllOffers,sagaWinterEarlybird} from "@/lib/saga-winter-2026";
import {sagaAdmin} from "@/lib/saga-winter-server";

export const dynamic="force-dynamic";
export async function POST(request:Request){
  const key=process.env.STRIPE_SECRET_KEY,secret=process.env.SAGA_WEBHOOK_SECRET,signature=request.headers.get("stripe-signature"),admin=sagaAdmin();
  if(!key||!secret||!admin)return NextResponse.json({error:"not_configured"},{status:503});
  if(!signature)return NextResponse.json({error:"signature_required"},{status:400});
  const stripe=new Stripe(key);let event:Stripe.Event;
  try{event=stripe.webhooks.constructEvent(await request.text(),signature,secret);}catch{return NextResponse.json({error:"invalid_signature"},{status:400});}
  if(!["checkout.session.completed","checkout.session.async_payment_succeeded","checkout.session.async_payment_failed","checkout.session.expired"].includes(event.type))return NextResponse.json({received:true});
  const session=event.data.object as Stripe.Checkout.Session;
  if(session.metadata?.event!==sagaWinterEarlybird.event||session.metadata?.ledger_version!=="saga-v2")return NextResponse.json({received:true});
  const plan=session.metadata.plan;
  if(!session.livemode||session.mode!=="payment"||session.currency!=="jpy"||!session.client_reference_id||!Object.hasOwn(sagaAllOffers,plan))return NextResponse.json({error:"invalid_session"},{status:422});
  const {data:row,error}=await admin.from("saga_winter_applications").select("id,plan,amount,status,email").eq("id",session.client_reference_id).eq("stripe_session_id",session.id).maybeSingle();
  if(error||!row)return NextResponse.json({error:"unmatched"},{status:503});
  if(row.plan!==plan||row.amount!==session.amount_total)return NextResponse.json({error:"amount_or_plan_mismatch"},{status:422});
  if(row.status==="paid")return NextResponse.json({received:true});
  const paid=session.payment_status==="paid"&&["checkout.session.completed","checkout.session.async_payment_succeeded"].includes(event.type);
  const terminal=event.type==="checkout.session.expired"?"expired":event.type==="checkout.session.async_payment_failed"?"failed":null;
  if(!paid&&!terminal)return NextResponse.json({received:true});
  if(paid){
    const piId=typeof session.payment_intent==="string"?session.payment_intent:null;
    if(!piId||session.customer_details?.email?.toLowerCase()!==row.email.toLowerCase())return NextResponse.json({error:"payment_identity_mismatch"},{status:422});
    try{
      const intent=await stripe.paymentIntents.retrieve(piId,{expand:["latest_charge"]});
      const charge=intent.latest_charge;
      if(!intent.livemode||intent.status!=="succeeded"||intent.currency!=="jpy"||intent.amount_received!==row.amount||intent.metadata.registration_ref!==row.id||intent.metadata.plan!==row.plan||!charge||typeof charge==="string"||!charge.paid||charge.status!=="succeeded"||charge.amount!==row.amount||charge.currency!=="jpy"||charge.refunded||charge.amount_refunded!==0||charge.disputed)return NextResponse.json({error:"payment_verification_failed"},{status:422});
    }catch{return NextResponse.json({error:"payment_verification_unavailable"},{status:503});}
  }
  if(paid&&row.status!=="open")return NextResponse.json({error:"state_conflict"},{status:503});
  if(row.status!=="open")return NextResponse.json({received:true});
  const update=paid?{status:"paid",paid_at:new Date().toISOString(),stripe_payment_intent_id:typeof session.payment_intent==="string"?session.payment_intent:null}:{status:terminal};
  const {error:saveError}=await admin.from("saga_winter_applications").update(update).eq("id",row.id).eq("status","open");
  return saveError?NextResponse.json({error:"save_failed"},{status:503}):NextResponse.json({received:true});
}
