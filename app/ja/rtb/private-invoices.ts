import "server-only";
import {rtbDatabase,rtbUser} from "./data";
import {rtbStripe} from "./merchant";
import {privateOffer,verifiedPrivateInvoice} from "./private-invoice-policy";
export function privateInvoiceEnabled(){
 if(process.env.RTB_TERMS_APPROVED!=="true"||process.env.RTB_PRIVATE_INVOICE_ENABLED!=="true"||process.env.RTB_PRIVATE_INVOICE_READY!=="true"||!process.env.RTB_APPROVED_CANCELLATION_TEXT?.trim()||!process.env.RTB_APPROVED_SERVICE_START_TEXT?.trim())return false;
 try{const url=new URL(process.env.RTB_APPROVED_TERMS_URL||"");return url.origin==="https://riotbasketballacademy.com"&&url.pathname==="/ja/rtb/terms"&&!url.search&&!url.hash;}catch{return false;}
}
export async function privateInvoicesForUser(){
 if(!privateInvoiceEnabled())return {state:"unavailable" as const,items:[]};
 const user=await rtbUser(),db=rtbDatabase();
 if(!user||!db)return {state:"unavailable" as const,items:[]};
 try{
  const merchant=await rtbStripe();if(!merchant)return {state:"unavailable" as const,items:[]};
  const binding=await db.from("rtb_member_bindings").select("customer_id,merchant_account_id").eq("user_id",user.id).maybeSingle();
  if(binding.error||!binding.data||binding.data.merchant_account_id!==merchant.accountId)return {state:"unavailable" as const,items:[]};
  const customerId=binding.data.customer_id;
  const q=await db.from("rtb_private_invoices").select("invoice_id,booking_ref,offer_id,amount_jpy,due_at,service_at").eq("user_id",user.id).eq("merchant_account_id",merchant.accountId).eq("customer_id",customerId).order("created_at",{ascending:false}).limit(50);
  if(q.error)return {state:"unavailable" as const,items:[]};
  const items=await Promise.all((q.data||[]).map(async row=>{
   const offer=privateOffer(row.offer_id);
   const base={id:row.invoice_id,reference:row.booking_ref,title:offer?.name||"個別サービス",amount:row.amount_jpy,dueAt:row.due_at,serviceAt:row.service_at};
   try{const invoice=await merchant.stripe.invoices.retrieve(row.invoice_id);return {...base,result:verifiedPrivateInvoice(invoice,{id:row.invoice_id,customerId,reference:row.booking_ref,offerId:row.offer_id,amount:row.amount_jpy,dueAt:row.due_at})};}
   catch{return {...base,result:{status:"review" as const}};}
  }));
  return {state:"ready" as const,items};
 }catch{return {state:"unavailable" as const,items:[]};}
}
