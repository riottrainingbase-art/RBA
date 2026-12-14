"use client";
import { useEffect, useRef, useState } from "react";
import { sagaWinterGrades } from "@/lib/saga-winter-2026";
import styles from "./event-registration.module.css";

type Plan = { key: string; name: string; time: string; price: number; regular: number; open: boolean };
type Group = { title: string; short: string; plans: Plan[] };
const yen=(n:number)=>n.toLocaleString("ja-JP")+"円";
export function SagaRegistrationPicker({groups,formUrl,early,direct=false}:{groups:Group[];formUrl:string;early:boolean;direct?:boolean}){
  const [day,setDay]=useState(0);
  const [chosen,setChosen]=useState("");
  const [submitting,setSubmitting]=useState(false);
  const submitLock=useRef(false);
  useEffect(()=>{const reset=()=>{submitLock.current=false;setSubmitting(false);};window.addEventListener("pageshow",reset);return()=>window.removeEventListener("pageshow",reset);},[]);
  const group=groups[day];
  const plan=group.plans.find(p=>p.key===chosen);
  return <div className={styles.flow} data-event-picker="saga">
    <p className={styles.note}><strong>初めてのお申込みはこちら</strong><br/>{direct?"参加日とプランを選び、選手1名分の情報を入力。そのままStripe決済へ進めます。":"日程と料金を確認し、フォームを選手1名につき1回送信。空き枠と申込内容の確認後、RBAから届くメールのボタン1つでお支払い画面に進めます。"}</p>
    <div className={styles.panel}><h3>お申し込み済み・お支払い済みの方</h3><p>新規申込フォームから再登録しないでください。決済案内が未着の場合や支払状況が分からない場合は、RBA公式窓口で確認します。</p><a className={styles.secondary} href="mailto:riot.training.base@gmail.com?subject=佐賀WINTER%20CLINIC%20申込・決済確認">既存の申込・決済を確認する</a></div>
    <div className={styles.panel} id="multiple-sessions"><h3>午後＋夜など、選択肢にない組み合わせで参加したい方</h3><p>12月28日（月）の午後（13:00〜16:00）と夜（17:00〜19:00）の2部は、通常合計9,900円（税込）{early?"、12月20日23:59まで各部に早割が適用された場合は合計7,900円（税込）":""}です。</p>{direct?<><p>複数部を個別に希望する場合は、重複決済を防ぐため、決済前に公式LINEでご相談ください。受付状況を確認して手続き方法をご案内します。</p><a className={styles.secondary} href="https://lin.ee/5l1YG8N">複数部参加について相談する</a></>:<><p><strong>選手1名につき申込は1回です。</strong> 下の公式フォームで「第2部（午後）」を選び、「追加参加希望（選択肢にない組み合わせのみ）」に「12/28 第3部（夜）」と記入してください。他の組み合わせも、最初の部を選び残りを記入してください。</p><p>RBAが各部の空き枠と申込内容を確認後、申込確認番号付きの個別決済案内をお送りします。フォーム送信時の支払いは不要です。既に申込済みの方は再申込しないでください。</p><a className={styles.primary} href={formUrl}>複数部参加の申込フォームへ</a></>}</div>
    <p className={styles.step}>1. 参加日を選ぶ</p>
    <div className={styles.dayChoices} role="group" aria-label="参加日">
      {groups.map((g,i)=><button type="button" key={g.short} aria-pressed={day===i} disabled={submitting} onClick={()=>{setDay(i);setChosen("")}}>{g.short}</button>)}
    </div>
    <p className={styles.step}>2. 参加プランを選ぶ</p>
    <fieldset className={styles.choices}>
      <legend className={styles.srOnly}>{group.title}の参加プラン</legend>
      {group.plans.map(p=><label key={p.key} className={styles.option} data-selected={p.key===chosen}>
        <input type="radio" name="saga-plan" value={p.key} checked={p.key===chosen} disabled={!p.open||submitting} onChange={()=>{setChosen(p.key)}}/>
        <span><strong>{p.name}</strong><span className={styles.time}>{p.time}</span></span>
        <span className={styles.price}><strong>{yen(p.price)}</strong>{early&&<del>通常 {yen(p.regular)}</del>}{!p.open&&<span className={styles.small}>受付終了</span>}</span>
      </label>)}
    </fieldset>
    <div className={styles.panel} aria-live="polite" data-selected-summary>
      <p className={styles.step}>{direct?"3. 申込情報とお支払い":"3. 申込フォームへ（この時点では支払い不要）"}</p>
      {!plan?<><p>上から参加プランを選ぶと料金を確認できます。</p>{!direct&&<a className={styles.primary} href={formUrl} data-direct-application>参加申込フォームへ進む</a>}</>:<>
        <h3>{group.title}／{plan.name}</h3>
        <p className={styles.small}>{plan.time}・選手1名（税込）</p>
        <div className={styles.total}><span>参加費{early?"（早割適用時）":""}</span><strong>{yen(plan.price)}</strong></div>
        {direct?<form action="/api/clinics/saga-winter-20261228/checkout" method="post" style={{display:"grid",gap:12}} aria-busy={submitting} onSubmit={event=>{if(submitLock.current){event.preventDefault();return;}submitLock.current=true;setSubmitting(true);}}>
          <input type="hidden" name="plan" value={plan.key}/><input type="hidden" name="early" value={early?"yes":"no"}/>
          {([["guardian","保護者氏名","text",100],["email","保護者メールアドレス","email",200],["phone","緊急連絡先","tel",30],["player","選手氏名","text",100]] as const).map(([name,label,type,max])=><label key={name}>{label}（必須）<input style={{display:"block",width:"100%",padding:10,border:"1px solid #888",borderRadius:6}} name={name} type={type} required maxLength={max}/></label>)}
          <label>学年（必須）<select name="grade" required defaultValue="" style={{display:"block",width:"100%",padding:10,border:"1px solid #888",borderRadius:6}}><option value="" disabled>選択してください</option>{sagaWinterGrades.map(g=><option key={g}>{g}</option>)}</select></label>
          <label><input type="checkbox" name="consent" value="yes" required/> 保護者として参加および緊急連絡に同意します。</label>
          <label><input type="checkbox" name="terms" value="yes" required/> 料金・日程・キャンセル条件・<a href="/ja/policies" target="_blank" rel="noreferrer">参加規約</a>に同意します。</label>
          <p className={styles.small}>12月20日まで100%返金、21〜24日50%返金、25日以降原則返金なし。主催者都合は全額返金または希望に応じ振替。法令優先。既に申込済み・支払済みの方は再申込・再決済せずお問い合わせください。</p>
          <button type="submit" disabled={submitting} className={styles.primary}>{submitting?"空き枠を確認して決済画面へ移動中…":`${yen(plan.price)}のお支払いへ進む`}</button>
          {submitting&&<p role="status" className={styles.small}>このまま画面の切り替えをお待ちください。ボタンを押し直す必要はありません。</p>}
          <p className={styles.small}>決済画面で金額を確認してください。決済が成功しても、照合と参加条件の確認が完了するまでは参加確定ではありません。</p>
        </form>:<><p>フォームで同じ日程・プランを選び、選手・保護者の情報を入力してください。</p>
        <a className={styles.primary} href={formUrl} data-selected-application>このプランで申込フォームへ</a>
        <p><strong>① フォーム送信　② 個別メールの決済ボタン　③ 支払い照合後、参加確定</strong></p>
        <p className={styles.small}>申込は選手1名につき1回。申込確認番号が届くまでお支払いは不要です。支払済みの方は再決済不要です。</p>
        {early&&<p className={styles.small}>早割は12月20日23:59まで。対象の個別決済リンクには早割コード SAGA1000 を事前入力してご案内します。Stripe画面で割引後の金額を確認してからお支払いください。</p>}</>}
      </>}
    </div>
    <div className={styles.panel}><h3>すでに申し込んだ方へ</h3><p>{direct?"再登録は不要です。旧決済リンクは使用せず、RBA公式窓口で既存の申込・お支払い状況をご確認ください。":"再登録は不要です。届いた個別メールのお支払いボタンをご利用ください。決済画面ではメール記載の申込確認番号も入力してください。案内が届かない、プラン変更、支払済みの場合は公式窓口へ。"}支払済みの方は再決済不要です。</p><a className={styles.secondary} href="mailto:riot.training.base@gmail.com?subject=佐賀WINTER%20CLINIC%20申込・決済確認">申込・決済の問い合わせ</a></div>
    <details data-all-plans><summary>全10プランの料金一覧</summary>
      {groups.map(g=><div className={styles.group} key={g.title}><h3>{g.title}</h3>{g.plans.map(p=><div className={styles.plan} key={p.key}><div><strong>{p.name}</strong><span className={styles.time}>{p.time}</span></div><span className={styles.price}><strong>{yen(p.price)}</strong>{early&&<del>通常 {yen(p.regular)}</del>}</span>{p.open?<span className={styles.small}>{direct?"空きは決済前に確認":"空きは申込後確認"}</span>:<span>受付終了</span>}</div>)}</div>)}
      <p>{direct?"ご希望のプランを選び、そのままお支払いへ進んでください。":"ご希望のプランを選び、申込フォームへ。決済は個別案内後です。"}</p>
    </details>
  </div>;
}
