import Image from "next/image";
import { SiteFrame } from "./site-frame";
import styles from "./results-page.module.css";

/**
 * RBA Track Record (/ja/results, /results).
 *
 * Every fact on this page is drawn from RBA's own records and public
 * announcements; the source for each item is listed in
 * ~/workspace/proactivity/homepage-results-page-2026-12-27/RESULTS_BUILD.md.
 * Rules applied when writing this page:
 * - Only completed activities are listed as results. Future events
 *   (Fukuoka 27 Dec, Saga 28–29 Dec 2026, everything in 2027) are excluded.
 * - Numbers are used only where a record supports them; capacities and
 *   expected attendance are never presented as actual participation.
 * - The Saga 28 Dec venue name is never published.
 * - No JPY prices on either language version.
 */

export type ResultsLocale = "ja" | "en" | "zh-tw" | "zh-cn";

type Num = { value: string; label: string; note?: string };
type TItem = { date: string; title: string; body: string; link?: { label: string; href: string } };
type Cat = {
  tag: string; title: string; text: string;
  items: [string, string][];
  img: { src: string; w: number; h: number; alt: string };
  link?: { label: string; href: string };
};
type Partner = { name: string; body: string };

type Copy = {
  lang: string;
  kicker: string; title: string; lead: string;
  heroAlt: string; heroCaption: string;
  numbersTitle: string; numbers: Num[];
  timelineTitle: string; timelineLead: string; timeline: TItem[];
  catTitle: string; cats: Cat[];
  partnerTitle: string; partnerLead: string; partners: Partner[];
  closingTitle: string; closingBody: string;
  ctas: { label: string; href: string; primary?: boolean }[];
  sourceNote: string;
};

