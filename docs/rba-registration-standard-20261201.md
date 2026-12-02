# RBA registration / checkout release standard (2026-12-01)
One entry point per programme. Keep existing conditions, prices, deadlines, contracts and historical receipts unchanged. Do not ask a paid customer to submit or pay again.
## Inventory and migration priority
Jotform list is limited to 50 results per query; total counts were inconsistent (100 for unfiltered, 263 for an older date slice). This is a partial inventory, not proof of completeness. Verify ownership and exact current form / website / processor / payment link before changing each.
| Service | Verified form IDs / status | Required path |
|---|---|---|
| Saga | 263273659493066 enabled | PR #643 direct checkout candidate; no parallel public intake; reconcile older receipts first |
| Okinawa 3 days | 263210681585054 enabled | existing plan-specific hosted checkout, no duplicate form; confirm receipt and conditions |
| Okinawa partial | 263217090103041 / 263338332572054 enabled | condition review / confirmed 4,400 plan only as applicable; verify processor, inventory, consent |
| Okinawa 12/24 | 263228582025052 enabled; 263227456897068 disabled | existing sibling plan, preserve approved pricing; retire duplicate entry only after audit |
| Aichi | 263309066398062 disabled | official site apply page and existing earlybird payment route; verify active links and capacity; no reopening obsolete form |
| Chiba | 263253268053052 / 263253227135048 enabled; JP form ID referenced by site 263252863924059 (not independently inspected) | one plan selection, same application reference and amount, locale-specific currency, no payment alone confirms place |
| BACKBONE Chiba | 263337712679063 enabled | interest only; provisional 6,600 and 60 capacity, no charge until approved |
| Tohoku camp | 263298832487069 enabled, 263300738200041 disabled | free interest until venue/capacity/terms reconciled; then full payment; preserve earlybird deadline |
| RIZEHOPE team | 263223566035050 enabled; 263224058391052 disabled | review then 33,000 deposit of 66,000; balance only after approval |
| RIZEHOPE individual | 263243952545057 enabled; 263300662856054 disabled | eligibility/team review, 12 places, deposit 12,400 or 11,000 by Dec 6 23:59 JST; old full-price checkout blocked in candidate |
| International team | 263325036938057 enabled | written offer and approved roster before charge; travel quote separate |
| Fukuoka UNITED | 263332316533047 enabled | domestic 8,800 / deposit 4,400; overseas premium 24,800 / deposit 12,400; one billing unit; verify conditions and existing bank payment; don't publish unapproved card checkout |
| RBA Sendai | 262678369675074 / 263053122067044 enabled | timetable and eligibility before formal contract; remove duplicate contact collection only after data export/review |
| D-HUB | 262498803883068 enabled | recurring 3,300 existing Square route; do not migrate/duplicate charges without verified subscriptions |
| RTB | 263340333776054, 262707928656067, 262770474185060, 262742795538067, 262771319888069 enabled | availability and service contract first; preserve separate RTB checkout and accounts |
| Master | 262663518100047 enabled, zero submissions on inspection | template only; payment must be verified per event; avoid medical detail before necessary consent |
## Standard acceptance criteria
- Public page: one primary CTA; show total, included/excluded, deadline JST, participant eligibility, cancellation and guardian consent. Separate photo/marketing consent; never condition participation on optional membership.
- One-time confirmed offers: server-authoritative plan and amount; reserve capacity atomically; payment session tied to application ID and idempotency; do not re-create payment after ambiguous outcome. Payment success checked by signed webhook, PaymentIntent/Charge, matching reference/email/currency/amount, refund and dispute. Keep unique payment IDs and participant counts separate.
- Review offers: free enquiry, formal written approval, deposit or full amount according to existing terms. Do not charge merely for an interest form; no automatic travel contract.
- Subscriptions: show recurring amount, cycle, renewal and cancellation; existing subscribers go to account management, not checkout. No migration without processor reconciliation.
- Completion: distinguish application received, payment pending, paid matched, confirmed, cancellation/refund and exception. Never infer paid from browser return. Do not send duplicate receipts or request another payment on an uncertain record.
- Before release: inventory all forms incl disabled/private/partner forms and old links; verify each payment channel and actual limits, sandbox success/cancel/duplicate/wrong amount/expiry/refund/dispute; test mobile and locale. Apply changes only after per-service cutover is approved. Keep the current production artifact until CI and preview pass.
## This candidate
Adds official registration directory and links from profile/schedule/payment page; corrects false confirmation and stale calendar labels, routes Saga to its official event page, blocks old RIZEHOPE full-price API route, gates the conflicting Tohoku camp hosted checkout behind reconciliation. No Stripe link settings, Jotform submissions, email, DB or live deployment changed. Existing external direct links need a separate cutover check. Saga #643 and other pending PRs require conflict review before merge.


## Integrated release verification
- #643 Saga candidate is integrated into #644 on a single branch; do not merge the two independently.
- 23 canonical entry IDs are unique and each corresponding page.tsx was fetched from the candidate branch. New BACKBONE Round 1 page routes to free interest and historical Round 3 no longer offers its old form.
- Live RBA Stripe account checked: 159 unique payment links, full pagination. Saga 10 active; Aichi 3; Chiba 6; RIZEHOPE 2; Shizugawa 1. Actual line items (22 links, 1 each, no additional pages): Saga all 10 approved JPY prices, Aichi 6,600/6,600/11,000 JPY, Chiba 14,300/14,300/24,200 JPY and 129/129/219 USD, RIZEHOPE 33,000 team and 12,400 individual JPY, Shizugawa 33,000 JPY. No payment settings changed.
- Production project env name inspection (no secrets retrieved): STRIPE_SECRET_KEY, SUPABASE_SERVICE_ROLE_KEY and SAGA_WEBHOOK_SECRET not present in returned inventory; Saga direct cutover flags absent. Stripe webhook list has no Saga endpoint; Miyagi UNITED endpoint disabled. Existing Saga ledger exists but direct reservation RPC not present. These are release blockers, not evidence of zero payments.
- Saga return page queries only a matched session's ledger status, not PII; does not label a browser return as payment or attendance confirmed.
- Remaining: complete current app/Stripe/Square/bank reconciliation, tracked SQL migration and capacity/expiry/duplicate tests, verified production credential setup, approved webhook registration and confirmation delivery, old public links/intake retirement, native ledger monitoring integration (preserve task cadence and existing customer approvals), end-to-end and CI verification. Verify exact earlybird completion behavior at cutoff; do not extend or silently shorten advertised eligibility. Chiba's separate application/payment requires a verified one-step migration; no live change to that path yet. Do not set readiness flags before evidence.
- No actual charge, refund, external customer email, Stripe configuration edit, DB write or production release was made in this integration round.
