/**
 * Programme SSOT (Single Source of Truth) — Phase 3, step S2.
 *
 * One authoritative record per programme for the facts that were previously
 * re-typed on every page: official name, flow type (F1: A instant payment /
 * B screening & guidance / C continuing membership), dates, venue, audience,
 * fees, deposits, early-bird deadline and cancellation terms.
 *
 * Values are the confirmed figures recorded in the master protocol
 * (RBAホームページ完全プロトコル_決定版_2026-12-02, Appendix B). Do NOT change a
 * price, deposit, deadline or cancellation term here without a recorded
 * decision — pages must follow this file, never the other way round.
 *
 * Migration status (S3): consumers adopt this module programme by programme.
 * tests/programme-ssot.test.mjs cross-checks these values against the
 * existing programme-specific sources so drift fails the test suite.
 */

export type FlowType = "A" | "B" | "C";

export type ProgrammeSsot = {
  id: string;
  officialName: string;
  brand: string;
  flowType: FlowType;
  startDate?: string;
  endDate?: string;
  venue?: string;
  audience?: string;
  /** Fee summary in JPY unless `currency` says otherwise. */
  fees?: Record<string, number>;
  currency?: "JPY" | "USD";
  deposit?: Record<string, number>;
  earlyBirdDeadline?: string; // ISO 8601 with +09:00 offset
  earlyBirdNote?: string;
  cancellation?: string;
  languages: string[];
};

