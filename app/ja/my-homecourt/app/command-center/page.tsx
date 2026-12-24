import type {Metadata} from "next";
import Link from "next/link";
import {requireCommandCenterOwner} from "@/lib/command-center-owner";
import {eventCatalog} from "@/lib/command-center";
import {loadCommandCenter} from "@/lib/command-center-server";
import {formKindLabels} from "@/lib/command-center-operations";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"RBA COMMAND CENTER",robots:{index:false,follow:false}};
const money=(amount:number,currency:string)=>{
 const fmt=new Intl.NumberFormat("ja-JP",{style:"currency",currency:currency.toUpperCase()});
 return fmt.format(amount/(10**(fmt.resolvedOptions().maximumFractionDigits??2)));
};
const jst=(iso:string)=>new Date(iso).toLocaleString("ja-JP",{timeZone:"Asia/Tokyo"});
export default async function Page(){
 await requireCommandCenterOwner("/ja/my-homecourt/app/command-center");
 const snapshot=await loadCommandCenter();
 const groups=snapshot.result?.groups||[];
 const currencies=[...new Set(groups.map(g=>g.currency))];
 const unknown=Object.values(snapshot.result?.anomalies||{}).reduce((a,b)=>a+b,0);
 const label=(key:string)=>eventCatalog.find(e=>e.key===key)?.label??key;
 const jpy=(v:number|null)=>v===null?"未確認":money(v,"jpy");
 const displayStates=(v:Record<string,number>|null)=>v===null?"未確認":Object.entries(v).map(([k,n])=>k+": "+n).join(" ／ ")||"取得済み・該当行なし";
 return <main style={{maxWidth:1180,margin:"0 auto",padding:"24px 16px 64px",fontFamily:"system-ui,sans-serif"}}>
 <header style={{background:"#161616",color:"#fff",padding:"28px 24px",borderTop:"5px solid #b71930"}}>
 <p style={{letterSpacing:2,fontSize:12}}>RIOT BASKETBALL ACADEMY / OWNER ONLY</p><h1 style={{fontSize:32,margin:"10px 0"}}>RBA COMMAND CENTER</h1>
 <p>受付・決済・台帳の整合性｜統合監査・読み取り専用</p><small>取得：{jst(snapshot.startedAt)} 〜 {jst(snapshot.finishedAt)} JST</small></header>
 <p><Link href="/ja/my-homecourt/app">MY HOME COURTに戻る</Link></p>
 <p><Link href="/ja/my-homecourt/app/command-center/rizehope" prefetch={false} style={{display:"inline-flex",alignItems:"center",minHeight:48,fontWeight:700}}>RIZEHOPE 個別受付・前金管理 →</Link></p>
 <p><Link href="/ja/my-homecourt/app/command-center/protocol" prefetch={false} style={{display:"inline-flex",alignItems:"center",minHeight:48,fontWeight:700}}>全事業のマスタープロトコル監査 →</Link></p>
 <p><Link href="/ja/my-homecourt/app/command-center/travel" prefetch={false} style={{display:"inline-flex",alignItems:"center",minHeight:48,fontWeight:700}}>クリニック移動距離・巡回日程の分析 →</Link></p>
 {!snapshot.stripeOK?<p role="alert" style={{border:"1px solid #b71930",padding:16}}>Stripe原本を完全取得できません。受領額・件数は未確認です。決済や受付の状態を変更しないでください。</p>:null}
 <section><h2>対象イベントのStripe受領額</h2><p>完了Checkoutのうち、PaymentIntent・Charge・金額・通貨を検証できた既知イベントのみ。返金控除後は入金額であり利益・銀行着金ではありません。</p>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}}>
 {snapshot.stripeOK?currencies.map(currency=>{const rs=groups.filter(g=>g.currency===currency);return <article key={currency} style={{border:"1px solid #ccc",padding:18}}><small>{currency.toUpperCase()} 検証済み受領</small><h2>{money(rs.reduce((n,g)=>n+g.gross,0),currency)}</h2><p>返金 {money(rs.reduce((n,g)=>n+g.refund,0),currency)} ／ 純受領 {money(rs.reduce((n,g)=>n+g.net,0),currency)}</p><p>異議申立て {rs.reduce((n,g)=>n+g.disputed,0)}件（純受領とは別管理）</p></article>}):<p>未確認</p>}
 </div><p>Checkout取得数：{snapshot.checked??"未確認"} ／ 分類外・検証例外：{snapshot.stripeOK?unknown:"未確認"}</p></section>
 <section style={{marginTop:30}}><h2>イベント別｜申込と決済を混同しない</h2><p>台帳ID一致は入金照合候補であり、参加確定ではありません。申込原本・同意・承認・価格・定員・既送確認が別途必要です。未反映や片側参照は例外として扱い、再請求・残席確定をしません。各状態の返金控除後金額を表示し、既受領の未反映額と請求可能未収を混同しません。異議申立額は純受領の内数であり加算しません。</p>
 <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:1120}}><thead><tr>{["イベント","通貨","成功決済","総受領","返金","台帳ID一致候補（件／純受領）","未一致（件／純受領）","DB取得不明（件／純受領）","異議申立（純受領の内数）"].map(h=><th key={h} style={{textAlign:"left",padding:12,background:"#eee"}}>{h}</th>)}</tr></thead><tbody>
 {eventCatalog.flatMap(e=>{const rows=groups.filter(g=>g.event===e.key);return (rows.length?rows:[null]).map(g=><tr key={e.key+"-"+(g?.currency??"none")} style={{borderBottom:"1px solid #ddd"}}><td style={{padding:12}}><strong>{e.label}</strong><br/><small>{e.date}</small></td><td>{g?.currency.toUpperCase()??"—"}</td><td>{g?.count??(snapshot.stripeOK?"検証済みの該当決済なし":"未確認")}</td><td>{g?money(g.gross,g.currency):"—"}</td><td>{g?money(g.refund,g.currency):"—"}</td><td>{g?`${g.dbIdMatched}件 ／ ${money(g.dbMatchedNet,g.currency)}`:"—"}</td><td>{g?`${g.unmatched}件 ／ ${money(g.unmatchedNet,g.currency)}`:"—"}</td><td>{g?`${g.dbUnknown}件 ／ ${money(g.dbUnknownNet,g.currency)}`:"—"}</td><td>{g?`${g.disputed}件 ／ ${money(g.disputedNet,g.currency)}`:"—"}</td></tr>);})}
 </tbody></table></div></section>
 <section style={{marginTop:30}}><h2>全額・前金・残金の受領区分</h2>
 <p>各イベントの台帳参照が完全取得でき、CheckoutとPaymentIntentの両IDが一致した決済のみ、既存台帳の支払区分で分類します。申込原本との厳密照合や参加承認ではありません。区分不明は推測で割り振りません。要確認額は純受領の内数であり、追加請求額ではありません。</p>
 {!snapshot.stripeOK?<p role="alert">決済原本未確認</p>:groups.length===0?<p>検証済み決済なし・検証例外は別途確認</p>:<div style={{overflowX:"auto"}}><table style={{minWidth:840,width:"100%",borderCollapse:"collapse"}}><thead><tr>{["イベント・通貨","全額","前金","残金","区分未確認","要確認（純受領の内数）"].map(h=><th key={h} style={{textAlign:"left",padding:10,background:"#eee"}}>{h}</th>)}</tr></thead><tbody>
 {groups.map(g=><tr key={g.event+"|"+g.currency} style={{borderBottom:"1px solid #ddd"}}><td style={{padding:10}}>{label(g.event)} ／ {g.currency.toUpperCase()}</td>{(["full","deposit","balance","unknown"] as const).map(stage=><td key={stage}>{g.stages[stage].count}件 ／ {money(g.stages[stage].net,g.currency)}</td>)}<td>{g.reviewCount}件 ／ {money(g.reviewNet,g.currency)}</td></tr>)}
 </tbody></table></div>}
 <p>請求可能未収・銀行着金・最終参加確定は未確認。前金受領だけで参加確定しません。返金・異議・区分未確認の取引は再請求禁止です。</p></section>
 <section style={{marginTop:30}}><h2>既存決済リンク｜価格・必須項目・上限</h2><p>Stripe本番の全リンク一覧と明細の取得範囲を検査します。リンク別完了数は参加人数ではなく、複合プラン・海外・個別条件を含むため全体残席にも換算しません。受付原本、規約、返金・異議、他経路、共通定員、署名Webhookを別途確認するまで、この表示は請求・公開の許可になりません。</p>
 {snapshot.hostedLinks===null?<p role="alert">リンク取得未確認。新規案内可否は判断できません。</p>:<><small>Stripe全リンク：{snapshot.hostedLinks.count}件 ／ 取得：{jst(snapshot.hostedLinks.completedAt)} JST</small><div style={{overflowX:"auto"}}><table style={{minWidth:760,width:"100%",borderCollapse:"collapse"}}><thead><tr>{["経路","リンク数／有効数","価格明細（税込）","リンク上限／完了数","確認事項"].map(h=><th key={h} style={{padding:10,background:"#eee",textAlign:"left"}}>{h}</th>)}</tr></thead><tbody>{snapshot.hostedLinks.groups.map(g=><tr key={g.group} style={{borderBottom:"1px solid #ddd"}}><td style={{padding:10}}>{g.group}</td><td>{g.links} ／ {g.active}</td><td>{g.amounts.length?g.amounts.map(a=>jpy(a)).join(" ／ "):"未確認"}</td><td>{g.limit??"未確認"} ／ {g.completed??"未確認"}</td><td>{Object.keys(g.issues).length?Object.entries(g.issues).map(([s,n])=>s+"（"+n+"）").join(" ／ "):"設定上の検出事項なし・個別審査は別"}</td></tr>)}</tbody></table></div></>}
 </section>
 <section style={{marginTop:30}}><h2>受付・審査・未決済の確認</h2><p>各経路の回答や登録行は、参加者数ではありません。複数フォームや旧経路を加算せず、正式受付と希望を区別します。未決済行は請求可能な未収額とは異なります。</p>
 <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(275px,1fr))",gap:12}}>
 {eventCatalog.map(e=>{const forms=snapshot.jotform.forms.filter(f=>f.event===e.key);const sources=snapshot.sources.filter(s=>s.event===e.key);return <article key={e.key} style={{border:"1px solid #ddd",padding:16}}><strong>{e.label}</strong><p><small>{e.date}</small></p>
 {forms.length?<><h3 style={{fontSize:14}}>Jotform 原本別</h3>{forms.map(f=><p key={f.id} style={{fontSize:13,margin:"8px 0"}}>{f.label}（{formKindLabels[f.kind]}）：{f.active===null?"未確認":f.active+"回答"}{f.other? " ／ その他状態 "+f.other+"件":""}</p>)}</>:<p>フォーム経路：未登録／要確認</p>}
 {sources.length?<><h3 style={{fontSize:14}}>専用DB 状態別</h3>{sources.map(s=><p key={s.table} style={{fontSize:13,overflowWrap:"anywhere"}}>{s.table}：{s.rows===null?"未確認":s.rows+"行"}<br/>{displayStates(s.states)}</p>)}</>:<p>専用台帳：未登録／要確認</p>}
 <p style={{fontSize:13,color:"#555"}}>実参加人数・正式残席・請求可能未収：原本統合未完了</p></article>;})}
 </div><small>Jotform取得終了：{jst(snapshot.jotform.completedAt)} JST。接続情報未設定・所有者不一致・取得失敗は「未確認」。</small></section>
 <section style={{marginTop:30}}><h2>Checkout完了一覧外の成功決済（要照合）</h2><p>既知イベントのPaymentIntentが完了Checkoutに存在しない場合のみ別表示します。上の受領額に加算しません。申込や返金の原本確認が必要です。</p>{snapshot.outsideCheckout===null?<p>未確認</p>:Object.keys(snapshot.outsideCheckout).length?<ul>{Object.entries(snapshot.outsideCheckout).map(([key,g])=>{const [event,currency]=key.split("|");return <li key={key}>{label(event)}：{g.count}件 ／ {money(g.amount,currency)}（返金 {money(g.refund,currency)} ／ 純受領 {money(g.net,currency)} ／ 異議 {g.disputes}件）</li>;})}</ul>:<p>取得範囲内に該当なし</p>}</section>
 <section style={{marginTop:30}}><h2>経費・収支台帳</h2><p>共通イベント台帳に存在する行のみ。予算と記録済み実績は別表示し、Stripe受領額と合算しません。経費明細の未登録を利益とは見なしません。</p>
 {snapshot.management.events===null?<p>共通イベント台帳：未確認</p>:<div style={{overflowX:"auto"}}><table style={{minWidth:1000,width:"100%",borderCollapse:"collapse"}}><thead><tr>{["イベント","開催状態","予算売上","予算経費","予算利益","台帳記録売上","台帳記録経費","経費明細","締め状態"].map(h=><th key={h} style={{background:"#eee",textAlign:"left",padding:10}}>{h}</th>)}</tr></thead><tbody>{snapshot.management.events.map(e=><tr key={e.slug} style={{borderBottom:"1px solid #ddd"}}><td style={{padding:10}}>{e.title}</td><td>{e.status}</td><td>{jpy(e.budgetRevenue)}</td><td>{jpy(e.budgetCost)}</td><td>{jpy(e.budgetProfit)}</td><td>{jpy(e.recordedRevenue)}</td><td>{jpy(e.recordedCost)}</td><td>{e.costCoverage}（{e.costRows??"不明"}）</td><td>{e.closeStatus}</td></tr>)}</tbody></table></div>}
 <p>正式な実利益・利益率・損益分岐点は、全入金経路と費用の網羅性・配賦・通貨換算根拠を確認するまで未確定。</p></section>
 <section style={{marginTop:30}}><h2>共通システムの取得状態</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:10}}>{snapshot.management.sources.map(s=><article key={s.name} style={{border:"1px solid #ddd",padding:12}}><strong>{s.name}</strong><p>{s.count===null?"未確認":s.count+"行"}</p><small>{jst(s.completedAt)} JST</small></article>)}</div><p>注文：{displayStates(snapshot.management.orderStates)}<br/>取引：{displayStates(snapshot.management.transactionStates)}<br/>本番Webhook処理：{displayStates(snapshot.management.webhookStates)}</p><p>Square直接原本・Gmail・銀行着金・費用証憑は未接続。個別請求・メール・決済設定の変更はこの画面から行いません。</p></section>
 <section><h2>検証例外</h2><p>分類外には終了済み・他サービス・イベント識別子なしの決済を含みます。合計額に加算せず原本確認へ。</p><ul>{Object.entries(snapshot.result?.anomalies||{}).map(([key,count])=><li key={key}>{key}：{count}件</li>)}</ul></section>
 <p style={{borderTop:"1px solid #ddd",paddingTop:20}}>この画面から決済・返金・受付確定・外部送信は実行できません。既存の料金、期限、承認条件は変更していません。</p></main>;
}
