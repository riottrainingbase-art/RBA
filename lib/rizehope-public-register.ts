// Public-only curated register. No DB credentials, writes, personal data or direct payment access.
export type PublicTeamReview = {
  key: string; name: string; country: string; region: string;
  accepted: boolean; publicationApproved: boolean; withdrawn: boolean;
};
export type PublicSnapshot = {
  checkedAt: string; maxTeams: number; reviewing: number; accepted: number;
  teams: readonly PublicTeamReview[];
};
export const RIZEHOPE_CUTOFF = "2027-02-27T00:00:00+09:00";
export const REGISTER_MAX_AGE_MS = 48 * 60 * 60 * 1000;
// Only aggregate data and authorized public organization profiles may be committed.
// Private source IDs, roster, consent evidence and contact information stay in restricted records.
const reviewedSnapshot: PublicSnapshot = {
  checkedAt: "2026-12-10T01:05:00+09:00",
  maxTeams: 10, reviewing: 2, accepted: 0,
  teams: [],
};
const clean = (value: string) => typeof value === "string" && value.trim().length > 0;
export function registrationOpen(now: number): boolean {
  return Number.isFinite(now) && now < Date.parse(RIZEHOPE_CUTOFF);
}
export function publicRegister(snapshot: PublicSnapshot, now: number) {
  const stamp = Date.parse(snapshot.checkedAt);
  const capValid = Number.isInteger(snapshot.maxTeams) && snapshot.maxTeams > 0 && snapshot.maxTeams <= 10;
  const countValid = [snapshot.reviewing, snapshot.accepted].every(n => Number.isInteger(n) && n >= 0);
  const fresh = Number.isFinite(now) && Number.isFinite(stamp) && now >= stamp && now - stamp <= REGISTER_MAX_AGE_MS;
  const valid = capValid && countValid && snapshot.accepted + snapshot.reviewing <= snapshot.maxTeams;
  const counts = fresh && valid ? { reviewing: snapshot.reviewing, accepted: snapshot.accepted } : null;
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const row of snapshot.teams) {
    if (seen.has(row.key)) duplicates.add(row.key);
    seen.add(row.key);
  }
  const eligible = snapshot.teams.filter(row =>
    clean(row.key) && clean(row.name) && clean(row.country) && clean(row.region) &&
    row.accepted === true && row.publicationApproved === true && row.withdrawn === false &&
    !duplicates.has(row.key)
  );
  // Omit all names when aggregate verification is missing, stale or contradictory.
  const teams = counts && eligible.length <= counts.accepted
    ? eligible.map(({name, country, region}) => ({name, country, region})) : [];
  return { checkedAt: snapshot.checkedAt, maxTeams: capValid ? snapshot.maxTeams : null, counts, teams };
}
export function getRizehopePublicRegister(now: number) {
  return publicRegister(reviewedSnapshot, now);
}
