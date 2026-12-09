/** Read-only source definitions; no participant data or payment evidence is stored here. */
export const formSources=[
 {event:"unify-okinawa-2026",id:"263343989576072",label:"参加申込",kind:"application"},
 {event:"unify-okinawa-2026",id:"263343705170048",label:"共催条件確認",kind:"planning"},
 {event:"okinawa-camp-2026",id:"263210681585054",label:"参加申込・事前決済",kind:"application"},
 {event:"okinawa-camp-2026",id:"263287655128062",label:"放課後3日紹介",kind:"application"},
 {event:"okinawa-camp-2026",id:"263338332572054",label:"12/23仮予約",kind:"interest"},
 {event:"okinawa-camp-2026",id:"263347901384057",label:"参加希望",kind:"interest"},
 {event:"okinawa-camp-2026",id:"263348410253048",label:"GREAM優待希望",kind:"interest"},
 {event:"okinawa-camp-2026",id:"263348738764068",label:"放課後紹介希望",kind:"interest"},
 {event:"okinawa-camp-2026",id:"263217090103041",label:"日帰り・放課後希望",kind:"interest"},
 {event:"saga-winter-2026",id:"263273659493066",label:"佐賀正式申込",kind:"application"},
 {event:"rizehope-2027",id:"263223566035050",label:"国内チーム正式申込",kind:"application"},
 {event:"rizehope-2027",id:"263243952545057",label:"個人意向",kind:"interest"},
 {event:"rizehope-2027",id:"263325036938057",label:"海外正式相談",kind:"application"},
 {event:"rizehope-2027",id:"263221234159047",label:"海外無料意向",kind:"interest"},
 {event:"rizehope-2027",id:"263220855042046",label:"国内先行意向",kind:"interest"},
 {event:"rizehope-2027",id:"263332797608063",label:"青森希望確認",kind:"interest"},
 {event:"rizehope-2027",id:"263362176964062",label:"秋田特別招待",kind:"application"},
 {event:"aichi-2027",id:"263309066398062",label:"旧正式申込（受付停止）",kind:"legacy"},
 {event:"shizugawa-2027",id:"263298832487069",label:"無料意向",kind:"interest"},
 {event:"shizugawa-2027",id:"263300738200041",label:"旧正式申込",kind:"legacy"},
 {event:"backbone-chiba-2027",id:"263337712679063",label:"参加希望",kind:"interest"},
 {event:"chiba-league-2027",id:"263378275104055",label:"チーム事前申込",kind:"application"},
 {event:"kobe-u14-2027",id:"263188088558069",label:"関西UNITED意向",kind:"interest"},
 {event:"kobe-u14-2027",id:"263187713938065",label:"海外チーム意向",kind:"interest"},
 {event:"chiba-camp-2027",id:"263253268053052",label:"海外正式登録",kind:"application"},
 {event:"chiba-camp-2027",id:"263253227135048",label:"海外選手登録",kind:"application"},
 {event:"shinjo-2027",id:"263327163227051",label:"ND限定希望",kind:"interest"},
 {event:"tsuruoka-2027",id:"263327869538069",label:"開催条件",kind:"planning"},
 {event:"niiza-2027",id:"263327196684064",label:"開催条件",kind:"planning"},
 {event:"fukuoka-u13-2027",id:"263328018692057",label:"無料参加・協力意向",kind:"interest"},
 {event:"fukuoka-u13-2027",id:"263332316533047",label:"選手登録・前金申込",kind:"application"},
 {event:"tokyo-spring-2027",id:"263123746011043",label:"無料先行希望",kind:"interest"},
 {event:"incheon-2027",id:"263207310187047",label:"無料先行エントリー",kind:"interest"},
] as const;
export const formKindLabels={application:"申込・相談原本",interest:"希望・仮受付",planning:"主催者条件確認",legacy:"旧受付経路"} as const;
export type FormRead={id:string;event:string;label:string;kind:keyof typeof formKindLabels;active:number|null;other:number|null;status:"verified"|"not_configured"|"account_unverified"|"incomplete"};
/** Enforce exact form identity and unique submission IDs. Do not sum multiple forms as persons. */
export function countFormRows(formId:string,rows:readonly unknown[]){
 const ids=new Set<string>();let active=0,other=0;
 for(const raw of rows){
  if(!raw||typeof raw!=="object")throw Error("invalid row");
  const r=raw as {id?:unknown;form_id?:unknown;status?:unknown};
  if(typeof r.id!=="string"||!/^\d+$/.test(r.id)||r.form_id!==formId||ids.has(r.id)||typeof r.status!=="string"||!r.status)throw Error("invalid or duplicate submission");
  ids.add(r.id);
  if(r.status==="ACTIVE")active++;else other++;
 }
 return {active,other};
}
export function yen(value:unknown):number|null{
 if(typeof value==="string"&&/^-?\d+$/.test(value))value=Number(value);
 return typeof value==="number"&&Number.isSafeInteger(value)?value:null;
}
export function budgetProfit(revenue:unknown,cost:unknown){
 const r=yen(revenue),c=yen(cost);
 return r!==null&&c!==null&&r>=0&&c>=0&&Number.isSafeInteger(r-c)?r-c:null;
}
/** A recorded cost of zero is not evidence of complete cost collection. */
export function costCoverage(costRows:number|null){
 return costRows===null?"未確認":costRows===0?"明細未登録":"明細あり・網羅性未確認";
}
export function sourceStates(rows:readonly Record<string,unknown>[],field:string){
 const states:Record<string,number>={};
 for(const row of rows){const s=typeof row[field]==="string"&&/^[a-zA-Z0-9_-]{1,64}$/.test(row[field] as string)?String(row[field]):"unknown";states[s]=(states[s]||0)+1;}
 return states;
}
