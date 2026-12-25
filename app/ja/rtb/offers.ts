// Public planning catalog. Existing contracted prices are never overwritten.
// 2026-12-25 decisions (representative approval): ATHLETE ASSESSMENT ¥6,600 was
// formalised as a real price (proposal P-B). The unapproved draft prices for
// personal / remote / team monthly plans (proposal P-C) were withdrawn from
// this catalog entirely — those services are quoted individually
// (status:"quote", amount:null) after the content is fixed.
import {rtbForms} from "./catalog";
export type RtbGroup = "assessment"|"athlete"|"personal"|"remote"|"team";
export type RtbOffer = {id:string;group:RtbGroup;name:string;amount:number|null;cadence:"once"|"month";duration:string;frequency:string;detail:string;form:keyof typeof rtbForms;status:"existing"|"planned"|"quote";from?:boolean;focus?:boolean};
export const rtbGroups:readonly {id:RtbGroup;english:string;title:string;intro:string}[]=[
 {id:"assessment",english:"INITIAL ASSESSMENT",title:"初回相談・評価",intro:"現在の状態と目標を理解するための入口。入会は必須ではありません。"},
 {id:"athlete",english:"ATHLETE DEVELOPMENT",title:"育成年代の少人数S&C",intro:"U12・U15・U18。60分、最大4名を想定。発育・経験・練習量に合わせて指導します。"},
 {id:"personal",english:"PERSONAL PERFORMANCE",title:"マンツーマン指導",intro:"バスケットボール選手の個別指導（他競技の選手も同じ目的で可）。60分の個別指導、負荷調整、実施記録と見直し。"},
 {id:"remote",english:"REMOTE COACHING",title:"全国のバスケ選手への遠隔指導",intro:"動画教材の販売ではなく、コーチによる確認・プログラム調整を提供する設計です。"},
 {id:"team",english:"TEAM PERFORMANCE",title:"学校・クラブチーム",intro:"現在のチーム活動を尊重し、S&C計画と指導者の実践を支援します。訪問交通・宿泊費は別途見積。"}
];
export const rtbOffers:readonly RtbOffer[]=[
 {id:"intro",group:"assessment",name:"INTRO 15",amount:0,cadence:"once",duration:"15分",frequency:"1回",detail:"目的の相談・施設見学。身体評価やトレーニングは含みません。",form:"intro",status:"existing"},
 {id:"athlete-assessment",group:"assessment",name:"ATHLETE ASSESSMENT",amount:6600,cadence:"once",duration:"60分",frequency:"1回",detail:"運動歴・競技環境・基本動作と実施可能な測定から方針を整理。",form:"assessment",status:"existing"},
 {id:"move-check",group:"assessment",name:"MOVE CHECK 90",amount:11000,cadence:"once",duration:"90分",frequency:"1回",detail:"身体評価・個別指導・今後の身体づくりの方針。予約・契約条件確定後に個別の決済方法をご案内。",form:"move",status:"existing"},
 {id:"athlete-2",group:"athlete",name:"月2回",amount:7700,cadence:"month",duration:"60分／回",frequency:"月2回",detail:"まずは競技の練習と両立できる回数から。",form:"small",status:"existing"},
 {id:"athlete-4",group:"athlete",name:"月4回",amount:13200,cadence:"month",duration:"60分／回",frequency:"月4回",detail:"筋力・加速・減速・着地・ジャンプを計画的に指導。",form:"small",status:"existing",focus:true},
 {id:"athlete-8",group:"athlete",name:"月8回",amount:24200,cadence:"month",duration:"60分／回",frequency:"月8回",detail:"練習量と回復を見て、無理のない回数をご提案します。",form:"small",status:"existing"},
 {id:"personal-visit",group:"personal",name:"ビジター",amount:null,cadence:"once",duration:"60分",frequency:"1回",detail:"単発のマンツーマン指導。料金は内容確定後に個別にご案内します。",form:"assessment",status:"quote"},
 {id:"personal-2",group:"personal",name:"月2回",amount:null,cadence:"month",duration:"60分／回",frequency:"月2回",detail:"定期指導と個別プログラム。料金は内容確定後に個別にご案内します。",form:"assessment",status:"quote"},
 {id:"personal-4",group:"personal",name:"月4回",amount:null,cadence:"month",duration:"60分／回",frequency:"月4回",detail:"定期指導、負荷調整、実施記録と見直し。料金は内容確定後に個別にご案内します。",form:"assessment",status:"quote",focus:true},
 {id:"personal-8",group:"personal",name:"月8回",amount:null,cadence:"month",duration:"60分／回",frequency:"月8回",detail:"目標・回復状況に応じた高頻度の個別指導。料金は内容確定後に個別にご案内します。",form:"assessment",status:"quote"},
 {id:"performance-review",group:"remote",name:"RTB PERFORMANCE",amount:8800,cadence:"month",duration:"オンライン面談20分を想定",frequency:"月1回の確認",detail:"既存プログラムの調整・トレーニング記録の確認。",form:"member",status:"existing"},
 {id:"remote-performance",group:"remote",name:"REMOTE PERFORMANCE",amount:null,cadence:"month",duration:"オンライン面談30分",frequency:"月1回面談・月2回動画確認",detail:"個別プログラム、月次更新、競技日程に合わせた調整。料金は内容確定後に個別にご案内します。",form:"assessment",status:"quote",focus:true},
 {id:"remote-elite",group:"remote",name:"REMOTE ELITE",amount:null,cadence:"month",duration:"オンライン面談各30分",frequency:"月2回面談・月4回動画確認",detail:"週次の実施状況確認・個別プログラム・定期評価。定員制を想定。料金は内容確定後に個別にご案内します。",form:"assessment",status:"quote"},
 {id:"team-check",group:"team",name:"TEAM MOVEMENT CHECK",amount:16500,cadence:"once",duration:"60分",frequency:"1回",detail:"初回の動作確認とウォームアップ提案。",form:"team",status:"existing"},
 {id:"team-session",group:"team",name:"TEAM SESSION",amount:null,cadence:"once",duration:"90分",frequency:"1回",detail:"訪問S&C指導。料金は内容確定後に個別にご案内します。",form:"team",status:"quote"},
 {id:"team-remote",group:"team",name:"TEAM REMOTE",amount:null,cadence:"month",duration:"個別に設定",frequency:"月次確認",detail:"チーム専用計画・指導者サポート・月次レビュー。料金は内容確定後に個別にご案内します。",form:"team",status:"quote",focus:true},
 {id:"team-hybrid",group:"team",name:"TEAM HYBRID",amount:null,cadence:"month",duration:"個別に設定",frequency:"月1回訪問＋オンライン",detail:"オンライン支援と現地指導。料金は内容確定後に個別にご案内します。",form:"team",status:"quote"},
 {id:"team-partnership",group:"team",name:"TEAM PARTNERSHIP",amount:null,cadence:"month",duration:"個別に設定",frequency:"複数回訪問・年間計画",detail:"継続的な外部S&C支援。内容と訪問回数に応じて見積。",form:"team",status:"quote"},
];
export function findRtbOffer(id:unknown){return typeof id==="string"?rtbOffers.find(p=>p.id===id):undefined;}
export function rtbOfferPrice(p:RtbOffer){return p.amount===null?"個別見積":p.amount===0?"無料":p.amount.toLocaleString("ja-JP")+"円"+(p.from?"〜":"")+(p.cadence==="month"?"／月":"")+"（税込"+(p.status==="planned"?"・予定":"")+"）";}
export function offerIntake(p:RtbOffer){return rtbForms[p.form];}
