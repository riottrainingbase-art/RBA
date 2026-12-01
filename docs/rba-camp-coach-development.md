# RBA UNITED × D-HUB COACH DEVELOPMENT CAMP
## Decision 2026-11-30
The representative requested implementation and clarified adult product scope: coaches only, no guardian accompanying/overnight product. Existing player guardian registration, normal drop-off and safeguarding are not removed. The representative reports the facility is secured; documentary adult allocation, safe capacity and external-coach overnight authorization were not independently verified in this task.
## Shizugawa pilot 2027-02-06–07
- Day coach study JPY 5,500; both days non-residential JPY 8,800; overnight with four meals JPY 13,200. All reference proposals, not approved live fees. Day meals/transport separate; exact inclusions and cancellation terms pending. The count picker is an inquiry estimate only, not inventory.
- Curriculum: observing and interpreting practice design, decisions, interventions, discussion, self-team adaptation. Overnight evening discussion is conditional on the approved schedule. Coaches are learners, not automatic staff or child supervisors.
- Separate inquiry email for coaches, no child personal information, no payment link, no booking, no automatic message. Existing athlete checkout and RIZEHOPE untouched. Optional D-HUB public education link.
## Release gates
1. Reconcile written facility use/paid educational activity, overnight rooms, four meals, coach slots, separate male/female arrangements and qualified safeguarding staff. Coach attendees cannot replace existing confirmed staff. Reserve capacity across athletes/staff/coaches, and do not equate the 30 player marketing cap with lodging capacity.
2. Confirm coach prices, included items, exact agenda, day-only meals, eligibility, cancellation/refunds and taxes before publishing an actual fee or enabling checkout.
3. Use a separate coach offer and separate Stripe reconciliation if approved; do not reuse player hosted payment link or capacity. Verify paid order, adult details, program and capacity; prevent duplicate payment; send only approved transactional messages.
4. Coordinate with open Shizugawa safety PR #611 before release. Follow DEPLOYMENT.md, static QA then one explicit preview; do not merge/deploy until checks and authorization. No new charge, Stripe setting change, reservation or external communication in this PR.
## Reuse
Shared option model and estimate function may be adapted for future RBA camps. Each event must supply its own dates, curriculum, fees, capacity, venue/permissions and payment terms; do not copy Shizugawa prices as confirmed nationally.

## Coach education delivery standard (pilot draft)
- Day 1: agree on observation question; observe 1v1/2v2/3v3 task constraints; identify when to intervene or wait; overnight roundtable and hypothesis for day 2.
- Day 2: observe transfer to game decisions, compare against day 1, create a four-week team practice improvement plan. Schedule does not extend player practice, reduce breaks, or require an additional athlete session.
- Worksheet: (1) learning goal, (2) task constraints, (3) observable behavior, (4) actual observations without names/photos, (5) coaching intervention, (6) proposed adjustment, (7) next session success measure.
- Post-course follow-up proposal: within 7 days participant may share a de-identified practice plan; after 30 days evaluate own practice change. D-HUB COACH LAB is optional and separate; no automatic subscription or marketing consent assumed.
- No certification or JBA renewal credits are promised.
## Capacity and income calculation
Each day has a separately confirmed coach seat count; a residential coach uses one coach seat each day and one adult bed. Four meal allocations per overnight participant. Existing athletes and assigned staff are protected first. Do not infer capacity from the inquiry count selector.
Illustrative gross receipts for five coaches: day-only 27,500 yen, both days 44,000 yen, residential 66,000 yen. Contribution = collected coach fees minus incremental rooms, meals, venue, facilitator, supplies, payment fees, taxes and refund costs. Do not record inquiries as revenue. Final price and margin require actual incremental cost.
## Processing workflow
Inquiry -> verify adult coach/affiliation, desired dates and learning objectives -> internal eligibility/seat/meal/bed and safety check -> issue itemized approved terms and quote -> explicit acceptance -> separate approved payment link -> reconcile payment -> confirmation with itinerary, observation rules and emergency contact -> deliver -> optional feedback -> optional D-HUB guidance.
No child names, medical data, room assignment data or payment card details in this inquiry. Collect adult lodging/food requirements via a secure approved process only after acceptance. Separate consent for photos, marketing and any data transfer. Cancellation and changes follow written terms and are reviewed before processing any refund.
## Quality controls
A pure checkCoachRelease preflight rejects missing approval or insufficient per-day/overnight capacity. It is not a live inventory reservation or authorization to enable payments. Before checkout, implement transactional locking in the authoritative ledger, verify the accepted quote and payment identity, and prevent duplicate charges. An inquiry or successful local preflight never guarantees enrollment.
Prior PR #612 preflight: deployment policy passed; static check failed on existing components/simple-japanese-home.tsx rule host-primary-label (mobile conversion/accessibility guard). Do not bypass this failure. Coordinate with the existing homepage owner and safety PR #611 before production.
