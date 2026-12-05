import { isNagoRegistrationOpen } from "@/lib/nago-clinic-2026";
import { chibaDevelopmentLeague as league } from "@/lib/chiba-development-league";
import { japaneseCalendar, type CalendarProgramme } from "./japanese-calendar-data";
import { programmes, type Programme } from "./programme-data";
import { isSagaWinterEarlybirdOpen } from "@/lib/saga-winter-2026";
import { aichiFee } from "@/lib/aichi-clinic-2027";
import { getProgrammeSsot } from "@/lib/programme-ssot";
import type { Locale } from "./site-frame";

// Reuse the authoritative Japanese calendar dates, age groups and lifecycle.
// Only expose international entries with verified destinations. Do not create checkout links.
export function publicProgrammeCatalogue(locale:Locale,now=new Date()):CalendarProgramme[]{
  const jp=japaneseCalendar(now);
  if(locale==="ja")return jp;
  const source:CalendarProgramme[]=jp.filter(item=>programmes.some(p=>p.id===item.id)).map(p=>({...p}));
  const localized=(id:string,values:Partial<CalendarProgramme>)=>{
    const item=jp.find(p=>p.id===id);
    if(item&&!source.some(p=>p.id===id))source.push({...item,...values});
  };
  const t=(en:string,ja:string,zh:string,ko:string):Programme["title"]=>[en,ja,zh,ko];
  const sagaEarly=isSagaWinterEarlybirdOpen(now.getTime());
  const shizuEarly=now.getTime()<Date.parse("2026-12-07T00:00:00+09:00");
  const aichiEarly=now.getTime()<Date.parse("2027-02-01T00:00:00+09:00");
  localized(league.id,{
    title:t("RBA Chiba Development League — pilot","RBA千葉 育成リーグ プレ開催","RBA千葉培育聯賽試辦","RBA 치바 육성 리그 시범 개최"),
    date:t("24 Jan 2027 · 09:00–13:00 JST","1月24日（日）9:00〜13:00","2027年1月24日 09:00–13:00 日本時間","2027년 1월 24일 09:00–13:00 일본 시간"),
    place:t("Kozaki Junior High School, Chiba","神崎町立神崎中学校","千葉縣神崎町立神崎中學","치바 고자키 중학교"),
    audience:t("U10 and U12 teams, boys, girls or mixed","U10・U12／男女・混合可","U10及U12球隊，男女或混合隊","U10·U12 팀, 남녀·혼성 가능"),
    price:t("JPY 3,000 per team per division, tax included","1チーム3,000円（税込・運営費）","每隊每組別3,000日圓（含稅）","부문별 팀당 3,000엔(세금 포함)"),
    payment:t("Free team application; individual Stripe payment invitation follows organiser approval. Application form in Japanese.","チーム参加申込。主催者の承認後に公式Stripe個別決済。","球隊免費報名，主辦方審核後個別發送Stripe付款通知。報名表為日文。","팀 참가 신청은 무료. 주최측 승인 후 Stripe 개별 결제 안내. 신청서는 일본어입니다."),
    applicationUrl:(locale==="en"?"":"/"+locale)+"/events/chiba-development-league-2027-01-24",japaneseInfoPath:undefined
  });
  localized("okinawa-unify-dec21",{
    title:t("RBA × UNIFY OKINAWA — Nago Development Clinic","沖縄・名護 育成クリニック","RBA × UNIFY OKINAWA 名護籃球培育課程","RBA × UNIFY OKINAWA 나고 육성 클리닉"),
    date:t("21 Dec 2026 · 18:00–20:30 JST","12月21日（月）18:00〜20:30","2026年12月21日 18:00–20:30 日本時間","2026년 12월 21일 18:00–20:30 일본 시간"),
    place:t("Kushi Gymnasium, 200 Kushi, Nago, Okinawa","久志体育館（沖縄県名護市久志200）","沖繩縣名護市久志200 久志體育館","오키나와현 나고시 구시 200 구시 체육관"),
    audience:t("Grades 4–9, boys and girls · capacity 30","小4〜中3・男女／定員30名","小四至國三・男女／30人","초4~중3 남녀 · 정원 30명"),
    price:t("JPY 3,850 (tax included)","3,850円（税込）","3,850日圓（含稅）","3,850엔(세금 포함)"),
    payment:isNagoRegistrationOpen(now.getTime())?t("Guardian completes registration and prepaid Stripe checkout together. Parents may watch. The final application and payment instructions are on the Japanese official page.","保護者申込・Stripe事前決済一体型。見学可。","家長在Stripe一次完成報名及預付；家長可觀課。官方報名頁為日文。","보호자가 Stripe에서 신청과 사전 결제를 함께 진행합니다. 보호자 참관 가능. 공식 신청 페이지는 일본어입니다."):t("New registration and payment have closed. Contact RBA about existing registrations.","新規申込・決済は終了しました。既存申込は公式窓口へ。","新報名與付款已結束。既有報名請聯絡RBA。","신규 신청 및 결제는 종료되었습니다. 기존 신청은 RBA에 문의하세요."),
    applicationUrl:(locale==="en"?"":"/"+locale)+"/events/okinawa-unify-clinic-2026-12-21",japaneseInfoPath:undefined
  });
  localized("fukuoka-dec27-2026",{
    title:t("Fukuoka Clinic | RBA × Five Stars Academy","福岡クリニック｜RBA × Five Stars Academy","福岡籃球訓練｜RBA × Five Stars Academy","후쿠오카 클리닉 | RBA × Five Stars Academy"),
    date:t("27 Dec 2026 · 19:00–21:00 JST","12月27日 19:00〜21:00","2026年12月27日 19:00–21:00 日本時間","2026년 12월 27일 19:00–21:00 일본 시간"),
    place:t("Fukuoka Prefecture","福岡県","福岡縣","후쿠오카현"),
    audience:t("Eligibility to be announced","対象後日案内","對象另行公布","대상 추후 안내"),
    price:t("Not announced","未発表","尚未公布","미발표"),
    payment:t("Co-hosted with Five Stars Academy. Public registration and payment have not opened.","Five Stars Academyと共催。一般募集・決済未開始","與 Five Stars Academy 共同主辦；尚未開放公開報名與付款。","Five Stars Academy 공동 주최. 일반 신청·결제는 아직 시작하지 않았습니다."),
    japaneseInfoPath:undefined
  });
  localized("jan16-17-clinic-hold",{
    title:t("RBA Clinic (tentative)","RBAクリニック（仮日程）","RBA訓練（暫定）","RBA 클리닉(잠정)"),
    date:t("16–17 Jan 2027 (tentative)","1月16・17日（仮）","2027年1月16至17日（暫定）","2027년 1월 16~17일(잠정)"),
    place:t("Location being arranged","会場調整中","場地協調中","장소 조정 중"),
    audience:t("Eligibility and timing pending","対象・時間調整中","對象及時間待確認","대상·시간 조정 중"),
    price:t("Not confirmed","未定","未定","미정"),
    payment:t("No formal registration or payment.","正式申込・決済未開始","尚無正式報名或付款。","공식 신청·결제 미개시."),
    japaneseInfoPath:undefined
  });
  localized("korea-iyibs-2027",{
    title:t("Incheon IYIBS International Tournament — RBA registration closed","韓国・仁川 IYIBS 国際大会｜RBA新規受付終了","韓國仁川 IYIBS 國際賽｜RBA停止受理","인천 IYIBS 국제대회 — RBA 접수 종료"),
    date:t("29–31 Jan 2027 (event dates)","1月29〜31日（大会日程）","2027年1月29至31日（賽事日期）","2027년 1월 29~31일(대회 일정)"),
    place:t("Incheon, South Korea","韓国・仁川","韓國仁川","대한민국 인천"),
    audience:t("Boys U15 · RBA recruitment closed","U15男子・RBA新規受付終了","U15男子・RBA停止受理","U15 남자 · RBA 접수 종료"),
    price:t("No new payment","新規決済なし","無新付款","신규 결제 없음"),
    payment:t("The 4 December decision deadline passed and provisional places and hotel holds were released. No new RBA registration or payment.","12月4日の期限経過・仮枠解除。新規申込・決済なし。","12月4日決定期限已過，暫留名額及飯店已解除。無新報名或付款。","12월 4일 결정 기한 경과, 임시 자리 및 호텔 확보 해제. 신규 신청·결제 없음."),
    applicationUrl:(locale==="en"?"":"/"+locale)+"/international/overseas",japaneseInfoPath:undefined,infoOnly:true,registrationClosed:true
  });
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
    price:t(`From ${jpy((saga.fees?.evening??4400)-(sagaEarly?1000:0))}${sagaEarly?" (early rate until 20 Dec JST)":" (regular rate)"}`,(jp.find(p=>p.id==="saga-winter-2026")?.price[1]??""),`${jpy((saga.fees?.evening??4400)-(sagaEarly?1000:0))}起${sagaEarly?"（早鳥至12月20日）":"（一般）"}`,`${jpy((saga.fees?.evening??4400)-(sagaEarly?1000:0))}부터${sagaEarly?" (12월 20일까지 얼리버드)":" (일반)"}`),
    payment:t("Check the official event page for the current application and payment process (Japanese).","公式受付で最新の申込・決済方法を確認。","請參閱官方活動頁確認目前報名與付款方式（日文）。","공식 페이지에서 현재 신청·결제 방식을 확인하세요(일본어)."),
    japaneseInfoPath:undefined
  });
  if(saga)localized("saga-winter-day2-2026",{
    title:t("Saga Winter Clinic — Day 2","佐賀 年末クリニック・2日目","佐賀年末訓練營 — 第2日","사가 연말 클리닉 — 2일차"),
    date:t("29 Dec 2026, 9:00–16:00","12月29日（火）9:00〜16:00","2026年12月29日 9:00–16:00","2026년 12월 29일 9:00~16:00"),
    place:t("Hokuryo High School Gym, Saga","北陵高等学校 体育館","北陵高等學校體育館","호쿠료 고등학교 체육관"),
    audience:t("Elementary & junior-high students","小学生・中学生（男女）","小學生・國中生（男女）","초등·중학생 (남녀)"),
    price:t(`From ${jpy((saga.fees?.day2am??5500)-(sagaEarly?1000:0))}; 2-day options available`,(jp.find(p=>p.id==="saga-winter-day2-2026")?.price[1]??""),`${jpy((saga.fees?.day2am??5500)-(sagaEarly?1000:0))}起；提供2日方案`,`${jpy((saga.fees?.day2am??5500)-(sagaEarly?1000:0))}부터; 2일 플랜 있음`),
    payment:t("Check the official event page for the current application and payment process (Japanese).","公式受付で最新の申込・決済方法を確認。","請參閱官方活動頁確認目前報名與付款方式（日文）。","공식 페이지에서 현재 신청·결제 방식을 확인하세요(일본어)."),
    japaneseInfoPath:undefined
  });
  const aichi=getProgrammeSsot("aichi-2027");
  if(aichi)localized("aichi-2027",{
    title:t("Aichi / Toyota 1-Day Clinic","愛知・豊田 1DAYクリニック","愛知・豐田 1日訓練營","아이치·도요타 1DAY 클리닉"),
    date:t("23 Feb 2027 (holiday)","2月23日（火・祝）","2027年2月23日（二・假日）","2027년 2월 23일 (화·공휴일)"),
    place:t("Toyota, Aichi (venue announced later)","愛知県豊田市（会場後日案内）","愛知縣豐田市（場地日後公佈）","아이치현 도요타시 (장소는 추후 안내)"),
    audience:t("U12 / U15 · 50 places","U12・U15・定員50名","U12・U15・名額50名","U12·U15 · 정원 50명"),
    price:t(`Half day ${jpy(aichiFee("half",now.getTime()))} / Full day ${jpy(aichiFee("full",now.getTime()))}${aichiEarly?" (early rate until 31 Jan JST)":" (regular rate)"}`,(jp.find(p=>p.id==="aichi-2027")?.price[1]??""),`半日 ${jpy(aichiFee("half",now.getTime()))}／全日 ${jpy(aichiFee("full",now.getTime()))}${aichiEarly?"（早鳥至1月31日）":""}`,`반일 ${jpy(aichiFee("half",now.getTime()))} / 종일 ${jpy(aichiFee("full",now.getTime()))}${aichiEarly?" (1월 31일까지 얼리버드)":""}`),
    payment:aichiEarly?t("Early pricing until 31 Jan. See the official event page (Japanese) for the current registration status.","早割1/31まで。正式受付状況は公式ページで確認。","早鳥至1月31日。正式受理狀況請參閱官方頁面（日文）。","얼리버드는 1월 31일까지. 접수 현황은 공식 페이지(일본어)에서 확인하세요."):t("Regular pricing. Check current registration before paying.","通常料金・受付状況は公式ページで確認。","一般費用，付款前請確認報名狀態。","정상 요금. 결제 전 접수 상태를 확인하세요."),
    japaneseInfoPath:undefined
  });
  localized("shizugawa-2027",{
    title:t("Shizugawa Development Camp","志津川育成合宿","志津川培育營","시즈가와 육성 캠프"),
    date:t("6–7 Feb 2027","2月6〜7日（土・日）","2027年2月6至7日","2027년 2월 6~7일"),
    place:t("Venue and final hosting conditions: check official page","会場・受入条件は公式ページで確認","場地與接待條件請參閱官方頁","장소·접수 조건은 공식 페이지에서 확인"),
    audience:t("Grades 4–9, boys and girls; check current capacity","小4〜中3（男女）・定員は公式案内を確認","小四至國三・男女；名額請確認","초4~중3 남녀 · 정원은 공식 안내 확인"),
    price:t(`${jpy(shizuEarly?29800:33000)} (tax included)${shizuEarly?" · early rate until 6 Dec JST":""}`,(jp.find(p=>p.id==="shizugawa-2027")?.price[1]??""),`${jpy(shizuEarly?29800:33000)}（含稅）${shizuEarly?" · 早鳥至12月6日":""}`,`${jpy(shizuEarly?29800:33000)}(세금 포함)${shizuEarly?" · 12월 6일까지 얼리버드":""}`),
    payment:t("Full prepayment only when the official page confirms registration is open. Check current venue and conditions. Do not pay twice.","正式受付が開始している場合のみ全額事前決済。会場・条件は公式案内で確認。再決済不要。","僅在官方頁確認開放報名時全額預付；請確認場地與條件。勿重複付款。","공식 페이지에서 접수 시작을 확인한 경우에만 전액 사전 결제. 장소·조건 확인, 재결제 불필요."),
    japaneseInfoPath:undefined
  });
  localized("backbone-chiba-2027",{
    title:t("BACKBONE CHIBA 2027 ROUND 1","BACKBONE CHIBA 2027 ROUND 1","BACKBONE CHIBA 2027 ROUND 1","BACKBONE CHIBA 2027 ROUND 1"),
    date:t("21 Feb 2027, 9:00–16:00","2月21日（日）9:00〜16:00","2027年2月21日 9:00–16:00","2027년 2월 21일 9:00~16:00"),
    place:t("Kozaki Junior High School Gym, Chiba","神崎町立神崎中学校体育館","神崎町立神崎中學校體育館","고자키 중학교 체육관"),
    audience:t("Grades 1–9, individual entries","小1〜中3（男女）・個人参加","小1至國3・個人參加","초1~중3 · 개인 참가"),
    price:t(`${jpy(6600)} (tax included); paid registration in preparation`,`6,600円（税込）・正式申込・決済準備中`,`費用 ${jpy(6600)}（含稅）；正式報名付款準備中`,`참가비 ${jpy(6600)} (세금 포함) · 공식 신청·결제 준비 중`),
    payment:t("Morning development clinic and afternoon 3x3. Free interest registration only; no paid registration or guaranteed place yet.","午前育成クリニック、午後3×3。現在は無料希望登録のみ。正式申込・決済は準備中。","上午培育課程、下午3x3。目前僅免費意向登記，不保證名額；正式付款準備中。","오전 육성 클리닉, 오후 3x3. 현재 무료 참가 희망 등록만 가능하며 참가 확정·결제는 아직입니다."),
    japaneseInfoPath:undefined
  });
  const rizehope=getProgrammeSsot("rizehope-2027");
  if(rizehope)localized("rizehope-2027",{
    title:t("RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027"),
    date:t("27–28 Feb 2027","2月27〜28日（土・日）","2027年2月27至28日","2027년 2월 27~28일"),
    place:t("Shibata Town Gymnasium, Miyagi","宮城県・柴田町総合体育館","宮城縣・柴田町綜合體育館","미야기현 시바타초 종합체육관"),
    audience:t("U12 teams (Japan & overseas) and individual players","国内・海外U12チーム／東北の小学6年生","國內・海外U12球隊／個人球員","국내·해외 U12 팀 / 개인 선수"),
    price:t("Japan teams: JPY 66,000 total / JPY 33,000 deposit. Tohoku grade-6 individual: see current domestic rate. Overseas teams: individual written quotation.",(jp.find(p=>p.id==="rizehope-2027")?.price[1]??""),"日本球隊總額66,000日圓／訂金33,000日圓；東北小六個人請確認現行國內費用。海外球隊個別書面報價。","일본 팀 총 66,000엔 / 계약금 33,000엔. 도호쿠 초6 개인은 국내 요금 확인. 해외 팀은 개별 서면 견적."),
    payment:t("Japan teams and eligible domestic individuals: application and conditional deposit on the Japanese official page; final admission follows review. Overseas teams: individual written terms before payment. Do not pay twice.","国内チーム・個人は申込と前金決済を一画面で受付。正式参加は審査後。海外は個別書面で確認。","日本球隊及符合資格的國內個人可於日文官方頁報名並支付附條件訂金，審查後才正式確認。海外球隊先確認書面條件。勿重複付款。","국내 팀·자격을 갖춘 개인은 일본어 공식 페이지에서 신청과 조건부 계약금을 결제할 수 있으며, 심사 후 확정됩니다. 해외 팀은 서면 조건을 먼저 확인합니다."),
    applicationUrl:"/international/rizehope-japan-2027",japaneseInfoPath:undefined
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
  // Preserve every Japanese calendar entry, including newly added events awaiting translation.
  for(const item of jp)if(!source.some(p=>p.id===item.id))source.push({...item,japaneseInfoPath:undefined});
  return source.map(p=>p.id==="okinawa-december-camp"?{...p,price:t("Check current rates and conditions on the official camp page",p.price[1],"最新費用與參加條件請參閱官方營隊頁面","최신 참가비와 조건은 공식 캠프 안내를 확인하세요.")}:p)
    .sort((a,b)=>Number(Boolean(a.ongoing))-Number(Boolean(b.ongoing))||a.startDate.localeCompare(b.startDate));
}
