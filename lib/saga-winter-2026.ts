export const sagaWinterOffers = {
  am: { label: "第1部（9:00〜12:00）", amount: 5500, starts: "2026-12-28T09:00:00+09:00", date:"2026-12-28", slots:["28am"] },
  pm: { label: "第2部（13:00〜16:00）", amount: 5500, starts: "2026-12-28T13:00:00+09:00", date:"2026-12-28", slots:["28pm"] },
  evening: { label: "第3部（17:00〜19:00）", amount: 4400, starts: "2026-12-28T17:00:00+09:00", date:"2026-12-28", slots:["28eve"] },
  daytime: { label: "第1部＋第2部（9:00〜16:00・休憩あり）", amount: 9900, starts: "2026-12-28T09:00:00+09:00", date:"2026-12-28", slots:["28am","28pm"] },
  full: { label: "全3部（9:00〜19:00・休憩あり）", amount: 12100, starts: "2026-12-28T09:00:00+09:00", date:"2026-12-28", slots:["28am","28pm","28eve"] },
} as const;
export const sagaWinterExtendedOffers = {
  day2am: {label:"12/29 午前（9:00〜12:00）",amount:5500,starts:"2026-12-29T09:00:00+09:00",date:"2026-12-29",slots:["29am"]},
  day2pm: {label:"12/29 午後（13:00〜16:00）",amount:5500,starts:"2026-12-29T13:00:00+09:00",date:"2026-12-29",slots:["29pm"]},
  day2full: {label:"12/29 終日（9:00〜16:00・休憩あり）",amount:9900,starts:"2026-12-29T09:00:00+09:00",date:"2026-12-29",slots:["29am","29pm"]},
  bothdaytime: {label:"2日間 昼4部（両日9:00〜16:00・休憩あり）",amount:18700,starts:"2026-12-28T09:00:00+09:00",date:"2026-12-28/29",slots:["28am","28pm","29am","29pm"]},
  bothfull: {label:"2日間 全5部（12/28夜も含む・休憩あり）",amount:20900,starts:"2026-12-28T09:00:00+09:00",date:"2026-12-28/29",slots:["28am","28pm","28eve","29am","29pm"]},
} as const;
export const sagaAllOffers={...sagaWinterOffers,...sagaWinterExtendedOffers};
export const sagaSlots=["28am","28pm","28eve","29am","29pm"] as const;
export function sagaCapacity(env=process.env){
  const capacities=sagaSlots.map(slot=>Number(env[`SAGA_CAPACITY_${slot.toUpperCase()}`]));
  return capacities.every(n=>Number.isSafeInteger(n)&&n>0&&n<=100)?Object.fromEntries(sagaSlots.map((slot,i)=>[slot,capacities[i]])):null;
}
// Cutover only after confirmed session capacity, old payments reconciled, signed webhook ready.
export function isSagaExpandedEntryOpen(env=process.env){
  return env.SAGA_TWO_DAY_ENABLED==="true"&&env.SAGA_MANUAL_LINKS_RETIRED==="true"&&env.SAGA_LEGACY_RECONCILED==="true"&&!!sagaCapacity(env)&&!!env.SAGA_WEBHOOK_SECRET&&!!(env.SAGA_SUPABASE_SECRET_KEY||env.SUPABASE_SERVICE_ROLE_KEY)&&!!(env.SAGA_SUPABASE_URL||env.NEXT_PUBLIC_SUPABASE_URL)&&!!(env.SAGA_STRIPE_SECRET_KEY||env.STRIPE_SECRET_KEY);
}
export const sagaWinterGrades = ["小1","小2","小3","小4","小5","小6","中1","中2","中3"] as const;

// Venue reservation confirmed by the local coordinator on 2026-11-30.
// Facility access is not the confirmed participant timetable.
export const sagaWinterDay2 = {
  date: "2026-12-29",
  venue: "北陵高等学校 体育館",
  accessWindow: "8:00〜17:00",
  venueStatus: "会場確保済み",
  scheduleStatus: "午前9:00〜12:00／午後13:00〜16:00",
  address: "佐賀県佐賀市高木瀬西3丁目7-1",
  map: "https://maps.app.goo.gl/uqVmaCABtqLny76K6?g_st=ic",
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

// Direct checkout is a separate release gate. Never activate alongside legacy links.
export function isSagaDirectCheckoutOpen(env=process.env){
  const capacity=sagaCapacity(env);
  return env.SAGA_DIRECT_RELEASE_APPROVED==="true"&&(!env.VERCEL_ENV||env.VERCEL_ENV==="production")&&isSagaExpandedEntryOpen(env)&&env.SAGA_DIRECT_CHECKOUT_READY==="true"&&env.SAGA_CONFIRMATION_READY==="true"&&!!capacity&&Object.values(capacity).every(n=>n===25);
}

// Never reopen legacy registration after old links are retired, even when direct checkout is unavailable.
export function sagaEntryMode(env=process.env, databaseReady=false):"manual"|"direct"|"maintenance" {
  if (env.SAGA_MANUAL_LINKS_RETIRED==="true") return databaseReady&&isSagaDirectCheckoutOpen(env)?"direct":"maintenance";
  return env.SAGA_DIRECT_RELEASE_APPROVED==="true"&&env.SAGA_DIRECT_CHECKOUT_READY==="true"?"maintenance":"manual";
}
