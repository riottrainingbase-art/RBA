# RBA overseas recruitment — release gate (2026-12-05)
Status: HOLD. This is a development candidate, not a production release or authority to take payment.
## Source correction
- IYIBS 2027: the organiser advised on 1 December that the provisional participation and hotel holds were released, with final reconsultation deadline 4 December. RBA agreed to non-participation if not confirmed by that date. A 5 December Gmail search found no subsequent reconfirmation. Keep the event archived as RBA recruitment closed; do not link the legacy IYIBS form or payment. Internal evidence: official correspondence thread https://mail.google.com/mail/u/?authuser=riot.training.base%40gmail.com#all/1a230182c2127df7 . Separate future Korea dialogue from the closed event.
- Penang and Taiwan are planning candidates, not confirmed programmes.
## Implemented on candidate branch
- Four dedicated localized routes, canonical/hreflang metadata, sitemap entry and compact links from existing International and Opportunities pages; shared content and responsive intake UI.
- Free enquiry draft on device, programme allowlist, adult confirmation, prior-enquiry suppression, role/age/count/month and limited optional notes. Explicitly no transmission, persistence, registration or charge; the adult sender uses their email app. No sensitive child data requested.
- Existing IYIBS listing corrected across Japanese calendar and multilingual catalogue; excluded from opportunity discovery.
- Source and functional regression tests wired to the existing Preflight QA. Dedicated four-language pages are included in desktop, mobile, compact and tablet browser checks. Local form interactions verify the closed programme is not selectable, duplicate warning blocks drafting, adult confirmation is required and the draft clears when prior registration is selected; no mail is sent or data submitted by the browser test.
## Production and formal sales gates (not completed)
- Confirm host, dates, eligibility, capacity, venue, supervision, safeguarding, emergency plan, insurance and organiser approval.
- Confirm qualified travel provider, contract boundaries, legal and consumer disclosures; obtain separate written programme fee and cancellation terms.
- Existing forms / data: inventory all previously used Jotform IDs, audit historical submissions and close stale public forms after explicit approval; do not discard data or assume an unused form means zero interest. No new form or production database write made.
- A subsequent secure intake endpoint must use adult consent and programme ID; uniqueness on source submission ID and programme-specific identity, with explicit duplicate and revision handling. Avoid collecting passport or medical data in initial interest.
- Formal registration states: interest, review, approved, deposit paid, balance due, paid, confirmed, cancelled, refunded. Record auditable transitions, quote versions and consent versions, not customer data in Git.
- Default proposed deposit 50% only after programme-specific approval; respect existing approved fee flows. Stripe live payment links, prices, webhook signature validation, idempotency, partial refund and notification outbox must be approved and tested with isolated fixtures.
- Same-candidate TypeScript, source audit, desktop/mobile browser preview, link tests, form submission and payment integration tests; only promote verified artifact after director approval.
- Do not change RTB, unrelated HOMECOURT, existing RBA contracts, Stripe tax or live billing settings. No customer mail, new charges, refunds, public deployment or database mutation in this branch.
