import type { Metadata } from "next";
import Link from "next/link";
import { SiteFrame } from "@/components/site-frame";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "预约方式｜RIOT TRAINING BASE" },
  description: "Riot Training Base（RTB・仙台）完全预约制的预约流程说明：通过官方LINE或申请表单发送需求、RTB确认、预约成立、付款与当天到访的完整步骤，以及常见问题。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/zh-cn/rtb/booking-guide",
    languages: {
      ja: "https://riotbasketballacademy.com/ja/rtb/booking-guide",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/rtb/booking-guide",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/rtb/booking-guide",
    },
  },
  openGraph: {
    title: "预约方式｜RIOT TRAINING BASE",
    description: "RTB完全预约制的预约流程：发送需求、RTB确认、预约成立、付款、当天到访。",
    url: "https://riotbasketballacademy.com/zh-cn/rtb/booking-guide",
    locale: "zh_CN",
    siteName: "Riot Basketball Academy",
  },
};

const steps = [
  { no: "STEP 1", title: "发送您的需求", text: "请告诉我们您的姓名、希望的服务、希望的日期与时间（提供2〜3个备选，调整会更顺利）、目的，以及身体方面在意的问题。工作人员可对应的时段大致为周三、周五晚上，以及周日10:00以后。其他日期与时间，也可根据负责人的空档个别调整。" },
  { no: "STEP 2", title: "RTB会与您联系", text: "我们会确认日期、负责人与费用总额，并通过官方LINE或电子邮件与您联系。请您确认内容。如有任何不清楚的地方，欢迎随时提问。" },
  { no: "STEP 3", title: "预约确认", text: "以RTB发出的确认通知为准，预约正式成立。仅发送表单或LINE消息，并不构成预约、合同或收费。" },
  { no: "STEP 4", title: "付款（收费服务）", text: "确认后，请按我们告知的方式提前付款。付款方式将按服务项目个别说明。" },
  { no: "STEP 5", title: "当天", text: "请在开始时间稍早抵达RTB（仙台市若林区大和町4-23-33）。请穿着方便活动的服装，并携带室内鞋、毛巾与饮用水。开车前来的朋友，请提前与我们商量。" },
] as const;

const faqs = [
  { q: "没有预约可以参观吗？", a: "参观与免费咨询（INTRO 15）同样采取预约制。请通过官方LINE或申请表单发送希望日期。" },
  { q: "当天可以预约吗？", a: "视空位情况而定。请先通过官方LINE咨询。" },
  { q: "可以使用哪些付款方式？", a: "我们会在预约确认后，按服务项目个别说明。发送表单的阶段不会产生收费。" },
  { q: "可以带孩子一起来咨询吗？", a: "可以。未成年人的申请与合同，请由监护人确认内容。" },
  { q: "第一次来，不知道该选什么。", a: "请通过免费咨询（INTRO 15）或官方LINE与我们联系。我们会根据您的目的推荐合适的服务。" },
] as const;

export default function BookingGuideZhCn() {
  return (
    <SiteFrame locale="zh-cn">
      <div className={styles.shell} lang="zh-Hans">
        <div className={styles.main}>
          <header className={styles.hero}>
            <p className={styles.kicker}>HOW TO BOOK / SENDAI</p>
            <h1>预约方式</h1>
            <p>Riot Training Base（RTB・仙台市若林区）采取完全预约制。无论是第一次到访的客人、一般个人训练的客人，还是选手与家长，预约流程都相同。如有不清楚的地方，欢迎随时通过官方LINE咨询。</p>
          </header>
          <section className={styles.section}>
            <h2>两种预约方式</h2>
            <div className={styles.rows}>
              <article className={styles.row}>
                <div>
                  <p className={styles.kicker}>A / 官方LINE</p>
                  <h3>通过官方LINE预约（推荐）</h3>
                  <p>在智能手机上添加官方LINE好友，在聊天中发送您的需求即可。日期协商与提问，都可以直接在LINE中进行。请勿通过LINE发送卡号或详细医疗信息。</p>
                </div>
                <div className={styles.action}>
                  <a className={styles.button} href="https://lin.ee/X0iVIlU" target="_blank" rel="noopener noreferrer">通过官方LINE预约・咨询 ↗</a>
                </div>
              </article>
              <article className={styles.row}>
                <div>
                  <p className={styles.kicker}>B / 申请表单</p>
                  <h3>通过申请表单</h3>
                  <p>请通过各服务的申请表单发送希望日期。如果不清楚哪项服务适合您的目的，也可以查看费用与指导内容的比较页面。</p>
                </div>
                <div className={styles.action}>
                  <Link className={styles.button} href="/ja/rtb/reserve">查看服务与申请表单（日文） ↗</Link>
                </div>
              </article>
            </div>
            <h2>参加流程</h2>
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
              <h3>关于变更与取消</h3>
              <p>如需变更日期或取消，请在得知后尽早通过官方LINE或电子邮件联系我们。取消条件请确认预约确认时告知的内容与使用条款。</p>
              <p><Link href="/ja/rtb/terms">查看使用条款（日文） ↗</Link></p>
            </aside>
            <h2>常见问题</h2>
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
              <h3>拿不定主意时，先咨询吧</h3>
              <p>免费咨询（INTRO 15）约15分钟，免费。可以参观设施并咨询运动目的（不包含训练与身体评估）。</p>
              <div className={styles.inline}>
                <a href="https://lin.ee/X0iVIlU" target="_blank" rel="noopener noreferrer">通过官方LINE咨询 ↗</a>
                <Link href="/ja/rtb/reserve">查看服务与申请入口（日文） ↗</Link>
                <Link href="/ja/rtb/pricing">比较费用与指导内容（日文） ↗</Link>
              </div>
            </aside>
          </section>
        </div>
      </div>
    </SiteFrame>
  );
}
