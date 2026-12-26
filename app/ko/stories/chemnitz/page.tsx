import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { ChemnitzStory } from "@/components/chemnitz-story";

export const metadata: Metadata = {
  title: "켐니츠에서 일본으로. 그리고 일본에서 켐니츠로. | RBA Stories",
  description: "2026년 10월, ESV Lok Chemnitz 유소년 선수들이 코치 Torsten Loibl의 다리로 일본에 왔습니다. 2027년 6월, RBA UNITED가 제5회 Noah-Berge-Cup을 위해 켐니츠로 향합니다.",
  alternates: { canonical: "https://riotbasketballacademy.com/ko/stories/chemnitz", languages: { "en": "https://riotbasketballacademy.com/stories/chemnitz",
        "ja": "https://riotbasketballacademy.com/ja/stories/chemnitz",
        "zh-Hans": "https://riotbasketballacademy.com/zh-cn/stories/chemnitz",
        "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/stories/chemnitz",
        "ko": "https://riotbasketballacademy.com/ko/stories/chemnitz",
        "mn": "https://riotbasketballacademy.com/mn/stories/chemnitz",
        "x-default": "https://riotbasketballacademy.com/stories/chemnitz" } },
  openGraph: { title: "켐니츠에서 일본으로. 그리고 일본에서 켐니츠로. | RBA Stories", description: "2026년 10월, ESV Lok Chemnitz 유소년 선수들이 코치 Torsten Loibl의 다리로 일본에 왔습니다. 2027년 6월, RBA UNITED가 제5회 Noah-Berge-Cup을 위해 켐니츠로 향합니다.", url: "https://riotbasketballacademy.com/ko/stories/chemnitz", siteName: "Riot Basketball Academy", type: "article", locale: "ko_KR", images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }] },
};

export default function Page() {
  return (
    <SiteFrame locale="ko">
      <ChemnitzStory locale="ko" />
    </SiteFrame>
  );
}
