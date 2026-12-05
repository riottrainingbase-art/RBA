import test from "node:test";
import assert from "node:assert/strict";
import {validateOverseasIntake,reviewOverseasQuote,overseasConsentVersion} from "../lib/overseas-intake.ts";
const v={programme:"penang-camp-planning",role:"guardian",age:"U12",count:2,month:"2027-07",locale:"ja",adultConfirmed:true,alreadyEnquired:false,consentVersion:overseasConsentVersion};
test("native intake validates minimal fields and rejects closed programme, PII fields and duplicates",()=>{
 assert.ok(validateOverseasIntake(v));
 for(const patch of [{programme:"korea-iyibs-2027"},{programme:"__proto__"},{adultConfirmed:false},{alreadyEnquired:true},{consentVersion:"old"},{count:101},{count:"2"},{email:"x@example.invalid"},{notes:"sensitive"},{month:"2027-13"},{locale:"xx"}])assert.equal(validateOverseasIntake({...v,...patch}),null);
});
test("quote review fails closed if any evidence is missing; rounds half in yen only",()=>{
 const q={programme:v.programme,approved:true,host:true,dates:true,venue:true,eligibility:true,capacity:true,supervision:true,safeguarding:true,emergency:true,insurance:true,travelContract:true,writtenTerms:true,consent:true,existingPaymentsReconciled:true,quoteVersion:"fixture",totalJpy:50001};
 assert.deepEqual(reviewOverseasQuote(q),{eligible:true,totalJpy:50001,depositJpy:25001,balanceJpy:25000,quoteVersion:"fixture"});
 for(const k of Object.keys(q).filter(k=>typeof q[k]==="boolean"))assert.equal(reviewOverseasQuote({...q,[k]:false}).eligible,false,k);
 for(const p of [{programme:"korea-iyibs-2027"},{programme:"other-overseas-enquiry"},{programme:"europe-development"},{totalJpy:0},{totalJpy:1.5},{quoteVersion:""}])assert.equal(reviewOverseasQuote({...q,...p}).eligible,false);
});

test("closed Malaysia winter and IYIBS are never native intake or quote eligible",()=>{for(const programme of ["malaysia-winter-2026","korea-iyibs-2027"])assert.equal(validateOverseasIntake({...v,programme}),null);});
