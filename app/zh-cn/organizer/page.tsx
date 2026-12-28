import type { Metadata } from "next";
import { DefinitiveStaticPage } from "@/components/definitive-static-page";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: "RBA ORGANIZER｜在地方创造育成机会",
  description: "RBA Organizer / Regional Host 在保留既有活动的同时，连接 RBA 的全国导线、报名、付款与营运标准。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/organizer", languages: { "en": "https://riotbasketballacademy.com/organizer", "ja": "https://riotbasketballacademy.com/ja/organizer", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/organizer", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/organizer", "ko": "https://riotbasketballacademy.com/ko/organizer", "x-default": "https://riotbasketballacademy.com/organizer" } },
  openGraph: {
    title: "RBA ORGANIZER｜在地方创造育成机会",
    description: "RBA Organizer / Regional Host 在保留既有活动的同时，连接 RBA 的全国导线、报名、付款与营运标准。",
    url: "https://riotbasketballacademy.com/zh-cn/organizer",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: "RBA ORGANIZER｜在地方创造育成机会", description: "RBA Organizer / Regional Host 在保留既有活动的同时，连接 RBA 的全国导线、报名、付款与营运标准。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <DefinitiveStaticPage page="organizer" locale="zh-cn" />;
}
