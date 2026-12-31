import { rbaBrand } from "@/lib/rba-brand-copy";
import styles from "./annual-development-outlook.module.css";
import { japaneseCalendar } from "./japanese-calendar-data";
import { publicProgrammeCatalogue } from "./public-programme-catalogue";
import { resolveEnglishEntry, englishStateLabel } from "@/lib/english-entry-policy";

// Editorial outlook, NOT programme inventory, reservations or payment authority.
// Keep exact dates, availability, fees and application URLs in japaneseCalendar.
export const annualDevelopmentOutlook = [
  {month:1, area:"岩手・東北／関東・関西", activity:"地域クリニック・育成リーグ・交流", player:"自分の目標を見つける", coach:"年間育成計画"},
  {month:2, area:"宮城・山形／千葉・愛知", activity:"育成合宿・クリニック・国際交流", player:"1対1と状況判断", coach:"ファンダメンタル"},
  {month:3, area:"マレーシア／千葉", activity:"海外での学び・国内育成キャンプ", player:"スペーシングと判断", coach:"ゲームの原理原則"},
  {month:4, area:"東京・秋田／広島・福岡", activity:"春の巡回・地域・国際交流", player:"ボールを持たない動き", coach:"練習の設計"},
  {month:5, area:"宮城・愛知／関西", activity:"地域クリニック・チーム支援", player:"パスとカット", coach:"ゲームベースの指導"},
  {month:6, area:"北海道・岩手／新潟", activity:"地域巡回・育成指導", player:"守備の判断", coach:"ディフェンスの設計"},
  {month:7, area:"東北／沖縄", activity:"夏季クリニック・国際キャンプ構想", player:"トランジション", coach:"速攻の原理原則"},
  {month:8, area:"石垣島／台湾・国内各地", activity:"夏季キャンプ・交流構想", player:"異なるプレー環境を知る", coach:"国際的な育成環境"},
  {month:9, area:"愛知・三重／関西", activity:"地域クリニック・実戦形式の学び", player:"身体づくりと動き", coach:"S&Cと安全な負荷"},
  {month:10, area:"東北・関東／北海道", activity:"秋の全国巡回・実戦指導", player:"プレーの振り返り", coach:"選手起用と評価"},
  {month:11, area:"九州／台湾・マレーシア", activity:"地域巡回・国際交流構想", player:"主体性と仲間との協力", coach:"チームづくり"},
  {month:12, area:"沖縄／佐賀・九州", activity:"冬季クリニック・キャンプ構想", player:"一年の成長を振り返る", coach:"年間指導レビュー"},
] as const;


// Annual editorial snapshot supplied by the representative, 2026-12-10.
// Exact dates are candidates unless the authoritative calendar confirms a current listing.
// This is not a registration catalogue or a source of payment authorisation.
type PlanRow={month:string;date:string;title:string;area:string;state:string;calendarId?:string;note?:string};
const domesticPlan:PlanRow[]=[
  {month:"1月",date:"1/23",title:"岩手・宮古クリニック",area:"東北",state:"公式案内確認",calendarId:"iwate-miyako-20270123"},
  {month:"1月",date:"1/24",title:"千葉育成リーグ",area:"関東",state:"調整中",calendarId:"chiba-development-league-2027-01-24"},
  {month:"2月",date:"2/6–7",title:"東北育成合宿",area:"東北",state:"調整中",note:"志津川・代替会場を調整。新規受付は最新正式案内を確認"},
  {month:"2月",date:"2/14",title:"山形・新庄 ND CLINIC",area:"東北",state:"所属者限定",note:"ND所属選手向け。一般募集ではありません"},
  {month:"2月",date:"2/21",title:"BACKBONE CHIBA ROUND 1",area:"関東",state:"公式案内確認",calendarId:"backbone-chiba-2027"},
  {month:"2月",date:"2/23",title:"愛知・豊田 1DAY CLINIC",area:"中部",state:"公式案内確認",calendarId:"aichi-2027"},
  {month:"2月",date:"2/27–28",title:"RIZEHOPE JAPAN 2027",area:"東北",state:"審査・受付",calendarId:"rizehope-2027"},
  {month:"3月",date:"3/27–28",title:"千葉・神崎 育成キャンプ",area:"関東",state:"公式案内確認",calendarId:"chiba-camp-2027"},
  {month:"4月",date:"4/4",title:"東京クリニック",area:"関東",state:"構想",note:"会場未確保"},
  {month:"4月",date:"4/11",title:"秋田・にかほクリニック",area:"東北",state:"構想",calendarId:"nikaho-2027"},
  {month:"4月",date:"4月下旬",title:"福岡・日比 U13交流",area:"九州",state:"調整中",calendarId:"fukuoka-global-youth-cup-2027"},
  {month:"5–6月",date:"日程未定",title:"地域巡回・チーム支援",area:"東北・北海道・中部・関西",state:"構想",note:"月別テーマの企画構想。開催地・日程は未確定"},
  {month:"7–8月",date:"7/29–8/1",title:"沖縄夏季国際キャンプ",area:"沖縄",state:"優先候補",note:"国際交流計画にも掲載する同一企画"},
  {month:"9–12月",date:"日程未定",title:"秋冬の地域クリニック・育成キャンプ",area:"東北・関東・中部・関西・九州",state:"構想",note:"年間の方向性。正式募集は個別案内"},
  {month:"通年",date:"年間",title:"仙台拠点／全国巡回／オンライン育成",area:"全国",state:"継続活動"},
];
const globalPlan:PlanRow[]=[
  {month:"1月",date:"1/6–7",title:"神戸・グアム U14交流",area:"日本・グアム",state:"調整中",calendarId:"kobe-guam-u14-2027"},
  {month:"1月",date:"1月",title:"豪州チームの関西交流",area:"日本・豪州",state:"候補"},
  {month:"1–2月",date:"1月下旬／2月上旬",title:"台湾 × 沖縄 冬季交流",area:"台湾・沖縄",state:"候補",note:"2/2–5を優先検討。代替日は択一、開催未確定"},
  {month:"2月",date:"2/11–16",title:"中国・深圳 JAPAN EXPERIENCE",area:"中国・日本",state:"調整中",note:"受入条件・担当者確認中"},
  {month:"2月",date:"2/15–19",title:"上海 U12 日本交流",area:"中国・日本",state:"候補"},
  {month:"2月",date:"2月上旬",title:"ペナン 個人日本研修",area:"マレーシア・日本",state:"調整中",note:"個別相談・日程未確定"},
  {month:"3月",date:"3月",title:"マレーシア育成・交流",area:"マレーシア",state:"構想",note:"個別の開催・募集は正式案内で確認"},
  {month:"4月",date:"4月下旬",title:"福岡・日比 U13交流",area:"日本・フィリピン",state:"調整中",calendarId:"fukuoka-global-youth-cup-2027",note:"国内計画と同じ企画"},
  {month:"5月",date:"5/13–16",title:"海南島 HAWKS INVITATIONAL",area:"中国",state:"候補",note:"RBAの出場は未確定"},
  {month:"7–8月",date:"7/29–8/1",title:"沖縄夏季国際キャンプ",area:"日本・台湾",state:"優先候補",note:"国内計画と同じ企画。日程・会場未確定"},
  {month:"8月",date:"8/2–8",title:"米国・オハイオ育成研修",area:"米国",state:"見積中",note:"移動・引率・費用等を確認中"},
  {month:"通年",date:"時期調整",title:"中国 年間提携／豪州 双方向交流／マレーシア 継続連携",area:"国際連携",state:"構想"},
];

