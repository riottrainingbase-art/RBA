import type {Metadata} from "next";
import Link from "next/link";
import {ownerDb,playerFields,readOpen,FORM,type Player} from "@/lib/rizehope-individual-ops";
import {operate} from "./actions";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"RIZEHOPE 個人受付・前金管理｜RBA",robots:{index:false,follow:false},referrer:"no-referrer"};
const box={border:"1px solid #aaa",padding:16,margin:"16px 0",borderRadius:8};
const input={display:"block",width:"100%",padding:8,border:"1px solid #aaa",margin:"4px 0 12px"};
function Check({name,children}:{name:string;children:React.ReactNode}){return <label style={{display:"block",margin:"8px 0"}}><input type="checkbox" name={name} value="yes" required/> {children}</label>;}
function Field({name,label,max=160,type="text"}:{name:string;label:string;max?:number;type?:string}){return <label style={{display:"block"}}>{label}<input name={name} type={type} maxLength={max} required style={input}/></label>;}
function Btn({children}:{children:React.ReactNode}){return <button type="submit" style={{padding:"12px 18px",background:"#121110",color:"white",fontWeight:700,borderRadius:6}}>{children}</button>;}
const reasons:Record<string,string>={diagnostic_ready:"Stripeアカウント・専用Webhook・前金価格の確認に合格しました。決済発行はしていません。",stripe_config:"本番Stripe接続が未設定です。既存の決済は変更しません。",ok:"操作を記録しました。決済の受領やメール送信を意味しません。",release_gate:"個別決済は公開前ゲートで停止中です。Webhook・本番試験の承認を確認してください。",webhook_gate:"専用Webhookが正常に稼働していません。",prior_checkout_review:"既存の決済候補があります。重複請求はしません。",existing_session_review:"既存の決済状態・期限を確認してください。再発行は保留中です。",claim_review:"台帳とStripeの照合が必要です。リンクは送信しないでください。"};
export default async function Page({searchParams}:{searchParams:Promise<{result?:string}>}){
 const {db}=await ownerDb();
 const {result}=await searchParams;
 const [players,teams,cap]=await Promise.all([
 db.from("rizehope_2027_united_players").select(playerFields).order("source_submitted_at").limit(100),
 db.from("rizehope_2027_team_entries").select("id,category,team_name,status,deposit_paid_at,terms_version,source_submission_id").limit(100),
 db.from("rizehope_2027_capacity").select("max_teams").eq("event_key","rizehope_japan_2027").single()
 ]);
 const known=!players.error&&!teams.error&&!cap.error&&!!players.data&&!!teams.data&&!!cap.data;
 const rows=known?players.data as Player[]:[];
 const ts=known?teams.data!:[];
 const held=ts.filter(t=>["approved_pending_deposit","deposit_paid","balance_requested","confirmed"].includes(t.status)||t.deposit_paid_at).length;
 const selected=rows.filter(p=>["selected","approved_pending_deposit","deposit_paid","balance_requested","confirmed"].includes(p.status)).length;
 const urls=await Promise.all(rows.map(readOpen));
 return <main style={{padding:"24px 16px 64px",maxWidth:960,margin:"auto",color:"#121110",background:"#f5f2ea"}}>
 <header style={{background:"#121110",color:"#fff",padding:20,borderTop:"5px solid #e76d30"}}><p>RBA COMMAND CENTER / OWNER ONLY</p><h1>RIZEHOPE JAPAN 2027｜個人受付・前金管理</h1><p>2027年2月27–28日・柴田町総合体育館</p></header>
 <p><Link href="/ja/my-homecourt/app/command-center" prefetch={false}>COMMAND CENTERへ戻る</Link></p>
 <p>個人参加費24,800円（税込）／前金12,400円／残金12,400円。前金は正式出場確定ではありません。国内チーム・海外チームの決済は変更しません。</p>
 {result?<p role="status" style={box}>{reasons[result]??(/^provider_(account|webhook|price|history|line_items|create)_(permission|limit|request|remote|unknown)$/.test(result)?"Stripe接続確認が必要です（"+result+"）。決済を再発行しないでください。":"操作未完了。原本・権限・既存受付を再確認してください。")}</p>:null}
 {!known?<p role="alert">台帳取得失敗 — 新規操作を行わないでください。</p>:<>
 <section style={box}><h2>決済接続診断（無課金）</h2><form action={operate}><input type="hidden" name="op" value="diagnose"/><Btn>Stripe接続を確認（発行なし）</Btn></form></section><section style={box}><h2>定員・現状</h2><p>全体確保枠：{held} / {cap.data!.max_teams} ／ UNITED選考済：{selected} / 12</p><p>確保枠・選考済数は参加確定人数ではありません。</p><ul>{ts.map(t=><li key={t.id}>{t.team_name}：{t.status}</li>)}</ul></section>
 <section style={box}><h2>1. 原本から個人希望登録を取り込む</h2><p>現行Jotform {FORM}。再登録を求めない。既存原本の値のみ入力。</p>
 <form action={operate}><input type="hidden" name="op" value="import"/><Field name="submission" label="原本Submission ID"/><Field name="submitted_at" label="原本受付日時（ISO 8601・時差必須）"/><Field name="guardian" label="保護者名"/><Field name="email" label="保護者メール" type="email" max={250}/><label>地域<select name="region" required style={input}>{["青森県","岩手県","宮城県","秋田県","山形県","福島県"].map(r=><option key={r}>{r}</option>)}</select></label><Check name="source_verified">原本・本人・重複を確認済み</Check><Btn>原本を登録</Btn></form></section>
 <section style={box}><h2>2. UNITEDチームの枠確保</h2><p>内部運営承認の実在する証跡を使用します。架空のJotform回答を作成しません。</p><form action={operate}><input type="hidden" name="op" value="team"/><Field name="representative" label="成人責任者名"/><Field name="terms" label="承認済み規約版"/><Field name="evidence" label="代表承認の原本参照ID"/><Check name="team_verified">編成・資格・開催条件・共通10枠・安全を代表が確認済み</Check><Btn>UNITED枠を確保</Btn></form></section>
 <section><h2>3–5. 個別選考・書面同意・専用前金</h2>{rows.length===0?<p>台帳に登録済みの個人はいません。</p>:rows.map((p,i)=><article style={box} key={p.id}><h3>{p.guardian_name} 様</h3><p>{p.region} ／ 受付 {p.source_submission_id} ／ {p.status}</p>
 {["interest","reviewing"].includes(p.status)&&<form action={operate}><input type="hidden" name="op" value="select"/><input type="hidden" name="player" value={p.id}/><label>承認済みUNITEDチーム<select name="team" required style={input}><option value="">選択してください</option>{ts.filter(t=>t.category==="united"&&["approved_pending_deposit","deposit_paid","balance_requested","confirmed"].includes(t.status)).map(t=><option key={t.id} value={t.id}>{t.team_name}</option>)}</select></label><Field name="terms" label="同意対象規約版"/><Check name="eligibility_verified">小学6年生・東北在住・本人・12枠・編成を確認済み</Check><Check name="safety_verified">大会規則・保険・安全・役割・取消条件を確認済み</Check><Btn>選考記録（無課金）</Btn></form>}
 {p.status==="selected"&&<form action={operate}><input type="hidden" name="op" value="consent"/><input type="hidden" name="player" value={p.id}/><input type="hidden" name="terms" value={p.terms_version??""}/><p>規約：{p.terms_version}</p><Field name="evidence" label="保護者の書面同意の原本参照" max={200}/><Check name="written_consent">同一規約版・税込総額・前金・残金・返金条件に書面同意済み</Check><Btn>同意済みとして記録</Btn></form>}
 {p.status==="approved_pending_deposit"&&<><p>前金 12,400円 ／ {p.stripe_deposit_checkout_session_id?"セッション記録済":"未発行"}</p>{urls[i]?<p><a href={urls[i]!} rel="noreferrer" target="_blank">記録済み専用Stripe決済URLを開く</a>（保護者本人への個別通知のみ）</p>:p.stripe_deposit_checkout_session_id?<p>既存セッション確認待ち。再発行禁止。</p>:<form action={operate}><input type="hidden" name="op" value="issue"/><input type="hidden" name="player" value={p.id}/><Check name="duplicates_verified">原本・メール・既払い・旧決済経路を照合済み</Check><Check name="issue_approved">個別前金発行を承認済み</Check><Btn>専用前金を発行（自動課金なし）</Btn></form>}</>}
 {p.deposit_paid_at?<p>前金受領記録あり。正式承認・残金は別手続。</p>:null}</article>)}</section>
 </>}
 <p>保護者同意、募集枠、資格、支払い、正式出場は異なる状態です。再決済・自動一斉送信・返金・残金請求はこの画面では行いません。</p></main>
}
