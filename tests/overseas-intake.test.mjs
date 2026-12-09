import test from "node:test";
import assert from "node:assert/strict";
import {validateOverseasIntake,reviewOverseasQuote,reviewOverseasEconomics,overseasConsentVersion} from "../lib/overseas-intake.ts";
const v={programme:"penang-camp-planning",role:"guardian",age:"U12",count:2,month:"2027-07",locale:"ja",adultConfirmed:true,alreadyEnquired:false,consentVersion:overseasConsentVersion};
test("native intake validates minimal fields and rejects closed programme, PII fields and duplicates",()=>{
 assert.ok(validateOverseasIntake(v));
 for(const patch of [{programme:"korea-iyibs-2027"},{programme:"__proto__"},{adultConfirmed:false},{alreadyEnquired:true},{consentVersion:"old"},{count:101},{count:"2"},{email:"x@example.invalid"},{notes:"sensitive"},{month:"2027-13"},{locale:"xx"}])assert.equal(validateOverseasIntake({...v,...patch}),null);
});
test("quote review fails closed if any evidence is missing; rounds half in yen only",()=>{
 const q={programme:v.programme,approved:true,host:true,dates:true,venue:true,eligibility:true,capacity:true,supervision:true,safeguarding:true,emergency:true,insurance:true,travelContract:true,writtenTerms:true,consent:true,existingPaymentsReconciled:true,quoteVersion:"fixture",totalJpy:50001};
 assert.deepEqual(reviewOverseasQuote(q),{eligible:true,totalJpy:50001,depositJpy:25001,balanceJpy:25000,quoteVersion:"fixture"});
 for(const k of Object.keys(q).filter(k=>typeof q[k]==="boolean"))assert.equal(reviewOverseasQuote({...q,[k]:false}).eligible,false,k);
 for(const p of [{programme:"korea-iyibs-2027"},{programme:"other-overseas-enquiry"},{programme:"europe-development"},{totalJpy:0},{totalJpy:1},{totalJpy:1.5},{quoteVersion:""}])assert.equal(reviewOverseasQuote({...q,...p}).eligible,false);
});

test("closed Malaysia winter and IYIBS are never native intake or quote eligible",()=>{for(const programme of ["malaysia-winter-2026","korea-iyibs-2027"])assert.equal(validateOverseasIntake({...v,programme}),null);});

const economics={programme:"china-haikou-2027",minimum:10,capacity:15,plannedPlayers:12,rbaFeeJpy:66000,fixedCostsJpy:0,staffCostsJpy:150000,staffTravelJpy:100000,variableCostPerPlayerJpy:5000,contingencyJpy:50000,receivedSponsorJpy:0,verifiedNetRbaReceiptsJpy:0,paymentFeeBps:360,targetMarginBps:4000};
test("overseas economics: minimum, target and capacity, cash coverage and no authorization",()=>{
 const out=reviewOverseasEconomics(economics);
 assert.equal(out.calculable,true);
 assert.deepEqual(out.rows.map(r=>r.players),[10,12,15]);
 assert.equal(out.planned.rbaServiceRevenueJpy,792000);
 assert.equal(out.planned.costJpy,360000);
 assert.equal(out.planned.processingJpy,28512);
 assert.equal(out.planned.profitJpy,403488);
 assert.equal(out.planned.depositPerPlayerJpy,33000);
 assert.equal(out.cashCoverageGapJpy,360000);
 assert.equal(out.paymentAuthorized,false);
});
test("unknown costs or cash cannot silently become zero and closed programmes cannot be evaluated",()=>{
 for(const patch of [{staffTravelJpy:null},{verifiedNetRbaReceiptsJpy:null},{receivedSponsorJpy:null},{plannedPlayers:9},{paymentFeeBps:7000},{programme:"malaysia-winter-2026"}]){
 assert.equal(reviewOverseasEconomics({...economics,...patch}).calculable,false);
 }
});
test("cash coverage uses reconciled net receipts and banked sponsorship only",()=>{
 const out=reviewOverseasEconomics({...economics,verifiedNetRbaReceiptsJpy:200000,receivedSponsorJpy:50000});
 assert.equal(out.cashCoverageGapJpy,110000);
 assert.equal(out.planned.totalRevenueJpy,842000);
 assert.equal(out.paymentAuthorized,false);
});

test("generic enquiries are not eligible for a revenue quote, and fee rounding preserves target",()=>{
 assert.equal(reviewOverseasEconomics({...economics,programme:"other-overseas-enquiry"}).calculable,false);
 const out=reviewOverseasEconomics({...economics,plannedPlayers:10,paymentFeeBps:361,targetMarginBps:4000});
 assert.equal(out.calculable,true);
 const recalculated=reviewOverseasEconomics({...economics,plannedPlayers:10,paymentFeeBps:361,targetMarginBps:4000,rbaFeeJpy:out.planned.minimumPriceJpy});
 assert.equal(recalculated.calculable,true);
 assert.ok(recalculated.planned.marginBps>=4000);
});
