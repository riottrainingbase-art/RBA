import type { Metadata } from "next";
import { SimplifiedChineseHub } from "@/components/simplified-chinese-hub";
import { ChemnitzStory } from "@/components/chemnitz-story";

export const metadata: Metadata = {
  title: "从开姆尼茨到日本，再从日本到开姆尼茨。| RBA Stories",
  description: "2026年10月，ESV Lok Chemnitz青少年球员在教练Torsten Loibl的牵线下来到日本。2027年6月，RBA UNITED将前往开姆尼茨参加第五届Noah-Berge-Cup。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/stories/chemnitz", languages: { "en": "https://riotbasketballacademy.com/stories/chemnitz",
        "ja": "https://riotbasketballacademy.com/ja/stories/chemnitz",
        "zh-Hans": "https://riotbasketballacademy.com/zh-cn/stories/chemnitz",
        "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/stories/chemnitz",
        "ko": "https://riotbasketballacademy.com/ko/stories/chemnitz",
        "mn": "https://riotbasketballacademy.com/mn/stories/chemnitz",
        "x-default": "https://riotbasketballacademy.com/stories/chemnitz" } },
  openGraph: { title: "从开姆尼茨到日本，再从日本到开姆尼茨。| RBA Stories", description: "2026年10月，ESV Lok Chemnitz青少年球员在教练Torsten Loibl的牵线下来到日本。2027年6月，RBA UNITED将前往开姆尼茨参加第五届Noah-Berge-Cup。", url: "https://riotbasketballacademy.com/zh-cn/stories/chemnitz", siteName: "Riot Basketball Academy", type: "article", locale: "zh_CN", images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }] },
};

export default function Page() {
  return (
    <SimplifiedChineseHub bare>
      <ChemnitzStory locale="zh-cn" />
    </SimplifiedChineseHub>
  );
}
