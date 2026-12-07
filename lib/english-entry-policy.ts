// English presentation only. Authoritative programme pages retain payment and eligibility gates.
export type EnglishEntryState="information"|"enquiry"|"registration"|"partner"|"closed";
type EntryPolicy={state:EnglishEntryState;href?:string;label:string;note:string;language?:"Japanese"};
export const englishEntryPolicy:Record<string,EntryPolicy>={
 "taipei-dec2026":{state:"partner",href:"/events/taipei-development-clinic-2026",label:"Check with SPARTANS",note:"The local organiser handles registration and payment."},
 "okinawa-unify-dec21":{state:"registration",href:"/events/okinawa-unify-clinic-2026-12-21#entry",label:"Registration & payment",note:"One registration and payment per player; the final entry page is in Japanese."},
 "okinawa-december-camp":{state:"enquiry",href:"/ja/events/okinawa-international-camp-2026/apply",label:"Check camp options",note:"Check day-pass, residential and eligibility conditions before paying.",language:"Japanese"},
 "fukuoka-dec27-2026":{state:"information",label:"Registration not announced",note:"Co-hosted with Five Stars Academy. Public registration and payment have not opened."},
 "saga-winter-2026":{state:"registration",href:"/ja/saga#entry",label:"Choose a plan & apply",note:"Check the official plan selector for the current payment method. Do not submit or pay twice.",language:"Japanese"},
 "saga-winter-day2-2026":{state:"registration",href:"/ja/saga#entry",label:"Choose a plan & apply",note:"Check the official plan selector for the current payment method. Do not submit or pay twice.",language:"Japanese"},
 "kobe-guam-u14-2027":{state:"enquiry",href:"/events/kobe-boys-u14-exchange-2027",label:"Register interest",note:"Free enquiry; venue and competition arrangements are not final."},
 "jan16-17-clinic-hold":{state:"information",label:"Dates provisional",note:"No formal registration or payment."},
 "chiba-development-league-2027-01-24":{state:"enquiry",href:"/events/chiba-development-league-2027-01-24",label:"Apply for a team place",note:"Free team application; payment follows organiser approval."},
 "korea-iyibs-2027":{state:"information",label:"Trip under consideration",note:"Participation and travel arrangements are not confirmed. No payment."},
 "shizugawa-2027":{state:"enquiry",href:"/ja/events/shizugawa-united-2027",label:"Check eligibility & entry",note:"Confirm current venue, registration status and prepayment conditions.",language:"Japanese"},
 "backbone-chiba-2027":{state:"enquiry",href:"/ja/events/backbone-chiba-2027-round1",label:"Check registration status",note:"Free interest registration only until paid entry opens.",language:"Japanese"},
 "aichi-2027":{state:"registration",href:"/ja/events/aichi-clinic-2027/apply",label:"Choose a plan & apply",note:"Check the current price and registration status on the official page.",language:"Japanese"},
 "rizehope-2027":{state:"enquiry",href:"/international/rizehope-japan-2027",label:"Overseas team enquiry",note:"Free overseas enquiry; written approval and a quotation before payment. Japan-based teams and individuals follow separate eligibility rules."},
 "chiba-camp-2027":{state:"registration",href:"/events/chiba-development-camp-2027#registration",label:"Register for the camp",note:"Submit the guardian application first, then pay for the matching USD plan once. Travel is separate."},
 "nikaho-2027":{state:"information",label:"Local organiser to announce",note:"No payment is taken by RBA."},
 "fukuoka-u13-2027":{state:"enquiry",href:"/ja/my-homecourt/fukuoka-u13-2027",label:"Register interest",note:"Free interest registration; no participation or travel guarantee.",language:"Japanese"},
 "sendai-u15":{state:"enquiry",href:"/ja/u15-skill-up",label:"Ask about school places",note:"Free enquiry; confirm dates, availability and contract before paying.",language:"Japanese"}
};
export function resolveEnglishEntry(id:string,infoOnly=false,closed=false):EntryPolicy{
 const p=Object.hasOwn(englishEntryPolicy,id)?englishEntryPolicy[id]:undefined;
 if(closed)return {state:"closed",label:"Registration closed",note:"Already registered or paid? Contact RBA for assistance."};
 if(infoOnly)return {state:"information",label:p?.state==="information"?p.label:"Information only",note:p?.state==="information"?p.note:"Registration or payment is not available through this listing."};
 return p??{state:"information",label:"Check with RBA",note:"Contact RBA to confirm the current programme conditions."};
}
export const englishStateLabel:Record<EnglishEntryState,string>={registration:"Registration details",enquiry:"Enquiry / approval first",partner:"Local organiser",information:"Information only",closed:"Closed"};
