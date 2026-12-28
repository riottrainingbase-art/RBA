import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { ChemnitzStory } from "@/components/chemnitz-story";

export const metadata: Metadata = {
  title: "從開姆尼茨到日本，再從日本到開姆尼茨。｜RBA Stories",
  description: "2026年10月，ESV Lok Chemnitz青少年球員在教練Torsten Loibl的牽線下來到日本。2027年6月，RBA UNITED將前往開姆尼茨參加第五屆Noah-Berge-Cup。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-tw/stories/chemnitz", languages: { "en": "https://riotbasketballacademy.com/stories/chemnitz",
        "ja": "https://riotbasketballacademy.com/ja/stories/chemnitz",
        "zh-Hans": "https://riotbasketballacademy.com/zh-cn/stories/chemnitz",
        "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/stories/chemnitz",
        "ko": "https://riotbasketballacademy.com/ko/stories/chemnitz",
        "mn": "https://riotbasketballacademy.com/mn/stories/chemnitz",
        "x-default": "https://riotbasketballacademy.com/stories/chemnitz" } },
  openGraph: { title: "從開姆尼茨到日本，再從日本到開姆尼茨。｜RBA Stories", description: "2026年10月，ESV Lok Chemnitz青少年球員在教練Torsten Loibl的牽線下來到日本。2027年6月，RBA UNITED將前往開姆尼茨參加第五屆Noah-Berge-Cup。", url: "https://riotbasketballacademy.com/zh-tw/stories/chemnitz", siteName: "Riot Basketball Academy", type: "article", locale: "zh_TW", images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }] },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-tw">
      <ChemnitzStory locale="zh-tw" />
    </SiteFrame>
  );
}
