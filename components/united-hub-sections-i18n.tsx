// UNITED hub sections — localised versions (en / zh-tw / ko) added 2026-12-28
// (release candidate feature/united-page-20261228, v3).
// Mirrors components/united-hub-sections.tsx (JA) section by section, following the
// hub's existing i18n pattern: a copy dictionary per locale + localePath links.
// Same claims discipline as JA: no unverifiable "only in Japan" claims, Chemnitz
// stays "in preparation / registration not completed", sponsors are the published
// six with no prices, stats use the track-record page figures only.
// Positioning line (2026-12-28): "Across Asia, taking on the world." — a stance
// statement in the hero, not a factual claim.
import { localePath, type Locale } from "./site-frame";

type OverseasLocale = Exclude<Locale, "ja">;
const ORANGE = "#E76D30";
const INK = "#121110";

type SectionsCopy = {
  heroKicker: string;
  heroTitleA: string;
  heroTitleB: string;
  heroTagline: string;
  heroLead: string;
  heroSub: string;
  heroCtaEvent: string;
  heroCtaSeason: string;
  heroCtaAsk: string;
  stripLabel: string;
  stops: [string, string, string][];
  philKicker: string;
  philTitle: string;
  philBody1: string;
  philBody2: string;
  philBand: string[];
  howKicker: string;
  howTitle: string;
  howSteps: [string, string, string][];
  howExampleLead: string;
  howExample: string;
  howExampleLink: string;
  valueKicker: string;
  valueTitle: string;
  valueBlocks: [string, string, string][];
  valueCloseA: string;
  valueCloseLink: string;
  valueCloseB: string;
  calKicker: string;
  calTitle: string;
  calIntro: string;
  calRows: [string, string, string][];
  proofKicker: string;
  proofTitle: string;
  proofIntro: string;
  proofRows: [string, string, string][];
  proofCloseA: string;
  proofCloseLink: string;
  proofCloseB: string;
  ctaKicker: string;
  ctaTitle: string;
  ctaBody: string;
  ctaEvent: string;
  ctaAsk: string;
  statsKicker: string;
  statsTitle: string;
  stats: [string, string, string][];
  statsNoteA: string;
  statsNoteLink: string;
  statsNoteB: string;
  payKicker: string;
  payTitle: string;
  payBodyA: string;
  payBodyStrong: string;
  payBodyB: string;
  payFramed: string;
  payBandLabel: string;
  payBands: [string, string][];
  payClose: string;
  sponKicker: string;
  sponTitle: string;
  sponIntro: string;
  partners: [string, string][];
  sponClose: string;
  sponButton: string;
  contactKicker: string;
  contactTitle: string;
  contactBody: string;
  contactEvent: string;
  contactButton: string;
  resultsHref: string;
  resultsHrefLang?: string;
  chemnitzHref: string;
};

const JA_EVENT = {
  kobe: "/ja/events/kobe-boys-u14-exchange-2027",
  kanzaki: "/ja/events/chiba-development-camp-2027#kanzaki-cup",
  fukuoka: "/ja/my-homecourt/fukuoka-u13-2027",
} as const;

