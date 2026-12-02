// Authoritative public registration cutoff, shared by all languages and discovery surfaces.
export const NAGO_REGISTRATION_END = "2026-12-21T18:00:00+09:00";
export const NAGO_REGISTRATION_PATH = "/ja/events/okinawa-unify-clinic-2026-12-21#entry";
export function isNagoRegistrationOpen(now=Date.now()){
 return now < Date.parse(NAGO_REGISTRATION_END);
}
