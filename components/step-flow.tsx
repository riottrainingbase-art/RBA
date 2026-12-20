import type { CSSProperties } from "react";
import styles from "./step-flow.module.css";

/**
 * Step flow figure — a horizontal gold hairline with numbered nodes.
 * The diagram form of a text flow: line and numbers do the explaining,
 * titles and one-line bodies sit under each node. On narrow screens the
 * line turns vertical. Brand grammar only: gold hairline, serif numbers,
 * no icons, no colour fills. Orange is never used here (CTA only).
 */
export type FlowStep = { title: string; body?: string };

export function StepFlow({
  steps,
  tone = "light",
  ariaLabel,
}: {
  steps: FlowStep[];
  tone?: "light" | "dark";
  ariaLabel: string;
}) {
  const countClass = styles[`n${Math.min(Math.max(steps.length, 2), 8)}` as keyof typeof styles];
  return (
    <ol
      className={`${styles.flow} ${countClass} ${tone === "dark" ? styles.dark : ""}`}
      style={{ "--n": steps.length } as CSSProperties}
      aria-label={ariaLabel}
    >
      {steps.map((step, i) => (
        <li key={step.title} className={styles.step}>
          <span className={styles.node} aria-hidden="true" />
          <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
          <span className={styles.title}>{step.title}</span>
          {step.body ? <span className={styles.body}>{step.body}</span> : null}
        </li>
      ))}
    </ol>
  );
}
