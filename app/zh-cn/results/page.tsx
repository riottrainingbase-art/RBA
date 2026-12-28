import type { Metadata } from "next";
import { ResultsPage } from "@/components/results-page";

export const metadata: Metadata = {
  title: "实绩｜RBA的历程与举办纪录｜Riot Basketball Academy",
  description:
    "2020年在仙台诞生的RBA实绩介绍。日本各地的训练营与营队、以冲绳国际青少年营队为代表的国际交流、教练培育与合作伙伴的纪录，皆依据举办纪录与官方发表刊载。",
  alternates: {
    canonical: "https://riotbasketballacademy.com/zh-cn/results",
    languages: {
      en: "https://riotbasketballacademy.com/results",
      ja: "https://riotbasketballacademy.com/ja/results",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/results",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/results",
      "x-default": "https://riotbasketballacademy.com/results",
    },
  },
  openGraph: {
    title: "实绩｜累积至今的，现场纪录。｜RBA",
    description:
      "日本国内训练营与营队、国际交流、教练培育、合作伙伴。只刊载能确认的纪录的RBA实绩页面。",
    url: "https://riotbasketballacademy.com/zh-cn/results",
    siteName: "Riot Basketball Academy",
    type: "website",
    locale: "zh_CN",
    images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }],
  },
};

export default function Page() {
  return <ResultsPage locale="zh-cn" />;
}
