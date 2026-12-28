import type { Metadata } from "next";
import { DefinitiveStaticPage } from "@/components/definitive-static-page";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: "RBA DEVELOPMENT PARTNERS｜企业与地方伙伴",
  description: "RBA Development Partner。不是购买广告版位，而是与企业一起创造孩子的参加机会、地方活动与国际交流。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/sponsor", languages: { "en": "https://riotbasketballacademy.com/sponsor", "ja": "https://riotbasketballacademy.com/ja/sponsor", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/sponsor", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/sponsor", "ko": "https://riotbasketballacademy.com/ko/sponsor", "x-default": "https://riotbasketballacademy.com/sponsor" } },
  openGraph: {
    title: "RBA DEVELOPMENT PARTNERS｜企业与地方伙伴",
    description: "RBA Development Partner。不是购买广告版位，而是与企业一起创造孩子的参加机会、地方活动与国际交流。",
    url: "https://riotbasketballacademy.com/zh-cn/sponsor",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: "RBA DEVELOPMENT PARTNERS｜企业与地方伙伴", description: "RBA Development Partner。不是购买广告版位，而是与企业一起创造孩子的参加机会、地方活动与国际交流。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <DefinitiveStaticPage page="sponsor" locale="zh-cn" />;
}