export const programmeSsot: Record<string, ProgrammeSsot> = {
  "sendai-u12-school": {
    id: "sendai-u12-school",
    officialName: "RBA U12スクール（仙台）",
    brand: "CLINIC",
    flowType: "C",
    venue: "仙台市太白区・茂庭台小学校（候補）",
    audience: "小学生（U12）",
    fees: { enrollment: 11500, monthly: 8900 },
    earlyBirdNote: "2026年12月1日以降の新規入会に適用。既存会員の料金は契約に従う。",
    languages: ["ja"],
  },
  "rizehope-2027": {
    id: "rizehope-2027",
    officialName: "RIZEHOPE JAPAN 2027",
    brand: "RIZEHOPE",
    flowType: "B",
    startDate: "2027-02-27",
    endDate: "2027-02-28",
    venue: "柴田町総合体育館（宮城県柴田町）",
    audience: "U12（国内・海外チーム／個人）",
    fees: { teamTotal: 66000, individualEarlyBird: 22000, individualRegular: 24800 },
    deposit: { team: 33000, individualEarlyBird: 11000, individualRegular: 12400 },
    earlyBirdDeadline: "2026-12-07T00:00:00+09:00",
    languages: ["ja", "en", "zh-tw", "zh-cn", "ko"],
  },
  "saga-winter-2026": {
    id: "saga-winter-2026",
    officialName: "佐賀 WINTER CLINIC 2026",
    brand: "CLINIC",
    flowType: "B",
    startDate: "2026-12-28",
    endDate: "2026-12-29",
    venue: "12/28 佐賀市内（会場詳細は申込者へ案内）／12/29 北陵高等学校 体育館",
    audience: "小学生・中学生（男女）",
    fees: {
      am: 5500, pm: 5500, evening: 4400, daytime: 9900, full: 12100,
      day2am: 5500, day2pm: 5500, day2full: 9900, bothdaytime: 18700, bothfull: 20900,
    },
    earlyBirdDeadline: "2026-12-21T00:00:00+09:00",
    earlyBirdNote: "早割は全プラン一律 −1,000円（コード SAGA1000）。",
    cancellation: "12/20まで100%返金・12/21〜24は50%・12/25以降は原則返金なし。主催者都合は全額返金または振替。",
    languages: ["ja"],
  },
  "dhub": {
    id: "dhub",
    officialName: "D-HUB（COACH LAB / PLAYERS）",
    brand: "D-HUB",
    flowType: "C",
    audience: "指導者（COACH LAB）／選手（PLAYERS）",
    fees: { monthly: 3300, premiumMonthly: 5980 },
    earlyBirdNote: "毎週火曜20:00〜21:30に開催。開始・開催の案内は毎月行う（開始日は固定しない）。PREMIUM ¥5,980（税込・通常会費を含む総額）は販売ゲート（lib/dhub-premium.ts、既定OFF）設定時のみ受付。",
    languages: ["ja", "en", "zh-tw", "zh-cn", "ko"],
  },
  "homecourt-plus": {
    id: "homecourt-plus",
    officialName: "HOMECOURT PLUS",
    brand: "MY HOME COURT",
    flowType: "C",
    fees: { monthly: 3300 },
    languages: ["ja", "en", "zh-tw", "zh-cn", "ko"],
  },
  "gream-sendai-trial": {
    id: "gream-sendai-trial",
    officialName: "GREAM仙台 体験会",
    brand: "GREAM",
    flowType: "A",
    venue: "仙台市太白区内体育館",
    audience: "新小6〜新中2（男女）・各日定員約10名",
    fees: { perSession: 1500 },
    earlyBirdNote: "2026年12月は木曜開催（12/3・12/10・12/17・12/24、18:00〜19:30）。",
    languages: ["ja"],
  },
  "okinawa-december-camp": {
    id: "okinawa-december-camp",
    officialName: "International Youth Basketball Camp in Okinawa 2026",
    brand: "CAMP",
    flowType: "A",
    startDate: "2026-12-22",
    endDate: "2026-12-24",
    audience: "7〜18歳",
    fees: { residentDay: 27500, residentStay: 39600, nonResidentDay: 30250, nonResidentStay: 43560 },
    earlyBirdNote: "海外参加は宿泊 $360／通い $240（早割。定価は宿泊 $450／通い $300で、詳細ページに併記）。2名割引 $324／$216 は決済導線が未整備。",
    languages: ["ja", "en", "zh-tw", "zh-cn", "ko"],
  },
  "backbone-chiba-2027": {
    id: "backbone-chiba-2027",
    officialName: "BACKBONE CHIBA 2027 ROUND 1",
    brand: "BACKBONE",
    flowType: "A",
    startDate: "2027-02-21",
    endDate: "2027-02-21",
    venue: "神崎町立神崎中学校体育館",
    audience: "小1〜中3（男女）・個人参加・定員60名",
    fees: { full: 6600 },
    earlyBirdNote: "2026年12月3日代表承認の参加費（税込）・定員60名。決済公開は本番検証完了までOFF。",
    languages: ["ja"],
  },
  "chiba-camp-2027": {
    id: "chiba-camp-2027",
    officialName: "千葉・神崎 育成キャンプ 2027",
    brand: "CAMP",
    flowType: "A",
    startDate: "2027-03-27",
    endDate: "2027-03-28",
    venue: "千葉県神崎町",
    audience: "U12・U15（男女）",
    fees: { twoDays: 24200, oneDay: 14300 },
    earlyBirdNote: "海外参加は2日 USD 219／1日 USD 129（キャンプ費のみ）。",
    languages: ["ja", "en", "zh-tw", "zh-cn", "ko"],
  },
  "aichi-2027": {
    id: "aichi-2027",
    officialName: "愛知・豊田 1DAYクリニック",
    brand: "CLINIC",
    flowType: "A",
    startDate: "2027-02-23",
    endDate: "2027-02-23",
    venue: "愛知県豊田市（会場後日案内）",
    audience: "U12・U15・定員50名",
    fees: { halfEarly: 6600, fullEarly: 11000, halfRegular: 7700, fullRegular: 13200 },
    earlyBirdDeadline: "2027-02-01T00:00:00+09:00",
    languages: ["ja"],
  },
};

export function getProgrammeSsot(id: string): ProgrammeSsot | undefined {
  return programmeSsot[id];
}

/**
 * S4 — automatic lifecycle control. Derives the display lifecycle from the
 * SSOT dates so finished events and expired early-bird offers switch without
 * manual page edits.
 */
export function deriveProgrammeLifecycle(
  p: ProgrammeSsot,
  now: Date = new Date(),
): { ended: boolean; earlyBirdOpen: boolean } {
  const ended = p.endDate ? now.getTime() >= Date.parse(`${p.endDate}T00:00:00+09:00`) + 86_400_000 : false;
  const earlyBirdOpen = !ended && p.earlyBirdDeadline ? now.getTime() < Date.parse(p.earlyBirdDeadline) : false;
  return { ended, earlyBirdOpen };
}

export function formatJPY(amount: number): string {
  return `¥${amount.toLocaleString("ja-JP")}`;
}
