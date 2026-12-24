import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { chibaDevelopmentLeague as league, leagueEnquiryOpen } from "@/lib/chiba-development-league";
import { chibaLeagueAlternates } from "@/components/chiba-league-localized";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "RBA千葉 育成リーグ｜2027年1月24日 プレ開催",
  description: "RBA千葉・HBC Wolves主催。U10・U12のチームによる育成リーグ。全選手に実戦経験を。神崎町立神崎中学校。",
  alternates: chibaLeagueAlternates("ja"),
};

const rules = [
  "登録選手全員が必ず1ピリオド以上出場すること。",
  "オールコートプレスを行わない（ダブルチームを含む）。",
  "コーチは怒号・罵声など選手が萎縮する言動を行わない。",
  "相手チームへの侮辱やヤジを禁止する。",
  "応援者も相手チーム・選手個人への暴言や侮辱行為を行わない。",
];

export default function Page() {
  const open = leagueEnquiryOpen(new Date().getTime());
  const mail = `mailto:riot.training.base@gmail.com?${new URLSearchParams({subject:"RBA千葉 育成リーグ プレ開催｜チーム参加相談",body:"チーム名：\n代表者氏名：\n連絡先：\n参加希望カテゴリー（U10／U12・男子／女子／混合）：\n参加予定人数：\n審判帯同の可否：\nスポーツ傷害保険加入確認：\n備考：\n"}).toString().replace(/\+/g,"%20")}`;
  return <SiteFrame locale="ja" languagePage="events/chiba-development-league-2027-01-24">
    <section className="inner-hero section-pad">
      <p className="section-index">RBA CHIBA × HBC WOLVES / DEVELOPMENT LEAGUE</p>
      <h1>全員に、<br/>実戦で育つ機会を。</h1>
      <h2>{league.title}</h2>
      <p>勝敗だけでなく、選手一人ひとりが試合に出場し、判断し、挑戦するための育成リーグです。</p>
      <p className="eyebrow">2027年1月24日（日）9:00〜13:00 ／ {league.venue}</p>
      <p>主催：{league.organizers} ／ 監修：{league.supervision}</p>
      <a className="button button-dark" href="#entry">{open?"チーム参加申込へ":"開催情報を見る"}</a>
    </section>
    <section className="section-pad statement"><p className="section-index">01 / CATEGORIES</p><div><h2>募集カテゴリー</h2>
      {league.divisions.map(d=><article key={d.name}><h3>{d.name}｜{d.format}（想定）</h3><p>男子・女子 各{d.teamsPerGender}チーム。男女混合での参加も可能です。</p><p>{d.periodMinutes}分×4ピリオド・ピリオド間1分・ハーフタイム{d.halftimeMinutes}分。</p></article>)}
      <p><strong>参加費：1チーム {league.teamFee.toLocaleString("ja-JP")}円（税込・運営費）</strong></p><p>U12とU10の両方に参加する場合は各カテゴリー1チーム分、計6,000円（税込）です。混合チームの枠は主催者が確認します。</p>
    </div></section>
    <section className="section-pad statement"><p className="section-index">02 / DEVELOPMENT RULES</p><div><h2>育成を守る参加条件</h2><p>選手全員が萎縮せず、安心して挑戦できる環境を守るためのルールです。</p><ul>{rules.map(rule=><li key={rule}>{rule}</li>)}</ul><p>リーグ戦方式。JBAのルールに準じ、育成の観点から特別ルールを採用する場合があります。リングの高さは305cm（3.05m）です。</p><p>原則、審判を帯同してください（ライセンス不問）。難しい場合は申込時にご相談ください。</p><p>全員のスポーツ傷害保険加入が必要です。事故・けがは各チームで対応してください。</p></div></section>
    <section className="section-pad statement" id="entry"><p className="section-index">03 / TEAM ENTRY</p><div><h2>{open?"チーム参加申込":"開催日を迎えました"}</h2><p>{open?"成人のチーム代表者が、1カテゴリーにつき1回お申し込みください。主催者がカテゴリー、募集枠、帯同審判、参加条件を確認し、承認後に公式Stripeの個別決済をご案内します。":"新規参加申込は終了しました。既存のお申し込みについては公式窓口にご連絡ください。"}</p><p>申込時の決済は不要です。送信だけでは参加確定になりません。選手名簿や健康情報はこの段階では送信しないでください。既に申込・決済済みの方は、重複してお手続きせず、ご不明な場合はお問い合わせください。</p>{open&&<><a className="button button-orange" href={league.registrationForm}>チーム参加申込フォームへ</a><p><a href={mail}>メールで相談する</a></p></>}<p><a href="/ja/contact">公式問い合わせ</a> ／ <a href="/ja/policies">参加・安全方針</a></p></div></section>
  </SiteFrame>;
}