const copy: Record<OverseasLocale, SectionsCopy> = {
  en: {
    heroKicker: "RBA UNITED — FLAGSHIP PROGRAMME",
    heroTitleA: "International tournaments,",
    heroTitleB: "no transfer required.",
    heroTagline: "Across Asia, taking on the world.",
    heroLead:
      "RBA UNITED is RBA's flagship programme: players enter international tournaments without changing their school or club affiliation. You sign up as an individual, play as a UNITED player in a team formed for that one event, and compete from domestic tournaments to international ones overseas. No transfer. No selection gate.",
    heroSub:
      "UNITED is the system RBA built so players can reach international tournaments while staying with their current team. Players take on the challenge from where they are — and bring the experience home.",
    heroCtaEvent: "Choose your event →",
    heroCtaSeason: "See the 2027 season",
    heroCtaAsk: "Talk to us first",
    stripLabel: "2027 INTERNATIONAL SEASON — THE CONFIRMED SEASON",
    stops: [
      ["JAN", "Kobe", "Guam U14 international exchange"],
      ["FEB", "Shibata", "RIZEHOPE JAPAN 2027"],
      ["MAR", "Kanzaki", "International Youth Cup"],
      ["APR", "Fukuoka", "A team from the Philippines visits Japan"],
      ["JUN", "Chemnitz", "To a tournament in Germany (in preparation)"],
    ],
    philKicker: "UNITED / PHILOSOPHY",
    philTitle: "You don't have to change your team.",
    philBody1:
      "RBA UNITED is an individual-entry team you can join without changing your school or club affiliation. No transfer is required, and there is no selection. Players who raise their hand play in tournaments as UNITED players.",
    philBody2:
      "The goal is not only to win. It is to play with different teammates, against different opponents, in different places — and to carry that experience back to your own team. Experience beyond the walls of one affiliation is what develops a player. That is what UNITED is for: a system for development, not a destination for transfers.",
    philBand: ["No transfer", "No selection", "Open to everyone who wants in", "Built for development"],
    howKicker: "UNITED / HOW IT PLAYS",
    howTitle: "Sign up as an individual. Play the tournament as UNITED.",
    howSteps: [
      ["01", "Enter as an individual", "Choose the tournament you want and enter as an individual. There is no transfer paperwork with your current team. Parents or guardians check the fee and the dates, then complete payment."],
      ["02", "A UNITED team is formed", "The players who entered form a team for that event only. RBA handles coaching and chaperoning, and sets out roles and safety management for each programme."],
      ["03", "Play the tournament", "From domestic tournaments to overseas trips. You play official games as a UNITED player, meet local players, and gain real match experience."],
      ["04", "Return to your team", "When the tournament ends, you go back to your usual team, experience in hand. You can join UNITED again at the next event."],
    ],
    howExampleLead: "Example: ",
    howExample:
      "At the Okinawa International Youth Camp 2026 (December 2026, Okinawa), one player from Korea joined individually through RBA UNITED without changing club affiliation.",
    howExampleLink: "See the track record",
    valueKicker: "UNITED / VALUE — WHO THIS IS FOR",
    valueTitle: "One answer, for three positions.",
    valueBlocks: [
      ["FOR PLAYERS & PARENTS", "Play the world, while staying on your team.", "There is no need to leave your current team. Because UNITED is entered event by event, you can balance school and club commitments while playing in tournaments in Japan and overseas. The design is development-first, with playing opportunities for everyone — and the experience comes straight back to your own team."],
      ["FOR TEAMS & COACHES", "Send your players out — without losing them.", "UNITED is not a transfer destination. Players gain experience while keeping their affiliation, and return to the team when the event ends. What they learn against unfamiliar opponents, in unfamiliar environments, becomes the team's strength. RBA handles coaching and chaperoning on site."],
      ["FOR SPONSORS & PARTNERS", "A youth international calendar linking Japan and the world.", "Kobe, Kanzaki, Fukuoka — and Chemnitz, Germany. In 2027, UNITED is a season of youth tournaments that crosses borders. Sponsorship and partnership enquiries are welcome at our official contact point."],
    ],
    valueCloseA: "For sponsorship and partnership enquiries, please use the ",
    valueCloseLink: "official contact",
    valueCloseB: ". Participation questions are welcome at the same window.",
    calKicker: "UNITED / 2027 INTERNATIONAL SEASON — CALENDAR",
    calTitle: "From Kobe to Chemnitz. One international season.",
    calIntro:
      "UNITED in 2027 is a season connected as a line, not a set of points: January in Kobe (exchange with Guam), March in Kanzaki, April in Fukuoka (the Philippines visiting Japan), and June in Chemnitz, Germany. This calendar lists activities whose dates and venues are set; Chemnitz is still in preparation. Programmes still being arranged are added here, together with the schedule below, as soon as they are fixed.",
    calRows: [
      ["Jan 5 (Tue) – Jan 10 (Sun)", "Kobe | Guam U14 International Exchange", "International exchange with the Guam U14 team. Players in Japan can join from a single day (general exchange: ¥8,800 for one day / ¥15,400 for two days, tax included)."],
      ["Mar 27 (Sat) & Mar 28 (Sun)", "Kanzaki | KANZAKI INTERNATIONAL YOUTH CUP 2027", "An international youth cup held with HBC in Kozaki, Chiba. U12 (born 2014) / U13 (born 2013), team entry."],
      ["Apr 24 (Sat) & Apr 25 (Sun)", "Fukuoka | International Exchange Tournament", "An international exchange tournament centred on U13 (mainly born 2014). A team from the Philippines will travel to Japan."],
      ["Jun 25 (Fri) – Jun 27 (Sun)", "Chemnitz | Noah-Berge-Cup", "A U12/U13 tournament in Chemnitz, Germany. RBA is preparing to enter as UNITED (registration procedures are not yet completed)."],
    ],
    proofKicker: "UNITED / PROOF — INTERNATIONAL EXCHANGE RECORD",
    proofTitle: "The international season has already begun.",
    proofIntro:
      "The 2027 calendar stands on a track record. These are RBA's past international exchanges, from the published record.",
    proofRows: [
      ["2026.10", "Penang, Malaysia", "Clinics for players and coaches — seven sessions in total — held with Coach Tan and Super Hoop on the ground."],
      ["2026.10", "Chemnitz, Germany", "Youth players from Chemnitz visited Japan and exchanged with RBA. The bridge was Coach Loibl, who comes from Chemnitz."],
      ["2026.12", "Taipei, Taiwan", "A development clinic co-hosted with SPARTANS Taiwan. The Tianmu venue sessions were fully booked."],
      ["2026.12", "Okinawa, Japan", "The Okinawa International Youth Camp 2026, co-hosted with SPARTANS Taiwan, brought together players from Japan, Taiwan and Korea. One Korean player joined individually through UNITED, without changing affiliation."],
    ],
    proofCloseA: "All hosting records are published on the ",
    proofCloseLink: "track record page",
    proofCloseB: ".",
    ctaKicker: "UNITED / JOIN",
    ctaTitle: "The next tournament is already fixed.",
    ctaBody:
      "The 2027 season's tournaments are being fixed one by one, as shown in the calendar above, and entry opens for each as it is confirmed. Choose the tournament you want, and check the dates and conditions. If you are still deciding, you can talk to us at the contact window.",
    ctaEvent: "Choose your event →",
    ctaAsk: "Talk to the contact window",
    statsKicker: "RBA / NUMBERS — TRACK RECORD",
    statsTitle: "RBA in numbers.",
    stats: [
      ["2020", "RBA founded (Sendai, Miyagi)", "Base: RTB (Riot Training Base)"],
      ["4,000+", "Players coached across Japan to date", "As published on the official RBA website"],
      ["3 countries", "Countries and regions at the Okinawa International Youth Camp 2026", "Japan, Taiwan and Korea"],
    ],
    statsNoteA: "Figures use the same basis as the ",
    statsNoteLink: "track record page",
    statsNoteB: ". UNITED-specific results are added only as they can be confirmed in hosting records and official announcements.",
    payKicker: "UNITED / PAYMENT — ADVANCE PAYMENT",
    payTitle: "Fees are paid in full, in advance.",
    payBodyA: "Participation in a UNITED activity is complete when the application and payment are both in. Fees are a ",
    payBodyStrong: "single advance payment",
    payBodyB: " — there are no instalments. Payments go toward the actual costs of facilities, coaching and operations for the activity. If payment cannot be confirmed, participation is not confirmed.",
    payFramed:
      "Advance payment is a form of commitment. For every player whose application and payment are complete, RBA books the facilities, prepares the coaching structure and arranges the trip in advance. That is why the cancellation terms are stated openly, up front.",
    payBandLabel: "When you cancel",
    payBands: [
      ["8 or more days before the first day", "Full refund (100%)"],
      ["7 to 4 days before the first day", "50% refund"],
      ["3 days before the first day to the day itself", "No refund, in principle"],
    ],
    payClose:
      "If the organiser cancels, the full amount is refunded. Where an event's official information sets its own terms, those terms take precedence. Please always check the terms on each event page and application screen.",
    sponKicker: "UNITED / PARTNERS — SPONSORS & PARTNERS",
    sponTitle: "The partners behind the work.",
    sponIntro:
      "RBA's development and international-exchange work is supported by the following partners (listed within what has been publicly announced).",
    partners: [
      ["361° Japan", "Partnership agreement concluded in December 2026. Support for clinics nationwide has been announced, including provision of shoes, apparel and other products."],
      ["SPARTANS Taiwan", "Taiwanese partner. Co-hosted the Okinawa International Youth Camp and the Taipei development clinic."],
      ["HBC Wolves", "Organising partner of BACKBONE. RBA participates in coaching and supervision."],
      ["TIMEX", "Listed on the official RBA website as official timekeeper of the Okinawa International Youth Camp 2026."],
      ["Nakagami Komuten Co., Ltd.", "A sponsoring company that supported RBA's development work from March to August 2026."],
      ["KHM LLC", "Listed in the official partner introductions as a regional collaboration partner."],
    ],
    sponClose:
      "Companies and organisations interested in sponsoring UNITED and RBA, or in joining an event as a partner, are welcome to contact the official window.",
    sponButton: "Sponsorship & partnership enquiries →",
    contactKicker: "UNITED / CONTACT",
    contactTitle: "One consistent contact for UNITED: Masato Nishio.",
    contactBody: "For participation questions and event enquiries, please use the official contact (Masato Nishio / Riot Basketball Academy).",
    contactEvent: "Choose your event →",
    contactButton: "Contact us",
    resultsHref: "/results",
    chemnitzHref: "/stories/chemnitz",
  },
  "zh-tw": {
    heroKicker: "RBA UNITED — FLAGSHIP PROGRAMME",
    heroTitleA: "不用轉隊，",
    heroTitleB: "前進國際賽事。",
    heroTagline: "橫跨亞洲，挑戰世界。",
    heroLead:
      "RBA UNITED 是 RBA 的旗艦計畫：不必變更學校或俱樂部的所屬，就能參加國際賽事。以個人身分報名，作為專為該場賽事組成的 UNITED 球員出賽，從日本國內賽事一路打到海外的國際賽事。不需要轉隊，也不需要甄選。",
    heroSub:
      "UNITED 是 RBA 為了讓球員留在現在的球隊、也能站上國際賽事而建立的機制。球員留在自己的球隊挑戰，並把經驗帶回去。",
    heroCtaEvent: "選擇想參加的賽事 →",
    heroCtaSeason: "看2027賽季",
    heroCtaAsk: "先諮詢看看",
    stripLabel: "2027 INTERNATIONAL SEASON — 已確定的賽季",
    stops: [
      ["JAN", "神戶", "關島U14國際交流"],
      ["FEB", "柴田", "RIZEHOPE JAPAN 2027"],
      ["MAR", "神崎", "國際青少年盃"],
      ["APR", "福岡", "菲律賓球隊來日"],
      ["JUN", "開姆尼茨", "前進德國賽事（籌備中）"],
    ],
    philKicker: "UNITED / PHILOSOPHY — 宗旨",
    philTitle: "所屬，不用改變。",
    philBody1:
      "RBA UNITED 是不必變更學校或俱樂部所屬就能參加的個人參加型團隊。不需要轉隊，也沒有甄選。只要舉手想參加的球員，就能以 UNITED 球員的身分出賽。",
    philBody2:
      "目的不只是贏球。而是和不同的隊友、不同的對手、在不同的土地上比賽，再把經驗帶回自己的球隊。跨越所屬圍牆的經驗，才能真正培育球員——這就是 UNITED 的宗旨。它是為了培育而設的機制，不是為了轉隊而設的去處。",
    philBand: ["不用轉隊", "沒有甄選", "想參加的人都能參加", "目的是培育"],
    howKicker: "UNITED / HOW IT PLAYS — 賽事參加",
    howTitle: "以個人報名，以UNITED出賽。",
    howSteps: [
      ["01", "以個人報名", "選擇想參加的賽事，以個人身分報名。不需要向所屬球隊辦理轉隊手續。由家長確認參加費用與日程後，完成付款。"],
      ["02", "組成UNITED隊伍", "由報名的球員組成只屬於該場賽事的隊伍。指導與帶隊由 RBA 負責，每個企劃都會明示角色分工與安全管理。"],
      ["03", "出賽", "從日本國內賽事到海外遠征。以 UNITED 球員的身分上場比賽，與當地球員交流，累積正式比賽的經驗。"],
      ["04", "回到所屬球隊", "賽事結束後，回到平時的球隊。帶著經驗回去，下一個賽事再與 UNITED 會合。"],
    ],
    howExampleLead: "實例：",
    howExample:
      "在沖繩國際青少年營2026（2026年12月・沖繩），一名韓國球員沒有變更所屬俱樂部，以個人身分透過 RBA UNITED 參加。",
    howExampleLink: "看實績頁面",
    valueKicker: "UNITED / VALUE — 這是為誰而設的計畫",
    valueTitle: "給三種立場，同一個答案。",
    valueBlocks: [
      ["FOR PLAYERS & PARENTS — 球員・家長", "留在自己的球隊，也能和世界比賽。", "不需要離開現在的球隊。UNITED 是逐場賽事參加，可以兼顧學校與俱樂部的活動，同時參加日本國內與海外的賽事。設計以培育為優先，讓每位球員都有上場機會，經驗也能直接帶回自己的球隊。"],
      ["FOR TEAMS & COACHES — 球隊・教練", "不必放走球員，也能送他們出去。", "UNITED 不是轉隊的去處。球員保留所屬、累積經驗，賽事結束就回到球隊。在不熟悉的對手與環境中得到的經驗，會直接成為球隊的力量。現場的指導與帶隊由 RBA 負責。"],
      ["FOR SPONSORS & PARTNERS — 企業・夥伴", "連結日本與海外的青少年國際賽程。", "神戶、神崎、福岡，再到德國開姆尼茨。2027年的 UNITED，是一個跨越國境的青少年賽事賽季。歡迎透過官方窗口諮詢贊助與合作參與。"],
    ],
    valueCloseA: "贊助與合作參與的諮詢，請洽",
    valueCloseLink: "官方窗口（聯絡我們）",
    valueCloseB: "。參加的諮詢也由同一個窗口受理。",
    calKicker: "UNITED / 2027 INTERNATIONAL SEASON — 活動行事曆",
    calTitle: "從神戶到開姆尼茨，一個完整的國際賽季。",
    calIntro:
      "2027年的 UNITED 不是零散的點，而是一條連起來的線。從1月的神戶（與關島交流）、3月的神崎、4月的福岡（菲律賓來日），到6月的德國開姆尼茨。這份行事曆刊登日期與地點已定的活動；開姆尼茨仍在籌備出場。仍在協調中的企劃，確定後會與下方年度日程一併追加到這裡。",
    calRows: [
      ["1/5（二）–1/10（日）", "神戶｜關島U14國際交流", "與關島U14球隊的國際交流。日本國內球員可從1天開始參加（一般交流 1天8,800日圓／2天15,400日圓・含稅）。"],
      ["3/27（六）・3/28（日）", "神崎｜KANZAKI INTERNATIONAL YOUTH CUP 2027", "在千葉・神崎町與 HBC 共同舉辦的國際青少年盃。U12（2014年出生）／U13（2013年出生）・球隊參加。"],
      ["4/24（六）・4/25（日）", "福岡｜國際交流大會", "以 U13（2014年出生為主）為中心的國際交流大會。菲律賓球隊將來到日本。"],
      ["6/25（五）–6/27（日）", "開姆尼茨｜Noah-Berge-Cup", "德國開姆尼茨的 U12／U13 賽事。RBA 正以 UNITED 名義籌備參賽（報名手續尚未完成）。"],
    ],
    proofKicker: "UNITED / PROOF — 國際交流實績",
    proofTitle: "國際賽季，已經開始了。",
    proofIntro: "2027年的行事曆，建立在實績之上。以下為 RBA 歷來國際交流中已公開的紀錄。",
    proofRows: [
      ["2026.10", "馬來西亞・檳城", "在當地 Coach Tan 與 Super Hoop 的協力下，為球員與教練舉辦了共7場訓練營。"],
      ["2026.10", "德國・開姆尼茨", "開姆尼茨的青少年球員來到日本交流。牽線的是出身開姆尼茨的 Loibl 教練。"],
      ["2026.12", "台灣・台北", "與 SPARTANS Taiwan 共同主辦培育訓練營。天母會場的場次全數額滿。"],
      ["2026.12", "沖繩", "與 SPARTANS Taiwan 共同主辦沖繩國際青少年營2026，日本、台灣、韓國的球員齊聚。一名韓國球員沒有變更所屬，以個人身分透過 UNITED 參加。"],
    ],
    proofCloseA: "所有主辦紀錄都在",
    proofCloseLink: "實績頁面",
    proofCloseB: "公開。",
    ctaKicker: "UNITED / JOIN — 參加",
    ctaTitle: "下一場賽事，已經確定了。",
    ctaBody:
      "2027賽季的賽事正如上方行事曆所示陸續確定，報名依各已確定賽事進行。請選擇想參加的賽事，確認日程與條件。還在考慮的階段，也可以先向窗口諮詢。",
    ctaEvent: "選擇想參加的賽事 →",
    ctaAsk: "向窗口諮詢",
    statsKicker: "RBA / NUMBERS — 實績",
    statsTitle: "用數字看RBA。",
    stats: [
      ["2020", "RBA創立（宮城・仙台）", "基地為 RTB（Riot Training Base）"],
      ["4,000名以上", "歷來在日本全國指導的球員人數", "RBA官方網站刊登值"],
      ["3個國家・地區", "沖繩國際青少年營2026的參加國家・地區", "日本・台灣・韓國"],
    ],
    statsNoteA: "數字與",
    statsNoteLink: "實績頁面",
    statsNoteB: "採同一基準刊登。UNITED 本身的實績，僅在能以主辦紀錄與官方公告確認後陸續追加。",
    payKicker: "UNITED / PAYMENT — 預付制",
    payTitle: "參加費，全額預付。",
    payBodyA: "參加 UNITED 的活動，報名與付款都完成才算成立。參加費採",
    payBodyStrong: "單次全額預付制",
    payBodyB: "，不提供分期。款項將用於該活動的場地費、指導與營運等實際成本。若無法確認付款，參加即不成立。",
    payFramed:
      "預付制，是一種承諾的形式。對每一位完成報名與付款的球員，RBA 會先行確保場地、準備指導體制並安排行程。正因如此，取消條件也不隱藏，事先明示。",
    payBandLabel: "取消時間",
    payBands: [
      ["活動首日的8天以上前", "全額退款（100%）"],
      ["活動首日的7～4天前", "退款50%"],
      ["活動首日的3天前～當天", "原則上不退款"],
    ],
    payClose:
      "若因主辦方因素取消，將全額退款。各賽事的官方公告若有個別條件，以該條件為優先。請務必確認各賽事頁面與報名畫面的條件。",
    sponKicker: "UNITED / PARTNERS — 贊助商・夥伴",
    sponTitle: "支持這份工作的夥伴。",
    sponIntro: "RBA 的培育與國際交流工作，由以下夥伴支持（在已公開的範圍內刊登）。",
    partners: [
      ["361° Japan", "2026年12月簽訂夥伴協議。已宣布支援日本全國的訓練營，並提供球鞋、服裝等產品。"],
      ["SPARTANS Taiwan", "台灣的夥伴。共同主辦沖繩國際青少年營與台北培育訓練營。"],
      ["HBC Wolves", "BACKBONE 的主辦夥伴。RBA 以指導・監修身分參與。"],
      ["TIMEX", "在 RBA 官方網站上，列為沖繩國際青少年營2026的官方計時夥伴。"],
      ["有限会社 中神工務店", "在2026年3月至8月期間支持 RBA 培育工作的贊助企業。"],
      ["合同会社 KHM", "作為地區合作夥伴，刊登於官方夥伴介紹。"],
    ],
    sponClose: "對贊助 UNITED・RBA 的活動、或以夥伴身分參與賽事有興趣的企業與團體，歡迎洽詢官方窗口。",
    sponButton: "贊助・合作諮詢 →",
    contactKicker: "UNITED / CONTACT — 窗口",
    contactTitle: "UNITED 的窗口，由西尾優人統一負責。",
    contactBody: "參加諮詢與賽事相關問題，請透過官方窗口聯絡（西尾優人／Riot Basketball Academy）。",
    contactEvent: "選擇想參加的賽事 →",
    contactButton: "聯絡我們",
    resultsHref: "/results",
    resultsHrefLang: "en",
    chemnitzHref: "/zh-tw/stories/chemnitz",
  },"zh-cn": {
    heroKicker: "RBA UNITED — FLAGSHIP PROGRAMME",
    heroTitleA: "不用转队，",
    heroTitleB: "前进国际赛事。",
    heroTagline: "横跨亚洲，挑战世界。",
    heroLead:
      "RBA UNITED 是 RBA 的旗舰计划：不必变更学校或俱乐部的所属，就能参加国际赛事。以个人身份报名，作为专为该场赛事组成的 UNITED 球员出赛，从日本国内赛事一路打到海外的国际赛事。不需要转队，也不需要甄选。",
    heroSub:
      "UNITED 是 RBA 为了让球员留在现在的球队、也能站上国际赛事而创建的机制。球员留在自己的球队挑战，并把经验带回去。",
    heroCtaEvent: "选择想参加的赛事 →",
    heroCtaSeason: "看2027赛季",
    heroCtaAsk: "先咨询看看",
    stripLabel: "2027 INTERNATIONAL SEASON — 已确定的赛季",
    stops: [
      ["JAN", "神户", "关岛U14国际交流"],
      ["FEB", "柴田", "RIZEHOPE JAPAN 2027"],
      ["MAR", "神崎", "国际青少年杯"],
      ["APR", "福冈", "菲律宾球队来日"],
      ["JUN", "开姆尼茨", "前进德国赛事（筹备中）"],
    ],
    philKicker: "UNITED / PHILOSOPHY — 宗旨",
    philTitle: "所属，不用改变。",
    philBody1:
      "RBA UNITED 是不必变更学校或俱乐部所属就能参加的个人参加型团队。不需要转队，也没有甄选。只要举手想参加的球员，就能以 UNITED 球员的身份出赛。",
    philBody2:
      "目的不只是赢球。而是和不同的队友、不同的对手、在不同的土地上比赛，再把经验带回自己的球队。跨越所属围墙的经验，才能真正培育球员——这就是 UNITED 的宗旨。它是为了培育而设的机制，不是为了转队而设的去处。",
    philBand: ["不用转队", "没有甄选", "想参加的人都能参加", "目的是培育"],
    howKicker: "UNITED / HOW IT PLAYS — 赛事参加",
    howTitle: "以个人报名，以UNITED出赛。",
    howSteps: [
      ["01", "以个人报名", "选择想参加的赛事，以个人身份报名。不需要向所属球队办理转队手续。由家长确认参加费用与日程后，完成付款。"],
      ["02", "组成UNITED队伍", "由报名的球员组成只属于该场赛事的队伍。指导与带队由 RBA 负责，每个企划都会明示角色分工与安全管理。"],
      ["03", "出赛", "从日本国内赛事到海外远征。以 UNITED 球员的身份上场比赛，与当地球员交流，累积正式比赛的经验。"],
      ["04", "回到所属球队", "赛事结束后，回到平时的球队。带着经验回去，下一个赛事再与 UNITED 会合。"],
    ],
    howExampleLead: "实例：",
    howExample:
      "在冲绳国际青少年营2026（2026年12月·冲绳），一名韩国球员没有变更所属俱乐部，以个人身份通过 RBA UNITED 参加。",
    howExampleLink: "看实绩页面",
    valueKicker: "UNITED / VALUE — 这是为谁而设的计划",
    valueTitle: "给三种立场，同一个答案。",
    valueBlocks: [
      ["FOR PLAYERS & PARENTS — 球员·家长", "留在自己的球队，也能和世界比赛。", "不需要离开现在的球队。UNITED 是逐场赛事参加，可以兼顾学校与俱乐部的活动，同时参加日本国内与海外的赛事。设计以培育为优先，让每位球员都有上场机会，经验也能直接带回自己的球队。"],
      ["FOR TEAMS & COACHES — 球队·教练", "不必放走球员，也能送他们出去。", "UNITED 不是转队的去处。球员保留所属、累积经验，赛事结束就回到球队。在不熟悉的对手与环境中得到的经验，会直接成为球队的力量。现场的指导与带队由 RBA 负责。"],
      ["FOR SPONSORS & PARTNERS — 企业·伙伴", "链接日本与海外的青少年国际赛程。", "神户、神崎、福冈，再到德国开姆尼茨。2027年的 UNITED，是一个跨越国境的青少年赛事赛季。欢迎通过官方窗口咨询赞助与合作参与。"],
    ],
    valueCloseA: "赞助与合作参与的咨询，请洽",
    valueCloseLink: "官方窗口（联系我们）",
    valueCloseB: "。参加的咨询也由同一个窗口受理。",
    calKicker: "UNITED / 2027 INTERNATIONAL SEASON — 活动行事历",
    calTitle: "从神户到开姆尼茨，一个完整的国际赛季。",
    calIntro:
      "2027年的 UNITED 不是零散的点，而是一条连起来的线。从1月的神户（与关岛交流）、3月的神崎、4月的福冈（菲律宾来日），到6月的德国开姆尼茨。这份行事历刊登日期与地点已定的活动；开姆尼茨仍在筹备参赛。仍在协调中的企划，确定后会与下方年度日程一并追加到这里。",
    calRows: [
      ["1/5（二）–1/10（日）", "神户｜关岛U14国际交流", "与关岛U14球队的国际交流。日本国内球员可从1天开始参加（一般交流 1天8,800日圆／2天15,400日圆·含税）。"],
      ["3/27（六）·3/28（日）", "神崎｜KANZAKI INTERNATIONAL YOUTH CUP 2027", "在千叶·神崎町与 HBC 共同举办的国际青少年杯。U12（2014年出生）／U13（2013年出生）·球队参加。"],
      ["4/24（六）·4/25（日）", "福冈｜国际交流大会", "以 U13（2014年出生为主）为中心的国际交流大会。菲律宾球队将来到日本。"],
      ["6/25（五）–6/27（日）", "开姆尼茨｜Noah-Berge-Cup", "德国开姆尼茨的 U12／U13 赛事。RBA 正以 UNITED 名义筹备参赛（报名手续尚未完成）。"],
    ],
    proofKicker: "UNITED / PROOF — 国际交流实绩",
    proofTitle: "国际赛季，已经开始了。",
    proofIntro: "2027年的行事历，创建在实绩之上。以下为 RBA 历来国际交流中已公开的纪录。",
    proofRows: [
      ["2026.10", "马来西亚·槟城", "在当地 Coach Tan 与 Super Hoop 的协力下，为球员与教练举办了共7场训练营。"],
      ["2026.10", "德国·开姆尼茨", "开姆尼茨的青少年球员来到日本交流。牵线的是出身开姆尼茨的 Loibl 教练。"],
      ["2026.12", "台湾·台北", "与 SPARTANS Taiwan 共同主办培育训练营。天母会场的场次全数额满。"],
      ["2026.12", "冲绳", "与 SPARTANS Taiwan 共同主办冲绳国际青少年营2026，日本、台湾、韩国的球员齐聚。一名韩国球员没有变更所属，以个人身份通过 UNITED 参加。"],
    ],
    proofCloseA: "所有主办纪录都在",
    proofCloseLink: "实绩页面",
    proofCloseB: "公开。",
    ctaKicker: "UNITED / JOIN — 参加",
    ctaTitle: "下一场赛事，已经确定了。",
    ctaBody:
      "2027赛季的赛事正如上方行事历所示陆续确定，报名依各已确定赛事进行。请选择想参加的赛事，确认日程与条件。还在考虑的阶段，也可以先向窗口咨询。",
    ctaEvent: "选择想参加的赛事 →",
    ctaAsk: "向窗口咨询",
    statsKicker: "RBA / NUMBERS — 实绩",
    statsTitle: "用数字看RBA。",
    stats: [
      ["2020", "RBA创立（宫城·仙台）", "基地为 RTB（Riot Training Base）"],
      ["4,000名以上", "历来在日本全国指导的球员人数", "RBA官方网站刊登值"],
      ["3个国家·地区", "冲绳国际青少年营2026的参加国家·地区", "日本·台湾·韩国"],
    ],
    statsNoteA: "数字与",
    statsNoteLink: "实绩页面",
    statsNoteB: "采同一基准刊登。UNITED 本身的实绩，仅在能以主办纪录与官方公告确认后陆续追加。",
    payKicker: "UNITED / PAYMENT — 预付制",
    payTitle: "参加费，全额预付。",
    payBodyA: "参加 UNITED 的活动，报名与付款都完成才算成立。参加费采",
    payBodyStrong: "单次全额预付制",
    payBodyB: "，不提供分期。款项将用于该活动的场地费、指导与营运等实际成本。若无法确认付款，参加即不成立。",
    payFramed:
      "预付制，是一种承诺的形式。对每一位完成报名与付款的球员，RBA 会先行确保场地、准备指导体制并安排进程。正因如此，取消条件也不隐藏，事先明示。",
    payBandLabel: "取消时间",
    payBands: [
      ["活动首日的8天以上前", "全额退款（100%）"],
      ["活动首日的7～4天前", "退款50%"],
      ["活动首日的3天前～当天", "原则上不退款"],
    ],
    payClose:
      "若因主办方因素取消，将全额退款。各赛事的官方公告若有个别条件，以该条件为优先。请务必确认各赛事页面与报名画面的条件。",
    sponKicker: "UNITED / PARTNERS — 赞助商·伙伴",
    sponTitle: "支持这份工作的伙伴。",
    sponIntro: "RBA 的培育与国际交流工作，由以下伙伴支持（在已公开的范围内刊登）。",
    partners: [
      ["361° Japan", "2026年12月签订伙伴协议。已宣布支持日本全国的训练营，并提供球鞋、服装等产品。"],
      ["SPARTANS Taiwan", "台湾的伙伴。共同主办冲绳国际青少年营与台北培育训练营。"],
      ["HBC Wolves", "BACKBONE 的主办伙伴。RBA 以指导·监修身份参与。"],
      ["TIMEX", "在 RBA 官方网站上，列为冲绳国际青少年营2026的官方计时伙伴。"],
      ["有限会社 中神工务店", "在2026年3月至8月期间支持 RBA 培育工作的赞助企业。"],
      ["合同会社 KHM", "作为地区合作伙伴，刊登于官方伙伴介绍。"],
    ],
    sponClose: "对赞助 UNITED·RBA 的活动、或以伙伴身份参与赛事有兴趣的企业与团体，欢迎咨询官方窗口。",
    sponButton: "赞助·合作咨询 →",
    contactKicker: "UNITED / CONTACT — 窗口",
    contactTitle: "UNITED 的窗口，由西尾优人统一负责。",
    contactBody: "参加咨询与赛事相关问题，请通过官方窗口联系（西尾优人／Riot Basketball Academy）。",
    contactEvent: "选择想参加的赛事 →",
    contactButton: "联系我们",
    resultsHref: "/results",
    resultsHrefLang: "en",
    chemnitzHref: "/zh-cn/stories/chemnitz",
  },
  ko: {
    heroKicker: "RBA UNITED — FLAGSHIP PROGRAMME",
    heroTitleA: "이적 없이,",
    heroTitleB: "국제대회로.",
    heroTagline: "아시아를 무대로, 세계에 도전합니다.",
    heroLead:
      "RBA UNITED는 학교나 클럽 소속을 바꾸지 않고 국제대회에 나갈 수 있는 RBA의 대표 프로그램입니다. 개인으로 신청하고, 그 대회를 위해 편성된 UNITED 선수로서 국내 대회부터 해외 국제대회까지 출전합니다. 이적도, 선발도 필요 없습니다.",
    heroSub:
      "UNITED는 소속을 바꾸지 않고 국제대회에 나갈 수 있도록 RBA가 만든 시스템입니다. 선수는 지금 소속된 팀에 그대로 있으면서 도전하고, 그 경험을 팀으로 가지고 돌아갑니다.",
    heroCtaEvent: "참가할 대회 선택하기 →",
    heroCtaSeason: "2027 시즌 보기",
    heroCtaAsk: "먼저 상담하기",
    stripLabel: "2027 INTERNATIONAL SEASON — 확정된 시즌",
    stops: [
      ["JAN", "고베", "괌 U14 국제 교류"],
      ["FEB", "시바타", "RIZEHOPE JAPAN 2027"],
      ["MAR", "고자키", "국제 유스컵"],
      ["APR", "후쿠오카", "필리핀 팀 일본 방문"],
      ["JUN", "켐니츠", "독일 대회 출전 (준비 중)"],
    ],
    philKicker: "UNITED / PHILOSOPHY — 취지",
    philTitle: "소속은 바꾸지 않아도 됩니다.",
    philBody1:
      "RBA UNITED는 학교나 클럽 소속을 바꾸지 않고 참가할 수 있는 개인 참가형 팀입니다. 이적은 필요 없습니다. 선발도 없습니다. 나가고 싶다고 손을 든 선수가 UNITED 선수로서 대회에 나갑니다.",
    philBody2:
      "목적은 이기는 것만이 아닙니다. 늘 함께하던 동료가 아닌 선수들과, 다른 상대와, 다른 장소에서 뛰고, 그 경험을 자신의 팀으로 가지고 돌아가는 것입니다. 소속의 벽을 넘는 경험이 선수를 키웁니다. 그것이 UNITED의 취지입니다. 육성을 위한 시스템이며, 이적을 위한 자리가 아닙니다.",
    philBand: ["이적 없음", "선발 없음", "희망자 전원 참가", "목적은 육성"],
    howKicker: "UNITED / HOW IT PLAYS — 대회 참가",
    howTitle: "개인으로 신청하고, UNITED로 대회에 나갑니다.",
    howSteps: [
      ["01", "개인으로 신청", "원하는 대회를 골라 개인으로 신청합니다. 소속 팀으로의 이적 절차는 없습니다. 보호자께서 참가비와 일정을 확인하고 결제까지 진행합니다."],
      ["02", "UNITED 팀 편성", "신청한 선수들로 그 대회만을 위한 팀을 만듭니다. 지도와 인솔은 RBA가 담당하며, 역할과 안전 관리를 프로그램마다 명확히 안내합니다."],
      ["03", "대회 출전", "국내 대회부터 해외 원정까지. UNITED 선수로서 경기에 나가고, 현지 선수들과 교류하며, 공식 경기 경험을 쌓습니다."],
      ["04", "소속 팀으로 복귀", "대회가 끝나면 원래의 팀으로 돌아갑니다. 경험을 가지고 돌아가, 다음 대회에서 다시 UNITED에 합류할 수 있습니다."],
    ],
    howExampleLead: "실제 사례: ",
    howExample:
      "오키나와 국제 유스 캠프 2026(2026년 12월, 오키나와)에서는 한국 선수 1명이 소속 클럽을 바꾸지 않고 RBA UNITED를 통해 개인으로 참가했습니다.",
    howExampleLink: "실적 페이지에서 보기",
    valueKicker: "UNITED / VALUE — 누구를 위한 프로그램인가",
    valueTitle: "세 가지 입장에게, 같은 대답을.",
    valueBlocks: [
      ["FOR PLAYERS & PARENTS — 선수·보호자", "소속 그대로, 세계와 경기할 수 있습니다.", "지금의 팀을 그만둘 필요가 없습니다. UNITED는 대회별 참가이기 때문에 학교·클럽 활동과 병행하면서 국내외 대회에 출전할 수 있습니다. 출전 기회를 모두에게 전하는 육성형 설계로, 경험은 그대로 자신의 팀으로 가지고 돌아갑니다."],
      ["FOR TEAMS & COACHES — 팀·지도자", "선수를 내주지 않고, 내보낼 수 있습니다.", "UNITED는 이적을 받아 주는 곳이 아닙니다. 선수는 소속을 유지한 채 경험을 쌓고, 대회가 끝나면 팀으로 돌아갑니다. 낯선 상대와 환경에서 얻은 경험이 그대로 팀의 힘이 됩니다. 현지에서의 지도와 인솔은 RBA가 담당합니다."],
      ["FOR SPONSORS & PARTNERS — 기업·파트너", "일본과 해외를 잇는 유소년 국제 캘린더.", "고베, 고자키, 후쿠오카, 그리고 독일 켐니츠까지. 2027년의 UNITED는 국경을 넘는 유소년 대회의 시즌입니다. 그 무대를 함께하는 협찬·파트너 참여 상담은 공식 창구에서 받고 있습니다."],
    ],
    valueCloseA: "협찬·파트너 참여 상담은 ",
    valueCloseLink: "공식 창구(문의)",
    valueCloseB: "로 연락해 주세요. 참가 상담도 같은 창구에서 받고 있습니다.",
    calKicker: "UNITED / 2027 INTERNATIONAL SEASON — 활동 캘린더",
    calTitle: "고베에서 켐니츠까지. 하나의 국제 시즌.",
    calIntro:
      "2027년의 UNITED는 점이 아니라 선으로 이어지는 시즌입니다. 1월 고베(괌과의 교류)부터 3월 고자키, 4월 후쿠오카(필리핀 팀의 일본 방문), 6월 독일 켐니츠까지. 이 캘린더에는 일정과 장소가 정해진 활동을 실었습니다. 켐니츠는 출전 준비 중입니다. 조정 중인 프로그램은 아래 연간 일정과 함께, 확정되는 대로 여기에 추가됩니다.",
    calRows: [
      ["1/5(화)–1/10(일)", "고베 | 괌 U14 국제 교류", "괌 U14 팀과의 국제 교류입니다. 일본 국내 선수는 1일부터 참가할 수 있습니다(일반 교류 1일 8,800엔 / 2일 15,400엔, 세금 포함)."],
      ["3/27(토)·3/28(일)", "고자키 | KANZAKI INTERNATIONAL YOUTH CUP 2027", "지바현 고자키마치에서 HBC와 함께 여는 국제 유스컵입니다. U12(2014년생) / U13(2013년생), 팀 참가."],
      ["4/24(토)·4/25(일)", "후쿠오카 | 국제 교류 대회", "U13(2014년생 중심)의 국제 교류 대회입니다. 필리핀 팀이 일본에 옵니다."],
      ["6/25(금)–6/27(일)", "켐니츠 | Noah-Berge-Cup", "독일 켐니츠의 U12/U13 대회입니다. RBA UNITED로서의 출전을 준비 중입니다(등록 절차는 아직 완료되지 않았습니다)."],
    ],
    proofKicker: "UNITED / PROOF — 국제 교류 실적",
    proofTitle: "국제 시즌은 이미 시작되었습니다.",
    proofIntro: "2027년의 캘린더는 실적 위에 서 있습니다. RBA가 지금까지 실시한 국제 교류 중 공개된 기록입니다.",
    proofRows: [
      ["2026.10", "말레이시아 페낭", "현지의 Coach Tan과 Super Hoop의 협력 아래, 선수와 지도자를 대상으로 모두 7회의 클리닉을 실시했습니다."],
      ["2026.10", "독일 켐니츠", "켐니츠의 유소년 선수들이 일본에 와서 교류했습니다. 다리가 되어 준 것은 켐니츠 출신의 Loibl 코치입니다."],
      ["2026.12", "대만 타이베이", "SPARTANS Taiwan과 육성 클리닉을 공동 개최했습니다. 톈무 회장의 세션은 만원이었습니다."],
      ["2026.12", "오키나와", "일본·대만·한국의 선수가 모인 오키나와 국제 유스 캠프 2026을 SPARTANS Taiwan과 공동 개최했습니다. 한국 선수 1명이 소속을 바꾸지 않고 UNITED를 통해 개인으로 참가했습니다."],
    ],
    proofCloseA: "모든 개최 기록은 ",
    proofCloseLink: "실적 페이지",
    proofCloseB: "에 공개되어 있습니다.",
    ctaKicker: "UNITED / JOIN — 참가하기",
    ctaTitle: "다음 대회는 이미 정해져 있습니다.",
    ctaBody:
      "2027 시즌의 대회는 위 캘린더와 같이 하나씩 정해지고 있으며, 접수는 확정된 대회부터 진행되고 있습니다. 참가하고 싶은 대회를 골라 일정과 조건을 확인해 주세요. 아직 고민 중인 단계에서도 창구에서 상담할 수 있습니다.",
    ctaEvent: "참가할 대회 선택하기 →",
    ctaAsk: "창구에 상담하기",
    statsKicker: "RBA / NUMBERS — 실적",
    statsTitle: "숫자로 보는 RBA.",
    stats: [
      ["2020", "RBA 창설(미야기·센다이)", "거점은 RTB(Riot Training Base)"],
      ["4,000명 이상", "지금까지 일본 전국에서 지도한 선수", "RBA 공식 사이트 게재 수치"],
      ["3개국", "오키나와 국제 유스 캠프 2026의 참가국·지역", "일본·대만·한국"],
    ],
    statsNoteA: "숫자는 ",
    statsNoteLink: "실적 페이지",
    statsNoteB: "와 같은 기준으로 게재하고 있습니다. UNITED 고유의 실적은 개최 기록과 공식 발표로 확인된 것만 순차적으로 추가합니다.",
    payKicker: "UNITED / PAYMENT — 선입금제",
    payTitle: "참가비는 전액 선입금입니다.",
    payBodyA: "UNITED 활동 참가는 신청과 결제가 모두 완료되어야 성립합니다. 참가비는 ",
    payBodyStrong: "일괄 선입금제",
    payBodyB: "로, 분할 납부는 없습니다. 납부하신 금액은 해당 활동의 시설비·지도·운영의 실제 비용에 충당됩니다. 결제가 확인되지 않으면 참가는 확정되지 않습니다.",
    payFramed:
      "선입금제는 약속의 형태입니다. 신청과 결제가 완료된 선수를 위해 RBA는 시설 확보, 지도 체제, 원정 준비를 먼저 진행합니다. 그렇기 때문에 취소 조건도 숨기지 않고 먼저 명시합니다.",
    payBandLabel: "취소 시기",
    payBands: [
      ["개최 첫날 8일 이상 전", "전액 환불(100%)"],
      ["개최 첫날 7~4일 전", "50% 환불"],
      ["개최 첫날 3일 전~당일", "원칙적으로 환불 없음"],
    ],
    payClose:
      "주최 측 사정으로 취소되는 경우에는 전액을 환불합니다. 대회마다 공식 안내에 개별 조건이 있는 경우에는 그 조건이 우선합니다. 각 대회 페이지와 신청 화면의 조건을 반드시 확인해 주세요.",
    sponKicker: "UNITED / PARTNERS — 스폰서·파트너",
    sponTitle: "활동을 함께하는 파트너.",
    sponIntro: "RBA의 육성과 국제 교류 활동은 다음 파트너들의 지원을 받고 있습니다(공개된 범위에서 게재합니다).",
    partners: [
      ["361° Japan", "2026년 12월에 파트너 계약을 체결했습니다. 일본 전국 클리닉에 대한 지원이 발표되었으며, 슈즈와 웨어 등의 제품을 제공받고 있습니다."],
      ["SPARTANS Taiwan", "대만의 파트너입니다. 오키나와 국제 유스 캠프와 타이베이 육성 클리닉을 공동 개최했습니다."],
      ["HBC Wolves", "BACKBONE의 주최 파트너입니다. RBA는 지도·감수로 참여하고 있습니다."],
      ["TIMEX", "오키나와 국제 유스 캠프 2026의 공식 타임키퍼로 RBA 공식 사이트에 게재되어 있습니다."],
      ["有限会社 中神工務店", "2026년 3월부터 8월까지 RBA의 육성 활동을 지원한 협찬 기업입니다."],
      ["合同会社 KHM", "지역 연계 파트너로서 공식 파트너 소개에 게재되어 있습니다."],
    ],
    sponClose: "UNITED·RBA 활동에 대한 협찬, 대회 파트너 참여에 관심 있는 기업·단체는 공식 창구로 상담해 주세요.",
    sponButton: "협찬·파트너 상담 →",
    contactKicker: "UNITED / CONTACT — 창구",
    contactTitle: "UNITED의 창구는 니시오 마사토가 일관되게 담당합니다.",
    contactBody: "참가 상담과 대회에 관한 문의는 공식 창구로 연락해 주세요(니시오 마사토 / Riot Basketball Academy).",
    contactEvent: "참가할 대회 선택하기 →",
    contactButton: "문의하기",
    resultsHref: "/results",
    resultsHrefLang: "en",
    chemnitzHref: "/ko/stories/chemnitz",
  },
};

