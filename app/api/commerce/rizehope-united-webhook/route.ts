import {NextResponse} from "next/server";
import {authenticatedStripe,reconcileSignedDeposit} from "@/lib/rizehope-individual-ops";
export const dynamic="force-dynamic";
export async function POST(req:Request){
 const secret=process.env.RIZEHOPE_INDIVIDUAL_WEBHOOK_SECRET,signature=req.headers.get("stripe-signature");
 if(!secret)return NextResponse.json({error:"not_configured"},{status:503});
 if(!signature)return NextResponse.json({error:"signature_required"},{status:400});
 try{
  const stripe=await authenticatedStripe();
  let event;try{event=stripe.webhooks.constructEvent(await req.text(),signature,secret);}catch{return NextResponse.json({error:"invalid_signature"},{status:400});}
  if(!["checkout.session.completed","checkout.session.async_payment_succeeded"].includes(event.type))return NextResponse.json({received:true});
  await reconcileSignedDeposit(event,stripe);
  return NextResponse.json({received:true});
 }catch{return NextResponse.json({error:"receipt_review"},{status:503});}
}
