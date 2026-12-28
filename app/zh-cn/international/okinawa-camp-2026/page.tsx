import type { Metadata } from "next";
import { SimplifiedChineseHub } from "@/components/simplified-chinese-hub";
import { OkinawaCampArticle } from "@/components/okinawa-camp-article";

export const metadata: Metadata = {
  title: { absolute: "冲绳国际青少年训练营 2026 | 训练营纪实 — RBA | Riot Basketball Academy" },
  description: "2026年12月22–24日，冲绳县糸满市：RBA与台湾SPARTANS共同主办的住宿型训练营，来自日本、台湾与韩国的球员共同参与。三天的安排、指导内容，以及下一步的去向。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/zh-cn/international/okinawa-camp-2026",
    languages: {
      en: "https://riotbasketballacademy.com/international/okinawa-camp-2026",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international/okinawa-camp-2026",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international/okinawa-camp-2026",
      "x-default": "https://riotbasketballacademy.com/international/okinawa-camp-2026",
    },
  },
  openGraph: {
    title: "冲绳国际青少年训练营 2026 | 训练营纪实",
    description: "由RBA与台湾SPARTANS共同主办、在冲绳县糸满市举行的三天住宿型训练营——来自日本、台湾与韩国的球员，一块球场。",
    url: "https://riotbasketballacademy.com/zh-cn/international/okinawa-camp-2026",
    siteName: "Riot Basketball Academy",
    type: "article",
    locale: "zh_CN",
    images: [{ url: "https://riotbasketballacademy.com/media/okinawa-camp-2026/practice.jpg" }],
  },
};

export default function Page() {
  return (
    <SimplifiedChineseHub>
      <OkinawaCampArticle variant="hans" />
    </SimplifiedChineseHub>
  );
}
