/* eslint-disable @next/next/no-html-link-for-pages -- locale-aware internal links are rendered as plain anchors intentionally. */
import { ArrowRight, ArrowUpRight, CalendarDays, Check, CreditCard, GraduationCap, HeartHandshake, House, MapPin, ShieldCheck } from "lucide-react";
import { Locale, SiteFrame, localePath } from "./site-frame";
import { PhotoBand } from "./photo-band";
import { programmeSsot } from "@/lib/programme-ssot";
import { sendaiU12FeeCopy } from "@/lib/sendai-u12-fee-copy";
const u12Fees=sendaiU12FeeCopy(programmeSsot["sendai-u12-school"]);

export type AudienceKind="players"|"families"|"coaches"|"home-court";
type Text4=[string,string,string,string];
const ix:Record<Locale,number>={en:0,ja:1,"zh-tw":2,ko:3};
const t=(text:Text4,locale:Locale)=>text[ix[locale]];

const common={
 schedule:["Current programmes","募集中のプログラム","近期活動","모집 중 프로그램"] as Text4,
 contact:["Ask RBA","RBAへ相談する","洽詢RBA","RBA에 문의"] as Text4,
 policies:["Participation & safety policies","参加規約・安全方針","參加與安全政策","참가·안전 정책"] as Text4,
 home:["MY HOME COURT","MY HOME COURT","MY HOME COURT","MY HOME COURT"] as Text4,
  notFinal:["Free registration is open. RBA HOMECOURT is an optional JPY 3,300 monthly plan; the Stripe checkout details take priority.","RBA IDがあれば、活動を探したり、学びを深めたりできます。気になるプログラムの日程や参加条件を確認し、自分に合う次の挑戦を探してみてください。","免費會員登錄已開放。RBA HOMECOURT為可選的每月3,300日圓方案，以Stripe頁面為準。","무료 회원 등록이 열려 있습니다. RBA HOMECOURT는 선택형 월 3,300엔 플랜이며 Stripe 화면이 우선합니다."] as Text4,
};

