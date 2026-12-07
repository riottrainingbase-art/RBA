import Stripe from "stripe";
import { NextResponse } from "next/server";
import { sagaAllOffers, sagaWinterGrades, sagaWinterEarlybird, isSagaWinterEarlybirdOpen, isSagaDirectCheckoutOpen, sagaCapacity, sagaEntryMode } from "@/lib/saga-winter-2026";
import { sagaAdmin } from "@/lib/saga-winter-server";
export const dynamic = "force-dynamic";
const site = "https://riotbasketballacademy.com";
// Reuse the ten existing approved live prices; no inline product creation or client-supplied amount.
const sagaPriceIds = {
  am: "price_1UhULURXDnnSs6XNryGSUvxb",
  pm: "price_1UhULWRXDnnSs6XNe8KUS4FS",
  evening: "price_1UhULYRXDnnSs6XNbkVpAdEN",
  daytime: "price_1UhULaRXDnnSs6XNx4OcKpP6",
  full: "price_1UhULcRXDnnSs6XNL90QIfV7",
  day2am: "price_1UhULfRXDnnSs6XNgAINiBb4",
  day2pm: "price_1UhULhRXDnnSs6XNiA0BFBQd",
  day2full: "price_1UhULFRXDnnSs6XNTfdd05Bk",
  bothdaytime: "price_1UhULjRXDnnSs6XNZfwKHudx",
  bothfull: "price_1UhULlRXDnnSs6XNdqdHoRBC",
} satisfies Record<keyof typeof sagaAllOffers, string>;
const headers = {"Cache-Control":"private, no-store","Content-Type":"text/plain; charset=utf-8","Referrer-Policy":"no-referrer"};
const fail = (message:string,status:number) => new NextResponse(message,{status,headers});
function redirectToApplication(){const response=NextResponse.redirect(`${site}/ja/saga#entry`,303);response.headers.set("Cache-Control","private, no-store");response.headers.set("Referrer-Policy","no-referrer");return response;}
export async function GET(){return sagaEntryMode()==="manual"?redirectToApplication():fail("申込フォームからお手続きください。",405);}
export async function POST(request:Request){
  if(sagaEntryMode()==="manual")return redirectToApplication();
  if(!isSagaDirectCheckoutOpen())return fail("現在、オンライン即時決済は準備中です。公式ページから受付方法をご確認ください。",503);
  if(request.headers.get("origin")!==new URL(request.url).origin) return fail("不正なアクセスです。",403);
  if(!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) return fail("フォーム形式を確認してください。",415);
  if(Number(request.headers.get("content-length")||0)>8192) return fail("入力内容が長すぎます。",413);
  const raw=await request.text(); if(raw.length>8192) return fail("入力内容が長すぎます。",413);
  const form=new URLSearchParams(raw);
  const get=(key:string,max:number)=> (form.get(key)||"").trim().slice(0,max);
  const choice=get("plan",30);
  const english=get("locale",2)==="en";
  const failEntry=(message:string,status:number)=>fail(english?(status===400?"Check the participant details, plan and required consent.":status===409?"Registration or price has changed, or an existing application may need review. Do not pay twice. Contact RBA.":"Registration or payment is temporarily unavailable. Do not pay again; contact RBA."):message,status);
  const expanded=isSagaDirectCheckoutOpen();
  if(!expanded)return failEntry("現在、オンライン即時決済は準備中です。公式ページから受付方法をご確認ください。",503);
  if(!Object.hasOwn(sagaAllOffers,choice)) return failEntry("受付中の参加プランを選択してください。",400);
  const plan=sagaAllOffers[choice as keyof typeof sagaAllOffers];
  if(Date.now()>=Date.parse(plan.starts)-60*60*1000) return failEntry("このプランの受付は終了しました。",409);
  const email=get("email",200).toLowerCase(), guardian=get("guardian",100), player=get("player",100), grade=get("grade",10), phone=get("phone",30);
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!guardian||!player||!sagaWinterGrades.some(g=>g===grade)||!/^[-+0-9 ()]{9,30}$/.test(phone)||get("consent",5)!=="yes"||get("terms",5)!=="yes") return failEntry("保護者情報・参加者情報・規約同意をご確認ください。",400);
  const secret=process.env.SAGA_STRIPE_SECRET_KEY||process.env.STRIPE_SECRET_KEY;
  if(!secret||!/^(rk|sk)_live_/.test(secret)) return failEntry("決済設定を確認中です。RBAへお問い合わせください。",503);
  try{
    const reply=await fetch("https://api.stripe.com/v1/account",{headers:{Authorization:"Bearer "+secret},cache:"no-store"});
    const account=reply.ok?await reply.json():{};
    if(typeof account !== "object" || account === null || !("id" in account) || account.id!=="acct_1UGdxZRXDnnSs6XN") return failEntry("決済アカウント確認中です。RBAへお問い合わせください。",503);
    const stripe=new Stripe(secret);
    const priceId=sagaPriceIds[choice as keyof typeof sagaAllOffers];
    const price=await stripe.prices.retrieve(priceId,{expand:["product"]});
    const product=price.product;
    if(price.id!==priceId||!price.livemode||!price.active||price.type!=="one_time"||price.currency!=="jpy"||price.unit_amount!==plan.amount||price.tax_behavior!=="inclusive"||typeof product==="string"||!product||product.deleted||!product.active||product.metadata.event!==sagaWinterEarlybird.event||product.metadata.plan!==choice){
      return failEntry("決済料金を確認中です。誤請求防止のためRBAへお問い合わせください。",503);
    }
    const earlybirdOpen = isSagaWinterEarlybirdOpen();
    if(get("early",3)!==(earlybirdOpen?"yes":"no"))return failEntry("料金が更新されました。申込ページを再読み込みし、料金をご確認ください。",409);
    if(earlybirdOpen){
      const [promotion,coupon]=await Promise.all([stripe.promotionCodes.retrieve(sagaWinterEarlybird.promotionId),stripe.coupons.retrieve(sagaWinterEarlybird.couponId)]);
      if(!promotion.active || !promotion.livemode || promotion.code!==sagaWinterEarlybird.code || promotion.metadata?.event!==sagaWinterEarlybird.event || promotion.metadata?.rba_approved!=="true" || promotion.metadata?.campaign!=="earlybird" || promotion.promotion?.coupon!==sagaWinterEarlybird.couponId || (promotion.expires_at!==null && promotion.expires_at<=Math.floor(Date.now()/1000)) || (promotion.max_redemptions!==null && promotion.times_redeemed>=promotion.max_redemptions) || !coupon.valid || !coupon.livemode || coupon.amount_off!==sagaWinterEarlybird.amountOff || coupon.currency!=="jpy" || coupon.duration!=="once") return failEntry("早割の決済設定を確認中です。通常料金での誤決済を避けるため、RBAへお問い合わせください。",503);
    }
    const admin=sagaAdmin();
    if(!admin)return failEntry("受付状況を確認できません。",503);
    // A cutover marker must be independently verified; no raw guardian data goes to Stripe metadata.
    const {data:cutover,error:cutoverError}=await admin.from("saga_winter_cutover").select("ready").eq("id",true).maybeSingle();
    if(cutoverError||!cutover?.ready)return failEntry("既存申込・決済の照合を確認中です。",503);
    const identityHash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode([email,player,grade].map(v=>v.normalize("NFKC").replace(/\s/g,"").toLowerCase()).join("|")));
    const identity=Array.from(new Uint8Array(identityHash)).map(x=>x.toString(16).padStart(2,"0")).join("");
    const {data:id,error}=await admin.rpc("reserve_saga_winter_direct",{p_identity:identity,p_plan:choice,p_slots:[...plan.slots],p_guardian:guardian,p_email:email,p_phone:phone,p_player:player,p_grade:grade,p_amount:plan.amount-(earlybirdOpen?sagaWinterEarlybird.amountOff:0),p_capacity:sagaCapacity()});
    if(error)return failEntry("受付状況を確認できません。RBAへお問い合わせください。",503);
    if(!id)return failEntry("受付枠または既存のお申し込みを確認してください。重複決済せずRBAへご相談ください。",409);
    const registrationId=String(id);
    const metadata={event:sagaWinterEarlybird.event,date:plan.date,plan:choice,registration_ref:registrationId,ledger_version:"saga-v2"};
    const expectedAmount=plan.amount-(earlybirdOpen?sagaWinterEarlybird.amountOff:0);
    const session=await stripe.checkout.sessions.create({mode:"payment",locale:english?"en":"ja",payment_method_types:["card"],customer_email:email,customer_creation:"always",client_reference_id:registrationId,
      line_items:[{quantity:1,price:priceId}],
      ...(earlybirdOpen ? {discounts:[{promotion_code:sagaWinterEarlybird.promotionId}]} : {}),
      
      metadata,payment_intent_data:{metadata,receipt_email:email},success_url:site+(english?"/saga/complete?session_id={CHECKOUT_SESSION_ID}":"/ja/saga/complete?session_id={CHECKOUT_SESSION_ID}"),cancel_url:site+(english?"/saga/complete?status=cancelled":"/ja/saga/complete?status=cancelled"),
      expires_at:Math.floor(Date.now()/1000)+3600,
    },{idempotencyKey:`saga-v2-${registrationId}`});
    // Validate the response before associating or exposing the session. An ambiguous state retains its reservation for reconciliation.
    if(!session.url||!session.url.startsWith("https://checkout.stripe.com/")||!session.livemode||session.mode!=="payment"||session.status!=="open"||session.payment_status!=="unpaid"||session.currency!=="jpy"||session.amount_total!==expectedAmount||session.client_reference_id!==registrationId||session.metadata?.registration_ref!==registrationId||session.metadata?.event!==sagaWinterEarlybird.event||session.metadata?.plan!==choice){
      try{if(session.status==="open")await stripe.checkout.sessions.expire(session.id);}catch{}
      return failEntry("決済金額または決済先を確認できません。再決済せずRBAへお問い合わせください。",503);
    }
    {
      const {data:row,error}=await admin.from("saga_winter_applications").update({status:"open",stripe_session_id:session.id}).eq("id",registrationId).eq("status","creating").select("id").maybeSingle();
      if(error||!row){try{await stripe.checkout.sessions.expire(session.id);}catch{}return failEntry("決済開始状態を確認できません。再決済せずRBAへお問い合わせください。",503);}
    }
    const response=NextResponse.redirect(session.url,303);response.headers.set("Cache-Control","no-store");response.headers.set("Referrer-Policy","no-referrer");return response;
  }catch{return failEntry("決済画面へ接続できませんでした。重複決済を避けるため、RBAへお問い合わせください。",503);}
}
