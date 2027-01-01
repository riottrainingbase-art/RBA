import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldPositionCn } from "@/components/ikusei-media-cn-world";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Simplified Chinese edition — see components/ikusei-media-cn-world.tsx.
export const metadata: Metadata = {
  title: { absolute: `世界中的日本——青年世界排名与亚洲的成绩单｜${MEDIA_BRAND_CN}` },
  description:
    "青年女子第6位、男子第29位。U16、U18亚洲杯的名次与U19世界杯第8位。用FIBA官方的数字，标出日本在世界与亚洲的位置。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/world-position" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界中的日本——青年世界排名与亚洲的成绩单",
    description: "青年女子第6位，青年男子第29位。日本在世界与亚洲的位置。",
    url: "https://riotbasketballacademy.com/zh-cn/media/world-position",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaWorldPositionCn />
    </SiteFrame>
  );
}
