export const revalidate = 3600;
import type { Metadata } from "next";
import { LocalizedHome } from "@/components/localized-home";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: { absolute: "Riot Basketball Academy | 青少年篮球培育平台" },
  description: "Riot Basketball Academy以青少年篮球发展为内核，链接球员、家长、教练、球队、地方与国际伙伴，集成发展机会、安全保障、成长纪录与国际交流。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/", languages: { "en": "https://riotbasketballacademy.com/", "ja": "https://riotbasketballacademy.com/ja/", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/", "ko": "https://riotbasketballacademy.com/ko/", "ms": "https://riotbasketballacademy.com/ms", "x-default": "https://riotbasketballacademy.com/" } },
  openGraph: {
    title: "Riot Basketball Academy | 青少年篮球培育平台",
    description: "Riot Basketball Academy以青少年篮球发展为内核，链接球员、家长、教练、球队、地方与国际伙伴，集成发展机会、安全保障、成长纪录与国际交流。",
    url: "https://riotbasketballacademy.com/zh-cn/",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: "Riot Basketball Academy | 青少年篮球培育平台", description: "Riot Basketball Academy以青少年篮球发展为内核，链接球员、家长、教练、球队、地方与国际伙伴，集成发展机会、安全保障、成长纪录与国际交流。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <LocalizedHome locale="zh-cn" />;
}