const copy: Record<ResultsLocale, Copy> = {
  ja: {
    lang: "ja",
    kicker: "RBA TRACK RECORD — 実績",
    title: "積み重ねてきた、現場の記録。",
    lead: "Riot Basketball Academy（RBA）は2020年、宮城・仙台に生まれました。国内各地のクリニックとキャンプ、海外のチームとの交流、指導者の学び。その歩みの中から、開催記録と公式発表で確認できる実績だけを、このページに残します。",
    heroAlt: "バスケットボールのコート",
    heroCaption: "仙台を拠点に、全国各地と海外へ。RBAの活動はコートの上から広がってきました。",
    numbersTitle: "数字で見るRBA",
    numbers: [
      { value: "2020", label: "RBA創設（宮城・仙台）", note: "拠点はRTB（Riot Training Base）" },
      { value: "4,000名以上", label: "これまでに全国で指導した選手", note: "RBA公式サイト掲載値" },
      { value: "3か国", label: "沖縄国際ユースキャンプ2026の参加国・地域", note: "日本・台湾・韓国" },
      { value: "9,136", label: "Instagram公式アカウントのフォロワー", note: "2026年12月26日時点" },
    ],
    timelineTitle: "年表",
    timelineLead: "創設から現在までの主な歩みです。開催前の予定は含めていません。",
    timeline: [
      { date: "2020", title: "RBA創設", body: "宮城・仙台で Riot Basketball Academy が生まれ、RTB（Riot Training Base）を拠点にユース育成の活動を始めた。" },
      { date: "2026.08.22–23", title: "広瀬NEXUSスポーツ少年団 クリニック（宮城・角田）", body: "Anybase 2day's（角田総合体育館）の1日目に、仙台市青葉区のミニバスケットボールチーム・広瀬NEXUSスポーツ少年団へのクリニックを担当した。" },
      { date: "2026.10", title: "ドイツ・ケムニッツのユース選手が来日", body: "ESV Lok Chemnitz のユース選手たちが約2週間日本に滞在し、大宮北高校などで日本の選手と練習・交流試合を行った。地元紙 Freie Presse が2026年11月12日にこの遠征を報じた。", link: { label: "公式ストーリーを読む", href: "/ja/stories/chemnitz" } },
      { date: "2026.10.25", title: "BACKBONE 3x3 Chiba（千葉）", body: "HBC Wolves 主催の BACKBONE 3x3 Chiba が開催され、RBAは指導・監修として公式に参画した。" },
      { date: "2026.10.16–18", title: "ペナンクリニック（マレーシア）", body: "マレーシア・ペナンで、現地の Coach Tan と Super Hoop の協力のもと、選手および指導者を対象とした全7回のクリニックを実施した。" },
      { date: "2026.10.31", title: "宮古 1DAY CLINIC（岩手・宮古）", body: "千徳地区体育館で、小学5年生〜中学3年生を対象に1DAYクリニックを開催し、約12名の選手が参加した。" },
      { date: "2026.11.07–08", title: "志津川育成キャンプ（宮城・南三陸）", body: "志津川自然の家で、小学4年生〜中学3年生の育成キャンプを開催した。" },
      { date: "2026.11.14", title: "沖縄クリニック（沖縄・豊見城）", body: "伊良波小学校で、小学4年生〜中学3年生を対象にクリニックを開催した。" },
      { date: "2026.11", title: "たつの育成キャンプ（兵庫・たつの）", body: "兵庫県たつの市で育成キャンプを開催し、地元チームの選手・スタッフ・保護者と時間をともにした。" },
      { date: "2026.11.25", title: "Torsten Loibl オンラインセミナー", body: "レバンガ北海道ヘッドコーチの Torsten Loibl 氏を講師に迎え、指導者向けオンラインセミナー「現代バスケットボールにおけるシューターの育成と活用」を開催した。" },
      { date: "2026.11.29", title: "鹿児島クリニック（鹿児島）", body: "BASTET × RBA として、錦江湾高校体育館で小・中・高校生を対象にクリニックを開催した。" },
      { date: "2026.12", title: "361° Japan とのパートナー契約を締結", body: "361° Japan とのパートナー契約を締結。シューズ・ウェアなどの商品提供を受けた（12月16日）。" },
      { date: "2026.12.11–13", title: "台北育成クリニック（台湾・台北）", body: "SPARTANS Taiwan とともに台北（天母・内湖・林口）で育成クリニックを開催。天母会場のセッションは満員となった。" },
      { date: "2026.12.19", title: "361° Japan による全国クリニック支援を発表", body: "361° Japan がRBAの全国クリニックを支援することを発表した。クリニックでの表彰などを通じて、各地の選手を後押しする。" },
      { date: "2026.12.21", title: "RBA × UNIFY OKINAWA クリニック（沖縄・名護）", body: "久志体育館で、UNIFY OKINAWA とのクリニックを開催した（有料参加10名）。" },
      { date: "2026.12.22–24", title: "沖縄国際ユースキャンプ2026（沖縄・糸満）", body: "沖縄県立糸満青少年の家で2泊3日の国際ユースキャンプを SPARTANS Taiwan と共催。日本・台湾・韓国の7〜18歳の選手が、練習・試合・共同生活をともにした。韓国の選手1名は、所属クラブを変えずに RBA UNITED から個人参加した。", link: { label: "開催報告を読む（英語）", href: "/international/okinawa-camp-2026" } },
    ],
    catTitle: "分野別の実績",
    cats: [
      {
        tag: "DOMESTIC", title: "国内クリニック・キャンプ",
        text: "仙台を拠点に、宮城・岩手・兵庫・鹿児島・沖縄など各地へ出向き、クリニックとキャンプを開催してきました。地元のチームやスポーツ少年団と連携し、今の所属チームのまま参加できる形を大切にしています。",
        items: [
          ["宮城", "仙台でのスクール・クリニック、角田での少年団クリニック、志津川育成キャンプ"],
          ["岩手", "宮古 1DAY CLINIC（2026年10月31日）"],
          ["兵庫", "たつの育成キャンプ（2026年11月）"],
          ["鹿児島", "BASTET × RBA クリニック（2026年11月29日）"],
          ["沖縄", "沖縄クリニック、UNIFY OKINAWA クリニック、沖縄国際ユースキャンプ"],
        ],
        img: { src: "/media/shizugawa-2026/team.webp", w: 1280, h: 960, alt: "志津川育成キャンプに参加した選手たちの集合写真" },
      },
      {
        tag: "INTERNATIONAL", title: "国際交流",
        text: "台湾の SPARTANS との共催キャンプと台北クリニック、マレーシア（ペナン／クアラルンプール）での複数回のクリニック、ドイツ・ケムニッツとの交流など、国境を越えた育成の場を作ってきました。所属チームを変えずに海外の選手と交わる RBA UNITED の形も、その延長にあります。",
        items: [
          ["沖縄", "日本・台湾・韓国の選手が集った国際ユースキャンプ（2026年12月）"],
          ["台湾", "台北育成クリニック（2026年12月、天母会場は満員）"],
          ["マレーシア", "ペナンで全7回のクリニック（2026年10月）。ペナン／クアラルンプールで複数回の実施実績"],
          ["ドイツ", "ESV Lok Chemnitz のユース選手の来日（2026年10月）"],
        ],
        img: { src: "/media/okinawa-camp-2026/practice.jpg", w: 576, h: 1024, alt: "沖縄国際ユースキャンプでの練習風景" },
        link: { label: "沖縄キャンプ開催報告（英語）", href: "/international/okinawa-camp-2026" },
      },
      {
        tag: "COACH EDUCATION", title: "指導者育成",
        text: "選手の育成と並んで、指導者の学びの場も作ってきました。B.LEAGUEクラブのヘッドコーチを講師に迎えたセミナー、大会での指導・監修、そして指導者が学び続けるためのコミュニティ D-HUB です。",
        items: [
          ["セミナー", "Torsten Loibl オンラインセミナー（2026年11月25日）"],
          ["指導・監修", "BACKBONE 3x3 Chiba（HBC Wolves 主催、2026年10月25日）"],
          ["D-HUB", "指導者の継続学習コミュニティ。有料メンバーシップを2026年12月に開始"],
        ],
        img: { src: "/media/torsten-clinic/coach.jpg", w: 1206, h: 676, alt: "選手に指導する Torsten Loibl 氏" },
      },
      {
        tag: "COMMUNITY", title: "地域とともに",
        text: "RBAの活動は、開催地のチーム、学校、企業、施設に支えられています。沖縄キャンプでは地元企業から食材提供や車両の協力を受け、各地のクリニックは地元のコーチや保護者の協力で成り立ってきました。",
        items: [
          ["宮城", "広瀬NEXUSスポーツ少年団など、地元チームとの連携"],
          ["沖縄", "UNIFY OKINAWA との共催クリニック、地元企業の協力"],
          ["全国", "開催地ごとのチーム・学校・施設との連携でクリニックを実施"],
        ],
        img: { src: "/media/support/clinic-players.jpg", w: 1536, h: 1152, alt: "クリニックに参加した選手たちの集合写真" },
      },
    ],
    partnerTitle: "パートナー・支援",
    partnerLead: "RBAの活動を支えるパートナーと支援の記録です（公表済みのもののみ）。",
    partners: [
      { name: "361° Japan", body: "2026年12月にパートナー契約を締結。全国クリニックへの支援が発表され、シューズ・ウェアなどの商品提供を受けている。" },
      { name: "SPARTANS Taiwan", body: "台湾のパートナー。提携は2026年10月に公表。沖縄国際ユースキャンプと台北育成クリニックを共催した。" },
      { name: "HBC Wolves", body: "BACKBONE の主催パートナー。RBAは指導・監修として参画している。" },
      { name: "TIMEX", body: "沖縄国際ユースキャンプ2026の公式タイムキーパーとして、RBA公式サイトに掲載。" },
      { name: "有限会社 中神工務店", body: "2026年3月から8月にかけて、RBAの育成活動を支えた協賛企業。" },
      { name: "合同会社 KHM", body: "地域連携パートナーとして、公式パートナー紹介に掲載。" },
    ],
    closingTitle: "実績は、これからも積み重なります。",
    closingBody: "数字の大きさよりも、一回ごとの現場を確かに積み上げること。RBAの継続プランと国際交流の入口は、こちらからご覧いただけます。",
    ctas: [
      { label: "継続プラン・会員を見る", href: "/ja/membership", primary: true },
      { label: "海外連携を相談する", href: "/ja/international" },
      { label: "お問い合わせ", href: "/ja/contact" },
    ],
    sourceNote: "このページの日付と数字は、RBAの開催記録、公式発表、公式サイトの掲載情報に基づきます。定員や予定人数を参加実績として表示することはしていません。",
  },
  en: {
    lang: "en",
    kicker: "RBA TRACK RECORD",
    title: "A record built on the court.",
    lead: "Riot Basketball Academy (RBA) was founded in Sendai, Miyagi, in 2020. Since then we have run clinics and camps across Japan, built exchanges with teams overseas, and created places for coaches to keep learning. This page lists only what our delivery records and public announcements can stand behind.",
    heroAlt: "A basketball court",
    heroCaption: "From our base in Sendai, RBA's work has spread to courts across Japan and overseas.",
    numbersTitle: "RBA in numbers",
    numbers: [
      { value: "2020", label: "Founded in Sendai, Miyagi", note: "Based at RTB (Riot Training Base)" },
      { value: "4,000+", label: "Players coached across Japan", note: "As published on RBA's official site" },
      { value: "3", label: "Countries at the Okinawa International Youth Camp 2026", note: "Japan, Taiwan and Korea" },
      { value: "9,136", label: "Followers on RBA's official Instagram", note: "As of 26 December 2026" },
    ],
    timelineTitle: "Timeline",
    timelineLead: "The main steps from our founding to today. Upcoming events are not included.",
    timeline: [
      { date: "2020", title: "RBA is founded", body: "Riot Basketball Academy begins in Sendai, Miyagi, based at RTB (Riot Training Base), working in youth development." },
      { date: "22–23 Aug 2026", title: "Clinic for Hirose NEXUS (Kakuda, Miyagi)", body: "RBA led the day-one clinic for Hirose NEXUS, a mini-basketball team from Aoba Ward, Sendai, at the Anybase 2day's event at Kakuda General Gymnasium." },
      { date: "Oct 2026", title: "Youth players from Chemnitz, Germany, visit Japan", body: "Players from ESV Lok Chemnitz stayed in Japan for about two weeks, practising and playing exchange games with Japanese players at Omiya Kita High School and elsewhere. The Chemnitz newspaper Freie Presse reported the trip on 12 November 2026.", link: { label: "Read the story", href: "/stories/chemnitz" } },
      { date: "25 Oct 2026", title: "BACKBONE 3x3 Chiba", body: "BACKBONE 3x3 Chiba, organised by HBC Wolves, was held with RBA officially providing coaching guidance and supervision." },
      { date: "16–18 Oct 2026", title: "Penang clinics (Malaysia)", body: "Seven clinic sessions for players and coaches held in Penang, Malaysia, with local coach Tan and Super Hoop." },
      { date: "31 Oct 2026", title: "Miyako 1DAY CLINIC (Miyako, Iwate)", body: "A one-day clinic for elementary grade 5 to junior-high grade 3 players at Sentoku District Gymnasium, with about 12 players taking part." },
      { date: "7–8 Nov 2026", title: "Shizugawa Development Camp (Minamisanriku, Miyagi)", body: "A development camp for elementary grade 4 to junior-high grade 3 players at Shizugawa Nature House." },
      { date: "14 Nov 2026", title: "Okinawa Clinic (Tomigusuku, Okinawa)", body: "A clinic for elementary grade 4 to junior-high grade 3 players at Iraha Elementary School." },
      { date: "Nov 2026", title: "Tatsuno Development Camp (Tatsuno, Hyogo)", body: "A development camp held in Tatsuno, Hyogo, together with the local team's players, staff and families." },
      { date: "25 Nov 2026", title: "Torsten Loibl online seminar", body: "An online seminar for coaches with Torsten Loibl, head coach of Levanga Hokkaido, on developing and using shooters in the modern game." },
      { date: "29 Nov 2026", title: "Kagoshima Clinic (Kagoshima)", body: "A clinic as BASTET × RBA for elementary, junior-high and high-school players at Kinko Bay High School gymnasium." },
      { date: "Dec 2026", title: "Partner agreement with 361° Japan", body: "RBA concluded a partner agreement with 361° Japan, and received product support including shoes and apparel (delivered 16 December)." },
      { date: "11–13 Dec 2026", title: "Taipei Development Clinic (Taipei, Taiwan)", body: "Development clinics held with SPARTANS Taiwan across Taipei (Tianmu, Neihu and Linkou). The Tianmu session was fully booked." },
      { date: "19 Dec 2026", title: "361° Japan announces nationwide clinic support", body: "361° Japan announced its support for RBA's clinics across Japan, including awards at clinics to encourage players in each region." },
      { date: "21 Dec 2026", title: "RBA × UNIFY OKINAWA Clinic (Nago, Okinawa)", body: "A clinic held with UNIFY OKINAWA at Kushi Gymnasium, with 10 paying participants." },
      { date: "22–24 Dec 2026", title: "Okinawa International Youth Camp 2026 (Itoman, Okinawa)", body: "A three-day residential camp at the Okinawa Prefectural Itoman Youth Home, co-hosted with SPARTANS Taiwan. Players aged 7–18 from Japan, Taiwan and Korea trained, played and stayed together. One Korean player joined individually through RBA UNITED, keeping his home club.", link: { label: "Read the camp report", href: "/international/okinawa-camp-2026" } },
    ],
    catTitle: "Results by field",
    cats: [
      {
        tag: "DOMESTIC", title: "Clinics & camps across Japan",
        text: "From our base in Sendai, RBA travels to run clinics and camps — Miyagi, Iwate, Hyogo, Kagoshima, Okinawa and beyond — working with local teams and youth sports clubs, and keeping players' existing team memberships intact.",
        items: [
          ["Miyagi", "School and clinics in Sendai, a youth-club clinic in Kakuda, the Shizugawa Development Camp"],
          ["Iwate", "Miyako 1DAY CLINIC (31 October 2026)"],
          ["Hyogo", "Tatsuno Development Camp (November 2026)"],
          ["Kagoshima", "BASTET × RBA clinic (29 November 2026)"],
          ["Okinawa", "Okinawa Clinic, the UNIFY OKINAWA clinic and the Okinawa International Youth Camp"],
        ],
        img: { src: "/media/shizugawa-2026/team.webp", w: 1280, h: 960, alt: "Players at the Shizugawa Development Camp" },
      },
      {
        tag: "INTERNATIONAL", title: "International exchange",
        text: "A co-hosted camp and clinics with SPARTANS Taiwan, multiple clinics in Malaysia (Penang and Kuala Lumpur), and an exchange with Chemnitz, Germany — RBA builds development settings that cross borders. RBA UNITED extends the same idea: players meet the world without changing their home club.",
        items: [
          ["Okinawa", "International youth camp with players from Japan, Taiwan and Korea (December 2026)"],
          ["Taiwan", "Taipei Development Clinic (December 2026; the Tianmu session was fully booked)"],
          ["Malaysia", "Seven clinic sessions in Penang (October 2026); clinics held multiple times in Penang and Kuala Lumpur"],
          ["Germany", "Youth players from ESV Lok Chemnitz visit Japan (October 2026)"],
        ],
        img: { src: "/media/okinawa-camp-2026/practice.jpg", w: 576, h: 1024, alt: "Practice at the Okinawa International Youth Camp" },
        link: { label: "Read the Okinawa camp report", href: "/international/okinawa-camp-2026" },
      },
      {
        tag: "COACH EDUCATION", title: "Coach education",
        text: "Alongside player development, RBA creates places for coaches to learn: a seminar led by a B.LEAGUE head coach, coaching guidance and supervision at a 3x3 event, and D-HUB, a continuing-learning community for coaches.",
        items: [
          ["Seminar", "Torsten Loibl online seminar (25 November 2026)"],
          ["Guidance", "BACKBONE 3x3 Chiba, organised by HBC Wolves (25 October 2026)"],
          ["D-HUB", "A continuing-learning community for coaches; paid membership began in December 2026"],
        ],
        img: { src: "/media/torsten-clinic/coach.jpg", w: 1206, h: 676, alt: "Torsten Loibl coaching players" },
      },
      {
        tag: "COMMUNITY", title: "With local communities",
        text: "RBA's work is supported by the teams, schools, companies and venues of the places we visit. At the Okinawa camp, local companies contributed food and vehicle support, and every clinic stands on the help of local coaches and families.",
        items: [
          ["Miyagi", "Working with local teams such as Hirose NEXUS Sports Youth Club"],
          ["Okinawa", "A co-hosted clinic with UNIFY OKINAWA and support from local companies"],
          ["Across Japan", "Clinics delivered with local teams, schools and venues in each host city"],
        ],
        img: { src: "/media/support/clinic-players.jpg", w: 1536, h: 1152, alt: "Players at an RBA clinic" },
      },
    ],
    partnerTitle: "Partners & support",
    partnerLead: "A record of the partners and supporters behind RBA's work — published relationships only.",
    partners: [
      { name: "361° Japan", body: "Partner agreement concluded in December 2026. Nationwide clinic support announced, with product support including shoes and apparel." },
      { name: "SPARTANS Taiwan", body: "Taiwan partner; the partnership was made public in October 2026. Co-hosted the Okinawa International Youth Camp and the Taipei Development Clinic." },
      { name: "HBC Wolves", body: "Organiser of BACKBONE. RBA participates as coaching guidance and supervision." },
      { name: "TIMEX", body: "Listed on RBA's official site as the official timekeeper of the Okinawa International Youth Camp 2026." },
      { name: "Nakagami Komuten Co., Ltd.", body: "A sponsor that supported RBA's development activities from March to August 2026." },
      { name: "KHM LLC", body: "Listed in RBA's official partner introductions as a regional partner." },
    ],
    closingTitle: "The record keeps growing.",
    closingBody: "More than big numbers, we value stacking each session, camp and exchange with care. Start with an enquiry — no booking or payment is created by asking.",
    ctas: [
      { label: "Partner with RBA", href: "/international/partner-with-us", primary: true },
      { label: "International programmes", href: "/international" },
      { label: "Contact RBA", href: "/contact" },
    ],
    sourceNote: "Dates and figures on this page are based on RBA's delivery records, official announcements and information published on this site. Capacities and expected attendance are never presented as actual participation.",
  },
  "zh-tw": {
    "lang": "zh-Hant-TW",
    "kicker": "RBA TRACK RECORD — 實績",
    "title": "累積至今的，現場紀錄。",
    "lead": "Riot Basketball Academy（RBA）於2020年在宮城・仙台誕生。日本各地的訓練營與營隊、與海外球隊的交流、教練的學習場域——在這段歷程中，我們只把能以舉辦紀錄與官方發表確認的實績，留在這個頁面上。",
    "heroAlt": "籃球場",
    "heroCaption": "以仙台為據點，走向日本各地與海外。RBA的活動從球場上擴展開來。",
    "numbersTitle": "用數字看RBA",
    "numbers": [
      {
        "value": "2020",
        "label": "RBA創設（宮城・仙台）",
        "note": "據點為RTB（Riot Training Base）"
      },
      {
        "value": "4,000人以上",
        "label": "至今在日本各地指導過的球員",
        "note": "RBA官方網站刊載值"
      },
      {
        "value": "3個國家・地區",
        "label": "沖繩國際青少年營隊2026的參加國家・地區",
        "note": "日本・台灣・韓國"
      },
      {
        "value": "9,136",
        "label": "Instagram官方帳號追蹤人數",
        "note": "截至2026年12月26日"
      }
    ],
    "timelineTitle": "年表",
    "timelineLead": "從創設到現在的主要歷程。不包含尚未舉辦的預定活動。",
    "timeline": [
      {
        "date": "2020",
        "title": "RBA創設",
        "body": "Riot Basketball Academy 在宮城・仙台誕生，以 RTB（Riot Training Base）為據點，展開青少年培育活動。"
      },
      {
        "date": "2026.08.22–23",
        "title": "廣瀨NEXUS體育少年團訓練營（宮城・角田）",
        "body": "在 Anybase 2day's（角田綜合體育館）的第一天，負責仙台市青葉區迷你籃球隊・廣瀨NEXUS體育少年團的訓練營。"
      },
      {
        "date": "2026.10",
        "title": "德國開姆尼茨的青少年球員來日",
        "body": "ESV Lok Chemnitz 的青少年球員在日本停留約兩週，在大宮北高校等地與日本球員一起練習並進行交流賽。當地報紙 Freie Presse 於2026年11月12日報導了這次遠征。",
        "link": {
          "label": "閱讀官方故事",
          "href": "/zh-tw/stories/chemnitz"
        }
      },
      {
        "date": "2026.10.25",
        "title": "BACKBONE 3x3 Chiba（千葉）",
        "body": "由 HBC Wolves 主辦的 BACKBONE 3x3 Chiba 舉行，RBA以指導・監修的身分正式參與。"
      },
      {
        "date": "2026.10.16–18",
        "title": "檳城訓練營（馬來西亞）",
        "body": "在馬來西亞檳城，在當地 Coach Tan 與 Super Hoop 的協助下，為球員與教練舉辦了共7場訓練營。"
      },
      {
        "date": "2026.10.31",
        "title": "宮古 1DAY CLINIC（岩手・宮古）",
        "body": "在千德地區體育館，為小學5年級到國中3年級舉辦1日訓練營，約12名球員參加。"
      },
      {
        "date": "2026.11.07–08",
        "title": "志津川培育營隊（宮城・南三陸）",
        "body": "在志津川自然之家，為小學4年級到國中3年級舉辦培育營隊。"
      },
      {
        "date": "2026.11.14",
        "title": "沖繩訓練營（沖繩・豐見城）",
        "body": "在伊良波小學，為小學4年級到國中3年級舉辦訓練營。"
      },
      {
        "date": "2026.11",
        "title": "龍野培育營隊（兵庫・龍野）",
        "body": "在兵庫縣龍野市舉辦培育營隊，與當地球隊的球員、工作人員與家長共度時光。"
      },
      {
        "date": "2026.11.25",
        "title": "Torsten Loibl 線上講座",
        "body": "邀請 Levanga 北海道主教練 Torsten Loibl 擔任講師，舉辦教練線上講座「現代籃球中的射手培養與運用」。"
      },
      {
        "date": "2026.11.29",
        "title": "鹿兒島訓練營（鹿兒島）",
        "body": "以 BASTET × RBA 之名，在錦江灣高中體育館為國小、國中、高中球員舉辦訓練營。"
      },
      {
        "date": "2026.12",
        "title": "與 361° Japan 簽訂合作夥伴契約",
        "body": "與 361° Japan 簽訂合作夥伴契約，並獲得球鞋、服飾等產品提供（12月16日）。"
      },
      {
        "date": "2026.12.11–13",
        "title": "台北培育訓練營（台灣・台北）",
        "body": "與 SPARTANS Taiwan 在台北（天母・內湖・林口）共同舉辦培育訓練營。天母場次額滿。"
      },
      {
        "date": "2026.12.19",
        "title": "361° Japan 宣布支援全國訓練營",
        "body": "361° Japan 宣布支援 RBA 的全國訓練營，透過訓練營中的表揚等方式，支持各地的球員。"
      },
      {
        "date": "2026.12.21",
        "title": "RBA × UNIFY OKINAWA 訓練營（沖繩・名護）",
        "body": "在久志體育館，與 UNIFY OKINAWA 共同舉辦訓練營（付費參加10人）。"
      },
      {
        "date": "2026.12.22–24",
        "title": "沖繩國際青少年營隊2026（沖繩・糸滿）",
        "body": "在沖繩縣立糸滿青少年之家，與 SPARTANS Taiwan 共辦2晚3天的國際青少年營隊。來自日本、台灣、韓國，7到18歲的球員一起練習、比賽、共同生活。其中一位韓國球員在不更換所屬俱樂部的情况下，透過 RBA UNITED 以個人身分參加。",
        "link": {
          "label": "閱讀舉辦報告",
          "href": "/zh-tw/international/okinawa-camp-2026"
        }
      }
    ],
    "catTitle": "依領域的實績",
    "cats": [
      {
        "tag": "DOMESTIC",
        "title": "日本國內訓練營・營隊",
        "text": "以仙台為據點，前往宮城、岩手、兵庫、鹿兒島、沖繩等地舉辦訓練營與營隊。與當地球隊和體育少年團合作，並珍惜讓球員能以目前所屬球隊的身分參加的形式。",
        "items": [
          [
            "宮城",
            "仙台的學校・訓練營、角田的少年團訓練營、志津川培育營隊"
          ],
          [
            "岩手",
            "宮古 1DAY CLINIC（2026年10月31日）"
          ],
          [
            "兵庫",
            "龍野培育營隊（2026年11月）"
          ],
          [
            "鹿兒島",
            "BASTET × RBA 訓練營（2026年11月29日）"
          ],
          [
            "沖繩",
            "沖繩訓練營、UNIFY OKINAWA 訓練營、沖繩國際青少年營隊"
          ]
        ],
        "img": {
          "src": "/media/shizugawa-2026/team.webp",
          "w": 1280,
          "h": 960,
          "alt": "參加志津川培育營隊的球員合照"
        }
      },
      {
        "tag": "INTERNATIONAL",
        "title": "國際交流",
        "text": "與 SPARTANS Taiwan 共辦的營隊與台北訓練營、在馬來西亞（檳城／吉隆坡）的多次訓練營、與德國開姆尼茨的交流等，我們持續打造跨越國界的培育場域。不更換所屬球隊、與海外球員相遇的 RBA UNITED 形式，也是這條線的延伸。",
        "items": [
          [
            "沖繩",
            "日本・台灣・韓國球員齊聚的國際青少年營隊（2026年12月）"
          ],
          [
            "台灣",
            "台北培育訓練營（2026年12月，天母場次額滿）"
          ],
          [
            "馬來西亞",
            "在檳城共7場訓練營（2026年10月）。在檳城／吉隆坡有多次舉辦實績"
          ],
          [
            "德國",
            "ESV Lok Chemnitz 青少年球員來日（2026年10月）"
          ]
        ],
        "img": {
          "src": "/media/okinawa-camp-2026/practice.jpg",
          "w": 576,
          "h": 1024,
          "alt": "沖繩國際青少年營隊的練習情形"
        },
        "link": {
          "label": "閱讀沖繩營隊舉辦報告",
          "href": "/zh-tw/international/okinawa-camp-2026"
        }
      },
      {
        "tag": "COACH EDUCATION",
        "title": "教練培育",
        "text": "與球員培育並行，我們也打造教練的學習場域。邀請 B.LEAGUE 球隊主教練擔任講師的講座、在賽事中的指導・監修，以及讓教練持續學習的社群 D-HUB。",
        "items": [
          [
            "講座",
            "Torsten Loibl 線上講座（2026年11月25日）"
          ],
          [
            "指導・監修",
            "BACKBONE 3x3 Chiba（HBC Wolves 主辦，2026年10月25日）"
          ],
          [
            "D-HUB",
            "教練的持續學習社群。付費會員制於2026年12月開始"
          ]
        ],
        "img": {
          "src": "/media/torsten-clinic/coach.jpg",
          "w": 1206,
          "h": 676,
          "alt": "指導球員的 Torsten Loibl"
        }
      },
      {
        "tag": "COMMUNITY",
        "title": "與地區同行",
        "text": "RBA 的活動由舉辦地的球隊、學校、企業與場館支撐。在沖繩營隊，我們獲得當地企業提供食材與車輛協助；各地的訓練營也靠當地教練與家長的協助才得以成立。",
        "items": [
          [
            "宮城",
            "與廣瀨NEXUS體育少年團等當地球隊合作"
          ],
          [
            "沖繩",
            "與 UNIFY OKINAWA 共辦訓練營、當地企業的協助"
          ],
          [
            "日本全國",
            "與各舉辦地的球隊・學校・場館合作舉辦訓練營"
          ]
        ],
        "img": {
          "src": "/media/support/clinic-players.jpg",
          "w": 1536,
          "h": 1152,
          "alt": "參加訓練營的球員合照"
        }
      }
    ],
    "partnerTitle": "合作夥伴・支援",
    "partnerLead": "支持 RBA 活動的合作夥伴與支援紀錄（僅限已公開者）。",
    "partners": [
      {
        "name": "361° Japan",
        "body": "2026年12月簽訂合作夥伴契約。已發表對全國訓練營的支援，並獲得球鞋、服飾等產品提供。"
      },
      {
        "name": "SPARTANS Taiwan",
        "body": "台灣的合作夥伴。合作關係於2026年10月公開。共同主辦沖繩國際青少年營隊與台北培育訓練營。"
      },
      {
        "name": "HBC Wolves",
        "body": "BACKBONE 的主辦合作夥伴。RBA 以指導・監修的身分參與。"
      },
      {
        "name": "TIMEX",
        "body": "在 RBA 官方網站上，列為沖繩國際青少年營隊2026的官方計時夥伴。"
      },
      {
        "name": "有限会社 中神工務店",
        "body": "2026年3月至8月期間，支持 RBA 培育活動的贊助企業。"
      },
      {
        "name": "合同会社 KHM",
        "body": "作為地區合作夥伴，刊載於官方合作夥伴介紹。"
      }
    ],
    "closingTitle": "實績，會繼續累積。",
    "closingBody": "比起數字的大小，我們更重視把每一場現場確實地累積起來。國際交流的入口在這裡——洽詢不會產生預約或付款。",
    "ctas": [
      {
        "label": "與 RBA 合作",
        "href": "/zh-tw/international/partner-with-us",
        "primary": true
      },
      {
        "label": "國際交流計畫",
        "href": "/zh-tw/international"
      },
      {
        "label": "聯絡 RBA",
        "href": "/zh-tw/contact"
      }
    ],
    "sourceNote": "本頁的日期與數字，依據 RBA 的舉辦紀錄、官方發表與官方網站刊載資訊。我們不會把名額或預定人數顯示為參加實績。"
  },
  "zh-cn": {
    "lang": "zh-Hans-CN",
    "kicker": "RBA TRACK RECORD — 实绩",
    "title": "累积至今的，现场纪录。",
    "lead": "Riot Basketball Academy（RBA）于2020年在宫城・仙台诞生。日本各地的训练营、与海外球队的交流、教练的学习场域——在这段历程中，我们只把能以举办纪录与官方发表确认的实绩，留在这个页面上。",
    "heroAlt": "篮球场",
    "heroCaption": "以仙台为据点，走向日本各地与海外。RBA的活动从球场上扩展开来。",
    "numbersTitle": "用数字看RBA",
    "numbers": [
      {
        "value": "2020",
        "label": "RBA创设（宫城・仙台）",
        "note": "据点为RTB（Riot Training Base）"
      },
      {
        "value": "4,000人以上",
        "label": "至今在日本各地指导过的球员",
        "note": "RBA官方网站刊载值"
      },
      {
        "value": "3个国家・地区",
        "label": "冲绳国际青少年训练营2026的参加国家・地区",
        "note": "日本・台湾・韩国"
      },
      {
        "value": "9,136",
        "label": "Instagram官方帐号追踪人数",
        "note": "截至2026年12月26日"
      }
    ],
    "timelineTitle": "年表",
    "timelineLead": "从创设到现在的主要历程。不包含尚未举办的预定活动。",
    "timeline": [
      {
        "date": "2020",
        "title": "RBA创设",
        "body": "Riot Basketball Academy 在宫城・仙台诞生，以 RTB（Riot Training Base）为据点，展开青少年培育活动。"
      },
      {
        "date": "2026.08.22–23",
        "title": "广濑NEXUS体育少年团训练营（宫城・角田）",
        "body": "在 Anybase 2day's（角田综合体育馆）的第一天，负责仙台市青叶区迷你篮球队・广濑NEXUS体育少年团的训练营。"
      },
      {
        "date": "2026.10",
        "title": "德国开姆尼茨的青少年球员来日",
        "body": "ESV Lok Chemnitz 的青少年球员在日本停留约两周，在大宫北高校等地与日本球员一起练习并进行交流赛。当地报纸 Freie Presse 于2026年11月12日报导了这次远征。",
        "link": {
          "label": "阅读官方故事",
          "href": "/zh-cn/stories/chemnitz"
        }
      },
      {
        "date": "2026.10.25",
        "title": "BACKBONE 3x3 Chiba（千叶）",
        "body": "由 HBC Wolves 主办的 BACKBONE 3x3 Chiba 举行，RBA以指导・监修的身分正式参与。"
      },
      {
        "date": "2026.10.16–18",
        "title": "槟城训练营（马来西亚）",
        "body": "在马来西亚槟城，在当地 Coach Tan 与 Super Hoop 的协助下，为球员与教练举办了共7场训练营。"
      },
      {
        "date": "2026.10.31",
        "title": "宫古 1DAY CLINIC（岩手・宫古）",
        "body": "在千德地区体育馆，为小学5年级到国中3年级举办1日训练营，约12名球员参加。"
      },
      {
        "date": "2026.11.07–08",
        "title": "志津川培育训练营（宫城・南三陆）",
        "body": "在志津川自然之家，为小学4年级到国中3年级举办培育训练营。"
      },
      {
        "date": "2026.11.14",
        "title": "冲绳训练营（冲绳・丰见城）",
        "body": "在伊良波小学，为小学4年级到国中3年级举办训练营。"
      },
      {
        "date": "2026.11",
        "title": "龙野培育训练营（兵库・龙野）",
        "body": "在兵库县龙野市举办培育训练营，与当地球队的球员、工作人员与家长共度时光。"
      },
      {
        "date": "2026.11.25",
        "title": "Torsten Loibl 在线讲座",
        "body": "邀请 Levanga 北海道主教练 Torsten Loibl 担任讲师，举办教练在线讲座「现代篮球中的射手培养与运用」。"
      },
      {
        "date": "2026.11.29",
        "title": "鹿儿岛训练营（鹿儿岛）",
        "body": "以 BASTET × RBA 之名，在锦江湾高中体育馆为国小、国中、高中球员举办训练营。"
      },
      {
        "date": "2026.12",
        "title": "与 361° Japan 签订合作伙伴契约",
        "body": "与 361° Japan 签订合作伙伴契约，并获得球鞋、服饰等产品提供（12月16日）。"
      },
      {
        "date": "2026.12.11–13",
        "title": "台北培育训练营（台湾・台北）",
        "body": "与 SPARTANS Taiwan 在台北（天母・内湖・林口）共同举办培育训练营。天母场次额满。"
      },
      {
        "date": "2026.12.19",
        "title": "361° Japan 宣布支持全国训练营",
        "body": "361° Japan 宣布支持 RBA 的全国训练营，通过训练营中的表扬等方式，支持各地的球员。"
      },
      {
        "date": "2026.12.21",
        "title": "RBA × UNIFY OKINAWA 训练营（冲绳・名护）",
        "body": "在久志体育馆，与 UNIFY OKINAWA 共同举办训练营（付费参加10人）。"
      },
      {
        "date": "2026.12.22–24",
        "title": "冲绳国际青少年训练营2026（冲绳・糸满）",
        "body": "在冲绳县立糸满青少年之家，与 SPARTANS Taiwan 共办2晚3天的国际青少年训练营。来自日本、台湾、韩国，7到18岁的球员一起练习、比赛、共同生活。其中一位韩国球员在不更换所属俱乐部的情况下，通过 RBA UNITED 以个人身分参加。",
        "link": {
          "label": "阅读举办报告",
          "href": "/zh-cn/international/okinawa-camp-2026"
        }
      }
    ],
    "catTitle": "依领域的实绩",
    "cats": [
      {
        "tag": "DOMESTIC",
        "title": "日本国内训练营・训练营",
        "text": "以仙台为据点，前往宫城、岩手、兵库、鹿儿岛、冲绳等地举办训练营与训练营。与当地球队和体育少年团合作，并珍惜让球员能以目前所属球队的身分参加的形式。",
        "items": [
          [
            "宫城",
            "仙台的学校・训练营、角田的少年团训练营、志津川培育训练营"
          ],
          [
            "岩手",
            "宫古 1DAY CLINIC（2026年10月31日）"
          ],
          [
            "兵库",
            "龙野培育训练营（2026年11月）"
          ],
          [
            "鹿儿岛",
            "BASTET × RBA 训练营（2026年11月29日）"
          ],
          [
            "冲绳",
            "冲绳训练营、UNIFY OKINAWA 训练营、冲绳国际青少年训练营"
          ]
        ],
        "img": {
          "src": "/media/shizugawa-2026/team.webp",
          "w": 1280,
          "h": 960,
          "alt": "参加志津川培育训练营的球员合照"
        }
      },
      {
        "tag": "INTERNATIONAL",
        "title": "国际交流",
        "text": "与 SPARTANS Taiwan 共办的训练营与台北训练营、在马来西亚（槟城／吉隆坡）的多次训练营、与德国开姆尼茨的交流等，我们持续打造跨越国界的培育场域。不更换所属球队、与海外球员相遇的 RBA UNITED 形式，也是这条线的延伸。",
        "items": [
          [
            "冲绳",
            "日本・台湾・韩国球员齐聚的国际青少年训练营（2026年12月）"
          ],
          [
            "台湾",
            "台北培育训练营（2026年12月，天母场次额满）"
          ],
          [
            "马来西亚",
            "在槟城共7场训练营（2026年10月）。在槟城／吉隆坡有多次举办实绩"
          ],
          [
            "德国",
            "ESV Lok Chemnitz 青少年球员来日（2026年10月）"
          ]
        ],
        "img": {
          "src": "/media/okinawa-camp-2026/practice.jpg",
          "w": 576,
          "h": 1024,
          "alt": "冲绳国际青少年训练营的练习情形"
        },
        "link": {
          "label": "阅读冲绳训练营举办报告",
          "href": "/zh-cn/international/okinawa-camp-2026"
        }
      },
      {
        "tag": "COACH EDUCATION",
        "title": "教练培育",
        "text": "与球员培育并行，我们也打造教练的学习场域。邀请 B.LEAGUE 球队主教练担任讲师的讲座、在赛事中的指导・监修，以及让教练持续学习的社区 D-HUB。",
        "items": [
          [
            "讲座",
            "Torsten Loibl 在线讲座（2026年11月25日）"
          ],
          [
            "指导・监修",
            "BACKBONE 3x3 Chiba（HBC Wolves 主办，2026年10月25日）"
          ],
          [
            "D-HUB",
            "教练的持续学习社区。付费会员制于2026年12月开始"
          ]
        ],
        "img": {
          "src": "/media/torsten-clinic/coach.jpg",
          "w": 1206,
          "h": 676,
          "alt": "指导球员的 Torsten Loibl"
        }
      },
      {
        "tag": "COMMUNITY",
        "title": "与地区同行",
        "text": "RBA 的活动由举办地的球队、学校、企业与场馆支撑。在冲绳训练营，我们获得当地企业提供食材与车辆协助；各地的训练营也靠当地教练与家长的协助才得以成立。",
        "items": [
          [
            "宫城",
            "与广濑NEXUS体育少年团等当地球队合作"
          ],
          [
            "冲绳",
            "与 UNIFY OKINAWA 共办训练营、当地企业的协助"
          ],
          [
            "日本全国",
            "与各举办地的球队・学校・场馆合作举办训练营"
          ]
        ],
        "img": {
          "src": "/media/support/clinic-players.jpg",
          "w": 1536,
          "h": 1152,
          "alt": "参加训练营的球员合照"
        }
      }
    ],
    "partnerTitle": "合作伙伴・支持",
    "partnerLead": "支持 RBA 活动的合作伙伴与支持纪录（仅限已公开者）。",
    "partners": [
      {
        "name": "361° Japan",
        "body": "2026年12月签订合作伙伴契约。已发表对全国训练营的支持，并获得球鞋、服饰等产品提供。"
      },
      {
        "name": "SPARTANS Taiwan",
        "body": "台湾的合作伙伴。合作关系于2026年10月公开。共同主办冲绳国际青少年训练营与台北培育训练营。"
      },
      {
        "name": "HBC Wolves",
        "body": "BACKBONE 的主办合作伙伴。RBA 以指导・监修的身分参与。"
      },
      {
        "name": "TIMEX",
        "body": "在 RBA 官方网站上，列为冲绳国际青少年训练营2026的官方计时伙伴。"
      },
      {
        "name": "有限会社 中神工务店",
        "body": "2026年3月至8月期间，支持 RBA 培育活动的赞助企业。"
      },
      {
        "name": "合同会社 KHM",
        "body": "作为地区合作伙伴，刊载于官方合作伙伴介绍。"
      }
    ],
    "closingTitle": "实绩，会继续累积。",
    "closingBody": "比起数字的大小，我们更重视把每一场现场确实地累积起来。国际交流的入口在这里——洽询不会产生预约或付款。",
    "ctas": [
      {
        "label": "与 RBA 合作",
        "href": "/zh-cn/international/partner-with-us",
        "primary": true
      },
      {
        "label": "国际交流计划",
        "href": "/zh-cn/international"
      },
      {
        "label": "联系 RBA",
        "href": "/zh-cn/contact"
      }
    ],
    "sourceNote": "本页的日期与数字，依据 RBA 的举办纪录、官方发表与官方网站刊载信息。我们不会把名额或预定人数显示为参加实绩。"
  },
};

