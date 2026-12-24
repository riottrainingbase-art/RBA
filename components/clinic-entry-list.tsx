import { NAGO_REGISTRATION_END } from "@/lib/nago-clinic-2026";
import { japaneseCalendar } from "./japanese-calendar-data";
import { programmeKind } from "./programme-categories";
import styles from "./clinic-entry-list.module.css";

const routes: Record<string,{detail:string;entry?:string;label:string;method:string;cutoff?:string}> = {
  "iwate-miyako-20270123":{detail:"/ja/events/miyako-clinic-2027",entry:"/ja/events/miyako-clinic-2027#entry",label:"学年別の申込・決済へ",method:"単発1枠または全通しを選択",cutoff:"2027-01-23T15:00:00+09:00"},
  "okinawa-unify-dec21":{detail:"/ja/events/okinawa-unify-clinic-2026-12-21",entry:"/ja/events/okinawa-unify-clinic-2026-12-21#entry",label:"申込・決済へ",method:"情報入力と事前決済を一画面で",cutoff:NAGO_REGISTRATION_END},
  "saga-winter-2026":{detail:"/ja/saga",entry:"/ja/saga#entry",label:"プラン選択・申込へ",method:"公式受付で最新の申込・決済方法を確認",cutoff:"2026-12-28T16:00:00+09:00"},
  "saga-winter-day2-2026":{detail:"/ja/saga",entry:"/ja/saga#entry",label:"プラン選択・申込へ",method:"公式受付で最新の申込・決済方法を確認",cutoff:"2026-12-29T12:00:00+09:00"},
  "aichi-2027":{detail:"/ja/events/aichi-clinic-2027",entry:"/ja/events/aichi-clinic-2027#entry",label:"料金・申込状況へ",method:"参加区分を選び事前決済（受付中の場合）",cutoff:"2027-02-23T00:00:00+09:00"},
  "shinshun-sc-2027":{detail:"/ja/events/shinshun-sc-clinic-2027",entry:"/ja/events/shinshun-sc-clinic-2027#entry",label:"部の申込・決済へ",method:"U12／U15の部を選択しStripeで申込・決済",cutoff:"2027-01-03T14:00:00+09:00"},
  "shinjo-2027":{detail:"/ja/events/shinjo-clinic-2027",entry:"/ja/events/shinjo-clinic-2027#entry",label:"参加方法・決済へ",method:"参加希望登録後、専用決済ページをメールでご案内",cutoff:"2027-02-14T00:00:00+09:00"},
  "taipei-dec2026":{detail:"/ja/events/taipei-development-clinic-2026",label:"現地主催者の案内へ",method:"申込・決済はSPARTANSが担当"},
  "kanzaki-international-youth-cup-2027":{detail:"/ja/events/kanzaki-international-youth-cup-2027",entry:"/ja/events/kanzaki-international-youth-cup-2027#entry",label:"無料の関心登録へ",method:"無料の関心登録（参加費未定・決済なし）",cutoff:"2027-03-27T00:00:00+09:00"},
  "fukuoka-global-youth-cup-2027":{detail:"/ja/events/fukuoka-global-youth-cup-2027",entry:"/ja/events/fukuoka-global-youth-cup-2027#entry",label:"無料の意向登録へ",method:"無料の参加・協力意向登録（参加費未定・決済なし）",cutoff:"2027-04-24T00:00:00+09:00"},
  "sendai-2days-2027":{detail:"/ja/events/sendai-2days-clinic-2027",entry:"/ja/events/sendai-2days-clinic-2027#entry",label:"無料の参加希望登録へ",method:"無料の参加希望登録（会場調整中・決済なし）",cutoff:"2027-01-30T00:00:00+09:00"},
};
function link(path:string,source:"bio"|"instagram",id:string){
  if(source==="bio"||!path.startsWith("/")||path.startsWith("//"))return path;
  const url=new URL(path,"https://riotbasketballacademy.com");
  url.searchParams.set("utm_source","instagram");url.searchParams.set("utm_medium","bio");
  url.searchParams.set("utm_campaign","rba_clinic_directory");url.searchParams.set("utm_content",id);
  return url.pathname+url.search+url.hash;
}
export function ClinicEntryList({source}:{source:"bio"|"instagram"}){
  const now=new Date();
  const items=japaneseCalendar(now).filter(p=>programmeKind(p)==="clinic"&&!p.ongoing&&!p.registrationClosed);
  return <section id="clinic-entries" className={styles.section} aria-labelledby="clinic-entries-title" data-clinic-entry-list>
    <header><p className={styles.kicker}>RBA CLINIC / NEXT COURT</p><h2 id="clinic-entries-title">次のクリニックに参加する。</h2><p>開催日・対象・料金を比較。参加方法を確認して、そのまま公式受付へ進めます。</p></header>
    <div className={styles.cards}>{items.map(p=>{
      const route=routes[p.id];const candidate=p.japaneseInfoPath||p.applicationUrl;
      const detail=route?.detail||(candidate.startsWith("/")&&!candidate.startsWith("//")?candidate:"/ja/opportunities?program=clinic#opportunity-list");
      const closed=!!route?.cutoff&&now.getTime()>=Date.parse(route.cutoff);
      // The event page alone determines manual/direct/maintenance from its guarded server state.
      const maintenance=false;
      const entry=!closed&&!maintenance&&!p.infoOnly&&!p.interestOnly?route?.entry:undefined;
      const method=closed?"新規受付終了":maintenance?"受付方法切替中":route?.method||p.payment[1];
      return <article className={styles.card} key={p.id} data-clinic-id={p.id}>
        <div className={styles.top}><span>CLINIC</span><span>{closed?"受付終了":maintenance?"受付切替中":p.infoOnly?"募集情報のみ":p.status==="申込・決済受付中"?"受付方法を確認":p.status||"開催情報"}</span></div>
        <p className={styles.date}>{p.date[1]}</p><h3>{p.title[1]}</h3><p className={styles.meta}>{p.place[1]}<br/>{p.audience[1]}</p>
        <p className={styles.fee}>{p.price[1]}</p><p className={styles.method}>{method}</p>
        <div className={styles.actions}>{entry?<><a className={styles.primary} href={link(entry,source,p.id+"-entry")} data-growth-id={source+"-clinic-"+p.id+"-entry"}>{route.label}<span aria-hidden="true">→</span></a><a className={styles.secondary} href={link(detail,source,p.id+"-detail")} data-growth-id={source+"-clinic-"+p.id+"-detail"}>開催詳細・参加条件</a></>:<a className={styles.primary} href={link(detail,source,p.id+"-detail")} data-growth-id={source+"-clinic-"+p.id+"-detail"}>{closed?"開催詳細":maintenance?"受付状況を確認":route?.label||"開催詳細・受付状況"}<span aria-hidden="true">→</span></a>}</div>
      </article>;
    })}</div>
    {!items.length&&<p>現在、掲載中のクリニックはありません。新しい開催情報は公式一覧をご確認ください。</p>}
    <a className={styles.all} href={link("/ja/opportunities?program=clinic#opportunity-list",source,"all-clinics")} data-growth-id={source+"-clinic-all"}>すべてのクリニックを探す →</a>
    <p className={styles.note}>会員登録を参加条件とするかは各企画の案内をご確認ください。支払済みの場合は再決済不要。参加確定は各企画の正式案内に従います。</p>
  </section>;
}
