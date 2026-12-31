// Public recruitment navigation only. Never an inventory or payment authority.
type RecruitmentEvent = { id: string; status?: string; infoOnly?: boolean; registrationClosed?: boolean; ongoing?: boolean };
export type RecruitmentKind = "apply" | "conditional" | "team" | "interest";
export function recruitmentKind(p: RecruitmentEvent): RecruitmentKind | null {
  if (p.infoOnly || p.registrationClosed || p.ongoing || !p.status || /終了|中止|未発表/.test(p.status)) return null;
  if (["saga-winter-2026","saga-winter-day2-2026"].includes(p.id) && p.status === "申込・決済受付中") return "apply";
  if (["kobe-newyear-20270105","okinawa-unify-dec21","iwate-miyako-20270123","aichi-2027","chiba-camp-2027"].includes(p.id) && p.status === "申込・決済受付中") return "apply";
  if (p.id === "rizehope-2027" && p.status === "参加条件・受付案内") return "team";
  if (p.status === "チーム参加申込受付") return "team";
  if (p.status.includes("無料参加希望") || p.status.includes("無料意向")) return "interest";
  if (p.id === "okinawa-december-camp" && p.status === "申込受付中（仮予約）") return "conditional";
  if (p.id === "backbone-chiba-2027" && p.status === "公式ページで受付確認") return "conditional";
  // Shizugawa is omitted from the featured recruitment list until the conflicting
  // member-calendar and published payment conditions are reconciled.
  return null;
}
export function calendarDisplayStatus(p: RecruitmentEvent): string {
  if (["saga-winter-2026","saga-winter-day2-2026"].includes(p.id) && p.status === "申込・決済受付中") return "申込受付中・個別決済案内";
  return p.status || "開催予定";
}
