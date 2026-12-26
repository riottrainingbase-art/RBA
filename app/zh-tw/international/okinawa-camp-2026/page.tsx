import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { OkinawaCampArticle } from "@/components/okinawa-camp-article";

export const metadata: Metadata = {
  title: "沖繩國際青少年訓練營 2026 | 訓練營紀實 — RBA",
  description: "2026年12月22–24日，沖繩縣糸滿市：RBA與台灣SPARTANS共同主辦的住宿型訓練營，來自日本、台灣與韓國的球員共同參與。三天的安排、指導內容，以及下一步的去向。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/zh-tw/international/okinawa-camp-2026",
    languages: {
      en: "https://riotbasketballacademy.com/international/okinawa-camp-2026",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international/okinawa-camp-2026",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international/okinawa-camp-2026",
      "x-default": "https://riotbasketballacademy.com/international/okinawa-camp-2026",
    },
  },
  openGraph: {
    title: "沖繩國際青少年訓練營 2026 | 訓練營紀實",
    description: "由RBA與台灣SPARTANS共同主辦、在沖繩縣糸滿市舉行的三天住宿型訓練營——來自日本、台灣與韓國的球員，一塊球場。",
    url: "https://riotbasketballacademy.com/zh-tw/international/okinawa-camp-2026",
    siteName: "Riot Basketball Academy",
    type: "article",
    locale: "zh_TW",
    images: [{ url: "https://riotbasketballacademy.com/media/okinawa-camp-2026/practice.jpg" }],
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-tw">
      <OkinawaCampArticle variant="hant" />
    </SiteFrame>
  );
}
