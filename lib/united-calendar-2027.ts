// Editorial, non-binding programme calendar. No payment authority or seat reservation.
export type UnitedProgramme = {
  id: string; title: string; category: '個人交流'|'育成合宿'|'チーム受入'|'海外研修';
  start?: string; end?: string; period: string; area: string; audience: string;
  state: '参加意向'|'条件調整'|'構想'|'中止'; fee: string; note: string;
  href?: string; action?: string;
};
export const unitedCalendar: UnitedProgramme[] = [
  {id:'kobe-guam',title:'神戸・グアム男子U14国際交流',category:'個人交流',start:'2027-01-06',end:'2027-01-08',period:'1/6〜8（競技候補）',area:'神戸・阪神・大阪',audience:'男子U14／日本側12名目安',state:'参加意向',fee:'参考：1日8,800円／2日15,400円／3日22,000円（税込）',note:'会場・対戦は調整中。1/9は競技なし。3日プランは正式条件確定後、前金50%も個別案内。',href:'https://form.jotform.com/263188088558069',action:'個人参加希望を登録'},
  {id:'australia-kansai',title:'豪州ユース・関西交流',category:'チーム受入',start:'2027-01-07',end:'2027-01-08',period:'1/7〜8（候補）',area:'関西',audience:'チーム代表者',state:'構想',fee:'未定',note:'相手旅程・対象・会場未確定。神戸グアム交流との重複開催を保証しない。'},
  {id:'taiwan-okinawa',title:'台湾 × 沖縄 冬季交流',category:'チーム受入',start:'2027-02-02',end:'2027-02-05',period:'2/2〜5（優先候補）',area:'沖縄',audience:'対象年代調整中',state:'構想',fee:'未定',note:'代替日と択一。受入・会場・引率条件が確定するまで募集しない。'},
  {id:'shizugawa',title:'志津川育成合宿',category:'育成合宿',start:'2027-02-06',end:'2027-02-07',period:'2/6〜7（開催条件調整中）',area:'宮城県・会場調整中',audience:'小4〜中3男女／30名予定',state:'参加意向',fee:'通常33,000円（税込）',note:'1泊2日・宿泊、4食、指導、施設・運営費。実技環境は調整中。交通費・日曜夕食別。大会とは別企画・任意参加。正式条件確認まで決済を案内しない。',href:'/ja/contact',action:'開催条件を確認する'},
  {id:'shenzhen',title:'深圳U12男子・関東国際交流',category:'チーム受入',start:'2027-02-11',end:'2027-02-16',period:'2/11〜16（交流候補）',area:'関東',audience:'日本側U12男子チーム代表者',state:'参加意向',fee:'未定／意向登録のみ',note:'2/10来日希望。試合日時・会場・費用・試合数は未確定。個人遠征とは別の受入企画。',href:'https://form.jotform.com/263217708013047',action:'チーム受入希望を登録'},
  {id:'shanghai',title:'上海U12 日本交流',category:'チーム受入',start:'2027-02-15',end:'2027-02-19',period:'2/15〜19（候補）',area:'日本・中国',audience:'U12／詳細調整中',state:'構想',fee:'未定',note:'正式旅程・会場・競技条件を確認中。'},
  {id:'rizehope',title:'RIZEHOPE JAPAN 2027 東北UNITED',category:'個人交流',start:'2027-02-27',end:'2027-02-28',period:'2/27〜28（開催予定）',area:'宮城県柴田町総合体育館',audience:'小学6年生12名／小5は資格相談',state:'参加意向',fee:'24,800円（税込）／前金12,400円・残金12,400円',note:'交通・宿泊別。資格・編成・規約確認と同意後に個別前金案内。登録のみで参加確定・課金なし。',href:'https://form.jotform.com/263243952545057',action:'小6の参加希望を登録'},
  {id:'fukuoka',title:'福岡U13 日比国際交流',category:'個人交流',start:'2027-04-24',end:'2027-04-25',period:'4/24〜25（候補）',area:'福岡市周辺',audience:'2014年生まれ中心／資格調整中',state:'参加意向',fee:'意向登録無料／参加費未定',note:'フィリピンPilipinas JSkills Eliteとの合同練習・親善試合を調整。会場・年代・男女構成・学校行事を確認。',href:'/ja/my-homecourt/fukuoka-u13-2027',action:'詳細・参加意向登録'},
  {id:'hainan',title:'海南島 HAWKS INVITATIONAL',category:'海外研修',start:'2027-05-13',end:'2027-05-16',period:'5/13〜16（候補）',area:'中国・海南島',audience:'対象・派遣枠未定',state:'条件調整',fee:'見積・条件確定待ち',note:'RBAの出場未確定。大会資格・引率・旅費・返金規定を確認するまで請求なし。'},
  {id:'italy-world',title:'ITALY WORLD GAMES',category:'海外研修',start:'2027-06-29',end:'2027-07-03',period:'6/29〜7/3（候補）',area:'イタリア',audience:'U15男子12名・成人2名の見積条件',state:'条件調整',fee:'見積・条件確定待ち',note:'3月のVolterra遠征とは別企画。4泊の条件・引率・旅費等を確認中。未予約・正式募集・決済なし。'},
  {id:'okinawa-summer',title:'沖縄夏季国際キャンプ',category:'育成合宿',start:'2027-07-29',end:'2027-08-01',period:'7/29〜8/1（優先候補）',area:'沖縄',audience:'対象年代・参加枠未定',state:'構想',fee:'未定',note:'台湾との育成交流構想。施設・スタッフ・安全条件確定後に募集。'},
  {id:'ohio',title:'米国オハイオ育成研修',category:'海外研修',start:'2027-08-02',end:'2027-08-08',period:'8/2〜8（候補）',area:'米国・オハイオ',audience:'対象・定員未定',state:'条件調整',fee:'見積中',note:'移動・引率・受入・費用の正式条件待ち。登録旅行会社等との適切な役割分担を確認。'},
  {id:'penang-japan',title:'ペナン選手の日本研修',category:'チーム受入',period:'2月上旬構想・日付未定',area:'マレーシア → 日本',audience:'個別相談',state:'条件調整',fee:'個別見積前',note:'個別の受入日程未確定。'},
  {id:'malaysia',title:'マレーシア育成・交流',category:'海外研修',period:'3月構想・日付未定',area:'マレーシア',audience:'対象・枠未定',state:'構想',fee:'未定',note:'英語研修を含む場合は教育機関・旅行事業者との契約、保護者同意を別途確認。'},
  {id:'international-network',title:'中国・豪州・マレーシアの年間連携',category:'チーム受入',period:'通年・時期未定',area:'国際連携',audience:'成人チーム代表者',state:'構想',fee:'個別条件',note:'双方向の交流候補。開催確約・一括募集ではない。'},
  {id:'europe-watch',title:'欧州大会候補',category:'海外研修',period:'6〜7月候補・日付未定',area:'オーストリア・スペイン・ポルトガル等',audience:'年代・大会未確定',state:'構想',fee:'未定',note:'Italy World Games等と択一で検討。具体日程・資格・競技形式は未確定。正式募集・決済なし。'},
  {id:'asia-watch',title:'アジア・グアムほかの交流候補',category:'海外研修',period:'時期調整・日付未定',area:'マレーシア・台湾・グアム・豪州等',audience:'年代・大会未確定',state:'構想',fee:'未定',note:'大会候補の開拓段階。個別の来日受入企画とは別。正式募集・決済なし。'},
  {id:'incheon',title:'韓国・仁川 IYIBS',category:'海外研修',period:'今回の遠征は中止',area:'韓国',audience:'対象外',state:'中止',fee:'受付停止',note:'RBAは不参加。申込・決済なし。将来の日韓交流とは別案件。'},
  {id:'volterra',title:'VOLTERRA INTERNATIONAL（3月遠征）',category:'海外研修',period:'3/25〜29の遠征募集は停止',area:'イタリア・Volterra',audience:'対象外',state:'中止',fee:'受付停止',note:'3/27〜28の国内活動を優先。今回の遠征募集・見積・決済は停止。6/29〜7/3のITALY WORLD GAMES候補とは別企画で、そちらも正式募集・決済は未開始。'},
];
export const unitedMonths = Array.from({length:12},(_,i)=>'2027-'+String(i+1).padStart(2,'0'));
export function eventsOnDay(day:string, events=unitedCalendar){if(!isCalendarDay(day))return [];return events.filter(e=>e.state!=='中止'&&hasValidCalendarRange(e)&&e.start<=day&&day<=e.end);}
export function eventsInMonth(month:string,events=unitedCalendar){if(typeof month!=='string'||!isCalendarDay(month+'-01'))return [];return events.filter(e=>e.state!=='中止'&&hasValidCalendarRange(e)&&e.start.slice(0,7)<=month&&e.end.slice(0,7)>=month);}
// Fail closed if editorial dates are missing, impossible, or reversed.
function isCalendarDay(day: unknown): day is string {
  if(typeof day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(day))return false;
  const t=Date.parse(day+'T00:00:00Z');
  return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===day;
}
function hasValidCalendarRange(event:UnitedProgramme): event is UnitedProgramme & {start:string;end:string} {return isCalendarDay(event.start)&&isCalendarDay(event.end)&&event.start<=event.end;}
// Keep incomplete and malformed editorial dates visible outside the dated grid, without opening intake.
export function eventsNeedingDateReview(events=unitedCalendar){return events.filter(e=>e.state!=='中止'&&!hasValidCalendarRange(e));}
export function actionFor(event:UnitedProgramme,today:string){return event.state==='参加意向'&&event.href&&isCalendarDay(today)&&event.start&&hasValidCalendarRange(event)&&today<(event.id==='kobe-guam'?'2027-01-05':event.start)?{href:event.href,label:event.action||'公式案内へ'}:null;}

export function registrationLabel(event:UnitedProgramme,today:string){if(event.state!=='参加意向')return event.state;if(!isCalendarDay(today)||!hasValidCalendarRange(event))return '日程要確認・受付なし';if(event.start&&today>=event.start)return '日程経過・案内確認';if(event.href&&event.start&&!actionFor(event,today))return '受付終了・案内確認';return '参加意向・条件未確定';}