const pages:Record<AudienceKind,{
 kicker:Text4; title:Text4; lead:Text4; statement:Text4;
 sections:{icon:"calendar"|"shield"|"learn"|"home"|"map"|"pay";title:Text4;body:Text4;items:Text4[]}[];
  actions:{label:Text4;href:"schedule"|"contact"|"policies"|"home-court"|"players"|"families"|"coaches"|"events/torsten-loibl-online-clinic"|"clinic-request"|"my-homecourt/login"|"d-hub"|"united"|"camp";external?:string}[];
 homeCourt?:"member"|"partner";
}>={
 players:{
  kicker:["FOR PLAYERS","選手の方へ","給球員","선수를 위해"],
  title:["Find the court that moves you forward.","次の成長につながる場所を見つけよう。","找到讓自己進步的下一個球場。","나를 앞으로 이끄는 다음 코트로."],
  lead:["RBA connects weekly learning, clinics, camps, 3x3 and international experiences. Choose by age, place and the challenge you need now.","毎週のスクールから、全国のクリニック、宿泊キャンプ、3x3、海外交流まで。年代・地域・今の課題から、自分に合う次の機会を選べます。","從每週課程、全國訓練營、住宿營、3x3到海外交流，依年齡、地區與現在的課題選擇。","주간 스쿨부터 전국 클리닉, 숙박 캠프, 3x3, 해외 교류까지 연령과 지역, 현재 과제에 맞춰 선택할 수 있습니다."],
  statement:["See. Choose. Execute. Reflect.","見る。選ぶ。実行する。そして、振り返る。","觀察、選擇、執行、回顧。","보고, 선택하고, 실행하고, 돌아봅니다."],
  sections:[
   {icon:"calendar",title:["Join now","現在参加できる活動","目前可參加","현재 참가 가능"],body:["Check every open clinic, camp and online programme in one calendar.","募集中のクリニック、キャンプ、育成プログラムを一覧で確認できます。","一次查看所有開放報名的活動。","모집 중인 클리닉과 캠프를 한눈에 확인합니다."],items:[["Age group, date and location","対象年代・日程・会場","年齡、日期與地點","대상·일정·장소"],["Fee and payment route","参加費・決済方法","費用與付款方式","참가비·결제 방식"],["Direct official application","公式フォームから直接申し込む","直接進入官方表單","공식 신청서로 바로 이동"]]},
   {icon:"learn",title:["Regular development","継続して学ぶ","持續培育","지속적인 성장"],body:["The Sendai U12 school is being prepared at Moniwadai Elementary School, generally Fridays 18:00–19:30, three sessions per month. Trial dates and entry conditions are being confirmed. "+u12Fees.en+"","仙台U12スクールは茂庭台小学校で開催を準備しています。小学生対象、原則金曜18:00〜19:30（月3回を基本）。具体的な開催日・体験条件は個別にご案内します。"+u12Fees.ja+"","仙台U12課程正於茂庭台小學籌備，對象為小學生。原則每週五18:00–19:30，每月3次。體驗日期與參加條件仍在確認。"+u12Fees["zh-tw"]+"","센다이 U12 스쿨은 모니와다이 초등학교에서 준비 중입니다. 초등학생 대상, 원칙 금요일 18:00~19:30, 월 3회. 체험 일정과 참가 조건은 확인 후 안내합니다. "+u12Fees.ko+""],items:[["Perception and decision-making","見る力、判断する力、ゲームを読む力","認知與判斷","인지·판단"],["Coordination and physical literacy","コーディネーションと身体づくり","協調與身體素養","코디네이션과 신체 발달"],["Learning connected to the game","試合につながる学び","與比賽連結的學習","경기로 이어지는 배움"]]},
   {icon:"home",title:["Another home court","もうひとつのホームコート","另一個主場","또 하나의 홈 코트"],body:["RBA HOMECOURT is the monthly membership for players and families who want a continuing connection to RBA beyond one event.","MY HOME COURTは、一度の参加で終わらせず、その経験を次の活動や学びにつなげるための場所です。","RBA HOMECOURT讓球員與家庭持續參與RBA。","RBA HOMECOURT는 선수와 가족이 RBA와 지속적으로 연결되는 오픈형 멤버십입니다."],items:[["Regional HOMECOURT SESSION","地域の育成セッション","地區SESSION","지역 SESSION"],["Clinics, camps and new member content","クリニック・キャンプと会員向けコンテンツ","活動與會員內容","클리닉·캠프와 회원 콘텐츠"],["A clear next step from MY HOME COURT","MY HOME COURTから次の活動へ","從MY HOME COURT前往下一活動","MY HOME COURT에서 다음 활동으로"]]},
  ],
  actions:[{label:common.schedule,href:"schedule"},{label:["Development Camp","Development Campを見る","查看 Development Camp","Development Camp 보기"] as Text4,href:"camp"},{label:["RBA UNITED","RBA UNITEDを見る","查看 RBA UNITED","RBA UNITED 보기"] as Text4,href:"united"},{label:common.home,href:"home-court"},{label:common.contact,href:"contact"}],homeCourt:"member"
 },
 families:{
  kicker:["FOR FAMILIES","保護者の方へ","給家長","보호자를 위해"],
  title:["Know the details before you decide.","納得して選べるよう、必要な情報をそろえました。","在決定前確認所有必要資訊。","결정하기 전에 필요한 정보를 명확하게."],
  lead:["RBA makes the age group, fee, payment route, safety expectations and cancellation terms visible before participation.","対象年代、参加費、費用に含まれるもの、決済方法、安全面、キャンセル条件を確認してから申し込めるように整理しています。" ,"報名前確認年齡、費用、付款、安全與取消規定。","신청 전에 대상 연령, 비용, 결제, 안전과 취소 조건을 확인할 수 있습니다."],
  statement:["A clear process protects children and families.","申し込みの流れが見えていることが、ご家族の安心につながると考えています。","清楚的流程保護孩子與家庭。","명확한 절차가 아이와 가족을 보호합니다."],
  sections:[
   {icon:"pay",title:["Application and payment","申込・決済","報名與付款","신청·결제"],body:["Submitting a form does not always confirm a place. Follow the payment link shown after submission or the message sent by RBA.","企画によっては、フォームを送信しただけでは申込は確定しません。送信後の確認画面やRBAから届く案内に従って、決済手続きを進めてください。","提交表單後依確認畫面或RBA通知完成付款。","폼 제출 후 확인 화면 또는 RBA 안내에 따라 결제합니다."],items:[["Check what the fee includes","費用に含まれるものを確認","確認費用包含內容","비용 포함 항목 확인"],["Use only the official payment link","公式案内の決済リンクを使用","只使用官方付款連結","공식 결제 링크 사용"],["Keep the confirmation message","受付完了の案内を保管","保存確認通知","확정 안내 보관"]]},
   {icon:"shield",title:["Safety and consent","安全・同意","安全與同意","안전·동의"],body:["Health, allergy, emergency contact and media consent information is collected only when needed for the programme.","健康状態、アレルギー、緊急連絡先、写真・映像の同意は、各企画の運営に必要な範囲で取り扱います。","健康、過敏、緊急聯絡與影像同意只在必要範圍使用。","건강, 알레르기, 긴급 연락처와 촬영 동의는 필요한 범위에서만 사용합니다."],items:[["Parent or responsible-adult consent","保護者または責任者の同意","家長或負責成人同意","보호자 동의"],["Event-specific cancellation terms","企画ごとのキャンセル条件","各活動取消規定","프로그램별 취소 규정"],["Ask before payment when unclear","不明点は決済前に確認","不清楚時付款前詢問","불명확하면 결제 전 문의"]]},
   {icon:"home",title:["A place to return to","子どもの成長を支える、もうひとつの居場所","適合孩子的另一個歸屬","아이에게 맞는 또 하나의 공간"],body:["RBA HOMECOURT connects one-time participation with continuing opportunities through a clear family route in MY HOME COURT.","MY HOME COURTでは、一度きりの参加で終わらず、次の活動や学びへつなげていきます。今後の予定、申込・決済、参加規約、保護者向けのお知らせもまとめて確認できます。","RBA HOMECOURT把單次參加連結至持續活動與紀錄。","RBA HOMECOURT는 일회성 참가를 지속적인 활동과 기록으로 연결합니다."],items:[["Programme and eligibility information","活動内容・対象年代の確認","活動與對象資訊","프로그램·대상 확인"],["Official registration and payment routes","公式の申込・決済ページ","官方報名與付款","공식 신청·결제"],["Policies, safety and support","参加規約・安全方針・相談窓口","規則、安全與支援","규정·안전·지원"]]},
  ],
  actions:[{label:common.policies,href:"policies"},{label:common.schedule,href:"schedule"},{label:common.home,href:"home-court"},{label:common.contact,href:"contact"}],homeCourt:"member"
 },
 coaches:{
  kicker:["FOR COACHES","コーチ・指導者の方へ","給教練","코치·지도자를 위해"],
  title:["Learn. Host. Build a home court.","学ぶ。RBAを呼ぶ。地域に新しい育成の場をつくる。","學習、邀請，建立地區主場。","배우고, 초대하고, 지역의 홈 코트를 만듭니다."],
  lead:["Choose the route that fits your role: learn through coach education, invite RBA to your team, or become a HOME COURT PARTNER in your region.","指導者講習で学ぶ。チームや地域にRBAを呼ぶ。地域の育成環境をつくる。今の目的に合うところから始められます。","透過教練教育學習、邀請RBA或成為地區夥伴。","코치 교육, RBA 초청, HOME COURT PARTNER 중 역할에 맞는 길을 선택합니다."],
  statement:["Better environments begin with better questions.","より良い育成環境は、問い直すことから始まります。","更好的培育環境始於更好的問題。","더 나은 육성 환경은 더 나은 질문에서 시작됩니다."],
  sections:[
   {icon:"learn",title:["LEARN","学ぶ","學習","배우기"],body:["Connect international coaching, practice design, player development and evidence-informed S&C to daily work.","海外指導者からの学び、練習設計、選手育成、S&Cの考え方を、日々の現場へつなげます。","把國際教練、訓練設計與S&C帶回日常。","국제 코칭, 훈련 설계와 S&C를 현장에 연결합니다."],items:[["Torsten Loibl online clinic","トーステン・ロイブル氏オンライン講習","Torsten Loibl線上講座","Torsten Loibl 온라인 강의"],["Open RBA coach community","RBA指導者オープンコミュニティ","RBA開放教練社群","RBA 오픈 코치 커뮤니티"],["RBA development articles","RBAの育成記事","RBA培育文章","RBA 육성 콘텐츠"]]},
   {icon:"calendar",title:["HOST","RBAを呼ぶ","邀請","초청"],body:["Request an RBA clinic, camp, S&C session or coach dialogue for your team or region.","チームや地域で、RBAのクリニック、キャンプ、S&C、指導者向け講習を開催できます。","為球隊或地區邀請RBA活動。","팀과 지역에 RBA 프로그램을 초청할 수 있습니다."],items:[["Share player ages, group size and development goal","対象年代・人数・育成課題を共有","提供年齡、人數與目標","대상·인원·육성 과제 공유"],["Receive a proposed format and estimate","RBAから実施内容と見積もりを受け取る","確認方案與報價","운영안과 견적 확인"],["Confirm venue, staffing and terms","会場・運営体制・条件を確定","確認場地、團隊與條件","장소·운영·조건 확정"]]},
   {icon:"home",title:["PARTNER","地域のパートナーになる","成為地區夥伴","지역 파트너"],body:["HOME COURT PARTNER is the consultation route for coaches and organisations who want to create another reliable court for local children with RBA standards and support.","HOME COURT PARTNERは、地域の子どもたちに新しい育成の場をつくりたい指導者・団体向けの連携窓口です。RBAの育成基準や運営の考え方を、地域の実情に合わせて取り入れます。","與RBA共同為地區孩子建立另一個主場。","RBA와 함께 지역 아이들을 위한 또 하나의 홈 코트를 만듭니다."],items:[["Local sessions under shared standards","共通の育成基準に基づく地域セッション","共同標準的地區SESSION","공통 기준의 지역 SESSION"],["Pathway to national clinics and camps","全国のクリニック・キャンプにつながる機会","連結全國活動","전국 프로그램 연계"],["Clear roles, safeguarding and operation","役割・安全管理・運営方法を事前に明確化","明確角色、安全與營運","역할·안전·운영 명확화"]]},
  ],
  actions:[{label:["Coach HOME","指導者向けHOMEを開く","教練HOME","코치 HOME"] as Text4,href:"my-homecourt/login"},{label:["D-HUB","D-HUBで継続して学ぶ","D-HUB","D-HUB"] as Text4,href:"d-hub"},{label:["Torsten clinic","トーステン講習を見る","Torsten講座","Torsten 강의"] as Text4,href:"events/torsten-loibl-online-clinic"},{label:["Request a clinic","クリニック開催を相談","洽詢舉辦活動","클리닉 개최 문의"] as Text4,href:"clinic-request"},{label:common.contact,href:"contact"}],homeCourt:"partner"
 },
 "home-court":{
  kicker:["MY HOME COURT","MY HOME COURT","MY HOME COURT","MY HOME COURT"],
  title:["Another home court.","もうひとつ、ホームコートを。","再多一個主場。","또 하나의 홈 코트를."],
  lead:["An open membership concept connecting local sessions, RBA clinics and camps, activity history and regional partners in one continuing development environment.","地域での活動、全国のクリニックやキャンプ、参加履歴、学びを一つにつなぎ、継続して成長を振り返れる場所です。","把地區SESSION、全國活動、參加紀錄與合作夥伴連成持續的培育環境。","지역 SESSION, 전국 프로그램, 참가 기록과 파트너를 하나의 지속적인 육성 환경으로 연결합니다."],
  statement:["Not another team. Another place to belong and grow.","新しいチームを増やすのではなく、学びと成長の選択肢を増やす。","不是增加一支隊伍，而是增加可回歸、可成長的地方。","새 팀이 아니라, 돌아와 성장할 수 있는 공간을 늘립니다."],
  sections:[
   {icon:"home",title:["FREE MEMBER → RBA HOMECOURT","次の挑戦へ、MY HOME COURTから","免費會員 → RBA HOMECOURT","무료 회원 → RBA HOMECOURT"],body:["Start free for role-based information and community access. Upgrade to the optional monthly plan only when it fits.","もっとプレーしたい、子どもの挑戦を支えたい、指導を深めたい。それぞれの思いに合う活動や学び、仲間との出会いを探せます。","先免費加入，需要持續福利時再升級。","무료로 시작하고 지속 혜택이 필요할 때만 업그레이드합니다."],items:[["Free member registration","RBA IDを登録","免費會員登錄","무료 회원 등록"],["Optional RBA HOMECOURT — JPY 3,300/month","クリニック・学び・地域を越えた交流","可選RBA HOMECOURT・每月3,300日圓","선택형 RBA HOMECOURT·월 3,300엔"],["PLAYER / PARENT / COACH routes","PLAYER／PARENT／COACHの3つの入口","PLAYER／PARENT／COACH三入口","PLAYER／PARENT／COACH 경로"]]},
   {icon:"map",title:["HOME COURT PARTNER","HOME COURT PARTNER","HOME COURT PARTNER","HOME COURT PARTNER"],body:["For coaches and organisations. Build a reliable local development environment with shared standards and an agreed operating structure.","指導者・団体向けの地域連携制度です。RBAと育成基準を共有し、役割、安全管理、運営条件を明確にした活動拠点を地域につくります。","面向教練與組織的地區合作路徑。","코치와 단체를 위한 지역 파트너 경로입니다."],items:[["Shared development standards","共通の育成基準","共同培育標準","공통 육성 기준"],["Connection to national RBA programmes","全国のRBAプログラムとの連携","連結全國RBA活動","전국 RBA 프로그램 연계"],["Regional identity, not franchise uniformity","地域の特色を生かした連携","尊重地區特色","지역성을 살리는 협력"]]},
   {icon:"learn",title:["MY HOME COURT","MY HOME COURT","MY HOME COURT","MY HOME COURT"],body:["The member space connects an RBA ID to the next event, booking, participation history and family information.","RBA IDでログインすると、今日の予定、TEAM HOME、カレンダー、お知らせ、利用状況を一つの画面で確認できます。","提供RBA ID、預約、紀錄與家庭資訊。","RBA ID, 예약, 참가 기록과 가족 정보를 연결합니다."],items:[["PLAYER / PARENT / COACH profile","PLAYER／PARENT／COACHに合わせた表示","依角色顯示","역할별 프로필"],["Parent and sibling linkage","招待コードを使った安全なチーム参加","親子與兄弟連結","가족 연동"],["Participation proof and limited photos","本人と、閲覧権限を持つ関係者だけが情報を確認","參加證明與限定照片","참가 증명·권한 사진"]]},
  ],
  actions:[{label:["For players","選手向けページへ","球員頁面","선수 페이지"] as Text4,href:"players"},{label:["For families","保護者向けページへ","家長頁面","보호자 페이지"] as Text4,href:"families"},{label:["For coaches","コーチ・指導者向けページへ","教練頁面","코치 페이지"] as Text4,href:"coaches"},{label:["Register free","RBA IDで始める","免費會員登錄","무료 회원 등록"] as Text4,href:"my-homecourt/login"}]
 }
};