// English editorial translations keyed to the same plan rows; no independent date inventory.
const englishPlanText:Record<string,{title:string;area:string;note:string}>={
  "岩手・宮古クリニック": {
    "title": "Miyako Development Clinic",
    "area": "Iwate · Tohoku",
    "note": "Taro Community Center, Miyako"
  },
  "千葉育成リーグ": {
    "title": "Chiba Development League",
    "area": "Chiba · Kanto",
    "note": ""
  },
  "東北育成合宿": {
    "title": "Tohoku Residential Development Camp",
    "area": "Tohoku",
    "note": "Venue and alternatives under review. Check the latest official notice before applying."
  },
  "山形・新庄 ND CLINIC": {
    "title": "Shinjo ND Development Clinic",
    "area": "Yamagata · Tohoku",
    "note": "For NEW DIRECTIONS players only; not a public registration."
  },
  "BACKBONE CHIBA ROUND 1": {
    "title": "BACKBONE CHIBA — Round 1",
    "area": "Chiba · Kanto",
    "note": ""
  },
  "愛知・豊田 1DAY CLINIC": {
    "title": "Toyota One-Day Development Clinic",
    "area": "Aichi · Chubu",
    "note": ""
  },
  "RIZEHOPE JAPAN 2027": {
    "title": "RIZEHOPE JAPAN 2027",
    "area": "Miyagi · Tohoku",
    "note": "Eligibility and participation review; overseas teams require individual written terms."
  },
  "千葉・神崎 育成キャンプ": {
    "title": "Kozaki Development Camp",
    "area": "Chiba · Kanto",
    "note": ""
  },
  "東京クリニック": {
    "title": "Tokyo Development Clinic",
    "area": "Tokyo · Kanto",
    "note": "Venue not secured."
  },
  "秋田・にかほクリニック": {
    "title": "Nikaho Development Clinic",
    "area": "Akita · Tohoku",
    "note": ""
  },
  "福岡・日比 U13交流": {
    "title": "Japan–Philippines U13 Exchange",
    "area": "Fukuoka · Japan / Philippines",
    "note": "One programme, shown in both domestic and international plans."
  },
  "地域巡回・チーム支援": {
    "title": "Regional clinics and team support",
    "area": "Tohoku, Hokkaido, Chubu and Kansai",
    "note": "Planning direction only; dates and venues not confirmed."
  },
  "沖縄夏季国際キャンプ": {
    "title": "Okinawa Summer International Camp",
    "area": "Okinawa · Japan",
    "note": "Priority window under consideration; one programme in both plans."
  },
  "秋冬の地域クリニック・育成キャンプ": {
    "title": "Autumn and winter clinics and camps",
    "area": "Tohoku, Kanto, Chubu, Kansai and Kyushu",
    "note": "Planning direction only; check individual announcements."
  },
  "仙台拠点／全国巡回／オンライン育成": {
    "title": "Sendai-based training, nationwide clinics and online learning",
    "area": "Japan · Online",
    "note": ""
  },
  "神戸・グアム U14交流": {
    "title": "Kobe–Guam U14 Exchange",
    "area": "Japan / Guam",
    "note": ""
  },
  "豪州チームの関西交流": {
    "title": "Australian youth team exchange",
    "area": "Kansai · Japan / Australia",
    "note": "Proposed; arrangements not confirmed."
  },
  "台湾 × 沖縄 冬季交流": {
    "title": "Taiwan–Okinawa Winter Exchange",
    "area": "Taiwan / Okinawa",
    "note": "2–5 February is the preferred window; alternatives are mutually exclusive."
  },
  "中国・深圳 JAPAN EXPERIENCE": {
    "title": "Shenzhen youth team — Japan Experience",
    "area": "China / Japan",
    "note": "Programme and staffing under discussion."
  },
  "上海 U12 日本交流": {
    "title": "Shanghai U12 Exchange in Japan",
    "area": "China / Japan",
    "note": ""
  },
  "ペナン 個人日本研修": {
    "title": "Individual player development visit from Malaysia",
    "area": "Malaysia / Japan",
    "note": "Private consultations; dates subject to agreement."
  },
  "マレーシア育成・交流": {
    "title": "Malaysia development and exchange",
    "area": "Malaysia",
    "note": "Check individual announcements for dates and registration."
  },
  "海南島 HAWKS INVITATIONAL": {
    "title": "Hainan Hawks Invitational",
    "area": "China",
    "note": "RBA participation has not been confirmed."
  },
  "米国・オハイオ育成研修": {
    "title": "Ohio Development Programme",
    "area": "United States",
    "note": "Quotation, travel and supervision arrangements under review."
  },
  "中国 年間提携／豪州 双方向交流／マレーシア 継続連携": {
    "title": "Long-term development partnerships",
    "area": "China, Australia and Malaysia",
    "note": "Potential collaborations, not confirmed agreements."
  }
};
const monthNames=["January","February","March","April","May","June","July","August","September","October","November","December"];
const enMonth=(value:string)=>value==="通年"?"Year-round":value.replace(/(\d+)(?:–(\d+))?月/g,(_,a,b)=>monthNames[Number(a)-1]+(b?"–"+monthNames[Number(b)-1]:""));
function enDate(value:string){
  if(value==="日程未定"||value==="時期調整")return "Dates to be agreed";
  if(value==="年間")return "Year-round";
  if(value==="1月下旬／2月上旬")return "Late Jan / early Feb";
  if(value==="2月上旬")return "Early February";
  if(value==="4月下旬")return "Late April";
  if(/^\d+月$/.test(value))return enMonth(value);
  const m=value.match(/^(\d+)\/(\d+)(?:–(?:(\d+)\/)?(\d+))?$/);
  if(!m)return "Dates to be confirmed";
  const a=monthNames[Number(m[1])-1].slice(0,3),b=monthNames[Number(m[3]||m[1])-1].slice(0,3);
  return m[4]?(a===b?m[2]+"–"+m[4]+" "+a:m[2]+" "+a+" – "+m[4]+" "+b):m[2]+" "+a;
}
const englishStatus:Record<string,string>={"候補":"Proposed","調整中":"In discussion","所属者限定":"Members only","公式案内確認":"Check official details","審査・受付":"Review required","構想":"Planning concept","優先候補":"Preferred window","継続活動":"Ongoing activities","見積中":"Quotation pending"};
function englishCanonicalDate(event:ReturnType<typeof japaneseCalendar>[number]){
  const format=(date:string)=>new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));
  return format(event.startDate)+(event.endDate&&event.endDate!==event.startDate?" – "+format(event.endDate):"");
}