function calHref(index: number, c: SectionsCopy): { href: string; hrefLang?: string } {
  if (index === 0) return { href: JA_EVENT.kobe, hrefLang: "ja" };
  if (index === 1) return { href: JA_EVENT.kanzaki, hrefLang: "ja" };
  if (index === 2) return { href: JA_EVENT.fukuoka, hrefLang: "ja" };
  return { href: c.chemnitzHref };
}

export function UnitedHeroI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <div style={{ background: ORANGE, color: INK }}>
      <div className="px-5 pt-10 sm:px-8 sm:pt-14">
        <p className="text-xs font-black tracking-[.25em]">{c.heroKicker}</p>
        <h2 id="united-2027-title" className="mt-4 text-[13.5vw] font-black leading-[1.04] sm:text-7xl lg:text-[86px]">
          {c.heroTitleA}
          <br />
          {c.heroTitleB}
        </h2>
        <p className="mt-5 text-lg font-black tracking-wide sm:text-2xl">{c.heroTagline}</p>
        <p className="mt-6 max-w-3xl text-base font-bold leading-8 sm:text-lg sm:leading-9">{c.heroLead}</p>
        <p className="mt-4 max-w-3xl text-sm leading-7">{c.heroSub}</p>
        <div className="mt-8 flex flex-wrap gap-3 pb-10">
          <a href="#united-tournaments" className="inline-flex min-h-[52px] items-center justify-center px-6 py-3 text-base font-black text-white" style={{ background: INK }}>{c.heroCtaEvent}</a>
          <a href="#united-calendar" className="inline-flex min-h-[52px] items-center justify-center border-2 px-6 py-3 text-base font-black" style={{ borderColor: INK }}>{c.heroCtaSeason}</a>
          <a href={localePath(locale, "contact")} className="inline-flex min-h-[52px] items-center justify-center px-2 py-3 text-base font-black underline">{c.heroCtaAsk}</a>
        </div>
      </div>
      <div className="border-t-4 px-5 py-5 sm:px-8" style={{ borderColor: INK, background: "#fff" }}>
        <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>{c.stripLabel}</p>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {c.stops.map(([month, place, label], i) => (
            <li key={place} className="flex items-baseline gap-3">
              <span className="text-2xl font-black" style={{ color: ORANGE }}>{month}</span>
              <span>
                <strong className="block text-lg font-black">{place}</strong>
                <span className="block text-xs font-bold leading-5">{label}{i < c.stops.length - 1 ? " →" : ""}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function UnitedPhilosophyI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <article className="mt-10" style={{ background: ORANGE, color: INK }}>
      <div className="px-5 py-8 sm:px-8 sm:py-10">
        <p className="text-xs font-black tracking-[.25em]">{c.philKicker}</p>
        <h3 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">{c.philTitle}</h3>
        <p className="mt-5 max-w-3xl text-base font-bold leading-8">{c.philBody1}</p>
        <p className="mt-3 max-w-3xl text-sm leading-7">{c.philBody2}</p>
      </div>
      <div className="flex flex-wrap gap-x-8 gap-y-2 border-t-4 px-5 py-4 text-sm font-black sm:px-8" style={{ borderColor: INK, background: "#fff" }}>
        {c.philBand.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </article>
  );
}

export function UnitedHowItPlaysI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <section className="mt-10 border-2 bg-white p-5 sm:p-8" style={{ borderColor: INK }} aria-labelledby="united-how-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>{c.howKicker}</p>
      <h3 id="united-how-title" className="mt-2 text-2xl font-black sm:text-3xl">{c.howTitle}</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {c.howSteps.map(([num, title, body]) => (
          <article key={num} className="border-t-4 pt-4" style={{ borderColor: ORANGE }}>
            <span className="text-2xl font-black" style={{ color: ORANGE }}>{num}</span>
            <h4 className="mt-2 font-black">{title}</h4>
            <p className="mt-2 text-sm leading-7">{body}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 border-l-4 bg-[#F6F5F1] p-4 text-sm leading-7" style={{ borderColor: ORANGE }}>
        <strong>{c.howExampleLead}</strong>
        {c.howExample}
        <a href={c.resultsHref} hrefLang={c.resultsHrefLang} className="ml-2 font-bold underline">{c.howExampleLink}</a>
      </p>
    </section>
  );
}

export function UnitedValuePropsI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <section className="mt-10" aria-labelledby="united-value-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>{c.valueKicker}</p>
      <h3 id="united-value-title" className="mt-2 text-2xl font-black sm:text-3xl">{c.valueTitle}</h3>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {c.valueBlocks.map(([tag, title, body]) => (
          <article key={tag} className="border-2 bg-white p-5 sm:p-6" style={{ borderColor: INK }}>
            <p className="text-[11px] font-black tracking-[.18em]" style={{ color: ORANGE }}>{tag}</p>
            <h4 className="mt-3 text-xl font-black leading-snug">{title}</h4>
            <p className="mt-3 text-sm leading-7">{body}</p>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-7">
        {c.valueCloseA}
        <a href={localePath(locale, "contact")} className="font-black underline">{c.valueCloseLink}</a>
        {c.valueCloseB}
      </p>
    </section>
  );
}

export function UnitedCalendarI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <section id="united-calendar" className="mt-10 scroll-mt-24" aria-labelledby="united-calendar-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>{c.calKicker}</p>
      <h3 id="united-calendar-title" className="mt-2 text-2xl font-black sm:text-3xl">{c.calTitle}</h3>
      <p className="mt-3 max-w-3xl text-sm leading-7">{c.calIntro}</p>
      <div className="mt-5 bg-white">
        {c.calRows.map(([date, title, body], i) => {
          const link = calHref(i, c);
          return (
            <a key={title} href={link.href} hrefLang={link.hrefLang} className="grid gap-2 border-t-2 px-4 py-4 transition hover:bg-[#F6F5F1] sm:grid-cols-[220px_1fr] sm:gap-4 sm:px-5" style={{ borderColor: INK }}>
              <span className="text-lg font-black" style={{ color: ORANGE }}>{date}</span>
              <span>
                <strong className="block text-base font-black">{title}</strong>
                <span className="mt-1 block text-sm leading-7">{body}</span>
              </span>
            </a>
          );
        })}
        <div className="border-t-2" style={{ borderColor: INK }} />
      </div>
    </section>
  );
}

export function UnitedSeasonProofI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <section className="mt-10 bg-white p-5 sm:p-8" style={{ borderTop: `4px solid ${INK}` }} aria-labelledby="united-proof-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>{c.proofKicker}</p>
      <h3 id="united-proof-title" className="mt-2 text-2xl font-black sm:text-3xl">{c.proofTitle}</h3>
      <p className="mt-3 max-w-3xl text-sm leading-7">{c.proofIntro}</p>
      <div className="mt-6">
        {c.proofRows.map(([date, place, body]) => (
          <div key={place + date} className="grid gap-1 border-t-2 py-4 sm:grid-cols-[110px_190px_1fr] sm:gap-4" style={{ borderColor: INK }}>
            <span className="text-lg font-black" style={{ color: ORANGE }}>{date}</span>
            <strong className="font-black">{place}</strong>
            <span className="text-sm leading-7">{body}</span>
          </div>
        ))}
        <div className="border-t-2" style={{ borderColor: INK }} />
      </div>
      <p className="mt-5 text-sm leading-7">
        {c.proofCloseA}
        <a href={c.resultsHref} hrefLang={c.resultsHrefLang} className="font-black underline">{c.proofCloseLink}</a>
        {c.proofCloseB}
      </p>
    </section>
  );
}

export function UnitedCtaBandI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <section className="mt-10 px-5 py-8 sm:px-8 sm:py-10" style={{ background: ORANGE, color: INK }} aria-labelledby="united-cta-title">
      <p className="text-xs font-black tracking-[.25em]">{c.ctaKicker}</p>
      <h3 id="united-cta-title" className="mt-3 text-3xl font-black leading-tight sm:text-4xl">{c.ctaTitle}</h3>
      <p className="mt-4 max-w-3xl text-sm font-bold leading-7">{c.ctaBody}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="#united-tournaments" className="inline-flex min-h-[52px] items-center justify-center px-6 py-3 text-base font-black text-white" style={{ background: INK }}>{c.ctaEvent}</a>
        <a href={localePath(locale, "contact")} className="inline-flex min-h-[52px] items-center justify-center border-2 bg-white px-6 py-3 text-base font-black" style={{ borderColor: INK }}>{c.ctaAsk}</a>
      </div>
    </section>
  );
}

