// Shared coach-only camp education configuration. No payment or booking side effects.
export const coachCampOptions = [
  { key: "coach_day", label: "指導者研修・1日", amount: 5500, overnight: false, meals: 0 },
  { key: "coach_two_days", label: "指導者研修・2日間（宿泊なし）", amount: 8800, overnight: false, meals: 0 },
  { key: "coach_stay", label: "指導者研修・1泊2日・4食付き", amount: 13200, overnight: true, meals: 4 },
] as const;
export type CoachCampOption = (typeof coachCampOptions)[number]["key"];
export const shizugawaCoachCamp = {
  event: "RBA UNITED 志津川育成合宿2027",
  dates: "2027年2月6日（土）〜7日（日）",
  email: "riot.training.base@gmail.com",
  feesConfirmed: false,
} as const;

// Estimation only; does not confer capacity, acceptance or payment authority.
export function estimateCoachCamp(option: string, count: number) {
  const plan = coachCampOptions.find(x => x.key === option);
  if (!plan || !Number.isSafeInteger(count) || count < 1 || count > 10) return null;
  return { plan, count, total: plan.amount * count, overnightCount: plan.overnight ? count : 0, mealCount: plan.meals * count };
}

export const coachLearningModules = [
  { day: "2/6", phase: "事前共有", title: "観察の視点を揃える", focus: "練習目的・選手の経験・観察する行動を整理", output: "観察テーマを1つ決める" },
  { day: "2/6", phase: "コート研修", title: "原理原則から練習をデザインする", focus: "1対1・2対2・3対3で守備の情報と選択肢がどう変わるか観察", output: "練習条件と選手の反応を記録" },
  { day: "2/6", phase: "振り返り", title: "介入する・待つ・問いかける", focus: "指示や練習停止が選手の判断機会に与える影響を検討", output: "介入の基準を言語化" },
  { day: "2/6", phase: "宿泊研修", title: "COACH ROUND TABLE", focus: "指導者同士の事例共有・練習設計・質疑応答", output: "翌日検証したい仮説を作る" },
  { day: "2/7", phase: "コート研修", title: "ゲームへの転移を観察する", focus: "スペーシング・接球前の観察・パスとドライブの選択を記録", output: "前日との変化と課題を比較" },
  { day: "2/7", phase: "まとめ", title: "自チームの次の4週間を設計する", focus: "年代・人数・練習環境に応じた負荷と学習条件の調整", output: "次回練習の改善案と評価指標" },
] as const;

// Internal preflight only. Null or missing evidence never authorizes sales.
export type CoachReleaseEvidence = {
  venue: boolean; paidEducation: boolean; adultLodging: boolean;
  meals: boolean; safeguarding: boolean; fees: boolean; cancellation: boolean;
  separateCheckout: boolean; capacityConfirmed: boolean;
  day1Remaining: number; day2Remaining: number; adultBedsRemaining: number;
};
export function checkCoachRelease(e: Partial<CoachReleaseEvidence>, option: string, count: number, day?: string) {
  const order = estimateCoachCamp(option, count);
  if (!order) return { eligible: false, reason: "invalid_request" };
  const keys = ["venue","paidEducation","safeguarding","fees","cancellation","separateCheckout","capacityConfirmed"] as const;
  if (keys.some(k => e[k] !== true)) return { eligible: false, reason: "missing_approval" };
  const has = (v: number | undefined) => typeof v === "number" && Number.isSafeInteger(v) && v >= count;
  if (option === "coach_day" && day !== "2/6" && day !== "2/7") return { eligible: false, reason: "invalid_day" };
  if ((option !== "coach_day" || day === "2/6") && !has(e.day1Remaining)) return { eligible: false, reason: "day1_capacity" };
  if ((option !== "coach_day" || day === "2/7") && !has(e.day2Remaining)) return { eligible: false, reason: "day2_capacity" };
  if (order.plan.overnight && (e.adultLodging !== true || e.meals !== true || !has(e.adultBedsRemaining))) return { eligible: false, reason: "overnight_capacity_or_approval" };
  return { eligible: true, reason: "preflight_only" };
}
