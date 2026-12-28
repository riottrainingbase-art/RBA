import { OKINAWA_CAMP_LOGISTICS_COPY } from "@/lib/okinawa-camp-logistics";
import { OkinawaEarlyBird } from "@/components/okinawa-early-bird";
import { CAMP_JAPAN_CONTACT } from "@/lib/okinawa-camp-pricing";
import { OKINAWA_INTERNATIONAL_FEE_DISPLAY as intlFees } from "@/lib/okinawa-camp-pricing";
import { OkinawaCampPartnerNotice } from "./okinawa-camp-partner";
import type { Locale } from "./site-frame";
import styles from "./okinawa-december-camp-callout.module.css";

const copy = {
  en: { title: "Your next basketball adventure. Okinawa, Japan.", date: "DEC 22–24, 2026 · AGES 7–18", body: "Train, play and connect through an international youth basketball camp. Gym use at Itoman Youth Center has been formally permitted for this camp, as per the submitted plan (permit issued at check-in); overnight-use arrangements are being finalized.", price: `International early rate: USD ${intlFees.housing.early} with housing and meals / USD ${intlFees.day.early} without housing (standard rates: USD ${intlFees.housing.regular} / ${intlFees.day.regular}). Flights excluded. Confirm current availability before payment.`, discount: `Two-player early rate: USD ${intlFees.housing.earlyGroup} / USD ${intlFees.day.earlyGroup} per player. RBA online applications close by 22 December, 09:00 JST.`, note: "Gym use is formally permitted. Overnight-use paperwork, capacity, staffing and transfers are being finalized. Avoid nonrefundable flights until travel arrangements are confirmed.", link: "View the camp information", ask: "Ask about participation" },
  ja: { title: "この冬、沖縄で世界の仲間とバスケットボールを。", date: "2026年12月22〜24日 · 7〜18歳", body: "練習とゲームを通じて、国や言葉を越えてつながる国際ユースキャンプ。糸満青少年の家の体育館利用は、提出した計画のとおり施設から正式に許可されています（許可書はチェックイン時に交付）。", price: `海外参加者向け早割：宿泊・食事付き${intlFees.housing.early}米ドル／宿泊なし${intlFees.day.early}米ドル（通常料金：${intlFees.housing.regular}／${intlFees.day.regular}米ドル）。航空券別途。受付状況を確認後にお支払いください。`, discount: `2名同時申込時の早割は1名あたり${intlFees.housing.earlyGroup}米ドル／${intlFees.day.earlyGroup}米ドル。RBAサイトのオンライン受付は12月22日9:00（日本時間）まで。`, note: "宿泊利用の手続き、安全な受入人数・集合解散時刻・スタッフ・送迎の詳細は調整中です。確定案内前に返金不可の航空券を購入しないでください。", link: "キャンプの詳細を見る", ask: "参加について問い合わせる" },
  "zh-tw": { title: "這個冬天，在沖繩與世界的球友一起成長。", date: "2026年12月22–24日 · 7–18歲", body: "透過訓練、比賽與國際交流，拓展籃球視野。糸滿青少年之家體育館使用已依提交計畫獲正式許可（許可文件於報到時交付），住宿手續及營運細節協調中。", price: `海外早鳥價：含住宿及餐食${intlFees.housing.early}美元／不含住宿${intlFees.day.early}美元（原價${intlFees.housing.regular}／${intlFees.day.regular}美元）。機票另計，付款前請確認報名狀態。`, discount: `兩人同時報名早鳥價：每人${intlFees.housing.earlyGroup}美元／${intlFees.day.earlyGroup}美元。RBA線上報名截止：12月22日09:00（日本時間）。`, note: "體育館使用已獲正式許可。住宿手續、安全接待人數、工作人員與接駁仍在協調。正式條件確定前，請勿預訂不可退款的機票。", link: "查看營隊資訊", ask: "洽詢參加事宜" },
  "zh-cn": { title: "这个冬天，在冲绳与世界的球员一起成长。", date: "2026年12月22–24日 · 7–18岁", body: "通过训练、比赛与国际交流，拓展篮球视野。糸满青少年的家体育馆使用已按提交计划获正式许可（许可文件于报到时交付），住宿手续及运营细节协调中。", price: `海外早鸟价：含住宿及餐食${intlFees.housing.early}美元／不含住宿${intlFees.day.early}美元（原价${intlFees.housing.regular}／${intlFees.day.regular}美元）。机票另计，付款前请确认报名状态。`, discount: `两人同时报名早鸟价：每人${intlFees.housing.earlyGroup}美元／${intlFees.day.earlyGroup}美元。RBA线上报名截止：12月22日09:00（日本时间）。`, note: "体育馆使用已获正式许可。住宿手续、安全接待人数、工作人员与接驳仍在协调。正式条件确定前，请勿预订不可退款的机票。", link: "查看训练营信息", ask: "咨询参加事宜" },
  ko: { title: "이번 겨울, 오키나와에서 새로운 농구 친구를 만나세요.", date: "2026년 12월 22–24일 · 만 7–18세", body: "훈련과 경기를 통해 함께 배우는 국제 유소년 농구 캠프. 이토만 청소년의 집 체육관 사용은 제출한 계획대로 정식 허가를 받았습니다(허가서는 체크인 시 교부). 숙박 관련 서류와 운영 세부사항은 조율 중입니다.", price: `해외 조기 신청 요금: 숙박·식사 포함 USD ${intlFees.housing.early} / 숙박 제외 USD ${intlFees.day.early} (정상 요금 USD ${intlFees.housing.regular} / ${intlFees.day.regular}). 항공료 별도. 결제 전 접수 상태를 확인하세요.`, discount: `2명 조기 신청 시 1인 USD ${intlFees.housing.earlyGroup} / USD ${intlFees.day.earlyGroup}. RBA 온라인 접수: 12월 22일 09:00 JST까지.`, note: "체육관 사용은 정식 허가 완료. 숙박 이용 서류, 안전 수용 인원, 스태프와 교통편은 조율 중입니다. 확정 안내 전 환불 불가 항공권은 예약하지 마세요.", link: "캠프 안내 보기", ask: "참가 문의" },
} satisfies Record<Locale, { title: string; date: string; body: string; price: string; discount: string; note: string; link: string; ask: string }>;

