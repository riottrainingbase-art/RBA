import type { Metadata } from "next";
import { SiteFrame } from "@/components/site-frame";
import { MEDIA_BRAND } from "@/components/ikusei-media";
import { MediaWorldKorea } from "@/components/ikusei-media-world";

// World desk profile #3 — Korea, Japanese edition.
// Verified facts: Asia Cup record (FIBA) and RBA's decided 2027
// Seoul/Gyeonggi clinic. Structural reading is labelled as framing.
export const metadata: Metadata = {
  title: { absolute: `世界の育成事情③ 韓国——学校型のまま、地域移行を先に経験した隣国｜${MEDIA_BRAND}` },
  description:
    "学校スポーツの構造は日本に似て、学校クラブから地域クラブへの移行は先に進んだ国。2022年U18決勝でぶつかった隣国を、日本の部活動地域移行の先行事例として読む。",
  alternates: { canonical: "https://riotbasketballacademy.com/ja/media/world-korea" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "世界の育成事情③ 韓国——学校型のまま、地域移行を先に経験した隣国",
    description: "順位表ではほぼ互角。違うのは改革の時計の進み方。日本の地域移行の判断材料として読む。",
    url: "https://riotbasketballacademy.com/ja/media/world-korea",
    siteName: "Riot Basketball Academy",
    locale: "ja_JP",
    type: "article",
  },
};

export default function MediaWorldKoreaPage() {
  return (
    <SiteFrame locale="ja">
      <MediaWorldKorea />
    </SiteFrame>
  );
}
