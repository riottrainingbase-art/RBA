export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { ChinaHome } from "@/components/china-home";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: { absolute: "日本青少年篮球训练、教练教育与赴日交流｜RBA" },
  description: "RBA扎根日本仙台，为U12、U15球员、家长、教练及海外球队提供篮球训练、教练教育与赴日交流。查看2027日程、费用、报名与微信中文咨询。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/", languages: { "en": "https://riotbasketballacademy.com/", "ja": "https://riotbasketballacademy.com/ja/", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/", "ko": "https://riotbasketballacademy.com/ko/", "ms": "https://riotbasketballacademy.com/ms", "x-default": "https://riotbasketballacademy.com/" } },
  openGraph: {
    title: "日本青少年篮球训练、教练教育与赴日交流｜RBA",
    description: "RBA扎根日本仙台，为U12、U15球员、家长、教练及海外球队提供篮球训练、教练教育与赴日交流。查看2027日程、费用、报名与微信中文咨询。",
    url: "https://riotbasketballacademy.com/zh-cn/",
    siteName: "Riot Basketball Academy",
    type: "website",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
  twitter: { card: "summary_large_image", title: "日本青少年篮球训练、教练教育与赴日交流｜RBA", description: "RBA扎根日本仙台，为U12、U15球员、家长、教练及海外球队提供篮球训练、教练教育与赴日交流。查看2027日程、费用、报名与微信中文咨询。", images: ["https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png"] },
};

export default function Page() {
  return <ChinaHome/>;
}
