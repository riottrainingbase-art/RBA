import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaWorldMalaysiaCn } from "@/components/ikusei-media-cn-world";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Simplified Chinese edition — see components/ikusei-media-cn-world.tsx.
export const metadata: Metadata = {
  title: { absolute: `现场篇 马来西亚——在槟城的体育馆里持续的教学往返｜${MEDIA_BRAND_CN}` },
  description:
    "槟城与吉隆坡的多次临床教学，2026年12月与槟城州女子队的联合集训，对U15女子的持续支援。RBA在马来西亚的一线记录。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/world-malaysia" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "现场篇 马来西亚——在槟城的体育馆里持续的教学往返",
    description: "在槟城的体育馆里持续的教学往返。",
    url: "https://riotbasketballacademy.com/zh-cn/media/world-malaysia",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "article",
  },
};

export default function Page() {
  return (
    <SiteFrame locale="zh-cn">
      <MediaWorldMalaysiaCn />
    </SiteFrame>
  );
}
