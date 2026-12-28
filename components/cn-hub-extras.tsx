import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./cn-hub-extras.module.css";

/**
 * Extra sections for the Simplified Chinese international hub
 * (/zh-cn/international), inserted after HostingManualCn.
 * Brings the hub closer to the English /international structure:
 * purpose pathways, about RBA & programme system, process, contact.
 * Facts only from RBA's evidenced record; no new prices are published here
 * (the only published rate on this hub remains the Kanzaki camp USD 219/129
 * in AsiaHostingCn). Player-centred photography only.
 */
const cnForm = "https://form.typeform.com/to/upvFgxrc";
const teamForm = "https://form.jotform.com/263084520901047";
const wa = "https://wa.me/818032483703?text=" + encodeURIComponent("您好，我想咨询RBA赴日篮球交流项目。我的单位、年龄组别、希望日期与交流目的如下：");

const pathways = [
  { num: "01", title: "球队赴日交流", body: "带领整支球队来日本：与日本学校及俱乐部球队共同训练、进行友谊赛，并参加RBA的训练课程。日期、年龄组别与对手，都在任何承诺之前以书面确认。", href: "/zh-tw/international/japan-experience", cta: "赴日交流详情（繁体中文）" },
  { num: "02", title: "邀请RBA到当地举办", body: "希望RBA教练到您的城市举办训练营或诊所课程？请告诉我们当地的球队、场地与希望日期，我们会先确认可行的方式，再提出方案。", href: "/zh-tw/organizer", cta: "主办方页面（繁体中文）" },
  { num: "03", title: "球员个人参加", body: "个人球员无需整队出行。通过RBA UNITED，球员保留原学校或俱乐部所属，只在项目期间加入UNITED球队参加训练与比赛，结束后回到自己的球队。", href: "/zh-tw/opportunities", cta: "个人参加机会（繁体中文）" },
  { num: "04", title: "教练学习与发展", body: "通过D-HUB的教练教育内容、赴日研修与现场观摩，学习现代篮球的训练设计与青少年培养方法，把方法带回自己的球队。", href: "/zh-tw/d-hub", cta: "D-HUB教练教育（繁体中文）" },
  { num: "05", title: "与RBA合作", body: "学校、篮球学院、旅行服务商与品牌，若希望与RBA共同开展青少年篮球交流或合作项目，请先说明合作设想，我们逐项确认条件。", href: "/zh-tw/international/partner-with-us", cta: "合作页面（繁体中文）" },
];

const philosophy = [
  { title: "育成，不是选拔", body: "RBA不以选拔少数球员为前提。希望参加的球员，在各自的阶段获得合适的训练与比赛机会——成长的机会不应该先被筛选掉。" },
  { title: "不急于追求眼前的胜利", body: "青少年阶段过早追求胜负，容易牺牲长期的成长。RBA以符合年龄的负荷、不过早固定位置、球员本人为中心的方式设计训练。" },
  { title: "以现代篮球基础与长期成长为核心", body: "训练围绕现代篮球所需的基础技术、判断与身体发展展开，并参考FIBA WABC等国际青少年发展的学习内容——我们借鉴其标准，但不夸大任何资格或认证。" },
];

const programmes = [
  { title: "学院课程", body: "以仙台为基地的日常训练课程，按年龄与阶段持续培养球员，是RBA育成的根基。" },
  { title: "训练营与诊所（Clinics）", body: "在日本各地及海外举办的短期集中课程，围绕明确的培养主题设计训练。" },
  { title: "集训营（Camps）", body: "住宿型的集中项目，在数天内把训练、比赛与团队生活结合起来，例如冲绳国际训练营。" },
  { title: "RBA UNITED 个人参加", body: "球员保留原所属，以UNITED球队的形式参加赛事与交流——个人球员通往国际舞台的通道。" },
  { title: "RIZEHOPE 国际交流大会", body: "在仙台近郊举行的国际青少年交流节，海外球队与个人球员均可参加。" },
  { title: "赴日接待", body: "为海外球队规划赴日交流：项目设计、对手匹配、场地与赛事运营，条件逐项以书面报价确认。" },
  { title: "D-HUB 教练教育", body: "面向教练的学习与发展体系，把RBA的培养方法与案例整理为可带回现场的内容。" },
];

