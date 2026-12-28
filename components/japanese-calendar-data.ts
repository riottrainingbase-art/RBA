import { isProgrammeActive, programmes, type Programme } from "./programme-data";
import { isNagoRegistrationOpen } from "@/lib/nago-clinic-2026";
import { chibaDevelopmentLeague as league, leagueEnquiryOpen } from "@/lib/chiba-development-league";
import { isRegistrationEntryVisible } from "@/lib/rba-registration-directory";
import { aichiFee, isAichiEarlyCheckoutOpen } from "@/lib/aichi-clinic-2027";
import { isSagaWinterEarlybirdOpen, sagaWinterDay2, sagaWinterExtendedOffers } from "@/lib/saga-winter-2026";

export type CalendarProgramme = Omit<Programme,"id"|"region"> & {
  id:string;
  region:Programme["region"]|"chubu"|"overseas"|"undecided";
  infoOnly?:boolean;
  status?:string;
};
const ja=(s:string):Programme["title"]=>[s,s,s,s,s];
function event(id:string,startDate:string,endDate:string,date:string,title:string,place:string,price:string,audience:string,payment:string,href:string,region:CalendarProgramme["region"],category:Programme["category"],ageGroups:Programme["ageGroups"],status:string,pathway:Programme["pathway"]="clinic"):CalendarProgramme{
 return {id,startDate,endDate,date:ja(date),datePrimary:ja(date),dateSecondary:ja(""),title:ja(title),place:ja(place),price:ja(price),audience:ja(audience),payment:ja(payment),applicationUrl:href,japaneseInfoPath:href,region,category,ageGroups,status,pathway};
}
export function japaneseCalendar(now=new Date()):CalendarProgramme[]{
 const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(now);
 const earlySaga=isSagaWinterEarlybirdOpen(now.getTime());
 const shizugawaOpen=now.getTime()<Date.parse("2026-12-25T06:50:00+09:00");
 const nagoOpen=isNagoRegistrationOpen(now.getTime());
 const backboneOpen=isRegistrationEntryVisible("backbone",now.getTime());
 const miyakoOpen=now.getTime()<Date.parse("2027-01-23T15:00:00+09:00");
 const shinshunOpen=now.getTime()<Date.parse("2027-01-03T14:00:00+09:00");
 const extra=[
   {...event("shinshun-sc-2027","2027-01-02","2027-01-03","1月2日（土）・3日（日）U12 10:00〜12:30／U15 14:00〜16:30","仙台・新春S&Cクリニック","RTB（仙台市）","1部3,850円／両日7,700円（税込）","小4〜中3（男女）／各部15名",shinshunOpen?"身体づくりのS&Cクリニック。ボールは使いません。部の申込リンクから保護者がStripeで申込・事前決済。":"新規受付は終了しました。","/ja/events/shinshun-sc-clinic-2027","tohoku","TRAIN",["U12","U15"],shinshunOpen?"申込・決済受付中":"新規受付終了"),registrationClosed:!shinshunOpen},
   {...event("sendai-clinic-20270104","2027-01-04","2027-01-04","1月4日（月）10:00〜12:00／12:30〜14:30／15:00〜17:00","仙台クリニック","仙台市太白区（会場名は申込後に個別案内）",now.getTime()<Date.parse("2027-01-01T00:00:00+09:00")?"早割3,850円（12/31まで）／通常4,400円（税込）・全3部通し早割11,000円／通常13,200円":"通常4,400円（税込）・全3部通し13,200円","小学生・中学生（男女）／各部15名",now.getTime()<Date.parse("2027-01-04T10:00:00+09:00")?"FIBA WABCの育成基準で学ぶ1日クリニック。保護者が部を選んでStripeで申込・事前決済。":"新規受付は終了しました。","/ja/events/sendai-clinic-2027-01-04","tohoku","TRAIN",["U12","U15"],now.getTime()<Date.parse("2027-01-04T10:00:00+09:00")?"申込・決済受付中":"新規受付終了"),registrationClosed:now.getTime()>=Date.parse("2027-01-04T10:00:00+09:00")},
   {...event("iwate-miyako-20270123","2027-01-23","2027-01-23","1月23日（土）10:00・12:30・15:00開始","岩手・宮古クリニック","岩手県宮古市・田老公民館 体育館","単発3,850円／全通し11,550円（税込）","小5〜中3／各部25名（全通しを含む）",miyakoOpen?"単発1枠または全通し。保護者がStripeで申込・事前決済。":"新規受付は終了しました。","/ja/events/miyako-clinic-2027","tohoku","TRAIN",["U12","U15"],miyakoOpen?"申込・決済受付中":"新規受付終了"),registrationClosed:!miyakoOpen},
   {...event("sendai-2days-2027","2027-01-30","2027-01-31","1月30日（土）・31日（日）U12 9:30〜12:00／U15 13:30〜16:00","仙台・冬の2DAYSクリニック","仙台市内（太白区エリアで調整中）","1日3,850円／2日通し7,700円（税込・予定）","小4〜中3（男女）／各回30名","会場調整中。正式申込は会場確定後に開始。無料の参加希望登録を受付中。","/ja/events/sendai-2days-clinic-2027","tohoku","TRAIN",["U12","U15"],"開催調整中・無料希望受付"),interestOnly:true},
   {...event("okinawa-unify-dec21","2026-12-21","2026-12-21","12月21日（月）18:00〜20:30","沖縄・名護 育成クリニック｜RBA × UNIFY OKINAWA","久志体育館（沖縄県名護市久志200）","3,850円（税込）","小学4年生〜中学3年生・男女／定員30名",nagoOpen?"保護者・選手情報の入力とStripe事前決済を一画面で受付。保護者見学可。":"新規申込・決済は終了しました。既存申込は公式ページで確認。","/ja/events/okinawa-unify-clinic-2026-12-21","kyushu","TRAIN",["U10","U12","U15"],nagoOpen?"申込・決済受付中":"新規受付終了"),registrationClosed:!nagoOpen,infoOnly:!nagoOpen},
   {...event(league.id,league.date,league.date,"1月24日（日）9:00〜13:00",league.title,league.venue,"1チーム3,000円（税込・運営費）","U10・U12／男女・混合可","チーム代表者の申込。主催者の枠・条件確認後に公式Stripe個別決済。",league.path,"kanto","PLAY",["U10","U12"],leagueEnquiryOpen(now.getTime())?"チーム参加申込受付":"新規申込終了"),infoOnly:!leagueEnquiryOpen(now.getTime()),registrationClosed:!leagueEnquiryOpen(now.getTime())},
   event("taipei-dec2026","2026-12-11","2026-12-13","12月11〜13日","台北クリニック","台湾・台北／天母・内湖・林口","現地主催者へ確認","育成年代","時刻・空き状況・申込方法はSPARTANSへ確認。","/ja/events/taipei-development-clinic-2026","overseas","TRAIN",["U12","U15"],"現地主催者へ相談"),
   {...event("fukuoka-dec27-2026","2026-12-27","2026-12-27","12月27日（日）19:00〜21:00","福岡クリニック｜RBA × Five Stars Academy","福岡県","一般募集・料金未発表","対象・募集条件は後日案内","Five Stars Academyと共催。一般募集・決済は未開始。","/ja/fukuoka","kyushu","TRAIN",[],"開催決定・募集未発表"),infoOnly:true},
   event("saga-winter-2026","2026-12-28","2026-12-28","12月28日（月）9:00〜19:00","佐賀 年末クリニック","佐賀市内・会場詳細は申込者へ案内",earlySaga?"早割3,400円〜（12/20まで）":"4,400円〜（税込）","小学生・中学生（男女）","3部制。保護者申込後、参加枠を確認して個別のStripe決済をご案内。","/ja/saga#next","kyushu","TRAIN",["U8","U10","U12","U15"],"申込・決済受付中"),
   event("saga-winter-day2-2026",sagaWinterDay2.date,sagaWinterDay2.date,"12月29日（火）9:00〜16:00","佐賀 年末クリニック・2日目",sagaWinterDay2.venue,`${earlySaga?"早割":"通常"}${(sagaWinterExtendedOffers.day2am.amount-(earlySaga?1000:0)).toLocaleString("ja-JP")}円〜／2日間プランあり`,"小学生・中学生（男女）",`施設利用枠 ${sagaWinterDay2.accessWindow}。午前・午後の2部制。各部25名、申込・参加条件確認後、個別案内に沿ってStripe事前決済。`,"/ja/saga#next","kyushu","TRAIN",["U8","U10","U12","U15"],"申込・決済受付中"),
   event("kobe-guam-u14-2027","2027-01-06","2027-01-07","1月6〜7日（予定）","神戸・グアム男子U14国際交流","神戸・阪神エリア（会場調整中）","予定：1日8,800円／両日15,400円","男子U14チーム・個人","無料参加意向受付。会場・競技条件は未確定。","/ja/events/kobe-boys-u14-exchange-2027","kansai","PLAY",["U15"],"無料参加希望受付","united"),
   {...event("jan16-17-clinic-hold","2027-01-16","2027-01-17","1月16・17日（土・日／仮）","RBAクリニック（仮日程）","開催地・会場調整中","未定","対象・時間は調整中","仮日程のみ。正式申込・決済は開始していません。","/ja/schedule","undecided","TRAIN",[],"仮日程・開催調整中"),infoOnly:true},
   {...event("shizugawa-2027","2027-02-06","2027-02-07",shizugawaOpen?"2月6〜7日（土・日）":"旧開催案：2月6〜7日（土・日）","志津川育成合宿",shizugawaOpen?"東北・会場調整中（詳細は個別案内）":"2月の施設申請見送り・代替会場未確定",shizugawaOpen?(now.getTime()<Date.parse("2026-12-07T00:00:00+09:00")?"早割29,800円（12/6まで）":"33,000円（税込）"):"旧案33,000円（税込）・新規決済不可","小4〜中3（男女）・定員30名",shizugawaOpen?"保護者・選手情報の入力とStripe事前決済を一画面で受付。既に支払済みの方は再決済不要。":"2月の新規申込・決済は停止。代替日程未確定。既存申込・お支払いは個別案内を確認し、再決済しないでください。","/ja/events/shizugawa-united-2027","tohoku","TRAIN",["U10","U12","U15"],shizugawaOpen?"申込・決済受付中":"施設申請見送り・新規受付停止","development-camp"),registrationClosed:!shizugawaOpen},
   {...event("backbone-chiba-2027","2027-02-21","2027-02-21","2月21日（日）9:00〜16:00","BACKBONE CHIBA 2027 ROUND 1","神崎町立神崎中学校体育館","6,600円（税込）","小1〜中3（男女）・個人参加・定員60名","午前育成クリニック、午後3×3。正式申込・決済の受付状況は公式ページで確認。","/ja/events/backbone-chiba-2027-round1","kanto","PLAY",["U8","U10","U12","U15"],backboneOpen?"公式ページで受付確認":"新規受付終了"),infoOnly:!backboneOpen,registrationClosed:!backboneOpen},
   event("shinjo-2027","2027-02-14","2027-02-14","2月14日（日）","新庄クリニック｜RBA × NEW DIRECTIONS","新庄市立萩野学園体育館（山形県新庄市）","3,850円（税込）","U12・U15（NEW DIRECTIONS所属選手）","参加希望登録後、申込確認番号と専用決済ページをメールでご案内。","/ja/events/shinjo-clinic-2027","tohoku","TRAIN",["U12","U15"],"申込・決済受付中"),
   event("aichi-2027","2027-02-23","2027-02-23","2月23日（火・祝）","愛知・豊田 1DAYクリニック","愛知県豊田市（会場後日案内）",`半日${aichiFee("half",now.getTime()).toLocaleString("ja-JP")}円／終日${aichiFee("full",now.getTime()).toLocaleString("ja-JP")}円（税込）`,"U12・U15・定員50名",isAichiEarlyCheckoutOpen(now.getTime())?"早割1/31まで。正式受付状況は公式ページで確認。":"通常料金・正式受付状況は公式ページで確認。","/ja/events/aichi-clinic-2027","chubu","TRAIN",["U12","U15"],"申込・決済受付中"),
   event("rizehope-2027","2027-02-27","2027-02-28","2月27〜28日（土・日）","RIZEHOPE JAPAN 2027","宮城県・柴田町総合体育館","国内チーム前金33,000円／個人希望登録無料","国内・海外U12チーム／東北の小学6年生","国内チームは前金で仮受付。個人は無料希望登録後、資格・編成・規約確認と同意を経て個別前金案内。正式参加は審査後。海外は個別相談。","/ja/international/rizehope-japan-2027","tohoku","PLAY",["U12"],"参加条件・受付案内","united"),
   event("chiba-camp-2027","2027-03-27","2027-03-28","3月27〜28日（土・日）","千葉・神崎 育成キャンプ","千葉県神崎町","2日24,200円／1日14,300円（税込）","U12・U15（男女）","保護者申込・Stripe事前決済。集合・会場詳細は個別案内。","/ja/events/chiba-development-camp-2027","kanto","TRAIN",["U12","U15"],"申込・決済受付中","development-camp"),
   event("nikaho-2027","2027-04-11","2027-04-11","4月11日（日）","にかほ育成クリニック","秋田県にかほ市（会場調整中）","未確定","小学生（男女）","地域主催者の正式案内を確認。RBAで決済なし。","/ja/events/nikaho-clinic-2027","tohoku","TRAIN",["U8","U10","U12"],"開催調整中"),
   event("kanzaki-international-youth-cup-2027","2027-03-27","2027-03-28","3月27日（土）・28日（日）","RBA × HBC KANZAKI INTERNATIONAL YOUTH CUP 2027（仮称）","神崎中学校体育館（千葉県香取郡神崎町）","チーム参加 66,000円（税込）／申込確定時に一括前金","U12（2014年生まれ）・U13（2013年生まれ）／各部門リーグ戦＋順位決定戦・4試合","チーム単位の申込。育成キャンプ（個人参加）と同日開催の別プログラム。参加条件の詳細は統合ページで案内。","/ja/events/chiba-development-camp-2027#kanzaki-cup","kanto","PLAY",["U12","U15"],"チーム参加のご案内","united"),
   {...event("fukuoka-global-youth-cup-2027","2027-04-24","2027-04-25","4月24日（土）・25日（日）","RBA FUKUOKA GLOBAL YOUTH CUP 2027（仮称）","福岡・宗像エリア（会場調整中）","意向登録無料／参加費未定","U13（2014年生まれ中心）・8チーム／選手約84〜112名を目標","無料の参加・協力意向登録のみ。参加確定・決済なし。正式条件は会場確定後に書面で案内。","/ja/events/fukuoka-global-youth-cup-2027","kyushu","PLAY",["U15"],"開催調整中・無料意向受付","united"),interestOnly:true},
 ];
 const base:CalendarProgramme[]=programmes.filter(p=>isProgrammeActive(p,now)&&p.id!=="fukuoka-u13-2027"&&!(p.id==="kagoshima-nov29"&&now.getTime()>=Date.parse("2026-11-29T15:30:00+09:00"))).map(p=>({...p,status:p.interestOnly?"開催調整中・無料意向受付":p.id==="okinawa-december-camp"?"申込受付中（仮予約）":p.ongoing?"体験・参加相談":"開催予定"}));
 return [...base,...extra.filter(p=>(p.endDate||p.startDate)>=today)].sort((a,b)=>Number(Boolean(a.ongoing))-Number(Boolean(b.ongoing))||a.startDate.localeCompare(b.startDate)||a.id.localeCompare(b.id));
}

// Month-level public outlook only; exact partner itineraries, unapproved facility
// bookings and participant information must remain in internal scheduling records.
export const internationalAttendOutlook = [
 {month:"2027-01",id:"australia-reception",title:"オーストラリアからの日本遠征受入",area:"関西",status:"日程・会場調整中",note:"合同練習・親善交流を計画。正式日程・参加条件は確定後に案内します。"},
 {month:"2027-02",id:"china-reception",title:"中国からの日本遠征受入",area:"日本国内（関東など）",status:"日程・会場調整中",note:"海外育成年代チームとの交流・合同練習を調整中。正式日程・受入条件は確定後に案内します。"},
] as const;
