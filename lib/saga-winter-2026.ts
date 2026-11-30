export const sagaWinterOffers = {
  am: { label: "第1部（9:00〜12:00）", amount: 5500, starts: "2026-12-28T09:00:00+09:00" },
  pm: { label: "第2部（13:00〜16:00）", amount: 5500, starts: "2026-12-28T13:00:00+09:00" },
  evening: { label: "第3部（17:00〜19:00）", amount: 4400, starts: "2026-12-28T17:00:00+09:00" },
  daytime: { label: "第1部＋第2部（9:00〜16:00・休憩あり）", amount: 9900, starts: "2026-12-28T09:00:00+09:00" },
  full: { label: "全3部（9:00〜19:00・休憩あり）", amount: 12100, starts: "2026-12-28T09:00:00+09:00" },
} as const;
export const sagaWinterGrades = ["小1","小2","小3","小4","小5","小6","中1","中2","中3"] as const;

// Venue reservation confirmed by the local coordinator on 2026-11-30.
// Facility access is not the confirmed participant timetable.
export const sagaWinterDay2 = {
  date: "2026-12-29",
  venue: "北陵高等学校 体育館",
  accessWindow: "8:00〜17:00",
  venueStatus: "会場確保済み",
  scheduleStatus: "開催時間・参加条件は調整中",
  paidEntryOpen: false,
} as const;

// One source of truth for the existing, approved Saga promotion.
export const sagaWinterEarlybird = {
  code: "SAGA1000",
  amountOff: 1000,
  endsAt: "2026-12-21T00:00:00+09:00",
  couponId: "rba_saga_20261228_early1000",
  promotionId: "promo_1UfYDJRXDnnSs6XNJuVMVC8K",
  event: "rba_saga_fukuoka_winter_2026",
} as const;
export function isSagaWinterEarlybirdOpen(now = Date.now()) {
  return now < Date.parse(sagaWinterEarlybird.endsAt);
}
