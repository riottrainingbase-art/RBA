# Malay public language and unified payment release — 2026-12-07

## Implemented scope
12 Malay public information pages: home, about, opportunities, calendar guide, services, payment guide, international, Japan Experience, RIZEHOPE, partners, policies, contact. Existing English, Japanese, Traditional Chinese and Korean pages retain their original routes and checkout behavior. All existing SiteFrame language selectors now include a clearly marked related Malay guide. Malay navigation uses native language labels, explicit English/Japanese detail links, correct HTML/HTTP language metadata and sitemap paths. No automatic translation or claim of parity for member screens, all event pages, journal archive, external forms or payment processor UI. Never present a summary as a complete translation of binding terms.

## Payment cutover
Saga uses existing verified live JPY prices, idempotency, server-side reservation and signed verification. The current manual intake stays active until complete cutover evidence. Existing paid and unpaid customers retain their rights. The new Malay guide does not expose direct Stripe links or charge a free enquiry.

Production HOLD until correct project, verified server-only credentials, signed webhook, complete payment/legacy reconciliation, safe old-session and existing-unpaid continuation, confirmation delivery, price/expiry and concurrency tests and staged artifact verification. Do not change current caps, readiness flags, terms, recurring contracts or old links from this code-only patch. RIZEHOPE international and individual remain eligibility-first; domestic conditional deposit remains under approved terms. Other services require programme-specific audit, not blanket payment enablement.

## QA
New static test checks all 12 Malay routes, link destinations and five-language selector. Local browser audit covers 320/390/768/1440 widths, document language, HTTP Content-Language, no unapproved payment or forms, no horizontal overflow and local image integrity. Follow existing DEPLOYMENT.md. No live charge or production deployment for testing.
