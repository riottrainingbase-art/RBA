import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MediaAbout, MEDIA_BRAND } from "@/components/ikusei-media";

// PROVISIONAL: brand name 「育成の現場」 is a candidate; final name is the user's decision.
export const metadata: Metadata = {
  title: { absolute: `このメディアについて・編集方針｜${MEDIA_BRAND}` },
  description:
    "運営者の開示、主催事業の扱い、広告と記事の区別、訂正の方法、未成年者の写真・映像のルール。育成専門メディア「育成の現場」の編集方針を全文公開する。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/about" },
  robots: { index: true, follow: true },
};

export default function MediaAboutPage() {
  return (
    <SiteFrame locale="ja">
      <MediaAbout />
    </SiteFrame>
  );
}
