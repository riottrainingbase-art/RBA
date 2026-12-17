"use client";
import {useState} from "react";
import {estimateGuestBudget} from "@/lib/accommodation-economics";
export function AccommodationBudget({ja}:{ja:boolean}) {
 const [people,setPeople]=useState("30"),[nights,setNights]=useState("2"),[rate,setRate]=useState("4500");
 const result=[people,nights,rate].every(v=>v.trim()!=="")?estimateGuestBudget(Number(people),Number(nights),Number(rate)):null;
 const fields=[{label:ja?"人数":"Travellers",value:people,set:setPeople,min:1,max:1000},{label:ja?"泊数":"Nights",value:nights,set:setNights,min:1,max:30},{label:ja?"一人一泊の仮予算（円）":"Your assumed budget per person/night (JPY)",value:rate,set:setRate,min:0,max:100000}];
 return <section style={{background:"#fff",padding:24,border:"1px solid #d7dbdd"}}><h2>{ja?"宿泊予算シミュレーター":"Accommodation budget calculator"}</h2><p>{ja?"入力値による概算。施設の見積・販売価格ではありません。":"Your own planning assumptions, not a supplier quotation or a selling price."}</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16}}>{fields.map(f=><label key={f.label} style={{display:"grid",gap:6,fontWeight:600}}>{f.label}<input type="number" min={f.min} max={f.max} step={1} value={f.value} onChange={e=>f.set(e.target.value)} style={{border:"1px solid #8495a5",padding:10,width:"100%"}}/></label>)}</div><p role="status" style={{fontSize:22,fontWeight:700}}>{result?`${ja?"仮予算":"Planning total"}: ¥${result.total.toLocaleString()} (${result.personNights} ${ja?"人泊":"person-nights"})`:ja?"有効な整数を入力してください。":"Enter valid whole numbers."}</p><p>{ja?"大会参加費、交通、食事、税・追加費用は別途確認。予約・支払いはできません。":"Event fees, transport, meals, taxes and extras must be confirmed separately. No booking or payment."}</p></section>;
}
