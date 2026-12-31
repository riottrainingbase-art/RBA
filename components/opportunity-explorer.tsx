"use client";

import { rbaBrand } from "@/lib/rba-brand-copy";

import styles from "./opportunity-entry.module.css";
import { programmeKind, programmeKinds, isProgrammeKind, kindLabels, type ProgrammeKind } from "./programme-categories";
import { ProgrammeBrandChooser } from "./programme-brand-chooser";
import { RegionalSchoolCallout } from "./regional-school-callout";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Bookmark, CalendarDays, CircleDollarSign, MapPin, Search, SlidersHorizontal, Users } from "lucide-react";
import { publicProgrammeCatalogue } from "./public-programme-catalogue";
import { japaneseCalendar, type CalendarProgramme } from "./japanese-calendar-data";
import { Locale, localePath, SiteFrame } from "./site-frame";
import { tr } from "./network-data";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type Region="all"|"tohoku"|"kanto"|"kansai"|"kyushu"|"okinawa"|"online"|"chubu"|"overseas";
type Age="all"|"U8"|"U10"|"U12"|"U15"|"U18"|"COACH";
type Kind="all"|"TRAIN"|"PLAY"|"TRAVEL"|"COACH";

const copy={
  ja:{title:rbaBrand.field,lead:rbaBrand.opportunitiesLead,filter:"条件を選ぶ",region:"地域",age:"対象",kind:"目的",all:"すべて",results:"件の開催予定・定期活動",empty:"条件に合う開催予定はありません。条件を変えてお探しください。",open:"募集中",date:"日程",place:"地域・会場",target:"対象",fee:"参加費",detail:"詳しく見る",apply:"公式申込へ",payment:"申込・決済案内",join:"RBA IDで、参加した経験を次につなげる",joinBody:"参加履歴や振り返り、次のおすすめ、学びをMY HOME COURTでまとめて確認できます。",regions:{tohoku:"東北",kanto:"関東",kansai:"関西",kyushu:"九州",okinawa:"沖縄",online:"オンライン"}},
  en:{title:"Find your next development opportunity.",lead:"Compare date, region, age, type, fee and availability, then continue to the official application.",filter:"Choose filters",region:"Region",age:"Age",kind:"Purpose",all:"All",results:"open programmes",empty:"No open programmes match these filters.",open:"Open",date:"Date",place:"Region / venue",target:"For",fee:"Fee",detail:"View details",apply:"Official application",payment:"Registration & payment",join:"Connect the next step with RBA ID",joinBody:"Bring participation, recommendations and learning into MY HOME COURT.",regions:{tohoku:"Tohoku",kanto:"Kanto",kansai:"Kansai",kyushu:"Kyushu",okinawa:"Okinawa",online:"Online"}},
  "zh-tw":{title:"在這裡找到下一個培育機會。",lead:"比較日期、地區、年齡、類型、費用及招募狀態，直接前往官方報名。",filter:"選擇條件",region:"地區",age:"對象",kind:"目的",all:"全部",results:"個開放報名活動",empty:"目前沒有符合條件的活動，請調整篩選。",open:"招募中",date:"日期",place:"地區・場地",target:"對象",fee:"費用",detail:"查看詳情",apply:"官方報名",payment:"報名與付款",join:"使用RBA ID連結下一步",joinBody:"在MY HOME COURT整理參加、推薦活動與學習內容。",regions:{tohoku:"東北",kanto:"關東",kansai:"關西",kyushu:"九州",okinawa:"沖繩",online:"線上"}},
  "zh-cn":{title:"在这里找到下一个培育机会。",lead:"比较日期、地区、年龄、类型、费用及招募状态，直接前往官方报名。",filter:"选择条件",region:"地区",age:"对象",kind:"目的",all:"全部",results:"个开放报名活动",empty:"目前没有符合条件的活动，请调整筛选。",open:"招募中",date:"日期",place:"地区·场地",target:"对象",fee:"费用",detail:"查看详情",apply:"官方报名",payment:"报名与付款",join:"使用RBA ID链接下一步",joinBody:"在MY HOME COURT整理参加、推荐活动与学习内容。",regions:{tohoku:"东北",kanto:"关东",kansai:"关西",kyushu:"九州",okinawa:"冲绳",online:"在线"}},
  ko:{title:"다음 성장 기회를 여기에서 찾으세요.",lead:"일정, 지역, 연령, 유형, 비용과 모집 상태를 비교하고 공식 신청으로 이동합니다.",filter:"조건 선택",region:"지역",age:"대상",kind:"목적",all:"전체",results:"개 모집 중 프로그램",empty:"조건에 맞는 모집 중 프로그램이 없습니다.",open:"모집 중",date:"일정",place:"지역・장소",target:"대상",fee:"참가비",detail:"자세히 보기",apply:"공식 신청",payment:"신청・결제 안내",join:"RBA ID로 다음 기회 연결",joinBody:"MY HOME COURT에서 참가, 추천 활동과 학습을 이어갑니다.",regions:{tohoku:"도호쿠",kanto:"간토",kansai:"간사이",kyushu:"규슈",okinawa:"오키나와",online:"온라인"}}
} as const;

