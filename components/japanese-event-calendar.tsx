import { japaneseCalendar } from "./japanese-calendar-data";
import { tr } from "./network-data";
import { localePath } from "./site-frame";

export function JapaneseEventCalendar({showOngoing=false}:{showOngoing?:boolean}={}){
 const all=japaneseCalendar();
 const dated=all.filter(p=>!p.ongoing);
 const months=[...new Set(dated.map(p=>p.startDate.slice(0,7)))];
 return <div className="space-y-7" aria-label="開催日順のイベント一覧">
  {months.map(month=><section key={month} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
    <h3 className="m-0 bg-[#10233f] px-4 py-3 text-base font-bold text-white">{month.slice(0,4)}年 {Number(month.slice(5))}月</h3>
    <div className="divide-y divide-slate-200">{dated.filter(p=>p.startDate.startsWith(month)).map(p=>{
      const href=p.japaneseInfoPath||(p.detailPath?localePath("ja",p.detailPath):p.applicationUrl);
      const status=p.status||"開催予定";
      const tone=status.includes("決済受付中")?"bg-emerald-100 text-emerald-900":status.includes("調整")?"bg-amber-100 text-amber-950":"bg-slate-100 text-slate-800";
      return <article key={p.id} className="grid gap-3 px-4 py-4 sm:grid-cols-[minmax(120px,0.8fr)_minmax(0,2fr)_minmax(120px,1fr)] sm:items-center">
        <div><time dateTime={p.startDate} className="block text-sm font-bold text-[#10233f]">{tr(p.date,"ja")}</time><span className={"mt-1 inline-block rounded px-2 py-1 text-xs font-bold "+tone}>{status}</span></div>
        <div className="min-w-0"><h4 className="m-0 text-base font-bold text-[#10233f]">{tr(p.title,"ja")}</h4><p className="mt-1 text-sm leading-relaxed text-slate-600">{tr(p.place,"ja")}｜{tr(p.audience,"ja")}</p><p className="mt-1 text-sm font-semibold text-[#10233f]">{tr(p.price,"ja")}</p></div>
        <a className="flex min-h-11 items-center justify-center rounded bg-[#10233f] px-3 py-2 text-center text-sm font-bold text-white no-underline hover:bg-[#234b77]" href={href} data-growth-id={"home-programme-"+p.id}>{p.interestOnly?"詳細・無料意向登録へ →":"詳細・申込へ →"}</a>
      </article>;
    })}</div>
  </section>)}
  {!dated.length&&<p>次回の開催予定は決まり次第お知らせします。</p>}
  {showOngoing&&all.filter(p=>p.ongoing).map(p=><section key={p.id} className="rounded-lg border border-slate-200 p-4"><h3 className="font-bold">定期開催｜{tr(p.title,"ja")}</h3><p>{tr(p.date,"ja")}｜{tr(p.price,"ja")}</p><a href={p.japaneseInfoPath||p.applicationUrl} className="font-bold underline">日程・体験案内 →</a></section>)}
  <p className="text-xs leading-relaxed text-slate-600">募集中・調整中を区別しています。会場・残席・参加条件・料金は必ず各公式ページでご確認ください。</p>
 </div>;
}
