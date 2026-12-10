import { rbaBrand } from "@/lib/rba-brand-copy";
import styles from "./annual-development-outlook.module.css";

// Editorial outlook, NOT programme inventory, reservations or payment authority.
// Keep exact dates, availability, fees and application URLs in japaneseCalendar.
export const annualDevelopmentOutlook = [
  {month:1, area:"岩手・東北／関東・関西", activity:"地域クリニック・育成リーグ・交流", player:"自分の目標を見つける", coach:"年間育成計画"},
  {month:2, area:"宮城・山形／千葉・愛知", activity:"育成合宿・クリニック・国際交流", player:"1対1と状況判断", coach:"ファンダメンタル"},
  {month:3, area:"マレーシア／千葉", activity:"海外での学び・国内育成キャンプ", player:"スペーシングと判断", coach:"ゲームの原理原則"},
  {month:4, area:"東京・秋田／広島・福岡", activity:"春の巡回・地域・国際交流", player:"ボールを持たない動き", coach:"練習の設計"},
  {month:5, area:"宮城・愛知／関西", activity:"地域クリニック・チーム支援", player:"パスとカット", coach:"ゲームベースの指導"},
  {month:6, area:"北海道・岩手／新潟", activity:"地域巡回・育成指導", player:"守備の判断", coach:"ディフェンスの設計"},
  {month:7, area:"東北／沖縄", activity:"夏季クリニック・国際キャンプ構想", player:"トランジション", coach:"速攻の原理原則"},
  {month:8, area:"石垣島／台湾・国内各地", activity:"夏季キャンプ・交流構想", player:"異なるプレー環境を知る", coach:"国際的な育成環境"},
  {month:9, area:"愛知・三重／関西", activity:"地域クリニック・実戦形式の学び", player:"身体づくりと動き", coach:"S&Cと安全な負荷"},
  {month:10, area:"東北・関東／北海道", activity:"秋の全国巡回・実戦指導", player:"プレーの振り返り", coach:"選手起用と評価"},
  {month:11, area:"九州／台湾・マレーシア", activity:"地域巡回・国際交流構想", player:"主体性と仲間との協力", coach:"チームづくり"},
  {month:12, area:"沖縄／佐賀・九州", activity:"冬季クリニック・キャンプ構想", player:"一年の成長を振り返る", coach:"年間指導レビュー"},
] as const;

export function AnnualDevelopmentOutlook() {
  return <section id="annual-plan-2027" className={styles.section} aria-labelledby="annual-plan-2027-title">
    <header className={styles.header}>
      <p className={styles.kicker}>RBA / 2027 DEVELOPMENT ROADMAP</p>
      <h2 id="annual-plan-2027-title">{rbaBrand.field}</h2>
      <p className={styles.subtitle}>2027年 年間育成計画</p>
      <p>全国各地の直接クリニック、育成キャンプ、オンラインでの学び、国内外の交流。今の所属チームを大切にしながら、ご家庭で一年の学び方を考えるためのロードマップです。</p>
      <p className={styles.notice}><strong>年間の企画構想｜開催確約ではありません。</strong> 地域・月・テーマは検討中の目安です。正式な日程、会場、対象、参加費、募集状況は、下の開催カレンダーと各企画の公式案内でご確認ください。オンラインテーマも講習日・講師・料金の確定を示すものではありません。</p>
      <nav className={styles.actions} aria-label="年間計画の次の行動">
        <a className={styles.primary} href="#official-event-calendar">正式な開催情報を見る</a>
        <a href="/ja/clinic-interest">近くでの開催を希望する（無料）</a>
        <a href="/ja/homecourt-plus">オンラインでの学びを知る</a>
      </nav>
    </header>
    <div className={styles.grid}>
      {annualDevelopmentOutlook.map(item=><article key={item.month} className={styles.card}>
        <p className={styles.month}><span>{String(item.month).padStart(2,"0")}</span>月</p>
        <p className={styles.state}>企画構想・日程未確定</p>
        <h3>{item.area}</h3>
        <p>{item.activity}</p>
        <dl><div><dt>選手の学びのテーマ案</dt><dd>{item.player}</dd></div><div><dt>指導者の学びのテーマ案</dt><dd>{item.coach}</dd></div></dl>
      </article>)}
    </div>
    <footer className={styles.footer}><strong>日程・費用を確認してから、ご家庭のペースで。</strong><p>年間計画への参加義務や一括契約はありません。開催希望登録は無料で、予約・参加確約・支払いは発生しません。一般参加に有料会員登録は不要です（一部企画の対象・参加条件は個別案内に従います）。</p><a href="/ja/opportunities">対象年代・地域から開催情報を探す →</a></footer>
  </section>;
}
