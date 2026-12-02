/**
 * Phase 3 / D5 — mobile fixed CTA bar for long programme pages.
 * Rendered only at mobile widths (see .mobile-cta-bar in app/globals.css).
 * One primary action per page: keep `label` a single verb-led action.
 */
export function MobileCtaBar({ label, href, note }: { label: string; href: string; note?: string }) {
  return (
    <>
      <div className="mobile-cta-spacer" aria-hidden="true" />
      <div className="mobile-cta-bar">
        {note ? <span className="mobile-cta-note">{note}</span> : null}
        <a className="mobile-cta-button" href={href}>{label}</a>
      </div>
    </>
  );
}
