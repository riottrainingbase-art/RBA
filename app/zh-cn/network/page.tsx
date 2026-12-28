import type { Metadata } from "next";
import { DefinitiveStaticPage } from "@/components/definitive-static-page";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: "RBA NETWORK｜Local to Asia",
  description: "RBA 链接地方、日本国内与亚洲的 Network 构想，并清楚区分目前活动基础与未来规划。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/network", languages: { "en": "https://riotbasketballacademy.com/network", "ja": "https://riotbasketballacademy.com/ja/network", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/network", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/network", "ko": "https://riotbasketballacademy.com/ko/network", "x-default": "https://riotbasketballacademy.com/network" } },
  openGraph: {
    title: "RBA NETWORK｜Local to Asia",
    description: "RBA 链接地方、日本国内与亚洲的 Network 构想，并清楚区分目前活动基础与未来规划。",
    url: "https://riotbasketballacademy.com/zh-cn/network",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: "RBA NETWORK｜Local to Asia", description: "RBA 链接地方、日本国内与亚洲的 Network 构想，并清楚区分目前活动基础与未来规划。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <DefinitiveStaticPage page="network" locale="zh-cn" />;
}
