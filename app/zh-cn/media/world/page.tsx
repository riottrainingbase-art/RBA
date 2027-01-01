import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldHubCn } from "@/components/ikusei-media-cn-world";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Simplified Chinese edition — see components/ikusei-media-cn-world.tsx.
export const metadata: Metadata = {
  title: { absolute: `世界·亚洲 桌面｜成长现场` },
  description:
    "青年女子世界第6位、男子第29位。FIBA的排名与亚洲杯成绩单，加上台湾、马来西亚、韩国、中国的一线记录。成长现场的世界·亚洲桌面。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/world" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界·亚洲——青年世界排名、亚洲的成绩单与RBA的亚洲一线",
    description: "青年世界排名、亚洲的成绩单，以及RBA在亚洲的一线。",
    url: "https://riotbasketballacademy.com/zh-cn/media/world",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "website",
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaWorldHubCn />
    </SiteFrame>
  );
}
