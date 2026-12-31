import { rbaBrand } from "@/lib/rba-brand-copy";
import { RegionalClubNetwork } from "./regional-club-network";
import { HomeServiceEntry } from "./home-service-entry";
import Link from "next/link";
import { GrowthClickTracking } from "./growth-click-tracking";
import { CorporateSupportStrip } from "./corporate-support-strip";
import { SiteFrame } from "./site-frame";
import { JapaneseEventCalendar, JapaneseRecruitmentLinks } from "./japanese-event-calendar";
import { ProgrammeBrandChooser } from "./programme-brand-chooser";
import { RbaServiceShowcase } from "./rba-service-showcase";
import styles from "./simple-japanese-home.module.css";
import { SagaWinterReport } from "./saga-winter-report";

export async function SimpleJapaneseHome() {

  return (
    <div className={styles.page} lang="ja">
      <SiteFrame locale="ja" compact>
        <div className={styles.container}>
          <GrowthClickTracking />


          <header className="rba-brand-split-hero">
            <div className="rba-brand-hero-copy">
              <p className="rba-brand-hero-kicker">RIOT BASKETBALL ACADEMY / JAPAN × WORLD</p>
              <h1>{rbaBrand.philosophy[0]}<br/>{rbaBrand.philosophy[1]}</h1>
              <p className="rba-brand-hero-signature">{rbaBrand.signature}</p>
              <p className="rba-brand-hero-kicker">{rbaBrand.category}</p>
              <p className="rba-brand-hero-lead"><strong>{rbaBrand.family.introduction}</strong><br/>{rbaBrand.family.empathy}</p>
              <p className="rba-brand-hero-lead">{rbaBrand.family.value}</p>
              <nav className="rba-brand-hero-actions" aria-label="目的別のご案内" data-home-entry="primary">
                <a className="rba-brand-primary" href="/ja/registration#pay-entry">申込・お支払い</a>
                <a className="rba-brand-secondary" href="/ja/sendai-school">スクール・体験</a>
              </nav>
              <nav className="rba-brand-hero-links" aria-label="その他のご案内">
              <a href="/ja/coaches" data-growth-id="home-hero-coaches">指導者の学び</a>
              <a href="/ja/team-training" data-growth-id="home-hero-team-training">チーム指導・開催相談</a>
              <a href="/ja/international">海外交流</a>
              <a href="/ja/my-homecourt">MY HOME COURT</a>
              <a href="/ja/partners">協賛・連携</a>
              <a href="/ja/clinic-request" data-growth-id="home-hero-clinic-request">クリニック開催相談（無料）</a>
              <a href="#home-programmes">開催予定・参加申込</a>
              <a href="/ja/registration#payment-help">決済案内の未着・お支払いの確認</a>
            </nav>
            </div>
            <figure className="rba-brand-hero-photo">
              <img src="/media/support/clinic-players.jpg" alt="RBAクリニックで指導を受ける選手たち" width={1536} height={1152} />
            </figure>
          </header>
          {Date.now()<=Date.parse("2027-01-05T17:00:00+09:00")&&<section className="my-6 rounded-lg border-2 border-black bg-[#ff6800] p-5 text-black sm:p-7" aria-label="神戸新春クリニック">
            <p className="text-sm font-black">緊急募集｜RBA CLINIC / KOBE</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">神戸新春クリニック</h2>
            <p className="mt-2 font-bold">1月5日（火）14:30〜17:00｜U12・U15｜神戸市中央区内｜一般参加費3,850円（税込）</p>
            <Link className="mt-4 inline-flex min-h-12 items-center rounded-md bg-black px-5 py-3 font-bold text-white" href="/ja/events/kobe-20270105">開催概要・参加申込</Link>
          </section>}
          <SagaWinterReport locale="ja"/>
          <section className={styles.schoolSpotlight} id="rba-for-you" aria-labelledby="home-sendai-school">
            <div className={styles.schoolSpotlightIntro}>
              <h2 id="home-sendai-school">仙台のスクール・チーム</h2>
              <p>今の所属チームを続けながら学ぶU12・U15スクールと、GREAM U15クラブ。仙台市太白区を中心に体験・参加の無料相談を受け付けています。日時・会場・参加費は個別確認後にご案内します。</p>
            </div>
            <nav className={styles.schoolSpotlightActions} aria-label="仙台の体験・年代別案内">
              <a href="/ja/sendai" data-growth-id="home-sendai-compare">仙台の4つの活動を比較する</a>
              <a href="/ja/sendai-school" data-growth-id="home-sendai-school-intake">U12・U15スクールの無料相談</a>
              <a href="/ja/gream-sendai" data-growth-id="home-gream-boys">GREAM仙台 男子U15クラブ</a>
              <a href="/ja/gream-sendai/girls" data-growth-id="home-gream-girls">女子U15チーム準備・参加希望</a>
              <a href="/ja/gream">各地域のGREAMクラブ</a>
              <a href="/ja/u12">小学生の活動</a>
              <a href="/ja/u15">中学生の活動</a>
            </nav>
          </section>

          <JapaneseRecruitmentLinks/>
          <HomeServiceEntry locale="ja"/>
          <ProgrammeBrandChooser locale="ja"/>
          <RbaServiceShowcase/>
          <section className={styles.section} id="home-programmes" aria-labelledby="home-calendar-heading">
            <div className={styles.heading}><div><h2 id="home-calendar-heading">開催予定</h2><p>クリニック、キャンプ、大会、国際交流の予定を日付順に掲載しています。開催が決まった活動と、開催を検討中の企画は、分けて掲載しています。</p></div><a className={styles.textLink} href="/ja/opportunities">地域・年代で絞り込む →</a></div>
            <p className="mb-4"><a className={styles.textLink} href="/ja/schedule#annual-plan-2027">2027年 年間育成計画を見る →</a></p>
            <JapaneseEventCalendar/>
            <nav className={styles.aboutLinks} aria-label="クリニックの参加・開催相談">
              <a href="/ja/opportunities">クリニックを探して参加する</a>
              <a href="/ja/national-clinic-tour">チーム・地域でRBAを招いて開催する</a>
              <a href="/ja/clinic-interest">近くでの開催を希望する（無料）</a>
            </nav>
          </section>

          <section className={styles.regional} aria-labelledby="home-rtb-heading">
            <div><p className={styles.label}>RIOT TRAINING BASE / BASKETBALL PERFORMANCE</p><h2 id="home-rtb-heading">バスケットボールのための身体能力開発。</h2><p>筋力・加速・減速・ジャンプ。所属チームを変えずに、仙台をはじめ全国の選手・チームが、専門的なS&Cについて相談できます。RTBはRBAとは別のトレーニング事業です。</p></div><div className={styles.regionalActions}><a href="/ja/rtb" data-growth-id="home-rtb-feature">RTBの専門指導を見る →</a><Link href="/ja/rtb/journal" data-growth-id="home-rtb-journal">RTB PERFORMANCE JOURNAL（コラム集） →</Link></div>
          </section>

          <section className={styles.section}>
            <h2>指導者向け講習</h2>
            <nav className={styles.aboutLinks} aria-label="講習・教材">
              <a href="/ja/events/torsten-loibl-online-clinic">トーステン・ロイブル氏の講習・録画案内</a>
              <a href="/ja/d-hub/coaches">D-HUB COACH LABの内容・料金</a>
              <a href="/ja/services" data-growth-id="home-revenue-services">選手・指導者・チーム・企業向けのサービスと料金</a>
              <a href="/ja/services#development-pathway" data-growth-id="home-development-pathway">目的から、次の育成ステップを探す</a>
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
          <RegionalClubNetwork />
          <div id="home-partners" className={styles.sponsorAnchor}>
            <CorporateSupportStrip locale="ja" directoryOnly />
          </div>
        </div>
      </SiteFrame>
    </div>
  );
}
