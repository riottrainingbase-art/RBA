import type { Metadata } from "next";
import { MongolianHub } from "@/components/mongolian-hub";
import { ChemnitzStory } from "@/components/chemnitz-story";

export const metadata: Metadata = {
  title: "Хемницээс Япон руу. Японоос Хемниц руу. | RBA Stories",
  description: "2026 оны 10-р сард ESV Lok Chemnitz-ийн өсвөрийн тамирчид дасгалжуулагч Torsten Loibl-ийн гүүрээр Японд ирлээ. 2027 оны 6-р сард RBA UNITED 5 дахь удаагийн Noah-Berge-Cup-д оролцохоор Хемниц рүү явна.",
  alternates: { canonical: "https://riotbasketballacademy.com/mn/stories/chemnitz", languages: { "en": "https://riotbasketballacademy.com/stories/chemnitz",
        "ja": "https://riotbasketballacademy.com/ja/stories/chemnitz",
        "zh-Hans": "https://riotbasketballacademy.com/zh-cn/stories/chemnitz",
        "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/stories/chemnitz",
        "ko": "https://riotbasketballacademy.com/ko/stories/chemnitz",
        "mn": "https://riotbasketballacademy.com/mn/stories/chemnitz",
        "x-default": "https://riotbasketballacademy.com/stories/chemnitz" } },
  openGraph: { title: "Хемницээс Япон руу. Японоос Хемниц руу. | RBA Stories", description: "2026 оны 10-р сард ESV Lok Chemnitz-ийн өсвөрийн тамирчид дасгалжуулагч Torsten Loibl-ийн гүүрээр Японд ирлээ. 2027 оны 6-р сард RBA UNITED 5 дахь удаагийн Noah-Berge-Cup-д оролцохоор Хемниц рүү явна.", url: "https://riotbasketballacademy.com/mn/stories/chemnitz", siteName: "Riot Basketball Academy", type: "article", locale: "mn_MN", images: [{ url: "https://riotbasketballacademy.com/rba-court-hero.png" }] },
};

export default function Page() {
  return (
    <MongolianHub bare>
      <ChemnitzStory locale="mn" />
    </MongolianHub>
  );
}
