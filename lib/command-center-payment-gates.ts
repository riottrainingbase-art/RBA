/** Read-only link configuration checks, not authorization or participant capacity. No private IDs in output. */
export type LinkEvidence={event:string;plan:string;form:string;audience:string;stage:string;tier:string;active:boolean;live:boolean;limit:number|null;count:number|null;required:string[];amount:number|null;currency:string|null;quantity:number|null;oneTime:boolean;taxInclusive:boolean;complete:boolean};
const sagaPrices:Record<string,number>={am:5500,pm:5500,evening:4400,daytime:9900,full:12100,day2am:5500,day2pm:5500,day2full:9900,bothdaytime:18700,bothfull:20900};
export const hostedEvents=["rba_saga_fukuoka_winter_2026","saga_fukuoka_2days_2026","rizehope_japan_2027","shinjo-2027-02-14","backbone_chiba_2027_round1","backbone_chiba_2027","rba_aichi_clinic_2027"] as const;
export function hostedGroup(x:LinkEvidence):string{
 if(x.event==="saga_fukuoka_2days_2026")return "佐賀・旧リンク";
 if(x.event==="rba_saga_fukuoka_winter_2026")return "佐賀・"+(Object.hasOwn(sagaPrices,x.plan)||x.plan==="pm_day2pm"?x.plan:"その他");
 if(x.event==="rizehope_japan_2027"){
  if(x.audience==="united_individual")return "RIZEHOPE・旧個人";
  if(x.stage==="balance")return "RIZEHOPE・残金";
  if(x.form==="263223566035050"&&x.audience==="domestic_u12_team"&&x.stage==="deposit")return "RIZEHOPE・国内通常前金";
  return "RIZEHOPE・別途個別条件";
 }
 if(x.event==="shinjo-2027-02-14")return "新庄・"+(x.plan==="am"||x.plan==="pm"?x.plan:"その他");
 if(x.event==="rba_aichi_clinic_2027")return "愛知・"+(["am","pm","full"].includes(x.plan)?x.plan:"その他");
 return "千葉・BACKBONE";
}
export function inspectHostedLink(x:LinkEvidence,now:number){
 const group=hostedGroup(x);const issues:string[]=[];
 const validQuota=Number.isSafeInteger(x.limit)&&Number.isSafeInteger(x.count)&&x.limit!>0&&x.count!>=0&&x.count!<=x.limit!;
 const fields=(...keys:string[])=>keys.every(k=>x.required.includes(k));
 const price=(...amounts:number[])=>x.complete&&x.currency==="jpy"&&x.quantity===1&&x.oneTime&&x.taxInclusive&&x.amount!==null&&amounts.includes(x.amount);
 if(!x.live)issues.push("本番状態不一致");
 if(!x.complete)issues.push("明細未取得");
 if(x.active&&!validQuota)issues.push("上限・完了数未確認");
 if(x.active&&validQuota&&x.count===x.limit)issues.push("リンク上限到達");
 if(x.event==="saga_fukuoka_2days_2026"||group==="RIZEHOPE・旧個人"||group==="RIZEHOPE・残金"){
  if(x.active)issues.push("旧経路／個別承認前の残金が有効");
 }else if(x.event==="rba_saga_fukuoka_winter_2026"){
  const regular=sagaPrices[x.plan];
  if(x.plan==="pm_day2pm"){
   if(!price(9000)||x.limit!==1)issues.push("個別プラン価格・上限不一致");
  }else if(!Object.hasOwn(sagaPrices,x.plan)||!(x.limit===5?price(regular):x.limit===1&&price(regular,regular-1000)))issues.push("佐賀価格・上限不一致");
  if(!fields("applicationref","playername","applicationconsent"))issues.push("申込番号・選手・同意必須欄不一致");
  if(x.active&&x.limit===1&&now>=Date.parse("2026-12-21T00:00:00+09:00"))issues.push("早割専用経路の期限確認");
 }else if(group==="RIZEHOPE・国内通常前金"){
  if(!price(33000)||x.limit!==10)issues.push("国内前金価格・上限不一致");
  if(!fields("applicationref","teamname","termsack"))issues.push("受付番号・同意必須欄不一致");
 }else if(group==="RIZEHOPE・別途個別条件"){
  issues.push("書面条件・共通10チーム枠の個別確認");
 }else if(x.event==="shinjo-2027-02-14"){
  if(!price(3850)||x.limit!==1||!["am","pm"].includes(x.plan))issues.push("新庄個別価格・上限不一致");
  if(!fields("applicationref","playername","guardianconsent"))issues.push("新庄必須欄不一致");
 }else if(x.event==="rba_aichi_clinic_2027"){
  const full=x.plan==="full";const quota=full?30:10;
  if(!["am","pm","full"].includes(x.plan)||x.tier!=="early"||!price(full?11000:6600)||x.limit!==quota)issues.push("愛知早割価格・既存上限不一致");
  if(!fields("guardian","player","grade"))issues.push("愛知本人情報必須欄不一致");
  issues.push("規約同意・受付IDの独立照合が必要");
  if(x.active&&now>=Date.parse("2027-02-01T00:00:00+09:00"))issues.push("早割期限経過後の有効リンク");
 }else{
  if(!price(6600)||x.limit!==60)issues.push("千葉価格・上限不一致");
  if(!fields("registrationid","playername","guardianconsent"))issues.push("千葉必須欄不一致");
 }
 return {group,active:x.active,amount:x.complete?x.amount:null,limit:validQuota?x.limit:null,count:validQuota?x.count:null,issues};
}
export function aggregateHostedLinks(rows:LinkEvidence[],now:number){
 const out=new Map<string,{group:string;links:number;active:number;issues:Record<string,number>;amounts:number[];completed:number|null;limit:number|null}>();
 for(const row of rows){
  const x=inspectHostedLink(row,now);const g=out.get(x.group)??{group:x.group,links:0,active:0,issues:{},amounts:[],completed:0,limit:0};
  g.links++;if(x.active)g.active++;
  for(const issue of x.issues)g.issues[issue]=(g.issues[issue]??0)+1;
  if(x.amount!==null&&!g.amounts.includes(x.amount))g.amounts.push(x.amount);
  g.completed=g.completed===null||x.count===null?null:g.completed+x.count;
  g.limit=g.limit===null||x.limit===null?null:g.limit+x.limit;
  out.set(x.group,g);
 }
 return [...out.values()].sort((a,b)=>a.group.localeCompare(b.group,"ja"));
}
