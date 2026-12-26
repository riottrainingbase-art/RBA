import type { Metadata } from "next";
import { IndiaHub } from "@/components/india-hub";
import { AsiaHostingIndia } from "@/components/asia-hosting-india";

export const metadata: Metadata = {
  title: { absolute: "RBA India | Japan Basketball Exchange for Indian Teams, Schools & Academies | Riot Basketball Academy" },
  description:
    "Riot Basketball Academy (RBA) hosts Indian school and academy teams in Japan: Sendai-based training with RBA coaches, joint practices and friendly games against Japanese teams, camps and cultural exchange. 2027 hosting windows, the published fee (Kanzaki camp USD 219 / 129), market references, and the full conditions — one advance payment, refund bands, insurance and supervision — stated up front.",
  alternates: {
    canonical: "https://riotbasketballacademy.com/international/india",
  },
  openGraph: {
    title: "RBA India | Japan Basketball Exchange for Indian Teams",
    description:
      "Japan hosting for Indian academies, schools and tour operators: 2027 windows, published fees, market references and full conditions — payment, refunds, insurance and supervision, stated before you commit.",
    url: "https://riotbasketballacademy.com/international/india",
    siteName: "Riot Basketball Academy",
    type: "website",
    locale: "en_IN",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
};

export default function Page() {
  return (
    <IndiaHub>
      <AsiaHostingIndia />
    </IndiaHub>
  );
}
