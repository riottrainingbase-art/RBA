// Editorial planning snapshot 2026-12-15; not payment, inventory, or roster authority.
export type UnitedEvent = {
  id:string; date:string; start:string; end:string; title:string; place:string;
  kind:"国内交流"|"海外遠征"|"育成準備"|"中止"|"候補"; category:string;
  stage:"無料意向"|"公式受付確認"|"見積調整"|"構想"|"中止";
  plan:readonly string[]; fee:string; href?:string; cta?:string;
  estimate?:{total:number; advance:number; balance:number; label:string};
};
export const unitedEvents:readonly UnitedEvent[]=[
 {id:"kansai-guam",date:"1/6–8（競技候補）",start:"2027-01-05",end:"2027-01-08",title:"KANSAI × GUAM U14",place:"神戸・阪神／関西",kind:"国内交流",category:"男子U14・年齢基準は調整中",stage:"無料意向",plan:["1/5 14:00–17:00 日本側準備練習（候補）","1/6 午前は任意の軽い合同練習、午後は国内交流試合、夕方以降はグアム交流・国内追加試合（すべて調整中）","1/7 午後・夜にグアム2試合を目標、RBA UNITED交流枠も調整（学校予定・移動・休息優先、未確定）","1/8 追加交流・1試合希望（調整中）","1/9 競技なし"],fee:"一般交流：1日8,800円／2日15,400円／3日22,000円（税込参考）。3日プランと8日の実施・料金は正式条件確定後に案内し、現段階で請求しません。選抜プログラムの参加費は正式条件の確定後に書面で個別にご案内し、一般交流とは重複請求しません。交通・宿泊・食事別。",href:"/ja/events/kobe-boys-u14-exchange-2027",cta:"既存の無料参加希望・詳細"},
 {id:"incheon",date:"1/29–31",start:"2027-01-29",end:"2027-01-31",title:"韓国・仁川 IYIBS",place:"韓国・仁川",kind:"中止",category:"旧計画",stage:"中止",plan:["RBAの今回の遠征は中止。旧フォームは停止済み。"],fee:"募集・新規決済なし。"},
 {id:"shizugawa",date:"2/6–7",start:"2027-02-06",end:"2027-02-07",title:"志津川 育成合宿",place:"宮城・南三陸（詳細個別案内）",kind:"育成準備",category:"小4〜中3 男女／計画30名",stage:"公式受付確認",plan:["2/6 09:30集合・10:00練習・午後ゲーム（案）","2/7 午前合同練習・午後ゲームと振り返り（案）"],fee:"通常33,000円（税込）・既存全額事前決済。早割終了。既存合意維持。宿泊・4食・指導・施設利用の計画、交通等別。",href:"/ja/events/shizugawa-united-2027",cta:"公式の受付・決済状況を見る"},
 {id:"shenzhen",date:"2/11–16",start:"2027-02-11",end:"2027-02-16",title:"KANTO × 深圳交流",place:"関東（会場・対象調整中）",kind:"国内交流",category:"U12候補・正式年齢条件未確定",stage:"見積調整",plan:["2/12 合同練習・交流ゲーム候補","2/13–14 学校・国内予定との衝突確認後に追加交流を判断"],fee:"日本側個人の参加料・前金は個別見積後。来日チームの受入契約は別。",href:"https://form.jotform.com/263237260217048",cta:"保護者向け・個人の無料参加意向登録"},
 {id:"rizehope",date:"2/27–28",start:"2027-02-27",end:"2027-02-28",title:"RIZEHOPE JAPAN 2027",place:"宮城・柴田町総合体育館",kind:"国内交流",category:"東北の小学6年生／個人定員12名",stage:"無料意向",plan:["2/27 09:00集合・10:00開会・交流ゲーム（案）","2/28 09:00交流ゲーム・午後振り返り、閉会（案）"],fee:"税込通常料金。既存早期合意は保護。宿泊・移動別。国内チームの33,000円前金と混同しない。",estimate:{total:24800,advance:12400,balance:12400,label:"既存通常料金・資格・編成・規約確認と同意後の個別前金"},href:"/ja/international/rizehope-japan-2027#individual",cta:"個人の無料希望登録・料金"},
 {id:"volterra",date:"3/25–29（今回の遠征募集停止）",start:"2027-03-25",end:"2027-03-29",title:"VOLTERRA INTERNATIONAL",place:"イタリア・Volterra",kind:"中止",category:"今回の遠征募集は停止",stage:"中止",plan:["3/27–28の国内活動を優先。別の引率体制等が確認されるまでは遠征の新規募集・見積・決済を行いません。","日本での受入・指導者交流は別案件として検討します。"],fee:"今回の遠征の新規受付・見積・決済なし。"},
 {id:"kanzaki",date:"3/27–28",start:"2027-03-27",end:"2027-03-28",title:"KANZAKI INTERNATIONAL YOUTH CUP 2027",place:"千葉・神崎町（こうざき）",kind:"国内交流",category:"U12（2014年生まれ）／U13（2013年生まれ）・チーム参加",stage:"無料意向",plan:["3/27・28 各部門リーグ戦＋順位決定戦（各チーム4試合）","会場は神崎町内の体育館（両日とも18:00まで）","育成キャンプ（個人参加）と同日開催・別プログラム"],fee:"チーム参加費66,000円／チーム（税込）。申込確定時に一括前金。U17ショーケースは調整中（開催未確定）。部門・参加条件の詳細は大会ページでご確認ください。",href:"/ja/events/chiba-development-camp-2027#kanzaki-cup",cta:"部門・参加費・参加条件を確認する"},
 {id:"fukuoka",date:"4/24–25",start:"2027-04-24",end:"2027-04-25",title:"FUKUOKA × PHILIPPINES",place:"福岡市周辺・会場調整中",kind:"国内交流",category:"2014年生まれ中心 U13",stage:"無料意向",plan:["4/24 午前合同練習・午後親善ゲーム（候補）","4/25 午前・午後交流ゲームと振り返り（候補）"],fee:"参加料・前金未設定。書面条件確定後、個別案内。",href:"/ja/my-homecourt/fukuoka-u13-2027",cta:"選手・保護者の無料意向登録"},
 {id:"haikou",date:"5/13–16",start:"2027-05-13",end:"2027-05-16",title:"HAIKOU HKIS / HAWKS INVITATIONAL",place:"中国・海南省 海口",kind:"海外遠征",category:"U12中心・男女カテゴリー要確認／12名想定",stage:"見積調整",plan:["5/13 現地集合・準備（案）","5/14–15 予選・交流ゲーム（案）","5/16 大会最終日・解散候補"],fee:"主催者費用・為替・引率・保険を照合。1/22予定の大会登録条件・代表日程の重複解消後に見積確定。受付・決済未開放。"},
 {id:"chemnitz",date:"6/25–27",start:"2027-06-25",end:"2027-06-27",title:"Noah-Berge-Cup（ケムニッツ）",place:"ドイツ・ケムニッツ",kind:"海外遠征",category:"U12／U13・男子",stage:"構想",plan:["6/25–27 第5回Noah-Berge-Cup（ドイツ・ケムニッツ）","RBA UNITEDとしての出場に向けて準備中（登録手続きは完了していません）"],fee:"出場に向けて準備中の大会です。参加条件・費用は正式に決まり次第ご案内します。現段階では募集・決済を行いません。",href:"/ja/stories/chemnitz",cta:"ケムニッツの物語と大会概要"},
 {id:"italy-world",date:"6/29–7/3",start:"2027-06-29",end:"2027-07-03",title:"ITALY WORLD GAMES",place:"イタリア",kind:"海外遠征",category:"U15男子12名・成人2名の見積条件",stage:"見積調整",plan:["6/29 現地集合・準備（案）","6/30–7/2 大会・交流（組合せ未発表）","7/3 最終活動・解散候補"],fee:"4泊の2案を照合中。1/10主催者見積期限。費用二重計上を除去し、国内の有料サービスと直接旅費を分ける。未予約・決済なし。"},
 {id:"okinawa-summer",date:"7/29–8/1",start:"2027-07-29",end:"2027-08-01",title:"OKINAWA 夏季国際キャンプ",place:"沖縄",kind:"育成準備",category:"対象・人数調整中",stage:"構想",plan:["7/29 受付・導入／7/30–31 合同練習・交流ゲーム／8/1 振り返り（候補）"],fee:"施設・対象・費用未決定。受付・決済なし。"},
 {id:"ohio",date:"8/2–8",start:"2027-08-02",end:"2027-08-08",title:"OHIO ISA SUMMER PROGRAM",place:"米国・オハイオ",kind:"海外遠征",category:"育成研修・対象要確認",stage:"見積調整",plan:["8/2 集合・導入／8/3–7 練習・交流（案）／8/8 解散候補"],fee:"指導、施設、引率、保険、移動費を検証。沖縄との移動・担当重複を確認。未予約・決済なし。"},
 {id:"europe-watch",date:"6–7月候補",start:"2027-06-01",end:"2027-07-31",title:"欧州大会候補",place:"オーストリア・スペイン・ポルトガル等",kind:"候補",category:"United World Games／Euro Youth Basketball Cup／Portugal Basketball Festival",stage:"構想",plan:["主催者へ問い合わせ中。日程・カテゴリー・競技形式の返信待ち。Italy World Games等と択一で検討。"],fee:"正式見積・募集・決済なし。"},
 {id:"asia-watch",date:"時期調整",start:"2027-12-01",end:"2027-12-31",title:"アジア・グアムほかの交流候補",place:"マレーシア・台湾・グアム・豪州等",kind:"候補",category:"年代・大会未確定",stage:"構想",plan:["マレーシア・台湾・グアム等の大会候補を開拓。具体日程は正式案内待ち。"],fee:"登録・支払いなし。"},
] as const;
function validEntryDay(day: unknown): day is string {
  if(typeof day!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
  const utc=Date.parse(day+"T00:00:00Z");
  return Number.isFinite(utc)&&new Date(utc).toISOString().slice(0,10)===day;
}
export function eventEntry(event:UnitedEvent,now=new Date()){
  if(!validEntryDay(event.start)||!validEntryDay(event.end)||event.start>event.end||!Number.isFinite(now.getTime()))return null;
  if(event.stage==="中止"||event.kind==="中止")return null;
  if(event.kind!=="候補"&&now.getTime()>=Date.parse(event.start+"T00:00:00+09:00"))return null;
  return event.href??null;
}
export type Quote = {total:number; advance:number; balance:number; currency:"JPY"; approved:boolean; version:string; eventId:string; applicationId:string; termsVersion:string; guardianConsent:boolean; selectionApproved:boolean; eventApproved:boolean; duplicateClear:boolean; routeVerified:boolean; paymentApproval:boolean};
export function quotePayable(q:Quote){
  return !!q.eventId&&!!q.applicationId&&!!q.version&&!!q.termsVersion&&q.currency==="JPY"&&[q.total,q.advance,q.balance].every(n=>Number.isSafeInteger(n)&&n>=0)&&q.total>0&&q.advance>0&&q.total===q.advance+q.balance&&q.approved&&q.guardianConsent&&q.selectionApproved&&q.eventApproved&&q.duplicateClear&&q.routeVerified&&q.paymentApproval;
}
export function rosterConfirmed(q:Quote,receipt:{netReconciled:number;currency:string;verified:boolean;matchedApplication:boolean;finalApproval:boolean;refundedOrDisputed:boolean}){
  return quotePayable(q)&&receipt.currency===q.currency&&receipt.verified&&receipt.matchedApplication&&receipt.finalApproval&&!receipt.refundedOrDisputed&&receipt.netReconciled===q.total;
}
export type PlayerPublic = {displayName:string;region:string;category:string;learningGoal:string;consent:boolean;guardianConsent:boolean;approved:boolean;rosterConfirmed:boolean;withdrawn:boolean};
export function publicProfile(p:PlayerPublic){
  if(!p.consent||!p.guardianConsent||!p.approved||!p.rosterConfirmed||p.withdrawn)return null;
  return {displayName:p.displayName,region:p.region,category:p.category,learningGoal:p.learningGoal};
}
