import { ArrowRight, BookOpen, CalendarDays, Check, Compass, ShieldCheck } from "lucide-react";
import { Locale, localePath, SiteFrame } from "./site-frame";
import { publicProgrammeCatalogue } from "./public-programme-catalogue";
import { programmeKind } from "./programme-categories";
import { kindHref, kindLabels } from "./programme-categories";
import { tr } from "./network-data";

const copy={
  en:{
    tag:"DEVELOPMENT CAMP",title:"Train. Play. Reflect. Grow.",
    lead:"RBA Development Camp is a learning-focused programme that connects practice, games, physical preparation and reflection. It is not a temporary tournament team.",
    purpose:"WHAT THIS IS",purposeTitle:"A development environment, not a selection team.",
    purposeBody:"Players join to learn, repeat, try new solutions and take clear development themes back to everyday basketball.",
    steps:[["01","TRAIN","Work on skill, perception, decision-making and physical preparation."],["02","PLAY","Use those ideas in small-sided games and game-like situations."],["03","REFLECT","Identify what changed, what was difficult and what to try next."],["04","RETURN","Take one clear theme back to your normal practice and team."]],
    differenceTitle:"Development Camp and RBA UNITED are different.",
    campLabel:"DEVELOPMENT CAMP",campBody:"Learning-first. Practice, games, physical preparation and reflection are the centre of the programme.",
    unitedLabel:"RBA UNITED",unitedBody:"Challenge-first. Individual players come together as a time-limited team for a specific tournament or exchange.",
    openTitle:"Upcoming Development Camps",openBody:"Check the dates, availability and individual event conditions.",
    noOpen:"No additional scheduled Development Camps are listed here. See the current catalogue.",
    apply:"Official application",all:"See all opportunities",home:"MY HOME COURT",
    faqTitle:"Before you join",faq:[
      ["Do I need to leave my team?","No. Development Camp is designed to add learning around your current environment, not replace it."],
      ["Is this a selection team?","No. The purpose is development. If a specific camp has capacity or eligibility limits, they are stated in the official application."],
      ["What should I bring back?","One or two clear things to keep working on after the camp: a decision, skill, physical habit or game understanding."]
    ]
  },
  ja:{
    tag:"DEVELOPMENT CAMP",title:"学ぶ。試す。振り返る。日常へ持ち帰る。",
    lead:"RBA Development Campは、技術・判断・身体づくり・ゲーム・振り返りを一つにつなげる育成プログラムです。大会出場を目的に編成する期間限定チームではありません。",
    purpose:"DEVELOPMENT FIRST",purposeTitle:"選抜のためではなく、成長のためのキャンプ。",
    purposeBody:"新しい仲間や環境の中で学び、繰り返し試し、振り返る。その中で見つけた課題を、普段の練習や所属チームでの活動に持ち帰ることを目的にしています。",
    steps:[["01","TRAIN / 学ぶ","技術、認知・判断、身体の使い方について、目的を持って練習します。"],["02","PLAY / 試す","小人数ゲームや実戦に近い状況で、学んだことを実際に試します。"],["03","REFLECT / 振り返る","できた・できなかっただけでなく、何を見て、どう判断したかを整理します。"],["04","RETURN / 持ち帰る","次の練習で続けることを一つ決め、普段の環境へ戻ります。"]],
    differenceTitle:"Development CampとRBA UNITEDは、役割が違います。",
    campLabel:"DEVELOPMENT CAMP",campBody:"育成が中心です。練習・ゲーム・身体づくり・振り返りを通して、自分の課題を見つけ、次の成長につなげます。",
    unitedLabel:"RBA UNITED",unitedBody:"大会・遠征・国際交流などへの挑戦が中心です。個人で参加する選手が、企画ごとに期間限定のチームを組みます。",
    openTitle:"開催予定のDevelopment Camp",openBody:"開催予定と参加条件は、各キャンプのページにまとめています。",
    noOpen:"追加の開催予定は開催一覧でご確認ください。",
    apply:"公式申込へ",all:"すべての育成機会を見る",home:"MY HOME COURT",
    faqTitle:"参加前によくある質問",faq:[
      ["今のチームを辞める必要はありますか？","ありません。今いる環境を大切にしながら、外で得た学びを普段の練習へ持ち帰るためのキャンプです。"],
      ["セレクションチームですか？","違います。目的は育成です。定員や対象年代などの参加条件がある場合は、各募集ページに明記します。"],
      ["キャンプ後は何をすればいいですか？","全部を持ち帰る必要はありません。次の練習で続けるテーマを一つか二つ決め、MY HOME COURTに記録しておくのがおすすめです。"]
    ]
  },
  "zh-tw":{
    tag:"DEVELOPMENT CAMP",title:"練習、實踐、反思，再把成長帶回去。",
    lead:"RBA Development Camp 是以培育為中心的活動，把技術、判斷、身體準備、比賽與反思連在一起。它不是為參加大會而組成的期間限定隊伍。",
    purpose:"DEVELOPMENT FIRST",purposeTitle:"不是選拔隊，而是成長環境。",
    purposeBody:"在新的夥伴與環境中學習、反覆練習、嘗試與反思，再把清楚的成長課題帶回平常的訓練與所屬球隊。",
    steps:[["01","TRAIN / 學習","練習技術、認知判斷與身體使用。"],["02","PLAY / 實踐","在小組比賽與接近實戰的情境中嘗試。"],["03","REFLECT / 反思","整理自己看到了什麼、如何判斷，以及下一步。"],["04","RETURN / 帶回","決定一個持續練習的主題，帶回日常環境。"]],
    differenceTitle:"Development Camp 與 RBA UNITED 的角色不同。",
    campLabel:"DEVELOPMENT CAMP",campBody:"以培育為中心。透過訓練、比賽、身體準備與反思深化個人成長課題。",
    unitedLabel:"RBA UNITED",unitedBody:"以挑戰為中心。個人報名球員為特定大會、遠征或國際交流組成期間限定團隊。",
    openTitle:"即將舉辦的 Development Camp",openBody:"請查看日期、招募狀態及各活動的參加條件。",
    noOpen:"其他培育營的最新資訊請查看活動列表。",
    apply:"官方報名",all:"查看所有培育機會",home:"MY HOME COURT",
    faqTitle:"參加前常見問題",faq:[
      ["需要離開現在的球隊嗎？","不需要。營隊的目的，是把外部學習帶回目前的訓練環境。"],
      ["這是選拔隊嗎？","不是。核心目的是培育。若有名額或年齡等條件，會在正式報名頁面說明。"],
      ["營隊結束後要做什麼？","不需要一次帶回全部內容。選一至兩個下一步課題，持續練習並記錄在 MY HOME COURT。"]
    ]
  },
  "zh-cn":{
    tag:"DEVELOPMENT CAMP",title:"练习、实践、反思，再把成长带回去。",
    lead:"RBA Development Camp 是以培育为中心的活动，把技术、判断、身体准备、比赛与反思连在一起。它不是为参加大会而组成的期间限定队伍。",
    purpose:"DEVELOPMENT FIRST",purposeTitle:"不是选拔队，而是成长环境。",
    purposeBody:"在新的伙伴与环境中学习、反复练习、尝试与反思，再把清晰的成长课题带回平常的训练与所属球队。",
    steps:[["01","TRAIN / 学习","练习技术、认知判断与身体使用。"],["02","PLAY / 实践","在小组比赛与接近实战的情境中尝试。"],["03","REFLECT / 反思","整理自己看到了什么、如何判断，以及下一步。"],["04","RETURN / 带回","决定一个持续练习的主题，带回日常环境。"]],
    differenceTitle:"Development Camp 与 RBA UNITED 的角色不同。",
    campLabel:"DEVELOPMENT CAMP",campBody:"以培育为中心。通过训练、比赛、身体准备与反思深化个人成长课题。",
    unitedLabel:"RBA UNITED",unitedBody:"以挑战为中心。个人报名球员为特定大会、远征或国际交流组成期间限定团队。",
    openTitle:"即将举办的 Development Camp",openBody:"请查看日期、招募状态及各活动的参加条件。",
    noOpen:"其他训练营的最新信息请查看活动列表。",
    apply:"官方报名",all:"查看所有培育机会",home:"MY HOME COURT",
    faqTitle:"参加前常见问题",faq:[
      ["需要离开现在的球队吗？","不需要。训练营的目的，是把外部学习带回目前的训练环境。"],
      ["这是选拔队吗？","不是。核心目的是培育。若有名额或年龄等条件，会在正式报名页面说明。"],
      ["训练营结束后要做什么？","不需要一次带回全部内容。选一至两个下一步课题，持续练习并记录在 MY HOME COURT。"]
    ]
  },
  ko:{
    tag:"DEVELOPMENT CAMP",title:"훈련하고, 시도하고, 돌아보고, 가져갑니다.",
    lead:"RBA Development Camp는 기술·판단·신체 준비·게임·회고를 연결하는 성장 중심 프로그램입니다. 대회 출전을 위한 기간 한정 팀이 아닙니다.",
    purpose:"DEVELOPMENT FIRST",purposeTitle:"선발팀이 아니라 성장 환경입니다.",
    purposeBody:"새로운 동료와 환경에서 배우고 반복하고 시도한 뒤, 명확한 성장 과제를 평소 훈련과 소속팀으로 가져가는 것이 목적입니다.",
    steps:[["01","TRAIN / 배우기","기술, 인지·판단, 신체 사용을 주제에 맞춰 훈련합니다."],["02","PLAY / 시도하기","소인수 게임과 실전 상황에서 배운 내용을 시험합니다."],["03","REFLECT / 돌아보기","무엇을 보고 어떻게 판단했는지 정리합니다."],["04","RETURN / 가져가기","다음 훈련에서 이어갈 한 가지 과제를 정해 일상으로 돌아갑니다."]],
    differenceTitle:"Development Camp와 RBA UNITED는 역할이 다릅니다.",
    campLabel:"DEVELOPMENT CAMP",campBody:"성장이 중심입니다. 훈련·게임·신체 준비·회고를 통해 개인의 성장 과제를 깊게 만듭니다.",
    unitedLabel:"RBA UNITED",unitedBody:"도전이 중심입니다. 개인 신청 선수가 특정 대회·원정·국제교류를 위해 기간 한정 팀을 구성합니다.",
    openTitle:"예정된 Development Camp",openBody:"일정, 모집 상태와 행사별 참가 조건을 확인하세요.",
    noOpen:"추가 캠프 일정은 전체 프로그램에서 확인하세요.",
    apply:"공식 신청",all:"전체 성장 기회 보기",home:"MY HOME COURT",
    faqTitle:"참가 전 자주 묻는 질문",faq:[
      ["현재 팀을 그만둬야 하나요?","아니요. 지금 환경을 유지하면서 외부에서 얻은 배움을 평소 훈련으로 가져가는 프로그램입니다."],
      ["선발팀인가요?","아닙니다. 목적은 성장입니다. 정원이나 대상 연령 등 조건은 공식 모집 페이지에 명시합니다."],
      ["캠프 후에는 무엇을 해야 하나요?","모든 것을 가져갈 필요는 없습니다. 다음 훈련에서 이어갈 한두 가지를 정해 MY HOME COURT에 기록해 보세요."]
    ]
  }
} as const;

