# RBA JAPAN EXPERIENCE — 2027 operating protocol (draft)

## Operating model

One inbound gateway, four distinct customer intents: team/school, family/individual, overseas clinic host, and business partner. Japan Court Exchange is a sports-only service within the gateway, not a separate travel brand. Keep the existing team Jotform `263084520901047` and partner form `263084202642046`. Never change existing events, customer payment links or membership terms as a side effect.

## Quote control

`lib/japan-experience-quote.mjs` is the internal yen-only calculator. Target contribution margin 35%, hard review floor 25%, contingency 10% of directly estimated costs; these are proposed policy settings, not promises. Enter actual scoped supplier costs including RBA coaching labour, admin, gym, referees, event operations and interpreter. Tax and processing rates must be verified for the particular contract. The processor fee basis includes tax; no travel component is included in RBA invoice or revenue. If a requested fixed public sports price falls below the floor, revise scope and obtain approval; never silently change it. Court Exchange draft tiers from PR 539 are references only, subject to actual cost and release approval.

## Evidence and release gates

1. Intake: adult authorised group representative, organisation, work email, market, age group, dates/flexibility, estimated headcount, privacy acknowledgement. The existing English form already has detailed optional sections. Verify mobile logic and translations before live changes; distinguish marketing opt-in from service reply.
2. Qualification: deduplicate by case ID, submission ID, normalized organisation/domain/email and date window. Check prior sent mail, replies, no-contact, bounce and refusal ledgers before any outreach. Do not store minors' names or ID documents at lead stage.
3. Scope: region and activity dates are candidates until counterpart, gym, operating staff, competition permissions and safety responsibilities confirmed. Check school holiday AND actual school exam/curriculum schedule on both sides.
4. Quote: separate sports invoice and indicative travel budget supplied/contracted by appropriately qualified provider. No RBA collection of regulated travel fees. Check actual legal classification and tax treatment with qualified advisers before first contract.
5. Proposal: versioned quote with scope, exclusions, validity, payment/refund/cancellation terms and named responsible parties. Draft only until approved.
6. Acceptance: written terms, eligibility, insurance, safeguarding, permissions and costs approved. Only then request approval to send or create a payable sports invoice; no automatic public checkout.
7. Delivery: verify payment via matched transaction, no payment-success-screen assumption. Confirm roster and minimal necessary medical/accessibility information securely with authorised staff, venue, emergency plan, child supervision and consent.
8. Close: reconcile actual sport costs, net revenue and refunds, obtain permission before publishing any photos or testimonial, record feedback/renewal.

## CRM and automation contract

Use the existing operational CRM after verifying its table/field IDs, not a duplicate base. Desired entities: Organisation, Contact (adult), Case, QuoteVersion, HostCapacity, Approval, PaymentReference, Delivery, OutreachSuppression and ActivityLog. One case owner and one next action. Case statuses: NEW → QUALIFIED → SCOPING → QUOTE_DRAFT → INTERNAL_REVIEW → APPROVED_TO_SEND → PROPOSAL_SENT → ACCEPTED → PAYMENT_APPROVAL → PAID → DELIVERY_READY → DELIVERED → RECONCILED. HOLD and LOST are explicit. Every transition records time, source and reason. Import events idempotently, quarantine incomplete or duplicate events, never use a live form submission as a test. External communications, contract, public pricing/deployment, payment creation and reservation remain manually approved actions. Start with read-only sync and synthetic fixtures; do not move CRM/payments into production merely because a preview builds.

## Market focus (2026-11-30 evidence snapshot)

JNTO 2025 arrivals: Korea 9.46m, Taiwan 6.76m, Hong Kong 2.52m; total inbound 42.68m. These figures measure all visitors, not youth basketball demand. Priority A: existing engaged prospects first, then Taiwan, Korea, Hong Kong, Philippines; assess direct airport options and group supervision. B: Singapore, Malaysia, China; select international schools and development academies. C: India and longer-haul markets via sports travel partners; validate budget and visa timetable. This is a working prioritization, not measured conversion.

Singapore school break windows: 13–21 March, 29 May–27 June, 4–12 September, from 20 November (MOE schools; international schools differ). Malaysia follows two state-group calendars; verify respective official dates. Other school dates and airline routes must be confirmed for each group before dates are offered. Do not assume a national holiday means every school can travel.

Competitor evidence: GXA markets fully customized coaching, courts and matches plus travel; no public comparable team rate on its English overview. SAWUSA's July 2027 Tokyo nine-day tour advertises USD 3,790 without flights or USD 4,990 with flights, not a directly comparable sports fee. RBA differentiates through coaching and local development networks, separate travel contracts and a documented learning plan. Never claim market leadership or unverified participation counts.

Public sources (checked 2026-11-30):
- https://www.jnto.go.jp/statistics/data/_files/20261118_1615-4.pdf
- https://www.jnto.go.jp/news/press/20260121_monthly.html
- https://www.mlit.go.jp/kankocho/seisaku_seido/ryokogyoho/ryokogyohogaiyo.html
- https://www.moe.gov.sg/calendar
- https://gxa-basketball.jp/page-703/
- https://www.studentathleteworld.com/japan/

## Regional capacity

Historical activity and host readiness are separate. Use existing `components/network-data.ts` and `docs/RBA_NATIONAL_NETWORK_MAP.md` as the regional discovery source. Candidate hubs: Sendai/Tohoku, Kanto/Chiba, Kobe/Kansai, Okinawa, Hokkaido, Chubu and Kyushu. Evidence required for each case: dates, gym, regional organiser, proposed opponent, medical/emergency contacts, travel provider and checked accommodation/transport availability. Moniwadai–Oide is a concept, not signed or booked capacity.

## KPI and release

Weekly funnel by market/source: qualified organisations, enquiries, quote turnaround, proposal acceptance, paid sports revenue, actual contribution margin, cancellations, on-time delivery and repeat referrals. Track first-party click IDs for each entry route; do not transmit personal data in analytics labels or query parameters. A click is not a submission; use a verified submission ID for lead count. Public brand uses the existing RBA logo through SiteFrame; permitted photography only, no assumed rights. Release only after a four-locale route audit, desktop/mobile visual QA, actual form configuration and controlled delivery/CRM test, live domain/project match, legal/tax review and explicit approval.
