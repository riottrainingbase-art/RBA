import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "預約方式｜RIOT TRAINING BASE" },
  description: "Riot Training Base（RTB・仙台）完全預約制的預約流程說明：透過官方LINE或申請表單發送需求、RTB確認、預約成立、付款與當天到訪的完整步驟，以及常見問題。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/zh-tw/rtb/booking-guide",
    languages: {
      ja: "https://riotbasketballacademy.com/ja/rtb/booking-guide",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/rtb/booking-guide",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/rtb/booking-guide",
    },
  },
  openGraph: {
    title: "預約方式｜RIOT TRAINING BASE",
    description: "RTB完全預約制的預約流程：發送需求、RTB確認、預約成立、付款、當天到訪。",
    url: "https://riotbasketballacademy.com/zh-tw/rtb/booking-guide",
    locale: "zh_TW",
    siteName: "Riot Basketball Academy",
  },
};

const steps = [
  { no: "STEP 1", title: "發送您的需求", text: "請告訴我們您的姓名、希望的服務、希望的日期與時間（提供2〜3個備選，調整會更順利）、目的，以及身體方面在意的問題。工作人員可對應的時段大致為週三、週五晚上，以及週日10:00以後。其他日期與時間，也可依負責人的空檔個別調整。" },
  { no: "STEP 2", title: "RTB會與您聯繫", text: "我們會確認日期、負責人與費用總額，並透過官方LINE或電子郵件與您聯繫。請您確認內容。如有任何不清楚的地方，歡迎隨時提問。" },
  { no: "STEP 3", title: "預約確認", text: "以RTB發出的確認通知為準，預約正式成立。僅發送表單或LINE訊息，並不構成預約、契約或收費。" },
  { no: "STEP 4", title: "付款（收費服務）", text: "確認後，請依我們告知的方式提前付款。付款方式將依服務項目個別說明。" },
  { no: "STEP 5", title: "當天", text: "請在開始時間稍早抵達RTB（仙台市若林區大和町4-23-33）。請穿著方便活動的服裝，並攜帶室內鞋、毛巾與飲用水。開車前來的朋友，請提前與我們商量。" },
] as const;

const faqs = [
  { q: "沒有預約可以參觀嗎？", a: "參觀與免費諮詢（INTRO 15）同樣採取預約制。請透過官方LINE或申請表單發送希望日期。" },
  { q: "當天可以預約嗎？", a: "視空位情況而定。請先透過官方LINE諮詢。" },
  { q: "可以使用哪些付款方式？", a: "我們會在預約確認後，依服務項目個別說明。發送表單的階段不會產生收費。" },
  { q: "可以帶孩子一起來諮詢嗎？", a: "可以。未成年人的申請與契約，請由監護人確認內容。" },
  { q: "第一次來，不知道該選什麼。", a: "請透過免費諮詢（INTRO 15）或官方LINE與我們聯繫。我們會依您的目的推薦合適的服務。" },
] as const;

export default function BookingGuideZhTw() {
  return (
    <SiteFrame locale="zh-tw">
      <div className={styles.shell} lang="zh-Hant">
        <div className={styles.main}>
          <header className={styles.hero}>
            <p className={styles.kicker}>HOW TO BOOK / SENDAI</p>
            <h1>預約方式</h1>
            <p>Riot Training Base（RTB・仙台市若林區）採取完全預約制。無論是第一次到訪的客人、一般個人訓練的客人，還是選手與家長，預約流程都相同。如有不清楚的地方，歡迎隨時透過官方LINE諮詢。</p>
          </header>
          <section className={styles.section}>
            <h2>兩種預約方式</h2>
            <div className={styles.rows}>
              <article className={styles.row}>
                <div>
                  <p className={styles.kicker}>A / 官方LINE</p>
                  <h3>透過官方LINE預約（推薦）</h3>
                  <p>在智慧型手機上加入官方LINE好友，在聊天中發送您的需求即可。日期協商與提問，都可以直接在LINE中進行。請勿透過LINE發送卡號或詳細醫療資訊。</p>
                </div>
                <div className={styles.action}>
                  <a className={styles.button} href="https://lin.ee/X0iVIlU" target="_blank" rel="noopener noreferrer">透過官方LINE預約・諮詢 ↗</a>
                </div>
              </article>
              <article className={styles.row}>
                <div>
                  <p className={styles.kicker}>B / 申請表單</p>
                  <h3>透過申請表單</h3>
                  <p>請透過各服務的申請表單發送希望日期。如果不清楚哪項服務適合您的目的，也可以查看費用與指導內容的比較頁面。</p>
                </div>
                <div className={styles.action}>
                  <Link className={styles.button} href="/ja/rtb/reserve">查看服務與申請表單（日文） ↗</Link>
                </div>
              </article>
            </div>
            <h2>參加流程</h2>
            <div className={styles.rows}>
              {steps.map((s) => (
                <article className={styles.row} key={s.no}>
                  <div>
                    <p className={styles.kicker}>{s.no}</p>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <aside className={styles.notice}>
              <h3>關於變更與取消</h3>
              <p>如需變更日期或取消，請在得知後盡早透過官方LINE或電子郵件聯繫我們。取消條件請確認預約確認時告知的內容與使用條款。</p>
              <p><Link href="/ja/rtb/terms">查看使用條款（日文） ↗</Link></p>
            </aside>
            <h2>常見問題</h2>
            <div className={styles.rows}>
              {faqs.map((f) => (
                <article className={styles.row} key={f.q}>
                  <div>
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                </article>
              ))}
            </div>
            <aside className={styles.notice}>
              <h3>拿不定主意時，先諮詢吧</h3>
              <p>免費諮詢（INTRO 15）約15分鐘，免費。可以參觀設施並諮詢運動目的（不包含訓練與身體評估）。</p>
              <div className={styles.inline}>
                <a href="https://lin.ee/X0iVIlU" target="_blank" rel="noopener noreferrer">透過官方LINE諮詢 ↗</a>
                <Link href="/ja/rtb/reserve">查看服務與申請入口（日文） ↗</Link>
                <Link href="/ja/rtb/pricing">比較費用與指導內容（日文） ↗</Link>
              </div>
            </aside>
          </section>
        </div>
      </div>
    </SiteFrame>
  );
}
