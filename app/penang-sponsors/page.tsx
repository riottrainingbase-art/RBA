import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Support the Future of Penang Basketball | RBA Penang Programme 2027",
  description: "Official sponsorship recruitment for the RBA Penang Programme 2027 — programme-level sponsorship from RM5,000 to RM50,000, with written impact reports. Never tied to an individual player.",
  alternates: { canonical: "/penang-sponsors" },
};

const ink = "#121110";
const dark = "#504f4c";
const frame = "#dddbd3";
const accent = "#E76D30";

const tiers = [
  ["SUPPORTER", "RM5,000", "Logo on programme materials and clinic venue backdrop*, logo and link on programme announcements, named in the annual impact report, 2 showcase invitations, sponsor certificate and photo set."],
  ["OFFICIAL PARTNER", "RM15,000", "Everything in Supporter, plus: logo on participant kit and principles materials*, a social content series*, on-site activation space*, logo association with the Japan pathway programme, mid-year and annual impact reports, 4 showcase invitations."],
  ["PRESENTING PARTNER", "RM30,000", "Everything in Official Partner, plus: “presented by” naming on one programme line*, lead logo position, a named annual award*, an employee/family clinic experience*, first refusal on 2028 renewal*."],
  ["TITLE PARTNER", "RM50,000", "Programme naming association for 2027*, lead presence across every programme line including the Japan pathway, a bespoke activation and content plan, category exclusivity*, founding title-partner recognition carried into 2028 materials."],
] as const;

const record = [
  ["October 2026", "Seven clinics delivered in Penang. October's participants are the base of the 2027 programme."],
  ["December 2026", "Joint training camp with the Penang state representative girls' team, in the week before the national tournament."],
  ["December 2026", "A 14-page field guide (Rev. 02), 3x3 principles materials and videos in Simplified Chinese, and game-day sheets for the 33rd MABA-MILO Lum Mun Chak Cup."],
  ["December 2026", "Film-based scouting support during the tournament: opponent analysis from official broadcast footage, one-page player sheets, pre-game meeting materials."],
  ["December 2026", "A documented Japan pathway — individual and group programmes and school-pathway guidance. No scholarship is secured, and none is promised."],
] as const;

