import type { Text4 } from "./network-data";
import { OKINAWA_INTERNATIONAL_FEE_DISPLAY as intlFees } from "@/lib/okinawa-camp-pricing";


export type ProgrammeId =
  | "okinawa-december-camp"
  | "okinawa-nov14"
  | "kagoshima-nov29"
  | "yaima"
  | "kawasaki"
  | "saga-fukuoka"
  | "yamagata"
  | "shizugawa"
  | "kobe"
  | "torsten"
  | "sendai-u15"
  | "backbone-chiba"
  | "miyako"
  | "fukuoka-u13-2027";


export type Programme = {
  id: ProgrammeId;
  startDate: string;
  endDate?: string;
  ongoing?: boolean;
  registrationClosed?: boolean;
  /** Free expression of interest only; not a confirmed event or checkout. */
  interestOnly?: boolean;
  date: Text4;
  datePrimary: Text4;
  dateSecondary: Text4;
  title: Text4;
  place: Text4;
  price: Text4;
  audience: Text4;
  payment: Text4;
  applicationUrl: string;
  /** Japanese information page to read before applying or paying. */
  japaneseInfoPath?: string;
  detailPath?: "events/torsten-loibl-online-clinic" | "camp/saga-fukuoka-2026";
  region: "tohoku" | "kanto" | "kansai" | "kyushu" | "okinawa" | "online";
  category: "TRAIN" | "PLAY" | "TRAVEL" | "COACH";
  pathway?: "development-camp" | "united" | "clinic" | "coach";
  ageGroups: readonly ("U8" | "U10" | "U12" | "U15" | "U18" | "COACH")[];
};


