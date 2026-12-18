"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- official forms are existing external or internal entry routes. */
import { useState } from 'react';
import { unitedCalendar, unitedMonths, eventsInMonth, eventsOnDay, actionFor, type UnitedProgramme } from '../lib/united-calendar-2027';
const categories = ['すべて','個人交流','育成合宿','チーム受入','海外研修'] as const;
const tones = {'参加意向':'bg-blue-100 text-blue-950','条件調整':'bg-amber-100 text-amber-950','構想':'bg-slate-100 text-slate-800','中止':'bg-red-100 text-red-950'};
function EventCard({event,today}:{event:UnitedProgramme;today:string}) {
 const action=actionFor(event,today);
 return <article id={'united-event-'+event.id} className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-4">
  <div className="flex flex-wrap items-center gap-2"><span className={'rounded px-2 py-1 text-xs font-bold '+tones[event.state]}>{event.state==='参加意向'&&event.start&&today>=event.start?'日程経過・案内確認':event.state==='参加意向'?'参加意向・条件未確定':event.state}</span><span className="text-xs text-slate-600">{event.category}</span></div>
  <p className="mt-2 text-sm font-bold text-slate-600">{event.period} ｜ {event.area}</p><h3 className="mt-1 text-lg font-black text-[#10233f]">{event.title}</h3><p className="mt-2 text-sm">対象：{event.audience}</p><p className="mt-1 text-sm font-bold">費用：{event.fee}</p><p className="mt-2 text-sm leading-relaxed text-slate-700">{event.note}</p>
  {action&&<a href={action.href} className="mt-3 inline-flex min-h-11 items-center rounded bg-[#2454D8] px-4 py-2 text-sm font-bold text-white no-underline">{action.label} →</a>}
 </article>;
}
export function UnitedMemberCalendar(){
 const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const [month,setMonth]=useState(unitedMonths.includes(today.slice(0,7))?today.slice(0,7):unitedMonths[0]);
 const [category,setCategory]=useState<(typeof categories)[number]>('すべて');
 const [day,setDay]=useState<string|null>(null);
 const selected=unitedCalendar.filter(e=>category==='すべて'||e.category===category);
 const monthly=eventsInMonth(month,selected);
 const shown=day?eventsOnDay(day,selected):monthly;
 const [y,m]=month.split('-').map(Number);const offset=new Date(Date.UTC(y,m-1,1)).getUTCDay();const n=new Date(Date.UTC(y,m,0)).getUTCDate();const cells=Math.ceil((offset+n)/7)*7;
 return <section id="united-calendar" className="member-section space-y-4" aria-labelledby="united-calendar-heading">
  <div><p className="text-xs font-black tracking-widest text-[#2454D8]">RBA UNITED / 2027</p><h2 id="united-calendar-heading" className="mt-1 text-2xl font-black text-[#10233f]">国際交流・大会・合宿カレンダー</h2><p className="mt-2 text-sm leading-relaxed text-slate-700">所属チームを続けながら、次の挑戦を探す。チーム予定とは別の企画カレンダーです。色付きの日は予定候補であり、開催・参加・支払いの確定ではありません。</p></div>
  <div className="flex flex-wrap gap-2" aria-label="企画の種類">{categories.map(c=><button key={c} type="button" aria-pressed={category===c} onClick={()=>{setCategory(c);setDay(null)}} className={'min-h-11 rounded border px-3 text-sm font-bold '+(category===c?'border-[#2454D8] bg-[#2454D8] text-white':'border-slate-300 bg-white text-slate-800')}>{c}</button>)}</div>
  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3"><div className="mb-3 flex items-center justify-between gap-2"><button type="button" aria-label="前の月" disabled={m===1} onClick={()=>{setMonth(unitedMonths[m-2]);setDay(null)}} className="min-h-11 min-w-11 rounded border bg-white disabled:opacity-40">←</button><label className="text-sm font-bold">開催月 <select aria-label="開催月" value={month} onChange={e=>{setMonth(e.target.value);setDay(null)}} className="rounded border bg-white p-2">{unitedMonths.map((v,i)=><option key={v} value={v}>2027年{i+1}月</option>)}</select></label><button type="button" aria-label="次の月" disabled={m===12} onClick={()=>{setMonth(unitedMonths[m]);setDay(null)}} className="min-h-11 min-w-11 rounded border bg-white disabled:opacity-40">→</button></div>
  <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-slate-600">{['日','月','火','水','木','金','土'].map(d=><span key={d}>{d}</span>)}</div><div className="mt-1 grid grid-cols-7 gap-1">{Array.from({length:cells},(_,i)=>{const d=i-offset+1;if(d<1||d>n)return <span key={i} aria-hidden="true"/>;const date=month+'-'+String(d).padStart(2,'0');const matches=eventsOnDay(date,selected);return <button type="button" key={i} disabled={!matches.length} aria-pressed={day===date} aria-label={date+(matches.length?' '+matches.map(x=>x.title).join('、'):' 企画なし')} onClick={()=>setDay(day===date?null:date)} className={'min-h-11 rounded text-sm '+(day===date?'bg-[#10233f] text-white':matches.length?'bg-blue-100 font-black text-blue-950':'text-slate-500')}>{d}{matches.length>0&&<span className="block text-[10px]">{matches.length}件</span>}</button>})}</div></div>
  <div className="flex items-center justify-between gap-2"><h3 className="font-bold" aria-live="polite">{day?day.replaceAll('-','/'):'月内の企画'}（{shown.length}件）</h3>{day&&<button type="button" className="min-h-11 text-sm font-bold underline" onClick={()=>setDay(null)}>月全体に戻す</button>}</div>
  {shown.length?<div className="space-y-3">{shown.map(e=><EventCard key={e.id} event={e} today={today}/>)}</div>:<p className="rounded border border-slate-200 bg-white p-4 text-sm">この条件で日程が入っている企画はありません。</p>}
  <details className="rounded border border-slate-200 p-3"><summary className="cursor-pointer font-bold">日付未定・年間連携（{selected.filter(e=>!e.start&&e.state!=='中止').length}件）</summary><div className="mt-3 space-y-3">{selected.filter(e=>!e.start&&e.state!=='中止').map(e=><EventCard key={e.id} event={e} today={today}/>)}</div></details>
  <details className="rounded border border-slate-200 p-3"><summary className="cursor-pointer font-bold">中止・受付停止（再募集なし）</summary><div className="mt-3 space-y-3">{unitedCalendar.filter(e=>e.state==='中止').map(e=><EventCard key={e.id} event={e} today={today}/>)}</div></details>
  <p className="text-xs leading-relaxed text-slate-600">日程は日本時間の開催日ベース。会員登録、意向登録、正式受付、決済確認は別です。保護者の同意、参加資格、安全・返金条件を確認後に正式案内します。掲載情報の基準日：2026/12/18。</p><a className="inline-block text-sm font-bold underline" href="/ja/schedule">RBA全体の開催カレンダーを見る →</a>
 </section>;
}
