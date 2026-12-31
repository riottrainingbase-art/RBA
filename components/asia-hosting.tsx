import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Locale } from "./site-frame";
import styles from "./asia-hosting.module.css";

/**
 * Asia hosting layer for the international hub.
 * Facts are limited to RBA's evidenced record and decided/public prices:
 * - Okinawa International Youth Camp was held 22–24 Dec 2026 (Taiwan, Korea, Japan).
 * - Clinics delivered in Penang and Kuala Lumpur, multiple times.
 * - Overseas U14 (Kobe, Jan 2027) and a Shenzhen visit (Feb 2027) are in preparation — never shown as delivered.
 * - Only published price shown: Kozaki camp international rate USD 219 / USD 129.
 * - Fukuoka venue is honestly labelled "being finalised"; Okinawa summer is a priority window.
 */
const teamForm = "https://form.jotform.com/263084520901047";
const overseasForm = "https://form.jotform.com/263325036938057";

type Win = { date: string; title: string; body: string; status: string; href: string; cta: string };
type Proof = { date: string; title: string; body: string };
export type Copy = {
  windowsKicker: string; windowsTitle: string; windowsLead: string; windows: Win[];
  proofKicker: string; proofTitle: string; proofLead: string; proof: Proof[]; photoAlt: string; photoCaption: string;
  itinKicker: string; itinTitle: string; itinNote: string; days: [string, string][];
  inclKicker: string; inclTitle: string; inclHead: string; incl: string[]; exclHead: string; excl: string[]; inclNote: string;
  safeKicker: string; safeTitle: string; safe: string[];
  feeKicker: string; feeTitle: string; feeBody: string;
  termsKicker: string; termsTitle: string; termsLead: string; terms: [string, string][];
  ratesKicker: string; ratesTitle: string; ratesLead: string; ratesHead: [string, string]; rates: [string, string][];
  ratesMarketTitle: string; ratesMarket: string; ratesNote: string;
  faqKicker: string; faqTitle: string; faq: [string, string][];
  campKicker?: string; campTitle?: string; campLead?: string; campFaq?: [string, string][];
  campCta?: string; campHref?: string;
  reportCta?: string; reportHref?: string;
  ctaTitle: string; ctaBody: string; ctaTeam: string; ctaEvent: string;
};

const rizehopeHref: Record<Locale, string> = { en: "/international/rizehope-japan-2027", ja: "/ja/international/rizehope-japan-2027", "zh-tw": "/zh-tw/international/rizehope-japan-2027","zh-cn": "/zh-cn/international/rizehope-japan-2027", ko: "/ko/international/rizehope-japan-2027" };
const kozakiHref: Record<Locale, string> = { en: "/events/chiba-development-camp-2027", ja: "/ja/events/chiba-development-camp-2027", "zh-tw": "/zh-tw/camp","zh-cn": "/zh-cn/camp", ko: "/ko/camp" };
const fukuokaHref: Record<Locale, string> = { en: "/ja/events/fukuoka-global-youth-cup-2027", ja: "/ja/events/fukuoka-global-youth-cup-2027", "zh-tw": "/zh-tw/events/fukuoka-global-youth-cup-2027", "zh-cn": "/zh-cn/events/fukuoka-global-youth-cup-2027", ko: "/ja/events/fukuoka-global-youth-cup-2027" };

