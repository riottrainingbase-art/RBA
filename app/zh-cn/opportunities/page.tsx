import type { Metadata } from "next";
import { OpportunityExplorer } from "@/components/opportunity-explorer";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: "RBA OPPORTUNITIES｜寻找下一个育成机会",
  description: "依目的寻找 RBA 的下一个育成机会，包括 Clinic、Camp、Cup、Team Training、地方与海外交流。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/opportunities", languages: { "en": "https://riotbasketballacademy.com/opportunities", "ja": "https://riotbasketballacademy.com/ja/opportunities", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/opportunities", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/opportunities", "ko": "https://riotbasketballacademy.com/ko/opportunities", "x-default": "https://riotbasketballacademy.com/opportunities" } },
  openGraph: {
    title: "RBA OPPORTUNITIES｜寻找下一个育成机会",
    description: "依目的寻找 RBA 的下一个育成机会，包括 Clinic、Camp、Cup、Team Training、地方与海外交流。",
    url: "https://riotbasketballacademy.com/zh-cn/opportunities",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: "RBA OPPORTUNITIES｜寻找下一个育成机会", description: "依目的寻找 RBA 的下一个育成机会，包括 Clinic、Camp、Cup、Team Training、地方与海外交流。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <OpportunityExplorer locale="zh-cn" />;
}