const domesticNodes=[{label:"東北",x:223,y:88},{label:"関東",x:206,y:145},{label:"中部",x:160,y:178},{label:"関西",x:113,y:204},{label:"九州",x:58,y:245},{label:"沖縄",x:48,y:295}] as const;
const globalNodes=[{label:"中国",x:87,y:55},{label:"台湾",x:91,y:112},{label:"マレーシア",x:70,y:202},{label:"フィリピン",x:205,y:205},{label:"グアム",x:261,y:156},{label:"豪州",x:260,y:270},{label:"米国",x:280,y:40}] as const;
function RegionDiagram({global=false,english=false}:{global?:boolean;english?:boolean}){
  const nodes=global?globalNodes:domesticNodes;
  const hub=global?{x:178,y:86}:{x:235,y:52};
  const labels:Record<string,string>={"東北":"Tohoku","関東":"Kanto","中部":"Chubu","関西":"Kansai","九州":"Kyushu","沖縄":"Okinawa","中国":"China","台湾":"Taiwan","マレーシア":"Malaysia","フィリピン":"Philippines","グアム":"Guam","豪州":"Australia","米国":"USA"};
  return <figure className={styles.diagram}>
    <svg viewBox="0 0 330 340" role="img" aria-label={english?(global?"Conceptual diagram of international exchanges centred on Japan":"Conceptual diagram of regional clinics centred on Sendai"):(global?"日本を中心とした国際交流の概念図":"仙台を中心とした国内巡回の地域概念図")}>
      <rect x="0" y="0" width="330" height="340" rx="12" fill="#F7F3EB"/>
      {nodes.map(n=><path key={n.label} d={`M${hub.x} ${hub.y} Q${(hub.x+n.x)/2+18} ${(hub.y+n.y)/2-18} ${n.x} ${n.y}`} stroke="#82692f" strokeWidth="1.4" strokeDasharray="5 5" fill="none"/>)}
      {!global&&<path d="M248 27 L224 76 L222 110 L201 145 L161 181 L119 207 L66 246 L48 290" fill="none" stroke="#C9A86A" strokeWidth="13" opacity=".25" strokeLinecap="round" strokeLinejoin="round"/>}
      {nodes.map(n=><g key={n.label}><circle cx={n.x} cy={n.y} r="8" fill="#FF6B1A" stroke="#fff" strokeWidth="2"/><rect x={n.x-43} y={n.y+12} width="86" height="24" rx="3" fill="#0B1F3A"/><text x={n.x} y={n.y+28} textAnchor="middle" fill="#F7F3EB" fontSize="11" fontWeight="700">{english?labels[n.label]:n.label}</text></g>)}
      <circle cx={hub.x} cy={hub.y} r="12" fill="#C9A86A" stroke="#0B1F3A" strokeWidth="2"/><text x={hub.x} y={hub.y-18} fontSize="13" fontWeight="800" textAnchor="middle" fill="#0B1F3A">{english?(global?"Japan":"Sendai"):(global?"日本":"仙台拠点")}</text>
    </svg>
    <figcaption>{english?(global?"International connections — conceptual diagram, not a map of confirmed journeys.":"Domestic regions — conceptual diagram, not confirmed venues or routes."):<>{global?"国際交流の対象地域":"国内展開エリア"}｜概念図（位置・経路・開催確約を示す地図ではありません）</>}</figcaption>
  </figure>;
}
function PlanBoard({global=false,english=false,events}:{global?:boolean;english?:boolean;events:ReturnType<typeof japaneseCalendar>}){
  const sourceRows=global?globalPlan:domesticPlan;
  const rows=sourceRows.map(row=>{
    const event=row.calendarId?events.find(e=>e.id===row.calendarId):undefined;
    // Never describe a missing canonical event as still accepting applications.
    const state=event?(event.registrationClosed?"新規受付終了":event.status||"公式案内確認"):row.calendarId?"最新案内確認":row.state;
    const tone=state.includes("終了")?"closed":state.includes("決済受付中")?"open":state.includes("調整")||state.includes("見積")||state.includes("審査")||state.includes("条件")||state.includes("無料")||state.includes("限定")||state.includes("申込受付")?"review":"planned";
    // Use the current canonical dates (not a stale editorial copy) whenever available.
    const date=event?event.date[1]:row.date;
    const month=event?Number(event.startDate.slice(5,7))+"月":row.month;
    const policy=event?resolveEnglishEntry(event.id,!!event.infoOnly,!!event.registrationClosed):undefined;
    const translated=englishPlanText[row.title];
    const enState=policy?englishStateLabel[policy.state]:row.calendarId?"Check latest official details":englishStatus[row.state]||"To be confirmed";
    const enTone=policy?.state==="registration"?"open":policy?.state==="closed"?"closed":policy?.state==="enquiry"||(!policy&&tone==="review")?"review":"planned";
    return {...row,event,state:english?enState:state,tone:english?enTone:tone,date:english?(event?englishCanonicalDate(event):enDate(row.date)):date,month:english?enMonth(month):month,title:english?(translated?.title||"Programme under review"):row.title,area:english?(translated?.area||"Location to be confirmed"):row.area,note:english?translated?.note:row.note,sortMonth:parseInt(month,10)||99};
  }).sort((a,b)=>a.sortMonth-b.sortMonth);
  const months=[...new Set(rows.map(r=>r.month))];
  return <section id={global?"annual-global-2027":"annual-domestic-2027"} className={styles.board} aria-labelledby={global?"annual-global-title":"annual-domestic-title"}>
    <header className={styles.boardHeader}><p>{global?"INTERNATIONAL ACTIVITY PLAN":"JAPAN ANNUAL PLAN"} 2027</p><h3 id={global?"annual-global-title":"annual-domestic-title"}>{english?(global?"Global activity plan":"Japan domestic plan"):(global?"海外・国際交流計画":"国内年間計画")}</h3><span>{english?(global?"Potential knows no borders.":"Connecting communities through development."):(global?rbaBrand.global:"地方をつなぐ。育成をつなぐ。")}</span></header>
    <div className={styles.legend} aria-label={english?"Programme status legend":"開催状況の凡例"}>{english?<><span data-tone="open">Registration details</span><span data-tone="review">Enquiry / approval first</span><span data-tone="planned">Proposed / information only</span><span data-tone="closed">Closed</span><p>Registration status is not a guarantee of participation.</p></>:<><span data-tone="open">申込・決済受付中</span><span data-tone="review">審査・意向・条件調整</span><span data-tone="planned">構想・候補・公式案内確認</span><span data-tone="closed">受付終了</span><p>色と文字で区別しています。受付状態と開催・参加の確約は別です。</p></>}</div>
    <div className={styles.boardLayout}><RegionDiagram global={global} english={english}/><div className={styles.timeline}>
      {months.map(month=><section className={styles.monthGroup} key={month}><h4>{month}</h4><ul>{rows.filter(r=>r.month===month).map(row=>{
        return <li key={row.title}><div className={styles.eventLabel}><span className={styles.eventArea}>{row.area}</span><strong>{row.title}</strong>{row.note&&<small>{row.note}</small>}</div><div className={styles.eventMeta}><span>{row.date}</span><span className={styles.planStatus} data-tone={row.tone}>{row.state}</span>{row.event&&<a href={(english?"#":"#event-")+row.event.id} aria-label={english?row.title+" — official programme details":row.title+"の正式な開催情報"}>{english?"Official details":"正式案内"}</a>}</div></li>;
      })}</ul></section>)}
    </div></div>
    {global&&<p className={styles.cancelled} data-cancelled-programme="korea-iyibs-2027">{english?<><strong>Incheon IYIBS 2027: RBA will not participate.</strong> This trip is cancelled for RBA; future Japan–Korea exchanges remain separate.</>:<><strong>韓国・仁川 IYIBS 2027：RBAは不参加</strong> — 今回の遠征は中止。今後の日韓育成交流とは別案件です。</>}</p>}
    <p className={styles.boardNote}>{english?"Planning snapshot: 10 December 2026. Proposed dates, discussions and quotations are not confirmed bookings or invitations. The current official programme details take precedence.":"2026年12月10日時点の計画。候補・調整中・見積中は開催や参加の確約ではありません。日程・会場・募集状況は各公式案内を優先します。"}</p>
  </section>;
}

