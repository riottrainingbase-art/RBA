import type { Metadata } from "next";
import { ResultsPage } from "@/components/results-page";

export const metadata: Metadata = {
  title: "Track Record | Riot Basketball Academy",
  description:
    "RBA's record since 2020: clinics and camps across Japan, international exchange including the Okinawa International Youth Camp, coach education and partners — based on delivery records and public announcements only.",
  alternates: {
    canonical: "https://riotbasketballacademy.com/results",
    languages: {
      en: "https://riotbasketballacademy.com/results",
      ja: "https://riotbasketballacademy.com/ja/results",
      "x-default": "https://riotbasketballacademy.com/results",
    },
  },
  openGraph: {
    title: "Track Record | A record built on the court. | RBA",
    description:
      "Clinics and camps across Japan, international exchange, coach education and partners — only what RBA's records and announcements can stand behind.",
    url: "https://riotbasketballacademy.com/results",
    siteName: "Riot Basketball Academy",
    type: "website",
    locale: "en_US",
    images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }],
  },
};

export default function Page() {
  return <ResultsPage locale="en" />;
}
