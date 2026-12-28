import type { Metadata } from "next";
import { SimplifiedChineseHub } from "@/components/simplified-chinese-hub";
import { AsiaHostingCn } from "@/components/asia-hosting-cn";
import { HostingManualCn } from "@/components/hosting-manual";
import { NewsletterLetterCn } from "@/components/newsletter-letter";
import { CnHubExtras } from "@/components/cn-hub-extras";

export const metadata: Metadata = {
  title: { absolute: "RBA 赴日篮球交流｜接待条件、费用与行情（简体中文） | Riot Basketball Academy" },
  description:
    "Riot Basketball Academy（RBA）国际接待中心简体中文版：2027年赴日接待时段、已公布费用（神崎训练营 USD 219／129）、市场行情参考，以及付款（一次性全额预付）、退款标准、保险与监督安排等详细条件。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/zh-cn/international",
    languages: {
      en: "https://riotbasketballacademy.com/international",
      ja: "https://riotbasketballacademy.com/ja/international",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international",
      ko: "https://riotbasketballacademy.com/ko/international",
      mn: "https://riotbasketballacademy.com/mn/international",
    },
  },
  openGraph: {
    title: "RBA 赴日篮球交流｜接待条件、费用与行情（简体中文）",
    description:
      "2027年赴日接待时段、已公布费用、市场行情与详细条件——付款、退款、保险与监督安排，都在承诺之前写清楚。",
    url: "https://riotbasketballacademy.com/zh-cn/international",
    siteName: "Riot Basketball Academy",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
};

export default function Page() {
  return (
    <SimplifiedChineseHub>
      <AsiaHostingCn />
      <HostingManualCn />
      <NewsletterLetterCn />
      <CnHubExtras />
    </SimplifiedChineseHub>
  );
}