const copy: Record<Locale, Copy> = {
  en: {
    windowsKicker: "HOSTING IN JAPAN / 2027",
    windowsTitle: "Fixed windows your team can plan around",
    windowsLead: "RBA hosts visiting teams in Japan at set windows each year, and builds bespoke exchanges around your own dates. Every window below is a real programme in preparation — its current status is stated on the card, not hidden.",
    windows: [
      { date: "27–28 FEB 2027 · SHIBATA, MIYAGI", title: "RIZEHOPE JAPAN 2027", body: "An international U12 exchange festival near Sendai. Overseas teams join a ten-team field; individual overseas players can also join through RBA UNITED, keeping their home club.", status: "Applications close 12 January 2027 · overseas teams by individual written quotation", href: rizehopeHref.en, cta: "Event details & overseas application" },
      { date: "27–28 MAR 2027 · KOZAKI, CHIBA", title: "Kanzaki Development Camp", body: "A two-day development camp at Kozaki Junior High School Gymnasium, run with HBC Wolves. Training and games shaped around U12/U13 development.", status: "Published international rate: USD 219 for two days / USD 129 for one day (camp only)", href: kozakiHref.en, cta: "Camp details" },
      { date: "24–25 APR 2027 · FUKUOKA", title: "Fukuoka Global Youth Cup 2027", body: "An eight-team international U13 tournament (players born in 2014). The event was created after an overseas U13 team asked RBA to build a Fukuoka exchange — that is the kind of request this window answers.", status: "Venue being finalised · interest registration open · fees quoted individually in writing", href: fukuokaHref.en, cta: "Event details (Japanese page)" },
      { date: "29 JUL – 1 AUG 2027 · OKINAWA", title: "Okinawa Summer International Camp", body: "The summer edition of the residential international camp RBA held in Okinawa in December 2026 — joint training and games with Japanese players, in a residential setting.", status: "Priority window · venue confirmation in progress", href: teamForm, cta: "Enquire for your team" },
      { date: "YEAR-ROUND · SENDAI / CHIBA / KOBE / FUKUOKA", title: "Bespoke team exchange", body: "Your dates, your age group. Joint practices, friendly games against Japanese school and club teams at a matched level, RBA coaching clinics and coach education, built around RBA's working bases.", status: "Dates and opponents are confirmed in writing before any commitment", href: teamForm, cta: "Request a team proposal" },
    ],
    proofKicker: "TRACK RECORD",
    proofTitle: "Teams have already come — and RBA has already gone",
    proofLead: "This is not a new offer. It is the record the offer stands on.",
    proof: [
      { date: "HELD · 22–24 DEC 2026 · ITOMAN, OKINAWA", title: "Okinawa International Youth Camp", body: "A residential international camp co-hosted with SPARTANS Taiwan. Players from Taiwan and Korea joined Japanese players for three days of training and games; families booked and paid individually, and overseas households were invited back for RIZEHOPE JAPAN 2027." },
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
      ["Can an individual player join without a team?", "Yes, through RBA UNITED. The player keeps their school or club affiliation, joins a UNITED squad for the event, and goes home to their own team. A Korean player joined this way at the December 2026 Okinawa camp."],
      ["Does an enquiry reserve a place or trigger payment?", "No. Enquiries are free and non-binding. Written terms and your acceptance come before any payment."],
      ["What do you need from us to start?", "Your organisation, country, age group, approximate player and adult numbers, preferred dates and what you want the players to learn. Approximate is fine."],
    ],
    campKicker: "OKINAWA SUMMER INTERNATIONAL CAMP 2027",
    campTitle: "Okinawa Summer Camp 2027 — questions & answers",
    campLead: "International players aged around 13–15 are welcome at the Okinawa Summer International Camp 2027 — with a team, or on your own. Registration is not open yet: watch this page for the announcement, or contact RBA now and we will notify you early, before registration opens.",
    campFaq: [
      ["Can I join as an individual international player?", "Yes — individual players from overseas are welcome."],
      ["When will registration open?", "The 2027 Okinawa Summer Camp is still being planned; registration has not opened yet. Details will be announced here as soon as the dates are fixed."],
      ["How much will it cost?", "The price is not set yet; it will be announced together with the dates."],
    ],
    campCta: "Contact RBA for early notice",
    campHref: "#international-contact",
    reportCta: "Read the camp report: Okinawa 2026",
    reportHref: "/international/okinawa-camp-2026",
    ctaTitle: "Bring your team to Japan",
    ctaBody: "Start with the team proposal form, or use the overseas application form if RIZEHOPE JAPAN 2027 is your window. Enquiries in English, Japanese, Traditional Chinese and Korean.",
    ctaTeam: "Request a team proposal",
    ctaEvent: "RIZEHOPE overseas application",
  },
  ja: {
    windowsKicker: "訪日ホスティング / 2027",
    windowsTitle: "海外チームが計画を立てられる、確定した受け入れ枠",
    windowsLead: "RBAは毎年、海外チームの受け入れ枠を設け、希望日程に合わせた個別交流も企画します。以下の枠はいずれも準備中の実際のプログラムで、現在の状態をカード上に明記しています。",
    windows: [
      { date: "2027年2月27–28日 · 宮城・柴田町", title: "RIZEHOPE JAPAN 2027", body: "仙台近郊で開くU12の国際交流フェスティバル。全10チームの枠に海外チームも参加できます。個人の海外選手は、所属クラブを変えずにRBA UNITEDから参加できます。", status: "申込締切：2027年1月12日 · 海外チームは個別の書面見積もり", href: rizehopeHref.ja, cta: "大会詳細と海外申込" },
      { date: "2027年3月27–28日 · 千葉・神崎町", title: "神崎ディベロップメントキャンプ", body: "神崎中学校体育館で、HBC Wolvesと共同開催する2日間の育成キャンプ。U12・U13の育成課題に合わせた練習と試合を行います。", status: "海外参加費（公表価格）：2日間 USD 219 ／ 1日 USD 129（キャンプ費のみ）", href: kozakiHref.ja, cta: "キャンプ詳細" },
      { date: "2027年4月24–25日 · 福岡", title: "Fukuoka Global Youth Cup 2027", body: "8チーム制のU13（2014年生まれ中心）国際大会。海外のU13チームから「福岡で交流の場をつくってほしい」という相談を受けて生まれた大会です。", status: "会場は最終調整中 · 意向登録受付中 · 参加費は個別に書面見積もり", href: fukuokaHref.ja, cta: "大会詳細" },
      { date: "2027年7月29日–8月1日 · 沖縄", title: "沖縄サマー国際キャンプ", body: "2026年12月に沖縄で開催した国際キャンプの夏版。合宿形式で、日本の選手との合同練習と試合を行います。", status: "優先日程として提示 · 会場確認中", href: teamForm, cta: "チームとして相談する" },
      { date: "通年 · 仙台／神崎／神戸／福岡", title: "個別のチーム交流", body: "日程も年代も、チームに合わせて。日本の学校・クラブチームとの合同練習や交流試合、RBAのクリニック、指導者研修を、RBAの活動拠点を軸に組み立てます。", status: "日程と対戦相手は、確約前に書面で確認します", href: teamForm, cta: "チーム企画を相談する" },
    ],
    proofKicker: "実績",
    proofTitle: "海外チームは、すでに来ています。RBAも、すでに行っています。",
    proofLead: "新しい提案ではありません。この実績の上に立つ提案です。",
    proof: [
      { date: "開催済み · 2026年12月22–24日 · 沖縄・糸満", title: "沖縄国際ユースキャンプ", body: "SPARTANS（台湾）と共同開催した合宿型の国際キャンプ。台湾と韓国の選手が日本の選手と3日間、練習と試合を行いました。参加家庭は個別に申し込み・決済し、海外の参加家庭にはRIZEHOPE JAPAN 2027への招待も送っています。" },
      { date: "実施済み · 複数シーズン · マレーシア", title: "ペナンとクアラルンプールのクリニック", body: "RBAの指導者はペナンとクアラルンプールで繰り返しクリニックを実施し、2026年12月にはペナンU15チームの大会に向けたスカウティングと準備を支援しました。マレーシアはRBAにとって最も深い海外指導の関係です。" },
      { date: "準備中 · 2027年1–2月", title: "現在準備中の受け入れ", body: "2027年1月に海外U14チームを神戸でRBA UNITEDが受け入れ、2月には深圳のジュニアチームの訪日を予定しています。いずれも準備中の案件であり、実績ではなく予定として記載しています。" },
    ],
    photoAlt: "日本の体育館で若い選手を指導するRBAのコーチングセッション",
    photoCaption: "RBAの実際のプログラムから。本ページの写真はすべてRBA自身の活動のものです。",
    itinKicker: "日程の例",
    itinTitle: "5日間の受け入れは、こうなります",
    itinNote: "実施済みキャンプをもとにした一例です。実際の内容は年代・競技レベル・日程に合わせて設計します。固定のツアー商品ではありません。",
    days: [
      ["1日目", "日本到着。宿泊先へ移動し、RBAスタッフによる短いオリエンテーション。初日はバスケットボールをしません。"],
      ["2日目", "午前：年代に合わせた育成テーマのRBAクリニック。午後：日本の学校・クラブチームとの合同練習。"],
      ["3日目", "午前：レベルを合わせた日本のチームとの交流試合。午後：指導者同士の学び合いとチームの振り返り。"],
      ["4日目", "午前：第2のクリニック、または大会形式の試合。午後：自由時間、または旅行会社が手配する地域文化体験。"],
      ["5日目", "クロージングセッションと選手への個別フィードバック。その後、出発。"],
    ],
    inclKicker: "含まれるもの",
    inclTitle: "線引きは、書面で明確に",
    inclHead: "RBAが提供するもの（項目ごとに書面見積もり）",
    incl: ["バスケットボールのプログラム設計：練習、合同練習、交流試合、大会運営", "年代とレベルに合った日本の学校・クラブチームとの対戦調整", "プログラムで使う会場、審判、大会運営", "RBAのコーチング（貴チーム指導者向けの研修を含む）", "見積もりに明記したチーム支援（会場送迎、チームの食事など）"],
    exclHead: "貴チームが手配するもの（RBAの価格には含まれません）",
    excl: ["国際線・国内線の航空券", "宿泊、および見積もりに含まれない食事・移動", "貴チームの旅行保険・医療保険", "査証と個人的な費用"],
    inclNote: "RBAが担うのはバスケットボールのプログラムと競技面の調整です。旅行サービスは、登録事業者または提供元と直接契約いただきます。",
    safeKicker: "引率と安全",
    safeTitle: "保護者と学校が最初に聞くことに、先に答えます",
    safe: [
      "すべてのプログラムは、未成年を守るRBAの方針のもとで運営します。RBAスタッフと貴チームの引率者の役割は、開始前に明確にします。",
      "引率体制、緊急時の対応、当日の責任者は、プログラムごとに書面で確認します。推測に任せません。",
      "保険の要件は予約前に書面で整理します。旅行・医療保険は貴チーム側でご用意ください。",
      "お問い合わせは日本語・英語・繁體中文・韓国語で受け付けます。食事や礼拝などご家庭の事情は、計画段階で伺い、到着後に困らないよう設計に組み込みます。",
      "RBAのコーチングはFIBA WABCの育成基準に沿います。年代に合った負荷、早すぎるポジション固定の回避、そして結果より選手を中心に置くこと。",
    ],
    feeKicker: "費用",
    feeTitle: "価格の組み立て方",
    feeBody: "旅行と一体のセット価格も、自動決済もありません。RBAはバスケットボールのプログラムを項目ごとに書面で見積もり、旅行は登録事業者等が別途見積もり・契約します。ホスティングは書面見積もりの確認をもって確定し、前金でお支払いいただきます。本ページで公表している唯一の価格、神崎キャンプの USD 219／129 はキャンプ費のみです。",
    termsKicker: "詳細条件",
    termsTitle: "条件の細部まで、申し込む前に明示します",
    termsLead: "海外チーム向けホスティング・交流プログラムの標準条件です。個別のプログラムで異なる条件が必要な場合は、事前に書面で取り決め、その書面が優先します。",
    terms: [
      ["お支払い", "ホスティング・交流の費用は、書面見積もりの総額を一括で前払いいただきます（前金一括／分割払い・残金の仕組みはありません）。お支払いは、書面見積もりとともに発行するStripe決済リンクまたは請求書から行います。書面条件への承諾とお支払いの完了までは、参加枠・会場・対戦相手は確保されません。"],
      ["取消と返金", "プログラム初日を基準に計算します。開始8日前までの取消は全額返金、7〜4日前は50%、3日前から当日は原則として返金いたしません。個別プログラムの書面契約に別の定めがある場合は、そちらが優先します。"],
      ["予約の流れ", "お問い合わせ（無料・拘束力なし）→ RBAが項目ごとの書面見積もりを提示 → 貴チームの書面による承諾 → 決済リンクまたは請求書の発行 → 一括前金の支払い → 予約確定。口頭やメッセージでのやり取りは、予約にはなりません。"],
      ["価格に含まれる範囲", "RBAの見積もりが対象とするのはバスケットボールのプログラムのみです。練習、合同練習、交流試合、会場、審判、大会運営、そして見積もりに明記した支援項目が含まれます。航空券、宿泊、見積もり外の食事・移動、査証、個人的費用、貴チームの旅行・医療保険は、貴チームが別途手配・契約するもので、RBAの価格には含まれません。"],
      ["保険", "参加者の旅行保険・医療保険は貴チームでご用意ください。当該プログラムに必要な保険の要件（種類や証明の要否）は、予約前に書面で確認します。RBAが保険を代行手配することはなく、保険料を見積もりに含めることもありません。"],
      ["引率と安全の進め方", "プログラム開始前に、次を書面で確認します。RBAスタッフと貴チーム引率者の役割分担、当日の責任者、人数確認の方法、緊急連絡先と最寄りの医療機関、食事・アレルギー情報の事前共有。未成年選手の見守りは、その書面の分担どおりに行います。書面にない事項は、RBAの約束には含まれません。"],
      ["対戦相手と会場", "対戦相手と会場は、年代・競技レベル・双方の同意がそろった段階で書面で確定します。お問い合わせの段階では保証いたしません。会場側・相手側の事情で変更が必要になった場合は、速やかに書面で連絡し、代替案を提示します。"],
    ],
    ratesKicker: "費用と相場",
    ratesTitle: "公表している費用と、市場の相場",
    ratesLead: "RBAが定額を公表するのは、価格が決定しているものだけです。それ以外は項目ごとに書面で見積もり、計画の拠り所になるのは後から変わる見出し価格ではなく、見積もりの金額そのものです。",
    ratesHead: ["プログラム", "公表価格／費用の決め方"],
    rates: [
      ["神崎ディベロップメントキャンプ · 2027年3月27–28日", "2日間 USD 219 ／ 1日 USD 129 — 公表済みの海外参加費（キャンプ費のみ）"],
      ["RIZEHOPE JAPAN 2027 · 海外チーム", "チームごとの個別書面見積もり（統一の定額はありません）· 申込締切 2027年1月12日"],
      ["Fukuoka Global Youth Cup 2027", "意向登録受付中 · 費用はチームごとに書面見積もり"],
      ["沖縄サマー国際キャンプ · 2027年7月29日–8月1日", "チームごとに書面見積もり"],
      ["個別のチーム交流 · 通年", "プログラム内容に基づき、項目ごとに書面見積もり"],
      ["個人選手（RBA UNITED経由）", "個人ごとの書面見積もり"],
    ],
    ratesMarketTitle: "相場の参考 — RBAの価格ではありません",
    ratesMarket: "予算計画の参考としてのみ掲示します。事業者の公表価格をまとめた調査（2026年10月）では、国際的な青少年スポーツツアーの陸上パッケージ（7〜12泊、宿泊・食事・現地移動・試合を含む）は選手1人あたり概ね USD 2,500–3,800 で、米国のある事業者は日本バスケットボールツアーを参加者1人あたり USD 3,790（陸上部分のみ）と公表しています。これらはいずれも旅行込みの他事業者のセット価格です。RBAは旅行パッケージを販売しません。バスケットボールプログラムの費用は別途見積もりとなり、貴チームが手配する航空券と宿泊を含めた総予算の一部にすぎません。",
    ratesNote: "本ページに記載する米ドル金額は、上記の神崎キャンプ公表価格のみです。その他の金額と通貨は、書面見積もりの記載どおりです。",
    faqKicker: "相談の前に",
    faqTitle: "訪日チームから必ず聞かれること",
    faq: [
      ["日程は自分たちで選べますか？", "はい。確定枠が最も進めやすい形ですが、個別交流は通年で対応します。希望日程をお知らせいただければ、実現できる内容を書面で確認します。"],
      ["対戦相手は保証されますか？", "されません。保証すると言う事業者がいたら、注意してください。年代、レベル、会場、必要な承認、双方の同意を確認したうえで、試合を書面で確定します。"],
      ["チームでなく、個人選手だけでも参加できますか？", "RBA UNITEDから参加できます。所属する学校やクラブはそのままに、大会の間だけUNITEDのチームでプレーし、終われば自分のチームに戻ります。2026年12月の沖縄キャンプでは、韓国の選手がこの形で参加しました。"],
      ["相談すると予約や支払いが発生しますか？", "しません。相談は無料で、拘束力もありません。書面の条件確認と貴チームの承諾が、お支払いに先立ちます。"],
      ["最初に何を伝えればいいですか？", "団体名、国、年代、おおよその選手・引率者数、希望日程、選手に学んでほしいこと。概数で構いません。"],
    ],
    ctaTitle: "チームで、日本へ",
    ctaBody: "まずはチーム企画の相談フォームから。RIZEHOPE JAPAN 2027が目的地なら、海外申込フォームをお使いください。日本語・英語・繁體中文・韓国語で相談できます。",
    ctaTeam: "チーム企画を相談する",
    ctaEvent: "RIZEHOPE 海外申込フォーム",
  },
  "zh-tw": {
    windowsKicker: "赴日接待 / 2027",
    windowsTitle: "球隊可以據此規劃的確定時段",
    windowsLead: "RBA每年設有海外球隊赴日接待時段，也能依您的日期規劃客製交流。以下每一項都是正在籌備的真實活動，目前狀態直接寫在卡片上，不隱藏。",
    windows: [
      { date: "2027年2月27–28日 · 宮城縣柴田町", title: "RIZEHOPE JAPAN 2027", body: "在仙台近郊舉行的U12國際交流節。全場10支球隊，海外球隊可以參加；海外個人球員也能保留原屬球會，透過RBA UNITED參賽。", status: "報名截止：2027年1月12日 · 海外球隊以個別書面報價為準", href: rizehopeHref["zh-tw"], cta: "活動詳情與海外申請" },
      { date: "2027年3月27–28日 · 千葉縣神崎町", title: "神崎培育訓練營", body: "在神崎中學體育館與HBC Wolves共同舉辦的兩日培育營。依U12、U13的成長課題設計訓練與比賽。", status: "已公布的國際參加費：兩日 USD 219 ／ 單日 USD 129（僅訓練營費用）", href: kozakiHref["zh-tw"], cta: "訓練營詳情" },
      { date: "2027年4月24–25日 · 福岡", title: "Fukuoka Global Youth Cup 2027", body: "8支球隊的U13（以2014年出生為中心）國際賽事。這項比賽源自一支海外U13球隊的請求——希望RBA為他們在福岡打造交流的舞台。", status: "場地最終確認中 · 開放意向登記 · 費用以個別書面報價為準", href: fukuokaHref["zh-tw"], cta: "活動詳情與意願登記" },
      { date: "2027年7月29日–8月1日 · 沖繩", title: "沖繩夏季國際訓練營", body: "2026年12月在沖繩舉辦的國際訓練營的夏季版。住宿型活動，與日本球員共同訓練與比賽。", status: "優先時段 · 場地確認中", href: teamForm, cta: "為您的球隊洽詢" },
      { date: "全年 · 仙台／神崎／神戶／福岡", title: "客製球隊交流", body: "日期與年齡組別由您決定。以RBA的活動基地為軸，安排與日本學校及球會球隊的共同訓練、友誼賽、RBA訓練課程與教練研習。", status: "日期與對手在任何承諾前以書面確認", href: teamForm, cta: "申請球隊企劃" },
    ],
    proofKicker: "實績",
    proofTitle: "已經有球隊來過——RBA也已經走出去",
    proofLead: "這不是全新的提案，而是提案所站立的實績。",
    proof: [
      { date: "已舉辦 · 2026年12月22–24日 · 沖繩縣糸滿市", title: "沖繩國際青少年訓練營", body: "與台灣SPARTANS共同主辦的住宿型國際訓練營。來自台灣與韓國的球員，與日本球員一起進行三天的訓練與比賽；參加家庭各自報名付款，海外參加家庭也已收到RIZEHOPE JAPAN 2027的邀請。" },
      { date: "已執行 · 多個賽季 · 馬來西亞", title: "檳城與吉隆坡的訓練課程", body: "RBA教練已多次在檳城與吉隆坡授課，並在2026年12月支援檳城U15球隊的比賽備戰與球探分析。馬來西亞是RBA最深厚的海外教練合作關係。" },
      { date: "籌備中 · 2027年1–2月", title: "目前正在籌備的接待", body: "2027年1月，RBA UNITED將在神戶接待海外U14球隊；2月接著有深圳青少年球隊赴日。兩者都在積極籌備中，在此以預定行程記載，而非成果。" },
    ],
    photoAlt: "RBA教練在日本體育館指導年輕球員的訓練",
    photoCaption: "RBA在日本的教練現場。本頁照片均來自RBA自身的活動。",
    itinKicker: "行程範例",
    itinTitle: "五天接待行程是什麼樣子",
    itinNote: "依RBA已執行訓練營編寫的範例。實際內容依年齡組別、程度與日期設計——這是起點，不是固定旅遊商品。",
    days: [
      ["第1天", "抵達日本。前往住宿地點，由RBA工作人員進行簡短說明，早點休息。抵達日不安排籃球活動。"],
      ["第2天", "上午：依年齡組別主題設計的RBA訓練課程。下午：與日本學校或球會球隊共同訓練。"],
      ["第3天", "上午：與程度相符的日本球隊進行友誼賽。下午：教練交流與球隊回顧。"],
      ["第4天", "上午：第二次訓練課程或賽事形式比賽。下午：自由時間，或由您的旅行業者安排的在地文化體驗。"],
      ["第5天", "結業課程、球員個別回饋，之後出發返程。"],
    ],
    inclKicker: "包含內容",
    inclTitle: "清楚的界線，以書面約定",
    inclHead: "RBA提供（逐項書面報價）",
    incl: ["籃球活動設計：訓練、共同訓練、友誼賽與賽事運營", "依年齡與程度媒合日本學校及球會球隊", "籃球活動場地、裁判與賽事運營", "RBA教練指導，包括為貴隊教練安排的研習", "寫入報價的球隊支援，例如場地接駁與球隊餐食"],
    exclHead: "由貴隊安排（不包含在RBA價格內）",
    excl: ["國際與日本國內航班", "住宿，以及報價以外餐食與交通", "貴隊的旅遊與醫療保險", "簽證與個人支出"],
    inclNote: "RBA負責籃球活動與競賽協調。旅遊服務請與具登記資格的業者或直接供應商簽約。",
    safeKicker: "隨隊照護與安全",
    safeTitle: "家長與學校最先問的問題，先在這裡回答",
    safe: [
      "所有活動都在RBA的未成年保護方針下運營。RBA工作人員與貴隊隨行成人的角色，在活動開始前明確約定。",
      "隨隊照護體制、緊急應變與現場負責人，依每個活動以書面確認，不靠假設。",
      "保險要求在預約前以書面釐清；旅遊與醫療保險請由貴隊準備。",
      "洽詢可使用繁體中文、英文、日文與韓文。餐食、禮拜等家庭需求在規劃階段先提出，納入設計，不讓您抵達後才發現問題。",
      "RBA的教練指導依循FIBA WABC青少年發展標準：符合年齡的負荷、不過早固定位置、以球員而非勝負為中心。",
    ],
    feeKicker: "費用",
    feeTitle: "價格如何組成",
    feeBody: "沒有綑綁旅遊的套裝價，也沒有自動付款。RBA逐項以書面報價籃球活動；旅遊由登記業者等另行報價與簽約。赴日接待以書面報價確認後成立，並採預付。本頁唯一公布的價格——神崎訓練營 USD 219／129——僅為訓練營費用。",
    termsKicker: "詳細條件",
    termsTitle: "細節條件，在您承諾之前先寫清楚",
    termsLead: "以下為RBA海外球隊接待與交流活動的標準條件。個別活動若需要不同條件，會事先以書面約定，並以該書面約定為準。",
    terms: [
      ["付款方式", "接待與交流費用，依書面報價總額一次性全額預付，不設訂金加尾款的分段付款。請透過隨書面報價一併發出的Stripe付款連結或帳單付款。在書面條件經您確認接受、且付款完成之前，名額、場地與對手均不作保留。"],
      ["取消與退款", "以活動第一天為基準計算：開始前8天以上取消，全額退款；開始前7至4天，退還50%；開始前3天至當天，原則上不予退款。個別活動的書面協議若有不同約定，以該協議為準。"],
      ["預約流程", "洽詢（免費、不具約束力）→ RBA逐項提出書面報價 → 貴隊書面確認接受 → 發出付款連結或帳單 → 一次性全額付款 → 預約成立。任何口頭溝通或訊息往來，都不構成預約。"],
      ["價格涵蓋範圍", "RBA的報價只涵蓋籃球活動本身：訓練、共同訓練、友誼賽、場地、裁判、賽事運營，以及寫入報價的支援項目。機票、住宿、報價以外的餐食與交通、簽證、個人支出，以及貴隊的旅遊與醫療保險，都由貴隊另行安排與簽約，絕不打包進RBA的價格。"],
      ["保險", "參加者的旅遊與醫療保險由貴隊負責投保。您所參加活動的具體保險要求（保障種類與是否需要證明文件），會在預約前以書面與您確認清楚。RBA不代為投保，也不會把保險費用計入報價。"],
      ["監督與安全流程", "活動開始前，以下事項會以書面確認：RBA工作人員與貴隊隨行成人的分工、現場負責人、集合與清點人數的方式、緊急聯絡人與最近的醫療機構，以及飲食與過敏資訊的事先共享。未成年球員的照護，依書面分工執行；未寫入書面的安排，不屬於RBA的承諾。"],
      ["對手與場地", "對手球隊與場地，在年齡組別、程度與雙方同意都確認後，才以書面確定；洽詢階段不作保證。若因場地或對方因素必須調整，RBA會即時以書面通知，並提出替代方案。"],
    ],
    ratesKicker: "費用與行情",
    ratesTitle: "已公布的費用，與市場行情",
    ratesLead: "RBA只在價格已經決定時公布定額。其餘一律逐項書面報價——您規劃預算的依據，是報價書上的金額，而不是之後會變動的標題價格。",
    ratesHead: ["活動", "已公布費用／費用的決定方式"],
    rates: [
      ["神崎培育訓練營 · 2027年3月27–28日", "兩日 USD 219 ／ 單日 USD 129 —— 已公布的國際參加費（僅訓練營費用）"],
      ["RIZEHOPE JAPAN 2027 · 海外球隊", "依球隊逐項書面報價（不設定額）· 報名截止2027年1月12日"],
      ["Fukuoka Global Youth Cup 2027", "意向登記中 · 費用依球隊書面報價"],
      ["沖繩夏季國際訓練營 · 2027年7月29日–8月1日", "依球隊書面報價"],
      ["客製球隊交流 · 全年", "依活動內容逐項書面報價"],
      ["個人球員（透過RBA UNITED）", "個人書面報價"],
    ],
    ratesMarketTitle: "行情參考 —— 不是RBA的價格",
    ratesMarket: "僅供預算規劃參考：依一份彙整業者公布價格的調查（2026年10月），國際青少年體育旅行的陸地套裝行程（7至12晚，包含住宿、餐食、當地交通與比賽）行情約為每位球員 USD 2,500–3,800；另有一家美國業者公布的日本籃球之旅為每位參加者 USD 3,790（僅陸地部分）。這些都是其他業者含旅遊的打包價格。RBA不銷售旅遊套裝：籃球活動費用另外報價，只是您整體預算的一部分，總預算還取決於貴隊自行安排的機票與住宿等級。",
    ratesNote: "本頁出現的美元金額，只有上方神崎訓練營的已公布價格。其他金額與幣別，以書面報價所載為準。",
    faqKicker: "洽詢之前",
    faqTitle: "每支訪日球隊都會問的問題",
    faq: [
      ["可以自己選日期嗎？", "可以。固定時段最容易安排，但客製交流全年皆可。告訴我們希望的日期，我們會以書面確認可行內容。"],
      ["對手有保證嗎？", "沒有——任何向您保證對手的業者，都不夠坦白。年齡、程度、場地、必要核准與雙方同意先確認，之後比賽才以書面確定。"],
      ["個人球員可以單獨參加嗎？", "可以，透過RBA UNITED。球員保留學校或球會所屬，只在活動期間加入UNITED球隊，結束後回到自己的球隊。2026年12月的沖繩訓練營，就有一位韓國球員以這種方式參加。"],
      ["送出洽詢就會保留名額或產生付款嗎？", "不會。洽詢免費且不具約束力。書面條件與您的接受，永遠在付款之前。"],
      ["開始洽詢需要提供什麼？", "單位、國家、年齡組別、概略的球員與成人人數、希望日期，以及希望球員學到什麼。大概的數字即可。"],
    ],
    campKicker: "沖繩夏季國際訓練營 2027",
    campTitle: "沖繩夏季訓練營 2027——問與答",
    campLead: "約13–15歲的國際球員，歡迎參加沖繩夏季國際訓練營 2027——可以隨球隊參加，也可以個人參加。目前尚未開放報名：請留意本頁的公告，或現在就聯絡RBA，我們會在報名開放前先通知您。",
    campFaq: [
      ["我可以以國際個人球員的身分參加嗎？", "可以——歡迎海外個人球員參加。"],
      ["什麼時候開放報名？", "2027年沖繩夏季訓練營目前仍在規劃中，尚未開放報名。日期一經確定，詳情會立即在本頁公布。"],
      ["費用是多少？", "價格尚未確定，將與日期一同公布。"],
    ],
    campCta: "聯絡RBA，取得優先通知",
    campHref: "#international-contact",
    reportCta: "看紀實：沖繩訓練營 2026",
    reportHref: "/zh-tw/international/okinawa-camp-2026",
    ctaTitle: "帶著球隊，來日本",
    ctaBody: "先從球隊企劃洽詢表單開始；若目的地是RIZEHOPE JAPAN 2027，請使用海外申請表單。可使用繁體中文、英文、日文與韓文洽詢。",
    ctaTeam: "申請球隊企劃",
    ctaEvent: "RIZEHOPE 海外申請表單",
  },"zh-cn": {
    windowsKicker: "赴日接待 / 2027",
    windowsTitle: "球队可以据此规划的确定时段",
    windowsLead: "RBA每年设有海外球队赴日接待时段，也能依您的日期规划客制交流。以下每一项都是正在筹备的真实活动，目前状态直接写在卡片上，不隐藏。",
    windows: [
      { date: "2027年2月27–28日 · 宫城县柴田町", title: "RIZEHOPE JAPAN 2027", body: "在仙台近郊举行的U12国际交流节。全场10支球队，海外球队可以参加；海外个人球员也能保留原属球会，通过RBA UNITED参赛。", status: "报名截止：2027年1月12日 · 海外球队以个别书面报价为准", href: rizehopeHref["zh-cn"], cta: "活动详情与海外申请" },
      { date: "2027年3月27–28日 · 千叶县神崎町", title: "神崎培育训练营", body: "在神崎中学体育馆与HBC Wolves共同举办的两日培育营。依U12、U13的成长课题设计训练与比赛。", status: "已公布的国际参加费：两日 USD 219 ／ 单日 USD 129（仅训练营费用）", href: kozakiHref["zh-cn"], cta: "训练营详情" },
      { date: "2027年4月24–25日 · 福冈", title: "Fukuoka Global Youth Cup 2027", body: "8支球队的U13（以2014年出生为中心）国际赛事。这项比赛源自一支海外U13球队的请求——希望RBA为他们在福冈打造交流的舞台。", status: "场地最终确认中 · 开放意向登记 · 费用以个别书面报价为准", href: fukuokaHref["zh-cn"], cta: "活动详情与意向登记" },
      { date: "2027年7月29日–8月1日 · 冲绳", title: "冲绳夏季国际训练营", body: "2026年12月在冲绳举办的国际训练营的夏季版。住宿型活动，与日本球员共同训练与比赛。", status: "优先时段 · 场地确认中", href: teamForm, cta: "为您的球队咨询" },
      { date: "全年 · 仙台／神崎／神户／福冈", title: "客制球队交流", body: "日期与年龄组别由您决定。以RBA的活动基地为轴，安排与日本学校及球会球队的共同训练、友谊赛、RBA训练课程与教练研习。", status: "日期与对手在任何承诺前以书面确认", href: teamForm, cta: "申请球队企划" },
    ],
    proofKicker: "实绩",
    proofTitle: "已经有球队来过——RBA也已经走出去",
    proofLead: "这不是全新的提案，而是提案所站立的实绩。",
    proof: [
      { date: "已举办 · 2026年12月22–24日 · 冲绳县糸满市", title: "冲绳国际青少年训练营", body: "与台湾SPARTANS共同主办的住宿型国际训练营。来自台湾与韩国的球员，与日本球员一起进行三天的训练与比赛；参加家庭各自报名付款，海外参加家庭也已收到RIZEHOPE JAPAN 2027的邀请。" },
      { date: "已运行 · 多个赛季 · 马来西亚", title: "槟城与吉隆坡的训练课程", body: "RBA教练已多次在槟城与吉隆坡授课，并在2026年12月支持槟城U15球队的比赛备战与球探分析。马来西亚是RBA最深厚的海外教练合作关系。" },
      { date: "筹备中 · 2027年1–2月", title: "目前正在筹备的接待", body: "2027年1月，RBA UNITED将在神户接待海外U14球队；2月接着有深圳青少年球队赴日。两者都在积极筹备中，在此以预定进程记载，而非成果。" },
    ],
    photoAlt: "RBA教练在日本体育馆指导年轻球员的训练",
    photoCaption: "RBA在日本的教练现场。本页照片均来自RBA自身的活动。",
    itinKicker: "进程范例",
    itinTitle: "五天接待进程是什么样子",
    itinNote: "依RBA已运行训练营编写的范例。实际内容依年龄组别、程度与日期设计——这是起点，不是固定旅游商品。",
    days: [
      ["第1天", "抵达日本。前往住宿地点，由RBA工作人员进行简短说明，早点休息。抵达日不安排篮球活动。"],
      ["第2天", "上午：依年龄组别主题设计的RBA训练课程。下午：与日本学校或球会球队共同训练。"],
      ["第3天", "上午：与程度相符的日本球队进行友谊赛。下午：教练交流与球队回顾。"],
      ["第4天", "上午：第二次训练课程或赛事形式比赛。下午：自由时间，或由您的旅行业者安排的在地文化体验。"],
      ["第5天", "结业课程、球员个别回馈，之后出发返程。"],
    ],
    inclKicker: "包含内容",
    inclTitle: "清楚的界线，以书面约定",
    inclHead: "RBA提供（逐项书面报价）",
    incl: ["篮球活动设计：训练、共同训练、友谊赛与赛事运营", "依年龄与程度匹配日本学校及球会球队", "篮球活动场地、裁判与赛事运营", "RBA教练指导，包括为贵队教练安排的研习", "写入报价的球队支持，例如场地接驳与球队餐食"],
    exclHead: "由贵队安排（不包含在RBA价格内）",
    excl: ["国际与日本国内航班", "住宿，以及报价以外餐食与交通", "贵队的旅游与医疗保险", "签证与个人支出"],
    inclNote: "RBA负责篮球活动与竞赛协调。旅游服务请与具登记资格的业者或直接供应商签约。",
    safeKicker: "随队照护与安全",
    safeTitle: "家长与学校最先问的问题，先在这里回答",
    safe: [
      "所有活动都在RBA的未成年保护方针下运营。RBA工作人员与贵队随行成人的角色，在活动开始前明确约定。",
      "随队照护体制、紧急应变与现场负责人，依每个活动以书面确认，不靠假设。",
      "保险要求在预约前以书面厘清；旅游与医疗保险请由贵队准备。",
      "咨询可使用繁体中文、英文、日文与韩文。餐食、礼拜等家庭需求在规划阶段先提出，纳入设计，不让您抵达后才发现问题。",
      "RBA的教练指导依循FIBA WABC青少年发展标准：符合年龄的负荷、不过早固定位置、以球员而非胜负为中心。",
    ],
    feeKicker: "费用",
    feeTitle: "价格如何组成",
    feeBody: "没有捆绑旅游的套装价，也没有自动付款。RBA逐项以书面报价篮球活动；旅游由登记业者等另行报价与签约。赴日接待以书面报价确认后成立，并采预付。本页唯一公布的价格——神崎训练营 USD 219／129——仅为训练营费用。",
    termsKicker: "详细条件",
    termsTitle: "细节条件，在您承诺之前先写清楚",
    termsLead: "以下为RBA海外球队接待与交流活动的标准条件。个别活动若需要不同条件，会事先以书面约定，并以该书面约定为准。",
    terms: [
      ["付款方式", "接待与交流费用，依书面报价总额一次性全额预付，不设订金加尾款的分段付款。请通过随书面报价一并发出的Stripe付款链接或账单付款。在书面条件经您确认接受、且付款完成之前，名额、场地与对手均不作保留。"],
      ["取消与退款", "以活动第一天为基准计算：开始前8天以上取消，全额退款；开始前7至4天，退还50%；开始前3天至当天，原则上不予退款。个别活动的书面协议若有不同约定，以该协议为准。"],
      ["预约流程", "咨询（免费、不具约束力）→ RBA逐项提出书面报价 → 贵队书面确认接受 → 发出付款链接或账单 → 一次性全额付款 → 预约成立。任何口头沟通或消息往来，都不构成预约。"],
      ["价格涵盖范围", "RBA的报价只涵盖篮球活动本身：训练、共同训练、友谊赛、场地、裁判、赛事运营，以及写入报价的支持项目。机票、住宿、报价以外的餐食与交通、签证、个人支出，以及贵队的旅游与医疗保险，都由贵队另行安排与签约，绝不打包进RBA的价格。"],
      ["保险", "参加者的旅游与医疗保险由贵队负责投保。您所参加活动的具体保险要求（保障种类与是否需要证明文档），会在预约前以书面与您确认清楚。RBA不代为投保，也不会把保险费用计入报价。"],
      ["监督与安全流程", "活动开始前，以下事项会以书面确认：RBA工作人员与贵队随行成人的分工、现场负责人、集合与清点人数的方式、紧急联系人与最近的医疗机构，以及饮食与过敏信息的事先共享。未成年球员的照护，依书面分工运行；未写入书面的安排，不属于RBA的承诺。"],
      ["对手与场地", "对手球队与场地，在年龄组别、程度与双方同意都确认后，才以书面确定；咨询阶段不作保证。若因场地或对方因素必须调整，RBA会实时以书面通知，并提出替代方案。"],
    ],
    ratesKicker: "费用与行情",
    ratesTitle: "已公布的费用，与市场行情",
    ratesLead: "RBA只在价格已经决定时公布定额。其余一律逐项书面报价——您规划预算的依据，是报价书上的金额，而不是之后会变动的标题价格。",
    ratesHead: ["活动", "已公布费用／费用的决定方式"],
    rates: [
      ["神崎培育训练营 · 2027年3月27–28日", "两日 USD 219 ／ 单日 USD 129 —— 已公布的国际参加费（仅训练营费用）"],
      ["RIZEHOPE JAPAN 2027 · 海外球队", "依球队逐项书面报价（不设置额）· 报名截止2027年1月12日"],
      ["Fukuoka Global Youth Cup 2027", "意向登记中 · 费用依球队书面报价"],
      ["冲绳夏季国际训练营 · 2027年7月29日–8月1日", "依球队书面报价"],
      ["客制球队交流 · 全年", "依活动内容逐项书面报价"],
      ["个人球员（通过RBA UNITED）", "个人书面报价"],
    ],
    ratesMarketTitle: "行情参考 —— 不是RBA的价格",
    ratesMarket: "仅供预算规划参考：依一份汇整业者公布价格的调查（2026年10月），国际青少年体育旅行的陆地套装进程（7至12晚，包含住宿、餐食、当地交通与比赛）行情约为每位球员 USD 2,500–3,800；另有一家美国业者公布的日本篮球之旅为每位参加者 USD 3,790（仅陆地部分）。这些都是其他业者含旅游的打包价格。RBA不销售旅游套装：篮球活动费用另外报价，只是您整体预算的一部分，总预算还取决于贵队自行安排的机票与住宿等级。",
    ratesNote: "本页出现的美元金额，只有上方神崎训练营的已公布价格。其他金额与币种，以书面报价所载为准。",
    faqKicker: "咨询之前",
    faqTitle: "每支访日球队都会问的问题",
    faq: [
      ["可以自己选日期吗？", "可以。固定时段最容易安排，但客制交流全年皆可。告诉我们希望的日期，我们会以书面确认可行内容。"],
      ["对手有保证吗？", "没有——任何向您保证对手的业者，都不够坦白。年龄、程度、场地、必要核准与双方同意先确认，之后比赛才以书面确定。"],
      ["个人球员可以单独参加吗？", "可以，通过RBA UNITED。球员保留学校或球会所属，只在活动期间加入UNITED球队，结束后回到自己的球队。2026年12月的冲绳训练营，就有一位韩国球员以这种方式参加。"],
      ["送出咨询就会保留名额或产生付款吗？", "不会。咨询免费且不具约束力。书面条件与您的接受，永远在付款之前。"],
      ["开始咨询需要提供什么？", "单位、国家、年龄组别、概略的球员与成人人数、希望日期，以及希望球员学到什么。大概的数字即可。"],
    ],
    campKicker: "冲绳夏季国际训练营 2027",
    campTitle: "冲绳夏季训练营 2027——问与答",
    campLead: "约13–15岁的国际球员，欢迎参加冲绳夏季国际训练营 2027——可以随球队参加，也可以个人参加。目前尚未开放报名：请留意本页的公告，或现在就联系RBA，我们会在报名开放前先通知您。",
    campFaq: [
      ["我可以以国际个人球员的身份参加吗？", "可以——欢迎海外个人球员参加。"],
      ["什么时候开放报名？", "2027年冲绳夏季训练营目前仍在规划中，尚未开放报名。日期一经确定，详情会立即在本页公布。"],
      ["费用是多少？", "价格尚未确定，将与日期一同公布。"],
    ],
    campCta: "联系RBA，取得优先通知",
    campHref: "#international-contact",
    reportCta: "看纪实：冲绳训练营 2026",
    reportHref: "/zh-cn/international/okinawa-camp-2026",
    ctaTitle: "带着球队，来日本",
    ctaBody: "先从球队企划咨询表单开始；若目的地是RIZEHOPE JAPAN 2027，请使用海外申请表单。可使用繁体中文、英文、日文与韩文咨询。",
    ctaTeam: "申请球队企划",
    ctaEvent: "RIZEHOPE 海外申请表单",
  },
  ko: {
    windowsKicker: "일본 방문 호스팅 / 2027",
    windowsTitle: "팀이 일정을 세울 수 있는 확정된 방문 창구",
    windowsLead: "RBA는 매년 해외 팀을 받는 시기를 정해 두고, 희망 일정에 맞춘 맞춤 교류도 기획합니다. 아래 창구는 모두 준비 중인 실제 프로그램이며, 현재 상태는 카드에 그대로 적혀 있습니다.",
    windows: [
      { date: "2027년 2월 27–28일 · 미야기 시바타", title: "RIZEHOPE JAPAN 2027", body: "센다이 인근에서 열리는 U12 국제 교류 페스티벌. 전체 10개 팀에 해외 팀도 참가할 수 있고, 해외 개인 선수는 소속 클럽을 유지한 채 RBA UNITED로 참가할 수 있습니다.", status: "신청 마감: 2027년 1월 12일 · 해외 팀은 개별 서면 견적", href: rizehopeHref.ko, cta: "대회 상세 및 해외 신청" },
      { date: "2027년 3월 27–28일 · 지바 고자키", title: "간자키 디벨롭먼트 캠프", body: "고자키 중학교 체육관에서 HBC Wolves와 함께 여는 이틀간의 육성 캠프. U12·U13의 성장 과제에 맞춘 훈련과 경기를 진행합니다.", status: "공개된 국제 참가비: 2일 USD 219 / 1일 USD 129 (캠프 비용만)", href: kozakiHref.ko, cta: "캠프 상세" },
      { date: "2027년 4월 24–25일 · 후쿠오카", title: "Fukuoka Global Youth Cup 2027", body: "8개 팀이 참가하는 U13(2014년생 중심) 국제 대회. 해외 U13 팀이 \"후쿠오카에 교류의 장을 만들어 달라\"고 요청하면서 시작된 대회입니다.", status: "장소 최종 조정 중 · 참가 의사 등록 접수 중 · 참가비는 개별 서면 견적", href: fukuokaHref.ko, cta: "대회 상세 (일본어 페이지)" },
      { date: "2027년 7월 29일–8월 1일 · 오키나와", title: "오키나와 여름 국제 캠프", body: "2026년 12월 오키나와에서 열린 국제 캠프의 여름 버전. 합숙 형식으로 일본 선수들과 함께 훈련하고 경기합니다.", status: "우선 일정으로 제시 · 장소 확인 중", href: teamForm, cta: "팀 상담하기" },
      { date: "연중 · 센다이 / 고자키 / 고베 / 후쿠오카", title: "맞춤 팀 교류", body: "일정도 연령도 팀에 맞춰서. 일본 학교·클럽 팀과의 합동 훈련과 교류 경기, RBA 클리닉, 코치 교육을 RBA의 활동 거점을 중심으로 설계합니다.", status: "일정과 상대 팀은 확약 전에 서면으로 확인합니다", href: teamForm, cta: "팀 기획 상담" },
    ],
    proofKicker: "실적",
    proofTitle: "해외 팀은 이미 왔습니다. RBA도 이미 갔습니다.",
    proofLead: "새로운 제안이 아닙니다. 이 실적 위에 서는 제안입니다.",
    proof: [
      { date: "개최 완료 · 2026년 12월 22–24일 · 오키나와 이토만", title: "오키나와 국제 유스 캠프", body: "대만 SPARTANS와 공동 주최한 합숙형 국제 캠프. 대만과 한국의 선수가 일본 선수들과 사흘간 훈련과 경기를 함께했습니다. 참가 가정은 개별적으로 신청·결제했고, 해외 참가 가정에는 RIZEHOPE JAPAN 2027 초청도 보냈습니다." },
      { date: "실시 완료 · 여러 시즌 · 말레이시아", title: "피낭과 쿠알라룸푸르 클리닉", body: "RBA 코치는 피낭과 쿠알라룸푸르에서 반복해서 클리닉을 진행했고, 2026년 12월에는 피낭 U15 팀의 대회 준비를 스카우팅과 분석으로 지원했습니다. 말레이시아는 RBA의 가장 깊은 해외 코칭 관계입니다." },
      { date: "준비 중 · 2027년 1–2월", title: "지금 준비 중인 방문 일정", body: "2027년 1월에는 해외 U14 팀을 고베에서 RBA UNITED가 맞이하고, 2월에는 선전 주니어 팀의 일본 방문이 예정되어 있습니다. 모두 준비 중인 일정이며, 실적이 아닌 예정으로 적습니다." },
    ],
    photoAlt: "일본 체육관에서 어린 선수를 지도하는 RBA 코칭 세션",
    photoCaption: "RBA의 실제 프로그램에서. 이 페이지의 사진은 모두 RBA 자체 활동의 것입니다.",
    itinKicker: "일정 예시",
    itinTitle: "5일간의 방문은 이렇게 진행됩니다",
    itinNote: "실제로 진행한 캠프를 바탕으로 한 예시입니다. 실제 내용은 연령, 수준과 일정에 맞춰 설계합니다. 고정된 투어 상품이 아닙니다.",
    days: [
      ["1일차", "일본 도착. 숙소로 이동하고 RBA 스태프와 짧은 오리엔테이션. 도착일에는 농구를 하지 않습니다."],
      ["2일차", "오전: 연령에 맞춘 육성 주제의 RBA 클리닉. 오후: 일본 학교·클럽 팀과 합동 훈련."],
      ["3일차", "오전: 수준을 맞춘 일본 팀과의 교류 경기. 오후: 코치 교류 세션과 팀 리뷰."],
      ["4일차", "오전: 두 번째 클리닉 또는 대회 형식의 경기. 오후: 자유 시간, 또는 여행 사업자가 준비하는 지역 문화 체험."],
      ["5일차", "마무리 세션과 선수 개별 피드백. 이후 출발."],
    ],
    inclKicker: "포함 내용",
    inclTitle: "경계는 서면으로 명확하게",
    inclHead: "RBA가 제공합니다 (항목별 서면 견적)",
    incl: ["농구 프로그램 설계: 훈련, 합동 훈련, 교류 경기, 대회 운영", "연령과 수준에 맞는 일본 학교·클럽 팀과의 상대 조정", "프로그램에 사용하는 체육관, 심판, 대회 운영", "귀 팀 코치를 위한 교육을 포함한 RBA 코칭", "견적에 명시한 팀 지원 (체육관 이동, 팀 식사 등)"],
    exclHead: "귀 팀이 준비합니다 (RBA 가격에 포함되지 않음)",
    excl: ["국제선·국내선 항공권", "숙소, 그리고 견적에 포함되지 않은 식사와 이동", "귀 팀의 여행·의료 보험", "비자와 개인 비용"],
    inclNote: "RBA는 농구 프로그램과 경기 운영의 조정을 맡습니다. 여행 서비스는 등록 사업자 또는 제공자와 직접 계약합니다.",
    safeKicker: "인솔과 안전",
    safeTitle: "학부모와 학교가 가장 먼저 묻는 것에 먼저 답합니다",
    safe: [
      "모든 프로그램은 미성년자 보호를 위한 RBA 방침 아래 운영됩니다. RBA 스태프와 귀 팀 인솔자의 역할은 시작 전에 명확히 합니다.",
      "인솔 체계, 비상시 대응, 현장 책임자는 프로그램마다 서면으로 확인합니다. 추측에 맡기지 않습니다.",
      "보험 요건은 예약 전에 서면으로 정리합니다. 여행·의료 보험은 귀 팀에서 준비해 주세요.",
      "문의는 한국어, 영어, 일본어, 번체 중국어로 받습니다. 식사나 기도 등 가정의 사정은 계획 단계에서 듣고, 도착 후에 곤란하지 않도록 설계에 반영합니다.",
      "RBA 코칭은 FIBA WABC 육성 기준을 따릅니다. 연령에 맞는 부하, 이른 포지션 고정 방지, 그리고 결과보다 선수를 중심에 두는 것.",
    ],
    feeKicker: "비용",
    feeTitle: "가격이 만들어지는 방식",
    feeBody: "여행과 묶인 세트 가격도, 자동 결제도 없습니다. RBA는 농구 프로그램을 항목별로 서면 견적하고, 여행은 등록 사업자 등이 별도로 견적·계약합니다. 호스팅은 서면 견적 확인으로 확정되며 선불로 결제합니다. 이 페이지에 공개된 유일한 가격인 간자키 캠프 USD 219/129는 캠프 비용만입니다.",
    termsKicker: "상세 조건",
    termsTitle: "조건의 세부까지, 확약 전에 명시합니다",
    termsLead: "해외 팀 호스팅·교류 프로그램의 표준 조건입니다. 개별 프로그램에서 다른 조건이 필요한 경우 사전에 서면으로 정하며, 그 서면이 우선합니다.",
    terms: [
      ["결제", "호스팅·교류 비용은 서면 견적 총액을 한 번에 전액 선불로 결제합니다(선불 일시납, 계약금+잔금 방식은 없습니다). 결제는 서면 견적과 함께 발행하는 Stripe 결제 링크 또는 청구서로 진행합니다. 서면 조건에 대한 승인과 결제가 완료될 때까지 참가 자리, 장소, 상대 팀은 확보되지 않습니다."],
      ["취소와 환불", "프로그램 첫날을 기준으로 계산합니다. 시작 8일 전까지 취소하면 전액 환불, 7~4일 전은 50%, 3일 전부터 당일은 원칙적으로 환불하지 않습니다. 개별 프로그램의 서면 계약에 다른 정함이 있으면 그 계약이 우선합니다."],
      ["예약 절차", "문의(무료, 구속력 없음) → RBA가 항목별 서면 견적을 제시 → 귀 팀의 서면 승인 → 결제 링크 또는 청구서 발행 → 전액 선불 결제 → 예약 확정. 구두나 메시지의 대화는 예약이 되지 않습니다."],
      ["가격에 포함되는 범위", "RBA의 견적이 대상으로 하는 것은 농구 프로그램뿐입니다. 훈련, 합동 훈련, 교류 경기, 장소, 심판, 대회 운영, 그리고 견적에 명시한 지원 항목이 포함됩니다. 항공권, 숙소, 견적에 포함되지 않은 식사와 이동, 비자, 개인 비용, 귀 팀의 여행·의료 보험은 귀 팀이 별도로 준비·계약하며, RBA 가격에는 포함되지 않습니다."],
      ["보험", "참가자의 여행 보험과 의료 보험은 귀 팀에서 준비해 주세요. 해당 프로그램에 필요한 보험 요건(종류와 증빙 필요 여부)은 예약 전에 서면으로 확인합니다. RBA가 보험을 대신 준비하지 않으며, 보험료를 견적에 포함하지도 않습니다."],
      ["인솔과 안전의 진행 방식", "프로그램 시작 전에 다음을 서면으로 확인합니다. RBA 스태프와 귀 팀 인솔자의 역할 분담, 현장 책임자, 인원 확인 방법, 비상 연락처와 가장 가까운 의료기관, 식사·알레르기 정보의 사전 공유. 미성년 선수의 보살핌은 그 서면 분담 그대로 진행합니다. 서면에 없는 사항은 RBA의 약속에 포함되지 않습니다."],
      ["상대 팀과 장소", "상대 팀과 장소는 연령, 수준과 양측의 동의가 갖춰진 단계에서 서면으로 확정합니다. 문의 단계에서는 보장하지 않습니다. 장소 측·상대 측 사정으로 변경이 필요해지면, 신속히 서면으로 알리고 대안을 제시합니다."],
    ],
    ratesKicker: "비용과 시세",
    ratesTitle: "공개된 비용과 시장의 시세",
    ratesLead: "RBA가 정액을 공개하는 것은 가격이 결정된 경우뿐입니다. 그 외에는 항목별로 서면 견적하므로, 계획의 근거가 되는 것은 나중에 바뀌는 대표 가격이 아니라 견적의 금액 그 자체입니다.",
    ratesHead: ["프로그램", "공개 가격 / 비용이 정해지는 방식"],
    rates: [
      ["간자키 디벨롭먼트 캠프 · 2027년 3월 27–28일", "2일 USD 219 / 1일 USD 129 — 공개된 국제 참가비(캠프 비용만)"],
      ["RIZEHOPE JAPAN 2027 · 해외 팀", "팀별 개별 서면 견적(통일된 정액 없음) · 신청 마감 2027년 1월 12일"],
      ["Fukuoka Global Youth Cup 2027", "참가 의사 등록 접수 중 · 비용은 팀별 서면 견적"],
      ["오키나와 여름 국제 캠프 · 2027년 7월 29일–8월 1일", "팀별 서면 견적"],
      ["맞춤 팀 교류 · 연중", "프로그램 내용에 따라 항목별 서면 견적"],
      ["개인 선수(RBA UNITED 경유)", "개인별 서면 견적"],
    ],
    ratesMarketTitle: "시세 참고 — RBA의 가격이 아닙니다",
    ratesMarket: "예산 계획의 참고로만 제시합니다. 사업자의 공개 가격을 정리한 조사(2026년 10월)에 따르면, 국제 청소년 스포츠 투어의 지상 패키지(7~12박, 숙박·식사·현지 이동·경기 포함)는 선수 1인당 대략 USD 2,500–3,800이며, 미국의 한 사업자는 일본 농구 투어를 참가자 1인당 USD 3,790(지상 부분만)로 공개하고 있습니다. 이들은 모두 여행이 포함된 다른 사업자의 세트 가격입니다. RBA는 여행 패키지를 판매하지 않습니다. 농구 프로그램 비용은 별도로 견적되며, 귀 팀이 준비하는 항공권과 숙소를 포함한 전체 예산의 일부일 뿐입니다.",
    ratesNote: "이 페이지에 적힌 미국 달러 금액은 위의 간자키 캠프 공개 가격뿐입니다. 그 밖의 금액과 통화는 서면 견적에 적힌 대로입니다.",
    faqKicker: "문의 전에",
    faqTitle: "방문 팀이 반드시 묻는 것",
    faq: [
      ["날짜를 직접 정할 수 있나요?", "네. 확정 창구가 가장 진행하기 쉽지만, 맞춤 교류는 연중 가능합니다. 희망 날짜를 알려 주시면 가능한 내용을 서면으로 확인합니다."],
      ["상대 팀이 보장되나요?", "보장되지 않습니다. 보장한다고 말하는 사업자가 있다면 주의하세요. 연령, 수준, 장소, 필요한 승인과 양측의 동의를 확인한 뒤 경기를 서면으로 확정합니다."],
      ["팀이 아니라 개인 선수만 참가할 수 있나요?", "RBA UNITED로 참가할 수 있습니다. 소속 학교와 클럽은 그대로 두고, 대회 기간에만 UNITED 팀으로 뛰고 끝나면 자기 팀으로 돌아갑니다. 2026년 12월 오키나와 캠프에서 한국 선수가 이 방식으로 참가했습니다."],
      ["문의하면 예약이나 결제가 발생하나요?", "아니요. 문의는 무료이며 구속력이 없습니다. 서면 조건 확인과 귀 팀의 승인이 결제보다 먼저입니다."],
      ["처음에 무엇을 알려 주면 되나요?", "단체명, 국가, 연령, 대략적인 선수·인솔자 수, 희망 날짜, 선수들이 배우길 원하는 것. 대략적인 숫자면 됩니다."],
    ],
    campKicker: "오키나와 여름 국제 캠프 2027",
    campTitle: "오키나와 여름 캠프 2027 — 질문과 답변",
    campLead: "13~15세 전후의 국제 선수는 오키나와 여름 국제 캠프 2027에 참가할 수 있습니다 — 팀과 함께, 또는 개인으로도 가능합니다. 아직 신청이 시작되지 않았습니다: 이 페이지의 공지를 확인하시거나, 지금 RBA에 연락해 주시면 신청 시작 전에 먼저 알려 드립니다.",
    campFaq: [
      ["해외 개인 선수로 참가할 수 있나요?", "네 — 해외 개인 선수의 참가를 환영합니다."],
      ["신청은 언제 시작되나요?", "2027 오키나와 여름 캠프는 아직 기획 중이며, 신청이 시작되지 않았습니다. 일정이 확정되는 대로 자세한 내용을 이 페이지에 공지합니다."],
      ["비용은 얼마인가요?", "가격은 아직 정해지지 않았으며, 일정과 함께 발표합니다."],
    ],
    campCta: "사전 안내를 받으려면 RBA에 문의하기",
    campHref: "#international-contact",
    ctaTitle: "팀과 함께, 일본으로",
    ctaBody: "먼저 팀 기획 상담 양식으로 시작하세요. 목적지가 RIZEHOPE JAPAN 2027이라면 해외 신청 양식을 사용해 주세요. 한국어, 영어, 일본어, 번체 중국어로 상담할 수 있습니다.",
    ctaTeam: "팀 기획 상담",
    ctaEvent: "RIZEHOPE 해외 신청 양식",
  },
};

