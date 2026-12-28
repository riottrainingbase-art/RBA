import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./asia-hosting.module.css";

/**
 * Camp report: Okinawa International Youth Camp 2026 (22–24 Dec 2026, Itoman).
 * Every fact is from RBA's delivered record of the camp:
 * - Co-hosted with SPARTANS Taiwan at the Okinawa Prefectural Itoman Youth Home;
 *   players aged 7–18 from Japan, Taiwan and Korea; one Korean player joined
 *   individually through RBA UNITED.
 * - Day structure and the four coaching points (Stop / Read / Choose / Space)
 *   are the camp's own published summary, sent to participating families.
 * - The WABC line is stated as a design reference, not a certification —
 *   the same wording RBA used with families.
 * - The only participant voice quoted is a real message from a participating
 *   family (Okinawa, Japan), received by email on 26 Dec 2026 and translated;
 *   everything else in that section is labelled as RBA's own notes.
 * No prices are published here.
 */
const teamForm = "https://form.jotform.com/263084520901047";

export type ArticleVariant = "en" | "hans" | "hant";

type ArticleCopy = {
  kicker: string; title: string; standfirst: string;
  heroAlt: string; heroCaption: string;
  introTitle: string; intro: string[];
  daysTitle: string; days: { label: string; theme: string; body: string }[];
  coachTitle: string; coachLead: string;
  points: { name: string; body: string }[];
  method: string;
  voicesTitle: string; voicesLead: string; voices: string[];
  quote: string; quoteNote: string;
  photo2Alt: string; photo2Caption: string;
  voicesNote: string;
  nextTitle: string; nextLead: string;
  nextCards: { date: string; title: string; body: string; href: string; cta: string }[];
  hubCta: string; hubHref: string; teamCta: string;
};

const rizehope = "/international/rizehope-japan-2027";

