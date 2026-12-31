import { japaneseCalendar, type CalendarProgramme } from "./japanese-calendar-data";
import type { Programme } from "./programme-data";
import { getProgrammeSsot } from "@/lib/programme-ssot";
import type { Locale } from "./site-frame";

// Reuse the authoritative Japanese calendar dates, age groups and lifecycle.
// Only expose international entries with verified destinations. Do not create checkout links.
//
// Locale policy (2026-12-27 audit, High-4 / intl M-1 / intl H-1):
// Programmes aimed at residents of Japan (domestic clinics, camps, leagues and
// the Sendai schools) are NOT products overseas readers can enter, so their
// cards are hidden on non-Japanese locales instead of being translated with
// domestic JPY fees. Only international programmes are listed here; where an
// event has an international fee (e.g. Chiba/Kanzaki USD 219 / 129) only that
// fee is shown, and where it has none the price is replaced by guidance to the
// Japanese page / an individual written quotation. The Japanese calendar
// (locale === "ja") is returned unchanged above and is never affected.
export function publicProgrammeCatalogue(locale:Locale,now=new Date()):CalendarProgramme[]{
  const jp=japaneseCalendar(now);
  if(locale==="ja")return jp;
  // Base programmes that are genuinely international (USD / overseas entry).
  // Everything else in `programmes` is a Japan-resident programme (e.g.
  // sendai-u15 school with its domestic JPY monthly fee) and stays ja-only.
  const internationalBaseIds=new Set(["okinawa-december-camp","torsten"]);
  const source:CalendarProgramme[]=jp.filter(item=>internationalBaseIds.has(item.id)).map(p=>({...p}));
  const localized=(id:string,values:Partial<CalendarProgramme>)=>{
    const item=jp.find(p=>p.id===id);
    if(item&&!source.some(p=>p.id===id))source.push({...item,...values});
  };
  const t=(en:string,ja:string,zh:string,ko:string,zhCn:string):Programme["title"]=>[en,ja,zh,ko,zhCn];
  localized("taipei-dec2026",{
    title:t("RBA × SPARTANS Taipei Development Clinics","台北クリニック","RBA × SPARTANS 台北籃球培育課程","RBA × SPARTANS 타이베이 클리닉","RBA × SPARTANS 台北篮球培育课程"),
    date:t("11–13 Dec 2026","12月11〜13日","2026年12月11至13日","2026년 12월 11~13일","2026年12月11至13日"),
    place:t("Taipei · Tianmu, Neihu, Linkou","台湾・台北","台北・天母、內湖、林口","타이베이 · 톈무, 네이후, 린커우","台北・天母、内湖、林口"),
    audience:t("Youth players","育成年代","青少年球員","유소년 선수","青少年球员"),
    price:t("Confirm with SPARTANS","現地主催者へ確認","費用請洽 SPARTANS","SPARTANS에 문의","费用请洽 SPARTANS"),
    payment:t("Registration and payment are managed by SPARTANS. Check availability on their official LINE.","申込・決済はSPARTANSへ","報名與付款請洽 SPARTANS 官方 LINE。","신청·결제는 SPARTANS에 문의하세요. 상세 안내는 영어 페이지입니다.","报名与付款请洽 SPARTANS 官方 LINE。"),
    applicationUrl:locale==="zh-tw"?"/zh-tw/events/taipei-development-clinic-2026":locale==="zh-cn"?"/zh-cn/events/taipei-development-clinic-2026":"/events/taipei-development-clinic-2026",
    japaneseInfoPath:undefined
  });
  localized("chiba-camp-2027",{
    title:t("Chiba / Kozaki Development Camp 2027","千葉・神崎 育成キャンプ","日本千葉・神崎籃球培育營 2027","일본 지바·고자키 육성 캠프 2027","日本千叶・神崎篮球培育营 2027"),
    date:t("27–28 Mar 2027","3月27〜28日","2027年3月27至28日","2027년 3월 27~28일","2027年3月27至28日"),
    place:t("Kozaki, Chiba, Japan","千葉県神崎町","日本千葉縣神崎町","일본 지바현 고자키마치","日本千叶县神崎町"),
    audience:t("U12/U15 · boys and girls","U12・U15男女","U12/U15 男女","U12/U15 남녀","U12/U15 男女"),
    price:t("International: USD 219 / 2 days; USD 129 / 1 day","International: USD 219 / 2 days; USD 129 / 1 day","國際方案：兩日 USD 219／單日 USD 129","국제 참가: 2일 USD 219 / 1일 USD 129","国际方案：两日 USD 219／单日 USD 129"),
    payment:t("Camp fee only. Guardian registration first, then matching USD payment once. Travel, accommodation, meals and transport are separate.","保護者申込・事前決済","僅營隊費用。先由家長報名，再依方案付款一次；交通、住宿與餐食另計。詳情為英文頁面。","캠프 비용만 포함합니다. 보호자 신청 후 해당 금액을 한 번 결제하세요. 교통·숙박·식사 별도. 영어 상세 페이지.","仅营队费用。先由家长报名，再依方案付款一次；交通、住宿与餐食另计。详情为英文页面。"),
    applicationUrl:"/events/chiba-development-camp-2027",japaneseInfoPath:undefined
  });
  const rizehope=getProgrammeSsot("rizehope-2027");
  if(rizehope)localized("rizehope-2027",{
    title:t("RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027","RIZEHOPE JAPAN 2027"),
    date:t("27–28 Feb 2027","27–28 Feb 2027","2027年2月27至28日","2027년 2월 27~28일","2027年2月27至28日"),
    place:t("Shibata Town Gymnasium, Miyagi","Shibata Town Gymnasium, Miyagi","宮城縣・柴田町綜合體育館","미야기현 시바타초 종합체육관","宫城县・柴田町综合体育馆"),
    audience:t("U12 teams from overseas","U12 teams from overseas","海外U12球隊","해외 U12 팀","海外U12球队"),
    price:t("Overseas teams: individual written quotation. Fees and terms are confirmed in writing before any payment.","Overseas teams: individual written quotation. Fees and terms are confirmed in writing before any payment.","海外球隊：個別書面報價。費用與條件於付款前以書面確認。","해외 팀은 개별 서면 견적입니다. 요금과 조건은 결제 전에 서면으로 확인합니다.","海外球队：个别书面报价。费用与条件于付款前以书面确认。"),
    payment:t("Overseas teams: free enquiry first; written terms before payment. Do not pay twice. Japan-resident entry is handled on the Japanese page.","Overseas teams: free enquiry first; written terms before payment. Do not pay twice. Japan-resident entry is handled on the Japanese page.","海外球隊先免費諮詢，書面條件確認後才付款。請勿重複付款。日本國內參加請參閱日文頁面。","해외 팀은 먼저 무료 문의 후 서면 조건을 확인하고 결제하세요. 중복 결제하지 마세요. 일본 국내 참가는 일본어 페이지를 확인하세요.","海外球队先免费咨询，书面条件确认后才付款。请勿重复付款。日本国内参加请参阅日文页面。"),
    applicationUrl:"/international/rizehope-japan-2027",japaneseInfoPath:undefined
  });
  localized("kobe-guam-u14-2027",{
    title:t("Kobe Boys U14 International Exchange","Kobe Boys U14 International Exchange","神戸男子U14國際交流","고베 남자 U14 국제 교류","神戸男子U14国际交流"),
    date:t("6–7 Jan 2027 (planned)","6–7 Jan 2027 (planned)","2027年1月6至7日（預定）","2027년 1월 6~7일 (예정)","2027年1月6至7日（预定）"),
    place:t("Kobe / Hanshin area (venue being arranged)","Kobe / Hanshin area (venue being arranged)","神戸・阪神地區（場地協調中）","고베·한신 지역 (장소 조정 중)","神戸・阪神地区（场地协调中）"),
    audience:t("Boys U14 teams and individuals","Boys U14 teams and individuals","男子U14球隊・個人","남자 U14 팀·개인","男子U14球队・个人"),
    price:t("Fees are not shown here. Details and fees are on the Japanese page; contact RBA for guidance in your language.","Fees are not shown here. Details and fees are on the Japanese page; contact RBA for guidance in your language.","費用不在此顯示。詳情與費用請參閱日文頁面，或聯絡RBA以中文諮詢。","요금은 여기에 표시하지 않습니다. 상세와 요금은 일본어 페이지에서 확인하거나 한국어로 RBA에 문의하세요.","费用不在此显示。详情与费用请参阅日文页面，或联系RBA以中文咨询。"),
    payment:t("Free interest registration. Venue and match conditions are not finalised.","Free interest registration. Venue and match conditions are not finalised.","免費意向登記。場地與比賽條件尚未確定。","무료 참가 의사 접수. 장소·경기 조건은 미확정입니다.","免费意向登记。场地与比赛条件尚未确定。"),
    japaneseInfoPath:undefined
  });
  localized("fukuoka-global-youth-cup-2027",{
    title:t("RBA Fukuoka Global Youth Cup 2027 (provisional)","RBA Fukuoka Global Youth Cup 2027 (provisional)","RBA 福岡 Global Youth Cup 2027（暫稱）","RBA 후쿠오카 Global Youth Cup 2027(가칭)","RBA 福冈 Global Youth Cup 2027（暂称）"),
    date:t("24–25 Apr 2027","24–25 Apr 2027","2027年4月24至25日","2027년 4월 24~25일","2027年4月24至25日"),
    place:t("Munakata area, Fukuoka (venue being arranged)","Munakata area, Fukuoka (venue being arranged)","福岡・宗像地區（場地協調中）","후쿠오카·무나카타 지역 (장소 조정 중)","福冈・宗像地区（场地协调中）"),
    audience:t("U13 teams (international entries welcome)","U13 teams (international entries welcome)","U13球隊（歡迎海外參加）","U13 팀 (해외 참가 가능)","U13球队（欢迎海外参加）"),
    price:t("Free interest registration; participation fee to be confirmed in writing once the venue is fixed.","Free interest registration; participation fee to be confirmed in writing once the venue is fixed.","免費意向登記；參加費將於場地確定後以書面確認。","무료 의향 등록; 참가비는 장소 확정 후 서면으로 확인합니다.","免费意向登记；参加费将于场地确定后以书面确认。"),
    payment:t("Interest registration only. No payment or confirmed place yet.","Interest registration only. No payment or confirmed place yet.","僅意向登記，尚未付款或確認名額。","의향 등록만 가능합니다. 결제나 참가 확정은 아직 없습니다.","仅意向登记，尚未付款或确认名额。"),
    japaneseInfoPath:undefined
  });
  // NOTE: no catch-all here. Japanese-calendar entries that have no verified
  // international version are domestic programmes and must not leak onto
  // non-Japanese locales as untranslated Japanese cards with JPY fees.
  return source.map(p=>p.id==="okinawa-december-camp"?{...p,price:t("Check current rates and conditions on the official camp page",p.price[1],"最新費用與參加條件請參閱官方營隊頁面","최신 참가비와 조건은 공식 캠프 안내를 확인하세요.","最新费用与参加条件请参阅官方营队页面")}:p)
    .sort((a,b)=>Number(Boolean(a.ongoing))-Number(Boolean(b.ongoing))||a.startDate.localeCompare(b.startDate));
}
