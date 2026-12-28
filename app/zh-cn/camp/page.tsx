import type { Metadata } from "next";
import { DevelopmentCampPage } from "@/components/development-camp-page";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: "RBA Development Camp | 篮球培育营",
  description: "RBA Development Camp以训练、比赛、身体准备与反思深化球员成长，与RBA UNITED为不同方案。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/camp", languages: { "en": "https://riotbasketballacademy.com/camp", "ja": "https://riotbasketballacademy.com/ja/camp", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/camp", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/camp", "ko": "https://riotbasketballacademy.com/ko/camp", "x-default": "https://riotbasketballacademy.com/camp" } },
  openGraph: {
    title: "RBA Development Camp | 篮球培育营",
    description: "RBA Development Camp以训练、比赛、身体准备与反思深化球员成长，与RBA UNITED为不同方案。",
    url: "https://riotbasketballacademy.com/zh-cn/camp",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: "RBA Development Camp | 篮球培育营", description: "RBA Development Camp以训练、比赛、身体准备与反思深化球员成长，与RBA UNITED为不同方案。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <DevelopmentCampPage locale="zh-cn" />;
}
