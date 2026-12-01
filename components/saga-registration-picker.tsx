"use client";
import { useState } from "react";
import styles from "./event-registration.module.css";

type Plan = { key: string; name: string; time: string; price: number; regular: number; open: boolean };
type Group = { title: string; short: string; plans: Plan[] };
const yen=(n:number)=>n.toLocaleString("ja-JP")+"円";
export function SagaRegistrationPicker({groups,formUrl,early}:{groups:Group[];formUrl:string;early:boolean}){
  const [day,setDay]=useState(0);
  const [chosen,setChosen]=useState("");
  const group=groups[day];
  const plan=group.plans.find(p=>p.key===chosen);
  return <div className={styles.flow} data-event-picker="saga">
    <p className={styles.note}><strong>初めてのお申込みはこちら</strong><br/>日程と料金を確認し、フォームを選手1名につき1回送信。空き枠と申込内容の確認後、RBAから届くメールのボタン1つでお支払い画面に進めます。</p>
    <p className={styles.step}>1. 参加日を選ぶ</p>
    <div className={styles.dayChoices} role="group" aria-label="参加日">
      {groups.map((g,i)=><button type="button" key={g.short} aria-pressed={day===i} onClick={()=>{setDay(i);setChosen("")}}>{g.short}</button>)}
    </div>
    <p className={styles.step}>2. 参加プランを選ぶ</p>
    <fieldset className={styles.choices}>
      <legend className={styles.srOnly}>{group.title}の参加プラン</legend>
      {group.plans.map(p=><label key={p.key} className={styles.option} data-selected={p.key===chosen}>
        <input type="radio" name="saga-plan" value={p.key} checked={p.key===chosen} disabled={!p.open} onChange={()=>{setChosen(p.key)}}/>
        <span><strong>{p.name}</strong><span className={styles.time}>{p.time}</span></span>
        <span className={styles.price}><strong>{yen(p.price)}</strong>{early&&<del>通常 {yen(p.regular)}</del>}{!p.open&&<span className={styles.small}>受付終了</span>}</span>
      </label>)}
    </fieldset>
    <div className={styles.panel} aria-live="polite" data-selected-summary>
      <p className={styles.step}>3. 申込フォームへ（この時点では支払い不要）</p>
      {!plan?<><p>上から参加プランを選ぶと料金を確認できます。すでに希望が決まっている方はフォームへ直接進めます。</p><a className={styles.primary} href={formUrl} data-direct-application>参加申込フォームへ進む</a></>:<>
        <h3>{group.title}／{plan.name}</h3>
        <p className={styles.small}>{plan.time}・選手1名（税込）</p>
        <div className={styles.total}><span>参加費{early?"（早割適用時）":""}</span><strong>{yen(plan.price)}</strong></div>
        <p>フォームで同じ日程・プランを選び、選手・保護者の情報を入力してください。</p>
        <a className={styles.primary} href={formUrl} data-selected-application>このプランで申込フォームへ</a>
        <p><strong>① フォーム送信　② 個別メールの決済ボタン　③ 支払い照合後、参加確定</strong></p>
        <p className={styles.small}>申込は選手1名につき1回。申込確認番号が届くまでお支払いは不要です。支払済みの方は再決済不要です。</p>
        {early&&<p className={styles.small}>早割は12月20日23:59まで。対象の個別決済リンクには早割コード SAGA1000 を事前入力してご案内します。Stripe画面で割引後の金額を確認してからお支払いください。</p>}
      </>}
    </div>
    <div className={styles.panel}><h3>すでに申し込んだ方へ</h3><p>再登録は不要です。届いた個別メールのお支払いボタンをご利用ください。決済画面ではメール記載の申込確認番号も入力してください。案内が届かない、プラン変更、支払済みの場合は公式窓口へ。支払済みの方は再決済不要です。</p><a className={styles.secondary} href="mailto:riot.training.base@gmail.com?subject=佐賀WINTER%20CLINIC%20申込・決済確認">申込・決済の問い合わせ</a></div>
    <details data-all-plans><summary>全10プランの料金一覧</summary>
      {groups.map(g=><div className={styles.group} key={g.title}><h3>{g.title}</h3>{g.plans.map(p=><div className={styles.plan} key={p.key}><div><strong>{p.name}</strong><span className={styles.time}>{p.time}</span></div><span className={styles.price}><strong>{yen(p.price)}</strong>{early&&<del>通常 {yen(p.regular)}</del>}</span>{p.open?<span className={styles.small}>空きは申込後確認</span>:<span>受付終了</span>}</div>)}</div>)}
      <p>ご希望のプランを選び、申込フォームへ。決済は個別案内後です。</p>
    </details>
  </div>;
}
