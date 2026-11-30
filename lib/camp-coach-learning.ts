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
