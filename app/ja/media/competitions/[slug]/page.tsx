import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { CompetitionArticle, competitionBySlug, TIER_LABEL_JA } from "@/components/ikusei-competitions";
import { COMPETITIONS } from "@/components/competitions-data";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// One page per competition, generated from tournaments.csv (source of truth)
// via components/competitions-data.ts. Fixed template per COVERAGE_DESIGN.md §2.2:
// 素性／進路のどこにあるか／（S区分は特集）／どう観るか／関連記事／出典表.
export function generateStaticParams() {
  return COMPETITIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = competitionBySlug(slug);
  if (!c) return {};
  return {
    title: { absolute: `${c.nameJa}——大会インデックス｜${MEDIA_BRAND}` },
    description: `${c.periodJa}。${c.positionJa}`,
    alternates: { canonical: `https://riotbasketballacademy.com/ja/media/competitions/${c.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${c.nameJa}（${TIER_LABEL_JA[c.tier]}）`,
      description: c.positionJa,
      url: `https://riotbasketballacademy.com/ja/media/competitions/${c.slug}`,
      siteName: "Riot Basketball Academy",
      locale: "ja_JP",
      type: "article",
    },
  };
}

export default async function CompetitionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = competitionBySlug(slug);
  if (!c) notFound();
  return (
    <SiteFrame locale="ja">
      <CompetitionArticle competition={c} />
    </SiteFrame>
  );
}