const iconMap={calendar:CalendarDays,shield:ShieldCheck,learn:GraduationCap,home:House,map:MapPin,pay:CreditCard};
function audiencePath(locale:Locale,href:string){
 if(["players","families","coaches","home-court","my-homecourt/login"].includes(href)) return `${locale==="en"?"":`/${locale}`}/${href}`;
 return localePath(locale,href as Parameters<typeof localePath>[1]);
}

const bands:Record<AudienceKind,{src:string;alt:string;width:number;height:number;en:string;ja:string}>={
 players:{src:"/photos/clinic-players.jpg",alt:"RBAのクリニックに参加した選手たちの集合写真",width:1280,height:853,en:"CLINICS, ACROSS JAPAN",ja:"各地の体育館で開くクリニック"},
 families:{src:"/photos/coach-guidance.jpg",alt:"練習で選手に声をかけるRBAの指導者",width:874,height:582,en:"WITH EACH PLAYER",ja:"一人ひとりの選手と向き合う"},
 coaches:{src:"/photos/coach-guidance.jpg",alt:"練習で選手に声をかけるRBAの指導者",width:874,height:582,en:"COACHING, IN PERSON",ja:"現場で、選手と向き合う指導"},
 "home-court":{src:"/photos/united-exchange.jpg",alt:"海外交流クリニックに参加した選手と指導者の集合写真",width:1280,height:853,en:"WORLD EXCHANGE",ja:"海外交流のクリニックにて"},
};

