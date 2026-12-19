import type {Metadata} from "next";
import {notFound,redirect} from "next/navigation";
import Link from "next/link";
import {createClient} from "@/lib/supabase/server";
import {loadProtocolCoverage} from "@/lib/command-center-protocol-server";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"全事業監査 | RBA COMMAND CENTER",robots:{index:false,follow:false}};
const jst=(v:string)=>new Date(v).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo"});
export default async function Page(){
 if(process.env.RBA_COMMAND_CENTER_ENABLED!=="true")notFound();
 const owner=process.env.RBA_COMMAND_CENTER_OWNER_UUID;
 if(!owner||!/^[0-9a-f-]{36}$/i.test(owner))notFound();
 const supabase=await createClient();
 const {data:{user},error}=await supabase.auth.getUser();
 if(error||!user)redirect("/ja/my-homecourt/login?next=%2Fja%2Fmy-homecourt%2Fapp%2Fcommand-center%2Fprotocol");
 if(user.id!==owner)notFound();
 const {data:profile,error:roleError}=await supabase.from("profiles").select("role").eq("id",user.id).maybeSingle();
 if(roleError||profile?.role!=="admin")notFound();
 const {startedAt,completedAt,areas,sources}=await loadProtocolCoverage();
 return <main style={{maxWidth:1180,margin:"0 auto",padding:"24px 16px 64px",fontFamily:"system-ui,sans-serif",color:"#121110",background:"#F5F2EA"}}>
  <header style={{background:"#121110",color:"#F5F2EA",padding:"28px 24px",borderTop:"5px solid #E76D30"}}>
   <p style={{letterSpacing:2,fontSize:12}}>RBA COMMAND CENTER / OWNER ONLY</p>
   <h1 style={{fontSize:30,margin:"8px 0"}}>全事業のマスタープロトコル監査</h1>
   <p>取得：{jst(startedAt)} 〜 {jst(completedAt)} JST</p>
  </header>
  <p><Link href="/ja/my-homecourt/app/command-center" prefetch={false} style={{display:"inline-flex",alignItems:"center",minHeight:44}}>決済・運営照合へ戻る</Link></p>
  <p>指定台帳の行数だけを読み取ります。実人数、有効会員数、未収額、参加確定数、実稼働、公開許可には換算しません。外部原本・業務試験が未確認の事項は、個別検証・承認待ちのままです。</p>
  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,245px),1fr))",gap:12,margin:"20px 0"}}>
   {(["P0","P1"] as const).map(p=><article key={p} style={{border:"1px solid #aaa",padding:16}}><strong>{p==="P0"?"優先：取引・安全・権限":"次に：提供・運用品質"}</strong><h2 style={{margin:"6px 0"}}>{areas.filter(a=>a.priority===p).length} 領域</h2></article>)}
   <article style={{border:"1px solid #aaa",padding:16}}><strong>指定台帳の取得完了</strong><h2 style={{margin:"6px 0"}}>{areas.filter(a=>a.coverage==="指定台帳取得").length} / {areas.length} 領域</h2><small>公開・提供の合格数ではありません</small></article>
  </div>
  <section aria-labelledby="source-coverage" style={{marginTop:20}}>
   <h2 id="source-coverage">事業別・台帳取得状況</h2>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,245px),1fr))",gap:12}}>
    {sources.map(s=><article key={s.business} style={{border:"1px solid #aaa",padding:16}}><strong>{s.business}</strong><p>{s.available} / {s.total} 台帳取得</p><p>未確認 {s.unknown} ・取得済み0行 {s.empty}</p></article>)}
    <article style={{border:"1px solid #aaa",padding:16}}><strong>JPNentry</strong><p>独立原本未接続</p><small>専用契約・決済先の照合が必要</small></article>
   </div>
   <p>同一台帳は1回のみ集計。0行は顧客・売上・外部申込が0件という意味ではありません。</p>
  </section>
  <section aria-labelledby="protocol-areas" style={{marginTop:26}}>
   <h2 id="protocol-areas">領域別の状況と次の作業</h2>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,340px),1fr))",gap:16}}>
   {[...areas].sort((a,b)=>Number(b.priority==="P0")-Number(a.priority==="P0")||Number(a.coverage==="指定台帳取得")-Number(b.coverage==="指定台帳取得")).map(a=><article key={a.id} style={{border:"1px solid #aaa",padding:18,borderTop:a.priority==="P0"?"4px solid #E76D30":"4px solid #B39A62",overflowWrap:"anywhere"}}>
    <small>{a.business} / {a.priority}</small><h3 style={{fontSize:20,margin:"6px 0 12px"}}>{a.title}</h3>
    <p><strong>{a.coverage}</strong>{a.items.length? "（"+a.available+"/"+a.items.length+" 台帳）":""}</p>
    {a.items.length>0&&<ul style={{paddingLeft:20,fontSize:14,lineHeight:1.65}}>{a.items.map(i=><li key={i.label}>{i.label}：{i.count===null?"未確認":i.count.toLocaleString("ja-JP")+"行"}</li>)}</ul>}
    <p><strong>必須確認</strong><br/>{a.check}</p><p><strong>次の作業</strong><br/>{a.next}</p><p style={{borderTop:"1px solid #ccc",paddingTop:10,fontWeight:700}}>{a.release}</p>
   </article>)}
   </div>
  </section>
  <p style={{marginTop:28,borderTop:"1px solid #aaa",paddingTop:16}}>この画面は閲覧専用です。既存の料金・契約・入金・会員・予約・URLを維持し、送信・課金・返金・公開・権限変更を実行しません。RTBは専用プロジェクトのみ、独立事業は別原本として扱います。</p>
 </main>;
}
