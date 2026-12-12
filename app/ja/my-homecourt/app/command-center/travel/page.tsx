import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { readClinicTravel, readClinicTravelEventSource } from "@/lib/command-center-sources";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "RBA CLINIC ROUTE OPTIMIZER", robots: { index: false, follow: false } };
const jst=(iso:string)=>new Date(iso).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo"});
const num=(n:number|null|undefined,suffix="")=>typeof n==="number"&&Number.isFinite(n)?n.toLocaleString("ja-JP",{maximumFractionDigits:1})+suffix:"未確認";
const duration=(n:number|null|undefined)=>typeof n==="number"&&Number.isFinite(n)?(n<0?"−":"")+Math.floor(Math.abs(n)/60)+"時間"+Math.round(Math.abs(n)%60)+"分":"未確認";
type Leg={straightKm:number|null;routeKm:number|null;minutes:number|null;quality:string;reason?:string|null;checkedAt?:string|null;source?:string|null};
function LegDetails({leg}:{leg:Leg|null}){
 return leg?<div className="space-y-1 text-sm">
  <p>直線：{num(leg.straightKm," km")} ／ 道路：{num(leg.routeKm," km")}</p>
  <p>車移動：{duration(leg.minutes)}</p>
  <p className="text-xs text-neutral-600">{leg.quality==="reference"?"市区町村の参考地点":leg.quality==="venue"?"確認済みの活動拠点・施設":"所在地未確認"}{leg.reason?" ／ ルート要確認":""}</p>
  {leg.checkedAt&&<p className="text-xs text-neutral-600">取得：{jst(leg.checkedAt)} JST</p>}
 </div>:<p className="text-sm text-neutral-600">比較対象なし・未確認</p>;
}
const statusText=(s:string)=>s==="hold"?"保留":s==="conflict"?"時間不足・衝突":s==="estimated"?"参考値あり":"要確認";
const statusColor=(s:string)=>s==="hold"||s==="conflict"?"border-red-300 bg-red-50 text-red-900":"border-neutral-300 bg-white text-neutral-800";
export default async function Page(){
 // Same fail-closed identity checks as the existing owner-only Command Center.
 if(process.env.RBA_COMMAND_CENTER_ENABLED!=="true")notFound();
 const owner=process.env.RBA_COMMAND_CENTER_OWNER_UUID;
 if(!owner||!/^[0-9a-f-]{36}$/i.test(owner))notFound();
 const supabase=await createClient();
 const {data:{user},error}=await supabase.auth.getUser();
 if(error||!user)redirect("/ja/my-homecourt/login?next=%2Fja%2Fmy-homecourt%2Fapp%2Fcommand-center%2Ftravel");
 if(user.id!==owner)notFound();
 const {data:profile,error:roleError}=await supabase.from("profiles").select("role").eq("id",user.id).maybeSingle();
 if(roleError||profile?.role!=="admin")notFound();
 const report=await readClinicTravel(await readClinicTravelEventSource());
 const label=(id:string|null)=>id?(report.placeLabels[id]??id):"未確認";
 const formLabel=(id:string)=>id==="262648437888073"?"開催相談":id==="263223566035050"?"RIZEHOPE国内チーム":"千葉育成リーグ";
 return <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 text-neutral-900 sm:px-6">
  <header className="border-t-4 border-[#a53d0c] bg-[#161616] p-6 text-white">
   <p className="text-xs font-bold tracking-widest text-[#e5b88b]">RBA / OWNER ONLY / READ ONLY</p>
   <h1 className="mt-3 text-3xl font-black sm:text-4xl">CLINIC ROUTE OPTIMIZER</h1>
   <p className="mt-3 leading-7 text-white/90">申込チームの移動・連日開催・候補日の追加距離を比較します。正式日程、参加承認、契約や費用を自動変更するものではありません。</p>
   <p className="mt-3 text-xs text-white/70">取得：{jst(report.now)} JST ／ 今後90日間</p>
  </header>
  <Link className="inline-flex min-h-12 items-center font-bold underline" href="/ja/my-homecourt/app/command-center">← COMMAND CENTERに戻る</Link>
  {(!report.registryReady||!report.eventsSourceReady)&&<p role="status" className="rounded-lg border border-amber-300 bg-amber-50 p-4 leading-7">確認済みの会場・活動拠点の登録、またはイベント台帳との照合が不足しています。取得できない距離は0kmではなく未確認と表示します。</p>}
  <section aria-labelledby="travel-source">
   <h2 id="travel-source" className="text-xl font-black">原本の取得状況</h2>
   <div className="mt-3 grid gap-3 sm:grid-cols-3">
    {report.formStates.map(f=><article key={f.id} className="rounded-lg border border-neutral-300 p-4"><h3 className="font-bold">{formLabel(f.id)}</h3><p className="mt-2">{f.rows===null?"取得未確認":f.rows+"回答"}</p><p className="mt-1 text-sm">活動拠点未確認：{num(f.locationMissing,"件")}</p><p className="mt-1 text-xs text-neutral-600">{f.status==="verified"?"原本取得済み・参加確定数ではありません":f.status==="not_configured"?"接続未設定":"原本・所有者の確認が必要"}</p></article>)}
   </div>
   <p className="mt-3 text-sm">開催台帳と照合した枠：{num(report.planned,"件")} ／ 照合未成立：{num(report.unverified,"件")}</p>
   <p className="mt-1 text-sm">道路ルート：{report.routeStatus==="not_enabled"?"有料API未有効化・検証済みの既存証拠のみ使用":report.routeStatus==="partial"?"一部取得／未取得あり":report.routeStatus==="no_eligible_pairs"?"追加取得対象なし":"交通を考慮しない車移動の参考値"} ／ 今回の追加リクエスト：{report.routeRequests}件</p>
   <p className="mt-1 text-xs leading-6 text-neutral-600">Google Routes APIの参考値は渋滞・通行止めを含む実際の所要時間を保証しません。鉄道・航空・フェリーや島間移動は別途確認。自宅住所、未成年の氏名、連絡先を地図へ送信しません。</p>
  </section>
  <section aria-labelledby="coach-travel">
   <h2 id="coach-travel" className="text-xl font-black">前日・翌日の開催会場</h2>
   <p className="mt-2 text-sm leading-7">同一担当者の確定済み会場を時系列で比較します。時間の余裕は開催間隔から移動と承認済みの撤収・準備・休息等のバッファ（{duration(report.bufferMinutes)}）を引いた参考値です。</p>
   {report.conflicts.length>0&&<p role="alert" className="mt-3 border border-red-300 bg-red-50 p-3 text-red-900">同一担当者の開催時間重複：{report.conflicts.map(c=>label(c.from)+" → "+label(c.to)).join(" ／ ")}</p>}
   <div className="mt-4 grid gap-3">
    {report.coachLegs.length?report.coachLegs.map((r,i)=><article key={i} className={"rounded-lg border p-4 "+statusColor(r.status)}>
     <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-black">{label(r.from)} → {label(r.to)}</h3><span className="text-xs font-bold">{r.kind==="next_day"?"翌日":r.kind==="same_day"?"同日":r.kind==="overlap"?"時間重複":"次回開催（空白日あり）"} ／ {statusText(r.status)}</span></div>
     <div className="mt-3 grid gap-3 sm:grid-cols-2"><LegDetails leg={r.leg}/><div className="text-sm"><p>開催間隔：{duration(r.availableMinutes)}</p><p>必要時間控除後：{duration(r.slackMinutes)}</p><p>燃料費参考：{num(r.fuelEstimate,"円")}</p><p className="text-xs text-neutral-600">高速・駐車・宿泊・総費用は別途見積。</p></div></div>
    </article>):<p className="rounded-lg border border-neutral-300 p-4 text-sm">比較可能な確定会場の組み合わせは取得できていません。</p>}
   </div>
  </section>
  <section aria-labelledby="team-travel">
   <h2 id="team-travel" className="text-xl font-black">申込チーム → 開催会場</h2>
   <p className="mt-2 text-sm leading-7">正式申込原本の回答と確認済みの公開活動拠点を照合。都道府県だけ、所在地不明、同名のチームは確認待ちです。回答を出場確定と扱いません。</p>
   <div className="mt-4 grid gap-3 sm:grid-cols-2">
    {report.teamLegs.length?report.teamLegs.map(r=><article className="rounded-lg border border-neutral-300 p-4" key={r.number}><h3 className="font-bold">申込 {r.number} ／ {r.base??"活動拠点未確認"}</h3><p className="my-2 text-sm">開催先：{label(r.eventId)} ／ {statusText(r.status)}</p><LegDetails leg={r.leg}/></article>):<p className="text-sm text-neutral-600">取得済みの対象チーム申込は表示できていません。</p>}
   </div>
  </section>
  <section aria-labelledby="candidate-travel">
   <h2 id="candidate-travel" className="text-xl font-black">新規開催相談・巡回候補</h2>
   <p className="mt-2 text-sm leading-7">候補日を既存の開催の前後に仮挿入し、活動拠点への参考距離を比較します。前後の道路ルートが同一取得条件のときだけ増分を計算します。</p>
   <div className="mt-4 grid gap-3">
    {report.candidates.length?report.candidates.map(r=><article key={r.number} className={"rounded-lg border p-4 "+statusColor(r.status)}><h3 className="font-bold">相談 {r.requestNumber}・候補 {r.number} ／ {r.date??"希望日未定"} ／ {r.place??"活動拠点未確認"}</h3><p className="mt-1 text-sm">{statusText(r.status)}：{r.reason}</p><div className="mt-3 grid gap-3 sm:grid-cols-2"><div><p className="font-bold text-sm">前の開催：{label(r.beforeEvent)}</p><LegDetails leg={r.before}/></div><div><p className="font-bold text-sm">次の開催：{label(r.afterEvent)}</p><LegDetails leg={r.after}/></div></div><p className="mt-3 text-sm font-bold">追加距離：{num(r.extraKm," km")} ／ 追加移動：{duration(r.extraMinutes)}</p></article>):<p className="text-sm text-neutral-600">取得済みの開催相談候補は表示できていません。</p>}
   </div>
  </section>
  <p className="border-t border-neutral-300 pt-4 text-sm leading-7 text-neutral-600">実際のカレンダー・移動手段・会場許可・担当者の確認は既存予定監査と照合してください。候補日からの正式募集、送信、予約、請求、決済はこの画面で行いません。</p>
 </main>;
}
