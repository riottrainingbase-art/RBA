import { localePath, type Locale } from "./site-frame";

export const taipeiClinicSessions = [
  { date: "2026-12-11", start: "18:30", end: "20:00", weekday: { ja: "金", en: "Fri", "zh-tw": "五", "zh-cn": "五", ko: "금" } },
  { date: "2026-12-12", start: "16:00", end: "18:00", weekday: { ja: "土", en: "Sat", "zh-tw": "六", "zh-cn": "六", ko: "토" } },
  { date: "2026-12-13", start: "14:00", end: "16:00", weekday: { ja: "日", en: "Sun", "zh-tw": "日", "zh-cn": "日", ko: "일" } },
] as const;

export const taipeiClinicCopy = {
  ja: {
    title: "台北バスケットボールクリニック",
    dates: "2026年12月11日〜13日",
    zone: "台湾時間（UTC+8）",
    place: "台湾・台北",
    pending: "12月11日（金）天母は満員。12日（土）内湖（定員20名）、13日（日）林口（定員15名）は募集中です。対象7〜15歳、1回 NT$1,150。12月1日の主催者発表に基づきます。最新の空き状況はSPARTANSへ。",
    team: "12/11（金）天母18:30〜20:00、12/12（土）内湖16:00〜18:00、12/13（日）林口14:00〜16:00。すべて台湾現地時間です。",
    teamCta: "SPARTANSへ参加相談する",
    details: "台北クリニックの日程を見る",
  },
  "zh-tw": {
    title: "台北籃球訓練營",
    dates: "2026 年 12 月 11–13 日",
    zone: "台灣時間（UTC+8）",
    place: "台灣・台北",
    pending: "12/11 天母已額滿。12/12 內湖（名額20人）、12/13 林口（名額15人）報名中。7–15 歲，每場 NT$1,150／人。依12月1日主辦方公告，最新名額請向 SPARTANS 確認。",
    team: "12/11（五）天母18:30–20:00、12/12（六）內湖16:00–18:00、12/13（日）林口14:00–16:00，全部為台灣時間。",
    teamCta: "向 SPARTANS 洽詢報名",
    details: "查看台北訓練營時程",
  },
  "zh-cn": {
    title: "台北篮球训练营",
    dates: "2026 年 12 月 11–13 日",
    zone: "台湾时间（UTC+8）",
    place: "台湾·台北",
    pending: "12/11 天母已满员。12/12 内湖（名额20人）、12/13 林口（名额15人）报名中。7–15 岁，每场 NT$1,150／人。依12月1日主办方公告，最新名额请向 SPARTANS 确认。",
    team: "12/11（五）天母18:30–20:00、12/12（六）内湖16:00–18:00、12/13（日）林口14:00–16:00，全部为台湾时间。",
    teamCta: "向 SPARTANS 咨询报名",
    details: "查看台北训练营日程",
  },
  en: {
    title: "Taipei Basketball Clinic",
    dates: "11–13 December 2026",
    zone: "Taiwan time (UTC+8)",
    place: "Taipei, Taiwan",
    pending: "Dec 11 Tianmu is SOLD OUT. Dec 12 Neihu (capacity 20) and Dec 13 Linkou (capacity 15) are open. Ages 7–15, NT$1,150 per session. Host announcement as of Dec 1; confirm current availability with SPARTANS.",
    team: "Fri Dec 11 Tianmu 18:30–20:00; Sat Dec 12 Neihu 16:00–18:00; Sun Dec 13 Linkou 14:00–16:00. All times in Taipei.",
    teamCta: "Enquire with SPARTANS",
    details: "View the Taipei clinic schedule",
  },
  ko: {
    title: "타이베이 농구 클리닉",
    dates: "2026년 12월 11~13일",
    zone: "대만 현지 시간(UTC+8)",
    place: "대만 타이베이",
    pending: "12/11 톈무는 매진되었습니다. 12/12 네이후(정원 20명), 12/13 린커우(정원 15명)는 모집 중입니다. 7~15세, 회당 NT$1,150. 12월 1일 주최 측 발표 기준이며 최신 잔여 정원은 SPARTANS에 확인해 주세요.",
    team: "12/11(금) 톈무 18:30–20:00, 12/12(토) 네이후 16:00–18:00, 12/13(일) 린커우 14:00–16:00. 모든 시간은 타이베이 현지 시간입니다.",
    teamCta: "SPARTANS에 문의하기",
    details: "타이베이 클리닉 일정 보기",
  },
} satisfies Record<Locale, Record<string, string>>;

export const taipeiClinicPath = (locale: Locale) => locale === "ko" ? `${localePath(locale, "taiwan")}#taipei-clinic-december-2026` : `${locale === "en" ? "" : `/${locale}`}/events/taipei-development-clinic-2026`;

export function isTaipeiClinicUpcoming(now = new Date()) {
  const last = taipeiClinicSessions[taipeiClinicSessions.length - 1];
  return now.getTime() < Date.parse(`${last.date}T${last.end}:00+08:00`);
}
