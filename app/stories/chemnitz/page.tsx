import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { ChemnitzStory } from "@/components/chemnitz-story";

export const metadata: Metadata = {
  title: "From Chemnitz to Japan — and back again | RBA Stories",
  description: "In October 2026, youth players from ESV Lok Chemnitz came to Japan, bridged by coach Torsten Loibl. In June 2027, RBA UNITED goes to Chemnitz for the 5th Noah-Berge-Cup.",
  alternates: { canonical: "https://riotbasketballacademy.com/stories/chemnitz", languages: { "en": "https://riotbasketballacademy.com/stories/chemnitz",
        "ja": "https://riotbasketballacademy.com/ja/stories/chemnitz",
        "zh-Hans": "https://riotbasketballacademy.com/zh-cn/stories/chemnitz",
        "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/stories/chemnitz",
        "ko": "https://riotbasketballacademy.com/ko/stories/chemnitz",
        "mn": "https://riotbasketballacademy.com/mn/stories/chemnitz",
        "x-default": "https://riotbasketballacademy.com/stories/chemnitz" } },
  openGraph: { title: "From Chemnitz to Japan — and back again | RBA Stories", description: "In October 2026, youth players from ESV Lok Chemnitz came to Japan, bridged by coach Torsten Loibl. In June 2027, RBA UNITED goes to Chemnitz for the 5th Noah-Berge-Cup.", url: "https://riotbasketballacademy.com/stories/chemnitz", siteName: "Riot Basketball Academy", type: "article", locale: "en_US", images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }] },
};

export default function Page() {
  return (
    <SiteFrame locale="en">
      <ChemnitzStory locale="en" />
    </SiteFrame>
  );
}
