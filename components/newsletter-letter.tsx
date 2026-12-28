import { ArrowRight } from "lucide-react";
import styles from "./newsletter-letter.module.css";

/**
 * "Japan Youth Hoops Insider" — the RBA Substack letter, linked from the
 * international hubs directly after the HOSTING MANUAL section.
 * Copy is the approved release candidate of 2026-12-27
 * (bball-substack-launch pack, RELEASE_CANDIDATE.md §2–§4).
 * Both buttons point at the publication top; Substack runs the
 * subscribe flow from there. The Simplified Chinese version carries
 * the free-subscription appeal only (no paid pitch for the mainland).
 */
const SUBSTACK_URL = "https://japanyouthhoopsinsider.substack.com/";

type LetterCopy = {
  kicker: string;
  title: string;
  paragraphs: string[];
  readCta: string;
  subscribeCta: string;
  note?: string;
};

const enCopy: LetterCopy = {
  kicker: "THE LETTER",
  title: "Japan Youth Hoops Insider",
  paragraphs: [
    "A free weekly letter from the RBA coaching floor in Sendai: how Japan develops young players, and the practical side of bringing a youth team to Japan — gyms, opponents, budgets, safeguarding, and what actually happens on the trip.",
    "Written for coaches, academies and parents across Asia. Paid members receive the full Japan hosting handbook series, practice plans and a monthly Q&A. Club plans for academy staff are available by invoice.",
  ],
  readCta: "Read the latest issue",
  subscribeCta: "Subscribe free",
  note: "Published by Riot Basketball Academy. The letter is information, not a booking: enquiries, written quotations and advance payment for programmes work exactly as described on this page.",
};

const zhTwCopy: LetterCopy = {
  kicker: "電子報",
  title: "Japan Youth Hoops Insider",
  paragraphs: [
    "由仙台RBA教練團隊撰寫的免費週報：日本如何培養年輕球員，以及帶青少年球隊來日本交流的實務面——場館、對手、預算、安全守則與行程的真實樣貌。",
    "讀者是亞洲各地的教練、學院與家長。付費會員可閱讀完整的赴日接待手冊系列、訓練計畫與每月Q&A。學院團體方案可開立發票。",
  ],
  readCta: "閱讀最新一期",
  subscribeCta: "免費訂閱",
};

const cnCopy: LetterCopy = {
  kicker: "电子报",
  title: "Japan Youth Hoops Insider",
  paragraphs: [
    "由仙台RBA教练团队撰写的免费周报：日本如何培养年轻球员，以及带青少年球队来日本交流的实务面——场馆、对手、预算、安全守则与行程的真实样貌。",
  ],
  readCta: "阅读最新一期",
  subscribeCta: "免费订阅",
};

function NewsletterLetterSection({ c }: { c: LetterCopy }) {
  return (
    <div className={styles.wrap}>
      <section className={styles.band} aria-label={c.kicker}>
        <div className={styles.inner}>
          <p className={styles.kicker}>{c.kicker}</p>
          <h2>{c.title}</h2>
          {c.paragraphs.map((p) => (
            <p className={styles.body} key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className={styles.ctaRow}>
            <a className={styles.ctaGhost} href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">{c.readCta}<ArrowRight size={17} /></a>
            <a className={styles.ctaPrimary} href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">{c.subscribeCta}<ArrowRight size={17} /></a>
          </div>
          {c.note && <p className={styles.note}>{c.note}</p>}
        </div>
      </section>
    </div>
  );
}

export function NewsletterLetterEn() {
  return <NewsletterLetterSection c={enCopy} />;
}

export function NewsletterLetterZhTw() {
  return <NewsletterLetterSection c={zhTwCopy} />;
}

export function NewsletterLetterCn() {
  return <NewsletterLetterSection c={cnCopy} />;
}
