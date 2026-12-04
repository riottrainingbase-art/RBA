import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { aichiFee,isAichiEarlyCheckoutOpen } from "../lib/aichi-clinic-2027.ts";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("Aichi price and hosted cutoff use exact JST boundary",()=>{
 const t=Date.parse("2027-02-01T00:00:00+09:00");
 assert.deepEqual([aichiFee("half",t-1),aichiFee("full",t-1),aichiFee("half",t),aichiFee("full",t)],[6600,11000,7700,13200]);
 assert.equal(isAichiEarlyCheckoutOpen(t-1),true); assert.equal(isAichiEarlyCheckoutOpen(t),false);
});
test("native gate does not overlap hosted early checkout",()=>{
 const p=read("lib/aichi-clinic-payments.ts");
 for(const flag of ["AICHI_CLINIC_NATIVE_RELEASE_APPROVED","AICHI_CLINIC_CONFIRMATION_READY","AICHI_CLINIC_QUOTA_READY"])assert.ok(p.includes(flag+'==="true"'));
 assert.ok(p.includes("!isAichiEarlyCheckoutOpen(now.getTime())"));
 const server=read("lib/aichi-clinic-server.ts");
 assert.ok(server.includes("link.active)return false"));
 assert.ok(server.includes('eq("stripe_session_id",session.id)'));
 const api=read("app/api/commerce/aichi-clinic-checkout/route.ts");
 assert.ok(api.indexOf("await aichiLegacyCutoverReady(stripe,admin)")>0);
 assert.ok(api.indexOf("await aichiLegacyCutoverReady(stripe,admin)")<api.indexOf('admin.rpc("reserve_aichi_clinic"'));
 assert.ok(api.includes("adaptive_pricing:{enabled:false}"));
 for(const p of ["page.tsx","apply/page.tsx","payment/page.tsx"])assert.ok(read("app/ja/events/aichi-clinic-2027/"+p).includes("await aichiRegistrationReady()"));
});
test("webhook accepts matching settled live payment only",()=>{
 const s=read("app/api/commerce/aichi-clinic-webhook/route.ts");
 for(const x of ["constructEvent",'session.status==="complete"','intent.status!=="succeeded"','intent.amount_received!==row.amount','charge.amount_refunded!==0','charge.disputed','intent_conflict','event.account!==aichiAccount','.select("id").maybeSingle()'])assert.ok(s.includes(x),x);
});
