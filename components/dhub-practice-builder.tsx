"use client";
import {useState} from "react";
import {ages,durations,themes,levels,wabcSources,buildDhubPlan,type Age,type Duration,type Theme,type Level} from "@/lib/dhub-practice-plan";

export function DhubPracticeBuilder(){
  const [age,setAge]=useState<Age>("U12");
  const [players,setPlayers]=useState(12);
  const [minutes,setMinutes]=useState<Duration>(60);
  const [courts,setCourts]=useState<1|2>(1);
  const [theme,setTheme]=useState<Theme>("decision");
  const [level,setLevel]=useState<Level>("developing");
  const [copied,setCopied]=useState(false);
  const plan=buildDhubPlan({age,players,minutes,courts,theme,level});
  const output=[
    "RBA D-HUB COACH LAB / 練習計画案",age+" / "+players+"人 / "+minutes+"分 / "+plan.theme,
    "RBA独自の練習案：WABC公開資料を参照。認定・監修教材ではありません。",
    "学習目標："+plan.goal,plan.adjustment,plan.levelAdjustment,plan.rules,
    ...plan.blocks.map(x=>x.start+"〜"+(x.start+x.minutes)+"分｜"+x.title+"："+x.detail),
    "ゲーム枠の交代例（番号は匿名・3分枠に交代休憩を含む）",
    ...plan.rotation.map(r=>"第"+r.round+"枠："+r.groups.map(g=>"面"+g.court+" "+g.a.join(",")+" 対 "+g.b.join(",")).join(" ／ ")+"；休憩 "+(r.rest.join(",")||"なし")),
    "参加枠数："+plan.minSlots+"〜"+plan.maxSlots+"。実施前に安全・体調・規則・休憩を確認し、必要に応じて変更。",
    "振り返り：観察した事実／選手の感想／負担／次に変える一つ",
    ...wabcSources.map(x=>x.name+" "+x.section+" "+x.href)
  ].join("\n");
  const resetCopy=()=>setCopied(false);
  const fieldStyle={display:"grid",gap:6,minWidth:0} as const;
  const inputStyle={width:"100%",minHeight:44,border:"1px solid #64748b",borderRadius:6,padding:"8px 10px",background:"#fff",color:"#132238"} as const;
  return <section id="practice-builder" aria-labelledby="dhub-practice-builder-title" style={{margin:"28px 0",padding:"clamp(16px,3vw,28px)",border:"1px solid #bfcbd8",borderRadius:12,background:"#f5f8fb",color:"#132238",minWidth:0}}>
    <p style={{fontSize:12,fontWeight:800,letterSpacing:".08em"}}>COACH LAB / PRACTICE BUILDER</p>
    <h2 id="dhub-practice-builder-title">次の練習を、ここで組み立てる。</h2>
    <p>WABCの公開指導者教育資料を参照したRBA独自の計画案です。ゲームで観察し、問いかけと技能の調整を行い、再びゲームで試します。WABC公認・監修教材ではありません。</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,160px),1fr))",gap:14,margin:"20px 0"}}>
      <label style={fieldStyle}>年代<select style={inputStyle} value={age} onChange={e=>{setAge(e.target.value as Age);resetCopy()}}>{ages.map(x=><option key={x}>{x}</option>)}</select></label>
      <label style={fieldStyle}>参加人数<select style={inputStyle} value={players} onChange={e=>{setPlayers(Number(e.target.value));resetCopy()}}>{Array.from({length:21},(_,i)=>i+4).map(x=><option key={x} value={x}>{x}人</option>)}</select></label>
      <label style={fieldStyle}>時間<select style={inputStyle} value={minutes} onChange={e=>{setMinutes(Number(e.target.value) as Duration);resetCopy()}}>{durations.map(x=><option key={x} value={x}>{x}分</option>)}</select></label>
      <label style={fieldStyle}>安全に使える半面<select style={inputStyle} value={courts} onChange={e=>{setCourts(Number(e.target.value) as 1|2);resetCopy()}}><option value={1}>1面</option><option value={2}>2面</option></select></label>
      <label style={fieldStyle}>経験・技能の目安<select style={inputStyle} value={level} onChange={e=>{setLevel(e.target.value as Level);resetCopy()}}>{levels.map(x=><option key={x} value={x}>{({intro:"導入・初めて",developing:"発展中",challenge:"応用・挑戦"})[x]}</option>)}</select></label>
      <label style={fieldStyle}>育成テーマ<select style={inputStyle} value={theme} onChange={e=>{setTheme(e.target.value as Theme);resetCopy()}}>{(Object.keys(themes) as Theme[]).map(x=><option key={x} value={x}>{themes[x].label}</option>)}</select></label>
    </div>
    <p role="status"><strong>{plan.theme} / {minutes}分 / {players}人</strong>　{plan.adjustment}</p>
    <p><strong>学習目標：</strong>{plan.goal}</p><p>{plan.levelAdjustment} 同じ年代でも選手ごとに調整してください。</p><p>{plan.rules}</p>
    <div style={{display:"grid",gap:10}}>{plan.blocks.map(b=><article key={b.title} style={{border:"1px solid #d1dbe4",background:"#fff",borderRadius:8,padding:14}}><strong>{b.start}〜{b.start+b.minutes}分｜{b.title}</strong><p style={{margin:"8px 0 0"}}>{b.detail}</p></article>)}</div>
    <h3 style={{marginTop:24}}>ゲーム枠の交代例</h3>
    <p>{plan.sideSize}対{plan.sideSize}・使用半面{plan.usedCourts}面。選手番号は匿名の例です。参加予定枠は1人あたり{plan.minSlots}〜{plan.maxSlots}枠。各枠3分には交代と休息を含み、実出場時間・負荷の保証ではありません。</p>
    <div style={{display:"grid",gap:10}}>{plan.rotation.map(r=><div key={r.round} style={{background:"#fff",border:"1px solid #d1dbe4",padding:12,borderRadius:8}}><strong>第{r.round}枠</strong>{r.groups.map(g=><p key={g.court} style={{margin:"4px 0"}}>半面{g.court}：{g.a.join("・")} 対 {g.b.join("・")}</p>)}<p style={{margin:"4px 0",overflowWrap:"anywhere"}}>休憩：{r.rest.join("・")||"なし（必要に応じて枠内・枠間で休む）"}</p></div>)}</div>
    <p>同じ組合せが続く場合は安全を確認しながら番号を入れ替えます。2面同時に使う場合は十分な監督者と余白が必要です。不足する場合は1面に変更してください。痛み・過度な疲労・危険があれば中断し、参加枠より安全を優先します。</p>
    <label style={fieldStyle}>計画テキスト（保存したい場合はコピーしてください）<textarea readOnly value={output} rows={10} style={{...inputStyle,resize:"vertical",fontSize:14}}/></label>
    <button type="button" className="button button-dark" style={{marginTop:12}} onClick={async()=>{try{await navigator.clipboard.writeText(output);setCopied(true)}catch{setCopied(false)}}}>計画をコピー</button>
    <p role="status" style={{fontSize:13}}>{copied?"コピーしました。":"コピーできない場合はテキストを選択してコピーできます。入力内容はこの画面だけで扱い、RBAには送信・保存しません。"}</p>
    <details style={{marginTop:18}}><summary style={{cursor:"pointer",fontWeight:700}}>参照したWABC公式資料・適用範囲</summary><p>原則の参照先です。分数、3分交代枠、年代の区分、生成した練習メニューはRBA独自の設計であり、公式の必須分数・認定基準ではありません。U8・U10・U12は目安で、実年齢・経験・安全条件を優先します。</p><ul style={{paddingLeft:22}}>{wabcSources.map(x=><li key={x.href}><a href={x.href} target="_blank" rel="noreferrer">{x.name} — {x.section}</a></li>)}</ul><a href="https://about.fiba.basketball/en/wabc-documents" target="_blank" rel="noreferrer">FIBA公式資料一覧</a></details>
  </section>;
}