export function ResultsPage({ locale }: { locale: ResultsLocale }) {
  const c = copy[locale];
  return (
    <SiteFrame locale={locale}>
      <main className={styles.page} lang={c.lang}>
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <p className={styles.kicker}>{c.kicker}</p>
            <h1 className={`${styles.heroTitle} ${styles.serif}`}>{c.title}</h1>
            <p className={styles.lead}>{c.lead}</p>
          </div>
          <div className={styles.wrap}>
            <figure className={styles.heroFigure}>
              <Image src="/rba-court-hero.png" alt={c.heroAlt} width={1672} height={941} priority />
              <figcaption className={styles.heroCaption}>{c.heroCaption}</figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.numbers} aria-label={c.numbersTitle}>
          <div className={styles.wrap}>
            <div className={styles.numGrid}>
              {c.numbers.map((n) => (
                <div className={styles.numCell} key={n.value}>
                  <p className={`${styles.numValue} ${styles.serif}`}>{n.value}</p>
                  <p className={styles.numLabel}>
                    {n.label}
                    {n.note && <span className={styles.numNote}>{n.note}</span>}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-label={c.timelineTitle}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <p className={styles.sectionIndex}>TIMELINE</p>
              <h2 className={`${styles.sectionTitle} ${styles.serif}`}>{c.timelineTitle}</h2>
              <p className={styles.sectionLead}>{c.timelineLead}</p>
            </div>
            <ol className={styles.timeline}>
              {c.timeline.map((t) => (
                <li key={t.date + t.title}>
                  <time>{t.date}</time>
                  <div>
                    <h3>{t.title}</h3>
                    <p>{t.body}</p>
                    {t.link && (
                      <p style={{ marginTop: 6 }}>
                        <a href={t.link.href}>{t.link.label} →</a>
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.section} aria-label={c.catTitle}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <p className={styles.sectionIndex}>BY FIELD</p>
              <h2 className={`${styles.sectionTitle} ${styles.serif}`}>{c.catTitle}</h2>
            </div>
            <div className={styles.catGrid}>
              {c.cats.map((cat) => (
                <article className={styles.catCard} key={cat.tag}>
                  <figure>
                    <Image src={cat.img.src} alt={cat.img.alt} width={cat.img.w} height={cat.img.h} />
                  </figure>
                  <div className={styles.catBody}>
                    <p className={styles.catTag}>{cat.tag}</p>
                    <h3 className={`${styles.catTitle} ${styles.serif}`}>{cat.title}</h3>
                    <p className={styles.catText}>{cat.text}</p>
                    <ul className={styles.catList}>
                      {cat.items.map(([k, v]) => (
                        <li key={k}>
                          <strong>{k}</strong> — {v}
                        </li>
                      ))}
                    </ul>
                    {cat.link && (
                      <a className={styles.catLink} href={cat.link.href}>
                        {cat.link.label} →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} aria-label={c.partnerTitle}>
          <div className={styles.wrap}>
            <div className={styles.sectionHead}>
              <p className={styles.sectionIndex}>PARTNERS</p>
              <h2 className={`${styles.sectionTitle} ${styles.serif}`}>{c.partnerTitle}</h2>
              <p className={styles.sectionLead}>{c.partnerLead}</p>
            </div>
            <ul className={styles.partnerList}>
              {c.partners.map((p) => (
                <li key={p.name}>
                  <span className={styles.partnerName}>{p.name}</span>
                  <p>{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.closing}>
          <div className={styles.wrap}>
            <h2 className={`${styles.closingTitle} ${styles.serif}`}>{c.closingTitle}</h2>
            <p>{c.closingBody}</p>
            <div className={styles.ctaRow}>
              {c.ctas.map((a) => (
                <a key={a.href} href={a.href} className={a.primary ? styles.ctaPrimary : styles.ctaSecondary}>
                  {a.label} →
                </a>
              ))}
            </div>
          </div>
        </section>

        <div className={styles.wrap}>
          <p className={styles.sourceNote}>{c.sourceNote}</p>
        </div>
      </main>
    </SiteFrame>
  );
}
