import { AsiaHostingView, type Copy } from "./asia-hosting";

/**
 * India rendering of the Asia hosting layer.
 * Same view and the same evidenced facts as every other language version:
 * the only published rate is the Kanzaki camp's USD 219 / USD 129; everything
 * else is a written quotation, and the conditions (one full advance payment,
 * refund bands, insurance, supervision) are identical across locales.
 * India-specific content is limited to what RBA's record supports: the
 * online shooting clinic run with Ek Bball India on 25 November 2026, and
 * the visa-document support listed in RBA's published hosting menu.
 * No Indian partner, fixed date or India-specific price is promised.
 */
const rizehopeHref = "/international/rizehope-japan-2027";
const kozakiHref = "/events/chiba-development-camp-2027";
const fukuokaHref = "/ja/events/fukuoka-global-youth-cup-2027";
const teamForm = "https://form.jotform.com/263084520901047";

const indiaCopy: Copy = {
  windowsKicker: "HOSTING IN JAPAN / 2027",
  windowsTitle: "Fixed windows your team can plan around",
  windowsLead: "RBA hosts visiting teams in Japan at set windows each year, and builds bespoke exchanges around your own dates. Every window below is a real programme in preparation — its current status is stated on the card, not hidden. For Indian schools, academies and tour operators, the bespoke exchange is usually the right starting point; the fixed windows are the fastest route when your calendar already matches.",
  windows: [
    { date: "27–28 FEB 2027 · SHIBATA, MIYAGI", title: "RIZEHOPE JAPAN 2027", body: "An international U12 exchange festival near Sendai. Overseas teams join a ten-team field; individual overseas players can also join through RBA UNITED, keeping their home club.", status: "Applications close 12 January 2027 · overseas teams by individual written quotation", href: rizehopeHref, cta: "Event details & overseas application" },
    { date: "27–28 MAR 2027 · KOZAKI, CHIBA", title: "Kanzaki Development Camp", body: "A two-day development camp at Kozaki Junior High School Gymnasium, run with HBC Wolves. Training and games shaped around U12/U13 development.", status: "Published international rate: USD 219 for two days / USD 129 for one day (camp only)", href: kozakiHref, cta: "Camp details" },
    { date: "24–25 APR 2027 · FUKUOKA", title: "Fukuoka Global Youth Cup 2027", body: "An eight-team international U13 tournament (players born in 2014). The event was created after an overseas U13 team asked RBA to build a Fukuoka exchange — that is the kind of request this window answers.", status: "Venue being finalised · interest registration open · fees quoted individually in writing", href: fukuokaHref, cta: "Event details (Japanese page)" },
    { date: "29 JUL – 1 AUG 2027 · OKINAWA", title: "Okinawa Summer International Camp", body: "The summer edition of the residential international camp RBA held in Okinawa in December 2026 — joint training and games with Japanese players, in a residential setting.", status: "Priority window · venue confirmation in progress", href: teamForm, cta: "Enquire for your team" },
    { date: "YEAR-ROUND · SENDAI / CHIBA / KOBE / FUKUOKA", title: "Bespoke team exchange", body: "Your dates, your age group. Joint practices, friendly games against Japanese school and club teams at a matched level, RBA coaching clinics and coach education, built around RBA's working bases.", status: "Dates and opponents are confirmed in writing before any commitment", href: teamForm, cta: "Request a team proposal" },
  ],
  proofKicker: "TRACK RECORD",
  proofTitle: "Teams have already come — and RBA has already gone",
  proofLead: "This is not a new offer. It is the record the offer stands on.",
  proof: [
    { date: "HELD · 22–24 DEC 2026 · ITOMAN, OKINAWA", title: "Okinawa International Youth Camp", body: "A residential international camp co-hosted with SPARTANS Taiwan. Players from Taiwan and Korea joined Japanese players for three days of training and games; families booked and paid individually, and overseas households were invited back for RIZEHOPE JAPAN 2027." },
    { date: "DELIVERED · 25 NOV 2026 · ONLINE, INDIA", title: "Online shooting clinic for India", body: "RBA ran an online shooting clinic in partnership with Ek Bball India — the first direct coaching session between RBA and Indian players. The Japan hosting described on this page is the in-person next step." },
    { date: "DELIVERED · MULTIPLE SEASONS · MALAYSIA", title: "Clinics in Penang & Kuala Lumpur", body: "RBA coaches have delivered clinics in Penang and Kuala Lumpur repeatedly, and supported a Penang U15 team's December 2026 tournament campaign with scouting and preparation. Malaysia is RBA's deepest overseas coaching relationship." },
    { date: "IN PREPARATION · JAN–FEB 2027", title: "Hosting now being prepared", body: "An overseas U14 group is hosted by RBA UNITED in Kobe in January 2027, and a Shenzhen junior team's Japan visit follows in February 2027. Both are in active preparation and are described here as scheduled — not as results." },
  ],
  photoAlt: "RBA coaching session with young players in a Japanese gym",
  photoCaption: "RBA coaching in Japan. Photographs on this page are from RBA's own programmes.",
  itinKicker: "SAMPLE ITINERARY",
  itinTitle: "What a five-day hosting stay looks like",
  itinNote: "An example built from RBA's delivered camps. Your programme is designed around your age group, level and dates — this is a starting point, not a fixed tour.",
  days: [
    ["DAY 1", "Arrival in Japan. Transfer to your accommodation, a short orientation with RBA staff, and an early night. No basketball on the arrival day."],
    ["DAY 2", "Morning: RBA coaching clinic (development theme for your age group). Afternoon: joint practice with a Japanese school or club team."],
    ["DAY 3", "Morning: friendly games against matched Japanese opposition. Afternoon: coach exchange session and team reflection."],
    ["DAY 4", "Morning: second clinic or tournament-format games. Afternoon: free time or a regional cultural visit arranged by your travel provider."],
    ["DAY 5", "Closing session, individual feedback for players, and departure."],
  ],
  inclKicker: "WHAT IS INCLUDED",
  inclTitle: "Clear lines, agreed in writing",
  inclHead: "RBA provides (quoted item by item)",
  incl: ["Basketball programme design: training, joint practices, friendly games, tournament organisation", "Opponent matching with Japanese school and club teams at the right age and level", "Venues for the basketball programme, referees and event operations", "RBA coaching, including coach-education sessions for your staff", "Team support written into your quotation, such as venue shuttles and team meals"],
  exclHead: "Your team arranges (never bundled into RBA's price)",
  excl: ["International and domestic flights", "Accommodation, and meals or transport outside the written quotation", "Travel and medical insurance for your party", "Visas and personal expenses"],
  inclNote: "RBA leads the basketball programme and sporting coordination. Travel services are contracted with appropriately registered providers or direct suppliers.",
  safeKicker: "SUPERVISION & SAFETY",
  safeTitle: "What parents and schools ask first — answered up front",
  safe: [
    "Every programme runs under RBA's safeguarding approach for minors: clear roles for RBA staff and your accompanying adults, agreed before the programme starts.",
    "Supervision roles, emergency arrangements and the responsible on-site lead are confirmed in writing for your programme — not left to assumption.",
    "Insurance requirements are clarified in writing before booking; your party's travel and medical insurance stays with your team.",
    "Enquiries are welcome in English, Japanese, Traditional Chinese and Korean. Meal, prayer and other family needs are discussed during planning so they are designed in, not discovered on arrival.",
    "RBA's coaching follows FIBA WABC youth-development standards: age-appropriate load, no early position fixing, and the player — not the result — at the centre.",
  ],
  feeKicker: "FEES",
  feeTitle: "How the price is built",
  feeBody: "There is no bundled travel price and no automatic payment. RBA quotes the basketball programme item by item in writing; travel is quoted and contracted separately by registered providers or direct suppliers. Hosting programmes are confirmed against the written quotation and paid in advance. The one published rate on this page — the Kanzaki camp's USD 219 / USD 129 — is the camp fee only.",
  termsKicker: "DETAILED CONDITIONS",
  termsTitle: "The fine print, stated before you commit",
  termsLead: "These are the standard conditions for RBA's hosting and exchange programmes for overseas teams. Where a specific programme needs different terms, they are agreed in writing in advance and the written agreement governs.",
  terms: [
    ["Payment", "Hosting and exchange fees are paid as one full advance payment of the written quotation total — there is no deposit-and-balance split. Payment is made through the Stripe payment link or invoice issued with the written quotation. A place, a venue and opponents are not reserved until the written terms are accepted and payment is complete."],
    ["Cancellation & refunds", "Counted from the programme's first day: cancelling 8 or more days before returns 100%; 7 to 4 days before returns 50%; from 3 days before to the day itself, in principle no refund. Where the written agreement for a specific programme states different terms, those terms govern."],
    ["How booking works", "Enquiry (free, non-binding) → itemised written quotation from RBA → your written acceptance → payment link or invoice issued → one full advance payment → booking confirmed. No conversation, message or verbal agreement is a booking."],
    ["What the price covers", "RBA's quotation covers the basketball programme only: training, joint practices, friendly games, venues, referees, event operations, and any support items written into the quotation. Flights, accommodation, meals and transport outside the quotation, visas, personal expenses, and your party's travel and medical insurance are arranged and contracted by your team, separately — they are never bundled into RBA's price."],
    ["Insurance", "Your party's travel and medical insurance is arranged by your team. The specific insurance requirements for your programme — cover type and any evidence required — are clarified with you in writing before booking. RBA does not arrange insurance on your behalf and does not include insurance costs in its quotation."],
    ["Supervision & safety process", "Before the programme starts, the following are confirmed in writing: the division of roles between RBA staff and your accompanying adults, the named on-site lead, how head counts are taken, the emergency contact and nearest medical facility, and dietary or allergy information shared in advance. Care of minor players is shared exactly as written; nothing outside the written arrangement is an RBA commitment."],
    ["Opponents & venues", "Opponents and venues are confirmed in writing once age group, level and both sides' agreement are in place; they are not guaranteed at enquiry stage. If a venue or opponent must change for reasons on their side, RBA notifies you in writing promptly and proposes an alternative."],
  ],
  ratesKicker: "FEES & MARKET REFERENCE",
  ratesTitle: "Published fees — and what the market charges",
  ratesLead: "RBA publishes a fixed fee only where one has been decided. Everything else is quoted item by item in writing, so the figure you plan around is the figure in your quotation — not a headline price that changes later.",
  ratesHead: ["Programme", "Published fee / how the fee is set"],
  rates: [
    ["Kanzaki Development Camp · 27–28 Mar 2027", "USD 219 for two days / USD 129 for one day — published international rate, camp fee only"],
    ["RIZEHOPE JAPAN 2027 · overseas teams", "Individual written quotation per team (no single fixed fee) · applications close 12 January 2027"],
    ["Fukuoka Global Youth Cup 2027", "Interest registration open · fee quoted per team in writing"],
    ["Okinawa Summer International Camp · 29 Jul – 1 Aug 2027", "Quoted per team in writing"],
    ["Bespoke team exchange · year-round", "Quoted item by item in writing, based on programme content"],
    ["Individual players via RBA UNITED", "Individual written quotation"],
  ],
  ratesMarketTitle: "Market reference — not RBA prices",
  ratesMarket: "For budgeting context only: a published survey of operator prices (October 2026) puts international youth sports tour land packages — 7 to 12 nights including hotels, meals, ground transport and games — at typically USD 2,500–3,800 per player, and one US operator publishes a Japan basketball tour at USD 3,790 per traveller, land only. Those are other operators' bundled prices, travel included. RBA does not sell travel packages: the basketball programme fee is quoted separately and is only one part of your total trip budget, which also depends on the flights and accommodation your team arranges.",
  ratesNote: "The only US-dollar figures on this page are the published Kanzaki camp rates above. All other amounts and currencies are as stated in your written quotation.",
  faqKicker: "BEFORE YOU ENQUIRE",
  faqTitle: "Questions every visiting team asks",
  faq: [
    ["Can we choose our own dates?", "Yes. Fixed windows are the easiest route, but bespoke exchanges run year-round. Tell us your preferred dates and we will confirm what is realistic in writing."],
    ["Are opponents guaranteed?", "No — and any operator who guarantees them is not being straight with you. Age, level, venue, approvals and both teams' agreement are confirmed first; then the fixtures are fixed in writing."],
    ["We are travelling from India — how do visas and travel work?", "Players and staff travelling on Indian passports need a Japanese visa. RBA issues the Japanese-side documents your group needs for the application — invitation letter and programme documentation — as part of the hosting arrangement. Flights, accommodation and the visa process itself are arranged by your team or your tour operator, so start early; before you book anything, we confirm in writing exactly which documents RBA provides."],
    ["Can RBA come to India instead?", "Yes. RBA coaches deliver clinics across Asia — Taipei, Penang and Kuala Lumpur among them — and the first India session has already run online, with Ek Bball India. A clinic in India is designed and quoted in writing in the same way as hosting; tell us your city and dates in the enquiry."],
    ["Can an individual player join without a team?", "Yes, through RBA UNITED. The player keeps their school or club affiliation, joins a UNITED squad for the event, and goes home to their own team. A Korean player joined this way at the December 2026 Okinawa camp."],
    ["Does an enquiry reserve a place or trigger payment?", "No. Enquiries are free and non-binding. Written terms and your acceptance come before any payment."],
    ["What do you need from us to start?", "Your organisation, country, age group, approximate player and adult numbers, preferred dates and what you want the players to learn. Approximate is fine."],
  ],
  ctaTitle: "Bring your team to Japan",
  ctaBody: "Start with the team proposal form, or use the overseas application form if RIZEHOPE JAPAN 2027 is your window. Enquiries in English are welcome — most Indian partners start with a short message and approximate numbers.",
  ctaTeam: "Request a team proposal",
  ctaEvent: "RIZEHOPE overseas application",
};

export function AsiaHostingIndia() {
  return <AsiaHostingView c={indiaCopy} />;
}
