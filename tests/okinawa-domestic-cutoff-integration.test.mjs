import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {domesticCampCheckoutPath} from "../lib/okinawa-camp-registration.ts";
import {campQuote,ONLINE_PAYMENT_END,OKINAWA_RESIDENT_PRICES,OKINAWA_DOMESTIC_PRICES} from "../lib/okinawa-camp-pricing.ts";
const read=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
test("domestic first-party route preserves four choices and approved prices",()=>{
 const paths=new Set();
 for(const residence of ["okinawa","japan"])for(const plan of ["day","housing"]){const url=new URL(domesticCampCheckoutPath(residence,plan),"https://riotbasketballacademy.com");assert.equal(url.pathname,"/api/camps/okinawa-2026/domestic");assert.equal(url.searchParams.get("residence"),residence);assert.equal(url.searchParams.get("plan"),plan);paths.add(url.href);}
 assert.equal(paths.size,4);
 assert.deepEqual(OKINAWA_RESIDENT_PRICES,{day:27500,housing:39600});
 assert.deepEqual(OKINAWA_DOMESTIC_PRICES,{day:30250,housing:43560});
});
test("deadline is enforced both in quote and redirect",()=>{
 const t=Date.parse(ONLINE_PAYMENT_END),choice={residence:"okinawa",housing:false,players:1};
 assert.equal(campQuote(choice,new Date(t-1)).state,"local_review");assert.equal(campQuote(choice,new Date(t)).state,"closed");
 const s=read("app/api/camps/okinawa-2026/domestic/route.ts");
 assert.ok(s.includes("Date.now()>=Date.parse(ONLINE_PAYMENT_END)"));assert.ok(s.includes('["buy.stripe.com","book.stripe.com"].includes(dest.hostname)'));
 for(const p of ["components/okinawa-resident-prices.tsx","components/okinawa-camp-checkout.tsx"])assert.ok(read(p).includes("domesticCampCheckoutPath"));
});
