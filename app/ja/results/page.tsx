import type { Metadata } from "next";
import { ResultsPage } from "@/components/results-page";

export const metadata: Metadata = {
  title: "実績｜RBAの歩みと開催記録｜Riot Basketball Academy",
  description:
    "2020年に仙台で生まれたRBAの実績紹介。国内各地のクリニック・キャンプ、沖縄国際ユースキャンプをはじめとする国際交流、指導者育成、パートナーの記録を、開催記録と公式発表に基づいて掲載します。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/ja/results",
    languages: {
      en: "https://riotbasketballacademy.com/results",
      ja: "https://riotbasketballacademy.com/ja/results",
      "x-default": "https://riotbasketballacademy.com/results",
    },
  },
  openGraph: {
    title: "実績｜積み重ねてきた、現場の記録。｜RBA",
    description:
      "国内クリニック・キャンプ、国際交流、指導者育成、パートナー。確認できる記録だけを掲載するRBAの実績ページ。",
    url: "https://riotbasketballacademy.com/ja/results",
    siteName: "Riot Basketball Academy",
    type: "website",
    locale: "ja_JP",
    images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }],
  },
};

export default function Page() {
  return <ResultsPage locale="ja" />;
}
