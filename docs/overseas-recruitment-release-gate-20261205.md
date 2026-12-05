# RBA overseas recruitment — release gate (2026-12-05)
This branch extends the existing four-locale International and Opportunities pages. It does not create a second programme catalogue, alter existing payments or change production.
## Implemented on candidate branch
- Three explicitly tentative programme enquiries: Incheon IYIBS (travel candidate 28–31 Jan; competition dates 29–31 Jan), Penang camp (date pending), Taiwan youth exchange (date pending).
- Shared four-language component; no invented price, deposit, confirmed venue, or registration.
- Official mail enquiry and existing localized contact/calendar links. No automatic acceptance or payment.
## Not yet implemented / required before formal sales
- Confirm organizer, date, host, venue, age/eligibility, capacity, safeguarding, staff, emergency and insurance plan.
- Confirm travel provider and separate contracts; verify applicable legal and consumer disclosure requirements.
- Locate and verify existing interest forms before adding links; use guardian/representative-only consent, privacy terms, no passport/medical collection at initial interest stage.
- Use unique programme, application and payment identifiers; deduplicate existing Jotform submissions. Separate interest, reviewed, approved, deposit paid, balance due, paid, confirmed, cancelled and refunded. Keep history and no customer data in repository.
- Confirm fee and terms in writing. Default proposed deposit: 50% only after programme-specific approval; never override an existing approved fee flow. Use approved live Stripe account and verified event metadata, hosted checkout, idempotent signature-verified webhooks; no billing changes before approval.
- Reconcile Jotform / Stripe / authorized RBA database / Gmail; avoid duplicate emails and duplicate charges. No RTB or unrelated HOMECOURT changes.
- Confirm same-candidate tests, authenticated preview, 4-language visual and mobile checks, links, form submission sandbox, duplicate payment/webhook and refund scenarios. Preview only until explicit production approval.
- Release decision: HOLD. No new price, live payment, external mail or database change is authorized by this branch.
