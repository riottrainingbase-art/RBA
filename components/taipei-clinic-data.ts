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
    pending: "本クリニックは2026年12月11日〜13日に台北で開催し、終了しました。12/11（金）天母18:30〜20:00、12/12（土）内湖16:00〜18:00、12/13（日）林口14:00〜16:00（いずれも台湾現地時間）。対象7〜15歳、1回 NT$1,150（開催時の参加費）。",
    team: "12/11（金）天母18:30〜20:00、12/12（土）内湖16:00〜18:00、12/13（日）林口14:00〜16:00。すべて台湾現地時間です。",
    teamCta: "SPARTANSへ参加相談する",
    details: "台北クリニックの日程を見る",
  },
  "zh-tw": {
    title: "台北籃球訓練營",
    dates: "2026 年 12 月 11–13 日",
    zone: "台灣時間（UTC+8）",
    place: "台灣・台北",
    pending: "本訓練營已於2026年12月11至13日在台北舉辦並結束。12/11（五）天母18:30–20:00、12/12（六）內湖16:00–18:00、12/13（日）林口14:00–16:00（均為台灣時間）。7–15 歲，每場 NT$1,150／人（舉辦當時的參加費）。",
    team: "12/11（五）天母18:30–20:00、12/12（六）內湖16:00–18:00、12/13（日）林口14:00–16:00，全部為台灣時間。",
    teamCta: "向 SPARTANS 洽詢報名",
    details: "查看台北訓練營時程",
  },
  "zh-cn": {
    title: "台北篮球训练营",
    dates: "2026 年 12 月 11–13 日",
    zone: "台湾时间（UTC+8）",
    place: "台湾·台北",
    pending: "本训练营已于2026年12月11至13日在台北举办并结束。12/11（五）天母18:30–20:00、12/12（六）内湖16:00–18:00、12/13（日）林口14:00–16:00（均为台湾时间）。7–15 岁，每场 NT$1,150／人（举办当时的参加费）。",
    team: "12/11（五）天母18:30–20:00、12/12（六）内湖16:00–18:00、12/13（日）林口14:00–16:00，全部为台湾时间。",
    teamCta: "向 SPARTANS 咨询报名",
    details: "查看台北训练营日程",
  },
  en: {
    title: "Taipei Basketball Clinic",
    dates: "11–13 December 2026",
    zone: "Taiwan time (UTC+8)",
    place: "Taipei, Taiwan",
    pending: "This clinic was held in Taipei on 11–13 December 2026 and has concluded. Sessions: Dec 11 Tianmu 18:30–20:00; Dec 12 Neihu 16:00–18:00; Dec 13 Linkou 14:00–16:00 (Taiwan time). Ages 7–15, NT$1,150 per session (fee at the time of the event).",
    team: "Fri Dec 11 Tianmu 18:30–20:00; Sat Dec 12 Neihu 16:00–18:00; Sun Dec 13 Linkou 14:00–16:00. All times in Taipei.",
    teamCta: "Enquire with SPARTANS",
    details: "View the Taipei clinic schedule",
  },
  ko: {
    title: "타이베이 농구 클리닉",
    dates: "2026년 12월 11~13일",
    zone: "대만 현지 시간(UTC+8)",
    place: "대만 타이베이",
    pending: "본 클리닉은 2026년 12월 11~13일 타이베이에서 개최되어 종료되었습니다. 12/11(금) 톈무 18:30–20:00, 12/12(토) 네이후 16:00–18:00, 12/13(일) 린커우 14:00–16:00(모두 대만 현지 시간). 7~15세, 회당 NT$1,150(개최 당시 참가비).",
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
