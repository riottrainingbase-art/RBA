import {NextResponse} from "next/server";
import Stripe from "stripe";
import {rtbStripe} from "@/app/ja/rtb/merchant";
import {rtbDatabase} from "@/app/ja/rtb/data";
import {rtbMonthlyPlans} from "@/app/ja/rtb/catalog";
import {BILLING_EVENTS,subscriptionId,classifySubscription,customerId} from "@/app/ja/rtb/billing-policy";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function POST(request:Request){
 const secret=process.env.RTB_STRIPE_WEBHOOK_SECRET||"",key=process.env.RTB_STRIPE_SECRET_KEY||"",signature=request.headers.get("stripe-signature");
 if(process.env.RTB_WEBHOOK_ENABLED!=="true"||!secret.startsWith("whsec_")||!key||!rtbDatabase())return NextResponse.json({error:"unavailable"},{status:503});
 if(!signature)return NextResponse.json({error:"invalid signature"},{status:400});
 const length=Number(request.headers.get("content-length")||0);if(length>1000000)return NextResponse.json({error:"too large"},{status:413});
 let event:Stripe.Event;try{const body=await request.text();if(body.length>1000000)return NextResponse.json({error:"too large"},{status:413});event=new Stripe(key).webhooks.constructEvent(body,signature,secret);}catch{return NextResponse.json({error:"invalid signature"},{status:400});}
 if(!event.livemode||!BILLING_EVENTS.has(event.type))return NextResponse.json({received:true,ignored:true});
 const merchant=await rtbStripe();const db=rtbDatabase();if(!merchant||!db)return NextResponse.json({error:"unavailable"},{status:503});
 if(event.account&&event.account!==merchant.accountId)return NextResponse.json({received:true,ignored:true});
 const subId=subscriptionId(event.type,event.data.object);if(!subId)return NextResponse.json({received:true,ignored:true});
 try{const observed=new Date().toISOString();const sub=await merchant.stripe.subscriptions.retrieve(subId);const cid=customerId(sub.customer);if(!sub.livemode||!cid||sub.id!==subId)throw new Error("subscription mismatch");const plan=classifySubscription(sub,rtbMonthlyPlans.map(p=>({id:p.id,priceId:process.env[p.priceEnv]||"",amount:p.amount})));if(plan==="unrecognized"){const existing=await db.from("rtb_subscriptions").select("subscription_id,customer_id").eq("subscription_id",sub.id).maybeSingle();if(existing.error)throw existing.error;if(!existing.data||existing.data.customer_id!==cid)return NextResponse.json({received:true,ignored:true});}const {error}=await db.rpc("rtb_record_billing_event",{p_event:event.id,p_type:event.type,p_subscription:sub.id,p_customer:cid,p_plan:plan,p_status:sub.status,p_cancel:sub.cancel_at_period_end,p_observed:observed});if(error)throw error;return NextResponse.json({received:true});}catch{return NextResponse.json({error:"reconciliation unavailable"},{status:503});}
}
