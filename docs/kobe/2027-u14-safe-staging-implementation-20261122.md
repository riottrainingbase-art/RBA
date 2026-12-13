# RBA Kobe × Guam U14 / safe staging implementation (internal)
Date: 2026-11-22 (JST). This is a non-production release candidate and NOT a venue or payment authorization.

## Scope
- Preserve the existing `preview-rba` branch by staging on `feature/kobe-u14-safe-staging-20261122`; avoid merging entire divergent historical branch.
- Restore the Japanese event overview, English overview, selected UNITED programme explainer, general price explainer, closed payment-result page.
- Restore all three API paths as unconditional fail-closed responses, rather than payment creators. No Stripe calls or Supabase administrative database access.
- Expose only nonbinding Jotform interest registration: domestic 263188088558069, D-HUB helpers 263188782905066, overseas 263187713938065.
- A separate old domestic form 263226381671054 contains an existing enquiry; track it in internal read-only reconciliation; do not promote two domestic forms on public site.

## Grounded business status
- Guam visit 2027-01-05 to 2027-01-10. Main 5v5 January 6/7 is proposed, venue not approved.
- 2027-01-06 HOOP7 Higashiosaka 10:00–14:00 full two-court *free temporary hold requested*, no written acceptance or term. Previously quoted JPY 70,000 inclusive for paid four-hour hire, subject to confirmation.
- minatojima basketball club offered provisional home-gym discussion for Jan 6, 15:00–17:00 and Jan 7, 16:00–18:00; no school permission, court specs, final roster or participation promise.
- Comista Kobe and B-GROUND venues do not confirm a regulation full-size 5v5 main court; do not present them as confirmed.
- RBA UNITED selected programme total JPY 100,000 tax inclusive: deposit JPY 50,000 + balance JPY 50,000. Zero charges now.

## Release gates (require independent written approvals)
1. Venue owner approval, permitted event category, court dimensions, safety and cost terms.
2. Formal host/guest agreements and 2027 U14 date-of-birth eligibility.
3. Written selection criteria, child safeguarding, medical/emergency plans, adult supervision and insurance.
4. Guardian consent and programme deliverables, refunds, cancellation conditions, due dates.
5. Approved budget, confirmed accommodation and buses if advertised.
6. Independent technical review of runtime flags, Stripe account, database membership/guardian records, webhook idempotency and access control.
7. Explicit separate approval of code diff, exact SHA, preview QA, production deployment and payment checkout. Environment flags alone are *not sufficient*.

## Validation
Run `node --test tests/kobe-u14-safe-staging.test.mjs`, `pnpm exec tsc --noEmit` and the existing preflight QA before any merge. This implementation intentionally has no production promotion or payment capability.


## 2026-12-11 follow-up: KG-2027-P01 provisional fixtures
Supersedes earlier planning descriptions only; all release/payment gates above remain. Internal go/no-go target Dec 15. No confirmed event, booking, bracket, fee, or payment. PR #531 remains a draft and was not mergeable at the initial check.
- HOOP7 1a215e0d810d567f: Jan 6 10–12, Jan 7 10–14, Jan 8 10–12 JST, 8h two courts, JPY140000 incl tax. 1a25affc57bc0556 proposes no-fee extension until Dec 17; 1a25e35bea62717c requests exact cutoff and confirmation. Recheck before commitment. Hagoromo 1a211173cc8c7520 / 1a216339575389d4: 12h JPY19800, heating 1500/h (37800 total if all 12h heated); Dec 10 deadline expired; current hold/availability/charges unknown; draft 1a2658df175c9846 not sent. Court dimensions/safety clearances and actual permitted use must be verified. Adjustable hoop reported in 1a2153d4b9615273. Do not apply a two-court plan to a one-court venue.
- Guam 1a25e56f78f4c01b: 8 players, possible ninth, 11 family members; visit Jan 5–10, exchange Jan 6–8. 1a210eff998ddfba withdrew earlier 352000 programme as team entry fee; no agreed Guam fee. Elite AUS 1a248ac7cf47ace6: Jan 7 or 8, U11 seven and U13 thirteen; 220000 yen prior nonbinding dedicated programme estimate, not agreed; separate tournament Jan 9. Jan 7 preferred, no combined U13/U14 fixture. U11 requires a separate suitable hoop and safety-approved programme, no scheduled competitive game at an unverified adult hoop.
- Internal candidate mapping only: J6A = 青龍ラーテルズ (1a215b2b10a6fab0, earlier Jan 6 intention/10 boys; reconfirm location and roster); J6B = Akashi potential (1a236e6c22b8edcc); JU6 = RBA UNITED roster not selected/confirmed. J7A/J7B/J13A/J13B/J8A are placeholders, NOT named clubs. Ratel unavailable Jan 7; DIVE declined. Jotform listing returned six domestic interest records 263188088558069, one legacy 263226381671054; neither count is confirmed teams or players. No personal data in fixture code. Existing public intake IDs remain unchanged.
- Single source lib/kobe-games-2027-plan.json, shared JA/EN component. Maximum nine provisional slots: Jan 6 G01–04 U14, Jan 7 G05/G07 U14 and conditional G06/G08 U13, Jan 8 G09 U14. Three core Guam slots G01/G05/G09; maximum five Guam games, never confirmed. 40min per slot: 4x6 running clock, 2/4/2min interval, 8min transition allowance; no overtime, approval of format/officials required. Minimum actual final-whistle-to-next-tip rest 20min, max two games per team/day, max 36 game-clock min/player/day; at least eight available healthy players for two-game format. Aim at least one meaningful quarter for each eligible healthy athlete, two quarters for 8–10 roster where feasible within cap; log actual minutes, individual workload/health may require adjustment. No punitive DNP. If a delay infringes recovery, omit/replan with agreement. Check player eligibility by DOB, ability, gender/category agreement, venue permission, court run-off, referees and table staff, emergency/AED lead, guardian consent, medical/insurance, supervision and translation. Do not promise equal minutes regardless of health. No fabricated scores, standings or final.
- One confirmed opponent: one friendly plus agreed learning session; if none, hold match slot and only offer practice with written scope/fee agreement or cancel affected date. Optional court B requires adequate separate staff. Jan 7 U11 venue/time TBD, no claim all 20 AUS athletes have a confirmed programme. Allow travel/recovery. Jan 9 reserve only, not an approved extension.
- Guam airport-return bus 175500 incl tax 1a2602d91123d2b5, direct Guam contract, quote expiry Dec 16 and transfer Dec 28 explicitly need verification; no bus income counted. Hotel cancellation Dec 20 previously reported, reconfirm. Domestic existing tentative 8800/15400 individual, 77000/143000 team, separate UNITED100000 not payable; extra dates not included. Do not use them as overseas fees. Confirm staff, officials, insurance, tax/processing, refund risk and actual direct costs before pricing. No speculative sponsorship. No payments, reservations, external sends or production deployment. Confirm actual location before naming/publication.
- Validation: new tests/kobe-games-2027-fixtures.test.mjs, existing tests/kobe-u14-safe-staging.test.mjs, tsc and site audit, preview and existing route checks before any merge. Fixture data checks performed in preparation. CI/build/browser checks not yet verified. No changes to payment APIs or checkout; no additional form.