export function OpportunityExplorer({locale}:{locale:Locale;authReady?:boolean}){
  const c=copy[locale];
  const router=useRouter();
  const [region,setRegion]=useState<Region>("all");
  const [age,setAge]=useState<Age>("all");
  const [kind,setKind]=useState<Kind>("all");
  const [program,setProgram]=useState<ProgrammeKind|"all">("all");
  const db=useMemo(()=>process.env.NEXT_PUBLIC_SUPABASE_URL&&process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?createClient():null,[]);
  const [userId,setUserId]=useState<string|null>(null);
  const [saved,setSaved]=useState<string[]>([]);
  const [saving,setSaving]=useState("");
  useEffect(()=>{
    const timer=window.setTimeout(()=>{
      const q=new URLSearchParams(location.search);
      const selected=q.get("program");if(isProgrammeKind(selected))setProgram(selected);
      const r=q.get("region") as Region|null; const a=q.get("age") as Age|null; const k=q.get("kind") as Kind|null;
      if(r&&["tohoku","kanto","kansai","kyushu","okinawa","online","chubu","overseas"].includes(r))setRegion(r);
      if(a&&["U8","U10","U12","U15","U18","COACH"].includes(a))setAge(a);
      if(k&&["TRAIN","PLAY","TRAVEL","COACH"].includes(k))setKind(k);
      if(!db)return;
      void db.auth.getUser().then(async({data})=>{
        const id=data.user?.id||null;setUserId(id);
        if(!id)return;
        const result=await db.from("homecourt_saves").select("item_key").eq("user_id",id).eq("item_type","opportunity");
        if(!result.error)setSaved((result.data||[]).map(item=>item.item_key));
        void db.from("analytics_events").insert({user_id:id,event_name:"opportunity_view",item_type:"opportunity_list",item_key:"opportunities",locale});
      }).catch(()=>{setUserId(null);setSaved([]);});
    },0);
    return ()=>window.clearTimeout(timer);
  },[db,locale]);
  const visible=useMemo(()=>{const source=locale==="ja"?japaneseCalendar():publicProgrammeCatalogue(locale);return source.filter(p=>(region==="all"||p.region===region)&&(age==="all"||p.ageGroups.some(group=>group===age))&&(kind==="all"||p.category===kind)&&(program==="all"||programmeKind(p)===program)).sort((a,b)=>Number(Boolean(a.ongoing))-Number(Boolean(b.ongoing))||a.startDate.localeCompare(b.startDate));},[region,age,kind,program,locale]);
  const update=(next:{region?:Region;age?:Age;kind?:Kind;program?:ProgrammeKind|"all"})=>{
    const r=next.region??region,a=next.age??age,k=next.kind??kind,p=next.program??program;
    const q=new URLSearchParams(location.search); for(const key of ["region","age","kind","program"])q.delete(key); if(r!=="all")q.set("region",r);if(a!=="all")q.set("age",a);if(k!=="all")q.set("kind",k);if(p!=="all")q.set("program",p);
    history.replaceState(null,"",`${location.pathname}${q.size?`?${q}`:""}${location.hash}`);
    if(userId&&db)void db.from("analytics_events").insert({user_id:userId,event_name:"filter_apply",item_type:"opportunity",item_key:[r,a,k,p].join(":"),locale});
  };
  async function toggleSave(p:CalendarProgramme){
    if(!db)return;
    if(!userId){router.push(`${locale==="en"?"":`/${locale}`}/my-homecourt/login?next=${encodeURIComponent(`${locale==="en"?"":`/${locale}`}/opportunities`)}`);return;}
    setSaving(p.id);
    const exists=saved.includes(p.id);
    if(exists){
      await db.from("homecourt_saves").delete().eq("user_id",userId).eq("item_type","opportunity").eq("item_key",p.id);
      setSaved(current=>current.filter(id=>id!==p.id));
    }else{
      const result=await db.from("homecourt_saves").insert({user_id:userId,item_type:"opportunity",item_key:p.id,title:tr(p.title,locale),href:locale==="ja"&&p.japaneseInfoPath?p.japaneseInfoPath:p.detailPath?localePath(locale,p.detailPath):p.applicationUrl,metadata:{category:p.category,region:p.region,start_date:p.startDate}});
      if(!result.error)setSaved(current=>[...current,p.id]);
    }
    void db.from("analytics_events").insert({user_id:userId,event_name:exists?"opportunity_unsave":"opportunity_save",item_type:"opportunity",item_key:p.id,locale});
    setSaving("");
  }

  return <SiteFrame locale={locale} languagePage="opportunities"><div className={`opportunity-page ${styles.page}`}>
    <section className="opportunity-hero section-pad"><a className="back-link" href={localePath(locale)}>← RBA</a><p className="section-index inverse"><Search size={15}/> RBA OPPORTUNITIES</p><h1>{c.title}</h1><p>{c.lead}</p>{locale==="ja"?<><p className={styles.steps}>日程を選ぶ → 内容・費用を確認 → 申し込む</p><a className={styles.heroLink} href="#opportunity-list">開催予定を日付順に見る <ArrowRight size={18}/></a><p><a className={styles.heroLink} href="/ja/schedule#annual-plan-2027">2027年 年間育成計画を見る <ArrowRight size={18}/></a></p></>:locale==="en"?<p><a className={styles.heroLink} href="/schedule#annual-plan-2027">Explore the 2027 annual plans <ArrowRight size={18}/></a></p>:null}</section>
    <div className="section-pad"><ProgrammeBrandChooser locale={locale} compact/></div>
    <section className="opportunity-controls section-pad" aria-label={c.filter}><div className="opportunity-filter-head"><SlidersHorizontal/><div><p className="section-index">FILTER</p><h2>{c.filter}</h2></div><strong>{visible.length}{c.results}</strong></div><div className={styles.programFilter} role="group" aria-label={({ja:"商品別に絞り込む",en:"Filter by programme","zh-tw":"依活動類型篩選","zh-cn":"依活动类型筛选",ko:"프로그램별 필터"})[locale]}>{(["all",...programmeKinds] as const).map(p=><button key={p} type="button" aria-pressed={program===p} onClick={()=>{setProgram(p);setKind("all");update({program:p,kind:"all"});}}>{p==="all"?c.all:kindLabels[locale][p]}</button>)}</div><div className="opportunity-filters">
      <label>{c.region}<select value={region} onChange={e=>{const v=e.target.value as Region;setRegion(v);update({region:v})}}><option value="all">{c.all}</option>{Object.entries({...c.regions,chubu:({ja:"中部",en:"Chubu","zh-tw":"中部","zh-cn":"中部",ko:"주부"})[locale],overseas:({ja:"海外",en:"Outside Japan","zh-tw":"海外","zh-cn":"海外",ko:"해외"})[locale]}).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>
      <label>{c.age}<select value={age} onChange={e=>{const v=e.target.value as Age;setAge(v);update({age:v})}}><option value="all">{c.all}</option>{["U8","U10","U12","U15","U18","COACH"].map(v=><option key={v}>{v}</option>)}</select></label>
      <label>{c.kind}<select value={kind} onChange={e=>{const v=e.target.value as Kind;setKind(v);update({kind:v})}}><option value="all">{c.all}</option>{(["TRAIN","PLAY","TRAVEL","COACH"] as const).map(v=><option key={v} value={v}>{locale==="ja"?({TRAIN:"クリニック・キャンプ・スクール",PLAY:"試合・交流",TRAVEL:"海外遠征",COACH:"指導者講習"})[v]:v}</option>)}</select></label>
    </div></section>
    <section id="opportunity-list" className="opportunity-results section-pad" aria-live="polite" aria-label={locale==="ja"?"開催日順の活動":c.results}>{visible.length?<div className="opportunity-card-grid">{visible.map(p=>{const info=locale==="ja"?p.japaneseInfoPath:undefined;const detail=locale==="ko"&&p.id==="okinawa-december-camp"?"/ko/events/okinawa-international-camp-2026":info||(p.detailPath?localePath(locale,p.detailPath):null);const ready=p.status?.includes("決済受付中");const interest=p.interestOnly||p.status?.includes("無料参加希望")||p.status?.includes("無料意向");const tentative=p.status?.includes("調整")||p.status?.includes("条件付き");const destination=detail||p.applicationUrl;const foreignJapanese=locale!=="ja"&&destination.startsWith("/ja/");const foreignEnglish=(locale==="zh-tw"||locale==="ko")&&destination.startsWith("/")&&!destination.startsWith("/ja/")&&!destination.startsWith("/zh-tw/")&&!destination.startsWith("/ko/");const action=p.interestOnly?({ja:"詳細・無料意向登録へ",en:"Register interest (Japanese)","zh-tw":"意向登記（日文）","zh-cn":"意向登记（日文）",ko:"의향 등록 (일본어)"})[locale]:locale==="ja"?(interest?"無料参加希望・詳細へ":ready?"詳細・申込へ":tentative?"開催条件・詳細を見る":"開催情報を確認する"):({en:"Check details and availability","zh-tw":"查看詳情及名額","zh-cn":"查看详情及名额",ko:"상세 및 참가 가능 여부 확인"})[locale];const actionLabel=action+(foreignJapanese?({ja:"",en:" (Japanese)","zh-tw":"（日文）","zh-cn":"（日文）",ko:" (일본어)"})[locale]:foreignEnglish?({ja:"",en:"","zh-tw":"（英文）","zh-cn":"（英文）",ko:" (영어)"})[locale]:"");const statusText=p.interestOnly?({ja:"開催調整中・無料意向受付",en:"Tentative · free interest registration","zh-tw":"籌備中・免費意向登記","zh-cn":"筹备中·免费意向登记",ko:"조율 중 · 무료 의향 등록"})[locale]:locale==="ja"?(p.status||"開催予定"):({en:"Check availability","zh-tw":"請確認招募狀態","zh-cn":"请确认招募状态",ko:"참가 가능 여부 확인"})[locale];return <article key={p.id}><div className="opportunity-card-top"><span data-programme-kind={programmeKind(p)}>{kindLabels[locale][programmeKind(p)]}</span><strong>{statusText}</strong></div><h2>{tr(p.title,locale)}</h2><dl><div><dt><CalendarDays/>{c.date}</dt><dd>{tr(p.date,locale)}</dd></div><div><dt><MapPin/>{c.place}</dt><dd>{tr(p.place,locale)}</dd></div><div><dt><Users/>{c.target}</dt><dd>{tr(p.audience,locale)}</dd></div><div><dt><CircleDollarSign/>{c.fee}</dt><dd>{tr(p.price,locale)}</dd></div></dl><p className={styles.entryNote}>{tr(p.payment,locale)}</p><div className={styles.cardActions}><a className={styles.apply} data-growth-id={`opportunity-apply-${p.id}`} href={detail||p.applicationUrl} target={(detail||p.applicationUrl).startsWith("/")?undefined:"_blank"} rel={(detail||p.applicationUrl).startsWith("/")?undefined:"noopener noreferrer"} aria-label={`${tr(p.title,locale)} — ${actionLabel}`}>{actionLabel}<ArrowRight size={18}/></a><button className={styles.save} type="button" aria-pressed={saved.includes(p.id)} disabled={!db||saving===p.id} title={!db?({ja:"保存機能は現在ご利用いただけません",en:"Saving is currently unavailable","zh-tw":"收藏功能暫不可用","zh-cn":"收藏功能暂不可用",ko:"저장 기능을 현재 사용할 수 없습니다"})[locale]:undefined} onClick={()=>void toggleSave(p)}><Bookmark size={16} fill={saved.includes(p.id)?"currentColor":"none"}/>{saved.includes(p.id)?({ja:"保存済み",en:"Saved","zh-tw":"已收藏","zh-cn":"已收藏",ko:"저장됨"})[locale] :({ja:"保存する",en:"Save","zh-tw":"收藏","zh-cn":"收藏",ko:"저장"})[locale]}</button></div></article>})}</div>:<div className="opportunity-empty"><Search/><p>{c.empty}</p><button type="button" className={styles.reset} onClick={()=>{setRegion("all");setAge("all");setKind("all");setProgram("all");update({region:"all",age:"all",kind:"all",program:"all"})}}>{locale==="ja"?"条件をリセット":c.all}</button></div>}</section>
    <section className="homecourt-plan-separation section-pad"><div className="homecourt-plan-intro"><p className="section-index">CHOOSE THE RIGHT PATH</p><h2>{({ja:"Development CampとRBA UNITEDは、別のプログラムです。",en:"Development Camp and RBA UNITED are different programmes.","zh-tw":"Development Camp 與 RBA UNITED 是不同的方案。","zh-cn":"Development Camp 与 RBA UNITED 是不同的方案。",ko:"Development Camp와 RBA UNITED는 서로 다른 프로그램입니다."})[locale]}</h2><p>{({ja:"目的から選んでください。育成を深めるならDevelopment Camp。大会・遠征・国際交流へ期間限定チームで挑戦するならRBA UNITEDです。",en:"Choose by purpose: Development Camp is for learning and growth; RBA UNITED is for a time-limited team challenge in a tournament, trip or exchange.","zh-tw":"請依目的選擇：Development Camp著重培育與學習；RBA UNITED則以期間限定團隊挑戰大會、遠征或國際交流。","zh-cn":"请依目的选择：Development Camp着重培育与学习；RBA UNITED则以期间限定团队挑战大会、远征或国际交流。",ko:"목적에 따라 선택하세요. Development Camp는 성장과 학습, RBA UNITED는 기간 한정 팀으로 대회·원정·국제교류에 도전하는 경로입니다."})[locale]}</p></div><div className="homecourt-plan-grid"><article className="homecourt-plan-card"><span>DEVELOPMENT</span><h3>Development Camp</h3><p>{({ja:"練習・ゲーム・身体づくり・振り返りを通して、普段の環境へ持ち帰る成長課題をつくる。",en:"Train, play, prepare physically and reflect—then take a clear development theme back home.","zh-tw":"透過訓練、比賽、身體準備與反思，把清楚的成長課題帶回日常。","zh-cn":"通过训练、比赛、身体准备与反思，把清楚的成长课题带回日常。",ko:"훈련·게임·신체 준비·회고를 통해 일상으로 가져갈 성장 과제를 만듭니다."})[locale]}</p><a className="button button-light" href={localePath(locale,"camp")}>Development Camp<ArrowRight/></a></article><article className="homecourt-plan-card"><span>CHALLENGE</span><h3>RBA UNITED</h3><p>{({ja:"個人で集まり、大会・遠征・国際交流など特定の挑戦のために期間限定チームを組む。",en:"Individual players form a time-limited team for a specific tournament, trip or exchange challenge.","zh-tw":"個人球員為特定大會、遠征或國際交流挑戰組成期間限定團隊。","zh-cn":"个人球员为特定大会、远征或国际交流挑战组成期间限定团队。",ko:"개인 선수가 특정 대회·원정·국제교류 도전을 위해 기간 한정 팀을 구성합니다."})[locale]}</p><a className="button button-dark" href={localePath(locale,"united")}>RBA UNITED<ArrowRight/></a></article></div></section>

    {locale==="ja"?<section className="section-pad" style={{background:"#EFE8DA",color:"#0B1F3A",borderTop:"1px solid #DDD5C2"}}>
      <p className="section-index">SENDAI U12 / MONIWADAI</p>
      <h2 style={{fontSize:"clamp(24px,3vw,36px)",margin:"10px 0 12px"}}>仙台U12スクール｜茂庭台小学校</h2>
      <p style={{lineHeight:1.9,maxWidth:780}}>仙台市太白区・茂庭台小学校。原則金曜日18:00〜19:30（月3回を基本）。U12年代の技術と判断をゲームで育てます。新規入会は入会金11,500円（税込）・月額8,900円（税込）。具体的な開催日と体験条件は調整中のため、ご相談を受け付けています。</p>
      <a href="/ja/u12-school" className="button button-dark">開催情報・体験相談を見る <ArrowRight size={16}/></a>
    </section>:null}
    {locale==="ja"?<div className="section-pad"><RegionalSchoolCallout/></div>:null}
    {locale==="ja"?<section className="registration-flow section-pad"><div><p className="section-index inverse">HOW TO JOIN</p><h2>参加までの流れ</h2></div><div><ol><li><span>01</span><div><strong>活動を探す</strong><p>年代・地域・目的から、自分に合う企画を絞り込みます。</p></div></li><li><span>02</span><div><strong>条件と費用を確認</strong><p>対象、会場、参加費、持ち物、宿泊の有無などを確認します。</p></div></li><li><span>03</span><div><strong>公式フォームから申し込む</strong><p>各活動の詳細ページから、公式の申込フォームへお進みください。</p></div></li><li><span>04</span><div><strong>必要に応じて参加費を支払う</strong><p>参加費が必要な場合は、各活動の案内に沿ってお支払いください。受付完了の条件は申込先でご確認ください。</p></div></li></ol><p className="registration-note">普段所属しているチームがあっても、各企画の参加条件を満たせば申し込めます。大会・遠征など一部企画では個別条件がありますので、詳しい条件は各申込ページでご確認ください。</p></div></section>:null}

    {locale==="ja"?<section className="homecourt-product-preview section-pad">
      <div className="section-head"><div><p className="section-index">YOUR NEXT COURT</p><h2>「どこに行く？」より、「何を試す？」</h2></div><p>参加する活動を選んだら、当日に試したいことを一つ決めてみましょう。参加後はMY HOME COURTに記録し、次の挑戦につなげられます。</p></div>
      <div className="homecourt-preview-grid">
        <article><CalendarDays/><span>01</span><h3>見つける</h3><p>年代・地域・目的から行ってみたいコートを探す。</p></article>
        <article><Users/><span>02</span><h3>決める</h3><p>当日やってみたいプレーや挑戦を一つ決める。</p></article>
        <article><Bookmark/><span>03</span><h3>保存する</h3><p>気になる活動は保存しておけば、あとでMY HOME COURTからもう一度確認できます。</p></article>
        <article><ArrowRight/><span>04</span><h3>次へ</h3><p>参加した経験をPassportに残し、次の活動につなげましょう。</p></article>
      </div>
    </section>:null}
    <section className="opportunity-member-bridge section-pad"><div><p className="section-index inverse">RBA ID / MY HOME COURT</p><h2>{c.join}</h2><p>{c.joinBody}</p>{locale==="ja"?<p>過去にRBAへ参加した方は、これまでの経験をPassportに残せます。指導者の方はD-HUB・Torsten・Coach EducationをMY HOME COURTから続けられます。</p>:null}</div><div><a className="button button-light" href={localePath(locale,"my-homecourt")}>MY HOME COURT<ArrowRight/></a>{locale==="ja"?<><a className="text-link light-link" href="/ja/my-homecourt/participants">過去の参加を記録する<ArrowRight/></a><a className="text-link light-link" href="/ja/my-homecourt/coaches">指導者向けHOME<ArrowRight/></a></>:null}<a className="text-link light-link" href={localePath(locale,"payments")}>{c.payment}<ArrowRight/></a></div></section>
  </div></SiteFrame>;
}
