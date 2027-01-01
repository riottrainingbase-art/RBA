import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { LevelArticle, levelBySlug, LEVELS } from "@/components/ikusei-levels";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// One page per level (u12 / u15 / u18 / university / exit), rendered from
// components/ikusei-levels.tsx. Fixed template per LEVEL_MAP.md §4:
// 一文要約／日本の構造／日本の数字／世界の物差し（相対位置）／大会／読む順番／出典.
export function generateStaticParams() {
  return LEVELS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = levelBySlug(slug);
  if (!l) return {};
  return {
    title: { absolute: `${l.title}｜${MEDIA_BRAND}` },
    description: `${l.oneLine}${l.positionLine}`,
    alternates: { canonical: `https://riotbasketballacademy.com/ja/media/levels/${l.slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      title: l.title,
      description: l.positionLine,
      url: `https://riotbasketballacademy.com/ja/media/levels/${l.slug}`,
      siteName: "Riot Basketball Academy",
      locale: "ja_JP",
      type: "article",
    },
  };
}

export default async function LevelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = levelBySlug(slug);
  if (!l) notFound();
  return (
    <SiteFrame locale="ja">
      <LevelArticle level={l} />
    </SiteFrame>
  );
}
