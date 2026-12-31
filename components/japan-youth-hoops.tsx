import styles from "./japan-youth-hoops.module.css";

const SUBSTACK = "https://japanyouthhoopsinsider.substack.com/";
const COACH_MONTHLY = "https://buy.stripe.com/cNieVfdCD3becr31NZ7ER10";
const COACH_YEARLY = "https://buy.stripe.com/7sY6oJgOPdPS8aNeAL7ER11";

type Locale = "en" | "zh-cn" | "zh-tw";

const COPY: Record<Locale, {
  kicker: string; h1: string; lead: string; startFree: string; seeMembership: string;
  guideH2: string; guideBody: React.ReactNode; steps: string[];
  membershipH2: string; membershipSub: string;
  freeName: string; freePrice: string; freeBody: React.ReactNode; freeCta: string;
  personalName: string; personalPrice: string; personalPer: string; personalBody: React.ReactNode; personalCta: string;
  coachName: string; coachPrice: string; coachPer: string; coachBody: React.ReactNode; coachMonthly: string; coachYearly: string;
  clubName: string; clubPrice: string; clubPer: string; clubBody: React.ReactNode; clubCta: string;
  note: React.ReactNode;
}> = {
  en: {
    kicker: "Japan Youth Hoops — Membership",
    h1: "How Japan develops young players, in your inbox every week.",
    lead: "A membership for coaches, academies and parents outside Japan, written by the coaching staff of Riot Basketball Academy in Sendai — the academy that hosts youth teams from across Asia. Start free. Go deeper when you are ready.",
    startFree: "Start free — get the guide",
    seeMembership: "See membership",
    guideH2: "Start with the free guide",
    guideBody: <>The <em>Japan Youth Development Blueprint</em> is our free guide to how youth basketball works in Japan: the national age-by-age curriculum, why there is no zone defence before U15, and what a team visit to Japan actually involves. Subscribe free and it is yours — no card, no obligation.</>,
    steps: [
      "Subscribe free to the weekly letter, Japan Youth Hoops Insider.",
      "Read the Blueprint and the free weekly letters from our coaching floor.",
      "When you want the full handbook and the coaching curriculum, choose a membership below.",
    ],
    membershipH2: "Membership",
    membershipSub: "Four levels. Cancel any time. Prices in US dollars.",
    freeName: "Free", freePrice: "$0",
    freeBody: <>One letter a week from our coaching floor in Sendai: how Japan develops young players, and the practical side of bringing a youth team to Japan. Plus the free guide, the <em>Japan Youth Development Blueprint</em>.</>,
    freeCta: "Subscribe free",
    personalName: "Personal", personalPrice: "$7", personalPer: "/ month · $70 / year",
    personalBody: "Everything free subscribers get, plus the full Japan hosting handbook series: how gyms are booked, how opponents are matched by level, what a budget really looks like, insurance and safeguarding — the practical knowledge that keeps a trip from going wrong.",
    personalCta: "Join on Substack",
    coachName: "Coach Membership", coachPrice: "$29", coachPer: "/ month · $290 / year",
    coachBody: "For coaches who want to coach better, not just read more. Everything in Personal, plus our eight-module coaching curriculum — knowledge, task design, the eye and the voice — a monthly live online session with our staff, and one practice plan reviewed by us each month. After you join, we activate your full Substack access for you.",
    coachMonthly: "Join monthly — $29", coachYearly: "Join yearly — $290",
    clubName: "Club / Academy", clubPrice: "$59", clubPer: "/ month · billed by invoice",
    clubBody: "For academies and clubs: share everything with up to five staff, pay by invoice against your organisation's accounts, and get a 30-minute consultation on bringing your team to Japan. Contact us and we will set it up for your club.",
    clubCta: "Contact us",
    note: <>This membership is information and education, not a booking. Programmes in Japan are quoted individually in writing, and confirmed against one full advance payment — the process is explained in the handbook series, and enquiries start on our <a href="/international/japan-experience">Japan Experience page</a>.</>,
  },
  "zh-cn": {
    kicker: "Japan Youth Hoops — 会员计划",
    h1: "日本如何培养年轻球员，每周与你分享。",
    lead: "面向日本以外地区的教练、篮球学院与家长的会员计划，由仙台 Riot Basketball Academy 的教练团队撰写——我们长期接待来自亚洲各地的青少年球队。先从免费开始，准备好了再深入。",
    startFree: "免费开始 — 领取指南",
    seeMembership: "查看会员方案",
    guideH2: "先从免费指南开始",
    guideBody: <>《日本青少年篮球发展蓝图》是我们免费发布的指南：日本的全国年龄分级培养课程、为什么 U15 以下禁止区域联防、以及带队来日本交流到底需要做些什么。免费订阅即可获得——无需绑卡，没有任何义务。</>,
    steps: [
      "免费订阅每周通讯《Japan Youth Hoops Insider》。",
      "阅读《蓝图》和来自我们训练一线的免费周刊。",
      "想要完整的接待实务手册和教练课程时，在下方选择会员方案。",
    ],
    membershipH2: "会员方案",
    membershipSub: "共四个层级，可随时取消。价格以美元计。",
    freeName: "免费版", freePrice: "$0",
    freeBody: <>来自仙台训练一线的每周通讯：日本如何培养年轻球员，以及带青少年球队来日本交流的实务。另附免费指南《日本青少年篮球发展蓝图》。</>,
    freeCta: "免费订阅",
    personalName: "个人版", personalPrice: "$7", personalPer: "/ 月 · $70 / 年",
    personalBody: "包含免费版的全部内容，再加上完整的《日本接待实务手册》系列：体育馆如何预订、对手如何按水平匹配、预算的真实构成、保险与未成年人保护——让一次远征不出差错的实务知识。",
    personalCta: "在 Substack 加入",
    coachName: "教练会员", coachPrice: "$29", coachPer: "/ 月 · $290 / 年",
    coachBody: "为想真正提升执教水平的教练而设，而不只是多读文章。包含个人版的全部内容，再加上我们的八个模块教练课程——知识、课题设计、观察力与表达力——每月一次与我们教练团队的线上直播课，以及每月一次训练计划批改。加入后，我们会为您开通 Substack 的全部付费内容权限。",
    coachMonthly: "按月加入 — $29", coachYearly: "按年加入 — $290",
    clubName: "俱乐部 / 学院", clubPrice: "$59", clubPer: "/ 月 · 按发票付款",
    clubBody: "面向篮球学院与俱乐部：最多可供 5 名工作人员共享，可凭发票对公付款，并附带一次 30 分钟的来日交流咨询。请联系我们，我们会为您的俱乐部完成设置。",
    clubCta: "联系我们",
    note: <>本会员提供的是信息与教育内容，并非预订服务。日本的项目均以书面形式单独报价，并以一次性全额预付款确认后成立——具体流程在手册系列中有详细说明，咨询请从我们的<a href="/zh-cn/international/japan-experience">日本交流页面</a>开始。</>,
  },
  "zh-tw": {
    kicker: "Japan Youth Hoops — 會員計畫",
    h1: "日本如何培養年輕球員，每週與你分享。",
    lead: "面向日本以外地區的教練、籃球學院與家長的會員計畫，由仙台 Riot Basketball Academy 的教練團隊撰寫——我們長期接待來自亞洲各地的青少年球隊。先從免費開始，準備好了再深入。",
    startFree: "免費開始 — 領取指南",
    seeMembership: "查看會員方案",
    guideH2: "先從免費指南開始",
    guideBody: <>《日本青少年籃球發展藍圖》是我們免費發布的指南：日本的全國年齡分級培養課程、為什麼 U15 以下禁止區域聯防、以及帶隊來日本交流到底需要做些什麼。免費訂閱即可獲得——無需綁卡，沒有任何義務。</>,
    steps: [
      "免費訂閱每週通訊《Japan Youth Hoops Insider》。",
      "閱讀《藍圖》和來自我們訓練一線的免費週刊。",
      "想要完整的接待實務手冊和教練課程時，在下方選擇會員方案。",
    ],
    membershipH2: "會員方案",
    membershipSub: "共四個層級，可隨時取消。價格以美元計。",
    freeName: "免費版", freePrice: "$0",
    freeBody: <>來自仙台訓練一線的每週通訊：日本如何培養年輕球員，以及帶青少年球隊來日本交流的實務。另附免費指南《日本青少年籃球發展藍圖》。</>,
    freeCta: "免費訂閱",
    personalName: "個人版", personalPrice: "$7", personalPer: "/ 月 · $70 / 年",
    personalBody: "包含免費版的全部內容，再加上完整的《日本接待實務手冊》系列：體育館如何預訂、對手如何按水平匹配、預算的真實構成、保險與未成年人保護——讓一次遠征不出差錯的實務知識。",
    personalCta: "在 Substack 加入",
    coachName: "教練會員", coachPrice: "$29", coachPer: "/ 月 · $290 / 年",
    coachBody: "為想真正提升執教水平的教練而設，而不只是多讀文章。包含個人版的全部內容，再加上我們的八個模組教練課程——知識、課題設計、觀察力與表達力——每月一次與我們教練團隊的線上直播課，以及每月一次訓練計畫批改。加入後，我們會為您開通 Substack 的全部付費內容權限。",
    coachMonthly: "按月加入 — $29", coachYearly: "按年加入 — $290",
    clubName: "俱樂部 / 學院", clubPrice: "$59", clubPer: "/ 月 · 按發票付款",
    clubBody: "面向籃球學院與俱樂部：最多可供 5 名工作人員共享，可憑發票對公付款，並附帶一次 30 分鐘的來日交流諮詢。請聯繫我們，我們會為您的俱樂部完成設置。",
    clubCta: "聯繫我們",
    note: <>本會員提供的是資訊與教育內容，並非預訂服務。日本的項目均以書面形式單獨報價，並以一次性全額預付款確認後成立——具體流程在手冊系列中有詳細說明，諮詢請從我們的<a href="/zh-tw/international/japan-experience">日本交流頁面</a>開始。</>,
  },
};