export function DevelopmentCampPage({locale}:{locale:Locale}){
  const c=copy[locale];
  const open=publicProgrammeCatalogue(locale).filter(p=>programmeKind(p)==="camp"&&(!(locale==="ja"||locale==="en")||p.id!=="chiba-camp-2027")&&p.id!=="shizugawa-2027");
  return <SiteFrame locale={locale} languagePage="camp">
    {(locale==="en"||locale==="ja")&&<section aria-label="Chiba 2027 camp registration" className="section-pad" style={{background:"#ff6b00",color:"#111"}}>
      <div style={{maxWidth:1090,margin:"0 auto"}}>
        <p style={{fontWeight:900,letterSpacing:".16em",fontSize:12}}>REGISTRATION OPEN / RBA × HBC WOLVES / CHIBA 2027</p>
        <h2 style={{fontWeight:900,fontSize:"clamp(2rem,5vw,4rem)",lineHeight:1.1,margin:"12px 0"}}>{locale==="ja"?"千葉・神崎 育成キャンプ":"CHIBA DEVELOPMENT CAMP 2027"}</h2>
        <p style={{fontWeight:800,fontSize:"clamp(1.1rem,2vw,1.6rem)"}}>{locale==="ja"?"2027年3月27–28日｜2日間24,200円・1日14,300円（税込）":"March 27–28, 2027 | 2 days $219 USD / 1 day $129 USD (camp only)"}</p>
        <p style={{maxWidth:850,margin:"16px 0",fontWeight:600}}>{locale==="ja"?"U12・U15、男女・海外選手歓迎。保護者申込とStripe事前決済。会場の詳細は確認後に個別案内。":"U12/U15 boys and girls welcome from overseas. Training fee only; travel, meals and accommodation are separate. Submit the international guardian form, then pay securely in USD."}</p>
        <a href={locale==="ja"?"/ja/events/chiba-development-camp-2027":"/events/chiba-development-camp-2027"} style={{display:"inline-block",padding:"14px 24px",background:"#111",color:"#fff",fontWeight:900}}>{locale==="ja"?"正式申込と決済へ ↗":"INTERNATIONAL REGISTRATION & USD PAYMENT ↗"}</a>
      </div>
    </section>}
    <section className="network-hero section-pad"><a className="back-link" href={localePath(locale)}>← RBA</a><p className="section-index inverse">RBA / {c.tag}</p><Compass/><h1>RBA DEVELOPMENT CAMP</h1><strong>{c.title}</strong><p>{c.lead}</p><div className="my-homecourt-hero-actions"><a className="button button-light" href="#open-camps">{c.openTitle}<ArrowRight/></a><a className="button button-dark" href={localePath(locale,"my-homecourt")}>{c.home}<ArrowRight/></a></div></section>
    <section className="homecourt-product-preview section-pad"><div className="section-head"><div><p className="section-index">{c.purpose}</p><h2>{c.purposeTitle}</h2></div><p>{c.purposeBody}</p></div><div className="homecourt-preview-grid">{c.steps.map(([n,title,body])=><article key={n}><BookOpen/><span>{n}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
    <section className="homecourt-plan-separation section-pad"><div className="homecourt-plan-intro"><p className="section-index">CAMP / CLINIC</p><h2>{({ja:"短時間で学びたい方へ",en:"Looking for a shorter learning experience?","zh-tw":"想參加較短的訓練活動？","zh-cn":"想参加较短的训练活动？",ko:"짧은 학습 프로그램을 찾으시나요?"})[locale]}</h2><p>{({ja:"日帰り・テーマ別の指導はRBA CLINICへ。宿泊や複数日を前提としない学びの機会です。",en:"Choose an RBA clinic for focused sessions without a multi-day commitment.","zh-tw":"單日或主題式課程請選擇 RBA CLINIC。","zh-cn":"单日或主题式课程请选择 RBA CLINIC。",ko:"단일 주제의 짧은 훈련은 RBA 클리닉에서 확인하세요."})[locale]}</p><a className="button button-dark" href={kindHref(locale,"clinic")}>{kindLabels[locale].clinic}<ArrowRight/></a></div></section><section className="homecourt-plan-separation section-pad"><div className="homecourt-plan-intro"><p className="section-index">CAMP / UNITED</p><h2>{c.differenceTitle}</h2></div><div className="homecourt-plan-grid"><article className="homecourt-plan-card"><span>DEVELOPMENT</span><h3>{c.campLabel}</h3><p>{c.campBody}</p><a className="button button-light" href={localePath(locale,"camp")}>{c.campLabel}<ArrowRight/></a></article><article className="homecourt-plan-card"><span>CHALLENGE</span><h3>{c.unitedLabel}</h3><p>{c.unitedBody}</p><a className="button button-dark" href={localePath(locale,"united")}>{c.unitedLabel}<ArrowRight/></a></article></div></section>
    <section className="homecourt-product-preview section-pad" id="open-camps"><div className="section-head"><div><p className="section-index">DATES / CHECK CONDITIONS</p><h2>{c.openTitle}</h2></div><p>{c.openBody}</p></div>{open.length?<div className="homecourt-preview-grid">{open.map(p=><article key={p.id}><CalendarDays/><span>{p.category}</span><h3>{tr(p.title,locale)}</h3><p>{tr(p.date,locale)} · {tr(p.place,locale)}</p><p>{tr(p.audience,locale)}</p><p>{tr(p.price,locale)}</p><p>{tr(p.payment,locale)}</p><a className="button button-dark" href={locale==="ja"&&p.japaneseInfoPath?p.japaneseInfoPath:p.detailPath?localePath(locale,p.detailPath):p.applicationUrl} target={p.detailPath?undefined:"_blank"} rel={p.detailPath?undefined:"noreferrer"}>{({ja:"開催条件・詳細へ",en:"Check event details","zh-tw":"查看活動條件","zh-cn":"查看活动条件",ko:"행사 조건 확인"})[locale]}<ArrowRight/></a></article>)}</div>:<div className="homecourt-private-note"><CalendarDays/><div><strong>{c.noOpen}</strong></div></div>}<div className="homecourt-launch-actions"><a className="button button-light" href={kindHref(locale,"camp")}>{kindLabels[locale].camp}<ArrowRight/></a><a className="button button-dark" href={localePath(locale,"my-homecourt")}>{c.home}<ArrowRight/></a></div></section>
    <section className="homecourt-plan-separation section-pad"><div className="homecourt-plan-intro"><p className="section-index">FAQ</p><h2>{c.faqTitle}</h2></div><div className="homecourt-plan-grid">{c.faq.map(([q,a])=><article className="homecourt-plan-card" key={q}><Check/><h3>{q}</h3><p>{a}</p></article>)}</div></section>
    <section className="network-release section-pad"><ShieldCheck/><div><p className="section-index">AFTER CAMP</p><h2>{locale==="ja"?"参加して終わりにしない。":locale==="zh-tw"?"不讓參加在活動結束時停止。":locale==="zh-cn"?"不让参加在活动结束时停止。":locale==="ko"?"참가로 끝내지 않습니다.":"Do not let the camp end at checkout."}</h2><p>{locale==="ja"?"参加履歴や振り返り、次に試したいことをMY HOME COURTに残し、普段の練習につなげます。":locale==="zh-tw"?"把參加紀錄、反思與下一步留在 MY HOME COURT，再帶回日常訓練。":locale==="zh-cn"?"把参加记录、反思与下一步留在 MY HOME COURT，再带回日常训练。":locale==="ko"?"참가 이력, 회고와 다음 과제를 MY HOME COURT에 남겨 일상 훈련으로 연결합니다.":"Keep participation, reflection and the next action in MY HOME COURT and bring it back to everyday practice."}</p></div><a className="button button-member" href={localePath(locale,"my-homecourt")}>{c.home}<ArrowRight/></a></section>
  </SiteFrame>;
}
