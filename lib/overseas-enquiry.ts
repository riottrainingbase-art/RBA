// A free enquiry is not a reservation, application, contract or payment.
// Closed programmes cannot create an enquiry draft. Reopen only on documented approval.
export const overseasProgrammeState = {
  "korea-iyibs-2027": "closed",
  "korea-future-exchange": "enquiry",
  "penang-camp-planning": "enquiry",
  "taiwan-exchange-planning": "enquiry",
  "malaysia-kl-exchange": "enquiry",
  "china-haikou-2027": "enquiry",
  "usa-development-2027": "enquiry",
  "philippines-development": "enquiry",
  "guam-development": "enquiry",
  "southeast-asia-development": "enquiry",
  "hong-kong-development": "enquiry",
  "oceania-development": "enquiry",
  "uae-development": "enquiry",
  "brazil-development": "enquiry",
  "europe-development": "enquiry",
  "malaysia-winter-2026": "closed",
  "other-overseas-enquiry": "enquiry",
} as const;
export type OverseasProgrammeId = keyof typeof overseasProgrammeState;
export const overseasRoles = ["guardian","adult-player","team-representative","coach"] as const;
export const overseasAges = ["U8","U10","U12","U15","U18","adult","mixed","undecided"] as const;
export function isOverseasEnquiryOpen(id: string): id is OverseasProgrammeId {
  return Object.prototype.hasOwnProperty.call(overseasProgrammeState,id) &&
    overseasProgrammeState[id as OverseasProgrammeId] === "enquiry";
}
export type OverseasEnquiryInput = {
 programme:string; role:string; age:string; count:string; month:string; notes:string;
 adultConfirmed:boolean; alreadyEnquired:boolean; locale:string;
};
export function prepareOverseasEnquiry(input: OverseasEnquiryInput) {
 if(!isOverseasEnquiryOpen(input.programme)||!input.adultConfirmed||input.alreadyEnquired)return null;
 if(!overseasRoles.some(role=>role===input.role)||!overseasAges.some(age=>age===input.age))return null;
 if(!/^[1-9]\d{0,2}$/.test(input.count)||Number(input.count)>100)return null;
 if(input.month&&!/^20[2-9]\d-(0[1-9]|1[0-2])$/.test(input.month))return null;
 if(input.notes.length>240||!["ja","en","zh-tw","ko"].includes(input.locale))return null;
 const subject="RBA overseas enquiry | "+input.programme;
 const body=[
  "RBA INTERNATIONAL / FREE ENQUIRY (not a booking or registration)",
  "Programme: "+input.programme,
  "Role: "+input.role,
  "Age group: "+input.age,
  "Estimated participants: "+input.count,
  "Preferred month: "+(input.month||"Undecided"),
  "Preferred language: "+input.locale,
  "Notes: "+input.notes.trim(),
  "I am an adult/guardian or authorised representative. I understand this enquiry does not confirm participation or incur payment.",
  "Please reply to this email address. No passport, medical information or children's names are included."
 ].join("\n");
 return {subject,body,href:"mailto:riot.training.base@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body)};
}
