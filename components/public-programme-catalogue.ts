import { japaneseCalendar, type CalendarProgramme } from "./japanese-calendar-data";
import { isProgrammeActive, programmes, type Programme } from "./programme-data";
import { getProgrammeSsot } from "@/lib/programme-ssot";
import type { Locale } from "./site-frame";

// Reuse the authoritative Japanese calendar dates, age groups and lifecycle.
// Only expose international entries with verified destinations. Do not create checkout links.
export function publicProgrammeCatalogue(locale:Locale,now=new Date()):CalendarProgramme[]{
  const jp=japaneseCalendar(now);
  if(locale==="ja")return jp;
  const source:CalendarProgramme[]=programmes.filter(p=>isProgrammeActive(p,now)).map(p=>({...p}));
  const localized=(id:string,values:Partial<CalendarProgramme>)=>{
    const item=jp.find(p=>p.id===id);
    if(item&&!source.some(p=>p.id===id))source.push({...item,...values});
  };
  const t=(en:string,ja:string,zh:string,ko:string):Programme["title"]=>[en,ja,zh,ko];
  localized("taipei-dec2026",{
    title:t("RBA × SPARTANS Taipei Development Clinics","台北クリニック","RBA × SPARTANS 台北籃球培育課程","RBA × SPARTANS 타이베이 클리닉"),
    date:t("11–13 Dec 2026","12月11〜13日","2026年12月11至13日","2026년 12월 11~13일"),
    place:t("Taipei · Tianmu, Neihu, Linkou","台湾・台北","台北・天母、內湖、林口","타이베이 · 톈무, 네이후, 린커우"),
    audience:t("Youth players","育成年代","青少年球員","유소년 선수"),
    price:t("Confirm with SPARTANS","現地主催者へ確認","費用請洽 SPARTANS","SPARTANS에 문의"),
    payment:t("Registration and payment are managed by SPARTANS. Check availability on their official LINE.","申込・決済はSPARTANSへ","報名與付款請洽 SPARTANS 官方 LINE。","신청·결제는 SPARTANS에 문의하세요. 상세 안내는 영어 페이지입니다."),
    applicationUrl:locale==="zh-tw"?"/zh-tw/events/taipei-development-clinic-2026":"/events/taipei-development-clinic-2026",
    japaneseInfoPath:undefined
  });
  localized("chiba-camp-2027",{
    title:t("Chiba / Kozaki Development Camp 2027","千葉・神崎 育成キャンプ","日本千葉・神崎籃球培育營 2027","일본 지바·고자키 육성 캠프 2027"),
    date:t("27–28 Mar 2027","3月27〜28日","2027年3月27至28日","2027년 3월 27~28일"),
    place:t("Kozaki, Chiba, Japan","千葉県神崎町","日本千葉縣神崎町","일본 지바현 고자키마치"),
    audience:t("U12/U15 · boys and girls","U12・U15男女","U12/U15 男女","U12/U15 남녀"),
    price:t("International: USD 219 / 2 days; USD 129 / 1 day","2日24,200円／1日14,300円","國際方案：兩日 USD 219／單日 USD 129","국제 참가: 2일 USD 219 / 1일 USD 129"),
    payment:t("Camp fee only. Guardian registration first, then matching USD payment once. Travel, accommodation, meals and transport are separate.","保護者申込・事前決済","僅營隊費用。先由家長報名，再依方案付款一次；交通、住宿與餐食另計。詳情為英文頁面。","캠프 비용만 포함합니다. 보호자 신청 후 해당 금액을 한 번 결제하세요. 교통·숙박·식사 별도. 영어 상세 페이지."),
    applicationUrl:"/events/chiba-development-camp-2027",japaneseInfoPath:undefined
  });
  // Programmes that only exist in the Japanese calendar are listed for other
  // locales as well (Phase 3 / 中5・中6). Fees come from the programme SSOT so
  // the English list cannot drift from the confirmed figures.
  const jpy=(n:number)=>`¥${n.toLocaleString("en-US")}`;
  const saga=getProgrammeSsot("saga-winter-2026");
  if(saga)localized("saga-winter-2026",{
    title:t("Saga Winter Clinic — Day 1","佐賀 年末クリニック","佐賀年末訓練營 — 第1日","사가 연말 클리닉 — 1일차"),
    date:t("28 Dec 2026, 9:00–19:00","12月28日（月）9:00〜19:00","2026年12月28日 9:00–19:00","2026년 12월 28일 9:00~19:00"),
    place:t("Saga City (venue details sent to applicants)","佐賀市内・会場詳細は申込者へ案内","佐賀市內（場地詳情另行通知申請人）","사가시 내 (장소 상세는 신청자에게 안내)"),
    audience:t("Elementary & junior-high students","小学生・中学生（男女）","小學生・國中生（男女）","초등·중학생 (남녀)"),
    price:t(`From ${jpy(Math.min(...Object.values(saga.fees??{})))} (early bird −¥1,000 until 20 Dec)`,`${saga.fees?.evening?.toLocaleString("ja-JP")}円〜（早割は12/20まで一律−1,000円）`,`${jpy(4400)}起（早鳥至12月20日一律減¥1,000）`,`${jpy(4400)}부터 (얼리버드 12월 20일까지 일률 −¥1,000)`),
    payment:t("Three sessions. Guardian application first; payment follows the official event page (Japanese).","3部制。保護者申込・支払方法は公式受付ページで確認。","共3節。由家長申請，付款方式請參閱官方頁面（日文）。","3부제. 보호자 신청 후 공식 페이지(일본어)에서 결제 방법을 확인하세요."),
    japaneseInfoPath:undefined
  });
  if(saga)localized("saga-winter-day2-2026",{
    title:t("Saga Winter Clinic — Day 2","佐賀 年末クリニック・2日目","佐賀年末訓練營 — 第2日","사가 연말 클리닉 — 2일차"),
    date:t("29 Dec 2026, 9:00–16:00","12月29日（火）9:00〜16:00","2026年12月29日 9:00–16:00","2026년 12월 29일 9:00~16:00"),
    place:t("Hokuryo High School Gym, Saga","北陵高等学校 体育館","北陵高等學校體育館","호쿠료 고등학교 체육관"),
    audience:t("Elementary & junior-high students","小学生・中学生（男女）","小學生・國中生（男女）","초등·중학생 (남녀)"),
    price:t(`From ${jpy(5500)} (early bird −¥1,000 until 20 Dec); 2-day plans available`,`${(5500).toLocaleString("ja-JP")}円〜（早割は12/20まで一律−1,000円）／2日間プランあり`,`${jpy(5500)}起（早鳥至12月20日一律減¥1,000）；提供2日方案`,`${jpy(5500)}부터 (얼리버드 12월 20일까지 일률 −¥1,000) / 2일 플랜 있음`),
    payment:t("Morning and afternoon sessions, 25 places each. See the official event page (Japanese) for registration and payment.","午前・午後の2部制。各部25名。受付・決済方法は公式ページで確認。","上午・下午2節，各25名。報名與付款請參閱官方頁面（日文）。","오전·오후 2부제, 각 25명. 접수·결제는 공식 페이지(일본어)에서 확인하세요."),
    japaneseInfoPath:undefined
  });
  const aichi=getProgrammeSsot("aichi-2027");
  if(aichi)localized("aichi-2027",{
    title:t("Aichi / Toyota 1-Day Clinic","愛知・豊田 1DAYクリニック","愛知・豐田 1日訓練營","아이치·도요타 1DAY 클리닉"),
    date:t("23 Feb 2027 (holiday)","2月23日（火・祝）","2027年2月23日（二・假日）","2027년 2월 23일 (화·공휴일)"),
    place:t("Toyota, Aichi (venue announced later)","愛知県豊田市（会場後日案内）","愛知縣豐田市（場地日後公佈）","아이치현 도요타시 (장소는 추후 안내)"),
    audience:t("U12 / U15 · 50 places","U12・U15・定員50名","U12・U15・名額50名","U12·U15 · 정원 50명"),
    price:t(`Half day ${jpy(aichi.fees?.halfEarly??6600)} / Full day ${jpy(aichi.fees?.fullEarly??11000)} (early pricing until 31 Jan)`,`半日${(aichi.fees?.halfEarly??6600).toLocaleString("ja-JP")}円／終日${(aichi.fees?.fullEarly??11000).toLocaleString("ja-JP")}円（1/31まで早割）`,`半日 ${jpy(aichi.fees?.halfEarly??6600)}／全日 ${jpy(aichi.fees?.fullEarly??11000)}（早鳥至1月31日）`,`반일 ${jpy(aichi.fees?.halfEarly??6600)} / 종일 ${jpy(aichi.fees?.fullEarly??11000)} (1월 31일까지 얼리버드)`),
    payment:t("Early pricing until 31 Jan. See the official event page (Japanese) for the current registration status.","早割1/31まで。正式受付状況は公式ページで確認。","早鳥至1月31日。正式受理狀況請參閱官方頁面（日文）。","얼리버드는 1월 31일까지. 접수 현황은 공식 페이지(일본어)에서 확인하세요."),
    japaneseInfoPath:undefined
  });
  localized("shizugawa-2027",{
    title:t("Shizugawa Development Camp","志津川育成合宿","志津川培育營","시즈가와 육성 캠프"),
    date:t("6–7 Feb 2027","2月6〜7日（土・日）","2027年2月6至7日","2027년 2월 6~7일"),
    place:t("Venue and hosting conditions being finalised","会場・受入条件の最終確認中","場地・接待條件最後確認中","장소·접수 조건 최종 확인 중"),
    audience:t("Grades 4–9, boys and girls","小4〜中3（男女）","小4至國3（男女）","초4~중3 (남녀)"),
    price:t(`Early bird ${jpy(29800)} until 6 Dec; regular ${jpy(33000)}`,`早割29,800円（12/6まで）／通常33,000円（税込）`,`早鳥 ${jpy(29800)}（至12月6日）／一般 ${jpy(33000)}`,`얼리버드 ${jpy(29800)} (12월 6일까지) / 일반 ${jpy(33000)}`),
    payment:t("Full payment after the venue and conditions are confirmed. Details on the Japanese event page.","正式会場・条件の確認後に全額決済。","場地與條件確認後全額付款。詳情請參閱日文頁面。","장소·조건 확정 후 전액 결제. 상세는 일본어 페이지를 확인하세요."),
    japaneseInfoPath:undefined
  });
  localized("backbone-chiba-2027",{
    title:t("BACKBONE CHIBA 2027 ROUND 1","BACKBONE CHIBA 2027 ROUND 1","BACKBONE CHIBA 2027 ROUND 1","BACKBONE CHIBA 2027 ROUND 1"),
    date:t("21 Feb 2027, 9:00–16:00","2月21日（日）9:00〜16:00","2027年2月21日 9:00–16:00","2027년 2월 21일 9:00~16:00"),
    place:t("Kozaki Junior High School Gym, Chiba","神崎町立神崎中学校体育館","神崎町立神崎中學校體育館","고자키 중학교 체육관"),
    audience:t("Grades 1–9, individual entries","小1〜中3（男女）・個人参加","小1至國3・個人參加","초1~중3 · 개인 참가"),
    price:t(`Previous fee ${jpy(6600)} (tax incl.); official fee being confirmed`,`前回基準6,600円（税込）・正式料金確認中`,`上次費用 ${jpy(6600)}（含稅）；正式費用確認中`,`전회 기준 ${jpy(6600)} (세금 포함) · 공식 요금 확인 중`),
    payment:t("Morning development clinic and afternoon 3x3. Official registration and payment are being prepared.","午前育成クリニック、午後3×3。正式募集・決済は準備中。","上午培育課程、下午3x3。正式招募・付款準備中。","오전 육성 클리닉, 오후 3x3. 공식 모집·결제는 준비 중입니다."),
    japaneseInfoPath:undefined
  });
  const rizehope=getProgrammeSsot("rizehope-2027");
  if(rizehope)localized("rizehope-2027",{
    title:t("RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027"),
    date:t("27–28 Feb 2027","2月27〜28日（土・日）","2027年2月27至28日","2027년 2월 27~28일"),
    place:t("Shibata Town Gymnasium, Miyagi","宮城県・柴田町総合体育館","宮城縣・柴田町綜合體育館","미야기현 시바타초 종합체육관"),
    audience:t("U12 teams (Japan & overseas) and individual players","国内・海外U12チーム／東北の小学6年生","國內・海外U12球隊／個人球員","국내·해외 U12 팀 / 개인 선수"),
    price:t(`Teams: ${jpy(rizehope.fees?.teamTotal??66000)} total (deposit ${jpy(rizehope.deposit?.team??33000)}). Individuals: early bird ${jpy(rizehope.fees?.individualEarlyBird??22000)} / regular ${jpy(rizehope.fees?.individualRegular??24800)} (deposit ${jpy(rizehope.deposit?.individualEarlyBird??11000)} early / ${jpy(rizehope.deposit?.individualRegular??12400)} regular). Early-bird deadline 6 Dec, 23:59 JST.`,`国内チーム前金33,000円／個人早割前金11,000円`,`球隊：總額 ${jpy(rizehope.fees?.teamTotal??66000)}（訂金 ${jpy(rizehope.deposit?.team??33000)}）。個人：早鳥 ${jpy(rizehope.fees?.individualEarlyBird??22000)}／一般 ${jpy(rizehope.fees?.individualRegular??24800)}（訂金早鳥 ${jpy(rizehope.deposit?.individualEarlyBird??11000)}／一般 ${jpy(rizehope.deposit?.individualRegular??12400)}）。早鳥截止：12月6日 23:59 JST。`,`팀: 총 ${jpy(rizehope.fees?.teamTotal??66000)} (계약금 ${jpy(rizehope.deposit?.team??33000)}). 개인: 얼리버드 ${jpy(rizehope.fees?.individualEarlyBird??22000)} / 일반 ${jpy(rizehope.fees?.individualRegular??24800)} (계약금 얼리버드 ${jpy(rizehope.deposit?.individualEarlyBird??11000)} / 일반 ${jpy(rizehope.deposit?.individualRegular??12400)}). 얼리버드 마감 12월 6일 23:59 JST.`),
    payment:t("Domestic teams and individuals: deposit guidance follows screening. Overseas teams: confirmed in writing individually.","国内・個人は審査・条件確認後に前金案内。海外は個別書面で確認。","國內・個人於審查後另行通知訂金。海外球隊以書面個別確認。","국내·개인은 심사 후 계약금을 안내합니다. 해외 팀은 서면으로 개별 확인합니다."),
    japaneseInfoPath:undefined
  });
  localized("kobe-guam-u14-2027",{
    title:t("Kobe × Guam Boys U14 Exchange","神戸・グアム男子U14国際交流","神戸・關島男子U14國際交流","고베·괌 남자 U14 국제 교류"),
    date:t("6–7 Jan 2027 (planned)","1月6〜7日（予定）","2027年1月6至7日（預定）","2027년 1월 6~7일 (예정)"),
    place:t("Kobe / Hanshin area (venue being arranged)","神戸・阪神エリア（会場調整中）","神戸・阪神地區（場地協調中）","고베·한신 지역 (장소 조정 중)"),
    audience:t("Boys U14 teams and individuals","男子U14チーム・個人","男子U14球隊・個人","남자 U14 팀·개인"),
    price:t(`Planned: ${jpy(8800)} per day / ${jpy(15400)} for both days`,`予定：1日8,800円／両日15,400円`,`預定：1日 ${jpy(8800)}／2日 ${jpy(15400)}`,`예정: 1일 ${jpy(8800)} / 양일 ${jpy(15400)}`),
    payment:t("Free interest registration. Venue and match conditions are not finalised.","無料参加意向受付。会場・競技条件は未確定。","免費意向登記。場地與比賽條件尚未確定。","무료 참가 의사 접수. 장소·경기 조건은 미확정입니다."),
    japaneseInfoPath:undefined
  });
  localized("nikaho-2027",{
    title:t("Nikaho Development Clinic","にかほ育成クリニック","仁賀保培育課程","니카호 육성 클리닉"),
    date:t("11 Apr 2027","4月11日（日）","2027年4月11日","2027년 4월 11일"),
    place:t("Nikaho, Akita (venue being arranged)","秋田県にかほ市（会場調整中）","秋田縣仁賀保市（場地協調中）","아키타현 니카호시 (장소 조정 중)"),
    audience:t("Elementary students","小学生（男女）","小學生（男女）","초등학생 (남녀)"),
    price:t("To be confirmed","未確定","待確認","미정"),
    payment:t("See the local organiser's official announcement. No payment is taken by RBA.","地域主催者の正式案内を確認。RBAで決済なし。","請參閱地區主辦單位的正式公告。RBA不收取費用。","지역 주최자의 공식 안내를 확인하세요. RBA에서는 결제하지 않습니다."),
    japaneseInfoPath:undefined
  });
  return source.map(p=>p.id==="okinawa-december-camp"?{...p,price:t("Check current rates and conditions on the official camp page",p.price[1],"最新費用與參加條件請參閱官方營隊頁面","최신 참가비와 조건은 공식 캠프 안내를 확인하세요.")}:p)
    .sort((a,b)=>Number(Boolean(a.ongoing))-Number(Boolean(b.ongoing))||a.startDate.localeCompare(b.startDate));
}
