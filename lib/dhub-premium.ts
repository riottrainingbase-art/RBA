import { programmeSsot } from "./programme-ssot";

// D-HUB COACH LAB PREMIUM — optional add-on tier of D-HUB COACH LAB
// (¥5,980/month, tax included, includes the regular COACH LAB fee).
//
// Selling follows the established D-HUB pattern (type C in the master
// protocol): application form -> Square monthly subscription -> RBA payment
// confirmation -> access granted. Access reconciliation reuses
// dhub_access_requests / dhub_memberships with program_type
// "coach_lab_premium", so the existing admin matching flow applies.
//
// The offer stays closed until the representative has created the dedicated
// application form and the Square subscription product and set the gates
// below. Every missing or malformed setting fails closed, exactly like the
// BACKBONE and RTB payment gates.
export const DHUB_PREMIUM_PROGRAM_TYPE = "coach_lab_premium";
export const DHUB_PREMIUM_PRICE = programmeSsot["dhub"].fees!.premiumMonthly;

export function dhubPremiumApplicationUrl(env: NodeJS.ProcessEnv = process.env): string | null {
  if (env.DHUB_PREMIUM_ENABLED !== "true" || env.DHUB_PREMIUM_SQUARE_READY !== "true") return null;
  try {
    const url = new URL(env.DHUB_PREMIUM_FORM_URL || "");
    // The PREMIUM application form is hosted on Typeform (form ID iCugPAA2,
    // created 2027-01-02) because Jotform/Google Forms were unavailable;
    // the legacy Jotform host stays accepted for the existing D-HUB forms.
    return url.protocol === "https:" && (url.hostname === "form.typeform.com" || url.hostname === "form.jotform.com") ? url.toString() : null;
  } catch {
    return null;
  }
}

export function dhubPremiumOpen(env: NodeJS.ProcessEnv = process.env): boolean {
  return dhubPremiumApplicationUrl(env) !== null;
}
