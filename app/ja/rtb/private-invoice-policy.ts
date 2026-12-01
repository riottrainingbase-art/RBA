// One-time private bookings only. Recurring invoices use the existing billing flow.
export const rtbPrivateOffers=[
 {id:"sendai-day",name:"BASKETBALL PERFORMANCE DAY",amount:3300},
 {id:"move-check",name:"MOVE CHECK 90",amount:11000},
 {id:"team-check",name:"TEAM MOVEMENT CHECK",amount:16500},
] as const;
export type PrivateOffer=(typeof rtbPrivateOffers)[number];
export function privateOffer(id:unknown){return typeof id==="string"?rtbPrivateOffers.find(o=>o.id===id):undefined;}
export type InvoiceExpected={id:string;customerId:string;reference:string;offerId:string;amount:number;dueAt:number};
type InvoiceSnapshot={id?:string;livemode?:boolean;customer?:string|{id?:string}|null;metadata?:Record<string,string>|null;status?:string|null;collection_method?:string|null;billing_reason?:string|null;currency?:string;total?:number;amount_due?:number;amount_paid?:number;amount_remaining?:number;amount_overpaid?:number;pre_payment_credit_notes_amount?:number;post_payment_credit_notes_amount?:number;due_date?:number|null;hosted_invoice_url?:string|null};
export type InvoiceResult={status:"open";url:string}|{status:"paid"}|{status:"review"};
const review={status:"review"} as const;
export function validReference(ref:string){return /^[A-Za-z0-9_-]{4,100}$/.test(ref);}
export function verifiedPrivateInvoice(invoice:InvoiceSnapshot,expected:InvoiceExpected,now=Date.now()):InvoiceResult{
 const customer=typeof invoice.customer==="string"?invoice.customer:invoice.customer?.id;
 const offer=privateOffer(expected.offerId);
 if(!offer||offer.amount!==expected.amount||!validReference(expected.reference)||!/^in_[A-Za-z0-9]+$/.test(expected.id)||!/^cus_[A-Za-z0-9]+$/.test(expected.customerId))return review;
 if(invoice.id!==expected.id||invoice.livemode!==true||customer!==expected.customerId||invoice.metadata?.business_unit!=="RTB"||invoice.metadata?.rtb_booking_ref!==expected.reference||invoice.metadata?.rtb_offer!==expected.offerId||invoice.collection_method!=="send_invoice"||invoice.billing_reason!=="manual"||invoice.currency!=="jpy"||invoice.total!==expected.amount||invoice.amount_due!==expected.amount||invoice.due_date!==expected.dueAt||!Number.isSafeInteger(expected.dueAt)||expected.dueAt<=0||invoice.amount_overpaid!==0||invoice.pre_payment_credit_notes_amount!==0||invoice.post_payment_credit_notes_amount!==0)return review;
 if(invoice.status==="paid"&&invoice.amount_paid===expected.amount&&invoice.amount_remaining===0)return {status:"paid"};
 if(invoice.status!=="open"||invoice.amount_paid!==0||invoice.amount_remaining!==expected.amount||expected.dueAt*1000<=now)return review;
 try{const url=new URL(invoice.hosted_invoice_url||"");if(url.protocol!=="https:"||url.hostname!=="invoice.stripe.com"||url.username||url.password||url.port||url.hash||!url.pathname.startsWith("/i/"))return review;return {status:"open",url:url.toString()};}catch{return review;}
}
