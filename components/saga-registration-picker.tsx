"use client";
import { useState } from "react";
import styles from "./event-registration.module.css";

type Plan = { key: string; name: string; time: string; price: number; regular: number; url: string | null };
type Group = { title: string; short: string; plans: Plan[] };
const yen=(n:number)=>n.toLocaleString("ja-JP")+"円";
export function SagaRegistrationPicker({groups,formUrl,early}:{groups:Group[];formUrl:string;early:boolean}){
  const [day,setDay]=useState(0);
  const [chosen,setChosen]=useState("");
  const group=groups[day];
  const plan=group.plans.find(p=>p.key===chosen);
  const [submitted,setSubmitted]=useState(false);
  return <div className={styles.flow} data-event-picker="saga">
    <p className={styles.step}>1. 参加日を選ぶ</p>
    <div className={styles.dayChoices} role="group" aria-label="参加日">
      {groups.map((g,i)=><button type="button" key={g.short} aria-pressed={day===i} onClick={()=>{setDay(i);setChosen("");setSubmitted(false)}}>{g.short}</button>)}
    </div>
    <p className={styles.step}>2. 参加プランを選ぶ</p>
    <fieldset className={styles.choices}>
      <legend className={styles.srOnly}>{group.title}の参加プラン</legend>
      {group.plans.map(p=><label key={p.key} className={styles.option} data-selected={p.key===chosen}>
        <input type="radio" name="saga-plan" value={p.key} checked={p.key===chosen} disabled={!p.url} onChange={()=>{setChosen(p.key);setSubmitted(false)}}/>
        <span><strong>{p.name}</strong><span className={styles.time}>{p.time}</span></span>
        <span className={styles.price}><strong>{yen(p.price)}</strong>{early&&<del>通常 {yen(p.regular)}</del>}{!p.url&&<span className={styles.small}>受付終了</span>}</span>
      </label>)}
    </fieldset>
    <div className={styles.panel} aria-live="polite" data-selected-summary>
      <p className={styles.step}>3. 申込・お支払い</p>
      {!plan?<p>上から参加プランを1つ選んでください。</p>:<>
        <h3>{group.title}／{plan.name}</h3>
        <p className={styles.small}>{plan.time}・選手1名（税込）</p>
        <div className={styles.total}><span>お支払い金額{early?"（早割適用時）":""}</span><strong>{yen(plan.price)}</strong></div>
        <p>申込フォームでは「{group.title}／{plan.name}」と同じ内容を選択してください。</p>
        <a className={styles.primary} href={formUrl} target="_blank" rel="noopener noreferrer">① 参加申込フォームを開く</a>
        <label className={styles.check}><input type="checkbox" checked={submitted} onChange={e=>setSubmitted(e.target.checked)}/>申込を送信しました。まだ支払っていません。</label>
        {submitted&&plan.url?<a className={styles.primary} href={plan.url} data-selected-payment>② {yen(plan.price)}の決済へ</a>:<button type="button" className={styles.primary} disabled>② Stripeで決済する</button>}
        {early&&<p className={styles.small}>早割コードは自動入力されます。Stripeで最終金額をご確認ください。</p>}
        <p className={styles.small}>主催者の返信を待つ必要はありません。入金照合後に参加確定となります。</p>
      </>}
    </div>
    <details data-all-plans><summary>全10プランの料金・申込済みの方の決済リンク</summary>
      {groups.map(g=><div className={styles.group} key={g.title}><h3>{g.title}</h3>{g.plans.map(p=><div className={styles.plan} key={p.key}><div><strong>{p.name}</strong><span className={styles.time}>{p.time}</span></div><span className={styles.price}><strong>{yen(p.price)}</strong>{early&&<del>通常 {yen(p.regular)}</del>}</span>{p.url?<a className={styles.primary} href={p.url} aria-label={g.title+" "+p.name+"の申込後決済へ"}>申込後の決済</a>:<span>受付終了</span>}</div>)}</div>)}
      <p>申込済み・未払いの方だけご利用ください。二重決済は不要です。</p>
    </details>
  </div>;
}
