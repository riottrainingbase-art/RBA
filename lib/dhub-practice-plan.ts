export const ages = ["U8","U10","U12","U15","U18"] as const;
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
export const levels=["intro","developing","challenge"] as const;
export type Level=typeof levels[number];
export type Inputs = {age:Age; players:number; minutes:Duration; courts:1|2; theme:Theme; level?:Level};
export const wabcSources=[
 {name:"WABC Mini Basketball Manual",section:"1.1–1.4 / pp.2–5",href:"https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-mini-basketball-eng.pdf#page=4"},
 {name:"WABC Mini Basketball Manual",section:"2.2–2.3 / pp.7–9",href:"https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-mini-basketball-eng.pdf#page=9"},
 {name:"WABC Mini Basketball Manual",section:"5.2 / pp.33–34",href:"https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-mini-basketball-eng.pdf#page=35"},
 {name:"WABC Level 1 Manual",section:"2.1.1 / 2.1.4 / 2.1 Follow-up",href:"https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-level-manuals-level-1-eng.pdf#page=24"}
] as const;
const layouts: Record<Duration, readonly number[]> = {45:[8,5,12,4,12,4],60:[10,6,15,5,18,6],75:[10,8,20,7,24,6],90:[12,9,25,8,30,6]};
export function buildDhubPlan(input: Inputs) {
  const {age,players,minutes,courts,theme,level="developing"}=input;
  if(!ages.includes(age)||!durations.includes(minutes)||!Number.isInteger(players)||players<4||players>24||(courts!==1&&courts!==2)||!Object.hasOwn(themes,theme)||!levels.includes(level)) throw new Error("Invalid practice inputs");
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
  const mini=age==="U8"||age==="U10"||age==="U12";
  const adjustment=age==="U8"?"5〜7歳を主な目安に、楽しい移動・投げる・捕る遊びから。リングを使わないゲームも選び、技術の細かな修正を求めない。":age==="U10"?"8〜9歳を主な目安に、基本動作と遊びを優先。対人・非対人を組み合わせ、簡単なルールから。":age==="U12"?"10〜12歳を主な目安に、基本技能とゲーム理解を深める。役割を固定せず、経験・技能に応じた課題を選ぶ。":age==="U15"?"個々の経験・成熟・体調に合わせ、判断と技術をゲームに結びつける。RBAのU15方針ではゾーン守備を用いない。":"個々の技能・コンディションに応じ、より複雑な判断やゲーム状況へ段階的に進む。";
  const levelAdjustment=level==="intro"?"選択肢を減らし、広い安全な空間・低い守備圧から。必要なら非対人で短く技術を試す。":level==="challenge"?"安全と理解を確認した上で、守備の開始位置・選択肢など一つだけ変える。無理に速度や接触を増やさない。":"選手の反応を見て、一つの条件だけ易しく・難しくする。対人と非対人を行き来してよい。";
  const task=age==="U8" ? ({
    decision:"色や位置の合図で空いた場所を見つける。歩く・止まる・投げる・捕る遊びから、簡単なパスゲームへ。",
    spacing:"仲間にぶつからず空いている場所を探す遊び。近い距離の投げ捕りやリングなしのパスゲームへ。",
    shooting:"扱いやすいボールを使い、近い安全な目標に投げる遊び。適切な高さのリングがなければ別の目標を使う。",
    defense:"安全な距離を保つ追いかけ遊びと進路を選ぶゲーム。ボールを手から奪う・接触を競う課題は用いない。"
  } as const)[theme] : item.task;
  const game=age==="U8"?"遊びを再開し、簡単なルールの下で自分で選ぶ場面を観察する。リングなしや低いリングでもよい。":item.game;
  const rules=mini?"ミニバス向けWABC推奨例：全選手が各ハーフに出場できる設計、用具・コート・ルールの調整、U16未満のゾーン守備を避ける。国内大会の実際の規則は別途確認。": "RBAの実践案：全員の学習機会を確保し、競技規則と安全条件に合わせる。";
  const goal=age==="U8"?"安全に楽しみながら、移動・ボール操作・仲間との選択を経験する。":item.observe;
  const blocks=[
    {title:"準備・安全確認",detail:"床・用具・余白・体調・ボール数・指導者数を確認し、軽い動作から準備する。長い待機が生じるなら、安全に見守れる小グループや交代を使う。"},
    {title:"GAME 1 / ゲームから観察",detail:(age==="U8"?"簡単な遊び・パスゲームを開始。": "簡単なルールの少人数ゲームを始める。")+ " "+goal+" 最初の数分の反応を見て、選手に短く問いかける。"},
    {title:"QUESTION & ADAPT / 問い・技能・調整",detail:item.cue+" "+task+" "+levelAdjustment+" 人数とスペースに応じて交代する。"},
    {title:"水分・休息・調整",detail:"水分補給、体調と心理的負担を確認し、難度と交代順を見直す。休憩はここだけに限定せず必要に応じて追加する。"},
    {title:"GAME 2 / 再びゲーム",detail:game+" 半面1リングでは攻守の切り替えの一部が省かれるため、安全な全コートがあれば別途補う。3分枠には交代・休息を含む。"},
    {title:"REVIEW / 振り返り",detail:item.cue+" 最初のゲームと比べて見えた行動、選手の感想、身体・心理の負担を確認し、次回変えることを一つ決める。"}
  ].map((block,i)=>({...block,minutes:times[i],start:times.slice(0,i).reduce((a,b)=>a+b,0)}));
  return {theme:item.label,adjustment,levelAdjustment,goal,rules,blocks,rotation,appearances,sideSize,usedCourts,minSlots:Math.min(...appearances),maxSlots:Math.max(...appearances)};
}
