import { japaneseCalendar, internationalAttendOutlook, type CalendarProgramme } from "./japanese-calendar-data";
import { tr } from "./network-data";
import { localePath } from "./site-frame";
import { LocationVisualBlock, locationVisuals, type LocationVisual } from "./location-header";

/* Location marks for the card layout: only places with a defined visual in the
   location system. Places without a real clinic photo stay typographic. */
const locationByEventId: Record<string, LocationVisual> = {
  "saga-winter-2026": locationVisuals.saga,
  "saga-winter-day2-2026": locationVisuals.saga,
  "shizugawa-2027": locationVisuals.shizugawa,
  "kobe-guam-u14-2027": locationVisuals.kobe,
  "fukuoka-dec27-2026": locationVisuals.fukuoka,
  "aichi-2027": locationVisuals.aichi,
  "kagoshima-nov29": locationVisuals.kagoshima,
  "okinawa-december-camp": locationVisuals.itoman,
};

function statusOf(p:CalendarProgramme){
 const status=p.status||"開催予定";
 const ready=status.includes("決済受付中")&&!p.infoOnly;
 const interest=p.interestOnly||status.includes("無料参加希望")||status.includes("無料意向");
 const tentative=status.includes("調整")||status.includes("条件付き");
 return {status,ready,interest,tentative,tone:ready?"bg-emerald-100 text-emerald-900":interest||tentative?"bg-amber-100 text-amber-950":"bg-slate-100 text-slate-800"};
}
function activityType(p:CalendarProgramme){
 if(p.id.startsWith("backbone-"))return "BACKBONE 3×3";
 if(p.ongoing)return "スクール・定期活動";
 if(p.id==="taipei-dec2026")return "海外クリニック";
 if(p.id==="korea-iyibs-2027")return "海外遠征";
 if(p.id==="kobe-guam-u14-2027"||p.id==="rizehope-2027"||p.id==="fukuoka-u13-2027")return "海外チーム受入・国際交流";
 if(p.id==="okinawa-december-camp")return "国際キャンプ";
 return p.pathway==="development-camp"?"国内育成合宿":"国内クリニック・イベント";
}
function MonthGrid({month,events}:{month:string;events:CalendarProgramme[]}){
 const [year,m]=month.split("-").map(Number);
 const offset=new Date(Date.UTC(year,m-1,1)).getUTCDay();
 const length=new Date(Date.UTC(year,m,0)).getUTCDate();
 const cells=Math.ceil((offset+length)/7)*7;
 return <div className="border-b border-slate-200 bg-slate-50 p-3 sm:p-4" aria-label={year+"年"+m+"月のカレンダー"}>
   <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-600" aria-hidden="true">{["日","月","火","水","木","金","土"].map(d=><span key={d}>{d}</span>)}</div>
   <div className="mt-1 grid grid-cols-7 gap-1">
     {Array.from({length:cells},(_,i)=>{
       const day=i-offset+1;
       if(day<1||day>length)return <span key={i} className="min-h-9" aria-hidden="true"/>;
       const date=month+"-"+String(day).padStart(2,"0");
       const active=events.filter(p=>p.startDate<=date&&(p.endDate||p.startDate)>=date);
       const first=active[0];
       const kind=active.some(p=>statusOf(p).ready)?"bg-emerald-100 text-emerald-950":active.some(p=>statusOf(p).tentative||statusOf(p).interest)?"bg-amber-100 text-amber-950":"bg-slate-200 text-[#10233f]";
       return first?<a key={i} href={"#event-"+first.id} aria-label={date+" "+active.map(p=>tr(p.title,"ja")).join("、")} className={"flex min-h-11 items-center justify-center rounded border border-slate-300 text-sm font-bold no-underline "+kind}>{day}<span className="ml-0.5 text-[10px]" aria-hidden="true">•</span></a>:<span key={i} className="flex min-h-11 items-center justify-center text-sm text-slate-500">{day}</span>;
     })}
   </div>
   <p className="mt-2 text-xs text-slate-600">色付きの日を押すと開催情報に移動します。</p>
 </div>
}
export function JapaneseEventCalendar({showOngoing=false,showMonthGrid=false}:{showOngoing?:boolean;showMonthGrid?:boolean}={}){
 const all=japaneseCalendar();
 const dated=all.filter(p=>!p.ongoing);
 const months=[...new Set(dated.map(p=>p.startDate.slice(0,7)))];
 if(!showMonthGrid){
  /* Card layout (top page): photo / location mark first, then the deciding
     facts (date, place, audience, price) and one action. */
  return <div className="space-y-7" aria-label="開催日順のイベント一覧">
   {months.map(month=><section key={month} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
     <h3 className="m-0 bg-[#10233f] px-4 py-3 text-base font-bold text-white">{month.slice(0,4)}年 {Number(month.slice(5))}月</h3>
     <div className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">{dated.filter(p=>p.startDate.startsWith(month)).map(p=>{
       const href=p.japaneseInfoPath||(p.detailPath?localePath("ja",p.detailPath):p.applicationUrl);
       const {status,ready,interest,tentative,tone}=statusOf(p);
       const action=p.interestOnly?"詳細・無料意向登録へ →":interest?"無料参加希望・詳細へ →":ready?"詳細・申込へ →":tentative?"開催条件・詳細を見る →":"開催情報を確認する →";
       const visual=locationByEventId[p.id];
       return <article key={p.id} className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-[#fcfaf6]">
         {visual?<div className="bg-[#f5f2ea] px-3 pt-3"><LocationVisualBlock {...visual}/></div>:null}
         <div className="flex flex-1 flex-col px-4 py-4">
           <div><time dateTime={p.startDate} className="block text-sm font-bold text-[#10233f]">{tr(p.date,"ja")}</time><span className={"mt-1 inline-block rounded px-2 py-1 text-xs font-bold "+tone}>{status}</span></div>
           <h4 className="m-0 mt-2 text-[17px] leading-snug font-bold text-[#10233f]">{tr(p.title,"ja")}</h4>
           <p className="mt-2 text-sm leading-relaxed text-slate-700">{tr(p.place,"ja")}</p>
           <p className="mt-1 text-xs leading-relaxed text-slate-600">対象：{tr(p.audience,"ja")}</p>
           <p className="mt-2 text-sm leading-relaxed font-semibold text-[#10233f]">参加費：{tr(p.price,"ja")}</p>
           <div className="mt-auto pt-3">{p.infoOnly?<p className="rounded border border-slate-200 bg-slate-50 px-3 py-3 text-center text-sm text-slate-600">{tentative?"正式案内をお待ちください":"募集情報は後日案内"}</p>:<a className={"flex min-h-12 items-center justify-center rounded px-3 py-3 text-center text-sm font-bold no-underline "+(ready?"bg-[#2454D8] text-white hover:bg-[#1944B9]":"border border-slate-300 bg-white text-[#10233f] hover:bg-slate-100")} href={href} data-growth-id={"home-programme-"+p.id}>{action}</a>}</div>
         </div>
       </article>;
     })}</div>
   </section>)}
   {!dated.length&&<p>次回の開催予定は決まり次第お知らせします。</p>}
   {showOngoing&&all.filter(p=>p.ongoing).map(p=><section key={p.id} className="rounded-lg border border-slate-200 p-4"><h3 className="font-bold">定期開催｜{tr(p.title,"ja")}</h3><p>{tr(p.date,"ja")}｜{tr(p.price,"ja")}</p><a href={p.japaneseInfoPath||p.applicationUrl} className="font-bold underline">日程・体験案内 →</a></section>)}
   <p className="text-xs leading-relaxed text-slate-600">仮日程・条件付きの企画は変更になる場合があります。会場・残席・参加条件・料金は各公式ページでご確認ください。</p>
  </div>;
 }
 return <div className="space-y-7" aria-label="開催日順のイベント一覧">
  {showMonthGrid&&<><nav aria-label="月別開催日程" className="flex flex-wrap gap-2">{months.map(month=><a key={month} href={"#month-"+month} className="inline-flex min-h-11 items-center rounded border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-[#10233f] no-underline">{month.slice(0,4)}年{Number(month.slice(5))}月</a>)}</nav><div className="flex flex-wrap gap-3 text-xs font-semibold"><span className="rounded bg-emerald-100 px-2 py-1 text-emerald-900">申込・決済受付中</span><span className="rounded bg-slate-100 px-2 py-1 text-slate-800">開催情報・現地主催者受付</span><span className="rounded bg-amber-100 px-2 py-1 text-amber-950">仮日程・条件付き</span></div></>}
  {months.map(month=><section key={month} id={showMonthGrid?"month-"+month:undefined} className="scroll-mt-28 overflow-hidden rounded-lg border border-slate-200 bg-white">
    <h3 className="m-0 bg-[#10233f] px-4 py-3 text-base font-bold text-white">{month.slice(0,4)}年 {Number(month.slice(5))}月</h3>
    {showMonthGrid&&<MonthGrid month={month} events={dated.filter(p=>p.startDate.startsWith(month))}/>}
    <div className="divide-y divide-slate-200">{dated.filter(p=>p.startDate.startsWith(month)).map(p=>{
      const href=p.japaneseInfoPath||(p.detailPath?localePath("ja",p.detailPath):p.applicationUrl);
      const {status,ready,interest,tentative,tone}=statusOf(p);
      const action=p.interestOnly?"詳細・無料意向登録へ →":interest?"無料参加希望・詳細へ →":ready?"詳細・申込へ →":tentative?"開催条件・詳細を見る →":"開催情報を確認する →";
      return <article id={showMonthGrid?"event-"+p.id:undefined} key={p.id} className="scroll-mt-28 grid gap-3 px-4 py-5 sm:grid-cols-[minmax(120px,0.8fr)_minmax(0,2fr)_minmax(120px,1fr)] sm:items-center">
        <div><time dateTime={p.startDate} className="block text-sm font-bold text-[#10233f]">{tr(p.date,"ja")}</time><span className={"mt-1 inline-block rounded px-2 py-1 text-xs font-bold "+tone}>{status}</span></div>
        <div className="min-w-0">{showMonthGrid&&<p className="mb-1 text-xs font-semibold text-slate-600">{activityType(p)}</p>}<h4 className="m-0 text-[17px] leading-snug font-bold text-[#10233f]">{tr(p.title,"ja")}</h4><p className="mt-2 text-sm leading-relaxed text-slate-700">{tr(p.place,"ja")}</p><p className="mt-1 text-xs leading-relaxed text-slate-600">対象：{tr(p.audience,"ja")}</p><p className="mt-2 text-sm leading-relaxed font-semibold text-[#10233f]">参加費：{tr(p.price,"ja")}</p>{showMonthGrid&&<p className="mt-1 text-xs leading-relaxed text-slate-600">{tr(p.payment,"ja")}</p>}</div>
        {p.infoOnly?<p className="rounded border border-slate-200 bg-slate-50 px-3 py-3 text-center text-sm text-slate-600">{tentative?"正式案内をお待ちください":"募集情報は後日案内"}</p>:<a className={"flex min-h-12 items-center justify-center rounded px-3 py-3 text-center text-sm font-bold no-underline "+(ready?"bg-[#2454D8] text-white hover:bg-[#1944B9]":"border border-slate-300 bg-white text-[#10233f] hover:bg-slate-100")} href={href} data-growth-id={"home-programme-"+p.id}>{action}</a>}
      </article>;
    })}</div>
    {showMonthGrid&&internationalAttendOutlook.filter(p=>p.month===month).length>0&&<div className="space-y-3 border-t border-slate-200 bg-slate-50 p-4" aria-label="海外チーム受入の調整状況"><h4 className="font-bold text-[#10233f]">海外アテンド・日本遠征受入</h4>{internationalAttendOutlook.filter(p=>p.month===month).map(p=><article key={p.id} id={"outlook-"+p.id} className="rounded border border-slate-200 bg-white p-3"><span className="text-xs font-bold text-amber-900">{p.status}</span><h5 className="text-base font-bold text-[#10233f]">{p.title}</h5><p className="text-sm text-slate-600">{p.area}｜{p.note}</p></article>)}</div>}
  </section>)}
  {!dated.length&&<p>次回の開催予定は決まり次第お知らせします。</p>}
  {showOngoing&&all.filter(p=>p.ongoing).map(p=><section key={p.id} className="rounded-lg border border-slate-200 p-4"><h3 className="font-bold">定期開催｜{tr(p.title,"ja")}</h3><p>{tr(p.date,"ja")}｜{tr(p.price,"ja")}</p><a href={p.japaneseInfoPath||p.applicationUrl} className="font-bold underline">日程・体験案内 →</a></section>)}
  <p className="text-xs leading-relaxed text-slate-600">仮日程・条件付きの企画は変更になる場合があります。会場・残席・参加条件・料金は各公式ページでご確認ください。</p>
 </div>;
}
