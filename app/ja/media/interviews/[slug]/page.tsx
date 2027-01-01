import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import {
  InterviewTemplateArticle,
  interviewTemplateBySlug,
  INTERVIEW_TEMPLATES,
} from "@/components/ikusei-interviews";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// Coach interview series — per-instalment article TEMPLATES.
// These are pre-interview skeletons (question sets fixed, answer slots
// empty and marked 取材後に掲載). No interviewee is named; candidates are
// undecided (pack DECISIONS.md #3). noindex until a real, interviewee-
// checked article replaces the template.
export function generateStaticParams() {
  return INTERVIEW_TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = interviewTemplateBySlug(slug);
  if (!t) return {};
  return {
    title: { absolute: `${t.no} ${t.who}（記事テンプレート）｜${MEDIA_BRAND}` },
    description: `指導者インタビュー${t.no}の記事テンプレート。質問セット（12問）と記事の骨格を先に公開しています。取材はこれから実施します。`,
    alternates: { canonical: `https://riotbasketballacademy.com/ja/media/interviews/${t.slug}` },
    robots: { index: false, follow: false },
  };
}

export default async function InterviewTemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = interviewTemplateBySlug(slug);
  if (!t) notFound();
  return (
    <SiteFrame locale="ja">
      <InterviewTemplateArticle template={t} />
    </SiteFrame>
  );
}