export function AsiaHostingView({ c }: { c: Copy }) {
  const ext = (href: string) => href.startsWith("http");
  return (
    <div className={styles.wrap}>
      <section className={`${styles.band} ${styles.bandIvory}`} aria-label={c.windowsKicker}>
        <div className={styles.inner}>
          <p className={styles.kicker}>{c.windowsKicker}</p>
          <h2>{c.windowsTitle}</h2>
          <p className={styles.lead}>{c.windowsLead}</p>
          <div className={styles.grid}>
            {c.windows.map((w) => (
              <article className={styles.card} key={w.title}>
                <p className={styles.date}>{w.date}</p>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
                <p className={styles.status}>{w.status}<br />
                  <a href={w.href} {...(ext(w.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{w.cta} <ArrowRight size={14} /></a>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandDark}`} aria-label={c.proofKicker}>
        <div className={styles.inner}>
          <p className={styles.kicker}>{c.proofKicker}</p>
          <h2>{c.proofTitle}</h2>
          <p className={styles.lead}>{c.proofLead}</p>
          <div className={styles.proof}>
            <figure>
              <Image src="/media/support/clinic-players.jpg" alt={c.photoAlt} width={880} height={660} />
              <figcaption>{c.photoCaption}</figcaption>
            </figure>
            <div className={styles.proofList}>
              {c.proof.map((p) => (
                <article key={p.title}>
                  <p className={styles.date}>{p.date}</p>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandIvory}`} aria-label={c.itinKicker}>
        <div className={styles.inner}>
          <p className={styles.kicker}>{c.itinKicker}</p>
          <h2>{c.itinTitle}</h2>
          <p className={styles.lead}>{c.itinNote}</p>
          <div className={styles.days}>
            {c.days.map(([d, body]) => (
              <div className={styles.day} key={d}><b>{d}</b><p>{body}</p></div>
            ))}
          </div>
          <p className={styles.kicker} style={{ marginTop: 44 }}>{c.inclKicker}</p>
          <h2>{c.inclTitle}</h2>
          <div className={styles.twoCol}>
            <div className={styles.col}><h3>{c.inclHead}</h3><ul>{c.incl.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className={styles.col}><h3>{c.exclHead}</h3><ul>{c.excl.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          <p className={styles.note}>{c.inclNote}</p>
          <p className={styles.kicker} style={{ marginTop: 44 }}>{c.safeKicker}</p>
          <h2>{c.safeTitle}</h2>
          <div className={styles.twoCol}>
            <div className={styles.col}><ul>{c.safe.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div className={styles.col}><h3>{c.feeTitle}</h3><p style={{ fontSize: 14.5, lineHeight: 1.85, margin: 0 }}>{c.feeBody}</p></div>
          </div>
          <p className={styles.kicker} style={{ marginTop: 44 }}>{c.termsKicker}</p>
          <h2>{c.termsTitle}</h2>
          <p className={styles.lead}>{c.termsLead}</p>
          <div className={styles.days}>
            {c.terms.map(([label, body]) => (
              <div className={styles.day} key={label}><b>{label}</b><p>{body}</p></div>
            ))}
          </div>
          <p className={styles.kicker} style={{ marginTop: 44 }}>{c.ratesKicker}</p>
          <h2>{c.ratesTitle}</h2>
          <p className={styles.lead}>{c.ratesLead}</p>
          <div className={styles.tableWrap}>
            <table className={styles.rateTable}>
              <thead><tr><th>{c.ratesHead[0]}</th><th>{c.ratesHead[1]}</th></tr></thead>
              <tbody>
                {c.rates.map(([prog, fee]) => (
                  <tr key={prog}><th scope="row">{prog}</th><td>{fee}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 style={{ marginTop: 28, fontSize: 17 }}>{c.ratesMarketTitle}</h3>
          <p style={{ fontSize: 14.5, lineHeight: 1.85, margin: 0 }}>{c.ratesMarket}</p>
          <p className={styles.note}>{c.ratesNote}</p>
          <p className={styles.kicker} style={{ marginTop: 44 }}>{c.faqKicker}</p>
          <h2>{c.faqTitle}</h2>
          <div className={styles.faq}>
            {c.faq.map(([q, a]) => (
              <details key={q}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
          {c.campFaq && (
            <>
              <p className={styles.kicker} style={{ marginTop: 44 }}>{c.campKicker}</p>
              <h2>{c.campTitle}</h2>
              <p className={styles.lead}>{c.campLead}</p>
              <div className={styles.faq}>
                {c.campFaq.map(([q, a]) => (
                  <details key={q}><summary>{q}</summary><p>{a}</p></details>
                ))}
              </div>
              {c.campCta && c.campHref && (
                <div className={styles.ctaRow}>
                  <a className={styles.ctaGhost} href={c.campHref} {...(ext(c.campHref) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.campCta}<ArrowRight size={17} /></a>
                </div>
              )}
              {c.reportCta && c.reportHref && (
                <div className={styles.ctaRow}>
                  <a className={styles.ctaGhost} href={c.reportHref}>{c.reportCta}<ArrowRight size={17} /></a>
                </div>
              )}
            </>
          )}
          <h2 style={{ marginTop: 44 }}>{c.ctaTitle}</h2>
          <p className={styles.lead}>{c.ctaBody}</p>
          <div className={styles.ctaRow}>
            <a className={styles.ctaPrimary} href={teamForm} target="_blank" rel="noopener noreferrer">{c.ctaTeam}<ArrowRight size={17} /></a>
            <a className={styles.ctaGhost} href={overseasForm} target="_blank" rel="noopener noreferrer">{c.ctaEvent}<ArrowRight size={17} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AsiaHosting({ locale }: { locale: Locale }) {
  return <AsiaHostingView c={copy[locale]} />;
}

