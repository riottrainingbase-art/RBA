import type { Metadata } from "next";
import { DefinitiveStaticPage } from "@/components/definitive-static-page";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: "RBA FOR TEAMS｜为球队增加更多选择",
  description: "RBA for Teams。球队可使用 Team Training、Camp、Cup 与日本国内外 Exchange。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/team", languages: { "en": "https://riotbasketballacademy.com/team", "ja": "https://riotbasketballacademy.com/ja/team", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/team", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/team", "ko": "https://riotbasketballacademy.com/ko/team", "x-default": "https://riotbasketballacademy.com/team" } },
  openGraph: {
    title: "RBA FOR TEAMS｜为球队增加更多选择",
    description: "RBA for Teams。球队可使用 Team Training、Camp、Cup 与日本国内外 Exchange。",
    url: "https://riotbasketballacademy.com/zh-cn/team",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: "RBA FOR TEAMS｜为球队增加更多选择", description: "RBA for Teams。球队可使用 Team Training、Camp、Cup 与日本国内外 Exchange。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <DefinitiveStaticPage page="team" locale="zh-cn" />;
}