export function AnnualDevelopmentOutlook() {
  const events=japaneseCalendar();
  return <section id="annual-plan-2027" className={styles.section} aria-labelledby="annual-plan-2027-title">
    <header className={styles.header}>
      <p className={styles.kicker}>RBA / 2027 DEVELOPMENT ROADMAP</p>
      <h2 id="annual-plan-2027-title">{rbaBrand.field}</h2>
      <p className={styles.subtitle}>2027年 年間育成計画</p>
      <p>全国各地の直接クリニック、育成キャンプ、オンラインでの学び、国内外の交流。今の所属チームを大切にしながら、ご家庭で一年の学び方を考えるためのロードマップです。</p>
      <p className={styles.notice}><strong>年間の企画構想｜開催確約ではありません。</strong> 地域・月・テーマは検討中の目安です。正式な日程、会場、対象、参加費、募集状況は、下の開催カレンダーと各企画の公式案内でご確認ください。オンラインテーマも講習日・講師・料金の確定を示すものではありません。</p>
      <nav className={styles.actions} aria-label="年間計画の次の行動">
        <a className={styles.primary} href="#official-event-calendar">正式な開催情報を見る</a>
        <a href="/ja/clinic-interest">近くでの開催を希望する（無料）</a>
        <a href="/ja/homecourt-plus">オンラインでの学びを知る</a>
      </nav>
    </header>
    <nav className={styles.boardNav} aria-label="国内と海外の年間計画"><a href="#annual-domestic-2027">国内年間計画</a><a href="#annual-global-2027">海外・国際交流計画</a><a href="#annual-learning-2027">月別の育成テーマ</a></nav>
    <PlanBoard events={events}/>
    <PlanBoard global events={events}/>
    <h3 id="annual-learning-2027" className={styles.learningTitle}>12か月の育成テーマ・巡回構想</h3>
    <div className={styles.grid}>
      {annualDevelopmentOutlook.map(item=><article key={item.month} className={styles.card}>
        <p className={styles.month}><span>{String(item.month).padStart(2,"0")}</span>月</p>
        <p className={styles.state}>企画構想・日程未確定</p>
        <h3>{item.area}</h3>
        <p>{item.activity}</p>
        <dl><div><dt>選手の学びのテーマ案</dt><dd>{item.player}</dd></div><div><dt>指導者の学びのテーマ案</dt><dd>{item.coach}</dd></div></dl>
      </article>)}
    </div>
    <footer className={styles.footer}><strong>日程・費用を確認してから、ご家庭のペースで。</strong><p>年間計画への参加義務や一括契約はありません。開催希望登録は無料で、予約・参加確約・支払いは発生しません。一般参加に有料会員登録は不要です（一部企画の対象・参加条件は個別案内に従います）。</p><a href="/ja/opportunities">対象年代・地域から開催情報を探す →</a></footer>
  </section>;
}

