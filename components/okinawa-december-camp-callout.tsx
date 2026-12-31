import type { Locale } from "./site-frame";
import styles from "./okinawa-december-camp-callout.module.css";

const copy = {
  en: { title: "Okinawa International Youth Camp 2026 — held in December.", date: "HELD · DEC 22–24, 2026 · ITOMAN, OKINAWA", body: "RBA's residential international youth camp took place in Okinawa on 22–24 December 2026, co-hosted with SPARTANS Taiwan. Players from Taiwan and Korea trained and played alongside Japanese players over three days.", link: "Read the camp report" },
  ja: { title: "沖縄国際ユースキャンプ2026は、12月に開催しました。", date: "開催済み · 2026年12月22〜24日 · 沖縄・糸満", body: "SPARTANS（台湾）と共同開催した合宿型の国際ユースキャンプを、2026年12月22〜24日に沖縄・糸満で開催しました。台湾と韓国の選手が日本の選手と3日間、練習と試合を行いました。", link: "開催報告を見る" },
  "zh-tw": { title: "沖繩國際青少年訓練營 2026 已於 12 月舉辦。", date: "已舉辦 · 2026年12月22–24日 · 沖繩・糸滿", body: "RBA 與 SPARTANS（台灣）共同主辦的住宿型國際青少年訓練營，已於 2026 年 12 月 22–24 日在沖繩糸滿舉辦。來自台灣與韓國的球員，與日本球員一起進行了三天的訓練與比賽。", link: "查看活動報告" },
  "zh-cn": { title: "冲绳国际青少年训练营 2026 已于 12 月举办。", date: "已举办 · 2026年12月22–24日 · 冲绳・糸满", body: "RBA 与 SPARTANS（台湾）共同主办的住宿型国际青少年训练营，已于 2026 年 12 月 22–24 日在冲绳糸满举办。来自台湾与韩国的球员，与日本球员一起进行了三天的训练与比赛。", link: "查看活动报告" },
  ko: { title: "오키나와 국제 유소년 캠프 2026은 12월에 개최되었습니다.", date: "개최 완료 · 2026년 12월 22–24일 · 오키나와 이토만", body: "SPARTANS(대만)와 공동 개최한 숙박형 국제 유소년 캠프를 2026년 12월 22–24일 오키나와 이토만에서 개최했습니다. 대만과 한국의 선수들이 일본 선수들과 3일간 훈련과 경기를 함께했습니다.", link: "개최 보고 보기" },
} satisfies Record<Locale, { title: string; date: string; body: string; link: string }>;

export function OkinawaDecemberCampCallout({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const href = locale === "ja" ? "/ja/events/okinawa-international-camp-2026" : locale === "ko" ? "/ko/events/okinawa-international-camp-2026" : "/international/okinawa-camp-2026";
  return <section className={styles.card} aria-labelledby={`okinawa-december-${locale}`}>
    <p className={styles.label}>RBA · INTERNATIONAL YOUTH BASKETBALL CAMP</p>
    <p className={styles.date}>{c.date}</p>
    <h2 id={`okinawa-december-${locale}`}>{c.title}</h2>
    <p>{c.body}</p>
    <div className={styles.actions}><a href={href}>{c.link} →</a></div>
  </section>;
}
