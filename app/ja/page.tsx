import { rbaBrand } from "@/lib/rba-brand-copy";
import type { Metadata } from "next";
import { SimpleJapaneseHome } from "@/components/simple-japanese-home";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: { absolute: "RBA｜仙台・太白区から全国・アジアへ｜バスケットボール育成" },
  description: "仙台市太白区から全国・アジアへ。選手・保護者、指導者、地域や企業の皆さまに、スクール、クリニック、育成記事、協賛をご案内します。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/", languages: { "en": "https://riotbasketballacademy.com/", "ja": "https://riotbasketballacademy.com/ja/", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/", "ko": "https://riotbasketballacademy.com/ko/", "ms": "https://riotbasketballacademy.com/ms", "x-default": "https://riotbasketballacademy.com/" } },
  openGraph: {
    title: rbaBrand.socialTitle,
    description: "保護者・指導者・地域の皆さまへ。育成記事、スクール、クリニック、地域での活動についてご案内します。",
    url: "https://riotbasketballacademy.com/ja/",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: rbaBrand.socialTitle, description: "保護者・指導者・地域へ。必要な学びと活動へつながる公式案内。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <SimpleJapaneseHome />;
}
