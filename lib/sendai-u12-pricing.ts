/** Public new-enrollment rates. Existing member agreements are not changed. */
export const U12_PRICE_CHANGE_AT = "2026-12-01T00:00:00+09:00";
export const U12_NEW_RATES = { enrollment: 11500, monthly: 8900 } as const;
const previous = { enrollment: 10000, monthly: 7700 } as const;
export function u12Rates(now = Date.now()) {
  return now < Date.parse(U12_PRICE_CHANGE_AT) ? previous : U12_NEW_RATES;
}
export function u12NewEnrollmentLabel(now = Date.now()) {
  const next = `12月1日以降の新規入会：入会金${U12_NEW_RATES.enrollment.toLocaleString("ja-JP")}円・月額${U12_NEW_RATES.monthly.toLocaleString("ja-JP")}円（税込）`;
  if (now >= Date.parse(U12_PRICE_CHANGE_AT)) return next;
  const rate = u12Rates(now);
  return `11月30日までの新規入会：入会金${rate.enrollment.toLocaleString("ja-JP")}円・月額${rate.monthly.toLocaleString("ja-JP")}円（税込）。${next}`;
}