export default function Page() {
  return <main style={{ background: "#F5F2EA", color: ink, padding: "clamp(26px,5vw,60px) max(20px,6vw) 80px", fontFamily: "Georgia, 'Times New Roman', serif" }}>
    <div style={{ maxWidth: 1000, margin: "auto" }}>
      <header style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Image src="/rba-logo-original.jpg" alt="Riot Basketball Academy" width={33} height={51} />
        <span style={{ fontWeight: 700, letterSpacing: 1.2, lineHeight: 1.35 }}>RIOT BASKETBALL<br />ACADEMY</span>
      </header>
      <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: 3, color: dark, marginTop: 44 }}>RBA GLOBAL PLAYER DEVELOPMENT — PENANG PROGRAMME 2027</p>
      <h1 style={{ fontSize: "clamp(32px,5.6vw,58px)", lineHeight: 1.2, margin: "16px 0 18px" }}>Support the Future of<br />Penang Basketball</h1>
      <p style={{ fontSize: 17, lineHeight: 1.85, color: dark, maxWidth: 820 }}>
        Riot Basketball Academy (RBA), a youth basketball academy based in Japan, has been working in Penang since October 2026 — coaching on court, preparing a state representative girls' team for its national tournament, and building a real pathway from Penang to Japan. We are now opening official sponsorship for the 2027 programme year.
      </p>
      <p style={{ fontSize: 16, lineHeight: 1.85, color: dark, maxWidth: 820 }}>
        Sponsorship underwrites the parts families cannot pay for on their own: written player evaluation, video-review capacity, coaching materials in English and Simplified Chinese, girls' development — a named flagship of this programme — and coach education for local coaches.
      </p>
      <div style={{ display: "flex", gap: 13, flexWrap: "wrap", margin: "26px 0 8px" }}>
        <a href="https://form.jotform.com/263089038431054" target="_blank" rel="noopener noreferrer" style={{ padding: "15px 23px", background: ink, color: "#fff", textDecoration: "none", fontWeight: 700 }}>Enquire about sponsorship ↗</a>
        <a href="mailto:riot.training.base@gmail.com?subject=Penang%20Programme%202027%20sponsorship" style={{ padding: "15px 23px", border: "1px solid " + ink, color: ink, textDecoration: "none", fontWeight: 700 }}>Email RBA →</a>
      </div>

      <section aria-labelledby="pg-record" style={{ borderTop: "1px solid " + frame, paddingTop: 34, marginTop: 36 }}>
        <h2 id="pg-record" style={{ fontSize: 26, margin: "0 0 18px" }}>What we have done in Penang</h2>
        <div style={{ display: "grid", gap: 12 }}>
          {record.map(([when, what]) => <article key={when + what.slice(0, 12)} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 16, borderTop: "1px solid " + frame, paddingTop: 12 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: dark, margin: 0 }}>{when}</p>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: dark, margin: 0 }}>{what}</p>
          </article>)}
        </div>
      </section>

      <section aria-labelledby="pg-tiers" style={{ paddingTop: 44 }}>
        <p style={{ fontSize: 12, color: dark, fontWeight: 700, letterSpacing: 2 }}>SPONSORSHIP PACKAGES — 2027 PROGRAMME YEAR</p>
        <h2 id="pg-tiers" style={{ fontSize: 26, margin: "12px 0 20px" }}>Packages</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 13 }}>
          {tiers.map(([name, price, body]) => <article key={name} style={{ background: "#fff", border: "1px solid " + frame, padding: 22 }}>
            <p style={{ fontSize: 12, color: dark, fontWeight: 700, margin: 0 }}>{name}</p>
            <h3 style={{ fontSize: 26, margin: "10px 0 12px" }}>{price}</h3>
            <p style={{ lineHeight: 1.8, color: dark, fontSize: 14, margin: 0 }}>{body}</p>
          </article>)}
        </div>
        <p style={{ fontSize: 13, color: dark, lineHeight: 1.85, marginTop: 14 }}>* Confirmed in the written agreement, together with the local partner and venue where relevant. Participant and reach figures are targets, not guarantees.</p>
        <p style={{ fontSize: 15, lineHeight: 1.85, marginTop: 10 }}><strong style={{ color: accent }}>Founding Partners:</strong> sponsors whose written agreement is completed by <strong>31 January 2027</strong> are recognised as Founding Partners of the 2027 programme year, in the annual impact report and programme materials.</p>
      </section>

      <section aria-labelledby="pg-funds" style={{ paddingTop: 40 }}>
        <h2 id="pg-funds" style={{ fontSize: 26, marginBottom: 14 }}>How sponsorship funds are used</h2>
        <p style={{ fontSize: 16, lineHeight: 1.9, color: dark }}>Written player evaluation and monthly video-review capacity · coaching materials in English and Simplified Chinese · girls' development · clinic edition delivery in Penang (venue, local delivery support, safeguarding arrangements) · coach education for local coaches · documentation of the Japan pathway. Every sponsor receives a written impact report (mid-year and annual, by tier).</p>
      </section>

      <section style={{ background: ink, color: "#fff", padding: "30px 28px", marginTop: 44 }}>
        <h2 style={{ fontSize: 26, margin: "0 0 12px" }}>Talk to us about 2027</h2>
        <p style={{ fontSize: 15, lineHeight: 1.85, color: "#e8e0d4" }}>Sponsorship contact: Masato Nishio, Founder / Representative, Riot Basketball Academy. We reply with the full sponsorship proposal (English, Rev. 2) and arrange a call or meeting. Agreements are made in writing.</p>
        <a href="https://form.jotform.com/263089038431054" target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#fff", color: ink, textDecoration: "none", padding: "14px 22px", fontWeight: 700 }}>Sponsorship enquiry form ↗</a>
      </section>
      <p style={{ fontSize: 12, color: dark, lineHeight: 1.8, marginTop: 22 }}>Sponsorship is programme-level. It is never tied to a named individual player, and no package includes any promise of scholarship, selection or playing outcome. Paid coaching in Malaysia proceeds only under a confirmed lawful work route. <Link href="/coaches/malaysia" style={{ color: ink }}>For coaches in Malaysia →</Link></p>
    </div>
  </main>;
}