export function JapanYouthHoops({ locale = "en" }: { locale?: Locale }) {
  const c = COPY[locale];
  const partnerHref = locale === "en" ? "/international/partner-with-us" : `/${locale}/international/partner-with-us`;
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>{c.kicker}</p>
          <h1>{c.h1}</h1>
          <p className={styles.lead}>{c.lead}</p>
          <div className={styles.heroActions}>
            <a className={styles.btnPrimary} href={SUBSTACK}>{c.startFree}</a>
            <a className={styles.btnGhost} href="#membership">{c.seeMembership}</a>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <h2>{c.guideH2}</h2>
          <p>{c.guideBody}</p>
          <ol className={styles.steps}>
            {c.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </div>
      </section>

      <section className={styles.section} id="membership" style={{ paddingTop: 0 }}>
        <div className={styles.inner}>
          <h2>{c.membershipH2}</h2>
          <p className={styles.muted}>{c.membershipSub}</p>
          <div className={styles.tiers}>
            <article className={styles.tier}>
              <p className={styles.tierName}>{c.freeName}</p>
              <p className={styles.tierPrice}>{c.freePrice}</p>
              <p>{c.freeBody}</p>
              <div className={styles.tierLinks}>
                <a href={SUBSTACK}>{c.freeCta}</a>
              </div>
            </article>

            <article className={styles.tier}>
              <p className={styles.tierName}>{c.personalName}</p>
              <p className={styles.tierPrice}>{c.personalPrice} <span>{c.personalPer}</span></p>
              <p>{c.personalBody}</p>
              <div className={styles.tierLinks}>
                <a href={SUBSTACK}>{c.personalCta}</a>
              </div>
            </article>

            <article className={`${styles.tier} ${styles.tierFeatured}`}>
              <p className={styles.tierName}>{c.coachName}</p>
              <p className={styles.tierPrice}>{c.coachPrice} <span>{c.coachPer}</span></p>
              <p>{c.coachBody}</p>
              <div className={styles.tierLinks}>
                <a className={styles.alt} href={COACH_MONTHLY}>{c.coachMonthly}</a>
                <a href={COACH_YEARLY}>{c.coachYearly}</a>
              </div>
            </article>

            <article className={styles.tier}>
              <p className={styles.tierName}>{c.clubName}</p>
              <p className={styles.tierPrice}>{c.clubPrice} <span>{c.clubPer}</span></p>
              <p>{c.clubBody}</p>
              <div className={styles.tierLinks}>
                <a href={partnerHref}>{c.clubCta}</a>
              </div>
            </article>
          </div>

          <p className={styles.note}>{c.note}</p>
        </div>
      </section>
    </main>
  );
}
