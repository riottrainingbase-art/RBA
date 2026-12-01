import test from "node:test";
import assert from "node:assert/strict";
import {verifiedPrivateInvoice,privateOffer} from "../app/ja/rtb/private-invoice-policy.ts";
const expected={id:"in_Test123",customerId:"cus_Test123",reference:"BOOK_123",offerId:"sendai-day",amount:3300,dueAt:1800000000};
const invoice={id:expected.id,livemode:true,customer:expected.customerId,metadata:{business_unit:"RTB",rtb_booking_ref:expected.reference,rtb_offer:expected.offerId},collection_method:"send_invoice",billing_reason:"manual",currency:"jpy",total:3300,amount_due:3300,amount_paid:0,amount_remaining:3300,amount_overpaid:0,pre_payment_credit_notes_amount:0,post_payment_credit_notes_amount:0,due_date:expected.dueAt,status:"open",hosted_invoice_url:"https://invoice.stripe.com/i/example"};
const now=1790000000000;
test("only exact live RTB manual invoice with no payment and future deadline can be opened",()=>{
 assert.deepEqual(verifiedPrivateInvoice(invoice,expected,now),{status:"open",url:invoice.hosted_invoice_url});
 for(const changed of [{livemode:false},{customer:"cus_other"},{currency:"usd"},{total:4400},{amount_due:4400},{amount_paid:100},{amount_remaining:3200},{due_date:0},{status:"draft"},{status:"void"},{billing_reason:"subscription_cycle"},{metadata:{business_unit:"RBA"}},{pre_payment_credit_notes_amount:1},{post_payment_credit_notes_amount:1},{amount_overpaid:1},{hosted_invoice_url:"https://evil.example/i/x"},{hosted_invoice_url:"https://invoice.stripe.com.evil.example/i/x"}])assert.deepEqual(verifiedPrivateInvoice({...invoice,...changed},expected,now),{status:"review"},JSON.stringify(changed));
 assert.deepEqual(verifiedPrivateInvoice(invoice,expected,expected.dueAt*1000),{status:"review"});
 assert.deepEqual(verifiedPrivateInvoice(invoice,{...expected,amount:3400},now),{status:"review"});
 assert.equal(privateOffer("other"),undefined);
});
test("paid invoice is status only, never a second payment link",()=>{
 assert.deepEqual(verifiedPrivateInvoice({...invoice,status:"paid",amount_paid:3300,amount_remaining:0},expected,now),{status:"paid"});
 assert.deepEqual(verifiedPrivateInvoice({...invoice,status:"paid",amount_paid:3300,amount_remaining:0,post_payment_credit_notes_amount:100},expected,now),{status:"review"});
});

import {readFileSync} from "node:fs";
test("private payment stays server-side, scoped to a verified customer, disabled by default",()=>{
 const source=readFileSync(new URL("../app/ja/rtb/private-invoices.ts",import.meta.url),"utf8");
 const action=readFileSync(new URL("../app/ja/rtb/private-invoice-actions.ts",import.meta.url),"utf8");
 const sql=readFileSync(new URL("../docs/rtb/isolated-private-invoices.sql",import.meta.url),"utf8");
 assert.match(source,/import "server-only"/);
 assert.ok(source.includes('process.env.RTB_PRIVATE_INVOICE_ENABLED!=="true"'));
 assert.ok(source.includes('process.env.RTB_PRIVATE_INVOICE_READY!=="true"'));
 assert.ok(source.includes('.eq("user_id",user.id)'));
 assert.ok(source.includes('.eq("customer_id",customerId)'));
 assert.ok(source.includes('binding.data.merchant_account_id!==merchant.accountId'));
 assert.ok(action.includes('await rtbStaffUser()'));
 assert.ok(action.includes('form.get("approved")!=="yes"'));
 assert.doesNotMatch(action,/invoices\.(create|pay|sendInvoice|finalizeInvoice)/);
 assert.match(sql,/booking_ref text not null unique/);
 assert.match(sql,/invoice_id text primary key/);
 assert.match(sql,/enable row level security/);
 assert.match(sql,/revoke all on public.rtb_private_invoices from public,anon,authenticated/);
});
