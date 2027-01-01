import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { CompetitionArticleCn, TIER_LABEL_ZH } from "@/components/ikusei-competitions-cn";
import { COMPETITIONS } from "@/components/competitions-data";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// One page per competition (Simplified Chinese edition), generated from
// tournaments.csv via components/competitions-data.ts. Competition names
// follow the CSV's name_zh_cn. Full parity with the Japanese edition.
export function generateStaticParams() {
  return COMPETITIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = COMPETITIONS.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: { absolute: `${c.nameZh}——赛事索引｜${MEDIA_BRAND_CN}` },
    description: `${c.periodZh}。${c.positionZh}`,
    alternates: { canonical: `https://riotbasketballacademy.com/zh-cn/media/competitions/${c.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${c.nameZh}（${TIER_LABEL_ZH[c.tier]}）`,
      description: c.positionZh,
      url: `https://riotbasketballacademy.com/zh-cn/media/competitions/${c.slug}`,
      siteName: "Riot Basketball Academy",
      locale: "zh_CN",
      type: "article",
    },
  };
}

export default async function CompetitionCnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = COMPETITIONS.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <SiteFrame locale="zh-cn">
      <CompetitionArticleCn competition={c} />
    </SiteFrame>
  );
}
