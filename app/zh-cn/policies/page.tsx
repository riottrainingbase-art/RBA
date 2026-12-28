import type { Metadata } from "next";
import { DefinitiveStaticPage } from "@/components/definitive-static-page";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: "RBA POLICIES｜Safety, Trust & Transparency",
  description: "RBA 对外公开的营运原则，涵盖安全、价格透明、数据、旅行范围与实绩表达等。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/policies", languages: { "en": "https://riotbasketballacademy.com/policies", "ja": "https://riotbasketballacademy.com/ja/policies", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/policies", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/policies", "ko": "https://riotbasketballacademy.com/ko/policies", "x-default": "https://riotbasketballacademy.com/policies" } },
  openGraph: {
    title: "RBA POLICIES｜Safety, Trust & Transparency",
    description: "RBA 对外公开的营运原则，涵盖安全、价格透明、数据、旅行范围与实绩表达等。",
    url: "https://riotbasketballacademy.com/zh-cn/policies",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: "RBA POLICIES｜Safety, Trust & Transparency", description: "RBA 对外公开的营运原则，涵盖安全、价格透明、数据、旅行范围与实绩表达等。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <DefinitiveStaticPage page="policies" locale="zh-cn" />;
}
