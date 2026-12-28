import type { Metadata } from "next";
import { DefinitiveStaticPage } from "@/components/definitive-static-page";

export const metadata: Metadata = {
  manifest: "/rba-definitive/manifest.json",
  title: { absolute: 'D-HUB | 教练培育 | Riot Basketball Academy' },
  description: '每周二20:00–21:30（日本时间）为基本学习时段。结合在线教练课程、场上实践、观察与反思。',
  alternates: { canonical: 'https://riotbasketballacademy.com/zh-cn/d-hub', languages: { "en": "https://riotbasketballacademy.com/d-hub", "ja": "https://riotbasketballacademy.com/ja/d-hub", "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/d-hub", "zh-Hans": "https://riotbasketballacademy.com/zh-cn/d-hub", "ko": "https://riotbasketballacademy.com/ko/d-hub", "x-default": "https://riotbasketballacademy.com/d-hub" } },
  openGraph: { title: 'D-HUB | 教练培育 | Riot Basketball Academy', description: '每周二20:00–21:30（日本时间）为基本学习时段。结合在线教练课程、场上实践、观察与反思。', url: 'https://riotbasketballacademy.com/zh-cn/d-hub', siteName: "Riot Basketball Academy", type: "website", images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }] },
};

export default function Page() {
  return <DefinitiveStaticPage page="d-hub" locale="zh-cn" />;
}
