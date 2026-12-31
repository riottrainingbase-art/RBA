import styles from "./japan-youth-hoops.module.css";

const SUBSTACK = "https://japanyouthhoopsinsider.substack.com/";
const COACH_MONTHLY = "https://buy.stripe.com/cNieVfdCD3becr31NZ7ER10";
const COACH_YEARLY = "https://buy.stripe.com/7sY6oJgOPdPS8aNeAL7ER11";

export function JapanYouthHoops() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>Japan Youth Hoops — Membership</p>
          <h1>How Japan develops young players, in your inbox every week.</h1>
          <p className={styles.lead}>
            A membership for coaches, academies and parents outside Japan, written by the coaching
            staff of Riot Basketball Academy in Sendai — the academy that hosts youth teams from
            across Asia. Start free. Go deeper when you are ready.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.btnPrimary} href={SUBSTACK}>Start free — get the guide</a>
            <a className={styles.btnGhost} href="#membership">See membership</a>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <h2>Start with the free guide</h2>
          <p>
            The <em>Japan Youth Development Blueprint</em> is our free guide to how youth basketball
            works in Japan: the national age-by-age curriculum, why there is no zone defence before
            U15, and what a team visit to Japan actually involves. Subscribe free and it is yours —
            no card, no obligation.
          </p>
          <ol className={styles.steps}>
            <li>Subscribe free to the weekly letter, <em>Japan Youth Hoops Insider</em>.</li>
            <li>Read the Blueprint and the free weekly letters from our coaching floor.</li>
            <li>When you want the full handbook and the coaching curriculum, choose a membership below.</li>
          </ol>
        </div>
      </section>

      <section className={styles.section} id="membership" style={{ paddingTop: 0 }}>
        <div className={styles.inner}>
          <h2>Membership</h2>
          <p className={styles.muted}>Four levels. Cancel any time. Prices in US dollars.</p>
          <div className={styles.tiers}>
            <article className={styles.tier}>
              <p className={styles.tierName}>Free</p>
              <p className={styles.tierPrice}>$0</p>
              <p>
                One letter a week from our coaching floor in Sendai: how Japan develops young
                players, and the practical side of bringing a youth team to Japan. Plus the free
                guide, the <em>Japan Youth Development Blueprint</em>.
              </p>
              <div className={styles.tierLinks}>
                <a href={SUBSTACK}>Subscribe free</a>
              </div>
            </article>

            <article className={styles.tier}>
              <p className={styles.tierName}>Personal</p>
              <p className={styles.tierPrice}>$7 <span>/ month · $70 / year</span></p>
              <p>
                Everything free subscribers get, plus the full Japan hosting handbook series: how
                gyms are booked, how opponents are matched by level, what a budget really looks
                like, insurance and safeguarding — the practical knowledge that keeps a trip from
                going wrong.
              </p>
              <div className={styles.tierLinks}>
                <a href={SUBSTACK}>Join on Substack</a>
              </div>
            </article>

            <article className={`${styles.tier} ${styles.tierFeatured}`}>
              <p className={styles.tierName}>Coach Membership</p>
              <p className={styles.tierPrice}>$29 <span>/ month · $290 / year</span></p>
              <p>
                For coaches who want to coach better, not just read more. Everything in Personal,
                plus our eight-module coaching curriculum — knowledge, task design, the eye and
                the voice — a monthly live online session with our staff, and one practice plan
                reviewed by us each month. After you join, we activate your full Substack access
                for you.
              </p>
              <div className={styles.tierLinks}>
                <a className={styles.alt} href={COACH_MONTHLY}>Join monthly — $29</a>
                <a href={COACH_YEARLY}>Join yearly — $290</a>
              </div>
            </article>

            <article className={styles.tier}>
              <p className={styles.tierName}>Club / Academy</p>
              <p className={styles.tierPrice}>$59 <span>/ month · billed by invoice</span></p>
              <p>
                For academies and clubs: share everything with up to five staff, pay by invoice
                against your organisation&apos;s accounts, and get a 30-minute consultation on
                bringing your team to Japan. Contact us and we will set it up for your club.
              </p>
              <div className={styles.tierLinks}>
                <a href="/international/partner-with-us">Contact us</a>
              </div>
            </article>
          </div>

          <p className={styles.note}>
            This membership is information and education, not a booking. Programmes in Japan are
            quoted individually in writing, and confirmed against one full advance payment — the
            process is explained in the handbook series, and enquiries start on our{" "}
            <a href="/international/japan-experience">Japan Experience page</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