export function OkinawaDecemberCampCallout({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const href = locale === "ja" ? "/ja/events/okinawa-international-camp-2026" : locale === "ko" ? "/ko/events/okinawa-international-camp-2026" : locale === "zh-tw" ? "https://okinawa.camp/?lang=zh-TW" : locale === "zh-cn" ? "https://okinawa.camp/?lang=zh-CN" : "https://okinawa.camp/";
  return <section className={styles.card} aria-labelledby={`okinawa-december-${locale}`}>
    <p className={styles.label}>RBA · INTERNATIONAL YOUTH BASKETBALL CAMP</p>
    <p className={styles.date}>{c.date}</p>
    <h2 id={`okinawa-december-${locale}`}>{c.title}</h2>
    <p>{c.body}</p>
    {locale === "ja" && <OkinawaEarlyBird compact/>}
    <OkinawaCampPartnerNotice locale={locale}/>
    {locale === "ja" && <p><strong>沖縄県民割引のご案内</strong><br/>通い3日間27,500円／宿泊2泊3日39,600円（税込・1名）。<a href="/ja/events/okinawa-international-camp-2026#okinawa-resident-discount">県民割引の内容・参加案内 →</a></p>}
    <p className={styles.price}>{c.price}</p>
    <p>{c.discount}</p>
    <p><strong>{OKINAWA_CAMP_LOGISTICS_COPY[locale].status}</strong></p><p className={styles.note}>{c.note} {OKINAWA_CAMP_LOGISTICS_COPY[locale].departure}</p>
    <div className={styles.actions}><a href={href} target="_blank" rel="noopener noreferrer">{c.link} ↗</a><a href={locale === "ja" ? CAMP_JAPAN_CONTACT : locale === "ko" ? "mailto:riot.training.base@gmail.com?subject=Korean%20family%20Okinawa%20Camp%202026" : "mailto:hi@spartans.com.tw?cc=riot.training.base%40gmail.com&subject=Okinawa%20Camp%202026"}>{c.ask} →</a>{locale === "ja" && <a href="/ja/events/okinawa-international-camp-2026/apply">料金選択・申込・決済へ →</a>}</div>
  </section>;
}
