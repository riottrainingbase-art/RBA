# RTB / RBA brand implementation checkpoint — 2026-12-01

- RTB: Riot Training Base / Human Performance. Basketball Performance is a business line, not a replacement for existing general personal training.
- RBA: basketball education, clinics, camps, international exchange, BACKBONE 3x3, UNITED and D-HUB coach education. Existing fees and membership benefits unchanged.
- Visual source of truth: final editorial monochrome tokens in components/site-brand.module.css (#171917, #f8f8f5, #d9dcd5). RTB uses a typographic brand lockup pending confirmed original RTB logo; no newly fabricated official logo or facility photograph.
- /ja/rtb is a consultation-first public page. Existing RTB individual, team and corporate Jotform routes retained. New membership prices, checkout and dates intentionally not activated until operator, fulfillment capacity, terms, actual price IDs and consent are verified.
- No existing customer billing, RBA payment links, private data, authentication or database changes.
- Before production: run typecheck/build, verify mobile and desktop, test all external forms without submitting customer data, review RTB-specific legal/contract disclosures before selling, verify production project/domain and deploy commit.
- Next release: confirmed pricing/Stripe RTB account mapping, product terms, intake and age-appropriate assessments, access control, coach capacity, separate opt-in for any cross-brand data use. Do not claim MY HOME COURT integration or actual test data until implemented.

## Merchant decision update
Operator approved RBA live merchant for RTB. This supersedes earlier separate Stripe account assumption; use RTB-specific catalog IDs and accounting, not existing RBA payment links. Confirm contract disclosures and tax treatment before public sale. No current Stripe subscriptions modified.
