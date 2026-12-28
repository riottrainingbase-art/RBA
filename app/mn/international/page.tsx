import type { Metadata } from "next";
import { MongolianHub } from "@/components/mongolian-hub";
import { AsiaHostingMn } from "@/components/asia-hosting-mn";
import { MnHubExtras } from "@/components/mn-hub-extras";
import { HostingManualMn } from "@/components/hosting-manual";

export const metadata: Metadata = {
  title: { absolute: "RBA Япон дахь сагсан бөмбөгийн солилцоо｜Нөхцөл, төлбөр ба зах зээлийн лавлагаа (Монгол) | Riot Basketball Academy" },
  description:
    "Riot Basketball Academy (RBA)-ийн олон улсын хүлээн авалтын төвийн монгол хувилбар: 2027 оны хүлээн авах хугацаа, нийтлэгдсэн төлбөр (Канзаки кэмп USD 219／129), зах зээлийн лавлагаа, мөн төлбөр (нэг удаа бүрэн урьдчилгаа), буцаан олголтын стандарт, даатгал, харгалзалтын зохицуулалт зэрэг дэлгэрэнгүй нөхцөл.",
  alternates: {
    canonical: "https://riotbasketballacademy.com/mn/international",
    languages: {
      en: "https://riotbasketballacademy.com/international",
      ja: "https://riotbasketballacademy.com/ja/international",
      "zh-Hant-TW": "https://riotbasketballacademy.com/zh-tw/international",
      "zh-Hans": "https://riotbasketballacademy.com/zh-cn/international",
      ko: "https://riotbasketballacademy.com/ko/international",
      mn: "https://riotbasketballacademy.com/mn/international",
    },
  },
  openGraph: {
    title: "RBA Япон дахь сагсан бөмбөгийн солилцоо｜Нөхцөл, төлбөр ба зах зээлийн лавлагаа",
    description:
      "2027 оны хүлээн авах хугацаа, нийтлэгдсэн төлбөр, зах зээлийн лавлагаа болон дэлгэрэнгүй нөхцөл — төлбөр, буцаан олголт, даатгал, харгалзалтыг амлалт өгөхөөс өмнө бичсэн.",
    url: "https://riotbasketballacademy.com/mn/international",
    siteName: "Riot Basketball Academy",
    type: "website",
    locale: "mn_MN",
    images: [{ url: "https://riotbasketballacademy.com/rba-definitive/assets/og-platform.png" }],
  },
};

export default function Page() {
  return (
    <MongolianHub>
      <AsiaHostingMn />
      <HostingManualMn />
      <MnHubExtras />
    </MongolianHub>
  );
}
