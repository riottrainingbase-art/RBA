"use server";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {rtbDatabase,rtbStaffUser} from "./data";
import {rtbStripe} from "./merchant";
import {privateInvoiceEnabled} from "./private-invoices";
import {privateOffer,validReference,verifiedPrivateInvoice} from "./private-invoice-policy";
const staffPath="/ja/rtb/staff-console";
function value(form:FormData,key:string){const v=form.get(key);return typeof v==="string"?v.trim():"";}
export async function registerPrivateInvoice(form:FormData){
 const staff=await rtbStaffUser(),db=rtbDatabase();
 if(!staff||!db||!privateInvoiceEnabled())redirect(staffPath+"?notice=invoice-disabled");
 const userId=value(form,"user"),id=value(form,"invoice"),ref=value(form,"reference"),offer=privateOffer(value(form,"offer")),date=value(form,"serviceAt");
 const serviceDate=new Date(date+":00+09:00");
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)||!/^in_[A-Za-z0-9]+$/.test(id)||!validReference(ref)||!offer||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}$/.test(date)||!Number.isFinite(serviceDate.getTime())||new Date(serviceDate.getTime()+9*3600000).toISOString().slice(0,16)!==date||form.get("approved")!=="yes")redirect(staffPath+"?notice=invoice-invalid");
 let saved=false;
 try{
  const merchant=await rtbStripe();
  if(merchant){
   const b=await db.from("rtb_member_bindings").select("customer_id,merchant_account_id").eq("user_id",userId).maybeSingle();
   if(!b.error&&b.data&&b.data.merchant_account_id===merchant.accountId){
    const invoice=await merchant.stripe.invoices.retrieve(id);
    const dueAt=invoice.due_date;
    if(typeof dueAt==="number"&&verifiedPrivateInvoice(invoice,{id,customerId:b.data.customer_id,reference:ref,offerId:offer.id,amount:offer.amount,dueAt}).status==="open"){
     const result=await db.from("rtb_private_invoices").insert({invoice_id:id,booking_ref:ref,user_id:userId,customer_id:b.data.customer_id,merchant_account_id:merchant.accountId,offer_id:offer.id,amount_jpy:offer.amount,due_at:dueAt,service_at:serviceDate.toISOString(),approved_by:staff.id});
     saved=!result.error;
    }
   }
  }
 }catch{/* fail closed; never create or charge an invoice here */}
 revalidatePath("/ja/rtb/payment");revalidatePath(staffPath);
 redirect(staffPath+(saved?"?notice=invoice-saved":"?notice=invoice-review"));
}