const englishLearningThemes=[
 ["Personal goals","Annual development planning"],["One-on-one play and decisions","Fundamentals"],
 ["Spacing and decision-making","Principles of the game"],["Off-ball movement","Practice design"],
 ["Passing and cutting","Game-based coaching"],["Defensive decisions","Defensive practice design"],
 ["Transition play","Fast-break principles"],["Learning in different environments","International development environments"],
 ["Movement and physical preparation","Strength and conditioning; safe training loads"],["Reflecting on game performance","Player opportunities and assessment"],
 ["Initiative and teamwork","Team development"],["Reviewing a year of growth","Annual coaching review"]
] as const;
export function EnglishAnnualDevelopmentOutlook(){
  const events=publicProgrammeCatalogue("en").filter(p=>!p.ongoing);
  return <section id="annual-plan-2027" className={styles.section} aria-labelledby="annual-plan-2027-title" lang="en">
    <header className={styles.header}><p className={styles.kicker}>RIOT BASKETBALL ACADEMY / 2027 DEVELOPMENT ROADMAP</p><h2 id="annual-plan-2027-title">Excellence in development. Freedom to grow.</h2><p className={styles.subtitle}>Japan and international annual plans</p><p>From regional clinics and camps to coach education, online learning and international exchanges, explore a year of meaningful development while respecting each player&apos;s existing team and education.</p><p className={styles.notice}><strong>Planning guide — not a booking confirmation.</strong> Check the latest official programme for age eligibility, dates, venue, fees, availability and cancellation terms. Proposed exchanges are not invitations or confirmed places. Online themes are not confirmed class dates or fees.</p><nav className={styles.actions} aria-label="Next steps"><a className={styles.primary} href="#official-programmes">Current official events</a><a href="/international/japan-experience">Plan a team visit to Japan</a><a href="/contact">Discuss a programme</a></nav></header>
    <nav className={styles.boardNav} aria-label="Annual plan sections"><a href="#annual-domestic-2027">Japan domestic plan</a><a href="#annual-global-2027">International plan</a><a href="#annual-learning-2027">Monthly learning themes</a></nav>
    <PlanBoard english events={events}/><PlanBoard english global events={events}/>
    <h3 id="annual-learning-2027" className={styles.learningTitle}>Twelve months of learning</h3><div className={styles.grid}>{annualDevelopmentOutlook.map((item,i)=><article className={styles.card} key={item.month}><p className={styles.month}><span>{String(item.month).padStart(2,"0")}</span> / {monthNames[i]}</p><p className={styles.state}>Editorial learning themes — dates not confirmed</p><dl><div><dt>For players</dt><dd>{englishLearningThemes[i][0]}</dd></div><div><dt>For coaches</dt><dd>{englishLearningThemes[i][1]}</dd></div></dl></article>)}</div>
    <footer className={styles.footer}><strong>Choose the next step that suits your family or team.</strong><p>No annual contract or membership is required to view this plan. General events do not require a paid membership unless their individual eligibility rules say otherwise. A preliminary enquiry does not reserve a place or require payment.</p><a href="/opportunities">Browse official opportunities →</a></footer>
  </section>;
}

