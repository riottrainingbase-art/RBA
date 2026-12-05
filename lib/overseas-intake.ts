import { isOverseasEnquiryOpen, overseasRoles, overseasAges } from "./overseas-enquiry.ts";
export const overseasConsentVersion = "overseas-interest-2026-12-05-v1";
export function validateOverseasIntake(value:unknown){
 if(!value||typeof value!=="object"||Array.isArray(value))return null;
 const d=value as Record<string,unknown>;
 const keys=["programme","role","age","count","month","locale","adultConfirmed","alreadyEnquired","consentVersion"];
 if(Object.keys(d).some(k=>!keys.includes(k)))return null;
 if(typeof d.programme!=="string"||!isOverseasEnquiryOpen(d.programme))return null;
 if(!overseasRoles.some(r=>r===d.role)||!overseasAges.some(a=>a===d.age))return null;
 if(typeof d.count!=="number"||!Number.isInteger(d.count)||d.count<1||d.count>100)return null;
 if(typeof d.month!=="string"||(d.month!==""&&!/^20[2-9]\d-(0[1-9]|1[0-2])$/.test(d.month)))return null;
 if(typeof d.locale!=="string"||!["ja","en","zh-tw","ko"].includes(d.locale))return null;
 if(d.adultConfirmed!==true||d.alreadyEnquired!==false||d.consentVersion!==overseasConsentVersion)return null;
 return {programme:d.programme,role:String(d.role),age:String(d.age),count:d.count,month:d.month,locale:d.locale,consentVersion:overseasConsentVersion};
}
// Pure review policy. No payment link, financial operation, or permission grant.
export type OverseasQuoteEvidence={
 programme:string; approved:boolean; host:boolean; dates:boolean; venue:boolean; eligibility:boolean;
 capacity:boolean; supervision:boolean; safeguarding:boolean; emergency:boolean; insurance:boolean;
 travelContract:boolean; writtenTerms:boolean; consent:boolean; existingPaymentsReconciled:boolean;
 quoteVersion:string; totalJpy:number;
};
export function reviewOverseasQuote(q:OverseasQuoteEvidence){
 const gates=["approved","host","dates","venue","eligibility","capacity","supervision","safeguarding","emergency","insurance","travelContract","writtenTerms","consent","existingPaymentsReconciled"] as const;
 const missing:string[]=gates.filter(k=>q[k]!==true);
 if(!["penang-camp-planning","china-haikou-2027","usa-development-2027"].includes(q.programme)||!isOverseasEnquiryOpen(q.programme))missing.push("programme");
 if(!q.quoteVersion?.trim())missing.push("quoteVersion");
 if(!Number.isSafeInteger(q.totalJpy)||q.totalJpy<=0||q.totalJpy>10000000)missing.push("totalJpy");
 if(missing.length)return {eligible:false as const,missing};
 const depositJpy=Math.ceil(q.totalJpy/2);
 return {eligible:true as const,totalJpy:q.totalJpy,depositJpy,balanceJpy:q.totalJpy-depositJpy,quoteVersion:q.quoteVersion};
}
