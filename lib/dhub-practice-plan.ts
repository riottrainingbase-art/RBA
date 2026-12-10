export const ages = ["U10","U12","U15","U18"] as const;
export const durations = [45,60,75,90] as const;
export const themes = {
  decision: {label:"認知・判断", observe:"受ける前に見た守備者・味方・空間を確認する。", task:"攻撃側が有利な開始位置から2対1、次に2対2。守備の位置でパス・ドライブ・シュートを選ぶ。", game:"通常の少人数ゲームへ戻し、制約がなくても状況に合わせて選択できるかを見る。", cue:"何を見て、何を選んだ？"},
  spacing: {label:"スペーシング・オフボール", observe:"味方と重なった位置、パスコースが開いた場面を確認する。", task:"2対2でパス後の動き直しを試す。人数を増やせる時は3対3へ。固定パターンを強制せず、空いた場所を探す。", game:"通常の少人数ゲームで、味方の移動によって新しい選択肢が生まれたかを見る。", cue:"どこに動くと味方が選びやすい？"},
  shooting: {label:"シュート選択", observe:"入った本数だけでなく、守備との距離、準備と選択を確認する。", task:"守備強度を下げた2対1から、良い機会なら打つ、寄られたら別の選択を試す。用具・距離は年代と能力に合わせる。", game:"通常の少人数ゲームで、自分たちで良いシュート機会を作れたかを見る。", cue:"そのシュートを選んだ理由は？"},
  defense: {label:"守備・切り替え", observe:"ボール移動への反応、味方との役割確認、危険な接触の有無を見る。", task:"1対1から2対2へ。相手の進路とボールの位置を確認し、無理な接触を避けて対応する。大会規則に合わせる。", game:"通常の少人数ゲームでボールが移動した後の位置と攻守交代を観察する。", cue:"ボールとリングと自分はどんな位置？"}
} as const;
export type Theme = keyof typeof themes;
export type Age = typeof ages[number];
export type Duration = typeof durations[number];
export type Inputs = {age:Age; players:number; minutes:Duration; courts:1|2; theme:Theme};
const layouts: Record<Duration, readonly number[]> = {45:[8,5,12,4,12,4],60:[10,6,15,5,18,6],75:[10,8,20,7,24,6],90:[12,9,25,8,30,6]};
export function buildDhubPlan(input: Inputs) {
  const {age,players,minutes,courts,theme}=input;
  if(!ages.includes(age)||!durations.includes(minutes)||!Number.isInteger(players)||players<4||players>24||(courts!==1&&courts!==2)||!Object.hasOwn(themes,theme)) throw new Error("Invalid practice inputs");
  const item=themes[theme];
  const usedCourts=courts===2&&players>=8?2:1;
  const sideSize=players>=usedCourts*6?3:2;
  const capacity=usedCourts*sideSize*2;
  const times=layouts[minutes];
  const rounds=times[4]/3;
  const appearances=Array.from({length:players},()=>0);
  const rotation=Array.from({length:rounds},(_,round)=>{
    const active=Array.from({length:capacity},(_,index)=>(round*capacity+index)%players+1);
    for(const id of active) appearances[id-1]++;
    const shift=round%capacity;
    const ordered=active.slice(shift).concat(active.slice(0,shift));
    const groups=Array.from({length:usedCourts},(_,court)=>{
      const start=court*sideSize*2;
      return {court:court+1,a:ordered.slice(start,start+sideSize),b:ordered.slice(start+sideSize,start+sideSize*2)};
    });
    return {round:round+1,groups,rest:Array.from({length:players},(_,i)=>i+1).filter(id=>!active.includes(id))};
  });
  const adjustment=age==="U10"?"軽い強度・短い説明から。ボールとリングを適切に選び、接触を求めない。":age==="U12"?"選択肢を絞り、全員が攻守を経験できるようにする。":age==="U15"?"守備の位置・ヘルプ・切り替えを観察し、疲労に応じて強度を調整する。":"選手の経験・コンディションを確認し、状況に応じて難度を変える。";
  const blocks=[
    {title:"準備・安全確認",detail:"床・用具・余白・体調を確認し、軽い動作から徐々に準備する。"},
    {title:"現状の観察",detail:item.observe},
    {title:"課題を試す",detail:item.task+" 人数とスペースに応じて交代し、待つ選手には休息を確保する。"},
    {title:"水分・休息・調整",detail:"水分補給、体調確認、難度と交代順の見直し。必要なら他の時間から休憩を追加する。"},
    {title:"ゲームで確かめる",detail:item.game+" 3分枠には交代・休憩を含む。実際の運動時間ではない。"},
    {title:"振り返り",detail:item.cue+" 次回変えることを一つだけ決める。"}
  ].map((block,i)=>({...block,minutes:times[i],start:times.slice(0,i).reduce((a,b)=>a+b,0)}));
  return {theme:item.label,adjustment,blocks,rotation,appearances,sideSize,usedCourts,minSlots:Math.min(...appearances),maxSlots:Math.max(...appearances)};
}
