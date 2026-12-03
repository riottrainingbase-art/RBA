// Public roster: add a person only after confirming their name, qualifications,
 // role, photo rights and consent. Unpublished entries are never rendered.
export type RTBStaff = { id:string; name:string; roman:string; role:string; credentials:readonly string[]; biography:string; photo?:string; photoAlt?:string; published:boolean };
export const rtbStaff: readonly RTBStaff[] = [
  { id:"masato-nishio", name:"西尾 優人", roman:"MASATO NISHIO", role:"代表 / S&Cコーチ", credentials:["NSCA-CPT"], biography:"Riot Training Base代表、Riot Basketball Academy主宰。競技理解と身体能力開発を結びつけ、評価とプログラム設計、指導基準の整備を担います。", photo:"/media/founder/masato-nishio-on-court.webp", photoAlt:"コートでの指導風景", published:true },
];
