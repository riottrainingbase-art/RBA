import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { LevelArticleCn, levelCnBySlug, LEVELS_CN } from "@/components/ikusei-levels-cn";
import { MEDIA_BRAND_CN } from "@/components/ikusei-media-cn";

// One page per level (u12 / u15 / u18 / university / exit), Simplified
// Chinese edition, rendered from components/ikusei-levels-cn.tsx.
// Full parity with the Japanese edition — same fixed template per
// LEVEL_MAP.md §4.
export function generateStaticParams() {
  return LEVELS_CN.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = levelCnBySlug(slug);
  if (!l) return {};
  return {
    title: { absolute: `${l.title}｜${MEDIA_BRAND_CN}` },
    description: `${l.oneLine}${l.positionLine}`,
    alternates: { canonical: `https://riotbasketballacademy.com/zh-cn/media/levels/${l.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title: l.title,
      description: l.positionLine,
      url: `https://riotbasketballacademy.com/zh-cn/media/levels/${l.slug}`,
      siteName: "Riot Basketball Academy",
      locale: "zh_CN",
      type: "article",
    },
  };
}

export default async function LevelPageCn({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = levelCnBySlug(slug);
  if (!l) notFound();
  return (
    <SiteFrame locale="zh-cn">
      <LevelArticleCn level={l} />
    </SiteFrame>
  );
}
