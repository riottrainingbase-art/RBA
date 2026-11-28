export const DHUB_COACH_INITIAL_MONTH = 2980;
export const DHUB_COACH_REGULAR_MONTH = 3300;
// The offer must remain informational until billing and eligibility are verified.
export const DHUB_COACH_PRICE_LABEL = "通常月額3,300円（税込）";
export const DHUB_COACH_OFFER_NOTE = "新規会員の初回1か月2,980円（税込）、2か月目以降3,300円（税込）の導入を準備中です。初月価格は対象者1回限り。現在の申込・既存会員の契約条件は変更されません。";

export function estimateCoachRevenue(active: number, initialMonth: number) {
  if (!Number.isSafeInteger(active) || !Number.isSafeInteger(initialMonth) || initialMonth < 0 || active < initialMonth) throw new RangeError("Invalid membership counts");
  return active * DHUB_COACH_REGULAR_MONTH - initialMonth * (DHUB_COACH_REGULAR_MONTH - DHUB_COACH_INITIAL_MONTH);
}

export function addCoachPricingNotice(html: string, page: string, locale: string) {
  if (locale !== "ja") return html;
  if (page === "d-hub-coaches") return html.replace('月額3,300円。<br>毎週の指導を、学習サイクルに。</h2>', `通常月額3,300円。<br>毎週の指導を、学習サイクルに。</h2><p class="lead">${DHUB_COACH_OFFER_NOTE}</p>`);
  if (page === "d-hub") return html.replace('月額3,300円（税込）｜参加方法 →</a>', `通常月額3,300円（税込）｜参加方法 →</a><p>${DHUB_COACH_OFFER_NOTE}</p>`);
  return html;
}