export function AudiencePage({locale,kind}:{locale:Locale;kind:AudienceKind}){
 const p=pages[kind];
 const band=bands[kind];
 return <div lang={locale==="zh-tw"?"zh-Hant-TW":locale}><SiteFrame locale={locale} languagePage={kind}>
  <section className={`audience-hero audience-hero-${kind} section-pad`}><a className="back-link" href={localePath(locale)}>← RBA</a><p className="section-index inverse">{t(p.kicker,locale)}</p><h1>{t(p.title,locale)}</h1><p>{t(p.lead,locale)}</p><strong>{t(p.statement,locale)}</strong></section>
  <PhotoBand src={band.src} alt={band.alt} width={band.width} height={band.height} en={band.en} ja={band.ja}/>
  {locale==="en"&&kind==="coaches"?<section className="access-promise section-pad"><p className="section-index">MALAYSIA / FREE COACH LEARNING</p><div><h2>Keep learning after the clinic.</h2><p>For coaches in Penang and Kuala Lumpur: English resources, simple practice ideas and original references. Create your free RBA ID and go straight to the coach library.</p><a className="text-link" href="/coaches/malaysia">Open the coach learning route <ArrowRight size={16}/></a></div></section>:null}
  <section className="audience-detail-grid section-pad">{p.sections.map((section,index)=>{const Icon=iconMap[section.icon];return <article key={t(section.title,locale)}><div className="audience-detail-number">0{index+1}</div><Icon size={30}/><h2>{t(section.title,locale)}</h2><p>{t(section.body,locale)}</p><ul>{section.items.map(item=><li key={t(item,locale)}><Check size={15}/>{t(item,locale)}</li>)}</ul></article>})}</section>
  {p.homeCourt&&<section className="homecourt-bridge section-pad"><div><p className="section-index inverse">{p.homeCourt==="member"?"MY HOME COURT":"HOME COURT PARTNER"}</p><h2>{t(common.home,locale)}</h2><p>{locale==="ja"?(kind==="families"?"チーム選び、出場時間、練習量、移籍。迷ったときに、所属の外にも考える材料と次の選択肢を持てます。":kind==="coaches"?"育成記事、D-HUB、指導者講習、練習設計。指導を一度きりの学びで終わらせず、毎週更新できる場所です。":kind==="players"?"次のクリニック、成長記録、育成記事、全国・海外の機会。自分のバスケを一つの場所につないでいけます。":t(common.notFinal,locale)):t(common.notFinal,locale)}</p></div><div><a className="button button-light" href={audiencePath(locale,kind==="families"?"my-homecourt/login":kind==="coaches"?"my-homecourt/login":"home-court")}>{locale==="ja"?(kind==="families"?"保護者向けMY HOME COURTへ":kind==="coaches"?"指導者向けMY HOME COURTへ":kind==="players"?"選手向けMY HOME COURTへ":t(common.home,locale)):t(common.home,locale)}<ArrowRight size={17}/></a>{locale==="ja"&&kind!=="home-court"?<a className="button button-dark" href="/ja/journal">育成記事を読む<ArrowRight size={17}/></a>:null}</div></section>}
  {locale==="ja"&&kind==="coaches"?<section className="access-promise section-pad"><p className="section-index">RBA OKINAWA / COACH RECRUITMENT</p><div><h2>沖縄で、子どもたちの育成に関わるコーチを募集しています。</h2><p>関わり方は、月2〜4回程度から相談できます。現在のお仕事やチームでの活動と両立しながら関わることも可能です。正式応募だけでなく、まず話を聞いてみたいという段階でも相談できます。</p><a className="text-link" href="/ja/okinawa-coach">募集内容を見る<ArrowRight size={16}/></a></div></section>:null}
  {kind==="home-court"&&<section className="homecourt-status section-pad"><HeartHandshake size={34}/><div><p className="section-index">{t(["CURRENT STATUS","現在の受付状況","目前狀態","현재 상태"],locale)}</p><h2>{t(["Registration is open","次の一歩を、ここから始める","會員登錄開放中","회원 등록 중"],locale)}</h2><p>{t(common.notFinal,locale)}</p><p>{t(["RBA HOMECOURT connects programmes, participation records and role-based learning. Coaches can also continue to the weekly D-HUB programme (Tuesdays, 20:00–21:30 JST).","MY HOME COURTは、活動、参加記録、立場に合う学びを一つにつなぐ場所です。指導者はD-HUBの継続学習にも進めます。","RBA HOMECOURT整合活動、參與紀錄與角色學習；教練也能繼續參與每週二的D-HUB。","RBA HOMECOURT는 활동, 참가 기록과 역할별 학습을 연결합니다. 코치는 매주 화요일 D-HUB도 이용할 수 있습니다."],locale)}</p></div></section>}
  <section className="audience-page-actions section-pad"><p className="section-index">{t(["NEXT STEP","次に進む","下一步","다음 단계"],locale)}</p><div>{p.actions.map(action=><a key={t(action.label,locale)} href={action.external||audiencePath(locale,action.href)} target={action.external?"_blank":undefined} rel={action.external?"noreferrer":undefined}><span>{t(action.label,locale)}</span><ArrowUpRight size={19}/></a>)}</div></section>
 </SiteFrame></div>;
}
