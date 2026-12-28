import type { Metadata } from "next";
import { ResultsPage } from "@/components/results-page";

export const metadata: Metadata = {
  title: "實績｜RBA的歷程與舉辦紀錄｜Riot Basketball Academy",
  description:
    "2020年在仙台誕生的RBA實績介紹。日本各地的訓練營與營隊、以沖繩國際青少年營隊為代表的國際交流、教練培育與合作夥伴的紀錄，皆依據舉辦紀錄與官方發表刊載。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/zh-tw/results",
    languages: {
      en: "https://riotbasketballacademy.com/results",
      ja: "https://riotbasketballacademy.com/ja/results",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/results",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/results",
      "x-default": "https://riotbasketballacademy.com/results",
    },
  },
  openGraph: {
    title: "實績｜累積至今的，現場紀錄。｜RBA",
    description:
      "日本國內訓練營與營隊、國際交流、教練培育、合作夥伴。只刊載能確認的紀錄的RBA實績頁面。",
    url: "https://riotbasketballacademy.com/zh-tw/results",
    siteName: "Riot Basketball Academy",
    type: "website",
    locale: "zh_TW",
    images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }],
  },
};

export default function Page() {
  return <ResultsPage locale="zh-tw" />;
}
