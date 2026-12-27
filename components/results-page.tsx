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

export type ResultsLocale = "ja" | "en";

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
