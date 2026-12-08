import type {Metadata} from "next";
import {notFound,redirect} from "next/navigation";
import Link from "next/link";
import {createClient} from "@/lib/supabase/server";
import {eventCatalog} from "@/lib/command-center";
import {loadCommandCenter} from "@/lib/command-center-server";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"RBA COMMAND CENTER",robots:{index:false,follow:false}};
const money=(amount:number,currency:string)=>{
 const fmt=new Intl.NumberFormat("ja-JP",{style:"currency",currency:currency.toUpperCase()});
 return fmt.format(amount/(10**(fmt.resolvedOptions().maximumFractionDigits??2)));
};
const jst=(iso:string)=>new Date(iso).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo"});
export default async function Page(){
 // Fail closed: verified session, existing server-side role, and explicit owner UUID. Never use user-editable claims.
 const owner=process.env.RBA_COMMAND_CENTER_OWNER_UUID;
 if(!owner||!/^[0-9a-f-]{36}$/i.test(owner))notFound();
 const supabase=await createClient();
 const {data:{user},error}=await supabase.auth.getUser();
 if(error||!user)redirect("/ja/my-homecourt/login?next=%2Fja%2Fmy-homecourt%2Fapp%2Fcommand-center");
 if(user.id!==owner)notFound();
 const {data:profile,error:roleError}=await supabase.from("profiles").select("role").eq("id",user.id).maybeSingle();
 if(roleError||profile?.role!=="admin")notFound();
 const snapshot=await loadCommandCenter();
 const groups=snapshot.result?.groups||[];
 const currencies=[...new Set(groups.map(g=>g.currency))];
 const unknown=Object.values(snapshot.result?.anomalies||{}).reduce((a,b)=>a+b,0);
 return <main style={{maxWidth:1180,margin:"0 auto",padding:"24px 16px 64px",fontFamily:"system-ui,sans-serif"}}>
 <header style={{background:"#161616",color:"#fff",padding:"28px 24px",borderTop:"5px solid #b71930"}}>
 <p style={{letterSpacing:2,fontSize:12}}>RIOT BASKETBALL ACADEMY / OWNER ONLY</p><h1 style={{fontSize:32,margin:"10px 0"}}>RBA COMMAND CENTER</h1>
 <p>受付・決済・台帳の整合性｜第1段階・読み取り専用</p><small>取得：{jst(snapshot.startedAt)} 〜 {jst(snapshot.finishedAt)} JST</small></header>
 <p><Link href="/ja/my-homecourt/app">MY HOME COURTに戻る</Link></p>
 {!snapshot.stripeOK?<p role="alert" style={{border:"1px solid #b71930",padding:16}}>Stripe原本を完全取得できません。受領額・件数は未確認です。決済や受付の状態を変更しないでください。</p>:null}
 <section><h2>対象イベントのStripe受領額</h2><p>完了Checkoutのうち、PaymentIntent・Charge・金額・通貨を検証できた既知イベントのみ。返金控除後は入金額であり利益・銀行着金ではありません。</p>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}}>
 {snapshot.stripeOK?currencies.map(currency=>{const rs=groups.filter(g=>g.currency===currency);return <article key={currency} style={{border:"1px solid #ccc",padding:18}}><small>{currency.toUpperCase()} 検証済み受領</small><h2>{money(rs.reduce((n,g)=>n+g.gross,0),currency)}</h2><p>返金 {money(rs.reduce((n,g)=>n+g.refund,0),currency)} ／ 純受領 {money(rs.reduce((n,g)=>n+g.net,0),currency)}</p><p>異議申立て {rs.reduce((n,g)=>n+g.disputed,0)}件（純受領とは別管理）</p></article>}):<p>未確認</p>}
 </div><p>Checkout取得数：{snapshot.checked??"未確認"} ／ 分類外・検証例外：{snapshot.stripeOK?unknown:"未確認"}</p></section>
 <section style={{marginTop:30}}><h2>イベント別｜申込と決済を混同しない</h2><p>台帳ID一致は参加確定ではありません。未反映や片側参照は例外として扱い、再請求・残席確定をしません。</p>
 <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:850}}><thead><tr>{["イベント","通貨","成功決済","総受領","返金","台帳ID一致","未一致","DB取得不明"].map(h=><th key={h} style={{textAlign:"left",padding:12,background:"#eee"}}>{h}</th>)}</tr></thead><tbody>
 {eventCatalog.flatMap(e=>{const rows=groups.filter(g=>g.event===e.key);return (rows.length?rows:[null]).map(g=><tr key={e.key+"-"+(g?.currency??"none")} style={{borderBottom:"1px solid #ddd"}}><td style={{padding:12}}><strong>{e.label}</strong><br/><small>{e.date}</small></td><td>{g?.currency.toUpperCase()??"—"}</td><td>{g?.count??(snapshot.stripeOK?"検証済み0":"未確認")}</td><td>{g?money(g.gross,g.currency):"—"}</td><td>{g?money(g.refund,g.currency):"—"}</td><td>{g?.dbIdMatched??"—"}</td><td>{g?.unmatched??"—"}</td><td>{g?.dbUnknown??"—"}</td></tr>);})}
 </tbody></table></div></section>
 <section style={{marginTop:30}}><h2>台帳取得状況</h2><p>重複する受付経路の行数は合計しません。Jotform・Square・銀行振込・Gmail・経費・定員の完全照合は次工程であり未確認です。</p><ul>{snapshot.sources.map(s=><li key={s.table}>{eventCatalog.find(e=>e.key===s.event)?.label} ／ {s.table}：{s.rows===null?"取得失敗・未確認":s.rows+"行"}</li>)}</ul></section>
 <section><h2>検証例外</h2><p>分類外には終了済み・他サービス・イベント識別子なしの決済を含みます。合計額に加算せず原本確認へ。</p><ul>{Object.entries(snapshot.result?.anomalies||{}).map(([key,count])=><li key={key}>{key}：{count}件</li>)}</ul></section>
 <p style={{borderTop:"1px solid #ddd",paddingTop:20}}>この画面から決済・返金・受付確定・外部送信は実行できません。既存の料金、期限、承認条件は変更していません。</p></main>;
}
