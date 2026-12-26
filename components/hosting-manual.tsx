import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./hosting-manual.module.css";

/**
 * Hosting manual section — the Japan-visit manual (PDF) and the quick
 * inquiry form, wired into the international hubs.
 * Visual rule (user, 2026-12-26): player-centred photography only — players,
 * teams and venues. The director is never the visual face of a programme.
 * Facts follow LINKAGE.md (inbound-manual pack, 2026-12-26): the manual
 * carries no prices; the quotation comes after the consultation.
 */
type Point = { label: string; title: string; body: string };
type ManualCopy = {
  kicker: string;
  title: string;
  lead: string;
  photoAlt: string;
  photoCaption: string;
  points: Point[];
  formCta: string;
  formHref: string;
  pdfCta: string;
  pdfHref: string;
  note?: React.ReactNode;
};

const zhCopy: ManualCopy = {
  kicker: "接待手册 · HOSTING MANUAL",
  title: "赴日篮球交流接待手册",
  lead: "从第一次咨询到平安返程，这本手册把「来日本打球」这件事的每一步都写清楚了：RBA一站式接待的范围、行程推进的顺序、费用与退款、签证文件与出行准备。先看手册，再发咨询——您的问题，大半可以在里面找到答案。",
  photoAlt: "赴日交流的球员与教练团队在体育馆合影",
  photoCaption: "赴日交流球队与RBA教练团队的现场合影。本页照片均来自RBA自身的项目。",
  points: [
    { label: "手册内容", title: "RBA为您一站式接待", body: "项目设计、教练执教、场馆安排、与日本球队的交流比赛、住宿与餐饮、当地交通、抵达接站、签证邀请文件、文化交流与应急支持——RBA负责的范围逐项写明，贵方需要自理的事项也同样写明。" },
    { label: "推进顺序", title: "咨询 → 报价 → 预付 → 准备 → 抵达", body: "咨询（免费、无约束力）→ 沟通确认 → RBA逐项书面报价 → 一次性全额预付后预订成立 → 签证文件与行前准备 → 抵达日本。任何口头沟通都不构成预订。" },
    { label: "两份资料", title: "训练内容看项目资料，来日流程看接待手册", body: "RBA的训练如何进行、课程如何设计，请看《RBA训练营项目资料》；怎么来日本、谁负责什么、费用与退款如何处理，请看这本接待手册。" },
  ],
  formCta: "咨询赴日行程",
  formHref: "https://form.typeform.com/to/upvFgxrc",
  pdfCta: "下载接待手册（PDF）",
  pdfHref: "/files/rba-hosting-manual-zh-cn.pdf",
  note: <>训练内容资料：<a href="/files/rba-clinic-programme-zh-cn.pdf" target="_blank" rel="noopener noreferrer">《RBA训练营项目资料》（PDF）</a>——课程设计、训练流程与营队安排。</>,
};

const enCopy: ManualCopy = {
  kicker: "HOSTING MANUAL",
  title: "Visiting Japan with RBA — the hosting manual",
  lead: "From your first enquiry to the trip home, the manual sets out how a visit to Japan with RBA works: what RBA attends to end to end, the order things happen in, fees and refunds, visa documents and what to prepare. Read it first — most questions are answered inside.",
  photoAlt: "Visiting players and coaches together on court",
  photoCaption: "A visiting group with RBA coaches on court. Photographs on this page are from RBA's own programmes.",
  points: [
    { label: "WHAT'S INSIDE", title: "One team attends to everything", body: "Programme design, RBA coaching, venues, friendly matches against Japanese teams, lodging and meals, local transport, arrival pickup, visa invitation documents, cultural exchange and emergency support — what RBA handles, and what your side arranges, are both written down item by item." },
    { label: "THE ORDER", title: "Enquiry → quotation → payment → preparation → arrival", body: "Enquiry (free, no obligation) → consultation → an itemised written quotation → a single advance payment confirms the booking → visa documents and preparation → arrival in Japan. No verbal exchange ever forms a booking." },
    { label: "TWO DOCUMENTS", title: "Training content in the clinic programme; the visit itself in this manual", body: "For how RBA coaches and designs its sessions, see the RBA clinic programme documents. For how the trip works — who handles what, what it costs and how refunds work — this manual is the document." },
  ],
  formCta: "Enquire about a visit to Japan",
  formHref: "https://form.typeform.com/to/n2R1ELcV",
  pdfCta: "Hosting manual — how a visit to Japan works (PDF)",
  pdfHref: "/files/rba-hosting-manual-en.pdf",
};

function HostingManualSection({ c }: { c: ManualCopy }) {
  return (
    <div className={styles.wrap}>
      <section className={styles.band} aria-label={c.kicker}>
        <div className={styles.inner}>
          <p className={styles.kicker}>{c.kicker}</p>
          <h2>{c.title}</h2>
          <p className={styles.lead}>{c.lead}</p>
          <div className={styles.layout}>
            <figure className={styles.photo}>
              <Image src="/media/support/players-and-coaches.jpg" alt={c.photoAlt} width={1536} height={1152} sizes="(max-width: 820px) 100vw, 50vw" />
              <figcaption>{c.photoCaption}</figcaption>
            </figure>
            <div className={styles.points}>
              {c.points.map((p) => (
                <article key={p.title}>
                  <p className={styles.label}>{p.label}</p>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
          <div className={styles.ctaRow}>
            <a className={styles.ctaPrimary} href={c.formHref} target="_blank" rel="noopener noreferrer">{c.formCta}<ArrowRight size={17} /></a>
            <a className={styles.ctaGhost} href={c.pdfHref} target="_blank" rel="noopener noreferrer">{c.pdfCta}<ArrowRight size={17} /></a>
          </div>
          {c.note && <p className={styles.note}>{c.note}</p>}
        </div>
      </section>
    </div>
  );
}

export function HostingManualCn() {
  return <HostingManualSection c={zhCopy} />;
}

export function HostingManualEn() {
  return <HostingManualSection c={enCopy} />;
}