const copy: Record<ArticleVariant, ArticleCopy> = {
  en: {
    kicker: "CAMP REPORT · ITOMAN, OKINAWA",
    title: "Okinawa International Youth Camp 2026",
    standfirst: "22–24 December 2026 · Okinawa Prefectural Itoman Youth Home. A three-day residential camp co-hosted by Riot Basketball Academy and SPARTANS Taiwan, where players from Japan, Taiwan and Korea trained, played and stayed together.",
    heroAlt: "Young players from the camp practising together in the Itoman gym",
    heroCaption: "Inside the camp, Day 2. Photographs on this page are from the camp itself.",
    introTitle: "Three countries, one court",
    intro: [
      "The camp brought together youth players aged 7–18 from three countries. Japanese players joined as individuals and in small groups; the Taiwanese players came with SPARTANS Taiwan, the camp's co-hosts; and one Korean player came on his own through RBA UNITED — keeping his home club, and playing the camp as a UNITED player.",
      "A residential format was the point. The players did not just share a court for a few hours; they shared three days — training, meals and evenings in the same place, with teammates they had never met before the first session.",
    ],
    daysTitle: "The three days",
    days: [
      { label: "DAY 1 · 22 DEC", theme: "Meeting, foundations, decisions", body: "Check-in and orientation at 13:00, then an afternoon (14:00–17:30) of fundamentals, 1-on-1 and small-sided games. First sessions with brand-new teammates: the basketball had to do the introducing, while the coaches checked each player's foundations and decision-making." },
      { label: "DAY 2 · 23 DEC", theme: "Tactics, 3x3 and exchange", body: "Skills and decision work in the morning; team tactics, 3x3 and exchange games in the afternoon. In the evening, the court gave way to a BBQ and open international exchange time." },
      { label: "DAY 3 · 24 DEC", theme: "Games — putting it together", body: "Game-format practice through the day, testing three days of learning inside real games, and a final evening session (18:00–20:00) that closed the camp with one more exchange on court." },
    ],
    coachTitle: "What we coached: the foundations of the modern game",
    coachLead: "RBA's coaching theme is the foundations of the modern game. Sessions are designed with reference to the published age-group development standards of FIBA WABC (the World Association of Basketball Coaches) — a reference for design, not an official certification programme. Four points were repeated across all three days:",
    points: [
      { name: "STOP", body: "Before speed, the skill of stopping — and landing. A player who can stop can become faster." },
      { name: "READ", body: "See the defence and the space. Recognise the situation before you act." },
      { name: "CHOOSE", body: "Decide for yourself, from what you have read. The choice belongs to the player." },
      { name: "SPACE", body: "The movement after the pass creates the next play." },
    ],
    method: "Every session ran the same loop: a question, a demonstration, small-sided games, a game format, then reflection. The coaches did not shout the answers; the work was designed so the players would notice for themselves.",
    voicesTitle: "After the camp — notes and one family's words",
    voicesLead: "From the RBA coaching team:",
    voices: [
      "The players arrived speaking three languages, and three days is not long. What we watched, session by session, was communication move onto the court — a cut, a lifted hand, a call for the ball. Mixed groups were not an activity we scheduled once; they were how every day was built.",
      "The final session on Christmas Eve, played by players who had been strangers three days earlier, is the picture we take away from Itoman: three groups who arrived separately, finishing one camp together.",
    ],
    quote: "“We had a truly meaningful time. Thank you.”",
    quoteNote: "— A participating family, Okinawa, Japan. From a message sent to RBA after the camp (26 December 2026), translated from Japanese.",
    photo2Alt: "A camp player shooting during practice at the Itoman gym",
    photo2Caption: "Day 2 practice. The Korean player at this camp joined individually through RBA UNITED.",
    voicesNote: "Feedback from every participating family is being gathered now; more voices from players and parents will be added to this page as they arrive.",
    nextTitle: "What this camp leads to",
    nextLead: "The camp was built as a beginning, not an ending. Every overseas family who took part has been invited to the next stage, and the next Okinawa camp is already on the calendar.",
    nextCards: [
      { date: "27–28 FEB 2027 · SHIBATA, MIYAGI", title: "RIZEHOPE JAPAN 2027", body: "An international U12 exchange festival near Sendai. The Okinawa camp's overseas families have been invited; individual players can also join through RBA UNITED, keeping their home club.", href: rizehope, cta: "Event details & overseas application" },
      { date: "29 JUL – 1 AUG 2027 · OKINAWA", title: "Okinawa Summer International Camp", body: "The summer edition of this camp: residential, with joint training and games with Japanese players. Registration has not opened yet — contact RBA now for early notice.", href: "/international", cta: "See the Okinawa Summer Camp Q&A" },
    ],
    hubCta: "Back to the international hub",
    hubHref: "/international",
    teamCta: "Request a team proposal",
  },
  hans: {
    kicker: "训练营纪实 · 冲绳县糸满市",
    title: "冲绳国际青少年训练营 2026",
    standfirst: "2026年12月22–24日 · 冲绳县立糸满青少年之家。由Riot Basketball Academy与台湾SPARTANS共同主办的三天住宿型训练营，来自日本、台湾与韩国的球员一起训练、比赛、共同生活。",
    heroAlt: "训练营的年轻球员在糸满体育馆内共同练习",
    heroCaption: "训练营第二天的馆内练习。本页照片均摄自本次训练营。",
    introTitle: "三个国家与地区，一块球场",
    intro: [
      "本次训练营汇集了来自三个国家与地区的7–18岁青少年球员。日本球员以个人和小团体形式参加；台湾球员随共同主办方SPARTANS一同前来；还有一位韩国球员通过RBA UNITED以个人身份参加——保留原所属俱乐部，以UNITED球员的身份打完整个训练营。",
      "住宿型正是这次训练营的用意所在。球员们不只是共用几个小时的球场，而是共同度过三天——在同一个地方训练、用餐、共度夜晚，身边的队友在第一堂课之前还素未谋面。",
    ],
    daysTitle: "三天的安排",
    days: [
      { label: "第1天 · 12月22日", theme: "相遇、基础、判断", body: "13:00报到与入营说明，随后是下午（14:00–17:30）的基本技术、一对一和小场地比赛。与全新队友的第一次合练：由篮球来完成自我介绍，教练同时确认每位球员的基础与判断。" },
      { label: "第2天 · 12月23日", theme: "战术理解、3x3、国际交流", body: "上午是技术与判断的练习，下午是团队战术、3x3与交流比赛。晚上，球场之外安排了烧烤与国际交流时间。" },
      { label: "第3天 · 12月24日", theme: "实战——学以致用", body: "全天以比赛形式练习，把三天所学放进真实比赛中检验；最后以晚间课程（18:00–20:00）收尾，在球场上再完成一次交流，为训练营画上句号。" },
    ],
    coachTitle: "我们教什么：现代篮球的基础",
    coachLead: "RBA的指导主题是“现代篮球的基础”。课程设计参考了FIBA WABC（世界篮球教练协会）公开发布的分年龄组别培养标准——是设计上的参考，并非官方认证项目。三天里反复强调的是这四点：",
    points: [
      { name: "停（STOP）", body: "在加速之前，先学会停下来的技术——以及落地的技术。能停得住的球员，才能变得更快。" },
      { name: "读（READ）", body: "看清防守与空间。在行动之前，先认清局势。" },
      { name: "选（CHOOSE）", body: "根据所读到的信息，自己作出判断与选择。选择权属于球员本人。" },
      { name: "空间（SPACE）", body: "传球之后的跑动，创造出下一次进攻机会。" },
    ],
    method: "每一堂课都遵循同一流程：提问 → 示范 → 小场地比赛 → 比赛形式 → 回顾总结。教练不喊出答案，而是把练习设计成让球员自己去发现。",
    voicesTitle: "训练营之后——教练组的记录与一个家庭的话",
    voicesLead: "RBA教练组记录：",
    voices: [
      "球员们说着三种语言，而三天并不长。我们一堂课一堂课看到的是：沟通逐渐转移到了球场之上——一次空切、一只举起的手、一声要球的呼喊。混合编组不是只安排过一次的活动，而是每一天的组织方式本身。",
      "平安夜的最后一堂课，上场的是三天前还彼此陌生的球员们。这正是我们从糸满带走的画面：分别抵达的三个群体，一起完成了同一个训练营。",
    ],
    quote: "“我们度过了一段非常有意义的时光。谢谢你们。”",
    quoteNote: "——参加家庭（日本·冲绳），摘自训练营结束后发给RBA的信息（2026年12月26日），由日语译出。",
    photo2Alt: "训练营球员在糸满体育馆练习中投篮",
    photo2Caption: "第二天的练习。本次训练营的韩国球员，正是以个人身份通过RBA UNITED参加的。",
    voicesNote: "我们正在收集所有参加家庭对这三天的反馈；收到更多球员与家长的声音后，会陆续补充到本页。",
    nextTitle: "这次训练营通向哪里",
    nextLead: "这次训练营被设计为一个开始，而不是结束。每一户参加的海外家庭都已收到下一阶段的邀请，下一次冲绳训练营也已经排上日程。",
    nextCards: [
      { date: "2027年2月27–28日 · 宫城县柴田町", title: "RIZEHOPE JAPAN 2027", body: "在仙台近郊举行的U12国际交流节。冲绳训练营的海外家庭已收到邀请；个人球员也可以保留原所属俱乐部，通过RBA UNITED参加。", href: rizehope, cta: "活动详情（英文页面）" },
      { date: "2027年7月29日–8月1日 · 冲绳", title: "冲绳夏季国际训练营", body: "本次训练营的夏季版：住宿型，与日本球员共同训练和比赛。报名尚未开始——现在联系RBA，即可在报名公开前获得优先通知。", href: "/zh-cn/international", cta: "查看冲绳夏季训练营问答" },
    ],
    hubCta: "返回国际接待主页",
    hubHref: "/zh-cn/international",
    teamCta: "申请球队策划",
  },
  hant: {
    kicker: "訓練營紀實 · 沖繩縣糸滿市",
    title: "沖繩國際青少年訓練營 2026",
    standfirst: "2026年12月22–24日 · 沖繩縣立糸滿青少年之家。由Riot Basketball Academy與台灣SPARTANS共同主辦的三天住宿型訓練營，來自日本、台灣與韓國的球員一起訓練、比賽、共同生活。",
    heroAlt: "訓練營的年輕球員在糸滿體育館內共同練習",
    heroCaption: "訓練營第二天的館內練習。本頁照片均攝自本次訓練營。",
    introTitle: "三個國家與地區，一塊球場",
    intro: [
      "本次訓練營匯集了來自三個國家與地區的7–18歲青少年球員。日本球員以個人和小團體形式參加；台灣球員隨共同主辦方SPARTANS一同前來；還有一位韓國球員透過RBA UNITED以個人身分參加——保留原所屬球會，以UNITED球員的身分打完整個訓練營。",
      "住宿型正是這次訓練營的用意所在。球員們不只是共用幾個小時的球場，而是共同度過三天——在同一個地方訓練、用餐、共度夜晚，身邊的隊友在第一堂課之前還素未謀面。",
    ],
    daysTitle: "三天的安排",
    days: [
      { label: "第1天 · 12月22日", theme: "相遇、基礎、判斷", body: "13:00報到與入營說明，隨後是下午（14:00–17:30）的基本技術、一對一和小場地比賽。與全新隊友的第一次合練：由籃球來完成自我介紹，教練同時確認每位球員的基礎與判斷。" },
      { label: "第2天 · 12月23日", theme: "戰術理解、3x3、國際交流", body: "上午是技術與判斷的練習，下午是團隊戰術、3x3與交流比賽。晚上，球場之外安排了燒烤與國際交流時間。" },
      { label: "第3天 · 12月24日", theme: "實戰——學以致用", body: "全天以比賽形式練習，把三天所學放進真實比賽中檢驗；最後以晚間課程（18:00–20:00）收尾，在球場上再完成一次交流，為訓練營畫上句號。" },
    ],
    coachTitle: "我們教什麼：現代籃球的基礎",
    coachLead: "RBA的指導主題是「現代籃球的基礎」。課程設計參考了FIBA WABC（世界籃球教練協會）公開發布的分年齡組別培養標準——是設計上的參考，並非官方認證項目。三天裡反覆強調的是這四點：",
    points: [
      { name: "停（STOP）", body: "在加速之前，先學會停下來的技術——以及落地的技術。能停得住的球員，才能變得更快。" },
      { name: "讀（READ）", body: "看清防守與空間。在行動之前，先認清局勢。" },
      { name: "選（CHOOSE）", body: "根據所讀到的資訊，自己作出判斷與選擇。選擇權屬於球員本人。" },
      { name: "空間（SPACE）", body: "傳球之後的跑動，創造出下一次進攻機會。" },
    ],
    method: "每一堂課都遵循同一流程：提問 → 示範 → 小場地比賽 → 比賽形式 → 回顧總結。教練不喊出答案，而是把練習設計成讓球員自己去發現。",
    voicesTitle: "訓練營之後——教練組的記錄與一個家庭的話",
    voicesLead: "RBA教練組記錄：",
    voices: [
      "球員們說著三種語言，而三天並不長。我們一堂課一堂課看到的是：溝通逐漸轉移到了球場之上——一次空切、一隻舉起的手、一聲要球的呼喊。混合編組不是只安排過一次的活動，而是每一天的組織方式本身。",
      "平安夜的最後一堂課，上場的是三天前還彼此陌生的球員們。這正是我們從糸滿帶走的畫面：分別抵達的三個群體，一起完成了同一個訓練營。",
    ],
    quote: "「我們度過了一段非常有意義的時光。謝謝你們。」",
    quoteNote: "——參加家庭（日本·沖繩），摘自訓練營結束後發給RBA的訊息（2026年12月26日），由日語譯出。",
    photo2Alt: "訓練營球員在糸滿體育館練習中投籃",
    photo2Caption: "第二天的練習。本次訓練營的韓國球員，正是以個人身分透過RBA UNITED參加的。",
    voicesNote: "我們正在收集所有參加家庭對這三天的回饋；收到更多球員與家長的聲音後，會陸續補充到本頁。",
    nextTitle: "這次訓練營通向哪裡",
    nextLead: "這次訓練營被設計為一個開始，而不是結束。每一戶參加的海外家庭都已收到下一階段的邀請，下一次沖繩訓練營也已經排上日程。",
    nextCards: [
      { date: "2027年2月27–28日 · 宮城縣柴田町", title: "RIZEHOPE JAPAN 2027", body: "在仙台近郊舉行的U12國際交流節。沖繩訓練營的海外家庭已收到邀請；個人球員也可以保留原所屬球會，透過RBA UNITED參加。", href: rizehope, cta: "活動詳情（英文頁面）" },
      { date: "2027年7月29日–8月1日 · 沖繩", title: "沖繩夏季國際訓練營", body: "本次訓練營的夏季版：住宿型，與日本球員共同訓練和比賽。報名尚未開始——現在聯絡RBA，即可在報名公開前獲得優先通知。", href: "/zh-tw/international", cta: "查看沖繩夏季訓練營問答" },
    ],
    hubCta: "返回國際接待主頁",
    hubHref: "/zh-tw/international",
    teamCta: "申請球隊企劃",
  },
};

