// Draft: no production endpoint, secret, recipient or automatic send is configured here.
// The caller must use Stripe signature verification and retrieve the authoritative session.
export function classifyTorstenPayment(session, allowedLinks) {
  if (!session || session.livemode !== true || session.mode !== "payment" || session.status !== "complete" || session.payment_status !== "paid") return null;
  const link = typeof session.payment_link === "string" ? session.payment_link : session.payment_link?.id;
  const rule = allowedLinks.find(r => r.id === link);
  if (!rule || session.currency !== rule.currency || session.amount_total !== rule.amount) return null;
  if (session.metadata?.event !== "torsten_loibl_online_clinic_vol2" || session.metadata?.plan !== "ondemand_30days") return null;
  const email = session.customer_details?.email?.trim();
  const intent = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !intent || typeof session.id !== "string" || !session.id.startsWith("cs_live_")) return null;
  return {sessionId:session.id, paymentIntentId:intent, email, currency:rule.currency, amount:rule.amount, language:rule.language, accessDays:30};
}

export async function fulfillTorstenPurchase(order, ports) {
  // A durable atomic claim must be backed by a private ledger keyed by session ID.
  // The claim must reject existing delivery, revoked orders and concurrent workers.
  if (!await ports.deliveryApproved(order)) return "blocked";
  const claim = await ports.claim(order);
  if (!claim) return "already_claimed";
  try {
    // Verify real payment, charge/refund/dispute status and authorization again.
    if (!await ports.paymentStillEligible(order)) {
      await ports.block(claim, "payment_or_access_not_eligible");
      return "blocked";
    }
    // Provider must enforce individual expiry and revocation; a shared Zoom URL is insufficient.
    const access = await ports.issueIndividualAccess(order, claim);
    if (!access?.url || !access?.expiresAt) throw new Error("missing_access");
    const result = await ports.sendReceiptAndAccess(order, access, {idempotencyKey: "torsten-vol2:" + order.sessionId});
    if (!result?.messageId) throw new Error("delivery_uncertain");
    await ports.markSent(claim, result.messageId, access.expiresAt);
    return "sent";
  } catch {
    // An ambiguous send must be reconciled at provider before any resend; never reset to pending blindly.
    await ports.markNeedsReconciliation(claim);
    return "reconcile";
  }
}
