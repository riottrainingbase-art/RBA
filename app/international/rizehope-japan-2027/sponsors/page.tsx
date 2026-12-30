import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { RizehopeSponsors, rizehopeRegistrationOpen } from "@/components/rizehope-sponsors";

export const metadata: Metadata = {
  title: "Sponsorship | RIZEHOPE JAPAN 2027 | RBA",
  description: "Sponsor the U12 international exchange tournament RIZEHOPE JAPAN 2027 (27–28 February 2027, Shibata, Miyagi). Full use-of-funds breakdown (operating budget JPY 466,200), Title Partner JPY 500,000 (proposal), Main Partner JPY 300,000, Official Partner JPY 150,000, Community Partner JPY 100,000, and benefits: homepage banners, venue nobori flags, event T-shirt, programme, social media, MC introductions and a photo report. Enquiries close 12 January 2027.",
  alternates: { canonical: "https://riotbasketballacademy.com/international/rizehope-japan-2027/sponsors" },
  openGraph: {
    title: "Sponsorship | RIZEHOPE JAPAN 2027",
    description: "Support a two-day festival where the world's children gather in Shibata, Miyagi. Use of funds, plans and benefits in full.",
    type: "website",
    url: "https://riotbasketballacademy.com/international/rizehope-japan-2027/sponsors",
    images: ["/rba-logo-original.jpg"],
  },
};
export const dynamic = "force-dynamic";

export default function RizehopeSponsorsEn() {
  const open = rizehopeRegistrationOpen();
  return (
    <SiteFrame locale="en">
      <RizehopeSponsors locale="en" open={open} />
    </SiteFrame>
  );
}
