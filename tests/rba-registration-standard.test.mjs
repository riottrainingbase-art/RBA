import assert from "node:assert/strict";
import {test} from "node:test";
import {readFileSync} from "node:fs";
import {registrationEntries, visibleRegistrationEntries} from "../lib/rba-registration-directory.ts";
import {getShizugawaHostedCheckout} from "../lib/miyagi-united-payments.ts";
const read=p=>readFileSync(new URL(p,import.meta.url),"utf8");
test("directory contains unique canonical internal entry points, not payment URLs",()=>{
 assert.equal(new Set(registrationEntries.map(e=>e.id)).size,registrationEntries.length);
 for(const e of registrationEntries)assert.match(e.href,/^\/ja\//);
 assert.equal(registrationEntries.find(e=>e.id==="rizehope").mode,"review");
 assert.equal(registrationEntries.find(e=>e.id==="shizugawa").mode,"review");
 assert.ok(!visibleRegistrationEntries(Date.parse("2026-12-30T00:00:00+09:00")).some(e=>e.id==="saga"));
});
test("old individual checkout is blocked and camp requires affirmative reconciliation",()=>{
 const api=read("../app/api/commerce/miyagi-united-checkout/route.ts");
 assert.match(api,/if\(programme==="rizehope"\)return fail/);
 const page=read("../app/ja/events/shizugawa-united-2027/payment/page.tsx");
 assert.match(page,/前金12,400円/);assert.match(page,/前金11,000円/);
 assert.doesNotMatch(page,/miyagi-united-checkout/);
 assert.equal(getShizugawaHostedCheckout(new Date("2026-12-01T00:00:00+09:00"),{}).open,false);
 assert.equal(getShizugawaHostedCheckout(new Date("2026-12-01T00:00:00+09:00"),{SHIZUGAWA_HOSTED_CHECKOUT_RECONCILED:"true"}).open,true);
});
test("public entrances point at directory and Saga listing does not offer legacy payment",()=>{
 for(const path of ["../app/ja/links/page.tsx","../app/ja/schedule/page.tsx","../components/localized-payments.tsx"])assert.match(read(path),/\/ja\/registration/);
 assert.match(read("../components/localized-payments.tsx"),/if\(id==="saga-fukuoka"\)return/);
 assert.doesNotMatch(read("../components/japanese-calendar-data.ts"),/申込後すぐStripe決済/);
});
