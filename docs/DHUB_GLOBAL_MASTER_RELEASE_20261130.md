# D-HUB GLOBAL — integrated release and operations
Date: 2026-11-30 JST. Proposed operations and KPI targets are not contractual member benefits.
## Release reconciliation
- Base: #587 b1ddd9b1746b05bddc4a1df8197f9c4722b235b6 (previous preflight #1722 passed). Import #621 public design, retaining #587 member routes, bilingual content, game enquiry and tests. Neither original PR should be independently merged without release reconciliation.
- Existing product boundaries: COACH LAB ¥3,300 tax included/month, automatic renewal; PLAYERS separate ¥3,300; HOMECOURT PLUS separate. PREMIUM ¥5,980 total planned, not open. No new billing or entitlement changes. GREAM eligible players verified via existing route.
- Published application remains Jotform 262498803883068. Existing subscriber: use RBA ID, no duplicate payment, access request if blocked. Application does not charge; confirm terms, send Square instructions, confirm payment, reconcile identity, grant via existing authorised workflow.
- Confirm Square subscription plan, invoice status, paid period, cancellation policy, email identity; reconcile Jotform records to Square and RBA ID with least privilege; use synthetic or authorised test identity. Never submit live payment for testing. Verify logged out redirects, paid member access, unpaid denied, wrong plan denied, cancellation handled per existing terms, and no cross-account exposure.
- Rights gate: past Torsten clinic is historical, special clinic recordings remain separately licensed and time limited. Future faculty names/photos only after documented publication/appearance permissions. No WABC endorsement/licensure. Use original court diagrams until real image consent is documented; register image source, copyright holder, subject/guardian consent, territory, expiry, relevant page and takedown contact.
## Competitive benchmark (public offers observed, check checkout before comparing)
| Service | Pricing | Acquisition / retention | D-HUB implication |
|---|---|---|---|
| Basketball Immersion | USD 33 monthly / 337 yearly sales page; other checkout differs | Chris Oliver, courses, live/on-demand masterclasses, evidence-based practice samples and coaching community | Show real practice sample and implementation outcome; avoid copying assets |
| PGC Coaching | USD 39.99 monthly / 297 annual Coach Pass on join page; other offers differ | mentorship, 25 courses, 250+ videos, teaching system, programme pass and guarantee | Clear pathway plus peer feedback; club plan only after pricing approval |
| System Basketball | USD 14.99 monthly / 149 annual | Marc Hart framework, live free clinics, paid archive, monthly updates, free 7-day framework access | Free sample, coherent teaching progression; avoid blanket free special sessions |
| FIBA/WABC | public manuals free | multilingual official coach manuals and course progression | Link originals and explain independent RBA exercises, never resell the manuals |
| ERUTLUC | programme-specific, verify directly | Japanese youth-specific online and practical observation sessions, exchange | Connect Japanese gyms to practical reflection and local community |
Sources: https://basketballimmersion.com/sales/ ; https://coach.pgcbasketball.com/join/ ; https://www.systembasketball.com/system-basketball-community ; https://about.fiba.basketball/en/wabc-documents ; https://www.basketballtutor.com/coachingschool
Additional benchmarks: Hoops U advertises USD 9.95 monthly/99 annual and a seven-day card-backed trial; NABC 2026–27 youth/high-school membership USD 40/year, international USD 85/year; USA Basketball Coach Academy provides in-person demonstrations and networking (distinct from official license). Do not copy trial mechanics or imply accreditation. Sources: https://hoopsu.com/join/ ; https://nabc.com/membership/ ; https://www.usab.com/coaching/coach-academy . Actual competitor retention rates were not publicly verified.
## Current operational evidence (Gmail and form inspection)
- Recent RBA communications distinguish special Torsten Vol.2 recording sale from D-HUB membership; follow-up questions are managed by RBA, not an entitlement to direct Torsten consultation. No permission for future speaker publicity or photos inferred from correspondence.
- Existing coach paid-access follow-up draft and PLAYERS renewal/card issue indicate real onboarding friction. Prioritise access reconciliation, clear recovery paths and human support before acquisition scale. A payment receipt alone is not proof of service-specific active entitlement.
- Jotform rendering returned success for 262498803883068; current search did not list it by name. Form field/terms/ownership and actual public submission remain to be verified, without submitting.
- Square/BAND direct authenticated data unavailable in current tool set; no member-count or payment reconciliation claimed. Do not change contracts to work around missing access.
## Value / cadence
- Monthly regular online clinic, weekly learning task, 48 themes/12 modules, BAND anonymised case discussion, practice log. First month example: observe → design → share → improve. Treat 30–45 min as study, not weekly live attendance.
- Weekly editorial cycle: Monday one-page practice card, midweek question, weekend optional reflection. Proposed: monthly clinic Q&A, searchable index, opt-in anonymised case of the month, new member welcome. Confirm staffing/permissions before new benefits advertised.
- Network: existing CONNECT enquiry builder only; adult representative supplies region/age/category/date/format/venue/purpose and copies text voluntarily; no automatic match or storage. Clinic/overseas collaborations are separately confirmed, may be separate fees.
## Growth model (not forecasts; no fee increases)
| Active paid members | Gross monthly JPY | Monthly gross additions to grow in phase (example) | Priorities |
|---:|---:|---:|---|
| 100 | 330000 | 25 | RBA existing opted-in coach audience, clinic attendees, free samples |
| 300 | 990000 | 55 | Japan regional partner pilots, teacher referral, regular clinic |
| 500 | 1650000 | 80 | club education proposals, multilingual free materials, referral |
| 1000 | 3300000 | 140 | language support pilots, international club leads, partner acquisition |
Model: active_next = active_now + new_paid - cancellations. At 5% monthly churn, 100/300/500/1000 require 5/15/25/50 additions just to stay flat. At 4% qualified visitor-to-paid conversion, 25/55/80/140 additions require 625/1375/2000/3500 qualified visitors. Track actual conversion and churn before spend. Target initial 90-day retention 85%+, 7-day activation 75%+, monthly churn <=5%, gross contribution and payback after staff/payment/tax costs. These are targets, not actual metrics. No unsolicited bulk mail; use consented marketing and individual approved outreach.
## Acquisition and retention operations
1. Free practice without login; voluntary webinar/news opt-in separate from membership. Source-tag only non-PII campaign links.
2. New applications: terms and amount disclosed, reconcile Square payment and RBA ID; acknowledgement and status tracking. Send only approved communications.
3. First 7 days: access check, first learning task, BAND invitation via authorised route, next clinic date when confirmed.
4. Weekly learn/apply/reflect; after inactivity a consented check-in, never change access by engagement score.
5. Monthly dashboard: qualified visits, application starts/submits, confirmed payments, access granted, time-to-access, first task, active members, churn, net revenue; aggregate only. Review by channel and language.
6. Global pilot: English landing now states actual Japanese delivery. Add English captions/materials and language support only after budget, staffing and rights approval; do not imply bilingual teaching for all members.
## Release gates
- Validate source links, mobile layout at 320/375/390/768/desktop, keyboard focus, zoom, form labels, member routing and absence of duplicate payment. CI on exact integrated commit, then one authorised preview checkpoint per DEPLOYMENT.md. Release only after explicit approval.
- Check Square and BAND with authorised access; inspect form terms and status without submitting. If unavailable, flag unverified, no production promotion. Confirm actual monthly clinic staffing/calendar and exact cancellation conditions.
- No auto deployment, production merge, external sending, payment, account grants, claims of confirmed future faculty, or new public photos in this change.

## Production reconciliation 2026-11-30
- Live baseline f5856f2 preserves case lab and member toolkits. Integrated branch #624 retains them and other site releases. Browser inspection confirmed the existing Jotform title, tax-inclusive monthly auto renewal, opt-in and access recovery choices; instructions after form submission direct new applicants to Square. The Square public payment page showed ¥3,300 once or monthly, quantity one, monthly billing and cancellation available. Website now explicitly instructs monthly subscription only. Existing BAND invitation resolves to the named COACH LAB group; earlier customer correspondence confirmed successful payment and group entry. No form submission, purchase, member access grant, or group join performed. Direct authenticated back-office/customer row reconciliation remains unverified; no assumptions about current active subscriptions.
