import { HomeServiceEntry } from "./home-service-entry";
import Link from "next/link";
import { GrowthClickTracking } from "./growth-click-tracking";
import { CorporateSupportStrip } from "./corporate-support-strip";
import { SiteFrame } from "./site-frame";
import { JapaneseEventCalendar } from "./japanese-event-calendar";
import { ProgrammeBrandChooser } from "./programme-brand-chooser";
import { RbaServiceShowcase } from "./rba-service-showcase";
import styles from "./simple-japanese-home.module.css";

export async function SimpleJapaneseHome() {

  return (
    <div className={styles.page} lang="ja">
      <SiteFrame locale="ja" compact>
        <div className={styles.container}>
          <GrowthClickTracking />


          <header className={styles.hero}>
            <p className={styles.label}>RIOT BASKETBALL ACADEMY / JAPAN × WORLD</p>
            <h1>バスケットボールの<br/>次の一歩を。</h1><p className={styles.manifesto}>MORE THAN BASKETBALL.</p>
            <p className={styles.intro}>仙台を拠点に、全国のクリニックやスクール、海外との交流を通じて、子どもたちの成長を支えます。選手、保護者、指導者それぞれに合った活動をお探しいただけます。</p>
            <nav className={styles.actions} aria-label="目的別のご案内" data-home-entry="primary">
              <a className={styles.primary} href="#home-programmes">開催予定・参加申込</a>
              <a className={styles.secondary} href="/ja/sendai-school">スクール・体験</a>
              <a className={styles.secondary} href="/ja/coaches" data-growth-id="home-hero-coaches">指導者の学び</a>
              <a className={styles.secondary} href="/ja/team-training" data-growth-id="home-hero-team-training">チーム指導・開催相談</a>
              <a className={styles.secondary} href="/ja/international">海外交流</a>
              <a className={styles.secondary} href="/ja/my-homecourt">MY HOME COURT</a>
              <a className={styles.secondary} href="/ja/partners">協賛・連携</a>
            </nav>
          </header>
          <HomeServiceEntry locale="ja"/>
          <ProgrammeBrandChooser locale="ja"/>
          <RbaServiceShowcase/>
          <section className={styles.section} id="home-programmes" aria-labelledby="home-calendar-heading">
            <div className={styles.heading}><div><h2 id="home-calendar-heading">開催予定</h2><p>クリニック、キャンプ、大会、国際交流の日程です。受付中の活動は詳細ページからお申し込みいただけます。調整中の企画は、参加条件が決まり次第ご案内します。</p></div><a className={styles.textLink} href="/ja/opportunities">地域・年代で絞り込む →</a></div>
            <JapaneseEventCalendar/>
          </section>

          <section className={styles.schoolSpotlight} id="rba-for-you" aria-labelledby="home-sendai-school">
            <div className={styles.schoolSpotlightIntro}>
              <h2 id="home-sendai-school">仙台のスクール・チーム</h2>
              <p>太白区のU15スクールは木曜・月3回。U12スクールは日程調整中です。</p>
            </div>
            <nav className={styles.schoolSpotlightActions} aria-label="仙台の体験・年代別案内">
              <a href="/ja/sendai-school">スクールの日程・体験</a>
              <a href="/ja/gream-sendai">GREAM仙台 U15の活動・入団相談</a>
              <a href="/ja/gream">各地域のGREAMクラブ</a>
              <a href="/ja/u12">小学生の活動</a>
              <a href="/ja/u15">中学生の活動</a>
            </nav>
          </section>

          <section className={styles.regional} aria-labelledby="home-rtb-heading">
            <div><p className={styles.label}>RIOT TRAINING BASE / BASKETBALL PERFORMANCE</p><h2 id="home-rtb-heading">バスケットボールに必要な身体能力を伸ばす。</h2><p>筋力や加速・減速、ジャンプ能力を高める専門的なトレーニング。所属チームを変えずに、選手個人やチーム単位でご相談いただけます。RTBはRBAとは別のトレーニング事業です。</p></div><div className={styles.regionalActions}><a href="/ja/rtb" data-growth-id="home-rtb-feature">RTBの専門指導を見る →</a></div>
          </section>

          <section className={styles.section}>
            <h2>指導者向け講習</h2>
            <nav className={styles.aboutLinks} aria-label="講習・教材">
              <a href="/ja/events/torsten-loibl-online-clinic">トーステン・ロイブル氏の講習・録画案内</a>
              <a href="/ja/d-hub/coaches">D-HUB COACH LABの内容・料金</a>
              <a href="/ja/services" data-growth-id="home-revenue-services">選手・指導者・チーム・企業向けのサービスと料金</a>
              <Link href="/ja/journal">育成記事を読む</Link>
            </nav>
          </section>

          <section className={styles.section} id="home-host">
            <h2>RBAについて</h2>
            <p>仙台を拠点に、小中学生の練習会、指導者講習、海外チームとの交流試合を企画しています。</p>
            <nav className={styles.aboutLinks} aria-label="団体・開催相談">
              <a href="/ja/about">代表・西尾優人の経歴と指導方針</a>
              <a href="/ja/clinic-request" data-growth-id="home-host-clinic">地域でのクリニック開催を相談する</a>
              <a href="/ja/international/japan-experience">海外チームの来日相談</a>
              <a href="/ja/store" data-growth-id="home-performance-tee">RBA公式ウェア</a>
              <a href="/ja/updates">開催状況・運営からのお知らせ</a>
              <a href="/ja/about/governance">運営体制・会則</a>
            </nav>
          </section>
          <div id="home-partners" className={styles.sponsorAnchor}>
            <CorporateSupportStrip locale="ja" directoryOnly />
          </div>
        </div>
      </SiteFrame>
    </div>
  );
}