const steps = [
  { num: "步骤 1", title: "咨询", body: "通过下方简体中文表单告诉我们：单位、国家、年龄组别、大致人数、希望日期，以及希望球员学到什么。咨询免费，且不具约束力。" },
  { num: "步骤 2", title: "方案整理", body: "RBA根据您的目的整理方案：训练与比赛内容、对手与场地的可能性、行程的推进方式，并逐项提出书面报价。" },
  { num: "步骤 3", title: "书面确认费用与条件", body: "费用、包含范围、取消与退款、保险与监督安排，都在付款之前以书面写明。您确认接受书面条件后，才进入付款环节。" },
  { num: "步骤 4", title: "实施与回顾", body: "项目按书面方案实施；结束后与球员和教练一起回顾，把学到的内容带回日常训练。" },
];

export function CnHubExtras() {
  return (
    <div className={styles.wrap}>
      <section className={`${styles.band} ${styles.bandIvory}`} aria-label="按目的选择路径">
        <div className={styles.inner}>
          <p className={styles.kicker}>从这里开始 · PATHWAYS</p>
          <h2>先按您的目的，选择路径</h2>
          <p className={styles.lead}>来到这一页的理由各不相同：带队赴日、邀请RBA到当地、球员个人参加、教练学习，或与RBA合作。先找到与您目的最接近的一项，再往下看。</p>
          <div className={styles.grid5}>
            {pathways.map((p) => (
              <article className={styles.card} key={p.num}>
                <p className={styles.num}>{p.num}</p>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <a href={p.href}>{p.cta} →</a>
              </article>
            ))}
            <article className={styles.card}>
              <p className={styles.num}>咨询</p>
              <h3>还没决定路径？先咨询</h3>
              <p>目的还不明确也没有关系。用简体中文写下您的情况，我们会先帮您整理适合的路径，再谈方案与费用。</p>
              <a href={cnForm} target="_blank" rel="noopener noreferrer">赴日咨询表单（简体中文）↗</a>
            </article>
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandWhite}`} aria-label="关于RBA与项目体系">
        <div className={styles.inner}>
          <p className={styles.kicker}>关于 RBA · ABOUT</p>
          <h2>关于RBA与项目体系</h2>
          <p className={styles.lead}>Riot Basketball Academy（RBA）是总部位于日本仙台的青少年篮球育成学院，创立于2020年。我们的工作，是把日本的培养现场与世界连接起来——让球员在合适的阶段，获得合适的训练、比赛与交流。</p>
          <div className={styles.about}>
            <figure>
              <Image src="/media/support/clinic-players.jpg" alt="RBA球员在日本体育馆训练" width={1536} height={1024} sizes="(max-width: 820px) 100vw, 50vw" />
              <figcaption>RBA在日本的训练现场。本节照片来自RBA自身的项目。</figcaption>
            </figure>
            <div className={styles.philosophy}>
              {philosophy.map((p) => (
                <article key={p.title}>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
          <div className={styles.gridProg}>
            {programmes.map((p) => (
              <article className={styles.card} key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandIvory}`} aria-label="从咨询到实施的流程">
        <div className={styles.inner}>
          <p className={styles.kicker}>流程 · PROCESS</p>
          <h2>从咨询到实施的流程</h2>
          <div className={styles.steps}>
            {steps.map((s) => (
              <div className={styles.step} key={s.num}>
                <b>{s.num}</b>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.note}>付款方式：接待与交流费用按书面报价总额一次性全额预付；退款标准与本页上方「详细条件」完全相同（以项目第一天为基准：开始前8天以上全额退款，7至4天退还50%，3天至当天原则上不予退款）。</p>
        </div>
      </section>

      <section className={`${styles.band} ${styles.bandDark}`} aria-label="咨询与联系">
        <div className={styles.inner}>
          <p className={styles.kicker}>咨询 · CONTACT</p>
          <h2>从一次咨询开始</h2>
          <p className={styles.lead}>咨询可使用简体中文，我们以中文书面回复。先写下单位、年龄组别、希望日期与交流目的——大概即可，剩下的我们一起整理。</p>
          <div className={styles.ctaRow}>
            <a className={styles.ctaPrimary} href={cnForm} target="_blank" rel="noopener noreferrer">赴日咨询表单（简体中文）<ArrowRight size={17} /></a>
            <a className={styles.ctaGhost} href={teamForm} target="_blank" rel="noopener noreferrer">申请球队策划</a>
            <a className={styles.ctaGhost} href={wa} target="_blank" rel="noreferrer">WhatsApp 咨询</a>
            <a className={styles.ctaGhost} href="mailto:riot.training.base@gmail.com">riot.training.base@gmail.com</a>
          </div>
        </div>
      </section>
    </div>
  );
}