export function UnitedStatsI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <section className="mt-10 bg-white p-5 sm:p-8" style={{ borderTop: `4px solid ${ORANGE}` }} aria-labelledby="united-stats-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>{c.statsKicker}</p>
      <h3 id="united-stats-title" className="mt-2 text-2xl font-black sm:text-3xl">{c.statsTitle}</h3>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {c.stats.map(([value, label, note]) => (
          <div key={label} className="border-t-2 pt-4" style={{ borderColor: INK }}>
            <p className="text-4xl font-black tracking-tight" style={{ color: ORANGE }}>{value}</p>
            <p className="mt-2 font-bold">{label}</p>
            <p className="mt-1 text-xs leading-6 text-black/60">{note}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs leading-6 text-black/60">
        {c.statsNoteA}
        <a href={c.resultsHref} hrefLang={c.resultsHrefLang} className="font-bold underline">{c.statsNoteLink}</a>
        {c.statsNoteB}
      </p>
    </section>
  );
}

export function UnitedPaymentPolicyI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <section className="mt-10 p-5 text-[#F5F2EA] sm:p-8" style={{ background: INK }} aria-labelledby="united-payment-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>{c.payKicker}</p>
      <h3 id="united-payment-title" className="mt-2 text-2xl font-black sm:text-3xl">{c.payTitle}</h3>
      <p className="mt-4 max-w-3xl text-sm leading-7">
        {c.payBodyA}
        <strong>{c.payBodyStrong}</strong>
        {c.payBodyB}
      </p>
      <p className="mt-4 max-w-3xl border-l-4 p-4 text-sm font-bold leading-7" style={{ borderColor: ORANGE, background: "rgba(255,255,255,.06)" }}>
        {c.payFramed}
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {c.payBands.map(([when, what]) => (
          <div key={when} className="border border-white/30 p-4">
            <p className="text-xs font-bold text-[#B39A62]">{c.payBandLabel}</p>
            <p className="mt-1 font-black">{when}</p>
            <p className="mt-2 text-lg font-black" style={{ color: ORANGE }}>{what}</p>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm leading-7">{c.payClose}</p>
    </section>
  );
}

export function UnitedSponsorsI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <section className="mt-10 bg-white p-5 sm:p-8" style={{ borderTop: `4px solid ${INK}` }} aria-labelledby="united-sponsors-title">
      <p className="text-xs font-black tracking-[.25em]" style={{ color: ORANGE }}>{c.sponKicker}</p>
      <h3 id="united-sponsors-title" className="mt-2 text-2xl font-black sm:text-3xl">{c.sponTitle}</h3>
      <p className="mt-3 max-w-3xl text-sm leading-7">{c.sponIntro}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.partners.map(([name, body]) => (
          <article key={name} className="border-t-2 pt-4" style={{ borderColor: ORANGE }}>
            <h4 className="font-black">{name}</h4>
            <p className="mt-2 text-sm leading-7">{body}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-black/15 pt-5">
        <p className="text-sm leading-7">{c.sponClose}</p>
        <a href={localePath(locale, "contact")} className="inline-flex min-h-[48px] items-center justify-center px-5 py-3 font-bold text-white" style={{ background: ORANGE }}>{c.sponButton}</a>
      </div>
    </section>
  );
}

export function UnitedContactBandI18n({ locale }: { locale: OverseasLocale }) {
  const c = copy[locale];
  return (
    <section className="mt-10 px-5 py-6 sm:px-8" style={{ background: ORANGE, color: INK }} aria-labelledby="united-contact-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-black tracking-[.25em]">{c.contactKicker}</p>
          <h3 id="united-contact-title" className="mt-2 text-xl font-black sm:text-2xl">{c.contactTitle}</h3>
          <p className="mt-2 max-w-2xl text-sm font-bold leading-7">{c.contactBody}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="#united-tournaments" className="inline-flex min-h-[48px] items-center justify-center px-5 py-3 font-bold text-white" style={{ background: INK }}>{c.contactEvent}</a>
          <a href={localePath(locale, "contact")} className="inline-flex min-h-[48px] items-center justify-center border-2 bg-white px-5 py-3 font-bold" style={{ borderColor: INK, color: INK }}>{c.contactButton}</a>
        </div>
      </div>
    </section>
  );
}
