import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { ChemnitzStory } from "@/components/chemnitz-story";

export const metadata: Metadata = {
  title: "ケムニッツから日本へ。そして日本から、ケムニッツへ。｜RBAストーリー",
  description: "2026年10月、ドイツ・ケムニッツのユース選手たちがTorsten Loibl氏の橋渡しで来日。2027年6月、RBA UNITEDが第5回Noah-Berge-Cupへ、ケムニッツへ向かう。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/stories/chemnitz", languages: { "en": "https://riotbasketballacademy.com/stories/chemnitz",
        "ja": "https://riotbasketballacademy.com/ja/stories/chemnitz",
        "zh-Hans": "https://riotbasketballacademy.com/zh-cn/stories/chemnitz",
        "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/stories/chemnitz",
        "ko": "https://riotbasketballacademy.com/ko/stories/chemnitz",
        "mn": "https://riotbasketballacademy.com/mn/stories/chemnitz",
        "x-default": "https://riotbasketballacademy.com/stories/chemnitz" } },
  openGraph: { title: "ケムニッツから日本へ。そして日本から、ケムニッツへ。｜RBAストーリー", description: "2026年10月、ドイツ・ケムニッツのユース選手たちがTorsten Loibl氏の橋渡しで来日。2027年6月、RBA UNITEDが第5回Noah-Berge-Cupへ、ケムニッツへ向かう。", url: "https://riotbasketballacademy.com/ja/stories/chemnitz", siteName: "Riot Basketball Academy", type: "article", locale: "ja_JP", images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }] },
};

export default function Page() {
  return (
    <SiteFrame locale="ja">
      <ChemnitzStory locale="ja" />
    </SiteFrame>
  );
}
