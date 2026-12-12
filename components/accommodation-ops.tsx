"use client";
import {useState} from "react";
import {calculateAccommodation} from "@/lib/accommodation-economics";

const defaults={people:45,nights:2,supplierPerNight:3000,customerPerNight:4500,travelCompanyFeePerNight:300,contractedRbaRewardPerNight:0,staffCost:30000,contingency:10000,otherCosts:0};
const labels:Record<keyof typeof defaults,string>={people:"人数（仮）",nights:"泊数",supplierPerNight:"施設単価",customerPerNight:"顧客予算単価",travelCompanyFeePerNight:"旅行会社手数料単価",contractedRbaRewardPerNight:"RBA契約報酬単価（未確認は0）",staffCost:"人件費",contingency:"予備費",otherCosts:"その他費用・税・決済費"};
export function AccommodationOps(){
 const [values,setValues]=useState(defaults);
 let result:ReturnType<typeof calculateAccommodation>|null=null;
 try{result=calculateAccommodation({...values,seller:"travel-company",legalApproved:false,contractApproved:false,quoteConfirmed:false,safetyApproved:false,representativeApproved:false});}catch{/* invalid input */}
 return <section style={{padding:24,maxWidth:1050,margin:"24px auto",border:"1px solid #b7c2ca"}}><h2>宿泊部門｜内部採算試算</h2><p>全額仮定。旅行会社が販売主体。未契約報酬は0円。法務・契約・予約・課金は停止中。入力は保存されません。</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}}>{(Object.keys(defaults) as (keyof typeof defaults)[]).map(key=><label key={key} style={{display:"grid",gap:5}}>{labels[key]}<input type="number" min={0} step={1} value={values[key]} onChange={e=>setValues(v=>({...v,[key]:e.target.valueAsNumber}))} style={{border:"1px solid #8b9ba9",padding:8}}/></label>)}</div>{result?<dl style={{display:"grid",gap:10}}>{[["顧客総予算（RBA売上ではない）",result.grossCustomerBudget],["施設原価",result.supplierCost],["手数料控除後の理論差額",result.illustrativeSpread],["RBA契約報酬（見込み）",result.proposedRbaRevenue],["RBA直接経費",result.directCosts],["RBA利益（見込み）",result.projectedRbaProfit]].map(([label,num])=><div key={label}><dt>{label}</dt><dd style={{fontWeight:700}}>¥{Number(num).toLocaleString()}</dd></div>)}</dl>:<p>入力値を確認してください。</p>}<strong>HOLD — 販売・予約・決済不可</strong></section>;
}
