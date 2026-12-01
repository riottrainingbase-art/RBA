import { japaneseCalendar, type CalendarProgramme } from "./japanese-calendar-data";
import { isProgrammeActive, programmes, type Programme } from "./programme-data";
import type { Locale } from "./site-frame";

// Reuse the authoritative Japanese calendar dates, age groups and lifecycle.
// Only expose international entries with verified destinations. Do not create checkout links.
export function publicProgrammeCatalogue(locale:Locale,now=new Date()):CalendarProgramme[]{
  const jp=japaneseCalendar(now);
  if(locale==="ja")return jp.map(p=>p.id==="shizugawa-2027"?{...p,title:["Development camp (venue under review)","2月育成キャンプ（会場再調整中）","2月育成キャンプ（会場再調整中）","2月育成キャンプ（会場再調整中）"],place:["Venue under review","会場再調整中","会場再調整中","会場再調整中"],status:"開催条件再調整中",infoOnly:true,applicationUrl:"/ja/contact",japaneseInfoPath:"/ja/contact",payment:["Contact RBA before any payment.","会場・提供条件の再確認中。追加決済や非返金の交通手配は行わずRBAへお問い合わせください。","会場・提供条件の再確認中。追加決済や非返金の交通手配は行わずRBAへお問い合わせください。","会場・提供条件の再確認中。追加決済や非返金の交通手配は行わずRBAへお問い合わせください。"]}:p);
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
  return source.map(p=>p.id==="okinawa-december-camp"?{...p,price:t("Check current rates and conditions on the official camp page",p.price[1],"最新費用與參加條件請參閱官方營隊頁面","최신 참가비와 조건은 공식 캠프 안내를 확인하세요.")}:p)
    .sort((a,b)=>Number(Boolean(a.ongoing))-Number(Boolean(b.ongoing))||a.startDate.localeCompare(b.startDate));
}
