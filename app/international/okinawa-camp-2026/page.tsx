import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { OkinawaCampArticle } from "@/components/okinawa-camp-article";

export const metadata: Metadata = {
  title: "Okinawa International Youth Camp 2026 | Camp Report — RBA",
  description: "Three days in Itoman, Okinawa (22–24 Dec 2026): RBA and SPARTANS Taiwan co-hosted a residential camp for players from Japan, Taiwan and Korea. What the days looked like, what we coached, and what comes next.",
  alternates: {
    canonical: "https://riotbasketballacademy.com/international/okinawa-camp-2026",
    languages: {
      en: "https://riotbasketballacademy.com/international/okinawa-camp-2026",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international/okinawa-camp-2026",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international/okinawa-camp-2026",
      "x-default": "https://riotbasketballacademy.com/international/okinawa-camp-2026",
    },
  },
  openGraph: {
    title: "Okinawa International Youth Camp 2026 | Camp Report",
    description: "A three-day residential camp in Itoman, Okinawa, co-hosted by RBA and SPARTANS Taiwan — players from Japan, Taiwan and Korea, one court.",
    url: "https://riotbasketballacademy.com/international/okinawa-camp-2026",
    siteName: "Riot Basketball Academy",
    type: "article",
    images: [{ url: "https://riotbasketballacademy.com/media/okinawa-camp-2026/practice.jpg" }],
  },
};

export default function Page() {
  return (
    <SiteFrame locale="en">
      <OkinawaCampArticle variant="en" />
    </SiteFrame>
  );
}
