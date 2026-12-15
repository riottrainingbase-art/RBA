import { NextResponse } from "next/server";
import { createHmac } from "node:crypto";
import { z } from "zod";
import { CHIBA_EVENT,CHIBA_PRICE,CHIBA_CAPACITY,CHIBA_TABLE,CHIBA_TERMS,chibaAdmin,chibaStripe,chibaPaymentsEnabled,chibaAccountVerified } from "@/lib/backbone-chiba-2027";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const respond=(message:string,status:number)=>NextResponse.json({message},{status,headers:{"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"}});
const grades=["小学1年生","小学2年生","小学3年生","小学4年生","小学5年生","小学6年生","中学1年生","中学2年生","中学3年生"] as const;
const schema=z.object({
 guardian:z.string().trim().min(1).max(100),email:z.string().trim().email().max(254),
 phone:z.string().trim().min(7).max(30),player:z.string().trim().min(1).max(100),
 kana:z.string().trim().min(1).max(100),grade:z.enum(grades),dob:z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
 paymentStatus:z.literal("unpaid"),guardianConsent:z.literal("yes"),termsConsent:z.literal("yes"),termsVersion:z.string().max(100)
});
function normalize(s:string){return s.normalize("NFKC").replace(/[\s・]/g,"").replace(/[\u3041-\u3096]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60)).toLowerCase();}
export async function POST(request:Request){
 if(request.headers.get("origin")!==new URL(request.url).origin)return respond("Invalid origin.",403);
 if(!chibaPaymentsEnabled())return respond("正式決済は準備中です。現在、お支払いは発生しません。",423);
 if(Number(request.headers.get("content-length")||0)>8192)return respond("入力内容が長すぎます。",413);
 const raw=await request.text();if(raw.length>8192)return respond("入力内容が長すぎます。",413);
 let input:unknown;try{input=JSON.parse(raw);}catch{return respond("入力内容を確認してください。",400);}
 const parsed=schema.safeParse(input);if(!parsed.success)return respond("入力内容・保護者同意・お支払い状況を確認してください。",400);
 const d=parsed.data; if(d.termsVersion!==CHIBA_TERMS())return respond("最新の参加条件を再確認してください。",409);
 const dt=new Date(d.dob+"T00:00:00Z");if(!Number.isFinite(dt.getTime())||dt.toISOString().slice(0,10)!==d.dob||d.dob<"2008-01-01"||d.dob>"2021-02-21"||!normalize(d.kana))return respond("生年月日・ふりがなをご確認ください。",400);
 const admin=chibaAdmin(),stripe=chibaStripe();if(!admin||!stripe||!await chibaAccountVerified())return respond("RBAの決済接続を確認できません。",503);
 const key=createHmac("sha256",process.env.BACKBONE_CHIBA_2027_IDENTITY_SECRET!).update(CHIBA_EVENT+"|"+normalize(d.kana)+"|"+d.dob).digest("hex");
 const email=d.email.toLowerCase();
 // Serialize seat reservations, including checkout creation and paid seats.
 const {data,error}=await admin.rpc("reserve_backbone_chiba_2027",{p_key:key,p_email:email,p_guardian:d.guardian,p_phone:d.phone,p_player:d.player,p_kana:d.kana,p_grade:d.grade,p_terms:d.termsVersion,p_capacity:CHIBA_CAPACITY});
 if(error||typeof data!=="string")return respond("受付枠を確認できません。再決済せずRBAへお問い合わせください。",503);
 if(data==="duplicate")return respond("既存の受付があります。二重決済せずRBAへご確認ください。",409);
 if(data==="full")return respond("現在、追加の受付枠を確保できません。RBAへお問い合わせください。",409);
 const id=data;
 // Ambiguous checkout creation preserves the reservation for manual reconciliation.
 try{
   const metadata={event:CHIBA_EVENT,registration_id:id,terms_version:d.termsVersion,payment_stage:"full_prepay"};
   const session=await stripe.checkout.sessions.create({mode:"payment",locale:"ja",customer_email:email,client_reference_id:id,payment_method_types:["card"],line_items:[{quantity:1,price_data:{currency:"jpy",unit_amount:CHIBA_PRICE,tax_behavior:"inclusive",product_data:{name:"BACKBONE CHIBA 2027 ROUND 1｜2月21日・選手1名",description:"参加費全額の事前一括払い"}}}],metadata,payment_intent_data:{metadata},success_url:"https://riotbasketballacademy.com/backbone/chiba/complete",cancel_url:"https://riotbasketballacademy.com/backbone/chiba#entry",expires_at:Math.floor(Date.now()/1000)+3600},{idempotencyKey:"backbone-chiba-2027-"+id+"-full-v1"});
   if(!session.livemode||!session.url||!session.url.startsWith("https://checkout.stripe.com/")||session.mode!=="payment"||session.status!=="open"||session.payment_status!=="unpaid"||session.currency!=="jpy"||session.amount_total!==CHIBA_PRICE||session.client_reference_id!==id||session.metadata?.event!==CHIBA_EVENT||session.metadata.registration_id!==id||session.metadata.payment_stage!=="full_prepay"||session.metadata.terms_version!==d.termsVersion){try{if(session.status==="open")await stripe.checkout.sessions.expire(session.id);}catch{}return respond("決済を確認できません。RBAへお問い合わせください。",503);}
   const saved=await admin.from(CHIBA_TABLE).update({status:"checkout_open",checkout_session_id:session.id}).eq("id",id).eq("status","creating").select("id").maybeSingle();
   if(saved.error||!saved.data){try{await stripe.checkout.sessions.expire(session.id);}catch{}return respond("決済受付の保存に失敗しました。RBAへお問い合わせください。",503);}
   return NextResponse.json({url:session.url},{headers:{"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"}});
 }catch{return respond("処理結果を確認できませんでした。追加決済せずRBAへお問い合わせください。",503);}
}
