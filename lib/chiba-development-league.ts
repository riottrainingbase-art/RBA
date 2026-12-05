/** Source: RBA千葉 育成リーグ プレ開催のご案内 (2026-12-05). */
export const chibaDevelopmentLeague = {
  id: "chiba-development-league-2027-01-24",
  title: "RBA千葉 育成リーグ プレ開催",
  path: "/ja/events/chiba-development-league-2027-01-24",
  date: "2027-01-24",
  start: "2027-01-24T09:00:00+09:00",
  end: "2027-01-24T13:00:00+09:00",
  venue: "神崎町立神崎中学校",
  organizers: "RBA千葉・HBC Wolves",
  supervision: "Riot Basketball Academy (RBA)",
  teamFee: 3000,
  divisions: [{ name: "U12", teamsPerGender: 3, format: "5対5", periodMinutes: 6, halftimeMinutes: 5 },
    { name: "U10", teamsPerGender: 3, format: "4対4", periodMinutes: 4, halftimeMinutes: 3 }],
  // No formal application endpoint, payment recipient or settlement policy verified.
  receiptMode: "enquiry-only",
} as const;

export const leagueEnquiryOpen = (now: number) => now < Date.parse(chibaDevelopmentLeague.start);
