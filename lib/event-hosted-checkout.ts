import { sagaAllOffers, sagaWinterEarlybird } from "@/lib/saga-winter-2026";

const sagaLinks: Record<keyof typeof sagaAllOffers, string> = {
  am: "https://buy.stripe.com/00w3cxcyz7ru76Jakv7EQ2m",
  pm: "https://buy.stripe.com/eVqbJ3eGH4fibmZ0JV7EQ2n",
  evening: "https://buy.stripe.com/cNi5kF7effY0dv7boz7EQ2o",
  daytime: "https://buy.stripe.com/cNi00l9mn8vyaiV9gr7EQ2p",
  full: "https://buy.stripe.com/8x23cx6ab8vybmZ1NZ7EQ2q",
  day2am: "https://buy.stripe.com/6oUeVfcyzcLOdv7akv7EQ2r",
  day2pm: "https://buy.stripe.com/4gM3cxcyz1369eR9gr7EQ2s",
  day2full: "https://buy.stripe.com/dRm3cxaqr8vy3UxdwH7EQ2t",
  bothdaytime: "https://buy.stripe.com/aFaeVfbuvaDG0Il78j7EQ2u",
  bothfull: "https://buy.stripe.com/dRm8wR423cLO3Ux8cn7EQ2v",
};
export function sagaHostedCheckoutUrl(plan: keyof typeof sagaAllOffers, early: boolean, now = Date.now()): string | null {
  if (!Object.hasOwn(sagaLinks, plan) || now >= Date.parse(sagaAllOffers[plan].starts)-60*60*1000) return null;
  const url = new URL(sagaLinks[plan]);
  if (early && now < Date.parse("2026-12-21T00:00:00+09:00")) url.searchParams.set("prefilled_promo_code", sagaWinterEarlybird.code);
  url.searchParams.set("locale", "ja");
  return url.toString();
}
export function rizehopeUnitedHostedCheckoutUrl(now = Date.now()): string | null {
  if (now >= Date.parse("2027-02-27T00:00:00+09:00")) return null;
  const url = new URL("https://buy.stripe.com/4gMfZj9mnfY01Mp9gr7EQ2w");
  if (now < Date.parse("2026-12-07T00:00:00+09:00")) url.searchParams.set("prefilled_promo_code", "RIZEUNITED1400");
  url.searchParams.set("locale", "ja");
  return url.toString();
}
