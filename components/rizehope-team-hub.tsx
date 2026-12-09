import type { ReactNode } from "react";
import Image from "next/image";
import styles from "@/components/event-registration.module.css";

type PublicTeam = { name: string; region: string; country: string };
type Locale = "ja" | "en";
// Deliberately curated, not a public read of private registration/payment tables.
// Add a name only after formal acceptance and documented organization publication permission.
// Logos require separate authorization. Never include player/guardian names or payment identifiers.
const approvedTeams: readonly PublicTeam[] = [];
const snapshot = { asOf: "2026-12-10 JST", limit: 10, reviewing: 2, accepted: 0 };
const jp = "/ja/international/rizehope-japan-2027";
const en = "/international/rizehope-japan-2027";
const forms = {
  overseas: "https://form.jotform.com/263325036938057",
  sponsors: "https://form.jotform.com/263222129730046",
};
function Panel({ children }: { children: ReactNode }) {
  return <article className={styles.panel}>{children}</article>;
}
// Server-rendered request status, consistent with the existing festival landing page.
function registrationStatus(now = Date.now()) {
  return { open: now < Date.parse("2027-02-27T00:00:00+09:00") };
}
export function RizehopeTeamHub({ locale }: { locale: Locale }) {
  const ja = locale === "ja";
  const { open } = registrationStatus();
  return <div className={styles.event} lang={locale}>
    <header className={styles.hero}>
      <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={76} height={76} style={{objectFit:"contain",borderRadius:4}}/>
      <p className={styles.kicker}>RIZEHOPE JAPAN 2027 / OFFICIAL TEAM HUB</p>
      <h1>{ja?"世界と出会う、次のコート。":"ONE COURT. A WORLD OF POSSIBILITIES."}</h1>
      <p className={styles.date}>{ja?"2027年2月27日（土）・28日（日）":"27–28 February 2027"}</p>
      <p className={styles.meta}>{ja?"宮城県柴田町総合体育館｜U12国際育成交流":"Shibata Town Gymnasium, Miyagi, Japan · U12 youth exchange"}</p>
      <a className={styles.secondary} href={ja?en+"/teams":jp+"/teams"}>{ja?"English":"日本語"}</a>
      {open && <a className={styles.primary} href="#join">{ja?"参加方法を見る":"Explore participation"}</a>}
    </header>
    <nav className={styles.nav} aria-label={ja?"大会ナビゲーション":"Event navigation"}>
      <a href="#teams">{ja?"出場チーム":"Teams"}</a>
      <a href="#join">{ja?"参加・決済":"Join"}</a>
      <a href="#partner">{ja?"企業協賛":"Partners"}</a>
      <a href={ja?jp:en}>{ja?"大会詳細":"Festival details"}</a>
    </nav>
    <section id="teams" className={styles.section}>
      <p className={styles.kicker}>01 / TEAMS & STATUS</p>
      <h2>{ja?"出場チーム・受付状況":"Teams and registration status"}</h2>
      <p>{ja?"正式承認を受け、公開許諾を得た団体のみ掲載します。":"Only formally accepted organizations with publication permission are listed."}</p>
      <div className={styles.grid}>
        <Panel><h3>{ja?"大会計画上限":"Planned team cap"}</h3><div className={styles.total}><strong>{snapshot.limit}</strong><span>{ja?"国内・海外・UNITED共通":"Domestic, overseas and UNITED combined"}</span></div></Panel>
        <Panel><h3>{ja?"前金記録あり・審査中":"Under review with deposit recorded"}</h3><div className={styles.total}><strong>{snapshot.reviewing}</strong></div></Panel>
        <Panel><h3>{ja?"正式承認済み（本番台帳）":"Formally accepted in production register"}</h3><div className={styles.total}><strong>{snapshot.accepted}</strong></div></Panel>
      </div>
      <p className={styles.note}>{ja?"確認日":"Snapshot"}: {snapshot.asOf} · {ja?"受付台帳の確認値でありリアルタイムの残席・全申込数ではありません。前金は出場確定ではありません。":"Register snapshot only; not real-time availability or a count of all applications. A deposit does not confirm entry."}</p>
      <div className={styles.grid}>
        {approvedTeams.map(team=><Panel key={team.country+"/"+team.region+"/"+team.name}><p className={styles.kicker}>{team.country} / {team.region}</p><h3>{team.name}</h3><p>{ja?"正式参加・公開許諾済み":"Accepted · publication authorized"}</p></Panel>)}
        {approvedTeams.length===0&&<Panel><h3>{ja?"出場チーム発表準備中":"Official team announcements in preparation"}</h3><p>{ja?"条件が確定したチームを順次紹介します。子どもの個人情報は公開しません。":"Team profiles will be added as approvals are completed. Children's personal details are not published."}</p></Panel>}
      </div>
    </section>
    <section id="join" className={styles.section}>
      <p className={styles.kicker}>02 / JOIN THE FESTIVAL</p><h2>{ja?"参加方法を選ぶ":"Choose your entry route"}</h2>
      {!open&&<p className={styles.note}>{ja?"オンラインの新規受付は終了しました。":"New online registration is closed."}</p>}
      <div className={styles.grid}>
        <Panel><h3>{ja?"国内チーム・国内インターナショナルスクール":"Japan-based teams and international schools"}</h3><p>{ja?"国内U12チームは66,000円（税込）、前金33,000円・残金33,000円。学校は対象年齢、引率、学校の承認、競技参加資格を事前確認。既払いの場合は再決済不要です。":"Japan-based U12 teams: JPY 66,000 including tax; JPY 33,000 provisional deposit and JPY 33,000 balance. School approval, eligibility and adult supervision must be verified. Do not pay twice."}</p>{open&&<a className={styles.primary} href={jp+"#domestic"}>{ja?"国内チームの正式案内・申込":"Domestic team entry instructions"}</a>}</Panel>
        <Panel><h3>{ja?"海外U12チーム":"Visiting U12 teams"}</h3><p>{ja?"無料相談から。参加費・競技規則・安全・取消条件を書面で合意後に個別決済。旅行費は別契約・別決済。":"Start with a free enquiry. Written sports fee, eligibility, safeguarding and cancellation terms precede private payment. Travel is contracted separately."}</p>{open&&<a className={styles.primary} href={forms.overseas} target="_blank" rel="noopener noreferrer">{ja?"海外チームの参加相談（無料）":"International team application (free)"}</a>}</Panel>
        <Panel><h3>RBA UNITED</h3><p>{ja?"東北在住の小学6年生の保護者向け無料希望登録。通常24,800円、正式条件同意後のみ個別前金案内。早割終了・選考や出場枠の保証なし。":"Free interest registration for guardians of eligible Grade 6 players living in Tohoku. Standard JPY 24,800, payment only after written terms. Early rate ended; no guaranteed selection."}</p>{open&&<a className={styles.primary} href={jp+"#individual"}>{ja?"個人参加の正式案内":"Individual entry instructions"}</a>}</Panel>
      </div>
    </section>
    <section id="partner" className={styles.section}>
      <p className={styles.kicker}>03 / PARTNERS FOR THE NEXT GENERATION</p>
      <h2>{ja?"子どもたちの挑戦を、地域と企業で支える。":"Support the next generation."}</h2>
      <p>{ja?"現金協賛、物品協力、地域出店、文化・教育連携を募集。既存協賛提案額は30万円・15万円・10万円。契約、施設許可、広告権益、税・取消条件を確認してから個別請求します。":"Enquiries welcome for cash sponsorship, in-kind support and community activities. Existing indicative sponsorship tiers: JPY 300,000 / 150,000 / 100,000. Rights, venue permission, tax and cancellation terms must be agreed before invoicing."}</p>
      <p className={styles.small}>{ja?"協賛・商品提供・出演・出店・観客数・海外出場は確約しません。":"No sponsorship, prizes, performances, vendors, attendance or overseas entry is guaranteed."}</p>
      {open&&<a className={styles.primary} href={forms.sponsors} target="_blank" rel="noopener noreferrer">{ja?"企業協賛の無料相談":"Discuss sponsorship (free)"}</a>}
      <a className={styles.secondary} href={jp+"#partners"}>{ja?"協賛・出店条件":"Partner and vendor details"}</a>
    </section>
    <section className={styles.section}><h2>{ja?"参加・支払い・正式承認は別の手続きです。":"Application, payment and acceptance are separate."}</h2><p>{ja?"会場・競技規則・対象年齢・救護・保険・引率・返金条件は正式案内を確認してください。既存申込を再提出せず、成人代表者からご相談ください。":"Check the official instructions for eligibility, rules, safety, insurance, supervision and refunds. Adult representatives should contact RBA rather than duplicate an existing application."}</p><a className={styles.secondary} href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a></section>
  </div>;
}
