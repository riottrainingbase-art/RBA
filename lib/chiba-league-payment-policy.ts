import type Stripe from "stripe";
import { chibaDevelopmentLeague as league } from "./chiba-development-league.ts";

export const leagueStripeAccount = "acct_1UGdxZRXDnnSs6XN";
export const leagueStripeProduct = "rba_chiba_league_20270124_team";
export const leagueStripePrice = "price_1Uj9wiRXDnnSs6XNilN70PVt";
export type LeagueSlot = "U10-boys" | "U10-girls" | "U12-boys" | "U12-girls";
export type LeagueApproval = {
  submissionId: string;
  teamCategoryKey: string;
  slot: LeagueSlot;
  approved: boolean;
  termsConfirmed: boolean;
  status: "reserved" | "issued" | "paid" | "review";
};
const validSlots = new Set<LeagueSlot>(["U10-boys","U10-girls","U12-boys","U12-girls"]);

/** Call only after the operator has reconciled the complete Jotform/Stripe ledger and reserved the slot.
 * No browser-supplied approval, price or category can authorize a payment.
 * Review/issued/paid rows also hold slots; never drop them because a session expired.
 */
export function leaguePaymentInvitation(approval: LeagueApproval, ledger: readonly LeagueApproval[], now: number): Stripe.PaymentLinkCreateParams | null {
  if (now >= Date.parse(league.start) || !approval.approved || !approval.termsConfirmed || approval.status !== "reserved") return null;
  if (!/^\d{12,32}$/.test(approval.submissionId) || !approval.teamCategoryKey || !validSlots.has(approval.slot)) return null;
  const matched = ledger.filter(row => row.submissionId === approval.submissionId);
  if (matched.length !== 1 || matched[0].status !== "reserved" || !matched[0].approved || !matched[0].termsConfirmed || matched[0].slot !== approval.slot || matched[0].teamCategoryKey !== approval.teamCategoryKey) return null;
  if (ledger.some(row => row.submissionId !== approval.submissionId && row.teamCategoryKey === approval.teamCategoryKey)) return null;
  if (ledger.filter(row => row.slot === approval.slot).length > 3) return null;
  const metadata = {programme_id:league.id, submission_id:approval.submissionId, allocated_slot:approval.slot};
  return {
    line_items:[{price:leagueStripePrice,quantity:1}],
    automatic_tax:{enabled:false},
    allow_promotion_codes:false,
    restrictions:{completed_sessions:{limit:1}},
    metadata,
    payment_intent_data:{metadata},
    after_completion:{type:"hosted_confirmation",hosted_confirmation:{custom_message:"お支払いありがとうございます。RBAが入金を照合した後、参加確定のご案内をお送りします。重複決済は不要です。"}},
  };
}

/** Reconciliation is performed against the current Stripe session + PaymentIntent,
 * not a redirect, email, form status or a matching amount alone. A refund/dispute
 * is routed to manual review and does not release capacity automatically. */
export function leagueReceiptMatches(
  approval: LeagueApproval,
  paymentLinkId: string,
  session: Pick<Stripe.Checkout.Session,"livemode"|"mode"|"status"|"payment_status"|"currency"|"amount_total"|"metadata"|"payment_link"|"payment_intent">,
  intent: Pick<Stripe.PaymentIntent,"id"|"livemode"|"status"|"currency"|"amount_received"|"metadata"|"latest_charge">,
): boolean {
  if (!approval.approved || !approval.termsConfirmed || !["issued","paid"].includes(approval.status)) return false;
  const link = typeof session.payment_link === "string" ? session.payment_link : session.payment_link?.id;
  const intentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
  const metaMatches = (meta: Stripe.Metadata | null) => meta?.programme_id === league.id && meta.submission_id === approval.submissionId && meta.allocated_slot === approval.slot;
  const charge = intent.latest_charge;
  return Boolean(link===paymentLinkId && intentId===intent.id && session.livemode && session.mode==="payment" && session.status==="complete" && session.payment_status==="paid" && session.currency==="jpy" && session.amount_total===league.teamFee && metaMatches(session.metadata) && intent.livemode && intent.status==="succeeded" && intent.currency==="jpy" && intent.amount_received===league.teamFee && metaMatches(intent.metadata) && charge && typeof charge!=="string" && charge.paid && !charge.refunded && charge.amount_refunded===0 && !charge.disputed);
}
