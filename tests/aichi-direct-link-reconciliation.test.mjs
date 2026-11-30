import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("legacy link intake occurs only after signature validation and before application lookup",()=>{
 const route=read("app/api/commerce/aichi-clinic-webhook/route.ts");
 assert.ok(route.indexOf("constructEvent")<route.indexOf("await recordAichiDirectPayment"));
 assert.ok(route.indexOf("await recordAichiDirectPayment")<route.indexOf("!session.client_reference_id"));
});
test("legacy link review does not create paid participants, email or entitlements",()=>{
 const src=read("lib/aichi-direct-link-reconciliation.ts");
 for(const id of ["plink_1UgiyTRXDnnSs6XNHu6R5ry4","plink_1UgiyURXDnnSs6XNe8IoVSOJ","plink_1UgiyVRXDnnSs6XNx5LmR0Uz"])assert.ok(src.includes(id));
 for(const condition of ['session.status!=="complete"','session.payment_status!=="paid"','intent.status!=="succeeded"','charge.amount_refunded!==0','charge.disputed','ignoreDuplicates:true'])assert.ok(src.includes(condition),condition);
 assert.ok(!src.includes("aichi_clinic_applications"));
 assert.ok(!src.includes("confirmation_outbox"));
 assert.ok(!src.includes("customer_details"));
});
test("review queue has private access and unique payment identities",()=>{
 const sql=read("docs/aichi-direct-payment-review.sql");
 for(const check of ["stripe_session_id text primary key","stripe_payment_intent_id text not null unique","stripe_event_id text not null unique","enable row level security","from public, anon, authenticated","to service_role"])assert.ok(sql.includes(check),check);
});
