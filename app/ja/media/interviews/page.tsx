import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaInterviews } from "@/components/ikusei-media";
import { MEDIA_BRAND } from "@/components/ikusei-media";

// Coach interview series page. The 4 instalments are pre-interview:
// each episode links to its article template (question set published in
// advance). Selection criteria are published on this page first
// (GOVERNANCE rule 5).
export const metadata: Metadata = {
  title: { absolute: `指導者インタビュー｜${MEDIA_BRAND}` },
  description:
    "立場の違う指導者に、「正解」ではなく「判断と制約」を聞く連載。第1弾は公立中学校の部活動顧問、Bユース ヘッドコーチ、地域クラブ代表、高校の指導者の4回。締めの質問は全員共通——「育成で、いちばん変えたい大人の習慣は何ですか」。選定基準を先に公開しています。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/interviews" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "指導者インタビュー",
    description: "立場の違う4人に、判断と制約を聞く。選ぶ基準を先に公開する連載です。",
    url: "https://riotbasketballacademy.com/ja/media/interviews",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "website",
  },
};

export default function InterviewsPage() {
  return (
    <SiteFrame locale="ja">
      <MediaInterviews />
    </SiteFrame>
  );
}