// Single source for every event card, calendar row, map callout and registration CTA.
// Dates and application URLs were reconciled with RBA's current official link hub.
export const programmes: readonly Programme[] = [
  {
    id:"fukuoka-u13-2027", startDate:"2027-04-24", endDate:"2027-04-25", interestOnly:true,
    date:["24–25 APR 2027 (tentative)","4月24〜25日（土・日／候補）","2027.4.24–25（暫定）","2027.4.24–25 (잠정)","2027.4.24–25（暂定）"],
    datePrimary:["24–25 APR","4月24〜25日","4月24–25日","4월 24–25일","4月24–25日"],
    dateSecondary:["Tentative","開催調整中","籌備中","조율 중","筹备中"],
    title:["Fukuoka U13 Japan–Philippines Exchange 2027","福岡U13 日比国際交流｜親善試合・合同クリニック","福岡U13 日菲國際交流 2027","후쿠오카 U13 일본·필리핀 국제교류 2027","福冈U13 日菲国际交流 2027"],
    place:["Fukuoka area (venue pending)","福岡市周辺（会場調整中）","福岡市周邊（場地待定）","후쿠오카 지역 (장소 조율 중)","福冈市周边（场地待定）"],
    price:["Free interest registration; participation fee TBD","意向登録無料／参加費未定","免費意向登記／參加費待定","무료 참가 의향 등록 / 참가비 미정","免费意向登记／参加费待定"],
    audience:["2014-born U13 players, coaches, teams and adult partners","2014年生まれを中心とする選手・指導者・チーム・開催協力者","2014年出生為主的球員、教練、球隊及成人協力者","2014년생 중심 선수, 지도자, 팀 및 성인 협력자","2014年出生为主的球员、教练、球队及成人协力者"],
    payment:["Interest only; no payment or confirmed place. Japanese registration page.","無料の意向登録のみ。正式申込・参加確約・決済なし。","僅意向登記，不保證參加、不付款（日文頁面）。","의향 등록만 가능, 참가 확정·결제 없음 (일본어 페이지).","仅意向登记，不保证参加、不付款（日文页面）。"],
    applicationUrl:"/ja/my-homecourt/fukuoka-u13-2027", japaneseInfoPath:"/ja/my-homecourt/fukuoka-u13-2027",
    region:"kyushu", category:"PLAY", pathway:"united", ageGroups:["U15","COACH"],
  },
  {
    id:"miyako",startDate:"2026-10-31",endDate:"2026-10-31",
    date:["31 OCT 2026 · 10:00–17:00","2026.10.31（土）10:00〜17:00","2026.10.31 · 10:00–17:00","2026.10.31 · 10:00–17:00","2026.10.31 · 10:00–17:00"],
    datePrimary:["31 OCT","10月31日","10月31日","10월 31일","10月31日"],
    dateSecondary:["Saturday · 10:00–17:00","土曜日・10:00〜17:00","星期六・10:00–17:00","토요일 · 10:00–17:00","星期六・10:00–17:00"],
    title:["RBA 1DAY CLINIC in Miyako","宮古 RBA 1DAY CLINIC","宮古 RBA 一日籃球訓練","미야코 RBA 1DAY CLINIC","宫古 RBA 一日篮球训练"],
    place:["Sentoku District Gymnasium · Miyako, Iwate","岩手県宮古市・千徳地区体育館","岩手縣宮古市・千德地區體育館","이와테현 미야코시 · 센토쿠 체육관","岩手县宫古市・千德地区体育馆"],
    price:["Check the organiser's official form","参加費は現地主催者の公式フォームで確認","費用請參閱主辦單位官方表單","참가비는 주최자 공식 신청서 확인","费用请参阅主办单位官方表单"],
    audience:["Grades 5–9 · capacity 30","小学5年〜中学3年・定員30名","小學5年級至國中3年級・限30名","초등 5학년~중학 3학년 · 정원 30명","小学5年级至国中3年级・限30名"],
    payment:["Apply through the organiser's existing Google Form.","現地主催者指定の公式Googleフォームから申込。支払条件はフォーム記載を優先。","透過主辦單位官方表單報名。","주최자 공식 Google 양식으로 신청.","透过主办单位官方表单报名。"],
    applicationUrl:"https://docs.google.com/forms/d/e/1FAIpQLScQ8EtCsB7itDZkWebebPLcIRbWtgt4cXioL5DCj3v8RLdr5w/viewform",
    japaneseInfoPath:"/events/miyako-20261031",
    region:"tohoku",category:"TRAIN",pathway:"clinic",ageGroups:["U12","U15"],
  },
  {
    id:"kagoshima-nov29",startDate:"2026-11-29",registrationClosed:true,
    date:["29 NOV 2026 · 09:30–12:00 / 13:00–15:30","2026.11.29（日）午前9:30〜12:00／午後13:00〜15:30","2026.11.29 · 09:30–12:00／13:00–15:30","2026.11.29 · 09:30–12:00 / 13:00–15:30","2026.11.29 · 09:30–12:00／13:00–15:30"],
    datePrimary:["29 NOV","11月29日","11月29日","11월 29일","11月29日"],dateSecondary:["Sunday · AM / PM","日曜日・午前／午後","星期日・上午／下午","일요일 · 오전 / 오후","星期日・上午／下午"],
    title:["BASTET × RBA Kagoshima Clinic","BASTET × RBA 鹿児島クリニック","BASTET × RBA 鹿兒島訓練營","BASTET × RBA 가고시마 클리닉","BASTET × RBA 鹿儿岛训练营"],
    place:["Kinkowan High School gym · Kagoshima","錦江湾高校体育館（鹿児島市）","錦江灣高中體育館・鹿兒島市","긴코완 고등학교 체육관 · 가고시마","锦江湾高中体育馆・鹿儿岛市"],
    price:["Both sessions ¥4,000 / one session ¥3,000","午前・午後通し4,000円／1部のみ3,000円","全日¥4,000／單節¥3,000","종일 ¥4,000 / 한 세션 ¥3,000","全日¥4,000／单节¥3,000"],
    audience:["Elementary, junior high and high school students · all genders","小・中・高校生（男女）","小學、國中、高中生（男女）","초·중·고등학생（남녀）","小学、国中、高中生（男女）"],
    payment:["Registration closed. Contact RBA for payment questions.","新規受付終了。お支払い済みの方は再決済不要です。","報名已截止，付款問題請聯絡RBA。","신규 신청 종료. 결제 문의는 RBA에 연락해 주세요.","报名已截止，付款问题请联系RBA。"],
    applicationUrl:"/ja/events/kagoshima-clinic-2026-11-29",region:"kyushu",category:"TRAIN",pathway:"clinic",ageGroups:["U8","U10","U12","U15","U18"],
  },

  {
    id:"okinawa-december-camp",startDate:"2026-12-22",endDate:"2026-12-24",
    date:["22–24 DEC 2026 · gym use formally permitted","2026.12.22〜24・体育館利用は正式許可済み","2026.12.22–24・體育館使用已獲正式許可","2026.12.22–24 · 체육관 사용 정식 허가 완료","2026.12.22–24・体育馆使用已获正式许可"],
    datePrimary:["22–24 DEC","12月22〜24日","12月22–24日","12월 22–24일","12月22–24日"],dateSecondary:["2 nights","2泊3日","三天兩夜","2박 3일","三天两夜"],
    title:["Okinawa International Youth Basketball Camp","沖縄国際ユースバスケットボールキャンプ","沖繩國際青少年籃球營","오키나와 국제 유소년 농구 캠프","冲绳国际青少年篮球营"],
    place:["Itoman Youth Center · gym use formally permitted","糸満青少年の家（体育館利用は正式許可済み）","糸滿青少年之家（體育館使用已獲正式許可）","이토만 청소년의 집 · 체육관 사용 정식 허가 완료","糸满青少年之家（体育馆使用已获正式许可）"],
    price:[`International early rate: USD ${intlFees.housing.early} with housing / USD ${intlFees.day.early} without (standard USD ${intlFees.housing.regular} / ${intlFees.day.regular}); confirm availability`,"沖縄県民：通い27,500円／宿泊39,600円（税込）・県外：通い30,250円／宿泊43,560円（税込）・詳細ページから申込可",`海外早鳥價：含住宿${intlFees.housing.early}美元／不含住宿${intlFees.day.early}美元（原價${intlFees.housing.regular}／${intlFees.day.regular}美元），請確認報名狀態`,`해외 조기 신청: 숙박 포함 USD ${intlFees.housing.early} / 숙박 제외 USD ${intlFees.day.early} (정상 USD ${intlFees.housing.regular} / ${intlFees.day.regular}), 접수 상태 확인`,`海外早鸟价：含住宿${intlFees.housing.early}美元／不含住宿${intlFees.day.early}美元（原价${intlFees.housing.regular}／${intlFees.day.regular}美元），请确认报名状态`],
    audience:["Players aged 7–18","7〜18歳の選手","7–18歲球員","만 7–18세 선수","7–18岁球员"],
    payment:["Gym use has been formally permitted for this camp, as per the submitted plan. Two-night paperwork, the responsible supervising adult, transfers and inclusions are being finalized; confirm terms before booking non-refundable travel.","体育館利用は提出した計画のとおり正式に許可済み（許可書はチェックイン時に交付）。2泊3日の日数確認・引率責任者・送迎は最終調整中（参加料金は税込で確定）です。返金不可の交通手配の前に詳細をご確認ください。","體育館使用已依提交計畫獲正式許可（許可文件於報到時交付）。兩晚住宿手續、帶隊成人與接駁仍在協調中。預訂不可退款機票前請先確認條件。","체육관 사용은 제출한 계획대로 정식 허가를 받았습니다(허가서는 체크인 시 교부). 2박 숙박 서류, 성인 인솔 책임자와 교통편은 최종 조율 중입니다. 환불 불가 항공권 예약 전 조건을 확인하세요.","体育馆使用已依提交计划获正式许可（许可文档于报到时交付）。两晚住宿手续、带队成人与接驳仍在协调中。预订不可退款机票前请先确认条件。"],
    japaneseInfoPath:"/ja/events/okinawa-international-camp-2026",
    applicationUrl:"https://okinawa.camp/",region:"okinawa",category:"TRAIN",pathway:"development-camp",ageGroups:["U8","U10","U12","U15"],
  },
  {
    id:"okinawa-nov14",startDate:"2026-11-14",registrationClosed: true,
    date:["14 NOV 2026 · 16:00–19:00","2026.11.14（土）16:00〜19:00","2026.11.14 · 16:00–19:00","2026.11.14 · 16:00–19:00","2026.11.14 · 16:00–19:00"],
    datePrimary:["14 NOV","11月14日","11月14日","11월 14일","11月14日"],dateSecondary:["16:00–19:00","16:00〜19:00","16:00–19:00","16:00–19:00","16:00–19:00"],
    title:["RBA Okinawa Clinic","RBA 沖縄クリニック","RBA 沖繩訓練營","RBA 오키나와 클리닉","RBA 冲绳训练营"],
    place:["Southern Okinawa · venue shared with applicants","沖縄県南部・会場は申込者へ個別案内","沖繩南部・場地個別通知","오키나와 남부 · 신청자에게 장소 개별 안내","冲绳南部・场地个别通知"],
    price:["¥3,300 incl. tax / player","参加費3,300円（税込）／1名","每人¥3,300（含稅）","1인 ¥3,300（세금 포함）","每人¥3,300（含税）"],
    audience:["Japan grades 4–9 · capacity 50","小学4年〜中学3年生・定員50名","日本小學4年級至國中3年級・限50名","일본 초4~중3 · 정원 50명","日本小学4年级至国中3年级・限50名"],
    payment:["Register online; venue secured and shared privately. Payment opens when RBA confirms registration readiness.","会場確保済み・詳細は申込者へ個別案内。決済はRBAの受付開始後に可能です。","場地已確定，詳細地點僅個別通知報名者；付款將於RBA開放後開始。","장소 확보 완료 · 상세 장소는 신청자에게 개별 안내 · 결제는 RBA 접수 개시 후 가능","场地已确定，详细地点仅个别通知报名者；付款将于RBA开放后开始。"],
    applicationUrl:"/ja/events/okinawa-clinic-2026-11-14",region:"okinawa",category:"TRAIN",pathway:"clinic",ageGroups:["U10","U12","U15"],
  },
  {
    id: "sendai-u15",
    startDate: "2026-10-01",
    ongoing: true,
    date: ["Every Thursday · 3x / month", "毎週木曜日・原則月3回", "每週四・原則每月3次", "매주 목요일 · 원칙 월 3회","每周四・原则每月3次"],
    datePrimary: ["THU", "木曜", "週四", "목요일","周四"],
    dateSecondary: ["18:00–19:30", "18:00〜19:30", "18:00–19:30", "18:00–19:30","18:00–19:30"],
    title: ["RBA U15 Skill Up School · Sendai", "RBA U15 SKILL UP SCHOOL｜仙台", "RBA U15技能提升學校｜仙台", "RBA U15 스킬업 스쿨｜센다이","RBA U15技能提升学校｜仙台"],
    place: ["Taihaku, Sendai", "仙台市太白区", "仙台市太白區", "센다이시 다이하쿠구","仙台市太白区"],
    price: ["Enrollment ¥11,500 + ¥9,900 / month", "入会金11,500円＋月3回9,900円（税込）", "入會費¥11,500＋每月3次¥9,900", "입회비 ¥11,500 + 월 3회 ¥9,900","入会费¥11,500＋每月3次¥9,900"],
    audience:["U15 players · Grade 6 welcome · capacity 25", "U15年代（小学6年生も参加可）・定員25名", "U15球員（小學6年級亦可參加）・限額25名", "U15 선수（초등학교 6학년도 참가 가능）· 정원 25명","U15球员（小学6年级亦可参加）・限额25名"],
    payment:["RBA confirms participation by email.", "申込内容を確認後、RBAからの確認メールをもって受付確定。会場詳細もメールでご案内します。", "由RBA確認後以電郵通知參加及場地詳情", "RBA 확인 이메일로 참가 확정 및 장소 안내","由RBA确认后以电邮通知参加及场地详情"],
    japaneseInfoPath: "/ja/u15-skill-up",
    applicationUrl: "/ja/u15-skill-up",
    region:"tohoku", category:"TRAIN", pathway:"clinic", ageGroups:["U15"],
  },
  {
    id: "yaima",
    startDate: "2026-09-20",
    endDate: "2026-09-22",
    registrationClosed: true,
    date: ["20–22 SEP 2026", "2026.09.20–22", "2026.09.20–22", "2026.09.20–22","2026.09.20–22"],
    datePrimary: ["20–22", "20〜22日", "20至22日", "20~22일","20至22日"],
    dateSecondary: ["SEP 2026", "2026年9月", "2026年9月", "2026년 9월","2026年9月"],
    title: ["YAIMA CUP Project", "YAIMA CUP参加プロジェクト", "YAIMA CUP參賽計畫", "YAIMA CUP 참가 프로젝트","YAIMA CUP参赛计划"],
    place: ["Ishigaki, Okinawa", "沖縄・石垣島", "沖繩・石垣島", "오키나와・이시가키섬","冲绳・石垣岛"],
    price: ["RBA fee: ¥25,000", "RBA参加費 25,000円（税込）", "RBA參加費 25,000日圓", "RBA 참가비 25,000엔","RBA参加费 25,000日圆"],
    audience:["U12 players", "U12選手（男女）", "U12球員", "U12 선수","U12球员"],
    payment:["Payment guidance follows the form.", "フォーム送信後の案内に従ってお支払いください", "提交表單後依通知付款", "폼 제출 후 안내에 따라 결제","提交表单后依通知付款"],
    applicationUrl: "https://forms.gle/wzc4X7pZrDRqi5Qp6",
    region:"okinawa", category:"PLAY", pathway:"united", ageGroups:["U12"],
  },
  {
    id: "kawasaki",
    startDate: "2026-09-27",
    endDate: "2026-09-27",
    registrationClosed: true,
    date: ["27 SEP 2026", "2026.09.27", "2026.09.27", "2026.09.27","2026.09.27"],
    datePrimary: ["27", "27日", "27日", "27일","27日"],
    dateSecondary: ["SEP 2026", "2026年9月", "2026年9月", "2026년 9월","2026年9月"],
    title: ["RBA Kawasaki Clinic", "RBA 川崎クリニック", "RBA川崎訓練營", "RBA 가와사키 클리닉","RBA川崎训练营"],
    place: ["Kawasaki, Kanagawa", "神奈川・川崎", "神奈川・川崎", "가나가와・가와사키","神奈川・川崎"],
    price: ["See the application page for the fee.", "参加費は申込ページでご確認ください", "費用請參閱報名頁面", "참가비는 신청 페이지에서 확인해 주세요","费用请参阅报名页面"],
    audience:["U12 / U15 players", "U12・U15選手", "U12・U15球員", "U12·U15 선수","U12・U15球员"],
    payment:["Payment guidance follows the form.", "フォーム送信後の案内に従ってお支払いください", "提交表單後依通知付款", "폼 제출 후 안내에 따라 결제","提交表单后依通知付款"],
    applicationUrl: "https://forms.gle/dpdzwWsgHyZDuNaW9",
    region:"kanto", category:"TRAIN", pathway:"clinic", ageGroups:["U12","U15"],
  },
  {
    id: "saga-fukuoka",
    startDate: "2026-10-03",
    endDate: "2026-10-04",
    date: ["03–04 OCT 2026", "2026.10.03–04", "2026.10.03–04", "2026.10.03–04","2026.10.03–04"],
    datePrimary: ["03–04", "3〜4日", "3至4日", "3~4일","3至4日"],
    dateSecondary: ["OCT 2026", "2026年10月", "2026年10月", "2026년 10월","2026年10月"],
    title: ["Saga × Fukuoka 2Days Development Camp", "佐賀 × 福岡 2Days Development Camp", "佐賀 × 福岡兩日培育營", "사가 × 후쿠오카 2Days Development Camp","佐贺 × 福冈两日培育营"],
    place: ["Saga & Okawa, Fukuoka", "佐賀・福岡（大川）", "佐賀・福岡（大川）", "사가・후쿠오카 오카와","佐贺・福冈（大川）"],
    price: ["Full 2 days ¥16,500 / day ¥7,700 / session ¥4,400", "2日間 16,500円／日帰り 7,700円／1セッション 4,400円（税込）", "兩日 ¥16,500／單日 ¥7,700／單節 ¥4,400", "2일 ¥16,500 / 당일 ¥7,700 / 1세션 ¥4,400","两日 ¥16,500／单日 ¥7,700／单节 ¥4,400"],
    audience:["U8 / U10 / U12 / U15 players", "U8・U10・U12・U15選手", "U8・U10・U12・U15球員", "U8·U10·U12·U15 선수","U8・U10・U12・U15球员"],
    payment:["Submit the common form, then complete payment for your selected plan.", "共通申込フォーム送信後、選択した参加プランの決済完了で申込確定です", "提交共用表單後，完成所選方案付款即確認報名", "공통 신청 폼 제출 후 선택 플랜 결제 완료 시 신청 확정","提交共用表单后，完成所选方案付款即确认报名"],
    applicationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfTiiqA9Ak6xpzmrhSIN34HHjGOsDcNBLlTws0cYF9bCqyO9w/viewform?usp=send_form",
    detailPath: "camp/saga-fukuoka-2026",
    region:"kyushu", category:"TRAIN", pathway:"development-camp", ageGroups:["U8","U10","U12","U15"],
  },
  {
    id: "backbone-chiba",
    startDate: "2026-10-25",
    endDate: "2026-10-25",
    date: ["25 OCT 2026", "2026.10.25（日）", "2026.10.25", "2026.10.25","2026.10.25"],
    datePrimary: ["25", "25日", "25日", "25일","25日"],
    dateSecondary: ["OCT 2026", "2026年10月", "2026年10月", "2026년 10월","2026年10月"],
    title: ["BACKBONE 3×3 Chiba Chapter Round 3", "BACKBONE 3×3 千葉 CHAPTER Round 3", "BACKBONE 3×3 千葉站 第3回", "BACKBONE 3×3 지바 챕터 3라운드","BACKBONE 3×3 千叶站 第3回"],
    place: ["Kozaki Junior High School Gym, Chiba", "千葉県神崎町・神崎中学校体育館", "千葉縣神崎町・神崎中學體育館", "지바현 고자키마치・고자키 중학교 체육관","千叶县神崎町・神崎中学体育馆"],
    price: ["¥6,600 per person (tax included)", "1名6,600円（税込）", "每人¥6,600（含稅）", "1인 ¥6,600（세금 포함）","每人¥6,600（含税）"],
    audience: ["Grades 1–9 · capacity 60", "小学1年生〜中学3年生・定員60名／個人参加歓迎", "小學1年級至國中3年級・名額60人", "초등 1학년~중학 3학년・정원 60명","小学1年级至国中3年级・名额60人"],
    payment: ["Apply through official Google Form; payment guidance from organiser", "公式Googleフォームからお申し込みください。お支払い方法は主催者の案内をご確認ください。", "請使用官方表單報名", "공식 Google 양식으로 신청","请使用官方表单报名"],
    applicationUrl: "https://docs.google.com/forms/d/e/1FAIpQLScP3NPWCVgySjcP1TyqMdXQ4Cw9CUBhMk78DJPP1dlLl3hShw/viewform",
    region: "kanto", category: "PLAY", ageGroups: ["U8","U10","U12","U15"],
  },
  {
    id: "yamagata",
    startDate: "2026-10-24",
    endDate: "2026-10-24",
    date: ["24 OCT 2026", "2026.10.24", "2026.10.24", "2026.10.24","2026.10.24"],
    datePrimary: ["24", "24日", "24日", "24일","24日"],
    dateSecondary: ["OCT 2026", "2026年10月", "2026年10月", "2026년 10월","2026年10月"],
    title: ["Yamagata 1Day Clinic", "山形 1Day Clinic", "山形一日訓練營", "야마가타 1Day Clinic","山形一日训练营"],
    place: ["Yamagata", "山形", "山形", "야마가타","山形"],
    price: ["Participation: ¥6,600", "参加費 6,600円（税込）", "參加費 6,600日圓", "참가비 6,600엔","参加费 6,600日圆"],
    audience:["U10 / U12 / U15 players", "U10・U12・U15選手", "U10・U12・U15球員", "U10·U12·U15 선수","U10・U12・U15球员"],
    payment:["Payment guidance follows the form.", "フォーム送信後の案内に従ってお支払いください", "提交表單後依通知付款", "폼 제출 후 안내에 따라 결제","提交表单后依通知付款"],
    applicationUrl: "https://forms.gle/JKdTjasPxXtnLZ487",
    region:"tohoku", category:"TRAIN", pathway:"clinic", ageGroups:["U10","U12","U15"],
  },
  {
    id: "shizugawa",
    startDate: "2026-11-07",
    endDate: "2026-11-08",
    date: ["07–08 NOV 2026", "2026.11.07–08", "2026.11.07–08", "2026.11.07–08","2026.11.07–08"],
    datePrimary: ["07–08", "7〜8日", "7至8日", "7~8일","7至8日"],
    dateSecondary: ["NOV 2026", "2026年11月", "2026年11月", "2026년 11월","2026年11月"],
    title: ["Shizugawa Development Camp 2026", "志津川 Development Camp 2026", "志津川培育營2026", "시즈가와 Development Camp 2026","志津川培育营2026"],
    place: ["Minamisanriku, Miyagi", "宮城・南三陸（志津川）", "宮城・南三陸（志津川）", "미야기・미나미산리쿠（시즈가와）","宫城・南三陆（志津川）"],
    price: ["Overnight ¥25,000 / day ¥6,600 (meals extra)", "宿泊25,000円／日帰り1日6,600円（食事代別）", "住宿 ¥25,000／單日 ¥6,600（餐費另計）", "숙박 ¥25,000 / 당일 ¥6,600 (식비 별도)","住宿 ¥25,000／单日 ¥6,600（餐费另计）"],
    audience:["Grades 4–9", "小学4年〜中学3年", "小學4年級至國中3年級", "초등 4학년~중학 3학년","小学4年级至国中3年级"],
    payment:["RBA sends payment instructions after review.", "内容を確認した後、RBAからお支払い方法を個別にご案内します", "確認內容後由RBA另行通知付款方式", "내용 확인 후 RBA가 결제 방법 안내","确认内容后由RBA另行通知付款方式"],
    japaneseInfoPath: "/ja/events/shizugawa-development-camp-2026",
    applicationUrl: "https://form.jotform.com/262498430063054",
    region:"tohoku", category:"TRAVEL", pathway:"development-camp", ageGroups:["U10","U12","U15"],
  },
  {
    id: "kobe",
    registrationClosed: true,
    startDate: "2026-11-20",
    endDate: "2026-11-23",
    date: ["21–23 NOV 2026 · joint practice 21–22; morning session 23", "2026.11.21〜23／21・22日は青龍ラーテルズ合同練習、23日は午前枠", "2026.11.21–23／21–22日與當地球隊聯合訓練、23日上午時段", "2026.11.21–23 / 21–22일 지역팀 합동훈련, 23일 오전","2026.11.21–23／21–22日与当地球队联合训练、23日上午时段"],
    datePrimary: ["21–23", "21〜23日", "21至23日", "21~23일","21至23日"],
    dateSecondary: ["NOV 2026", "2026年11月", "2026年11月", "2026년 11월","2026年11月"],
    title: ["KOBE Development Camp 2026", "KOBE Development Camp 2026", "KOBE培育營2026", "KOBE Development Camp 2026","KOBE培育营2026"],
    place: ["Tatsuno, Hyogo", "兵庫・たつの", "兵庫・龍野", "효고・다쓰노","兵库・龙野"],
    price: ["From ¥6,600 / full camp with stay ¥52,800", "半日 6,600円〜／全日程・宿泊食事付 52,800円", "半日 ¥6,600起／全程含住宿餐食 ¥52,800", "반일 ¥6,600부터 / 전 일정 숙박·식사 포함 ¥52,800","半日 ¥6,600起／全程含住宿餐食 ¥52,800"],
    audience:["Grades 5–9", "小学5年〜中学3年", "小學5年級至國中3年級", "초등 5학년~중학 3학년","小学5年级至国中3年级"],
    payment:["The 21–22 November sessions are joint practice with local Seiryu Rattlers; 23 November is planned 09:00–12:00 at a separate venue. Confirm accommodation, food and transfers before paying.", "11/21・22は青龍ラーテルズとの合同練習。11/23は別会場で9:00〜12:00を予定。宿泊・食事・送迎は個別に調整中です。決済済みの方は再決済不要です。", "21至22日與當地球隊聯合訓練；23日上午時段暫定09:00–12:00，住宿及交通條件需個別確認。", "21~22일 지역팀과 합동훈련, 23일 09:00~12:00 별도 일정 예정. 숙박·식사·교통은 개별 확인이 필요합니다.","21至22日与当地球队联合训练；23日上午时段暂定09:00–12:00，住宿及交通条件需个别确认。"],
    japaneseInfoPath:"/ja/events/kobe-development-camp-2026",
    applicationUrl: "https://form.jotform.com/262591727805061",
    region:"kansai", category:"TRAVEL", pathway:"development-camp", ageGroups:["U12","U15"],
  },
  {
    id: "torsten",
    startDate: "2026-11-25",
    endDate: "2026-11-25",
    date: ["25 NOV 2026", "2026.11.25", "2026.11.25", "2026.11.25","2026.11.25"],
    datePrimary: ["25", "25日", "25日", "25일","25日"],
    dateSecondary: ["NOV 2026", "2026年11月", "2026年11月", "2026년 11월","2026年11月"],
    title: ["Torsten Loibl Online Clinic Vol.2", "トーステン・ロイブル オンライン講習 Vol.2", "Torsten Loibl線上講座 Vol.2", "Torsten Loibl 온라인 클리닉 Vol.2","Torsten Loibl在线讲座 Vol.2"],
    place: ["Online · Zoom", "オンライン・Zoom", "線上・Zoom", "온라인・Zoom","在线・Zoom"],
    price: ["International: LIVE US$29 / 30-day recording US$29", "LIVE税込3,300円／30日録画税込4,400円（別プラン）", "國際報名：直播 US$29／30天錄影 US$29", "해외 신청: 라이브 US$29 / 30일 다시보기 US$29","国际报名：直播 US$29／30天录像 US$29"],
    audience:["Coaches, players, families and performance staff", "指導者・選手・保護者・トレーナー・S&Cコーチ", "教練、球員、家長及體能人員", "코치, 선수, 보호자와 퍼포먼스 스태프","教练、球员、家长及体能人员"],
    payment:["International: choose LIVE or recording and pay in USD on the English clinic page. No Google Form is required. Japan uses a separate JPY form and payment flow.", "国内は公式Googleフォームから申込後、確認画面のSquare決済案内に従ってお支払いください。既に決済済みの場合、再支払いは不要です。", "國際報名請使用英文活動頁面之USD付款連結，無需Google表單。日本國內另有日圓報名方式。", "해외 참가자는 영문 행사 페이지에서 USD로 직접 결제하세요. Google 설문지는 필요하지 않습니다. 일본 국내는 엔화 신청으로 구분됩니다.","国际报名请使用英文活动页面之USD付款链接，无需Google表单。日本国内另有日圆报名方式。"],
    applicationUrl: "https://forms.gle/fy4etmavBtw1s7FQ8",
    detailPath: "events/torsten-loibl-online-clinic",
    region:"online", category:"COACH", pathway:"coach", ageGroups:["COACH"],
  },
] as const;


export const programmeById = Object.fromEntries(programmes.map((programme) => [programme.id, programme])) as Record<ProgrammeId, Programme>;
export const torstenRegistrationUrl = programmeById.torsten.applicationUrl;


function japanDateKey(now: Date){
  const parts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);
  const get=(type:string)=>parts.find(part=>part.type===type)?.value||"";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function isProgrammeActive(programme: Programme, now=new Date()){
  if(programme.registrationClosed)return false;
  const today=japanDateKey(now);
  // Vol.2の新規販促は開催当日（11/25 JST）から停止する。
  if(programme.id==="torsten" && today>="2026-11-25")return false;
  if(programme.ongoing)return true;
  return (programme.endDate||programme.startDate)>=today;
}
