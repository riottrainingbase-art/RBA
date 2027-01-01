import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { CompetitionsHomeCn } from "@/components/ikusei-competitions-cn";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// Competitions desk index — 成长现场「赛事索引」(Simplified Chinese edition).
// Full parity with /ja/media/competitions: same data, same template, same
// source lists. Data source of truth: tournaments.csv (via competitions-data.ts).
export const metadata: Metadata = {
  title: { absolute: `赛事索引——日本青训的官方路径地图｜${MEDIA_BRAND_CN}` },
  description:
    "以Basketball LIVE转播的赛事为骨架，把U12→U15→U18→职业与国家队这条日本青训的官方路径画成一张地图。不做速报，做地图与连接的记录。转播范围基于2027年1月1日时点的官方公开信息，未确认事项明示为未确认。",
  alternates: { canonical: "https://riotbasketballacademy.com/zh-cn/media/competitions" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "赛事索引——日本青训的官方路径地图",
    description: "U12→U15→U18→职业与国家队。描写赛事与赛事之间“连接”的索引。",
    url: "https://riotbasketballacademy.com/zh-cn/media/competitions",
    siteName: "Riot Basketball Academy",
    locale: "zh_CN",
    type: "website",
  },
};

export default function CompetitionsHomeCnPage() {
  return (
    <SiteFrame locale="zh-cn">
      <CompetitionsHomeCn />
    </SiteFrame>
  );
}