export function OkinawaCampArticle({ variant }: { variant: ArticleVariant }) {
  const c = copy[variant];
  return (
    <div className={styles.wrap}>
      <section className={`${styles.band} ${styles.bandDark}`} aria-label={c.kicker}>
        <div className={styles.inner}>
          <p className={styles.kicker}>{c.kicker}</p>
          <h2 style={{ fontSize: "clamp(30px,4.4vw,52px)" }}>{c.title}</h2>
          <p className={styles.lead}>{c.standfirst}</p>
          <div className={styles.proof} style={{ marginTop: 34 }}>
            <figure>
              <Image src="/media/okinawa-camp-2026/practice.jpg" alt={c.heroAlt} width={576} height={1024} priority />
              <figcaption>{c.heroCaption}</figcaption>
            </figure>
            <div>
              <h3 style={{ fontSize: 20, margin: "0 0 12px" }}>{c.introTitle}</h3>
              {c.intro.map((p) => (
                <p key={p.slice(0, 24)} style={{ fontSize: 15, lineHeight: 1.9, margin: "0 0 14px", opacity: 0.9 }}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandIvory}`} aria-label={c.daysTitle}>
        <div className={styles.inner}>
          <h2>{c.daysTitle}</h2>
          <div className={styles.days}>
            {c.days.map((d) => (
              <div className={styles.day} key={d.label}>
                <b>{d.label}</b>
                <p><strong>{d.theme}</strong><br />{d.body}</p>
              </div>
            ))}
          </div>

          <p className={styles.kicker} style={{ marginTop: 44 }}>{c.coachTitle}</p>
          <p className={styles.lead}>{c.coachLead}</p>
          <div className={styles.grid}>
            {c.points.map((pt) => (
              <article className={styles.card} key={pt.name}>
                <h3>{pt.name}</h3>
                <p>{pt.body}</p>
              </article>
            ))}
          </div>
          <p className={styles.note} style={{ fontSize: 14.5, opacity: 0.88 }}>{c.method}</p>

          <p className={styles.kicker} style={{ marginTop: 44 }}>{c.voicesTitle}</p>
          <div className={styles.proof}>
            <div>
              <p style={{ fontSize: 15, lineHeight: 1.9, margin: "0 0 6px", fontWeight: 700 }}>{c.voicesLead}</p>
              {c.voices.map((p) => (
                <p key={p.slice(0, 24)} style={{ fontSize: 15, lineHeight: 1.9, margin: "0 0 14px", opacity: 0.88 }}>{p}</p>
              ))}
              <div style={{ background: "#fff", border: "1px solid #e3ddcd", borderLeft: "3px solid #b39a62", padding: "clamp(20px,2.6vw,28px)", marginTop: 20 }}>
                <p style={{ fontSize: 18, lineHeight: 1.8, margin: "0 0 10px", fontWeight: 700 }}>{c.quote}</p>
                <p style={{ fontSize: 13, lineHeight: 1.8, margin: 0, opacity: 0.75 }}>{c.quoteNote}</p>
              </div>
              <p className={styles.note}>{c.voicesNote}</p>
            </div>
            <figure>
              <Image src="/media/okinawa-camp-2026/shooting.jpg" alt={c.photo2Alt} width={576} height={1024} />
              <figcaption style={{ fontSize: 12.5, lineHeight: 1.7, opacity: 0.75, marginTop: 8 }}>{c.photo2Caption}</figcaption>
            </figure>
          </div>

          <p className={styles.kicker} style={{ marginTop: 44 }}>{c.nextTitle}</p>
          <p className={styles.lead}>{c.nextLead}</p>
          <div className={styles.grid}>
            {c.nextCards.map((w) => (
              <article className={styles.card} key={w.title}>
                <p className={styles.date}>{w.date}</p>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
                <p className={styles.status}>
                  <a href={w.href}>{w.cta} <ArrowRight size={14} /></a>
                </p>
              </article>
            ))}
          </div>
          <div className={styles.ctaRow}>
            <a className={styles.ctaPrimary} href={teamForm} target="_blank" rel="noopener noreferrer">{c.teamCta}<ArrowRight size={17} /></a>
            <a className={styles.ctaGhost} href={c.hubHref}>{c.hubCta}<ArrowRight size={17} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
