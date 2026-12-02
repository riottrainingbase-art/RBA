# BACKBONE CHIBA 2027 ROUND 1 — release gates

Venue permission confirmed by organizer. Date 2027-02-21, 09:00–16:00. Prior event 6,600 JPY and 60 places; new price, capacity, cancellation policy, staffing and allocation require explicit approval before enablement. The Jotform creation reported failed build; do not expose its link.

The native page has a user-initiated 94 BPM original Web Audio soundtrack, original motion graphic, optional locally hosted approved MP4 (BACKBONE_CHIBA_2027_APPROVED_VIDEO_PATH), sticky mobile CTA, native guardian registration and a server-only gated Stripe checkout. No unlicensed recordings or autoplay sound. No actual match footage has been verified.

Before enabling:
- Verify the approved price/capacity/terms and real refund policy; identify all previous payments, registrations and special cases across payment methods. Import reconciled existing seats or use explicit safe capacity after reconciliation. No auto-retry after uncertain creation; manual investigation required. Do not call a rejected attempt unpaid without evidence.
- Review/apply the SQL migration to the correct Supabase project; confirm RLS and service-role-only permissions, concurrent seat lock and duplicate identity. Confirm birth date collection and retention notice; protect all minors' data. Test spoofed/alternate spelling and household/group payments; no absolute duplicate guarantee. Add anti-abuse rate limiting and operational recovery for expired/creating rows before public checkout.
- Configure dedicated server secrets (RBA live account only) and webhook endpoint; test signed success/expiry/full and partial refund, failure and replay, and returned page. Check refunds/disputes against Stripe and reconcile before participation confirmation. No automated confirmation email currently.
- Validate official approved MP4 and rights before setting path; confirm mobile controls, reduced-motion and original beat.
- CI, approved release preview (DEPLOYMENT.md), mobile/desktop and end-to-end test; no preview branch overwrite or unverified promotion.
- Required env: BACKBONE_CHIBA_2027_APPROVED_PRICE=6600, BACKBONE_CHIBA_2027_APPROVED_CAPACITY=60, BACKBONE_CHIBA_2027_TERMS_VERSION, BACKBONE_CHIBA_2027_IDENTITY_SECRET (stable random server-only), BACKBONE_CHIBA_2027_STRIPE_SECRET_KEY, BACKBONE_CHIBA_2027_STRIPE_WEBHOOK_SECRET, BACKBONE_CHIBA_2027_SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_SUPABASE_URL, BACKBONE_CHIBA_2027_RECONCILED=true, BACKBONE_CHIBA_2027_PAYMENTS_ENABLED=true last. No actual charge or production setting changed by this PR.