const chineseTitles:Record<string,[string,string]>={"岩手・宮古クリニック":["岩手・宮古籃球培育課程","岩手・宫古篮球训练营"],"千葉育成リーグ":["千葉青少年培育聯賽","千叶青少年发展联赛"],"東北育成合宿":["東北地區住宿式培育營","东北地区住宿式训练营"],"山形・新庄 ND CLINIC":["山形・新庄 ND 專屬培育課程","山形・新庄 ND 专属训练营"],"BACKBONE CHIBA ROUND 1":["BACKBONE CHIBA 第一站","BACKBONE CHIBA 第一站"],"愛知・豊田 1DAY CLINIC":["愛知・豐田一日培育課程","爱知・丰田一日训练营"],"RIZEHOPE JAPAN 2027":["RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027"],"千葉・神崎 育成キャンプ":["千葉・神崎培育營","千叶・神崎训练营"],"東京クリニック":["東京籃球培育課程","东京篮球训练营"],"秋田・にかほクリニック":["秋田・仁賀保培育課程","秋田・仁贺保训练营"],"福岡・日比 U13交流":["福岡・日本與菲律賓 U13 交流","福冈・日本与菲律宾 U13 交流"],"地域巡回・チーム支援":["地方巡迴培育與球隊支援","地方巡回训练与球队支持"],"沖縄夏季国際キャンプ":["沖繩夏季國際籃球營","冲绳夏季国际篮球营"],"秋冬の地域クリニック・育成キャンプ":["秋冬地方巡迴培育營","秋冬地方巡回训练营"],"仙台拠点／全国巡回／オンライン育成":["仙台基地／日本全國巡迴／線上學習","仙台基地／日本全国巡回／线上学习"],"神戸・グアム U14交流":["神戶・關島 U14 交流","神户・关岛 U14 交流"],"豪州チームの関西交流":["澳洲青少年球隊關西交流","澳大利亚青少年球队关西交流"],"台湾 × 沖縄 冬季交流":["台灣 × 沖繩冬季交流","台湾 × 冲绳冬季交流"],"中国・深圳 JAPAN EXPERIENCE":["中國深圳青少年赴日交流","中国深圳青少年赴日交流"],"上海 U12 日本交流":["上海 U12 赴日交流","上海 U12 赴日交流"],"ペナン 個人日本研修":["馬來西亞檳城球員個別赴日研習","马来西亚槟城球员个人赴日研修"],"マレーシア育成・交流":["馬來西亞籃球培育與交流","马来西亚篮球培养与交流"],"海南島 HAWKS INVITATIONAL":["海南島 HAWKS INVITATIONAL","海南岛 HAWKS INVITATIONAL"],"米国・オハイオ育成研修":["美國俄亥俄州培育研習","美国俄亥俄州篮球研修"],"中国 年間提携／豪州 双方向交流／マレーシア 継続連携":["中國年度合作／澳洲雙向交流／馬來西亞持續合作","中国年度合作／澳大利亚双向交流／马来西亚持续合作"]};
const chineseStatus:Record<string,[string,string]>={"候補":["候選方案","候选方案"],"調整中":["籌備協調中","筹备协调中"],"所属者限定":["限指定球隊成員","限指定球队成员"],"公式案内確認":["請確認官方公告","请确认官方公告"],"審査・受付":["須審核","须审核"],"構想":["規劃構想","规划构想"],"優先候補":["優先候選日期","优先候选日期"],"継続活動":["持續活動","持续活动"],"見積中":["報價確認中","报价确认中"]};
const chineseNotes:Record<string,[string,string]>={
 "東北育成合宿":["場地與替代方案仍在確認，請先查閱最新公告。","场地与替代方案仍在确认，请先查阅最新公告。"],
 "山形・新庄 ND CLINIC":["僅限 NEW DIRECTIONS 所屬球員，並非公開招生。","仅限 NEW DIRECTIONS 所属球员，并非公开招生。"],
 "RIZEHOPE JAPAN 2027":["須審核資格；海外球隊須先取得個別書面報價及條件。","须审核资格；海外球队须先取得单独书面报价及条件。"],
 "台湾 × 沖縄 冬季交流":["優先評估2月2日至5日；其他日期僅為替代方案。","优先评估2月2日至5日；其他日期仅为备选方案。"],
 "沖縄夏季国際キャンプ":["與國內計畫為同一活動，場地與日期尚未確定。","与国内计划为同一活动，场地与日期尚未确定。"],
 "福岡・日比 U13交流":["與國內／國際計畫為同一活動。","与国内／国际计划为同一活动。"],
 "ペナン 個人日本研修":["個別諮詢，日期尚未確定。","个人咨询，日期尚未确定。"],
 "海南島 HAWKS INVITATIONAL":["RBA尚未確認參賽。","RBA尚未确认参赛。"],
 "米国・オハイオ育成研修":["報價、交通及隨隊監督安排仍在確認。","报价、交通及随队监护安排仍在确认。"]
};
const chineseThemes=[
 ["個人學習目標","个人学习目标"],["一對一與判斷","一对一与判断"],["空間運用與決策","空间运用与决策"],["無球跑動","无球跑动"],["傳球與切入","传球与切入"],["防守判斷","防守判断"],["攻守轉換","攻守转换"],["不同環境中的學習","不同环境中的学习"],["動作與體能準備","动作与体能准备"],["比賽回顧","比赛回顾"],["主動性與團隊合作","主动性与团队合作"],["年度成長回顧","年度成长回顾"]
] as const;
function ChinesePlanBoard({simplified=false,global=false,events}:{simplified?:boolean;global?:boolean;events:ReturnType<typeof japaneseCalendar>}){
 const n=simplified?1:0;
 const t=(a:string,b:string)=>simplified?b:a;
 const rows=(global?globalPlan:domesticPlan).map(row=>{
  const event=row.calendarId?events.find(e=>e.id===row.calendarId):undefined;
  const policy=event?resolveEnglishEntry(event.id,!!event.infoOnly,!!event.registrationClosed):undefined;
  const state=policy?.state==="closed"?t("報名已結束","报名已结束"):policy?.state==="registration"?t("查看正式報名資訊","查看正式报名信息"):policy?.state==="enquiry"?t("先諮詢／審核","先咨询／审核"):policy?t("查看官方公告","查看官方公告"):row.calendarId?t("請確認最新公告","请确认最新公告"):chineseStatus[row.state]?.[n]||t("待確認","待确认");
  const tone=policy?.state==="closed"?"closed":policy?.state==="registration"?"open":policy?.state==="enquiry"||row.state==="調整中"||row.state==="見積中"?"review":"planned";
  const date=event?event.startDate+(event.endDate&&event.endDate!==event.startDate?" ～ "+event.endDate:""):row.date.replace("日程未定","日期待定").replace("時期調整",t("時間待定","时间待定")).replace("年間","全年");
  const month=event?Number(event.startDate.slice(5,7))+"月":row.month==="通年"?"全年":row.month;
  return {...row,month,date,state,tone,title:chineseTitles[row.title]?.[n]||t("活動待確認","活动待确认"),note:chineseNotes[row.title]?.[n],order:parseInt(month,10)||99};
 }).sort((a,b)=>a.order-b.order);
 const months=[...new Set(rows.map(r=>r.month))];
 const nodes=global?globalNodes:domesticNodes;
 const hub=global?{x:178,y:86}:{x:235,y:52};
 const labels:Record<string,[string,string]>={"東北":["東北","东北"],"関東":["關東","关东"],"中部":["中部","中部"],"関西":["關西","关西"],"九州":["九州","九州"],"沖縄":["沖繩","冲绳"],"中国":["中國","中国"],"台湾":["台灣","台湾"],"マレーシア":["馬來西亞","马来西亚"],"フィリピン":["菲律賓","菲律宾"],"グアム":["關島","关岛"],"豪州":["澳洲","澳大利亚"],"米国":["美國","美国"]};
 const id=(simplified?"zh-hans":"zh-hant")+(global?"-global":"-domestic");
 return <section id={id} className={styles.board} aria-labelledby={id+"-title"}>
 <header className={styles.boardHeader}><p>{global?"GLOBAL ACTIVITY PLAN 2027":"JAPAN ANNUAL PLAN 2027"}</p><h3 id={id+"-title"}>{global?t("國際交流年度計畫","国际交流年度计划"):t("日本國內年度計畫","日本国内年度计划")}</h3><span>{global?t("潛能，不受國界限制。","潜能，不受国界限制。"):t("連結地方，陪伴成長。","连接地方，陪伴成长。")}</span></header>
 <div className={styles.legend}><span data-tone="open">{t("正式報名資訊","正式报名信息")}</span><span data-tone="review">{t("諮詢／審核／協調","咨询／审核／协调")}</span><span data-tone="planned">{t("候選／規劃","候选／规划")}</span><span data-tone="closed">{t("報名結束","报名结束")}</span></div>
 <div className={styles.boardLayout}><figure className={styles.diagram}><svg viewBox="0 0 330 340" role="img" aria-label={t("區域交流概念圖","区域交流示意图")}><rect width="330" height="340" rx="12" fill="#F7F3EB"/>{nodes.map(node=><g key={node.label}><path d={`M${hub.x} ${hub.y} L${node.x} ${node.y}`} stroke="#82692f" strokeDasharray="5 5" fill="none"/><circle cx={node.x} cy={node.y} r="8" fill="#FF6B1A" stroke="#fff" strokeWidth="2"/><rect x={node.x-43} y={node.y+12} width="86" height="24" rx="3" fill="#0B1F3A"/><text x={node.x} y={node.y+28} fill="#F7F3EB" textAnchor="middle" fontSize="11">{labels[node.label]?.[n]}</text></g>)}<circle cx={hub.x} cy={hub.y} r="12" fill="#C9A86A"/><text x={hub.x} y={hub.y-18} textAnchor="middle" fontSize="12" fill="#0B1F3A">{global?"日本":"仙台"}</text></svg><figcaption>{t("區域概念圖，非實際航線或已確認場地。","区域示意图，并非实际航线或已确认场地。")}</figcaption></figure><div className={styles.timeline}>{months.map(month=><section key={month} className={styles.monthGroup}><h4>{month}</h4><ul>{rows.filter(row=>row.month===month).map(row=><li key={row.title}><div className={styles.eventLabel}><strong>{row.title}</strong>{row.note&&<small>{row.note}</small>}</div><div className={styles.eventMeta}><span>{row.date}</span><span className={styles.planStatus} data-tone={row.tone}>{row.state}</span></div></li>)}</ul></section>)}</div></div>
 {global&&<p className={styles.cancelled}><strong>{t("韓國仁川 IYIBS 2027：RBA確定不參賽。","韩国仁川 IYIBS 2027：RBA确定不参赛。")}</strong> {t("本次遠征已取消，未來日韓交流另行規劃。","本次远征已取消，未来日韩交流另行规划。")}</p>}
 <p className={styles.boardNote}>{t("規劃基準日：2026年12月10日。候選及籌備活動不代表預約或參加資格已確認。","规划基准日：2026年12月10日。候选及筹备活动不代表预订或参加资格已确认。")}</p>
 </section>;
}
export function ChineseAnnualDevelopmentOutlook(){
 const events=publicProgrammeCatalogue("zh-tw").filter(p=>!p.ongoing);
 const render=(simplified:boolean)=>{
  const t=(a:string,b:string)=>simplified?b:a;
  return <div lang={simplified?"zh-Hans":"zh-Hant"}><header className={styles.header}><p className={styles.kicker}>RIOT BASKETBALL ACADEMY / 2027 DEVELOPMENT ROADMAP</p><h2>{t("以專業與尊重培育，讓每個孩子自由成長。","以专业与尊重培养，让每个孩子自由成长。")}</h2><p>{t("以日本仙台為基地，連結日本各地的籃球培育、國際交流與持續學習。","以日本仙台为基地，连接日本各地的篮球培养、国际交流与持续学习。")}</p><p className={styles.notice}>{t("年度計畫僅供規劃參考。報名前請確認年齡、場地、費用、名額、安全安排及取消條件；初次諮詢免費，不等於預約或參加承諾。","年度计划仅供规划参考。报名前请确认年龄、场地、费用、名额、安全安排及取消条件；首次咨询免费，不等于预订或参加承诺。")}</p><nav className={styles.actions}><a className={styles.primary} href="/zh-tw/opportunities">{t("查看官方活動資訊（繁體中文）","查看官方活动信息（繁体中文）")}</a><a href="/zh-tw/international/japan-experience">{t("赴日球隊交流（繁體中文）","赴日球队交流（繁体中文）")}</a><a href="/zh-tw/contact">{t("聯絡 RBA","联系 RBA（繁体中文）")}</a></nav></header><ChinesePlanBoard simplified={simplified} events={events}/><ChinesePlanBoard simplified={simplified} global events={events}/><h3 className={styles.learningTitle}>{t("12個月的學習主題","12个月的学习主题")}</h3><div className={styles.grid}>{chineseThemes.map((theme,i)=><article className={styles.card} key={i}><p className={styles.month}><span>{i+1}</span>月</p><h4>{theme[simplified?1:0]}</h4><p>{t("主題構想，課程日期與費用尚未確定。","主题构想，课程日期与费用尚未确定。")}</p></article>)}</div><footer className={styles.footer}><strong>{t("先確認，再決定。","先确认，再决定。")}</strong><p>{t("RBA將與您確認訓練目標、教練、場地、兒少安全、監督責任、保險、語言協助、費用明細及付款／取消條件。正式書面條件確定前，不要求支付未確定項目。交通、住宿等由適當服務商另行確認。","RBA将与您确认训练目标、教练、场地、未成年人安全、监护责任、保险、语言协助、费用明细及付款／取消条件。正式书面条件确定前，不要求支付未确定项目。交通、住宿等由适当服务商另行确认。")}</p></footer></div>;
 };
 return <section id="annual-plan-2027" className={styles.section} aria-label="2027 年度培育計畫"><nav className={styles.boardNav}><a href="#zh-hant-domestic">日本國內計畫</a><a href="#zh-hant-global">國際交流計畫</a><a href="#simplified-chinese-plan">简体中文版</a></nav>{render(false)}<details open id="simplified-chinese-plan" className={styles.chineseDetails}><summary lang="zh-Hans">简体中文｜2027 年度培养与国际交流计划</summary>{render(true)}</details></section>;
}
export function SimplifiedChineseAnnualDevelopmentOutlook(){
 const events=publicProgrammeCatalogue("zh-cn").filter(p=>!p.ongoing);
 return <section id="annual-plan-2027" className={styles.section} aria-label="2027 年度培养计划"><div lang="zh-Hans"><header className={styles.header}><p className={styles.kicker}>RIOT BASKETBALL ACADEMY / 2027 DEVELOPMENT ROADMAP</p><h2>以专业与尊重培养，让每个孩子自由成长。</h2><p>以日本仙台为基地，连接日本各地的篮球培养、国际交流与持续学习。</p><p className={styles.notice}>年度计划仅供规划参考。报名前请确认年龄、场地、费用、名额、安全安排及取消条件；首次咨询免费，不等于预订或参加承诺。</p><nav className={styles.actions}><a className={styles.primary} href="/zh-cn/opportunities">查看官方活动信息</a><a href="/zh-cn/international/japan-experience">赴日球队交流</a><a href="/zh-cn/contact">联系 RBA</a></nav></header><ChinesePlanBoard simplified events={events}/><ChinesePlanBoard simplified global events={events}/><h3 className={styles.learningTitle}>12个月的学习主题</h3><div className={styles.grid}>{chineseThemes.map((theme,i)=><article className={styles.card} key={i}><p className={styles.month}><span>{i+1}</span>月</p><h4>{theme[1]}</h4><p>主题构想，课程日期与费用尚未确定。</p></article>)}</div><footer className={styles.footer}><strong>先确认，再决定。</strong><p>RBA将与您确认训练目标、教练、场地、未成年人安全、监护责任、保险、语言协助、费用明细及付款／取消条件。正式书面条件确定前，不要求支付未确定项目。交通、住宿等由适当服务商另行确认。</p></footer></div></section>;
}
